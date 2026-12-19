// filename: trigonometric-substitution-calculus.ts

const topic = {
  id: "trigonometric-substitution-calculus",
  title: "Trigonometric Substitution A Calculus Perspective",
  summary:
    "Trigonometric substitution is the change-of-variable technique for integrals involving radicals √(a² − x²), √(a² + x²), and √(x² − a²). In calculus it is the radical-rationalizing substitution that converts an irrational integral into a trigonometric one: x = a sin θ for √(a² − x²), x = a tan θ for √(a² + x²), and x = a sec θ for √(x² − a²), each derived from a Pythagorean identity. This treatment develops the three substitutions with their differentials and radical simplifications, the right-triangle back-substitution method, the standard antiderivative formulas for the three radical integrals, the definite-integral transformation with limits, the improper-integral versions (including the area of a circle and the arc length of a circle), the comparison with Euler and hyperbolic substitutions, and the standard pitfalls.",
  details: `
Trigonometric substitution is the integration technique for integrals involving a radical of a quadratic expression:

  √(a² − x²),   √(a² + x²),   √(x² − a²).

The technique substitutes x = a sin θ, x = a tan θ, or x = a sec θ respectively, so that a Pythagorean identity simplifies the radical to a rational multiple of a trigonometric function. In calculus, this is a change of variable in the ordinary u-substitution sense it converts an irrational integrand into a trigonometric integrand, which is then integrated by the standard trigonometric-integral techniques and back-substituted to x.

  • √(a² − x²):   x = a sin θ,   dx = a cos θ dθ,   √(a² − x²) = a cos θ.
  • √(a² + x²):   x = a tan θ,   dx = a sec² θ dθ,  √(a² + x²) = a sec θ.
  • √(x² − a²):   x = a sec θ,   dx = a sec θ tan θ dθ,   √(x² − a²) = a tan θ.
  • Back-substitution:  use θ = arcsin(x/a), arctan(x/a), or arcsec(x/a), or
    a right triangle to express sin θ, cos θ, tan θ, sec θ in terms of x.
  • Definite integrals:  also transform the limits from x-values to θ-values.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE THREE SUBSTITUTIONS AND THEIR DERIVATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each substitution is derived from a Pythagorean identity. The identity is the *reason* the substitution works: it collapses the radical to a single trig function.

CASE 1 √(a² − x²):

  Identity:  1 − sin² θ = cos² θ.

  Substitution:  x = a sin θ,   dx = a cos θ dθ.

  Radical:
    √(a² − x²) = √(a² − a² sin² θ) = √(a²(1 − sin² θ)) = √(a² cos² θ) = a cos θ.

  The radical is rationalized to a single cosine factor. (Assume cos θ ≥ 0, which
  is the standard branch for θ ∈ [−π/2, π/2].)

CASE 2 √(a² + x²):

  Identity:  1 + tan² θ = sec² θ.

  Substitution:  x = a tan θ,   dx = a sec² θ dθ.

  Radical:
    √(a² + x²) = √(a² + a² tan² θ) = √(a²(1 + tan² θ)) = √(a² sec² θ) = a sec θ.

  (Assume sec θ ≥ 0, which holds for θ ∈ (−π/2, π/2).)

CASE 3 √(x² − a²):

  Identity:  sec² θ − 1 = tan² θ.

  Substitution:  x = a sec θ,   dx = a sec θ tan θ dθ.

  Radical:
    √(x² − a²) = √(a² sec² θ − a²) = √(a²(sec² θ − 1)) = √(a² tan² θ) = a tan θ.

  (Assume tan θ ≥ 0, which holds for θ ∈ [0, π/2) ∪ [π, 3π/2).)

The three substitutions are therefore the algebraic translations of the three Pythagorean identities. There are no others: the three forms √(a² − x²), √(a² + x²), √(x² − a²) exhaust the quadratic radicals that arise from the three sign combinations of a² ± x².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE RIGHT-TRIANGLE METHOD FOR BACK-SUBSTITUTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

After integrating in θ, the answer must be expressed in terms of x. Two methods:

  • ALGEBRAIC:  solve the substitution for θ, then substitute θ = arcsin(x/a)
    (or arctan, arcsec) into the trig functions in the answer.
  • RIGHT-TRIANGLE:  draw the right triangle determined by the substitution,
    label the sides, and read off the required trig functions in terms of x.

The right-triangle method is usually faster and less error-prone. For each substitution:

  x = a sin θ:
    sin θ = x/a  ⇒  opposite = x,  hypotenuse = a,  adjacent = √(a² − x²).
    cos θ = √(a² − x²)/a,   tan θ = x/√(a² − x²),   sec θ = a/√(a² − x²).

  x = a tan θ:
    tan θ = x/a  ⇒  opposite = x,  adjacent = a,  hypotenuse = √(a² + x²).
    sin θ = x/√(a² + x²),   cos θ = a/√(a² + x²),   sec θ = √(a² + x²)/a.

  x = a sec θ:
    sec θ = x/a  ⇒  hypotenuse = x,  adjacent = a,  opposite = √(x² − a²).
    sin θ = √(x² − a²)/x,   cos θ = a/x,   tan θ = √(x² − a²)/a.

The triangle is determined by the substitution: the ratio that defines the substitution determines the two known sides, and the Pythagorean theorem determines the third.

Worked example back-substitution for x = 3 sin θ:

  The answer is θ + C.  Solve sin θ = x/3:  θ = arcsin(x/3).  Answer: arcsin(x/3) + C.

Worked example back-substitution for x = 2 tan θ:

  The answer is ln|sec θ + tan θ| + C.  From tan θ = x/2, the triangle has
  opposite x, adjacent 2, hypotenuse √(x² + 4).  So sec θ = √(x² + 4)/2.
  Then sec θ + tan θ = (√(x² + 4) + x)/2.  The factor 1/2 is absorbed into C:
  ln|√(x² + 4) + x| + C = ln(x + √(x² + 4)) + C   (since x + √(x² + 4) > 0).

Worked example back-substitution for x = 3 sec θ:

  The answer is ln|sec θ + tan θ| + C.  From sec θ = x/3, the triangle has
  hypotenuse x, adjacent 3, opposite √(x² − 9).  So tan θ = √(x² − 9)/3.
  Then sec θ + tan θ = (x + √(x² − 9))/3.  Absorbing 1/3 into C:
  ln|x + √(x² − 9)| + C.

The triangle method gives the answer directly in terms of x without solving for θ and computing arcsin/arctan/arcsec. It is the preferred back-substitution method.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE STANDARD ANTIDERIVATIVE FORMULAS FOR THE THREE RADICALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three trigonometric substitutions produce the standard antiderivative formulas for the three radical integrals:

  ∫ √(a² − x²) dx = (x/2) √(a² − x²) + (a²/2) arcsin(x/a) + C.

  ∫ √(a² + x²) dx = (x/2) √(a² + x²) + (a²/2) ln|x + √(a² + x²)| + C.

  ∫ √(x² − a²) dx = (x/2) √(x² − a²) − (a²/2) ln|x + √(x² − a²)| + C.

Derivations:

  For ∫ √(a² − x²) dx: substitute x = a sin θ, dx = a cos θ dθ, radical = a cos θ:
    ∫ a² cos² θ dθ = a² ∫ (1 + cos 2θ)/2 dθ = a²(θ/2 + sin 2θ/4) + C.
    Back-substitute: θ = arcsin(x/a), sin 2θ = 2 sin θ cos θ = 2(x/a)(√(a² − x²)/a).
    Result: a²(arcsin(x/a)/2 + x √(a² − x²)/(2a²)) + C
          = (x/2) √(a² − x²) + (a²/2) arcsin(x/a) + C.

  For ∫ √(a² + x²) dx: substitute x = a tan θ, dx = a sec² θ dθ, radical = a sec θ:
    ∫ a² sec³ θ dθ = (a²/2)(sec θ tan θ + ln|sec θ + tan θ|) + C  (standard integral).
    Back-substitute: sec θ = √(a² + x²)/a, tan θ = x/a, sec θ tan θ = x √(a² + x²)/a².
    Result: (x/2) √(a² + x²) + (a²/2) ln|(x + √(a² + x²))/a| + C
          = (x/2) √(a² + x²) + (a²/2) ln|x + √(a² + x²)| + C  (absorbing ln a into C).

  For ∫ √(x² − a²) dx: substitute x = a sec θ, dx = a sec θ tan θ dθ, radical = a tan θ:
    ∫ a² sec θ tan² θ dθ = a² ∫ sec θ (sec² θ − 1) dθ = a² ∫ (sec³ θ − sec θ) dθ
    = a² [(1/2)(sec θ tan θ + ln|sec θ + tan θ|) − ln|sec θ + tan θ|] + C
    = a² [(1/2) sec θ tan θ − (1/2) ln|sec θ + tan θ|] + C
    = (a²/2)(sec θ tan θ − ln|sec θ + tan θ|) + C.
    Back-substitute: sec θ = x/a, tan θ = √(x² − a²)/a.
    Result: (x/2) √(x² − a²) − (a²/2) ln|x + √(x² − a²)| + C  (absorbing ln a into C).

The three formulas are the direct outputs of the three trigonometric substitutions. They are the standard antiderivatives for the three radical forms, and they appear in every table of integrals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE BASIC THREE EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 ∫ 1/√(9 − x²) dx:

  a = 3, form √(a² − x²) → x = 3 sin θ, dx = 3 cos θ dθ, radical = 3 cos θ.
  ∫ (3 cos θ)/(3 cos θ) dθ = ∫ dθ = θ + C = arcsin(x/3) + C.

Problem 2 ∫ 1/√(4 + x²) dx:

  a = 2, form √(a² + x²) → x = 2 tan θ, dx = 2 sec² θ dθ, radical = 2 sec θ.
  ∫ (2 sec² θ)/(2 sec θ) dθ = ∫ sec θ dθ = ln|sec θ + tan θ| + C.
  Back-substitute: sec θ = √(x² + 4)/2, tan θ = x/2.
  = ln|(√(x² + 4) + x)/2| + C = ln|x + √(x² + 4)| + C  (absorbing ln 2 into C).

Problem 3 ∫ 1/√(x² − 9) dx:

  a = 3, form √(x² − a²) → x = 3 sec θ, dx = 3 sec θ tan θ dθ, radical = 3 tan θ.
  ∫ (3 sec θ tan θ)/(3 tan θ) dθ = ∫ sec θ dθ = ln|sec θ + tan θ| + C.
  Back-substitute: sec θ = x/3, tan θ = √(x² − 9)/3.
  = ln|(x + √(x² − 9))/3| + C = ln|x + √(x² − 9)| + C  (absorbing ln 3 into C).

These three integrals are the prototypes. The first produces an arcsin; the second and third produce logarithms (of the "asinh" and "acosh" type respectively). All three are standard table entries.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. MORE WORKED EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 4 ∫ x²/√(1 − x²) dx:

  a = 1, form √(a² − x²) → x = sin θ, dx = cos θ dθ, radical = cos θ.
  ∫ (sin² θ/cos θ) · cos θ dθ = ∫ sin² θ dθ = ∫ (1 − cos 2θ)/2 dθ
  = θ/2 − (sin 2θ)/4 + C.
  Back-substitute: θ = arcsin x, sin 2θ = 2 sin θ cos θ = 2x √(1 − x²).
  = (1/2) arcsin x − (x √(1 − x²))/2 + C.

Problem 5 ∫ x³/√(x² + 4) dx:

  a = 2, form √(a² + x²) → x = 2 tan θ, dx = 2 sec² θ dθ, radical = 2 sec θ.
  ∫ (8 tan³ θ / (2 sec θ)) · 2 sec² θ dθ = ∫ 8 tan³ θ sec θ dθ.
  Use tan² = sec² − 1:  tan³ = tan · (sec² − 1).
  = 8 ∫ tan θ (sec² θ − 1) sec θ dθ = 8 ∫ (sec³ θ tan θ − sec θ tan θ) dθ
  = 8 [(1/4) sec⁴ θ − (1/2) sec² θ] + C  (since d/dθ(sec⁴/4) = sec³ tan, d/dθ(sec²/2) = sec tan)
  = 2 sec⁴ θ − 4 sec² θ + C.
  Back-substitute: sec θ = √(x² + 4)/2, so sec² θ = (x² + 4)/4, sec⁴ = (x² + 4)²/16.
  = 2(x² + 4)²/16 − 4(x² + 4)/4 + C = (x² + 4)²/8 − (x² + 4) + C
  = (x² + 4)²/8 − x² − 4 + C.
  (Can also be done by the substitution u = √(x² + 4) directly.)

Problem 6 ∫ dx/(x² √(x² − 4)):

  a = 2, form √(x² − a²) → x = 2 sec θ, dx = 2 sec θ tan θ dθ, radical = 2 tan θ.
  x² = 4 sec² θ.
  ∫ (2 sec θ tan θ)/(4 sec² θ · 2 tan θ) dθ = ∫ (1)/(4 sec θ) dθ = (1/4) ∫ cos θ dθ
  = (1/4) sin θ + C.
  Back-substitute: sin θ = √(x² − 4)/x.
  = √(x² − 4)/(4x) + C.

Problem 7 ∫ √(9 − x²)/x² dx:

  a = 3, form √(a² − x²) → x = 3 sin θ, dx = 3 cos θ dθ, radical = 3 cos θ.
  x² = 9 sin² θ.
  ∫ (3 cos θ)/(9 sin² θ) · 3 cos θ dθ = ∫ cos² θ/sin² θ dθ = ∫ cot² θ dθ
  = ∫ (csc² θ − 1) dθ = −cot θ − θ + C.
  Back-substitute: cot θ = cos θ/sin θ = (√(9 − x²)/3)/(x/3) = √(9 − x²)/x.
  θ = arcsin(x/3).
  = −√(9 − x²)/x − arcsin(x/3) + C.

Problem 8 ∫ √(x² + 9)/x⁴ dx:

  a = 3, form √(a² + x²) → x = 3 tan θ, dx = 3 sec² θ dθ, radical = 3 sec θ.
  x⁴ = 81 tan⁴ θ.
  ∫ (3 sec θ)/(81 tan⁴ θ) · 3 sec² θ dθ = (1/9) ∫ sec³ θ/tan⁴ θ dθ.
  sec³/tan⁴ = (1/cos³)/(sin⁴/cos⁴) = cos θ/sin⁴ θ.
  So (1/9) ∫ cos θ/sin⁴ θ dθ.  Let u = sin θ, du = cos θ dθ: (1/9) ∫ u^(−4) du = −1/(27 u³) + C.
  Back-substitute: u = sin θ = x/√(x² + 9).  u³ = x³/(x² + 9)^(3/2).
  = −(x² + 9)^(3/2)/(27 x³) + C.

These examples cover the range: simple reciprocal radicals, polynomial-over-radical, radical-over-polynomial, and higher powers. The pattern is always the same: substitute, simplify the radical, integrate in θ, back-substitute.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. DEFINITE INTEGRALS TRANSFORMING THE LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a definite integral, the limits must be transformed from x-values to θ-values along with the substitution. The procedure:

  Step 1 Substitute x = g(θ), dx = g'(θ) dθ.
  Step 2 Transform the lower limit: θ_lower = g⁻¹(a).
  Step 3 Transform the upper limit: θ_upper = g⁻¹(b).
  Step 4 Integrate in θ over [θ_lower, θ_upper] and evaluate.
  Step 5 Do NOT back-substitute; the answer is a number.

Worked example ∫ from 0 to 3 √(9 − x²) dx:

  This is the area of a quarter of the circle of radius 3.

  a = 3, form √(a² − x²) → x = 3 sin θ, dx = 3 cos θ dθ, radical = 3 cos θ.
  Limits: x = 0 → sin θ = 0 → θ = 0.
          x = 3 → sin θ = 1 → θ = π/2.
  ∫ from 0 to π/2 (3 cos θ)(3 cos θ) dθ = 9 ∫ from 0 to π/2 cos² θ dθ
  = 9 ∫ from 0 to π/2 (1 + cos 2θ)/2 dθ
  = 9 [(θ/2 + sin 2θ/4)] from 0 to π/2
  = 9 [π/4 + 0 − 0 − 0] = 9π/4.
  (Quarter circle of radius 3: π(9)/4 = 9π/4. ✔)

Worked example ∫ from 0 to 4 √(16 − x²) dx:

  a = 4, x = 4 sin θ, dx = 4 cos θ dθ, radical = 4 cos θ.
  Limits: x = 0 → θ = 0;  x = 4 → θ = π/2.
  ∫ from 0 to π/2 (4 cos θ)(4 cos θ) dθ = 16 ∫ from 0 to π/2 cos² θ dθ = 16 · (π/4) = 4π.
  (Quarter circle of radius 4: π(16)/4 = 4π. ✔)

Worked example ∫ from 0 to 1 √(1 − x²) dx:

  a = 1, x = sin θ, dx = cos θ dθ, radical = cos θ.
  Limits: x = 0 → θ = 0;  x = 1 → θ = π/2.
  ∫ from 0 to π/2 cos² θ dθ = π/4.
  (Quarter of the unit circle: π/4. ✔)

The area-of-a-circle derivations are the standard applications of trigonometric substitution to definite integrals. The circle of radius a has area πa², which follows from four copies of the quarter-circle integral ∫ from 0 to a √(a² − x²) dx = πa²/4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. OTHER GEOMETRIC INTEGRALS ARC LENGTH AND VOLUME
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Trigonometric substitution arises in geometric integrals beyond area:

ARC LENGTH OF A CIRCLE:

  The upper semicircle y = √(a² − x²) has derivative y' = −x/√(a² − x²).
  1 + (y')² = 1 + x²/(a² − x²) = a²/(a² − x²).
  Arc length L = ∫ from −a to a √(a²/(a² − x²)) dx = a ∫ from −a to a dx/√(a² − x²)
               = a [arcsin(x/a)] from −a to a = a(π/2 − (−π/2)) = πa.
  Full circle: 2πa. ✔

  The arc-length integral is a trigonometric-substitution integral. The
  integrand 1/√(a² − x²) becomes 1/(a cos θ) · a cos θ dθ = dθ.

VOLUME OF A SPHERE:

  The sphere of radius a has volume 2 · (volume of a hemisphere), which is
  2 · ∫ from −a to a π(a² − x²) dx = 2π[a²x − x³/3] from −a to a = 4πa³/3.

  The integral ∫ from −a to a (a² − x²) dx is a polynomial integral no
  trigonometric substitution is needed. But the "solid of revolution" version
  with a non-trivial boundary can require trig substitution.

SURFACE AREA OF A SPHERE:

  The surface area of the sphere of radius a is 2π ∫ from −a to a a dx = 4πa²
  a trivial polynomial integral. But the general surface-area formula for a
  surface of revolution is:

  S = 2π ∫ from a to b y √(1 + (dy/dx)²) dx.

  For the semicircle y = √(a² − x²), this becomes 2π ∫ from −a to a √(a² − x²) ·
  a/√(a² − x²) dx = 2πa ∫ from −a to a dx = 4πa².

  The simplification √(a² − x²) · a/√(a² − x²) = a is exactly the cancellation
  that the trigonometric substitution predicts. The surface-area integral is a
  trig-substitution integral in disguise.

Trigonometric substitution is therefore not only for "pure" integrals it is the standard tool for geometric integrals involving circles, spheres, and any region bounded by quadratic curves.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. IMPROPER INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Trigonometric substitution appears in improper integrals of two kinds:

  • INFINITE LIMITS:
      ∫ from 0 to ∞ dx/(x² + a²) this is not a trig-substitution integral
      (it is arctan), but ∫ from a to ∞ dx/√(x² − a²) does require x = a sec θ.

  • UNBOUNDED INTEGRAND (at a node):
      ∫ from a to b dx/((x² − a²)^(3/2)) has a singularity at x = a; the
      integral is improper and the substitution x = a sec θ makes the
      singularity explicit.

Worked example ∫ from a to ∞ dx/√(x² − a²):

  x = a sec θ, dx = a sec θ tan θ dθ, radical = a tan θ (for x > a).
  Limits: x = a → sec θ = 1 → θ = 0.
          x → ∞ → sec θ → ∞ → θ → π/2.
  ∫ from 0 to π/2 (a sec θ tan θ)/(a tan θ) dθ = ∫ from 0 to π/2 sec θ dθ
  = [ln|sec θ + tan θ|] from 0 to π/2.
  As θ → π/2, sec θ → ∞ and tan θ → ∞, so the limit is ∞. The integral diverges.

Worked example ∫ from a to ∞ dx/(x² + a²):

  This is an arctangent integral (no trig substitution needed):
  = (1/a)[arctan(x/a)] from a to ∞ = (1/a)(π/2 − π/4) = π/(4a).

Trigonometric substitution is used in improper integrals when the radical form appears. The transformation of infinite limits to θ-values (often θ = π/2 for arcsin/arctan and θ = π/2 for sec) is a standard technique.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE THREE HYPERBOLIC SUBSTITUTIONS THE ALTERNATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three trigonometric substitutions have hyperbolic analogues. These are not usually taught in elementary calculus, but they are often more efficient and are the standard method in some textbooks.

  TRIGONOMETRIC              HYPERBOLIC
  ─────────────────────────  ─────────────────────────────────────
  x = a sin θ                x = a sinh t
  x = a tan θ                x = a sinh t  (for a² + x²)  alternative
  x = a sec θ                x = a cosh t

The hyperbolic substitutions use the identities:

  cosh² t − sinh² t = 1   (for √(a² + x²):  a² sinh² t + a² = a² cosh² t, radical = a cosh t)
  cosh² t − sinh² t = 1   (for √(x² − a²):  a² cosh² t − a² = a² sinh² t, radical = a sinh t)

The advantage of hyperbolic substitution: the algebra is often simpler (no trigonometry of back-substitution), because the inverse hyperbolic functions (arcsinh, arccosh) are logarithms:

  arcsinh(u) = ln(u + √(u² + 1))
  arccosh(u) = ln(u + √(u² − 1))

These are exactly the logarithmic forms that appear in the standard antiderivative formulas for √(a² + x²) and √(x² − a²). The hyperbolic substitution produces them directly, without the back-substitution step.

For √(a² − x²), the trigonometric substitution x = a sin θ remains the standard; the hyperbolic substitution does not apply because a² − a² sinh² t would be negative for real t.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE EULER SUBSTITUTIONS THE GENERAL FALLBACK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the radical is √(ax² + bx + c) with both a and b nonzero (a general quadratic, not a pure a² ± x² form), the standard trigonometric substitutions do not apply directly. The options are:

  • Complete the square to reduce to a² ± u² form, then apply the standard
    trigonometric substitution.
  • Use an Euler substitution: √(ax² + bx + c) = t − √a · x (when a > 0) or
    √(ax² + bx + c) = xt + √c (when c > 0) or √(ax² + bx + c) = t(x − r₁)
    (when the quadratic has real roots r₁, r₂).

The Euler substitutions are the most general method for radical-quadratic integrals. They convert the integral to a rational-function integral, which is then integrated by partial fractions. They are more laborious than the trigonometric substitutions but handle cases where the trigonometric substitutions do not apply directly.

The decision tree for √(ax² + bx + c):

  • If b = 0 (pure a² ± x² or x² − a² form):  trigonometric substitution (or
    hyperbolic, or the standard formulas).
  • If b ≠ 0:  complete the square and apply a shifted trigonometric
    substitution, or use an Euler substitution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE GENERAL PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given ∫ f(x) dx containing a radical √(a² ± x²) or √(x² − a²):

  STEP 1 Complete the square if the quadratic is not in the pure form.
            Write the quadratic as (x − h)² ± a² or a² − (x − h)², then shift
            the variable u = x − h.

  STEP 2 Identify the radical type and choose the substitution:
            √(a² − u²)  →  u = a sin θ
            √(a² + u²)  →  u = a tan θ
            √(u² − a²)  →  u = a sec θ.

  STEP 3 Compute the differential:  du = a cos θ dθ,  a sec² θ dθ,  or
            a sec θ tan θ dθ, respectively.

  STEP 4 Simplify the radical using the corresponding Pythagorean identity.

  STEP 5 Substitute all occurrences of u and du, obtaining a trigonometric
            integral in θ.

  STEP 6 Integrate in θ using the standard trigonometric-integral techniques
            (half-angle identities, substitution, integration by parts, etc.).

  STEP 7 Back-substitute:
            • For definite integrals: transform the limits and evaluate.
            • For indefinite integrals: use the right triangle (or inverse
              trigonometric functions) to return to u (and then x).

  STEP 8 Add the constant of integration (for indefinite integrals).

  STEP 9 Verify by differentiating the result.

The procedure always terminates: every radical-quadratic integral (after completing the square) is reducible to one of the three trigonometric forms, and every trigonometric integral is integrable by the standard techniques. The integration of √(ax² + bx + c) is therefore a solved problem in elementary calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Using the wrong substitution for the radical form.
    √(a² − x²) → x = a sin θ.  Not x = a tan θ or x = a sec θ.
    √(a² + x²) → x = a tan θ.  Not sin or sec.
    √(x² − a²) → x = a sec θ.  Not sin or tan.

  Mistake 2: Forgetting the differential.
    dx = a cos θ dθ (for sin), a sec² θ dθ (for tan), a sec θ tan θ dθ (for sec).
    Omitting the differential or using the wrong one gives the wrong integral.

  Mistake 3: Not simplifying the radical.
    √(a² − a² sin² θ) must be reduced to a cos θ, not left as √(a² − a² sin² θ).

  Mistake 4: Forgetting the branch of the inverse trig function.
    arcsin(x/a) is only defined for |x| ≤ a; the substitution x = a sin θ
    implicitly assumes θ ∈ [−π/2, π/2].  For integrals with x > a or x < −a,
    the appropriate branch must be used (or the substitution is invalid).

  Mistake 5: Forgetting to back-substitute to x.
    The answer must be in terms of x, not θ, for an indefinite integral.
    For a definite integral, the answer is a number; back-substitution is
    replaced by transforming the limits.

  Mistake 6: Wrong triangle back-substitution.
    The triangle for x = a sin θ has sin θ = x/a, so opposite = x, hypotenuse = a,
    adjacent = √(a² − x²).  Putting these sides in the wrong places gives the
    wrong cos θ, tan θ, sec θ.

  Mistake 7: Forgetting the factor a in the radical simplification.
    √(a² cos² θ) = a|cos θ| = a cos θ (for the standard branch).  Dropping
    the factor a gives the wrong answer.

  Mistake 8: Forgetting to absorb the constant factor into C.
    In ln|(x + √(x² + a²))/a| + C, the ln a is absorbed into C:
    = ln|x + √(x² + a²)| + C.  Keeping the ln a is correct but not simplified;
    dropping it entirely is wrong.

  Mistake 9: Forgetting the absolute value in logarithms.
    ln|sec θ + tan θ| requires absolute value; for x > 0 in the standard
    formulas the argument is positive, but in general the absolute value
    is required.

  Mistake 10: Misapplying trigonometric substitution to non-radical integrands.
    ∫ x/(x² + 1) dx is a simple u-substitution (u = x² + 1), not a trigonometric
    substitution.  Use trigonometric substitution only when the radical form
    appears.

  Mistake 11: Forgetting the definite-integral limits transformation.
    When x changes to θ, the limits must change: x = a → θ = arcsin(a/a) = π/2
    (for the upper limit), not θ = a.

  Mistake 12: Trying to use trigonometric substitution for √(ax² + bx + c)
  without completing the square.
    The standard substitutions apply only to the pure forms a² ± x² or x² − a².
    For a general quadratic, complete the square first or use an Euler
    substitution.

  Mistake 13: Confusing the sign in the standard antiderivative formulas.
    ∫ √(x² − a²) dx = (x/2)√(x² − a²) − (a²/2) ln|x + √(x² − a²)| + C.
    The minus sign before the logarithm distinguishes it from the √(a² + x²)
    formula, which has a plus sign.

  Mistake 14: Not verifying by differentiation.
    Always differentiate the result.  This catches sign errors, wrong factors,
    and missing terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE THREE SUBSTITUTIONS
    √(a² − x²):  x = a sin θ,  dx = a cos θ dθ,  √(a² − x²) = a cos θ.
    √(a² + x²):  x = a tan θ,  dx = a sec² θ dθ,  √(a² + x²) = a sec θ.
    √(x² − a²):  x = a sec θ,  dx = a sec θ tan θ dθ,  √(x² − a²) = a tan θ.

  THE PYTHAGOREAN IDENTITIES
    1 − sin² θ = cos² θ.
    1 + tan² θ = sec² θ.
    sec² θ − 1 = tan² θ.

  RIGHT-TRIANGLE BACK-SUBSTITUTION
    x = a sin θ:   sin = x/a,  cos = √(a² − x²)/a,  tan = x/√(a² − x²).
    x = a tan θ:   tan = x/a,  sec = √(a² + x²)/a,  sin = x/√(a² + x²).
    x = a sec θ:   sec = x/a,  tan = √(x² − a²)/a,  sin = √(x² − a²)/x.

  THE STANDARD ANTIDERIVATIVE FORMULAS
    ∫ √(a² − x²) dx = (x/2) √(a² − x²) + (a²/2) arcsin(x/a) + C.
    ∫ √(a² + x²) dx = (x/2) √(a² + x²) + (a²/2) ln|x + √(a² + x²)| + C.
    ∫ √(x² − a²) dx = (x/2) √(x² − a²) − (a²/2) ln|x + √(x² − a²)| + C.

  THE BASIC RECIPROCAL RADICALS
    ∫ dx/√(a² − x²) = arcsin(x/a) + C.
    ∫ dx/√(a² + x²) = ln|x + √(a² + x²)| + C   (or arcsinh(x/a) + C).
    ∫ dx/√(x² − a²) = ln|x + √(x² − a²)| + C   (or arccosh(x/a) + C).

  DEFINITE INTEGRALS LIMITS TRANSFORMATION
    x = a sin θ:  x = 0 → θ = 0;   x = a → θ = π/2.
    x = a tan θ:  x = 0 → θ = 0;   x → ∞ → θ = π/2.
    x = a sec θ:  x = a → θ = 0;   x → ∞ → θ = π/2.

  AREA OF A CIRCLE
    ∫ from −a to a √(a² − x²) dx = πa²/2  (semicircle).
    ∫ from 0 to a √(a² − x²) dx = πa²/4  (quarter circle).
    Full circle: πa².

  ARC LENGTH OF A CIRCLE
    L = ∫ from −a to a √(1 + (y')²) dx = a ∫ from −a to a dx/√(a² − x²) = πa  (semicircle).
    Full circle: 2πa.

  SURFACE AREA OF A SPHERE
    S = 2π ∫ from −a to a √(a² − x²) · a/√(a² − x²) dx = 4πa².

  WORKED EXAMPLE RESULTS
    ∫ dx/√(9 − x²) = arcsin(x/3) + C.
    ∫ dx/√(4 + x²) = ln|x + √(x² + 4)| + C.
    ∫ dx/√(x² − 9) = ln|x + √(x² − 9)| + C.
    ∫ x²/√(1 − x²) dx = (1/2) arcsin x − (x √(1 − x²))/2 + C.
    ∫ x³/√(x² + 4) dx = (x² + 4)²/8 − x² − 4 + C.
    ∫ dx/(x² √(x² − 4)) = √(x² − 4)/(4x) + C.
    ∫ √(9 − x²)/x² dx = −√(9 − x²)/x − arcsin(x/3) + C.
    ∫ √(x² + 9)/x⁴ dx = −(x² + 9)^(3/2)/(27 x³) + C.
    ∫ from 0 to 3 √(9 − x²) dx = 9π/4.
    ∫ from 0 to 4 √(16 − x²) dx = 4π.
    ∫ from 0 to 1 √(1 − x²) dx = π/4.

  HYPERBOLIC ALTERNATIVE
    √(a² + x²):  x = a sinh t,  dx = a cosh t dt,  radical = a cosh t.
    √(x² − a²):  x = a cosh t,  dx = a sinh t dt,  radical = a sinh t.
    √(a² − x²):  no real hyperbolic substitution.

  EULER SUBSTITUTIONS (FOR GENERAL √(ax² + bx + c))
    √(ax² + bx + c) = t − √a · x  (when a > 0).
    √(ax² + bx + c) = xt + √c  (when c > 0).
    √(ax² + bx + c) = t(x − r₁)  (when the quadratic has real roots).

  COMMON MISTAKES
    Wrong substitution for the radical form; forgetting the differential;
    not simplifying the radical; forgetting the branch; not back-substituting;
    wrong triangle; forgetting the factor a; forgetting to absorb ln a into C;
    forgetting absolute values; applying trig substitution to non-radical
    integrands; forgetting to transform the limits; not completing the square
    for general quadratics; sign errors in the standard formulas; not verifying
    by differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Trigonometric substitution is the radical-rationalizing change of variable
  for integrals involving √(a² − x²), √(a² + x²), or √(x² − a²). Each form
  has a specific substitution x = a sin θ, x = a tan θ, or x = a sec θ
  derived from a Pythagorean identity, that converts the radical into a
  single trigonometric factor and reduces the integral to a trigonometric one.

The five operational truths:

  1. The three forms are the complete catalogue.
       √(a² − x²) → x = a sin θ.
       √(a² + x²) → x = a tan θ.
       √(x² − a²) → x = a sec θ.
       Every radical-quadratic integral, after completing the square, reduces
       to one of these three forms.

  2. The substitutions come from the Pythagorean identities.
       1 − sin² θ = cos² θ  →  a² − a² sin² θ = a² cos² θ  →  √(a² − x²) = a cos θ.
       1 + tan² θ = sec² θ  →  a² + a² tan² θ = a² sec² θ  →  √(a² + x²) = a sec θ.
       sec² θ − 1 = tan² θ  →  a² sec² θ − a² = a² tan² θ  →  √(x² − a²) = a tan θ.
       The identity is the reason the substitution works.

  3. The right-triangle method handles back-substitution.
       After integrating in θ, the answer must be expressed in terms of x.
       The right triangle determined by the substitution gives sin θ, cos θ,
       tan θ, sec θ directly in terms of x, avoiding the need to solve for θ.

  4. Definite integrals transform the limits.
       When x changes to θ, the limits change from x-values to θ-values:
       x = 0 → θ = 0, x = a → θ = π/2 (for arcsin), x → ∞ → θ = π/2 (for
       arctan and arcsec). The definite integral is then evaluated directly
       in θ without back-substitution.

  5. The standard formulas are the direct outputs of the three substitutions.
       ∫ √(a² − x²) dx = (x/2) √(a² − x²) + (a²/2) arcsin(x/a) + C.
       ∫ √(a² + x²) dx = (x/2) √(a² + x²) + (a²/2) ln|x + √(a² + x²)| + C.
       ∫ √(x² − a²) dx = (x/2) √(x² − a²) − (a²/2) ln|x + √(x² − a²)| + C.
       The basic reciprocal-radical integrals (arcsin, ln, ln) are also direct
       outputs. These formulas are the standard antiderivatives for the three
       radical forms, and they are the reason trigonometric substitution is a
       complete algorithm for radical-quadratic integration.

Trigonometric substitution is the radical-rationalizing change of variable
of integral calculus. It converts the three quadratic radicals to trigonometric
functions via the three Pythagorean identities, reduces the integral to a
trigonometric one, and back-substitutes via the right triangle. It is the
standard method for area-of-a-circle, arc-length-of-a-circle, and surface-area-
of-a-sphere integrals, and it is the complete algorithm for every integral
involving √(a² ± x²) or √(x² − a²). Master the three substitutions, the
right-triangle back-substitution, the standard formulas, and the definite-
integral limits transformation, and every radical-quadratic integral becomes
a systematic exercise in substitution, simplification, integration, and
back-substitution.
  `,
  examples: [
    "Three substitutions: √(a²−x²) → x = a sin θ; √(a²+x²) → x = a tan θ; √(x²−a²) → x = a sec θ",
    "Differentials: dx = a cos θ dθ (sin), a sec² θ dθ (tan), a sec θ tan θ dθ (sec)",
    "Radical simplifications: √(a²−x²) = a cos θ; √(a²+x²) = a sec θ; √(x²−a²) = a tan θ",
    "Pythagorean identities: 1−sin²θ = cos²θ; 1+tan²θ = sec²θ; sec²θ−1 = tan²θ",
    "Right triangle for x = a sin θ: sin = x/a, cos = √(a²−x²)/a, tan = x/√(a²−x²)",
    "Right triangle for x = a tan θ: tan = x/a, sec = √(a²+x²)/a, sin = x/√(a²+x²)",
    "Right triangle for x = a sec θ: sec = x/a, tan = √(x²−a²)/a, sin = √(x²−a²)/x",
    "∫ dx/√(9 − x²) = arcsin(x/3) + C",
    "∫ dx/√(4 + x²) = ln|x + √(x² + 4)| + C",
    "∫ dx/√(x² − 9) = ln|x + √(x² − 9)| + C",
    "∫ √(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) arcsin(x/a) + C",
    "∫ √(a² + x²) dx = (x/2)√(a² + x²) + (a²/2) ln|x + √(a² + x²)| + C",
    "∫ √(x² − a²) dx = (x/2)√(x² − a²) − (a²/2) ln|x + √(x² − a²)| + C",
    "∫ x²/√(1 − x²) dx = (1/2) arcsin x − (x√(1 − x²))/2 + C",
    "∫ x³/√(x² + 4) dx = (x² + 4)²/8 − x² − 4 + C",
    "∫ dx/(x²√(x² − 4)) = √(x² − 4)/(4x) + C",
    "∫ √(9 − x²)/x² dx = −√(9 − x²)/x − arcsin(x/3) + C",
    "∫ √(x² + 9)/x⁴ dx = −(x² + 9)^(3/2)/(27x³) + C",
    "∫ from 0 to 3 √(9 − x²) dx = 9π/4 (quarter circle of radius 3)",
    "∫ from 0 to 4 √(16 − x²) dx = 4π (quarter circle of radius 4)",
    "∫ from 0 to 1 √(1 − x²) dx = π/4 (quarter unit circle)",
    "Area of a circle: 4·∫ from 0 to a √(a² − x²) dx = πa²",
    "Arc length of a semicircle: a∫ from −a to a dx/√(a² − x²) = πa; full circle 2πa",
    "Surface area of a sphere: 2π∫ from −a to a √(a² − x²)·a/√(a² − x²) dx = 4πa²",
    "Improper integral: ∫ from a to ∞ dx/√(x² − a²) diverges (limit as θ → π/2 of ln|sec θ + tan θ| is ∞)",
    "Improper integral: ∫ from a to ∞ dx/(x² + a²) = π/(4a) (arctan, no trig substitution needed)",
    "Hyperbolic alternative: x = a sinh t for √(a² + x²); x = a cosh t for √(x² − a²)",
    "Hyperbolic inverse: arcsinh(u) = ln(u + √(u² + 1)); arccosh(u) = ln(u + √(u² − 1))",
    "Euler substitutions for √(ax² + bx + c): √(ax²+bx+c) = t − √a x (a>0), xt + √c (c>0), or t(x − r₁) (real roots)",
    "Decision tree: b = 0 → trig substitution; b ≠ 0 → complete the square, then trig substitution (or Euler)",
    "Procedure: complete the square → identify radical → choose substitution → simplify → integrate → back-substitute → add C → verify",
    "Common error: using the wrong substitution for the radical form (sin for a²−x², tan for a²+x², sec for x²−a²)",
    "Common error: forgetting the differential dx = a cos θ dθ (or a sec² θ dθ, a sec θ tan θ dθ)",
    "Common error: not simplifying the radical √(a² − a² sin² θ) = a cos θ, not left unsimplified",
    "Common error: forgetting the branch of arcsin (θ ∈ [−π/2, π/2]) or arctan (θ ∈ (−π/2, π/2))",
    "Common error: forgetting to back-substitute to x the answer must be in x",
    "Common error: wrong right-triangle back-substitution the ratio defines the two known sides, the Pythagorean theorem the third",
    "Common error: forgetting the factor a in √(a² cos² θ) = a cos θ",
    "Common error: forgetting to absorb ln a into C ln|(x + √(x² + a²))/a| = ln|x + √(x² + a²)| + C",
    "Common error: forgetting absolute values in logarithms ln|sec θ + tan θ|, not ln(sec θ + tan θ) in general",
    "Common error: applying trig substitution to non-radical integrands use u-substitution when no radical appears",
    "Common error: forgetting to transform the definite-integral limits from x to θ",
    "Common error: using trig substitution for √(ax² + bx + c) without completing the square",
    "Common error: sign errors in the standard formulas √(x² − a²) has a minus before the ln, √(a² + x²) has a plus",
    "Common error: not verifying by differentiation",
  ],
};

export default topic;