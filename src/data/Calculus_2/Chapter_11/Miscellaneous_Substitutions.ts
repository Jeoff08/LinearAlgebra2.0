// filename: miscellaneous-substitutions-calculus.ts

const topic = {
  id: "miscellaneous-substitutions-calculus",
  title: "Miscellaneous Substitutions A Calculus Perspective",
  summary:
    "Miscellaneous substitutions are the non-standard change-of-variable techniques for integrals whose structure does not match the standard patterns (basic u-substitution, integration by parts, trigonometric substitution, partial fractions). In calculus, every miscellaneous substitution is still the chain rule in reverse a change of variable that transforms the integrand into a form the standard techniques can handle. This treatment develops the radical-rationalizing substitutions (u = x^(1/n)), the reciprocal substitution (u = 1/x), the x + 1/x substitution, the linear substitution (u = ax + b), the symmetry substitution (u = a − x), the Weierstrass substitution (t = tan(x/2)) for trigonometric rational functions, the Euler substitutions for radicals of quadratics, the decision procedure for recognising the right substitution, and the standard pitfalls.",
  details: `
A miscellaneous substitution is a change of variable that does not fit the standard categories basic u-substitution, integration by parts, trigonometric substitution, or partial fractions but that nonetheless transforms a difficult integral into an easier one. The unifying principle is the same as for all substitution techniques: **every substitution is the chain rule read backwards**. The change of variable u = g(x), with du = g'(x) dx, converts

  ∫ f(x) dx  →  ∫ F(u) du,

where the new integral in u is simpler than the original. The "miscellaneous" category collects the substitutions whose choice depends on a specific algebraic structure rather than a standard pattern.

  • Radical rationalising:  u = x^(1/n) converts fractional powers to integer powers.
  • Reciprocal:            u = 1/x converts x and 1/x expressions to u.
  • x + 1/x:               u = x + 1/x when (1 − 1/x²) dx appears.
  • Linear:                u = ax + b.
  • Symmetry:              u = a − x when both x and a − x appear.
  • Weierstrass:           t = tan(x/2) for rational functions of sin x and cos x.
  • Euler:                 substitutions for √(ax² + bx + c).
  • Derivative match:      u = f(x) when f'(x) dx appears.

The choice of substitution is a pattern-recognition skill: look at the structure of the integrand, identify the repeated expression or radical or reciprocal, and choose u so that every occurrence of x in the integrand is replaced by a single expression in u.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE UNIFYING PRINCIPLE EVERY SUBSTITUTION IS THE CHAIN RULE REVERSED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The chain rule for differentiation:

  d/dx [F(g(x))] = F'(g(x)) · g'(x).

Read backwards:

  ∫ F'(g(x)) · g'(x) dx = F(g(x)) + C.

In the substitution form u = g(x), du = g'(x) dx:

  ∫ F'(g(x)) · g'(x) dx = ∫ F'(u) du = F(u) + C = F(g(x)) + C.

Every integration substitution standard u-substitution, trigonometric substitution, Weierstrass, Euler, reciprocal, symmetry is an instance of this formula. The "miscellaneous" category contains substitutions whose choice depends on a specific algebraic structure:

  • The integrand contains x^(1/n) and its derivative-like combinations → u = x^(1/n).
  • The integrand contains x and 1/x in a symmetric way → u = x + 1/x or u = 1/x.
  • The integrand contains x and a − x → u = a − x.
  • The integrand is a rational function of sin x and cos x → t = tan(x/2).
  • The integrand contains √(ax² + bx + c) → Euler substitution.

The unifying principle is the same in every case: the substitution must make the integrand a single function of u, and du must be a differential multiple of dx that clears the original structure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. RADICAL RATIONALIZING u = x^(1/n)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When an integrand contains fractional powers of x √x = x^(1/2), ∛x = x^(1/3), ∜x = x^(1/4), or combinations like x^(1/2) and x^(1/3) substitute u = x^(1/n), where n is the common denominator of the exponents. This converts every fractional power to an integer power of u.

General form:

  u = x^(1/n),  x = u^n,  dx = n u^(n−1) du.

For mixed powers, n is the least common multiple of the denominators:

  x^(1/2) and x^(1/3): n = lcm(2, 3) = 6, so u = x^(1/6).

  Then x^(1/2) = u^3, x^(1/3) = u^2, and the integrand becomes a rational function of u.

Worked example ∫ 1/(x + √x) dx:

  u = √x = x^(1/2),  x = u²,  dx = 2u du.
  x + √x = u² + u = u(u + 1).
  ∫ 1/(x + √x) dx = ∫ 2u/[u(u + 1)] du = 2 ∫ du/(u + 1) = 2 ln|u + 1| + C
                   = 2 ln|√x + 1| + C.

Worked example ∫ x^(1/3)/(1 + x^(2/3)) dx:

  u = x^(1/3),  x = u³,  dx = 3u² du.
  x^(1/3) = u,  x^(2/3) = u².
  ∫ x^(1/3)/(1 + x^(2/3)) dx = ∫ [u/(1 + u²)] · 3u² du = 3 ∫ u³/(1 + u²) du.
  u³ = u(u² + 1) − u, so u³/(1 + u²) = u − u/(1 + u²).
  3 ∫ [u − u/(1 + u²)] du = 3(u²/2 − (1/2) ln(1 + u²)) + C
                           = (3/2) u² − (3/2) ln(1 + u²) + C
                           = (3/2) x^(2/3) − (3/2) ln(1 + x^(2/3)) + C.

Worked example ∫ √x/(1 + x^(1/4)) dx:

  Common denominator: lcm(2, 4) = 4. Substitution: u = x^(1/4),  x = u⁴,  dx = 4u³ du.
  √x = x^(1/2) = u²,  x^(1/4) = u.
  ∫ u²/(1 + u) · 4u³ du = 4 ∫ u⁵/(1 + u) du.
  Polynomial division: u⁵/(1 + u) = u⁴ − u³ + u² − u + 1 − 1/(1 + u).
  = 4(u⁵/5 − u⁴/4 + u³/3 − u²/2 + u − ln|1 + u|) + C.
  Substitute u = x^(1/4) back.

The radical-rationalizing substitution is the standard first step for any integrand involving fractional powers of x. It reduces the problem to a rational-function integral, which is then solved by partial fractions or standard techniques.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. LINEAR SUBSTITUTION u = ax + b
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest substitution u = ax + b is used when the integrand contains a linear expression ax + b (inside a radical, an exponential, a logarithm, or as a denominator).

  u = ax + b,  du = a dx,  dx = du/a.

Worked example ∫ √(3x + 2) dx:

  u = 3x + 2,  du = 3 dx,  dx = du/3.
  ∫ √u · (du/3) = (1/3)(2/3) u^(3/2) + C = (2/9)(3x + 2)^(3/2) + C.

Worked example ∫ 1/√(2x + 5) dx:

  u = 2x + 5,  du = 2 dx,  dx = du/2.
  ∫ u^(−1/2) · (du/2) = (1/2)(2 u^(1/2)) + C = √(2x + 5) + C.

Worked example ∫ e^(3x + 1) dx:

  u = 3x + 1,  du = 3 dx.
  ∫ e^u · (du/3) = (1/3) e^u + C = (1/3) e^(3x + 1) + C.

Worked example ∫ cos(2x − 5) dx:

  u = 2x − 5,  du = 2 dx.
  ∫ cos u · (du/2) = (1/2) sin u + C = (1/2) sin(2x − 5) + C.

The linear substitution is the simplest case of the chain-rule reversal. It is the first thing to check when the integrand contains a linear expression inside a function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. RECIPROCAL SUBSTITUTION u = 1/x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the integrand contains both x and 1/x, or when the integrand has the form f(1/x)·(1/x²), the reciprocal substitution is useful:

  u = 1/x,  du = −1/x² dx.

The presence of 1/x² dx is the signature: the substitution converts it to −du.

Worked example ∫ (1/x²) e^(1/x) dx:

  u = 1/x,  du = −1/x² dx.
  ∫ (1/x²) e^(1/x) dx = −∫ e^u du = −e^u + C = −e^(1/x) + C.

Worked example ∫ dx/(x² + 1) but this is already standard:

  Not a reciprocal case. ∫ dx/(x² + 1) = arctan x + C directly.

Worked example ∫ dx/[x(x^n + 1)] (for n ≠ 0, 1):

  Divide numerator and denominator by x^(n+1):
  = ∫ dx/[x^(n+1)(1 + x^(−n))] = ∫ x^(−n−1) dx/(1 + x^(−n)).
  Let u = x^(−n),  du = −n x^(−n−1) dx, so x^(−n−1) dx = −du/n.
  = −(1/n) ∫ du/(1 + u) = −(1/n) ln|1 + x^(−n)| + C.

Worked example ∫ dx/(x√(x² − 1)):

  This is standard: ∫ dx/(x√(x² − 1)) = arcsec|x| + C.
  (This can be derived by trigonometric substitution x = sec θ, or by the
  reciprocal substitution u = 1/x.)

Worked example ∫ dx/(x²√(1 + 1/x²)):

  Multiply numerator and denominator by x²:
  = ∫ x² dx/(x⁴ √(1 + 1/x²)) messy. Better: use the reciprocal substitution
  u = 1/x,  du = −1/x² dx:
  ∫ dx/(x²√(1 + 1/x²)) = −∫ du/√(1 + u²) = −arcsinh u + C = −arcsinh(1/x) + C.
  (Since arcsinh u = ln(u + √(1 + u²)).)

The reciprocal substitution is the standard tool for integrands that are "rational in 1/x" or that contain 1/x² dx as a factor. It is the discrete case of the general principle: choose the substitution that makes the differential match the integrand.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE x + 1/x SUBSTITUTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the integrand contains the expression x + 1/x and the differential (1 − 1/x²) dx, the substitution

  u = x + 1/x,  du = (1 − 1/x²) dx

is exact. The pair (x + 1/x) and (1 − 1/x²) is a matched pair: the derivative of x + 1/x is exactly 1 − 1/x².

Worked example ∫ (1 − 1/x²)(x + 1/x)⁵ dx:

  u = x + 1/x,  du = (1 − 1/x²) dx.
  ∫ (1 − 1/x²)(x + 1/x)⁵ dx = ∫ u⁵ du = u⁶/6 + C = (1/6)(x + 1/x)⁶ + C.

Worked example ∫ (1 + 1/x²)/(x + 1/x) dx:

  Here the numerator is not (1 − 1/x²) but (1 + 1/x²), which is the derivative
  of x − 1/x. So the substitution should be u = x − 1/x, du = (1 + 1/x²) dx.
  ∫ (1 + 1/x²)/(x + 1/x) dx:  cannot be solved by u = x + 1/x because the
  differential does not match. Try instead the substitution v = x − 1/x
  (but the integrand still has x + 1/x, not v). In this case, multiply
  numerator and denominator by x:
  ∫ (x² + 1)/(x(x² + 1)) dx wait, that's not right either.
  Let me reconsider: (1 + 1/x²)/(x + 1/x) = (x² + 1)/(x³ + x) · x = (x² + 1) x/(x(x² + 1))?
  No. Let me compute carefully:
  (1 + 1/x²) = (x² + 1)/x²,  x + 1/x = (x² + 1)/x.
  Ratio = [(x² + 1)/x²] / [(x² + 1)/x] = 1/x.
  So the integral is ∫ dx/x = ln|x| + C.
  Not a reciprocal case after all the simplification reveals a log.

The lesson: before choosing a substitution, simplify the integrand algebraically. Many "hard" integrands reduce to simple ones.

The x + 1/x substitution also appears in:

  • Integrals of the form ∫ (x² + 1)/(x⁴ + 1) dx (a classic):
      Divide by x²: ∫ (1 + 1/x²)/(x² + 1/x²) dx.
      Let u = x − 1/x,  du = (1 + 1/x²) dx,  x² + 1/x² = (x − 1/x)² + 2 = u² + 2.
      ∫ = ∫ du/(u² + 2) = (1/√2) arctan(u/√2) + C = (1/√2) arctan((x − 1/x)/√2) + C.

  • Integrals of the form ∫ (x² − 1)/(x⁴ + 1) dx:
      Let u = x + 1/x,  du = (1 − 1/x²) dx,  (x² − 1)/x² = 1 − 1/x² = du,
      x² + 1/x² = u² − 2, so x⁴ + 1 = x²(u² − 2).
      ∫ (x² − 1)/(x⁴ + 1) dx = ∫ (du)/(x²(u² − 2)) wait, that's not right
      either because we need to divide by x⁴ + 1 = x²(u² − 2):
      (x² − 1)/(x⁴ + 1) = [(x² − 1)/x²] / [(x⁴ + 1)/x²] = (1 − 1/x²) / (x² + 1/x²).
      So ∫ (x² − 1)/(x⁴ + 1) dx = ∫ du/(u² − 2) = (1/(2√2)) ln|(u − √2)/(u + √2)| + C,
      with u = x + 1/x.

The x + 1/x (or x − 1/x) substitution is the standard tool for "symmetric" rational functions of the form R(x + 1/x) or R(x − 1/x). It works because the differential (1 − 1/x²) dx or (1 + 1/x²) dx appears naturally in such integrands.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE SYMMETRY SUBSTITUTION u = a − x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the integrand contains both x and a − x, the substitution u = a − x can transform it to a symmetric form that cancels or simplifies.

  u = a − x,  du = −dx,  dx = −du.

Worked example ∫ √(5 − x) dx:

  u = 5 − x,  du = −dx.
  ∫ √(5 − x) dx = −∫ √u du = −(2/3) u^(3/2) + C = −(2/3)(5 − x)^(3/2) + C.

Worked example ∫ dx/[x + √(a − x)] symmetric substitution:

  This is not a standard form; let u = a − x,  x = a − u,  dx = −du.
  Then x + √(a − x) = a − u + √u.
  ∫ = ∫ −du/(a − u + √u). This reduces to a rational function after another
  substitution v = √u.

Worked example ∫₀^a [f(x) + f(a − x)] dx for certain symmetric f:

  For certain symmetric integrands, the substitution u = a − x gives a relation
  between the integral and itself, which can be solved algebraically.

  Example: ∫₀^π x sin x/(1 + cos² x) dx.
  Let u = π − x,  sin u = sin x,  cos u = −cos x,  dx = −du.
  ∫₀^π x sin x/(1 + cos² x) dx = ∫₀^π (π − u) sin u/(1 + cos² u) du
                                = π ∫₀^π sin u/(1 + cos² u) du − ∫₀^π u sin u/(1 + cos² u) du.
  The last term is the original integral. So:
  2I = π ∫₀^π sin u/(1 + cos² u) du = π [−arctan(cos u)]₀^π = π (arctan 1 + arctan 1) = π · π/2.
  I = π²/4.

The symmetry substitution u = a − x is used when the integrand depends on both x and a − x, and when the substitution reveals a simpler form or an equation for the integral. It is closely related to the substitution x → a − x in the symmetric-function technique.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE WEIERSTRASS SUBSTITUTION t = tan(x/2)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For integrals of the form ∫ R(sin x, cos x) dx (rational functions of sin x and cos x), the universal substitution is

  t = tan(x/2).

The formulas:

  sin x = 2t/(1 + t²)
  cos x = (1 − t²)/(1 + t²)
  tan x = 2t/(1 − t²)
  dx    = 2 dt/(1 + t²)

With these formulas, every occurrence of sin x and cos x is replaced by a rational function of t, and the integral becomes a rational-function integral in t.

Worked example ∫ dx/(2 + cos x):

  Substitute t = tan(x/2):
  ∫ [1/(2 + (1 − t²)/(1 + t²))] · 2 dt/(1 + t²)
  = ∫ 2 dt/[2(1 + t²) + (1 − t²)]
  = ∫ 2 dt/(3 + t²)
  = (2/√3) arctan(t/√3) + C
  = (2/√3) arctan(tan(x/2)/√3) + C.

Worked example ∫ dx/(1 + sin x):

  Substitute t = tan(x/2):
  ∫ [1/(1 + 2t/(1 + t²))] · 2 dt/(1 + t²)
  = ∫ 2 dt/(1 + t² + 2t)
  = ∫ 2 dt/(t + 1)²
  = −2/(t + 1) + C
  = −2/(tan(x/2) + 1) + C.

Worked example ∫ dx/(sin x + cos x):

  Substitute t = tan(x/2):
  ∫ [1/((2t + 1 − t²)/(1 + t²))] · 2 dt/(1 + t²)
  = ∫ 2 dt/(1 + 2t − t²)
  = ∫ 2 dt/[2 − (t − 1)²]
  = (2/√2) · (1/2) ln|(√2 + (t − 1))/(√2 − (t − 1))| + C
  = (1/√2) ln|(√2 + tan(x/2) − 1)/(√2 − tan(x/2) + 1)| + C.

The Weierstrass substitution always works for rational functions of sin x and cos x, at the cost of some algebraic computation. It is the universal method; the parity-based substitutions (u = cos x, u = sin x, u = tan x) are efficient special cases when applicable. The Weierstrass substitution is the method of last resort but it always succeeds.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. EULER SUBSTITUTIONS FOR √(ax² + bx + c)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When an integrand involves the radical √(ax² + bx + c) and is rational in x and the radical, Euler substitutions convert the integral to a rational-function integral. There are three Euler substitutions, each corresponding to a case of the quadratic.

  EULER (i):  if a > 0:
    Substitute √(ax² + bx + c) = t − √a · x  (or t + √a · x).
    Then t is a rational function of x, and x is a rational function of t.

  EULER (ii): if c > 0:
    Substitute √(ax² + bx + c) = xt + √c.
    Then x is a rational function of t.

  EULER (iii): if ax² + bx + c has real roots r₁, r₂:
    Substitute √(ax² + bx + c) = t(x − r₁).
    Then x is a rational function of t.

Worked example ∫ dx/(x + √(x² + 1)):

  This is rational in x and √(x² + 1), with a = 1 > 0, so Euler (i) applies:
  Set √(x² + 1) = t − x.
  Then x² + 1 = t² − 2tx + x²  ⇒  1 = t² − 2tx  ⇒  x = (t² − 1)/(2t).
  √(x² + 1) = t − (t² − 1)/(2t) = (t² + 1)/(2t).
  dx = [(2t)(2t) − (t² − 1)(2)]/(4t²) dt = (2t² + 2)/(4t²) dt = (t² + 1)/(2t²) dt.
  x + √(x² + 1) = (t² − 1)/(2t) + (t² + 1)/(2t) = t.
  ∫ dx/(x + √(x² + 1)) = ∫ [(t² + 1)/(2t²)] dt/t = (1/2) ∫ (t² + 1)/t³ dt
                        = (1/2) ∫ (1/t + 1/t³) dt
                        = (1/2)(ln|t| − 1/(2t²)) + C
                        = (1/2) ln|t| − 1/(4t²) + C,  where t = x + √(x² + 1).
  In the original variable: (1/2) ln(x + √(x² + 1)) − 1/(4(x + √(x² + 1))²) + C.
  (Check: this is the standard antiderivative.)

Euler substitutions are the most general method for radical-quadratic integrands, but they are algebraically laborious. In elementary calculus, they are usually replaced by trigonometric substitution (for √(a² − x²), √(a² + x²), √(x² − a²)) or by completing the square and then using a trigonometric substitution. Euler substitutions are the fallback when those do not work.

The recognition pattern for Euler substitutions:

  ∫ R(x, √(ax² + bx + c)) dx  with R rational.

The substitution converts this to a rational-function integral, which is solved by partial fractions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE GENERAL SUBSTITUTION STRATEGY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For any integral ∫ f(x) dx that does not match a standard technique, follow this procedure:

  Step 1 Simplify the integrand algebraically.
            Expand products, combine fractions, factor common terms, use
            trigonometric identities. Many "hard" integrands become simple
            after simplification.

  Step 2 Identify repeated structures.
            What expression appears more than once? That is a candidate for u.

  Step 3 Check for a derivative match.
            Does the derivative of the candidate expression appear (up to a
            constant multiple) as a factor of the integrand? If yes, the
            substitution works.

  Step 4 Check for fractional powers.
            If x^(1/n) appears, substitute u = x^(1/n) (radical rationalizing).

  Step 5 Check for reciprocal structure.
            If 1/x² dx appears, substitute u = 1/x.
            If (1 − 1/x²) dx appears, substitute u = x + 1/x.
            If (1 + 1/x²) dx appears, substitute u = x − 1/x.

  Step 6 Check for linear expressions.
            If ax + b appears inside a function, substitute u = ax + b.

  Step 7 Check for symmetry.
            If both x and a − x appear, substitute u = a − x.

  Step 8 Check for trigonometric rational structure.
            If the integrand is R(sin x, cos x), use the Weierstrass
            substitution t = tan(x/2).

  Step 9 Check for radicals of quadratics.
            If √(ax² + bx + c) appears, complete the square and use
            trigonometric substitution or an Euler substitution.

  Step 10 Rewrite everything in u.
            Express every occurrence of x, dx, and the transformed structure
            in terms of u. Integrate. Substitute back.

The strategy is a systematic search through the substitution catalogue, guided by the structure of the integrand. With experience, the choice becomes intuitive.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Radical rationalizing (square root):

  ∫ 1/(x + √x) dx.
  u = √x,  x = u²,  dx = 2u du.
  ∫ 2u/[u(u + 1)] du = 2 ∫ du/(u + 1) = 2 ln|u + 1| + C = 2 ln(√x + 1) + C.

Problem 2 Radical rationalizing (cube root):

  ∫ x^(1/3)/(1 + x^(2/3)) dx.
  u = x^(1/3),  x = u³,  dx = 3u² du.
  ∫ 3u³/(1 + u²) du = 3(u²/2 − (1/2) ln(1 + u²)) + C
                     = (3/2)(x^(2/3) − ln(1 + x^(2/3))) + C.

Problem 3 Linear substitution:

  ∫ √(3x + 2) dx.
  u = 3x + 2,  du = 3 dx.
  (1/3) ∫ u^(1/2) du = (2/9) u^(3/2) + C = (2/9)(3x + 2)^(3/2) + C.

Problem 4 Linear substitution inside a radical:

  ∫ 1/√(2x + 5) dx.
  u = 2x + 5,  du = 2 dx.
  (1/2) ∫ u^(−1/2) du = √u + C = √(2x + 5) + C.

Problem 5 Reciprocal substitution:

  ∫ (1/x²) e^(1/x) dx.
  u = 1/x,  du = −1/x² dx.
  −∫ e^u du = −e^u + C = −e^(1/x) + C.

Problem 6 x + 1/x substitution:

  ∫ (1 − 1/x²)(x + 1/x)⁵ dx.
  u = x + 1/x,  du = (1 − 1/x²) dx.
  ∫ u⁵ du = u⁶/6 + C = (1/6)(x + 1/x)⁶ + C.

Problem 7 Symmetry substitution:

  ∫ √(5 − x) dx.
  u = 5 − x,  du = −dx.
  −∫ u^(1/2) du = −(2/3) u^(3/2) + C = −(2/3)(5 − x)^(3/2) + C.

Problem 8 Weierstrass substitution:

  ∫ dx/(2 + cos x).
  t = tan(x/2),  cos x = (1 − t²)/(1 + t²),  dx = 2 dt/(1 + t²).
  ∫ 2 dt/(3 + t²) = (2/√3) arctan(t/√3) + C = (2/√3) arctan(tan(x/2)/√3) + C.

Problem 9 Weierstrass substitution with sin:

  ∫ dx/(1 + sin x).
  t = tan(x/2),  sin x = 2t/(1 + t²),  dx = 2 dt/(1 + t²).
  ∫ 2 dt/(1 + t)² = −2/(t + 1) + C = −2/(tan(x/2) + 1) + C.

Problem 10 Weierstrass substitution with sin + cos:

  ∫ dx/(sin x + cos x).
  t = tan(x/2),  sin x + cos x = (2t + 1 − t²)/(1 + t²),  dx = 2 dt/(1 + t²).
  ∫ 2 dt/(1 + 2t − t²) = (1/√2) ln|(√2 + t − 1)/(√2 − t + 1)| + C,  t = tan(x/2).

Problem 11 Radical inside a square root:

  ∫ x/√(x² + 4) dx.
  u = x² + 4,  du = 2x dx.
  (1/2) ∫ u^(−1/2) du = √u + C = √(x² + 4) + C.

Problem 12 Composite with symmetry:

  ∫₀^π x sin x/(1 + cos² x) dx.
  u = π − x substitution gives:
  2I = π ∫₀^π sin u/(1 + cos² u) du = π [−arctan(cos u)]₀^π = π (π/4 + π/4) = π²/2.
  I = π²/4.

These examples cover the full range of miscellaneous substitutions: radical rationalizing (square and cube roots), linear substitution (inside radicals and inside functions), reciprocal substitution, x + 1/x substitution, symmetry substitution, Weierstrass substitution (three cases), and the symmetry trick for definite integrals. The unifying principle is the same throughout: choose the substitution that makes the integrand a single function of u, with du matching the remaining differential factor.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Substituting only part of the expression.
    If u = √x, then x = u² and dx = 2u du. Everything must be expressed in u,
    including the differential.

  Mistake 2: Forgetting to transform dx.
    When u = 1/x, du = −1/x² dx, not du = −1/x². The dx factor is the
    differential that must be transformed.

  Mistake 3: Choosing a substitution that does not simplify.
    If u = x² + 1 makes the integrand more complicated (e.g., because the
    derivative 2x dx is not present), it is the wrong choice.

  Mistake 4: Not substituting back.
    The final answer must be in the original variable x, not u.

  Mistake 5: Using the wrong exponent for u = x^(1/n).
    If the integrand has x^(1/2) and x^(1/3), the substitution must be u = x^(1/6),
    not u = x^(1/2) or u = x^(1/3). The common denominator is essential.

  Mistake 6: Forgetting the sign in u = 1/x.
    du = −1/x² dx, so 1/x² dx = −du. The minus sign is required.

  Mistake 7: Confusing u = x + 1/x with u = x − 1/x.
    The derivative of x + 1/x is 1 − 1/x²; the derivative of x − 1/x is
    1 + 1/x². Match the substitution to the differential that actually appears.

  Mistake 8: Forgetting the Weierstrass dx factor.
    dx = 2 dt/(1 + t²), not dt/(1 + t²) or 2t dt/(1 + t²).

  Mistake 9: Forgetting the domain restriction of tan(x/2).
    t = tan(x/2) is undefined at x = π + 2kπ. The antiderivative is valid on
    any interval not containing these points.

  Mistake 10: Applying the wrong symmetry substitution.
    u = a − x requires both x and a − x to appear. If only x appears, the
    substitution introduces an unnecessary a.

  Mistake 11: Not checking the sign of the substitution in symmetry cases.
    u = a − x gives du = −dx. The minus sign is essential.

  Mistake 12: Using Euler substitutions when trigonometric substitution works.
    Euler substitutions are more general but more laborious. Trigonometric
    substitution (after completing the square) is usually faster when it
    applies.

  Mistake 13: Forgetting to verify by differentiation.
    d/dx[F(x)] must equal the original integrand. This catches sign errors,
    missing factors, and algebra mistakes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  UNIFYING PRINCIPLE
    Every substitution is the chain rule read backwards:
    ∫ F'(g(x)) g'(x) dx = F(g(x)) + C,  via u = g(x), du = g'(x) dx.

  THE SUBSTITUTIONS
    Linear:           u = ax + b,  du = a dx.
    Radical:          u = x^(1/n),  x = u^n,  dx = n u^(n−1) du.
    Reciprocal:       u = 1/x,  du = −1/x² dx.
    x + 1/x:          u = x + 1/x,  du = (1 − 1/x²) dx.
    x − 1/x:          u = x − 1/x,  du = (1 + 1/x²) dx.
    Symmetry:         u = a − x,  du = −dx.
    Weierstrass:      t = tan(x/2),  sin x = 2t/(1+t²),  cos x = (1−t²)/(1+t²),
                      dx = 2 dt/(1+t²).
    Euler (i, a>0):   √(ax²+bx+c) = t − √a x.
    Euler (ii, c>0):  √(ax²+bx+c) = xt + √c.
    Euler (iii, roots): √(ax²+bx+c) = t(x − r₁).
    Derivative match: u = f(x) when f'(x) dx appears.

  RECOGNITION TABLE
    ax + b inside a function          →  u = ax + b
    x^(1/n) and its powers            →  u = x^(1/n)
    x and 1/x; 1/x² dx                →  u = 1/x
    x + 1/x and (1 − 1/x²) dx         →  u = x + 1/x
    x − 1/x and (1 + 1/x²) dx         →  u = x − 1/x
    x and a − x                       →  u = a − x
    R(sin x, cos x)                   →  t = tan(x/2)
    √(ax² + bx + c)                   →  Euler substitution (or trig sub)
    Repeated expression with its derivative → u = the expression

  WORKED EXAMPLE RESULTS
    ∫ 1/(x + √x) dx = 2 ln(√x + 1) + C.
    ∫ x^(1/3)/(1 + x^(2/3)) dx = (3/2) x^(2/3) − (3/2) ln(1 + x^(2/3)) + C.
    ∫ √(3x + 2) dx = (2/9)(3x + 2)^(3/2) + C.
    ∫ 1/√(2x + 5) dx = √(2x + 5) + C.
    ∫ (1/x²) e^(1/x) dx = −e^(1/x) + C.
    ∫ (1 − 1/x²)(x + 1/x)⁵ dx = (1/6)(x + 1/x)⁶ + C.
    ∫ √(5 − x) dx = −(2/3)(5 − x)^(3/2) + C.
    ∫ dx/(2 + cos x) = (2/√3) arctan(tan(x/2)/√3) + C.
    ∫ dx/(1 + sin x) = −2/(tan(x/2) + 1) + C.
    ∫ dx/(sin x + cos x) = (1/√2) ln|(√2 + tan(x/2) − 1)/(√2 − tan(x/2) + 1)| + C.
    ∫ x/√(x² + 4) dx = √(x² + 4) + C.
    ∫₀^π x sin x/(1 + cos² x) dx = π²/4.

  DECISION GUIDE
    1. Simplify algebraically.
    2. Identify repeated structures.
    3. Check for derivative match.
    4. Fractional powers → u = x^(1/n).
    5. Reciprocal structure → u = 1/x or u = x ± 1/x.
    6. Linear expression → u = ax + b.
    7. Symmetry → u = a − x.
    8. Trig rational → t = tan(x/2).
    9. Radical of quadratic → trig sub or Euler.
    10. Express everything in u, integrate, substitute back.

  COMMON MISTAKES
    Substituting only part of the expression; forgetting to transform dx;
    choosing a substitution that does not simplify; not substituting back;
    using the wrong exponent for u = x^(1/n); forgetting the sign in u = 1/x;
    confusing x + 1/x with x − 1/x; forgetting the Weierstrass dx factor;
    forgetting the domain restriction of tan(x/2); applying the wrong
    symmetry substitution; forgetting the sign in u = a − x; using Euler
    substitutions unnecessarily; forgetting to verify by differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Miscellaneous substitutions are the non-standard change-of-variable techniques
  for integrals whose structure does not match the standard patterns. Every
  miscellaneous substitution is still the chain rule read backwards a change
  of variable that transforms the integrand into a form the standard techniques
  can handle.

The five operational truths:

  1. The unifying principle is the same as for all substitution techniques.
       Every substitution is u = g(x), du = g'(x) dx, transforming
       ∫ F'(g(x)) g'(x) dx into ∫ F'(u) du. The "miscellaneous" category
       contains substitutions whose choice depends on a specific algebraic
       structure rather than a standard pattern.

  2. The choice of substitution is a pattern-recognition skill.
       The structure of the integrand determines the substitution:
       fractional powers → u = x^(1/n); reciprocal structure → u = 1/x or
       u = x ± 1/x; linear expression → u = ax + b; symmetry → u = a − x;
       trigonometric rational → t = tan(x/2); radical of quadratic → Euler.
       The skill is identifying the repeated structure and matching it to the
       appropriate substitution.

  3. The substitution must convert the whole integral to a single variable.
       If u = √x, then x = u² and dx = 2u du. Every occurrence of x, √x, and
       dx must be replaced by its expression in u. A partial substitution
       (changing only part of the integrand) leaves a mix of u and x, which
       is not integrable in general.

  4. The goal is simplification, not complexity.
       A good substitution makes the integrand simpler (rational, algebraic,
       or in a known form). If the substitution makes the integrand more
       complicated, it is the wrong choice. The simplification is the test.

  5. The Weierstrass and Euler substitutions are the universal fallbacks.
       The Weierstrass substitution t = tan(x/2) handles every rational function
       of sin x and cos x. The Euler substitutions handle every integrand
       rational in x and √(ax² + bx + c). These universal methods always work,
       but they may be algebraically laborious; the structured substitutions
       (radical rationalizing, reciprocal, x ± 1/x, symmetry) are faster when
       applicable.

Miscellaneous substitutions complete the integration toolkit. The standard
techniques (u-substitution, integration by parts, partial fractions,
trigonometric substitution) cover the standard patterns. The miscellaneous
substitutions cover the non-standard structures fractional powers, reciprocal
symmetry, x ± 1/x, a − x symmetry, trigonometric rational functions, radicals
of quadratics. Master the recognition strategy, the individual substitutions,
and the universal fallbacks (Weierstrass, Euler), and every integral that has
an elementary antiderivative becomes accessible.
  `,
  examples: [
    "Unifying principle: every substitution is the chain rule read backwards",
    "Radical rationalizing: u = x^(1/n), x = u^n, dx = n u^(n−1) du",
    "Linear: u = ax + b, du = a dx",
    "Reciprocal: u = 1/x, du = −1/x² dx",
    "x + 1/x: u = x + 1/x, du = (1 − 1/x²) dx",
    "x − 1/x: u = x − 1/x, du = (1 + 1/x²) dx",
    "Symmetry: u = a − x, du = −dx",
    "Weierstrass: t = tan(x/2), sin x = 2t/(1+t²), cos x = (1−t²)/(1+t²), dx = 2 dt/(1+t²)",
    "∫ 1/(x + √x) dx = 2 ln(√x + 1) + C (u = √x)",
    "∫ x^(1/3)/(1 + x^(2/3)) dx = (3/2)(x^(2/3) − ln(1 + x^(2/3))) + C (u = x^(1/3))",
    "∫ √(3x + 2) dx = (2/9)(3x + 2)^(3/2) + C (u = 3x + 2)",
    "∫ 1/√(2x + 5) dx = √(2x + 5) + C (u = 2x + 5)",
    "∫ (1/x²) e^(1/x) dx = −e^(1/x) + C (u = 1/x)",
    "∫ (1 − 1/x²)(x + 1/x)⁵ dx = (1/6)(x + 1/x)⁶ + C (u = x + 1/x)",
    "∫ √(5 − x) dx = −(2/3)(5 − x)^(3/2) + C (u = 5 − x)",
    "∫ x/√(x² + 4) dx = √(x² + 4) + C (u = x² + 4)",
    "∫ dx/(2 + cos x) = (2/√3) arctan(tan(x/2)/√3) + C (Weierstrass)",
    "∫ dx/(1 + sin x) = −2/(tan(x/2) + 1) + C (Weierstrass)",
    "∫ dx/(sin x + cos x) = (1/√2) ln|(√2 + tan(x/2) − 1)/(√2 − tan(x/2) + 1)| + C (Weierstrass)",
    "Symmetry trick: ∫₀^π x sin x/(1 + cos² x) dx = π²/4 (u = π − x)",
    "Euler substitution: for √(ax² + bx + c) with a > 0, √(ax²+bx+c) = t − √a x",
    "Euler substitution: for √(ax² + bx + c) with c > 0, √(ax²+bx+c) = xt + √c",
    "Euler substitution: for √(ax² + bx + c) with real roots r₁, r₂, √(ax²+bx+c) = t(x − r₁)",
    "Decision guide: simplify → identify repeated structure → check derivative match → radical → reciprocal → linear → symmetry → trig rational → Euler",
    "Common error: substituting only part of the expression everything must be in u",
    "Common error: forgetting to transform dx u = 1/x gives du = −1/x² dx",
    "Common error: choosing a substitution that does not simplify the test is simplification",
    "Common error: not substituting back the final answer must be in x",
    "Common error: using the wrong exponent for u = x^(1/n) use the LCM of denominators",
    "Common error: forgetting the sign in u = 1/x 1/x² dx = −du, not du",
    "Common error: confusing x + 1/x with x − 1/x their derivatives differ in sign",
    "Common error: forgetting the Weierstrass dx factor of 2 dx = 2 dt/(1 + t²)",
    "Common error: forgetting the domain restriction of tan(x/2) at x = π + 2kπ",
    "Common error: applying the wrong symmetry substitution u = a − x requires both x and a − x",
    "Common error: using Euler substitutions when trigonometric substitution works",
    "Common error: forgetting to verify by differentiation",
  ],
};

export default topic;