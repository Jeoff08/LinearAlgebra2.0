// filename: derivatives-of-hyperbolic-functions-calculus.ts

const topic = {
  id: "derivatives-of-hyperbolic-functions-calculus",
  title: "Derivatives of Hyperbolic Functions A Calculus Perspective",
  summary:
    "Hyperbolic functions sinh x, cosh x, tanh x, coth x, sech x, csch x are defined via exponentials and are the natural solutions of the differential equation y'' = y. In calculus, their derivatives mirror the trigonometric derivatives with a crucial sign difference: (sinh x)' = cosh x and (cosh x)' = sinh x (no minus sign), and the identities cosh² x − sinh² x = 1 make the hyperbolic substitution work for √(a² + x²) and √(x² − a²). This treatment develops the exponential definitions, all six derivatives with derivations, the chain-rule versions, the second-derivative property y'' = y, the identities, the inverse hyperbolic functions and their derivatives, the hyperbolic substitutions, the applications (catenary, rapidity in special relativity, hyperbolic geometry), the Taylor series, and the standard pitfalls.",
  details: `
Hyperbolic functions are defined in terms of the exponential function. They arise naturally from the geometry of the hyperbola x² − y² = 1 (analogous to how trigonometric functions arise from the unit circle x² + y² = 1). In calculus they are the natural solutions of the differential equation y'' = y, they appear in hyperbolic substitutions for radicals, and they model catenaries, rapidity in special relativity, and hyperbolic geometry.

  • Definitions:  sinh x = (e^x − e^−x)/2,  cosh x = (e^x + e^−x)/2.
  • Identities:   cosh² x − sinh² x = 1,   sinh(x ± y) = sinh x cosh y ± cosh x sinh y,
                  cosh(x ± y) = cosh x cosh y ± sinh x sinh y,
                  sinh 2x = 2 sinh x cosh x,   cosh 2x = cosh² x + sinh² x.
  • Derivatives:  (sinh x)' = cosh x,  (cosh x)' = sinh x,
                  (tanh x)' = sech² x,  (coth x)' = −csch² x,
                  (sech x)' = −sech x tanh x,  (csch x)' = −csch x coth x.
  • Key contrast:  no minus sign in (cosh x)' = sinh x (unlike (cos x)' = −sin x).
  • Second derivatives:  (sinh x)'' = sinh x,  (cosh x)'' = cosh x  ⇒  y'' = y.
  • Inverse hyperbolic functions and their derivatives (arcsinh, arccosh, arctanh).
  • Hyperbolic substitutions for radicals:  x = a sinh t for √(a² + x²),
                                            x = a cosh t for √(x² − a²).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE EXPONENTIAL DEFINITIONS AND THE FUNDAMENTAL IDENTITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two basic hyperbolic functions are defined by

  sinh x = (e^x − e^−x)/2   (hyperbolic sine)
  cosh x = (e^x + e^−x)/2   (hyperbolic cosine).

From the definitions:

  cosh x + sinh x = e^x  (the "natural exponential" decomposition)
  cosh x − sinh x = e^−x.

The fundamental identity is

  cosh² x − sinh² x = 1.

Derivation:  cosh² x − sinh² x = [(e^x + e^−x)/2]² − [(e^x − e^−x)/2]²
             = [(e^2x + 2 + e^−2x) − (e^2x − 2 + e^−2x)]/4
             = [4]/4
             = 1.  ∎

This is the hyperbolic analogue of the Pythagorean identity sin² x + cos² x = 1. The sign difference (minus instead of plus) is the reason the hyperbolic derivatives have different signs than the trigonometric derivatives the sign structure is encoded in the identity.

The other four hyperbolic functions are defined by the ratios:

  tanh x = sinh x / cosh x   (hyperbolic tangent)
  coth x = cosh x / sinh x   (hyperbolic cotangent)
  sech x = 1 / cosh x        (hyperbolic secant)
  csch x = 1 / sinh x        (hyperbolic cosecant).

Domains:

  sinh, cosh:  ℝ  →  ℝ.
  tanh:        ℝ  →  (−1, 1)  (bounded; approaches ±1 as x → ±∞).
  coth:        ℝ \ {0}  →  (−∞, −1) ∪ (1, ∞).
  sech:        ℝ  →  (0, 1].
  csch:        ℝ \ {0}  →  ℝ \ {0}.

The hyperbolic functions are not periodic (unlike trigonometric functions). They are built from exponentials, so sinh and cosh grow exponentially as x → ∞.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE DERIVATIVES OF sinh x AND cosh x THE CORE FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivatives follow directly from the exponential definitions:

  d/dx (sinh x) = d/dx [(e^x − e^−x)/2] = (e^x + e^−x)/2 = cosh x.

  d/dx (cosh x) = d/dx [(e^x + e^−x)/2] = (e^x − e^−x)/2 = sinh x.

The key difference from trigonometry:

  d/dx (sin x)  =  cos x     (no minus sign)
  d/dx (cos x)  =  −sin x    (minus sign)
  d/dx (sinh x) =  cosh x    (no minus sign)
  d/dx (cosh x) =  sinh x    (no minus sign the crucial contrast)

The absence of the minus sign in (cosh x)' = sinh x is the single most important
distinction between hyperbolic and trigonometric derivatives. It is the reason
the hyperbolic functions satisfy y'' = y (not y'' = −y as the trigonometric
functions do), and it is why they model exponential growth/decay rather than
oscillation.

Higher derivatives:

  (sinh x)'   = cosh x
  (sinh x)''  = sinh x
  (sinh x)''' = cosh x
  (sinh x)⁽⁴⁾ = sinh x     a 2-cycle, not a 4-cycle.

  (cosh x)'   = sinh x
  (cosh x)''  = cosh x
  (cosh x)''' = sinh x
  (cosh x)⁽⁴⁾ = cosh x     a 2-cycle.

The higher derivatives of sinh and cosh cycle with period 2 (not period 4 as for sin and cos). This is the analytic signature of the differential equation y'' = y.

The exponential growth:

  cosh x ~ e^x / 2 as x → ∞,  cosh x ~ e^−x / 2 as x → −∞.
  sinh x ~ e^x / 2 as x → ∞,  sinh x ~ −e^−x / 2 as x → −∞.
  cosh x − sinh x = e^−x → 0 as x → ∞.

So cosh and sinh are asymptotically equal as x → ∞, with a small negative
correction: cosh x − sinh x = e^−x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE DERIVATIVES OF tanh x, coth x, sech x, csch x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The remaining four functions are ratios, so their derivatives follow from the quotient rule (or the chain rule on the reciprocal).

tanh x quotient rule:

  tanh x = sinh x / cosh x.

  d/dx (tanh x) = [cosh x · cosh x − sinh x · sinh x] / cosh² x
                = [cosh² x − sinh² x] / cosh² x
                = 1 / cosh² x
                = sech² x.  ∎

coth x quotient rule:

  coth x = cosh x / sinh x.

  d/dx (coth x) = [sinh x · sinh x − cosh x · cosh x] / sinh² x
                = [sinh² x − cosh² x] / sinh² x
                = −1 / sinh² x
                = −csch² x.  ∎

sech x chain rule on 1/cosh x = (cosh x)^−1:

  d/dx (sech x) = −(cosh x)^−2 · (cosh x)'
                = −(cosh x)^−2 · sinh x
                = −sinh x / cosh² x
                = −(1/cosh x)(sinh x / cosh x)
                = −sech x tanh x.  ∎

csch x chain rule on 1/sinh x = (sinh x)^−1:

  d/dx (csch x) = −(sinh x)^−2 · (sinh x)'
                = −(sinh x)^−2 · cosh x
                = −cosh x / sinh² x
                = −(1/sinh x)(cosh x / sinh x)
                = −csch x coth x.  ∎

The table:

  FUNCTION       DERIVATIVE
  ─────────────  ─────────────────────
  sinh x         cosh x
  cosh x         sinh x
  tanh x         sech² x
  coth x         −csch² x
  sech x         −sech x tanh x
  csch x         −csch x coth x

The sign pattern: sinh and cosh have positive derivatives; tanh has a positive derivative (sech² x ≥ 0); the "co-" functions (coth, sech, csch) have negative derivatives with minus signs. This mirrors the trigonometric structure (tan' = sec², cot' = −csc², sec' = sec·tan, csc' = −csc·cot), with the crucial difference that (cosh x)' = sinh x has no minus sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE CHAIN RULE VERSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a composite function u(x):

  d/dx [sinh u] = cosh u · u'
  d/dx [cosh u] = sinh u · u'
  d/dx [tanh u] = sech² u · u'
  d/dx [coth u] = −csch² u · u'
  d/dx [sech u] = −sech u · tanh u · u'
  d/dx [csch u] = −csch u · coth u · u'

Worked examples:

  d/dx sinh(3x) = 3 cosh(3x).
  d/dx cosh(x²) = 2x sinh(x²).
  d/dx tanh(5x) = 5 sech²(5x).
  d/dx sech(x³) = −3x² sech(x³) tanh(x³).
  d/dx coth(e^x) = −e^x csch²(e^x).
  d/dx csch(√x) = −(1/(2√x)) csch(√x) coth(√x).
  d/dx [sinh x]² = 2 sinh x · cosh x = sinh(2x).

Forgetting the chain-rule factor u' is the most common error in differentiating composite hyperbolic functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE SECOND DERIVATIVE AND THE DIFFERENTIAL EQUATION y'' = y
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Differentiating twice:

  (sinh x)'' = (cosh x)' = sinh x.
  (cosh x)'' = (sinh x)' = cosh x.

So both sinh x and cosh x satisfy

  y'' = y,

or in the form of a differential equation,

  y'' − y = 0.

This is the simplest second-order linear differential equation with constant coefficients. Its general solution is

  y = A cosh x + B sinh x

for constants A and B. Equivalently, y = C e^x + D e^−x (the exponential form the same solution space, expressed in the exponential basis).

The importance of y'' = y:

  • It is the equation for exponential growth/decay processes at the second-order
    level (in contrast to the harmonic-oscillator equation y'' = −y, whose
    solutions are sin and cos).
  • It is the equation for the catenary (hanging cable).
  • It is the equation for the rapidity in special relativity (the hyperbolic
    form of the Lorentz transformation).
  • It is the equation solved by the hyperbolic functions in the same way that
    y'' = −y is solved by the trigonometric functions.

The contrast:

  y'' + y = 0  ⇒  y = A cos x + B sin x      (oscillation; trigonometric).
  y'' − y = 0  ⇒  y = A cosh x + B sinh x    (exponential; hyperbolic).

The sign of the equation determines whether the solutions oscillate or grow exponentially. The trigonometric functions and the hyperbolic functions are the two solutions of the two sign choices.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMPARISON WITH TRIGONOMETRIC DERIVATIVES THE FULL TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  TRIGONOMETRIC        HYPERBOLIC
  ──────────────────   ──────────────────────
  (sin x)'  = cos x    (sinh x)' = cosh x
  (cos x)'  = −sin x   (cosh x)' = sinh x        ← no minus sign!
  (tan x)'  = sec² x   (tanh x)' = sech² x
  (cot x)'  = −csc² x  (coth x)' = −csch² x
  (sec x)'  = sec x tan x   (sech x)' = −sech x tanh x
  (csc x)'  = −csc x cot x  (csch x)' = −csch x coth x

The only difference in the pattern is the sign of (cos x)' vs. (cosh x)'. All other rules have the same sign structure. This is the single most memorable fact about hyperbolic derivatives.

Higher derivatives:

  TRIGONOMETRIC:  (sin x)' = cos x, (sin x)'' = −sin x, (sin x)''' = −cos x,
                  (sin x)⁽⁴⁾ = sin x   →  period 4.
  HYPERBOLIC:     (sinh x)' = cosh x, (sinh x)'' = sinh x, (sinh x)''' = cosh x,
                  (sinh x)⁽⁴⁾ = sinh x  →  period 2.

The 2-cycle of hyperbolic derivatives vs. the 4-cycle of trigonometric derivatives is the analytic consequence of y'' = y vs. y'' = −y.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. INVERSE HYPERBOLIC FUNCTIONS AND THEIR DERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse hyperbolic functions are the inverses of the six hyperbolic functions (restricted to appropriate domains to make them invertible).

  ARCSINH:  y = sinh⁻¹ x  ⇔  x = sinh y,   domain ℝ,   range ℝ.
    y = ln(x + √(x² + 1)).
    Derivative:  (sinh⁻¹ x)' = 1/√(x² + 1).

  ARCCOSH:  y = cosh⁻¹ x  ⇔  x = cosh y,   domain [1, ∞), range [0, ∞).
    y = ln(x + √(x² − 1)).
    Derivative:  (cosh⁻¹ x)' = 1/√(x² − 1)   for x > 1.

  ARCTANH:  y = tanh⁻¹ x  ⇔  x = tanh y,   domain (−1, 1), range ℝ.
    y = (1/2) ln((1 + x)/(1 − x)).
    Derivative:  (tanh⁻¹ x)' = 1/(1 − x²)   for |x| < 1.

  ARCCOTH:  y = coth⁻¹ x  ⇔  x = coth y,   domain |x| > 1.
    y = (1/2) ln((x + 1)/(x − 1)).
    Derivative:  (coth⁻¹ x)' = 1/(1 − x²)   for |x| > 1.

  ARCSECH:  y = sech⁻¹ x  ⇔  x = sech y,   domain (0, 1], range [0, ∞).
    y = ln((1 + √(1 − x²))/x).
    Derivative:  (sech⁻¹ x)' = −1/(x√(1 − x²))   for 0 < x < 1.

  ARCCSCH:  y = csch⁻¹ x  ⇔  x = csch y,   domain x ≠ 0, range x ≠ 0.
    y = ln((1 + √(1 + x²))/|x|)   (or with sign conventions).
    Derivative:  (csch⁻¹ x)' = −1/(|x|√(1 + x²))   for x ≠ 0.

The inverse hyperbolic derivatives:

  (sinh⁻¹ x)' = 1/√(x² + 1)
  (cosh⁻¹ x)' = 1/√(x² − 1)     for x > 1
  (tanh⁻¹ x)' = 1/(1 − x²)      for |x| < 1

These three are the most important. Note the reciprocal relationships with the radical forms of the trigonometric substitution:

  The derivative of arcsinh x is 1/√(x² + 1), which is the antiderivative of 1/√(x² + 1).
  The derivative of arccosh x is 1/√(x² − 1), which is the antiderivative of 1/√(x² − 1).
  The derivative of arctanh x is 1/(1 − x²), which is the antiderivative of 1/(1 − x²).

These formulas are the hyperbolic analogues of the inverse trigonometric derivatives:

  (arcsin x)' = 1/√(1 − x²)
  (arccos x)' = −1/√(1 − x²)
  (arctan x)' = 1/(1 + x²)

The sign differences (plus vs minus in the radical, minus vs plus in the denominator) reflect the sign difference in the hyperbolic identity cosh² − sinh² = 1 vs. the trigonometric identity cos² + sin² = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE HYPERBOLIC SUBSTITUTIONS FOR RADICALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The hyperbolic functions provide alternative substitutions for the trigonometric-substitution radicals √(a² + x²) and √(x² − a²):

  √(a² + x²):   x = a sinh t,  dx = a cosh t dt,  √(a² + x²) = a cosh t.
  √(x² − a²):   x = a cosh t,  dx = a sinh t dt,  √(x² − a²) = a sinh t.

For √(a² − x²), the trigonometric substitution x = a sin θ is the standard; there is no real hyperbolic substitution (because a² − a² sinh² t would be negative for real t).

Worked example ∫ dx/√(x² + a²):

  Substitute x = a sinh t, dx = a cosh t dt, √(x² + a²) = a cosh t.
  ∫ (a cosh t)/(a cosh t) dt = ∫ dt = t + C = arcsinh(x/a) + C = ln(x + √(x² + a²))/a + C.

  Compare with the trigonometric substitution: x = a tan θ, dx = a sec² θ dθ,
  √(a² + x²) = a sec θ:
  ∫ (a sec² θ)/(a sec θ) dθ = ∫ sec θ dθ = ln|sec θ + tan θ| + C = ln|x + √(x² + a²)| + C.

  Both substitutions give the same answer (with the same ln a absorbed into C).
  The hyperbolic substitution is often simpler because the antiderivative in t
  is just t, whose back-substitution is arcsinh (a single logarithm).

Worked example ∫ dx/√(x² − a²):

  Substitute x = a cosh t, dx = a sinh t dt, √(x² − a²) = a sinh t.
  ∫ (a sinh t)/(a sinh t) dt = ∫ dt = t + C = arccosh(x/a) + C = ln(x + √(x² − a²))/a + C.

  Compare with the trigonometric substitution: x = a sec θ, dx = a sec θ tan θ dθ,
  √(x² − a²) = a tan θ:
  ∫ (a sec θ tan θ)/(a tan θ) dθ = ∫ sec θ dθ = ln|sec θ + tan θ| + C
                                  = ln|x + √(x² − a²)| + C.

  Again, the same answer, with the hyperbolic substitution being simpler because
  the t-antiderivative is just t (no integration of sec θ needed).

The hyperbolic substitution is generally the most efficient way to integrate the reciprocal-radical integrals 1/√(x² ± a²). For general radical-quadratic integrals (e.g., ∫ x² √(a² + x²) dx), both substitutions work; the choice depends on which antiderivative is easier to compute. In practice, the trigonometric substitution is often preferred because the trigonometric antiderivatives are more familiar; but the hyperbolic substitution is generally cleaner.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. INTEGRATION OF HYPERBOLIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivatives of hyperbolic functions give the antiderivatives of the hyperbolic functions. Reading the derivative table backwards:

  ∫ cosh x dx = sinh x + C.
  ∫ sinh x dx = cosh x + C.
  ∫ sech² x dx = tanh x + C.
  ∫ csch² x dx = −coth x + C.
  ∫ sech x tanh x dx = −sech x + C.
  ∫ csch x coth x dx = −csch x + C.

The two "logarithmic" hyperbolic antiderivatives:

  ∫ tanh x dx = ln(cosh x) + C   (since (ln cosh x)' = tanh x).
  ∫ coth x dx = ln|sinh x| + C.

These follow from the logarithmic derivative pattern: (ln|f(x)|)' = f'(x)/f(x), so ∫ tanh x dx = ∫ (sinh x/cosh x) dx = ln(cosh x) + C.

For composite arguments:

  ∫ cosh(kx) dx = (1/k) sinh(kx) + C.
  ∫ sinh(kx) dx = (1/k) cosh(kx) + C.
  ∫ sech²(kx) dx = (1/k) tanh(kx) + C.

The hyperbolic antiderivatives are the hyperbolic analogues of the trigonometric antiderivatives; they follow the same reversal-of-derivative logic, with the sign differences already accounted for in the derivative table.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. TAYLOR SERIES OF sinh x AND cosh x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Taylor series around 0 (Maclaurin series) of sinh and cosh are:

  sinh x = x + x³/3! + x⁵/5! + x⁷/7! + …
         = Σ from n=0 to ∞ x^(2n+1)/(2n+1)!

  cosh x = 1 + x²/2! + x⁴/4! + x⁶/6! + …
         = Σ from n=0 to ∞ x^(2n)/(2n)!

The derivation uses the derivatives of sinh and cosh at 0:

  sinh 0 = 0,  (sinh)' 0 = cosh 0 = 1,  (sinh)'' 0 = sinh 0 = 0,  (sinh)''' 0 = cosh 0 = 1, …
  cosh 0 = 1,  (cosh)' 0 = sinh 0 = 0,  (cosh)'' 0 = cosh 0 = 1,  (cosh)''' 0 = sinh 0 = 0, …

So the derivatives at 0 alternate 0, 1, 0, 1, … for sinh and 1, 0, 1, 0, … for cosh. This gives the odd-power series for sinh and the even-power series for cosh.

The series converge for all real x (radius of convergence ∞). They are the hyperbolic analogues of the trigonometric series:

  sin x = x − x³/3! + x⁵/5! − x⁷/7! + …
  sinh x = x + x³/3! + x⁵/5! + x⁷/7! + …     (same but no alternating signs)

  cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + …
  cosh x = 1 + x²/2! + x⁴/4! + x⁶/6! + …     (same but no alternating signs)

The only difference is the alternating signs (trigonometric) vs. all-positive terms (hyperbolic). This reflects y'' = −y vs. y'' = y: the solutions of the differential equations have series with the corresponding sign patterns.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. APPLICATIONS IN PHYSICS AND ENGINEERING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hyperbolic functions model exponential growth and decay processes and appear wherever exponential solutions of differential equations arise:

CATENARY (hanging cable):

  A uniform flexible cable hanging between two supports forms a catenary:
    y = a cosh(x/a).
  The derivative is dy/dx = sinh(x/a). The catenary is the solution of the
  differential equation y'' = (1/a²) y with the appropriate boundary conditions.
  The Gateway Arch in St. Louis is an inverted catenary (a hyperbolic cosine).

SPECIAL RELATIVITY (rapidity):

  The rapidity φ of a boost with velocity v is defined by:
    tanh φ = v/c,
    cosh φ = γ = 1/√(1 − v²/c²)   (the Lorentz factor),
    sinh φ = γ v/c.
  The Lorentz transformation is a hyperbolic rotation in the (ct, x) plane:
    ct' = ct cosh φ − x sinh φ,
    x'  = −ct sinh φ + x cosh φ.
  The hyperbolic functions parametrize the Lorentz group the way trigonometric
  functions parametrize the rotation group.

HYPERBOLIC GEOMETRY:

  The hyperbolic functions parametrize the hyperbola x² − y² = 1:
    x = cosh t,  y = sinh t,
  so cosh² t − sinh² t = 1 is the equation of the hyperbola. The parameter t
  is not the angle (as in the circle) but the "hyperbolic angle" (or rapidity
  in special relativity).

EXPONENTIAL GROWTH/DECAY AT SECOND ORDER:

  The equation y'' = k² y has solutions y = A cosh(kx) + B sinh(kx).
  This arises in:
    • Beam bending (Euler–Bernoulli theory, with y'''' = q/EI in the general
      case, but y'' = ky in some simplified models).
    • Thermal diffusion in certain boundary-value problems.
    • Population models with second-order dynamics.
    • Quantum tunneling (the Schrödinger equation in a classically forbidden
      region has hyperbolic solutions).

The hyperbolic functions are the natural basis for exponential-type differential equations, just as the trigonometric functions are the natural basis for oscillatory equations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Basic derivative:

  d/dx sinh x = cosh x.
  d/dx cosh x = sinh x.
  d/dx tanh x = sech² x.
  d/dx coth x = −csch² x.
  d/dx sech x = −sech x tanh x.
  d/dx csch x = −csch x coth x.

Problem 2 Chain rule:

  d/dx sinh(3x) = 3 cosh(3x).
  d/dx cosh(x²) = 2x sinh(x²).
  d/dx tanh(5x) = 5 sech²(5x).
  d/dx sech(x³) = −3x² sech(x³) tanh(x³).

Problem 3 Combination:

  y = 4 sinh(2x) + 3 cosh(x²) − 5 tanh x.
  y' = 8 cosh(2x) + 6x sinh(x²) − 5 sech² x.

Problem 4 Product rule:

  y = x sinh x.
  y' = sinh x + x cosh x.

  y = e^x cosh x.
  y' = e^x cosh x + e^x sinh x = e^x(cosh x + sinh x) = e^x · e^x = e^(2x).

Problem 5 Quotient rule:

  y = sinh x / cosh x = tanh x.
  y' = sech² x  (as derived in §3).

Problem 6 Second derivative and the ODE y'' = y:

  y = cosh x: y' = sinh x, y'' = cosh x = y.  ✔
  y = sinh x: y' = cosh x, y'' = sinh x = y.  ✔

  Solve y'' = 9y with y(0) = 2, y'(0) = 0:
  General solution: y = A cosh(3x) + B sinh(3x).
  y(0) = A = 2.
  y'(0) = 3B = 0 ⇒ B = 0.
  Solution: y = 2 cosh(3x).

Problem 7 Inverse hyperbolic derivative:

  d/dx arcsinh x = 1/√(x² + 1).
  d/dx arccosh x = 1/√(x² − 1)   (x > 1).
  d/dx arctanh x = 1/(1 − x²)    (|x| < 1).

Problem 8 Integration:

  ∫ sinh x dx = cosh x + C.
  ∫ cosh x dx = sinh x + C.
  ∫ tanh x dx = ln(cosh x) + C.
  ∫ sech² x dx = tanh x + C.
  ∫ dx/√(x² + 4) = arcsinh(x/2) + C = ln|x + √(x² + 4)| + C.
  ∫ dx/√(x² − 9) = arccosh(x/3) + C = ln|x + √(x² − 9)| + C   (x > 3).

Problem 9 Taylor approximation:

  Approximate sinh(0.1) using the first two terms.
  sinh(0.1) ≈ 0.1 + 0.1³/6 = 0.1 + 0.001/6 ≈ 0.1 + 0.0001667 = 0.1001667.
  Actual sinh(0.1) ≈ 0.10016675. Accurate to seven decimal places.

Problem 10 Catenary:

  A cable has the shape y = 10 cosh(x/10). Find the slope at x = 10.
  y' = sinh(x/10), so y'(10) = sinh(1) = (e − 1/e)/2 ≈ 1.1752.

These examples cover the full range of hyperbolic calculus: basic derivatives, chain rule, product and quotient rules, second derivatives, the ODE y'' = y, inverse hyperbolic derivatives, integration, Taylor approximation, and the catenary application.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Adding a minus sign to the derivative of cosh x.
    (cosh x)' = sinh x, not −sinh x. The plus sign is the crucial difference
    from (cos x)' = −sin x.

  Mistake 2: Forgetting the chain-rule factor.
    d/dx sinh(4x) = 4 cosh(4x), not cosh(4x).

  Mistake 3: Confusing sech x with sec x.
    sech x is hyperbolic; sec x is trigonometric. Their derivatives differ:
    (sech x)' = −sech x tanh x;  (sec x)' = sec x tan x.

  Mistake 4: Confusing csch x with csc x.
    csch x is hyperbolic; csc x is trigonometric.
    (csch x)' = −csch x coth x;  (csc x)' = −csc x cot x.

  Mistake 5: Mis-stating the identity.
    cosh² x − sinh² x = 1 (minus sign), not cosh² x + sinh² x = 1.
    The minus sign is what makes the hyperbolic functions non-oscillatory.

  Mistake 6: Forgetting the negative signs in the reciprocal derivatives.
    (coth x)' = −csch² x,  (sech x)' = −sech x tanh x,
    (csch x)' = −csch x coth x. All three have minus signs.

  Mistake 7: Confusing the hyperbolic identity with the trigonometric identity.
    cosh² x − sinh² x = 1 (hyperbolic).
    cos² x + sin² x = 1 (trigonometric).
    The sign of the second term is the key difference.

  Mistake 8: Using hyperbolic substitution for √(a² − x²).
    There is no real hyperbolic substitution for √(a² − x²); use the
    trigonometric substitution x = a sin θ.

  Mistake 9: Forgetting the derivative of the inner function in the chain rule.
    d/dx tanh(x²) = 2x sech²(x²), not sech²(x²).

  Mistake 10: Mis-applying the product rule.
    For y = x sinh x, y' = sinh x + x cosh x (both terms required).

  Mistake 11: Forgetting that sinh and cosh are defined in terms of e^x and e^−x.
    The derivatives follow from (e^x)' = e^x and (e^−x)' = −e^−x. The result
    is cosh x = (e^x + e^−x)/2 for the derivative of sinh x, and sinh x =
    (e^x − e^−x)/2 for the derivative of cosh x.

  Mistake 12: Confusing the Taylor series signs.
    sin x = x − x³/3! + x⁵/5! − … (alternating).
    sinh x = x + x³/3! + x⁵/5! + … (all positive).
    The signs differ because y'' = −y vs. y'' = y.

  Mistake 13: Misapplying the ODE y'' = y.
    y'' = y has solutions y = A cosh x + B sinh x (exponential growth/decay).
    y'' = −y has solutions y = A cos x + B sin x (oscillation).
    The sign of the equation determines the solution type.

  Mistake 14: Forgetting to verify by differentiation.
    Always differentiate the result. This catches sign errors, wrong factors,
    and chain-rule omissions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS
    sinh x = (e^x − e^−x)/2,   cosh x = (e^x + e^−x)/2.
    tanh x = sinh x/cosh x,    coth x = cosh x/sinh x.
    sech x = 1/cosh x,         csch x = 1/sinh x.

  FUNDAMENTAL IDENTITY
    cosh² x − sinh² x = 1.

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

  HIGHER DERIVATIVES
    (sinh x)'' = sinh x,  (sinh x)⁽²ⁿ⁾ = sinh x,  (sinh x)⁽²ⁿ⁺¹⁾ = cosh x.
    (cosh x)'' = cosh x,  (cosh x)⁽²ⁿ⁾ = cosh x,  (cosh x)⁽²ⁿ⁺¹⁾ = sinh x.
    Both satisfy y'' = y.

  DIFFERENTIAL EQUATION
    y'' − y = 0  ⇒  y = A cosh x + B sinh x.
    y'' + y = 0  ⇒  y = A cos x + B sin x.

  INVERSE HYPERBOLIC DERIVATIVES
    (sinh⁻¹ x)' = 1/√(x² + 1).
    (cosh⁻¹ x)' = 1/√(x² − 1)   (x > 1).
    (tanh⁻¹ x)' = 1/(1 − x²)    (|x| < 1).
    (coth⁻¹ x)' = 1/(1 − x²)    (|x| > 1).
    (sech⁻¹ x)' = −1/(x√(1 − x²))   (0 < x < 1).
    (csch⁻¹ x)' = −1/(|x|√(1 + x²))  (x ≠ 0).

  INTEGRALS
    ∫ sinh x dx = cosh x + C.
    ∫ cosh x dx = sinh x + C.
    ∫ sech² x dx = tanh x + C.
    ∫ csch² x dx = −coth x + C.
    ∫ tanh x dx = ln(cosh x) + C.
    ∫ coth x dx = ln|sinh x| + C.
    ∫ sech x dx = arctan(sinh x) + C = 2 arctan(e^x) + C.
    ∫ csch x dx = ln|tanh(x/2)| + C.

  HYPERBOLIC SUBSTITUTIONS
    √(a² + x²):  x = a sinh t,  dx = a cosh t dt,  √(a² + x²) = a cosh t.
    √(x² − a²):  x = a cosh t,  dx = a sinh t dt,  √(x² − a²) = a sinh t.
    √(a² − x²):  no real hyperbolic substitution; use x = a sin θ.

  TAYLOR SERIES
    sinh x = x + x³/3! + x⁵/5! + x⁷/7! + … = Σ x^(2n+1)/(2n+1)!
    cosh x = 1 + x²/2! + x⁴/4! + x⁶/6! + … = Σ x^(2n)/(2n)!

  COMPARISON WITH TRIGONOMETRIC
    (sin x)' = cos x;        (sinh x)' = cosh x.
    (cos x)' = −sin x;       (cosh x)' = sinh x (no minus sign!).
    (tan x)' = sec² x;       (tanh x)' = sech² x.
    (cot x)' = −csc² x;      (coth x)' = −csch² x.
    (sec x)' = sec x tan x;  (sech x)' = −sech x tanh x.
    (csc x)' = −csc x cot x; (csch x)' = −csch x coth x.

  WORKED EXAMPLE RESULTS
    d/dx sinh(3x) = 3 cosh(3x).
    d/dx cosh(x²) = 2x sinh(x²).
    d/dx tanh(5x) = 5 sech²(5x).
    d/dx sech(x³) = −3x² sech(x³) tanh(x³).
    y = 4 sinh(2x) + 3 cosh(x²) − 5 tanh x ⇒ y' = 8 cosh(2x) + 6x sinh(x²) − 5 sech² x.
    y = x sinh x ⇒ y' = sinh x + x cosh x.
    y = e^x cosh x ⇒ y' = e^(2x).
    y'' = 9y, y(0) = 2, y'(0) = 0 ⇒ y = 2 cosh(3x).
    ∫ dx/√(x² + 4) = arcsinh(x/2) + C = ln|x + √(x² + 4)| + C.
    ∫ dx/√(x² − 9) = arccosh(x/3) + C = ln|x + √(x² − 9)| + C   (x > 3).
    sinh(0.1) ≈ 0.1001667 (Taylor series, two terms).
    Catenary y = 10 cosh(x/10): y'(10) = sinh(1) ≈ 1.1752.

  APPLICATIONS
    Catenary (hanging cable), rapidity in special relativity, hyperbolic geometry,
    beam bending, thermal diffusion, quantum tunneling, second-order growth models.

  COMMON MISTAKES
    Adding a minus sign to (cosh x)'; forgetting the chain rule; confusing
    sech with sec or csch with csc; mis-stating the identity (cosh² − sinh² = 1,
    not +); forgetting the minus signs in the reciprocal derivatives; using
    hyperbolic substitution for √(a² − x²); forgetting the inner derivative;
    misapplying the product rule; confusing the Taylor series signs; misapplying
    y'' = y vs. y'' = −y; not verifying by differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Hyperbolic functions are defined by exponentials and are the natural
  solutions of the differential equation y'' = y. Their derivatives mirror
  the trigonometric derivatives with one crucial sign difference: the
  derivative of cosh x is sinh x (no minus sign), which is why the hyperbolic
  functions model exponential growth rather than oscillation.

The five operational truths:

  1. The definitions via exponentials determine the derivatives.
       sinh x = (e^x − e^−x)/2, cosh x = (e^x + e^−x)/2. Differentiating gives
       (sinh x)' = cosh x and (cosh x)' = sinh x. The derivatives of the other
       four follow from the quotient rule or the chain rule on reciprocals.

  2. The only sign difference from trigonometry is (cosh x)' = sinh x.
       (sin x)' = cos x and (cosh x)' = sinh x have the same positive sign.
       (cos x)' = −sin x has a minus sign, but (cosh x)' = sinh x does not.
       This is the single most important contrast between trigonometric and
       hyperbolic derivatives.

  3. Hyperbolic functions satisfy y'' = y, not y'' = −y.
       Both sinh x and cosh x solve y'' = y, with general solution
       y = A cosh x + B sinh x. This is why hyperbolic functions model
       exponential growth/decay processes, while trigonometric functions
       (solutions of y'' = −y) model oscillation.

  4. The hyperbolic substitutions use sinh and cosh to rationalize
     √(a² + x²) and √(x² − a²).
       x = a sinh t for √(a² + x²) with cosh² t − sinh² t = 1.
       x = a cosh t for √(x² − a²) with cosh² t − sinh² t = 1.
       For √(a² − x²), the trigonometric substitution x = a sin θ remains
       standard (no real hyperbolic substitution).

  5. The inverse hyperbolic functions have logarithmic forms and reciprocal-
     radical derivatives.
       (sinh⁻¹ x)' = 1/√(x² + 1).
       (cosh⁻¹ x)' = 1/√(x² − 1).
       (tanh⁻¹ x)' = 1/(1 − x²).
       These are the hyperbolic analogues of the inverse trigonometric
       derivatives, with the sign differences reflecting the hyperbolic
       identity cosh² x − sinh² x = 1.

The hyperbolic functions are the exponential counterpart of the trigonometric
functions. Their derivatives mirror the trigonometric derivatives with the
crucial sign difference in (cosh x)' = sinh x, their identities use minus
instead of plus (cosh² x − sinh² x = 1), their differential equation is
y'' = y instead of y'' = −y, and their Taylor series have all positive terms
instead of alternating signs. Mastering these contrasts and the operational
truths the exponential definitions, the sign-difference derivatives, the
y'' = y equation, the hyperbolic substitutions, and the inverse hyperbolic
derivatives makes the hyperbolic functions as natural and as powerful a
tool in calculus as the trigonometric functions, and completes the standard
repertoire of elementary functions in the calculus curriculum.
  `,
  examples: [
    "Definitions: sinh x = (e^x − e^−x)/2, cosh x = (e^x + e^−x)/2",
    "Fundamental identity: cosh² x − sinh² x = 1",
    "(sinh x)' = cosh x; (cosh x)' = sinh x (no minus sign key contrast with trig)",
    "(tanh x)' = sech² x; (coth x)' = −csch² x",
    "(sech x)' = −sech x tanh x; (csch x)' = −csch x coth x",
    "Higher derivatives: (sinh x)'' = sinh x; (cosh x)'' = cosh x ⇒ y'' = y",
    "ODE: y'' − y = 0 ⇒ y = A cosh x + B sinh x",
    "Contrast: y'' + y = 0 ⇒ y = A cos x + B sin x (oscillation vs. growth)",
    "Chain rule: d/dx sinh(3x) = 3 cosh(3x); d/dx cosh(x²) = 2x sinh(x²)",
    "Chain rule: d/dx tanh(5x) = 5 sech²(5x); d/dx sech(x³) = −3x² sech(x³) tanh(x³)",
    "Product rule: y = x sinh x ⇒ y' = sinh x + x cosh x",
    "Product rule: y = e^x cosh x ⇒ y' = e^(2x)",
    "Combination: y = 4 sinh(2x) + 3 cosh(x²) − 5 tanh x ⇒ y' = 8 cosh(2x) + 6x sinh(x²) − 5 sech² x",
    "Inverse hyperbolic: (sinh⁻¹ x)' = 1/√(x² + 1); (cosh⁻¹ x)' = 1/√(x² − 1); (tanh⁻¹ x)' = 1/(1 − x²)",
    "Integrals: ∫ sinh x dx = cosh x + C; ∫ cosh x dx = sinh x + C",
    "Integrals: ∫ tanh x dx = ln(cosh x) + C; ∫ sech² x dx = tanh x + C",
    "∫ dx/√(x² + 4) = arcsinh(x/2) + C = ln|x + √(x² + 4)| + C",
    "∫ dx/√(x² − 9) = arccosh(x/3) + C = ln|x + √(x² − 9)| + C (x > 3)",
    "Hyperbolic substitutions: x = a sinh t for √(a² + x²); x = a cosh t for √(x² − a²)",
    "No real hyperbolic substitution for √(a² − x²); use x = a sin θ",
    "Taylor series: sinh x = x + x³/3! + x⁵/5! + … (all positive); cosh x = 1 + x²/2! + x⁴/4! + …",
    "Contrast: sin x = x − x³/3! + x⁵/5! − … (alternating); cos x = 1 − x²/2! + x⁴/4! − …",
    "Taylor approximation: sinh(0.1) ≈ 0.1001667 (exact ≈ 0.10016675)",
    "ODE solution: y'' = 9y, y(0) = 2, y'(0) = 0 ⇒ y = 2 cosh(3x)",
    "Catenary: y = 10 cosh(x/10) ⇒ y'(10) = sinh(1) ≈ 1.1752",
    "Catenary application: hanging cable, Gateway Arch (inverted catenary)",
    "Special relativity: rapidity φ with tanh φ = v/c; cosh φ = γ (Lorentz factor)",
    "Lorentz transformation as hyperbolic rotation: ct' = ct cosh φ − x sinh φ, x' = −ct sinh φ + x cosh φ",
    "Hyperbolic geometry: x = cosh t, y = sinh t parametrizes the hyperbola x² − y² = 1",
    "Second-order growth/decay: y'' = k² y ⇒ y = A cosh(kx) + B sinh(kx)",
    "Comparison table: (sin x)' = cos x vs. (sinh x)' = cosh x; (cos x)' = −sin x vs. (cosh x)' = sinh x (no minus sign)",
    "Comparison table: (tan x)' = sec² x vs. (tanh x)' = sech² x; (cot x)' = −csc² x vs. (coth x)' = −csch² x",
    "Comparison table: (sec x)' = sec x tan x vs. (sech x)' = −sech x tanh x",
    "Comparison table: (csc x)' = −csc x cot x vs. (csch x)' = −csch x coth x",
    "Common error: adding a minus sign to (cosh x)' it is sinh x, not −sinh x",
    "Common error: forgetting the chain-rule factor d/dx sinh(4x) = 4 cosh(4x), not cosh(4x)",
    "Common error: confusing sech with sec sech x is hyperbolic, sec x is trigonometric",
    "Common error: confusing csch with csc csch x is hyperbolic, csc x is trigonometric",
    "Common error: mis-stating the identity cosh² x − sinh² x = 1 (minus, not plus)",
    "Common error: forgetting the minus signs in the reciprocal derivatives",
    "Common error: using hyperbolic substitution for √(a² − x²) use x = a sin θ instead",
    "Common error: confusing the Taylor series signs sinh has all positive terms, sin has alternating signs",
    "Common error: misapplying y'' = y vs. y'' = −y sign of the equation determines the solution type",
    "Common error: not verifying by differentiation",
  ],
};

export default topic;