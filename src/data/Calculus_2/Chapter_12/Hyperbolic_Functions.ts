// filename: hyperbolic-functions-calculus.ts

const topic = {
  id: "hyperbolic-functions-calculus",
  title: "Hyperbolic Functions A Calculus Perspective",
  summary:
    "Hyperbolic functions sinh, cosh, tanh, coth, sech, csch are defined via exponentials and parametrize the hyperbola x² − y² = 1. In calculus they are the natural solutions of the differential equation y'' = y, they satisfy the fundamental identity cosh² x − sinh² x = 1, their derivatives mirror the trigonometric derivatives with the crucial sign difference (cosh x)' = sinh x, their integrals are elementary, and they provide the hyperbolic substitutions for radicals √(a² + x²) and √(x² − a²), the catenary model, and the rapidity parametrization of special relativity. This treatment develops the definitions, the identities, the derivatives and integrals, the inverse hyperbolic functions, the ODE y'' = y, the hyperbolic substitutions, the Taylor series, the applications, and the standard pitfalls.",
  details: `
Hyperbolic functions are a family of functions defined in terms of exponentials. They are the natural solutions of the differential equation y'' = y, just as trigonometric functions are the natural solutions of y'' = −y. They parametrize the hyperbola x² − y² = 1, just as trigonometric functions parametrize the circle x² + y² = 1. This treatment develops the definitions, identities, derivatives, integrals, inverse hyperbolic functions, the ODE y'' = y, the hyperbolic substitutions, the Taylor series, the applications, and the standard pitfalls.

  • Definitions:  sinh x = (e^x − e^−x)/2,  cosh x = (e^x + e^−x)/2,
                  tanh x = sinh x / cosh x,  coth x = cosh x / sinh x,
                  sech x = 1/cosh x,  csch x = 1/sinh x.
  • Identity:     cosh² x − sinh² x = 1.
  • Derivatives:  (sinh x)' = cosh x,  (cosh x)' = sinh x,  (tanh x)' = sech² x,
                  (coth x)' = −csch² x,  (sech x)' = −sech x tanh x,
                  (csch x)' = −csch x coth x.
  • Integrals:    ∫ sinh x dx = cosh x + C,  ∫ cosh x dx = sinh x + C,
                  ∫ sech² x dx = tanh x + C,  ∫ csch² x dx = −coth x + C.
  • ODE:          y'' − y = 0  ⇒  y = A cosh x + B sinh x.
  • Substitutions: x = a sinh t for √(a² + x²);  x = a cosh t for √(x² − a²).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE EXPONENTIAL DEFINITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two fundamental hyperbolic functions are defined as

  sinh x = (e^x − e^−x)/2   (hyperbolic sine)
  cosh x = (e^x + e^−x)/2   (hyperbolic cosine).

The other four are defined by ratios:

  tanh x = sinh x / cosh x   (hyperbolic tangent)
  coth x = cosh x / sinh x   (hyperbolic cotangent)
  sech x = 1 / cosh x        (hyperbolic secant)
  csch x = 1 / sinh x        (hyperbolic cosecant).

Some useful combinations:

  cosh x + sinh x = e^x
  cosh x − sinh x = e^−x

These are the "exponential decomposition" identities. They are the reason hyperbolic functions are the natural basis for exponential-type problems (growth, decay, the catenary, the rapidity).

Domains:

  sinh, cosh:  ℝ  →  ℝ.
  tanh:        ℝ  →  (−1, 1).
  coth:        ℝ \ {0}  →  (−∞, −1) ∪ (1, ∞).
  sech:        ℝ  →  (0, 1].
  csch:        ℝ \ {0}  →  ℝ \ {0}.

Values at 0:

  sinh 0 = 0.
  cosh 0 = 1.
  tanh 0 = 0.
  coth 0 is undefined (sinh 0 = 0).
  sech 0 = 1.
  csch 0 is undefined (sinh 0 = 0).

Sample values:

  sinh(1) ≈ 1.175,  cosh(1) ≈ 1.543,  tanh(1) ≈ 0.762.
  sinh(2) ≈ 3.627,  cosh(2) ≈ 3.762,  tanh(2) ≈ 0.964.

The exponential growth:

  sinh x ~ e^x / 2 as x → ∞,     sinh x ~ −e^−x / 2 as x → −∞.
  cosh x ~ e^x / 2 as x → ∞,     cosh x ~ e^−x / 2 as x → −∞.

The hyperbolic functions are not periodic (unlike trigonometric functions). They are built from exponentials, so they grow without bound as x moves away from 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FUNDAMENTAL IDENTITY AND THE HYPERBOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The fundamental identity is

  cosh² x − sinh² x = 1.

Derivation:  cosh² x − sinh² x = [(e^x + e^−x)/2]² − [(e^x − e^−x)/2]²
             = [(e^2x + 2 + e^−2x) − (e^2x − 2 + e^−2x)]/4
             = [4]/4
             = 1.  ∎

The identity is the hyperbolic analogue of the Pythagorean identity sin² x + cos² x = 1. The sign difference (− instead of +) is the fundamental contrast between the two families:

  Trigonometric:  sin² θ + cos² θ = 1   →  circle x² + y² = 1.
  Hyperbolic:     cosh² t − sinh² t = 1 →  hyperbola x² − y² = 1.

The parametrization:  set x = cosh t, y = sinh t. Then x² − y² = cosh² t − sinh² t = 1. So the hyperbolic functions parametrize the right branch of the hyperbola x² − y² = 1, just as the trigonometric functions parametrize the unit circle.

The parameter t is the "hyperbolic angle" (or rapidity in special relativity). Unlike the trigonometric angle θ (which is the arclength on the unit circle), the hyperbolic angle t is the area of the hyperbolic sector a non-intuitive but useful geometric interpretation.

Worked example verify the identity at a point:

  At x = 1:  cosh(1) ≈ 1.543, sinh(1) ≈ 1.175.
  cosh²(1) − sinh²(1) ≈ 2.381 − 1.381 = 1.000.  ✔

Worked example given cosh x = 5, find sinh x:

  cosh² x − sinh² x = 1
  25 − sinh² x = 1
  sinh² x = 24
  sinh x = ±√24 = ±2√6.
  The sign depends on the sign of x: sinh x > 0 for x > 0, sinh x < 0 for x < 0.

Other identities:

  1 − tanh² x = sech² x       (divide the fundamental identity by cosh² x)
  coth² x − 1 = csch² x       (divide the fundamental identity by sinh² x)
  sinh(x ± y) = sinh x cosh y ± cosh x sinh y
  cosh(x ± y) = cosh x cosh y ± sinh x sinh y
  sinh 2x = 2 sinh x cosh x
  cosh 2x = cosh² x + sinh² x = 2 cosh² x − 1 = 2 sinh² x + 1

The addition formulas and the double-angle formulas are the hyperbolic analogues of the trigonometric formulas, with the sign differences reflecting the sign difference in the fundamental identity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE DERIVATIVES OF THE SIX HYPERBOLIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivatives follow directly from the exponential definitions:

  d/dx (sinh x) = d/dx [(e^x − e^−x)/2] = (e^x + e^−x)/2 = cosh x.

  d/dx (cosh x) = d/dx [(e^x + e^−x)/2] = (e^x − e^−x)/2 = sinh x.

The crucial difference from trigonometry:

  (sin x)'  = cos x
  (cos x)'  = −sin x       ← minus sign.
  (sinh x)' = cosh x
  (cosh x)' = sinh x       ← no minus sign!

The absence of the minus sign in (cosh x)' = sinh x is the single most important fact about hyperbolic derivatives. It is what makes sinh and cosh solve y'' = y (not y'' = −y), and it is the reason hyperbolic functions model exponential growth rather than oscillation.

The remaining four derivatives (quotient rule or chain rule on reciprocals):

  (tanh x)' = sech² x       (derived from (sinh x/cosh x)').
  (coth x)' = −csch² x      (derived from (cosh x/sinh x)').
  (sech x)' = −sech x tanh x  (derived from (cosh x)^−1 via chain rule).
  (csch x)' = −csch x coth x  (derived from (sinh x)^−1 via chain rule).

The complete derivative table:

  FUNCTION       DERIVATIVE
  ─────────────  ──────────────────────
  sinh x         cosh x
  cosh x         sinh x
  tanh x         sech² x
  coth x         −csch² x
  sech x         −sech x tanh x
  csch x         −csch x coth x

Chain rule versions:  for a composite u(x),

  (sinh u)' = cosh u · u'
  (cosh u)' = sinh u · u'
  (tanh u)' = sech² u · u'
  (coth u)' = −csch² u · u'
  (sech u)' = −sech u tanh u · u'
  (csch u)' = −csch u coth u · u'

Worked examples:

  d/dx sinh(3x) = 3 cosh(3x).
  d/dx cosh(x²) = 2x sinh(x²).
  d/dx tanh(5x) = 5 sech²(5x).
  d/dx sech(x³) = −3x² sech(x³) tanh(x³).
  d/dx [x sinh x] = sinh x + x cosh x (product rule).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE INTEGRALS OF THE SIX HYPERBOLIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because integration is the reverse of differentiation, reading the derivative table backwards gives the elementary antiderivatives:

  ∫ cosh x dx = sinh x + C.
  ∫ sinh x dx = cosh x + C.
  ∫ sech² x dx = tanh x + C.
  ∫ csch² x dx = −coth x + C.
  ∫ sech x tanh x dx = −sech x + C.
  ∫ csch x coth x dx = −csch x + C.

The two logarithmic antiderivatives:

  ∫ tanh x dx = ln(cosh x) + C   (because (ln cosh x)' = tanh x).
  ∫ coth x dx = ln|sinh x| + C.

The two "inverse hyperbolic" antiderivatives:

  ∫ sech x dx = arctan(sinh x) + C = 2 arctan(e^x) + C.
  ∫ csch x dx = ln|tanh(x/2)| + C.

Composite arguments:

  ∫ sinh(kx) dx = (1/k) cosh(kx) + C.
  ∫ cosh(kx) dx = (1/k) sinh(kx) + C.
  ∫ sech²(kx) dx = (1/k) tanh(kx) + C.

Worked example ∫ (5 cosh x − 2 sinh x) dx:

  = 5 sinh x − 2 cosh x + C.

Worked example ∫ tanh x dx:

  = ln(cosh x) + C  (since cosh x > 0, no absolute value needed).

Worked example ∫ sinh(3x) cosh(3x) dx:

  Let u = sinh(3x), du = 3 cosh(3x) dx.
  = (1/3) ∫ u du = (1/3) u²/2 + C = sinh²(3x)/6 + C.

  Alternatively, sinh(3x) cosh(3x) = (1/2) sinh(6x), so
  = (1/2) ∫ sinh(6x) dx = (1/2)(1/6) cosh(6x) + C = cosh(6x)/12 + C.
  Both answers are equivalent (differ by a constant).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE DIFFERENTIAL EQUATION y'' = y
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Differentiating twice:

  (sinh x)'' = (cosh x)' = sinh x.
  (cosh x)'' = (sinh x)' = cosh x.

So both sinh x and cosh x satisfy

  y'' = y,   or equivalently   y'' − y = 0.

This is the simplest second-order linear differential equation with constant coefficients. Its general solution is

  y = A cosh x + B sinh x

for constants A and B. Equivalently, y = C e^x + D e^−x (the exponential form the same solution space, expressed in the exponential basis).

The importance of y'' = y:

  • It is the equation for exponential growth/decay processes at the second-order
    level (in contrast to the harmonic-oscillator equation y'' = −y, whose
    solutions are sin and cos).
  • It is the equation for the catenary (hanging cable).
  • It is the equation for the rapidity in special relativity.
  • It is the differential equation solved by the hyperbolic functions in the same
    way that y'' = −y is solved by the trigonometric functions.

The contrast:

  y'' + y = 0  ⇒  y = A cos x + B sin x      (oscillation; trigonometric).
  y'' − y = 0  ⇒  y = A cosh x + B sinh x    (exponential; hyperbolic).

The sign of the equation determines whether the solutions oscillate or grow exponentially. The hyperbolic functions and the trigonometric functions are the two fundamental solution bases of the two sign choices.

Worked example solve y'' = 4y with y(0) = 1, y'(0) = 0:

  General solution:  y = A cosh(2x) + B sinh(2x).
  y(0) = A = 1.
  y'(0) = 2B = 0 ⇒ B = 0.
  Solution:  y = cosh(2x).

Worked example solve y'' = 9y with y(0) = 2, y'(0) = 3:

  y = A cosh(3x) + B sinh(3x).
  y(0) = A = 2.
  y'(0) = 3B = 3 ⇒ B = 1.
  Solution:  y = 2 cosh(3x) + sinh(3x).

The hyperbolic functions therefore play the same role for y'' = y that the trigonometric functions play for y'' = −y. This is the structural reason they appear in every exponential-type differential equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. INVERSE HYPERBOLIC FUNCTIONS AND THEIR DERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse hyperbolic functions are the inverses of the six hyperbolic functions (restricted to appropriate domains to make them invertible). The three most important:

  ARCSINH:  y = sinh⁻¹ x  ⇔  x = sinh y.
    Domain ℝ,  range ℝ.
    Logarithmic form:  sinh⁻¹ x = ln(x + √(x² + 1)).
    Derivative:  (sinh⁻¹ x)' = 1/√(x² + 1).

  ARCCOSH:  y = cosh⁻¹ x  ⇔  x = cosh y.
    Domain [1, ∞),  range [0, ∞).
    Logarithmic form:  cosh⁻¹ x = ln(x + √(x² − 1)).
    Derivative:  (cosh⁻¹ x)' = 1/√(x² − 1)   for x > 1.

  ARCTANH:  y = tanh⁻¹ x  ⇔  x = tanh y.
    Domain (−1, 1),  range ℝ.
    Logarithmic form:  tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x)).
    Derivative:  (tanh⁻¹ x)' = 1/(1 − x²)   for |x| < 1.

The other three:

  coth⁻¹ x = (1/2) ln((x + 1)/(x − 1)),  domain |x| > 1.
    Derivative:  (coth⁻¹ x)' = 1/(1 − x²)   for |x| > 1.
    (Same formula as tanh⁻¹, but on the outer branch.)

  sech⁻¹ x = ln((1 + √(1 − x²))/x),  domain (0, 1].
    Derivative:  (sech⁻¹ x)' = −1/(x√(1 − x²))   for 0 < x < 1.

  csch⁻¹ x = ln((1 + √(1 + x²))/|x|),  domain x ≠ 0.
    Derivative:  (csch⁻¹ x)' = −1/(|x|√(1 + x²))   for x ≠ 0.

The three most important inverse hyperbolic derivatives:

  (sinh⁻¹ x)' = 1/√(x² + 1).
  (cosh⁻¹ x)' = 1/√(x² − 1).
  (tanh⁻¹ x)' = 1/(1 − x²).

These are the reciprocal-radical formulas that arise in the hyperbolic substitutions for integrals. They are the hyperbolic analogues of the inverse trigonometric derivatives:

  (arcsin x)' = 1/√(1 − x²).
  (arccos x)' = −1/√(1 − x²).
  (arctan x)' = 1/(1 + x²).

The sign differences (plus vs. minus in the radical, minus vs. plus in the denominator) reflect the sign difference in the hyperbolic identity cosh² x − sinh² x = 1 vs. the trigonometric identity cos² x + sin² x = 1.

The logarithmic forms:

  sinh⁻¹ x = ln(x + √(x² + 1)).
  cosh⁻¹ x = ln(x + √(x² − 1))   (for x ≥ 1).
  tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x))   (for |x| < 1).

These logarithmic forms are the reason the inverse hyperbolic functions are used in integration: ∫ dx/√(x² + a²) = sinh⁻¹(x/a) + C = ln(x + √(x² + a²)) + C, and the logarithm arises naturally from the inverse hyperbolic function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE HYPERBOLIC SUBSTITUTIONS FOR RADICALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The hyperbolic functions provide the simplest substitutions for the radicals √(a² + x²) and √(x² − a²):

  √(a² + x²):   x = a sinh t,  dx = a cosh t dt,  √(a² + x²) = a cosh t.
  √(x² − a²):   x = a cosh t,  dx = a sinh t dt,  √(x² − a²) = a sinh t.

For √(a² − x²), the trigonometric substitution x = a sin θ remains standard; there is no real hyperbolic substitution (because a² − a² sinh² t would be negative for real t).

Worked example ∫ dx/√(x² + 4):

  Substitute x = 2 sinh t, dx = 2 cosh t dt, √(x² + 4) = 2 cosh t.
  ∫ (2 cosh t)/(2 cosh t) dt = ∫ dt = t + C = sinh⁻¹(x/2) + C
                              = ln|x + √(x² + 4)| + C.

Worked example ∫ dx/√(x² − 9):

  Substitute x = 3 cosh t, dx = 3 sinh t dt, √(x² − 9) = 3 sinh t.
  ∫ (3 sinh t)/(3 sinh t) dt = ∫ dt = t + C = cosh⁻¹(x/3) + C
                              = ln|x + √(x² − 9)| + C   (for x > 3).

Worked example ∫ √(a² + x²) dx:

  Substitute x = a sinh t, dx = a cosh t dt, √(a² + x²) = a cosh t.
  ∫ a² cosh² t dt = a² ∫ (1 + cosh 2t)/2 dt = a²(t/2 + sinh 2t/4) + C.
  Back-substitute: t = sinh⁻¹(x/a), sinh 2t = 2 sinh t cosh t = 2(x/a)(√(a² + x²)/a).
  Result: a²(sinh⁻¹(x/a)/2 + x√(a² + x²)/(2a²)) + C
        = (x/2)√(a² + x²) + (a²/2) sinh⁻¹(x/a) + C
        = (x/2)√(a² + x²) + (a²/2) ln(x + √(a² + x²)) + C.

The hyperbolic substitution is generally the most efficient way to integrate reciprocal-radical integrals of the form 1/√(x² ± a²) and the radical forms √(a² + x²) and √(x² − a²). It is also the cleanest way to obtain the standard antiderivative formulas for these radicals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. TAYLOR SERIES OF sinh AND cosh
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Maclaurin series of sinh and cosh are:

  sinh x = x + x³/3! + x⁵/5! + x⁷/7! + …
         = Σ from n=0 to ∞ x^(2n+1)/(2n+1)!

  cosh x = 1 + x²/2! + x⁴/4! + x⁶/6! + …
         = Σ from n=0 to ∞ x^(2n)/(2n)!

The derivation uses the derivatives at 0:

  sinh 0 = 0,  (sinh)' 0 = cosh 0 = 1,  (sinh)'' 0 = sinh 0 = 0,  (sinh)''' 0 = cosh 0 = 1, …
  cosh 0 = 1,  (cosh)' 0 = sinh 0 = 0,  (cosh)'' 0 = cosh 0 = 1,  (cosh)''' 0 = sinh 0 = 0, …

So the derivatives at 0 alternate 0, 1, 0, 1, … for sinh and 1, 0, 1, 0, … for cosh. This gives the odd-power series for sinh and the even-power series for cosh.

The series converge for all real x (radius of convergence ∞). They are the hyperbolic analogues of the trigonometric series:

  sin x  = x − x³/3! + x⁵/5! − x⁷/7! + …    (alternating signs).
  sinh x = x + x³/3! + x⁵/5! + x⁷/7! + …    (all positive).

  cos x  = 1 − x²/2! + x⁴/4! − x⁶/6! + …    (alternating signs).
  cosh x = 1 + x²/2! + x⁴/4! + x⁶/6! + …    (all positive).

The only difference is the alternating signs (trigonometric) vs. all-positive terms (hyperbolic). This reflects y'' = −y vs. y'' = y: the solutions of the differential equations have series with the corresponding sign patterns.

The exponential connections:

  e^x = cosh x + sinh x = Σ from n=0 to ∞ x^n/n!.
  e^−x = cosh x − sinh x.

These are the fundamental relationships between the exponential and the hyperbolic functions. They are the reason the hyperbolic functions are sometimes called the "even and odd parts" of e^x:

  cosh x = (e^x + e^−x)/2   (the even part of e^x).
  sinh x = (e^x − e^−x)/2   (the odd part of e^x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. APPLICATIONS OF HYPERBOLIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hyperbolic functions appear wherever exponential growth or decay processes are modelled by second-order differential equations:

CATENARY (hanging cable):

  A uniform flexible cable hanging between two supports forms the catenary
  y = a cosh(x/a). This is the solution of the differential equation y'' = (1/a²)y
  with the boundary conditions y(0) = a and y'(0) = 0. The Gateway Arch in St.
  Louis (Missouri) is an inverted catenary.

SPECIAL RELATIVITY (rapidity):

  The rapidity φ of a boost with velocity v is defined by:
    tanh φ = v/c,
    cosh φ = γ = 1/√(1 − v²/c²),
    sinh φ = γ v/c.
  The Lorentz transformation is a hyperbolic rotation in the (ct, x) plane:
    ct' = ct cosh φ − x sinh φ,
    x'  = −ct sinh φ + x cosh φ.
  The hyperbolic functions parametrize the Lorentz group the way trigonometric
  functions parametrize the rotation group.

HYPERBOLIC GEOMETRY:

  The hyperbolic functions parametrize the hyperbola x² − y² = 1:
    x = cosh t, y = sinh t, so x² − y² = cosh² t − sinh² t = 1.
  In hyperbolic geometry (the geometry of constant negative curvature),
  hyperbolic functions replace the trigonometric functions of Euclidean geometry.

EXPONENTIAL GROWTH/DECAY AT SECOND ORDER:

  The equation y'' = k² y has solutions y = A cosh(kx) + B sinh(kx). This arises
  in beam bending, thermal diffusion, population models, and quantum tunneling.

BEAM BENDING (Euler–Bernoulli theory):

  The deflection y(x) of a beam under a load q(x) satisfies
    EI y⁽⁴⁾ = q(x),
  which after integration involves cosh and sinh in the homogeneous solution.

SOLITON PHYSICS:

  The soliton (a self-reinforcing solitary wave) has a sech² profile:
    y(x) = A sech²(B(x − ct)),
  because sech² is the shape that balances dispersion and nonlinearity in the
  Korteweg–de Vries equation.

The hyperbolic functions are therefore the natural basis for every exponential-
type differential equation, just as the trigonometric functions are the natural
basis for every oscillatory differential equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. COMPARISON WITH TRIGONOMETRIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  TRIGONOMETRIC                  HYPERBOLIC
  ────────────────────────────   ──────────────────────────────
  sin x = (e^(ix) − e^(−ix))/(2i) sinh x = (e^x − e^−x)/2
  cos x = (e^(ix) + e^(−ix))/2    cosh x = (e^x + e^−x)/2
  sin² x + cos² x = 1             cosh² x − sinh x = 1
  (sin x)' = cos x                (sinh x)' = cosh x
  (cos x)' = −sin x               (cosh x)' = sinh x
  (tan x)' = sec² x               (tanh x)' = sech² x
  (cot x)' = −csc² x              (coth x)' = −csch² x
  (sec x)' = sec x tan x          (sech x)' = −sech x tanh x
  (csc x)' = −csc x cot x         (csch x)' = −csch x coth x
  y'' + y = 0 (oscillation)       y'' − y = 0 (exponential)
  Parametrizes circle             Parametrizes hyperbola
  Period 2π                       No period
  Bounded range                   Unbounded (sinh, cosh, tanh, coth)
  Taylor: alternating signs       Taylor: all positive terms

The two families are structurally parallel. The differences the sign in the identity, the sign in (cosh x)', the sign of the ODE, and the presence or absence of the imaginary unit in the exponential definitions all stem from the sign difference between the circle equation (x² + y² = 1) and the hyperbola equation (x² − y² = 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Evaluate:

  sinh 0 = 0.
  cosh 0 = 1.
  tanh 0 = 0.
  sech 0 = 1.
  sinh(1) ≈ 1.175,  cosh(1) ≈ 1.543.

Problem 2 Verify the identity:

  At x = 1:  cosh²(1) − sinh²(1) ≈ 1.543² − 1.175² ≈ 2.381 − 1.381 = 1.000.  ✔

Problem 3 Given cosh x = 5, find sinh x:

  sinh² x = cosh² x − 1 = 25 − 1 = 24.
  sinh x = ±√24 = ±2√6.

Problem 4 Derivative:

  d/dx sinh(3x) = 3 cosh(3x).
  d/dx cosh(x²) = 2x sinh(x²).
  d/dx tanh(5x) = 5 sech²(5x).
  d/dx sech(x³) = −3x² sech(x³) tanh(x³).

Problem 5 Combination derivative:

  y = 3 sinh x + 4 cosh x.
  y' = 3 cosh x + 4 sinh x.

  y = 4 sinh(2x) + 3 cosh(x²) − 5 tanh x.
  y' = 8 cosh(2x) + 6x sinh(x²) − 5 sech² x.

Problem 6 Integral:

  ∫ (5 cosh x − 2 sinh x) dx = 5 sinh x − 2 cosh x + C.
  ∫ tanh x dx = ln(cosh x) + C.
  ∫ sinh(3x) dx = (1/3) cosh(3x) + C.
  ∫ sech² x dx = tanh x + C.

Problem 7 ODE:

  y'' = 4y, y(0) = 1, y'(0) = 0  ⇒  y = cosh(2x).
  y'' = 9y, y(0) = 2, y'(0) = 3  ⇒  y = 2 cosh(3x) + sinh(3x).

Problem 8 Inverse hyperbolic derivative:

  d/dx sinh⁻¹ x = 1/√(x² + 1).
  d/dx cosh⁻¹ x = 1/√(x² − 1)  (x > 1).
  d/dx tanh⁻¹ x = 1/(1 − x²)  (|x| < 1).

Problem 9 Hyperbolic substitution:

  ∫ dx/√(x² + 4) = sinh⁻¹(x/2) + C = ln(x + √(x² + 4)) + C.
  ∫ dx/√(x² − 9) = cosh⁻¹(x/3) + C = ln(x + √(x² − 9)) + C   (x > 3).

Problem 10 Taylor approximation:

  sinh(0.1) ≈ 0.1 + 0.1³/6 = 0.1 + 0.0001667 = 0.1001667.
  cosh(0.1) ≈ 1 + 0.1²/2 = 1 + 0.005 = 1.005.
  Actual sinh(0.1) ≈ 0.10016675, actual cosh(0.1) ≈ 1.00500417.

Problem 11 Catenary:

  The catenary y = 10 cosh(x/10) has slope y' = sinh(x/10).
  At x = 10: slope = sinh(1) ≈ 1.1752.
  At x = 0: slope = 0 (the lowest point).

Problem 12 Rapidity:

  A particle moves at v = 0.6 c.
  tanh φ = 0.6 ⇒ φ = arctanh(0.6) = (1/2) ln((1 + 0.6)/(1 − 0.6)) = (1/2) ln(4) = ln 2 ≈ 0.6931.
  cosh φ = γ = 1/√(1 − 0.36) = 1/0.8 = 1.25.
  sinh φ = γ v/c = 1.25 × 0.6 = 0.75.
  Check: cosh² φ − sinh² φ = 1.5625 − 0.5625 = 1.  ✔

These examples cover the full range: evaluation, identity, derivatives, combinations, integrals, ODEs, inverse hyperbolic derivatives, hyperbolic substitutions, Taylor approximation, catenary, and rapidity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Adding a minus sign to (cosh x)'.
    (cosh x)' = sinh x, not −sinh x. The plus sign is the crucial difference from
    (cos x)' = −sin x.

  Mistake 2: Mis-stating the fundamental identity.
    cosh² x − sinh² x = 1 (minus sign), not +sinh².

  Mistake 3: Forgetting the chain-rule factor.
    d/dx sinh(4x) = 4 cosh(4x), not cosh(4x).

  Mistake 4: Confusing sech x with sec x, or csch x with csc x.
    sech/csch are hyperbolic; sec/csc are trigonometric. Their derivatives differ.

  Mistake 5: Forgetting the minus signs in the reciprocal derivatives.
    (coth x)' = −csch² x, (sech x)' = −sech x tanh x,
    (csch x)' = −csch x coth x. All three have minus signs.

  Mistake 6: Using hyperbolic substitution for √(a² − x²).
    There is no real hyperbolic substitution for √(a² − x²); use x = a sin θ.

  Mistake 7: Misapplying the ODE y'' = y vs. y'' = −y.
    y'' = y has solutions y = A cosh x + B sinh x (exponential).
    y'' = −y has solutions y = A cos x + B sin x (oscillation).

  Mistake 8: Confusing the logarithmic forms of the inverse hyperbolic functions.
    sinh⁻¹ x = ln(x + √(x² + 1)).
    cosh⁻¹ x = ln(x + √(x² − 1)).
    tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x)).
    The sign in the radical (plus vs. minus) and the form of the logarithm differ.

  Mistake 9: Forgetting the absolute value in ln|sinh x| for ∫ coth x dx.
    sinh x can be negative for x < 0, so the absolute value is required.

  Mistake 10: Confusing the Taylor series signs.
    sin x = x − x³/3! + x⁵/5! − … (alternating).
    sinh x = x + x³/3! + x⁵/5! + … (all positive).

  Mistake 11: Forgetting the exponential decomposition.
    cosh x + sinh x = e^x, cosh x − sinh x = e^−x.
    These are the reason hyperbolic functions are the natural basis for
    exponential problems.

  Mistake 12: Misidentifying the catenary as a parabola.
    The hanging cable is a cosh curve, not a parabola. The parabolic
    approximation is only valid for small sag.

  Mistake 13: Mis-stating the rapidity relation.
    tanh φ = v/c, not tan φ = v/c. The hyperbolic tangent is the correct
    velocity parameter in special relativity.

  Mistake 14: Forgetting to verify by differentiation.
    Always differentiate the result. This catches sign errors, wrong factors,
    and chain-rule omissions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS
    sinh x = (e^x − e^−x)/2,   cosh x = (e^x + e^−x)/2.
    tanh x = sinh x/cosh x,    coth x = cosh x/sinh x.
    sech x = 1/cosh x,         csch x = 1/sinh x.

  EXPONENTIAL DECOMPOSITION
    cosh x + sinh x = e^x.
    cosh x − sinh x = e^−x.

  FUNDAMENTAL IDENTITY
    cosh² x − sinh² x = 1.

  RELATED IDENTITIES
    1 − tanh² x = sech² x.
    coth² x − 1 = csch² x.
    sinh(x ± y) = sinh x cosh y ± cosh x sinh y.
    cosh(x ± y) = cosh x cosh y ± sinh x sinh y.
    sinh 2x = 2 sinh x cosh x.
    cosh 2x = cosh² x + sinh² x = 2 cosh² x − 1 = 2 sinh² x + 1.

  DERIVATIVES
    (sinh x)' = cosh x.
    (cosh x)' = sinh x.
    (tanh x)' = sech² x.
    (coth x)' = −csch² x.
    (sech x)' = −sech x tanh x.
    (csch x)' = −csch x coth x.

  CHAIN RULE VERSIONS
    (sinh u)' = cosh u · u'.
    (cosh u)' = sinh u · u'.
    (tanh u)' = sech² u · u'.
    (coth u)' = −csch² u · u'.
    (sech u)' = −sech u tanh u · u'.
    (csch u)' = −csch u coth u · u'.

  INTEGRALS
    ∫ sinh x dx = cosh x + C.
    ∫ cosh x dx = sinh x + C.
    ∫ sech² x dx = tanh x + C.
    ∫ csch² x dx = −coth x + C.
    ∫ sech x tanh x dx = −sech x + C.
    ∫ csch x coth x dx = −csch x + C.
    ∫ tanh x dx = ln(cosh x) + C.
    ∫ coth x dx = ln|sinh x| + C.
    ∫ sech x dx = arctan(sinh x) + C = 2 arctan(e^x) + C.
    ∫ csch x dx = ln|tanh(x/2)| + C.

  ODE
    y'' − y = 0  ⇒  y = A cosh x + B sinh x.
    y'' − k² y = 0  ⇒  y = A cosh(kx) + B sinh(kx).
    (Contrast: y'' + y = 0 ⇒ y = A cos x + B sin x.)

  INVERSE HYPERBOLIC
    sinh⁻¹ x = ln(x + √(x² + 1)),    (sinh⁻¹ x)' = 1/√(x² + 1).
    cosh⁻¹ x = ln(x + √(x² − 1)),    (cosh⁻¹ x)' = 1/√(x² − 1)   (x > 1).
    tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x)),  (tanh⁻¹ x)' = 1/(1 − x²)   (|x| < 1).

  HYPERBOLIC SUBSTITUTIONS
    √(a² + x²):  x = a sinh t,  dx = a cosh t dt,  √(a² + x²) = a cosh t.
    √(x² − a²):  x = a cosh t,  dx = a sinh t dt,  √(x² − a²) = a sinh t.
    √(a² − x²):  no real hyperbolic substitution; use x = a sin θ.

  TAYLOR SERIES
    sinh x = x + x³/3! + x⁵/5! + … = Σ x^(2n+1)/(2n+1)!
    cosh x = 1 + x²/2! + x⁴/4! + … = Σ x^(2n)/(2n)!

  WORKED EXAMPLE RESULTS
    sinh 0 = 0,  cosh 0 = 1,  tanh 0 = 0,  sech 0 = 1.
    sinh(1) ≈ 1.175,  cosh(1) ≈ 1.543,  tanh(1) ≈ 0.762.
    Given cosh x = 5:  sinh x = ±2√6.
    d/dx sinh(3x) = 3 cosh(3x).
    d/dx cosh(x²) = 2x sinh(x²).
    d/dx tanh(5x) = 5 sech²(5x).
    y = 3 sinh x + 4 cosh x ⇒ y' = 3 cosh x + 4 sinh x.
    ∫ (5 cosh x − 2 sinh x) dx = 5 sinh x − 2 cosh x + C.
    ∫ tanh x dx = ln(cosh x) + C.
    y'' = 4y, y(0) = 1, y'(0) = 0 ⇒ y = cosh(2x).
    y'' = 9y, y(0) = 2, y'(0) = 3 ⇒ y = 2 cosh(3x) + sinh(3x).
    ∫ dx/√(x² + 4) = sinh⁻¹(x/2) + C = ln(x + √(x² + 4)) + C.
    ∫ dx/√(x² − 9) = cosh⁻¹(x/3) + C = ln(x + √(x² − 9)) + C   (x > 3).
    sinh(0.1) ≈ 0.1001667,  cosh(0.1) ≈ 1.005.
    Catenary y = 10 cosh(x/10): y'(10) = sinh(1) ≈ 1.1752.
    Rapidity v = 0.6c: φ = ln 2 ≈ 0.6931, γ = 1.25, sinh φ = 0.75.

  APPLICATIONS
    Catenary (hanging cable, Gateway Arch), rapidity in special relativity,
    hyperbolic geometry, beam bending, thermal diffusion, quantum tunneling,
    soliton physics (sech² profile).

  COMMON MISTAKES
    Adding a minus sign to (cosh x)'; mis-stating the identity; forgetting the
    chain-rule factor; confusing sech with sec or csch with csc; forgetting the
    minus signs in the reciprocal derivatives; using hyperbolic substitution for
    √(a² − x²); misapplying y'' = y vs. y'' = −y; confusing the inverse
    hyperbolic logarithmic forms; forgetting the absolute value in ln|sinh x|;
    confusing Taylor series signs; forgetting the exponential decomposition;
    misidentifying the catenary as a parabola; mis-stating the rapidity relation;
    not verifying by differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Hyperbolic functions are defined via exponentials and parametrize the
  hyperbola x² − y² = 1. They are the natural solutions of the differential
  equation y'' = y, they satisfy the fundamental identity cosh² x − sinh² x = 1,
  their derivatives mirror the trigonometric derivatives with one crucial sign
  difference (cosh x)' = sinh x, and they provide the hyperbolic substitutions
  for radicals √(a² + x²) and √(x² − a²) as well as the catenary and the rapidity.

The five operational truths:

  1. The definitions via exponentials are the source of everything.
       sinh x = (e^x − e^−x)/2, cosh x = (e^x + e^−x)/2. Every identity,
       derivative, integral, and application follows from these definitions.
       The exponential decomposition cosh x ± sinh x = e^(±x) is the
       fundamental structural fact.

  2. The fundamental identity has a minus sign.
       cosh² x − sinh² x = 1. This is the hyperbolic analogue of
       sin² x + cos² x = 1 with the sign flipped. It is the equation of the
       hyperbola x² − y² = 1 (parametrized by x = cosh t, y = sinh t), and it
       is the reason the hyperbolic functions are called "hyperbolic."

  3. The derivatives mirror the trigonometric derivatives, with one crucial
     sign difference.
       (sinh x)' = cosh x and (cosh x)' = sinh x (no minus sign!).
       (sin x)' = cos x and (cos x)' = −sin x (minus sign).
       This single difference is the reason hyperbolic functions model
       exponential growth (y'' = y) rather than oscillation (y'' = −y).

  4. Hyperbolic functions solve y'' = y.
       The general solution is y = A cosh x + B sinh x. This is the equation
       for exponential-type growth/decay processes at second order: the
       catenary (hanging cable), the rapidity (special relativity), beam
       bending, thermal diffusion, quantum tunneling, and soliton physics.

  5. The hyperbolic substitutions simplify radicals √(a² + x²) and √(x² − a²).
       x = a sinh t for √(a² + x²); x = a cosh t for √(x² − a²). For
       √(a² − x²), the trigonometric substitution remains standard. The
       inverse hyperbolic derivatives 1/√(x² + 1), 1/√(x² − 1), 1/(1 − x²)
       are the reciprocal-radical antiderivatives that arise from these
       substitutions.

Hyperbolic functions are the exponential counterpart of the trigonometric
functions. Their definitions via e^x and e^−x, their identity with the minus
sign, their derivative with the sign difference in (cosh x)' = sinh x, their
differential equation y'' = y, their inverse hyperbolic derivatives, and their
substitutions for radicals all of these are the systematic counterparts of
the trigonometric structure, with the sign differences reflecting the circle
vs. hyperbola distinction. Master the exponential definitions, the fundamental
identity, the derivative table, the ODE y'' = y, and the hyperbolic
substitutions, and the entire hyperbolic calculus becomes as natural and as
powerful a tool as the trigonometric calculus.
  `,
  examples: [
    "Definitions: sinh x = (e^x − e^−x)/2, cosh x = (e^x + e^−x)/2",
    "Exponential decomposition: cosh x + sinh x = e^x, cosh x − sinh x = e^−x",
    "Values at 0: sinh 0 = 0, cosh 0 = 1, tanh 0 = 0, sech 0 = 1",
    "Sample values: sinh(1) ≈ 1.175, cosh(1) ≈ 1.543, tanh(1) ≈ 0.762, sinh(2) ≈ 3.627, cosh(2) ≈ 3.762",
    "Fundamental identity: cosh² x − sinh² x = 1",
    "Related identities: 1 − tanh² x = sech² x; coth² x − 1 = csch² x",
    "Addition formulas: sinh(x ± y) = sinh x cosh y ± cosh x sinh y; cosh(x ± y) = cosh x cosh y ± sinh x sinh y",
    "Double-angle: sinh 2x = 2 sinh x cosh x; cosh 2x = cosh² x + sinh² x",
    "Derivatives: (sinh x)' = cosh x, (cosh x)' = sinh x, (tanh x)' = sech² x, (coth x)' = −csch² x, (sech x)' = −sech x tanh x, (csch x)' = −csch x coth x",
    "Key contrast: (cosh x)' = sinh x (no minus sign), while (cos x)' = −sin x",
    "Chain rule: d/dx sinh(3x) = 3 cosh(3x); d/dx cosh(x²) = 2x sinh(x²); d/dx tanh(5x) = 5 sech²(5x); d/dx sech(x³) = −3x² sech(x³) tanh(x³)",
    "Integrals: ∫ sinh x dx = cosh x + C; ∫ cosh x dx = sinh x + C; ∫ sech² x dx = tanh x + C; ∫ csch² x dx = −coth x + C",
    "Logarithmic integrals: ∫ tanh x dx = ln(cosh x) + C; ∫ coth x dx = ln|sinh x| + C",
    "Integral: ∫ (5 cosh x − 2 sinh x) dx = 5 sinh x − 2 cosh x + C",
    "ODE: y'' − y = 0 ⇒ y = A cosh x + B sinh x",
    "ODE solution: y'' = 4y, y(0) = 1, y'(0) = 0 ⇒ y = cosh(2x)",
    "ODE solution: y'' = 9y, y(0) = 2, y'(0) = 3 ⇒ y = 2 cosh(3x) + sinh(3x)",
    "Contrast: y'' + y = 0 ⇒ y = A cos x + B sin x (oscillation vs. exponential growth)",
    "Inverse hyperbolic: sinh⁻¹ x = ln(x + √(x² + 1)); cosh⁻¹ x = ln(x + √(x² − 1)); tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x))",
    "Inverse hyperbolic derivatives: (sinh⁻¹ x)' = 1/√(x² + 1); (cosh⁻¹ x)' = 1/√(x² − 1); (tanh⁻¹ x)' = 1/(1 − x²)",
    "Hyperbolic substitutions: x = a sinh t for √(a² + x²); x = a cosh t for √(x² − a²)",
    "No real hyperbolic substitution for √(a² − x²) use x = a sin θ",
    "∫ dx/√(x² + 4) = sinh⁻¹(x/2) + C = ln(x + √(x² + 4)) + C",
    "∫ dx/√(x² − 9) = cosh⁻¹(x/3) + C = ln(x + √(x² − 9)) + C (x > 3)",
    "Taylor series: sinh x = x + x³/3! + x⁵/5! + …; cosh x = 1 + x²/2! + x⁴/4! + …",
    "Contrast: sin x = x − x³/3! + x⁵/5! − … (alternating); cos x = 1 − x²/2! + x⁴/4! − …",
    "Taylor approximation: sinh(0.1) ≈ 0.1001667; cosh(0.1) ≈ 1.005",
    "Catenary: y = a cosh(x/a) hanging cable; Gateway Arch is inverted catenary",
    "Catenary slope: y = 10 cosh(x/10) ⇒ y'(10) = sinh(1) ≈ 1.1752",
    "Rapidity: tanh φ = v/c, cosh φ = γ = 1/√(1 − v²/c²), sinh φ = γ v/c",
    "Rapidity example: v = 0.6c ⇒ φ = ln 2 ≈ 0.6931, γ = 1.25, sinh φ = 0.75",
    "Lorentz transformation as hyperbolic rotation: ct' = ct cosh φ − x sinh φ, x' = −ct sinh φ + x cosh φ",
    "Hyperbola parametrization: x = cosh t, y = sinh t satisfies x² − y² = 1",
    "Comparison: cos² + sin² = 1 (circle) vs. cosh² − sinh² = 1 (hyperbola)",
    "Applications: catenary (hanging cable), rapidity (special relativity), hyperbolic geometry, beam bending, thermal diffusion, quantum tunneling, soliton sech² profile",
    "Common error: adding a minus sign to (cosh x)' it is sinh x, not −sinh x",
    "Common error: mis-stating the identity cosh² x − sinh² x = 1 (minus, not plus)",
    "Common error: forgetting the chain-rule factor d/dx sinh(4x) = 4 cosh(4x)",
    "Common error: confusing sech with sec, or csch with csc",
    "Common error: forgetting the minus signs in (coth x)', (sech x)', (csch x)'",
    "Common error: using hyperbolic substitution for √(a² − x²) use x = a sin θ",
    "Common error: misapplying y'' = y vs. y'' = −y sign determines exponential vs. oscillation",
    "Common error: confusing the inverse hyperbolic logarithmic forms plus vs. minus in the radical",
    "Common error: forgetting the absolute value in ln|sinh x| for ∫ coth x dx",
    "Common error: confusing Taylor series signs sinh has all positive terms, sin has alternating signs",
    "Common error: misidentifying the catenary as a parabola the hanging cable is cosh",
    "Common error: mis-stating the rapidity relation tanh φ = v/c, not tan φ = v/c",
    "Common error: not verifying by differentiation",
  ],
};

export default topic;