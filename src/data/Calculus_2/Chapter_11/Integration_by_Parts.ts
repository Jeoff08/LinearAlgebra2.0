// filename: integration-by-parts-calculus.ts

const topic = {
  id: "integration-by-parts-calculus",
  title: "Integration by Parts A Calculus Perspective",
  summary:
    "Integration by parts is the integration technique derived from the Product Rule: ∫ u dv = uv − ∫ v du. In calculus it is the reverse of the product rule, the tool for integrals of products (polynomial × exponential, polynomial × trigonometric, logarithmic, inverse trigonometric), the engine of cyclic reduction for ∫ e^x sin x dx, the method of repeated reduction for ∫ x^n e^x dx, the source of the integration-by-parts formula for definite integrals, the standard derivation of reduction formulas, and the basis for the integration of inverse functions and logarithmic functions. This treatment develops the derivation from the Product Rule, the LIATE choice strategy, the definite-integral formula, the cyclic reduction for products of exponentials and trigonometric functions, the repeated-reduction for polynomial factors, the reduction formulas, the tabular method, the connection to the Gamma function and the inverse function formula, and the standard pitfalls.",
  details: `
Integration by parts is the integration technique obtained by integrating the Product Rule. If u and v are differentiable functions of x, then

  d/dx [u v] = u v' + v u',

or in differential notation,

  d(uv) = u dv + v du.

Rearranging and integrating both sides gives the integration-by-parts formula:

  ∫ u dv = u v − ∫ v du.

The formula converts a difficult integral ∫ u dv into the difference of a boundary term uv and a hopefully simpler integral ∫ v du. Every integration by parts problem is an exercise in choosing u and dv so that the new integral is easier than the original.

  • Formula (indefinite):   ∫ u dv = uv − ∫ v du.
  • Formula (definite):     ∫ from a to b u dv = [uv] from a to b − ∫ from a to b v du.
  • Source:                 the Product Rule, integrated.
  • Choice rule:            LIATE (Log, Inverse trig, Algebraic, Trig, Exponential).
  • Repeated reduction:     for polynomial factors x^n, apply n times.
  • Cyclic reduction:       for e^x sin x, e^x cos x, apply twice and solve.
  • Reduction formulas:     derived by integration by parts for ∫ x^n e^x dx,
                            ∫ sin^n x dx, ∫ sec^n x dx, etc.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DERIVATION FROM THE PRODUCT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Product Rule for differentiation:

  d/dx [u(x) v(x)] = u(x) v'(x) + u'(x) v(x).

In differential notation:

  d(uv) = u dv + v du.

Integrate both sides with respect to x:

  ∫ d(uv) = ∫ u dv + ∫ v du.

The left side is uv (since ∫ d(uv) = uv, up to a constant absorbed on the right). Therefore

  uv = ∫ u dv + ∫ v du.

Rearranging:

  ∫ u dv = uv − ∫ v du.

This is the integration-by-parts formula. The derivation is exact: integration by parts is the integrated Product Rule. Every application of the formula is a restatement of the Product Rule in reverse.

The structural reading:

  • The product rule says: (uv)' = u v' + v u'.
  • Integration by parts says: ∫ u dv = uv − ∫ v du.

The roles are reversed: the derivative of the product becomes the difference of two integrals, one of which (∫ u dv) we want to compute, and the other (∫ v du) we hope is easier. The boundary term uv is the "integrated product rule" contribution; the remaining integral ∫ v du is the "residual" that must be evaluated by other means.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE CHOICE OF u AND dv THE CORE STRATEGY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every integration by parts problem reduces to the choice of u and dv. The formula demands:

  • u is differentiable, and du = u' dx must be computable and simpler than u.
  • dv is integrable, and v = ∫ dv must be computable.
  • The new integral ∫ v du must be easier than the original ∫ u dv.

The LIATE strategy orders the priority for choosing u:

  L Logarithmic (ln x, log_a x)
  I Inverse trigonometric (arcsin x, arccos x, arctan x)
  A Algebraic (x, x², √x, etc.)
  T Trigonometric (sin x, cos x, tan x)
  E Exponential (e^x, a^x)

Choose u as the function appearing earliest in LIATE. The remaining factor (together with dx) becomes dv. The idea:

  • Logarithms and inverse trig are easy to differentiate but hard to integrate so make them u and differentiate them into simpler algebraic forms.
  • Exponentials and trigonometric functions are easy to integrate so make them dv and integrate them.

The rule is not absolute. When LIATE gives an answer that does not simplify the integral, try the other assignment. In practice, checking whether the resulting ∫ v du is simpler than the original ∫ u dv is the real test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. BASIC EXAMPLES POLYNOMIAL × EXPONENTIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The archetypal example is ∫ x e^x dx. The LIATE order puts Algebraic (x) before Exponential (e^x), so:

  u = x,     dv = e^x dx,
  du = dx,   v = e^x.

Apply the formula:

  ∫ x e^x dx = x e^x − ∫ e^x dx = x e^x − e^x + C = e^x(x − 1) + C.

Verification:

  d/dx [e^x(x − 1)] = e^x(x − 1) + e^x(1) = e^x(x − 1 + 1) = x e^x. ✔

Worked example ∫ x² e^x dx (repeated):

  First application: u = x², dv = e^x dx.
    ∫ x² e^x dx = x² e^x − ∫ 2x e^x dx.
  Second application on ∫ 2x e^x dx: u = 2x, dv = e^x dx.
    ∫ 2x e^x dx = 2x e^x − ∫ 2 e^x dx = 2x e^x − 2 e^x.
  Combine:
    ∫ x² e^x dx = x² e^x − 2x e^x + 2 e^x + C = e^x(x² − 2x + 2) + C.

Worked example ∫ x³ e^x dx (three applications):

  ∫ x³ e^x dx = e^x(x³ − 3x² + 6x − 6) + C.

The pattern: each application reduces the polynomial degree by one, and the coefficients are the factorial sequence 1, n, n(n−1), n(n−1)(n−2), …

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. POLYNOMIAL × TRIGONOMETRIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The LIATE order puts Algebraic (x) before Trigonometric (sin, cos), so u = x, dv = trig dx.

Worked example ∫ x sin x dx:

  u = x,     dv = sin x dx,
  du = dx,   v = −cos x.

  ∫ x sin x dx = x(−cos x) − ∫ (−cos x) dx = −x cos x + ∫ cos x dx = −x cos x + sin x + C.

Verify:

  d/dx[−x cos x + sin x] = −cos x + x sin x + cos x = x sin x. ✔

Worked example ∫ x cos x dx:

  u = x,     dv = cos x dx,
  du = dx,   v = sin x.

  ∫ x cos x dx = x sin x − ∫ sin x dx = x sin x + cos x + C.

Worked example ∫ x² sin x dx (repeated):

  First: u = x², dv = sin x dx.
    ∫ x² sin x dx = −x² cos x + ∫ 2x cos x dx.
  Second: u = 2x, dv = cos x dx.
    ∫ 2x cos x dx = 2x sin x − ∫ 2 sin x dx = 2x sin x + 2 cos x.
  Combine:
    ∫ x² sin x dx = −x² cos x + 2x sin x + 2 cos x + C.

Worked example ∫ x³ cos x dx (three applications):

  ∫ x³ cos x dx = x³ sin x + 3x² cos x − 6x sin x − 6 cos x + C.

The pattern is the same as for polynomial × exponential: each application reduces the polynomial degree by one, with alternating signs from the trigonometric integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. LOGARITHMIC AND INVERSE TRIGONOMETRIC INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A logarithm or inverse trigonometric function alone, ∫ ln x dx or ∫ arctan x dx, is not obviously a product. The trick is to treat the function as multiplied by 1:

  ∫ ln x dx = ∫ (ln x)(1) dx.

By LIATE, ln x is L (highest priority), so u = ln x and dv = dx.

Worked example ∫ ln x dx:

  u = ln x,    dv = dx,
  du = dx/x,   v = x.

  ∫ ln x dx = x ln x − ∫ x · (1/x) dx = x ln x − ∫ 1 dx = x ln x − x + C.

Verify:

  d/dx[x ln x − x] = ln x + x · (1/x) − 1 = ln x + 1 − 1 = ln x. ✔

Worked example ∫ arctan x dx:

  u = arctan x,    dv = dx,
  du = dx/(1+x²),  v = x.

  ∫ arctan x dx = x arctan x − ∫ x/(1 + x²) dx
                = x arctan x − (1/2) ln(1 + x²) + C.

Worked example ∫ arcsin x dx:

  u = arcsin x,    dv = dx,
  du = dx/√(1−x²), v = x.

  ∫ arcsin x dx = x arcsin x − ∫ x/√(1 − x²) dx
                = x arcsin x + √(1 − x²) + C.

Worked example ∫ ln(x² + 1) dx:

  u = ln(x² + 1),  dv = dx,
  du = 2x/(x² + 1) dx,  v = x.

  ∫ ln(x² + 1) dx = x ln(x² + 1) − ∫ 2x²/(x² + 1) dx
                  = x ln(x² + 1) − 2∫ [1 − 1/(x² + 1)] dx
                  = x ln(x² + 1) − 2x + 2 arctan x + C.

These examples illustrate the "multiply by 1" trick: any single function f(x) can be treated as f(x) · 1, with u = f(x) and dv = dx, whenever it is the highest-priority function under LIATE.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. CYCLIC REDUCTION ∫ e^x sin x dx AND ∫ e^x cos x dx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When both factors are exponential and trigonometric, LIATE gives no clear priority (T before E suggests u = sin x, but either choice leads to a cyclic return). Both choices lead to a cyclic process: after two applications of integration by parts, the original integral reappears, and the equation can be solved algebraically.

Worked example I = ∫ e^x sin x dx:

  First application: u = e^x, dv = sin x dx (or u = sin x, dv = e^x dx).
    u = e^x,  dv = sin x dx,  du = e^x dx,  v = −cos x.
    I = −e^x cos x + ∫ e^x cos x dx.

  Second application on J = ∫ e^x cos x dx:
    u = e^x,  dv = cos x dx,  du = e^x dx,  v = sin x.
    J = e^x sin x − ∫ e^x sin x dx = e^x sin x − I.

  Substitute back:
    I = −e^x cos x + (e^x sin x − I)
    2I = e^x(sin x − cos x)
    I = (1/2) e^x (sin x − cos x) + C.

Verify:

  d/dx[(1/2) e^x (sin x − cos x)] = (1/2) e^x (sin x − cos x) + (1/2) e^x (cos x + sin x)
                                   = (1/2) e^x (2 sin x) = e^x sin x. ✔

Worked example ∫ e^x cos x dx = (1/2) e^x (sin x + cos x) + C.

The cyclic reduction is the standard method for products of exponentials and trigonometric functions. The two applications of integration by parts produce an equation in which the original integral appears on both sides; solving for it algebraically gives the answer. The factor 1/2 comes from the two applications.

Worked example ∫ e^(2x) sin(3x) dx:

  By the same method, the answer is (e^(2x)/13)(2 sin 3x − 3 cos 3x) + C.
  The denominator 13 = 2² + 3² comes from the two applications.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE TABULAR METHOD STEVENS' METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When one factor is a polynomial (which differentiates to 0 after finitely many steps) and the other is easy to integrate repeatedly, the tabular method streamlines the repeated integration by parts.

Setup: two columns.

  • Left column: repeated derivatives of u (the polynomial factor),
    starting with u, then u', u'', ..., until 0.
  • Right column: repeated integrals of dv, starting with dv, then v,
    ∫ v, ∫∫ v, ...

Then multiply diagonally with alternating signs:

  ∫ u dv = u · (1st integral) − u' · (2nd integral) + u'' · (3rd integral) − …

Worked example ∫ x³ e^x dx:

  Left (u = x³):          Right (dv = e^x dx):
    x³                        e^x
    3x²                       e^x
    6x                        e^x
    6                         e^x
    0                         e^x

  Signs alternate (+, −, +, −):
    ∫ x³ e^x dx = x³ e^x − 3x² e^x + 6x e^x − 6 e^x + C
                = e^x(x³ − 3x² + 6x − 6) + C.

Worked example ∫ x⁴ cos x dx:

  Left (u = x⁴):          Right (dv = cos x dx):
    x⁴                        cos x
    4x³                       sin x
    12x²                      −cos x
    24x                       −sin x
    24                        cos x
    0                         sin x

  Signs alternate (+, −, +, −, +):
    ∫ x⁴ cos x dx = x⁴ sin x + 4x³ cos x − 12x² sin x − 24x cos x + 24 sin x + C.

The tabular method is a bookkeeping shortcut for the repeated-reduction case. It is not a new technique it is the same integration by parts applied repeatedly, with the algebra arranged in a table so the signs and factors are not lost.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE DEFINITE-INTEGRAL FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a definite integral,

  ∫ from a to b u dv = [uv] from a to b − ∫ from a to b v du,

where

  [uv] from a to b = u(b) v(b) − u(a) v(a).

The boundary term is evaluated at the endpoints, and the remaining integral is a definite integral over the same interval. The formula is the same as the indefinite case, with the boundary term and the residual integral both evaluated.

Worked example ∫ from 0 to 1 x e^x dx:

  u = x, dv = e^x dx, du = dx, v = e^x.

  [x e^x] from 0 to 1 = e − 0 = e.
  ∫ from 0 to 1 e^x dx = [e^x] from 0 to 1 = e − 1.
  Result: e − (e − 1) = 1.

Worked example ∫ from 0 to π x sin x dx:

  u = x, dv = sin x dx, du = dx, v = −cos x.

  [−x cos x] from 0 to π = −π(−1) − (−0 · cos 0) = π.
  ∫ from 0 to π (−cos x) dx = [−sin x] from 0 to π = 0.
  Result: π + 0 = π.

Worked example ∫ from 0 to 1 ln(x + 1) dx:

  u = ln(x + 1), dv = dx, du = dx/(x + 1), v = x.

  [x ln(x + 1)] from 0 to 1 = 1 · ln 2 − 0 = ln 2.
  ∫ from 0 to 1 x/(x + 1) dx = ∫ from 0 to 1 [1 − 1/(x + 1)] dx = 1 − ln 2.
  Result: ln 2 − (1 − ln 2) = 2 ln 2 − 1.

Worked example ∫ from 1 to e ln x dx:

  u = ln x, dv = dx, du = dx/x, v = x.

  [x ln x] from 1 to e = e · 1 − 1 · 0 = e.
  ∫ from 1 to e 1 dx = e − 1.
  Result: e − (e − 1) = 1.

These definite-integral examples show the same pattern as the indefinite ones, with the boundary term evaluated at the endpoints. The constant of integration cancels and is not needed in the definite case.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. REDUCTION FORMULAS THE SYSTEMATIC APPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Integration by parts is the standard method for deriving **reduction formulas**, which express a high-power integral in terms of a lower-power integral. The pattern: apply integration by parts with u = (trig function)^{n−1} and dv = (trig function) dx, then use a trigonometric identity to express the result in terms of the same integral with lower power.

Worked example reduction formula for ∫ sin^n x dx:

  Let I_n = ∫ sin^n x dx.
  Write sin^n x = sin^{n−1} x · sin x, so u = sin^{n−1} x, dv = sin x dx.
    du = (n−1) sin^{n−2} x · cos x dx.
    v = −cos x.
  Apply integration by parts:
    I_n = −sin^{n−1} x · cos x + (n − 1) ∫ sin^{n−2} x · cos² x dx.
  Use cos² x = 1 − sin² x:
    I_n = −sin^{n−1} x cos x + (n − 1) ∫ sin^{n−2} x dx − (n − 1) I_n.
  Solve for I_n:
    n I_n = −sin^{n−1} x cos x + (n − 1) I_{n−2}.
    I_n = −(1/n) sin^{n−1} x cos x + ((n − 1)/n) I_{n−2}.

This reduction formula expresses ∫ sin^n x dx in terms of ∫ sin^{n−2} x dx, allowing any even or odd power to be reduced to a base case (I₀ = x or I₁ = −cos x).

Worked example reduction formula for ∫ x^n e^x dx:

  I_n = ∫ x^n e^x dx.
  u = x^n, dv = e^x dx, du = n x^{n−1} dx, v = e^x.
  I_n = x^n e^x − n ∫ x^{n−1} e^x dx = x^n e^x − n I_{n−1}.

The reduction formula gives the repeated-reduction pattern in closed form: I_n = e^x(x^n − n x^{n−1} + n(n−1) x^{n−2} − … + (−1)^n n!) + C.

Worked example reduction formula for ∫ sec^n x dx:

  I_n = ∫ sec^n x dx.
  u = sec^{n−2} x, dv = sec² x dx, du = (n−2) sec^{n−2} x tan x dx, v = tan x.
  I_n = sec^{n−2} x tan x − (n−2) ∫ sec^{n−2} x tan² x dx
      = sec^{n−2} x tan x − (n−2) ∫ sec^{n−2} x (sec² x − 1) dx
      = sec^{n−2} x tan x − (n−2) I_n + (n−2) I_{n−2}.
  Solve for I_n:
    I_n = (1/(n−1)) sec^{n−2} x tan x + ((n−2)/(n−1)) I_{n−2}.

Reduction formulas are the systematic application of integration by parts to a family of integrals parameterized by n. They are the standard technique for high-power trigonometric integrals and for polynomial-exponential integrals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. INTEGRATION BY PARTS AND THE INVERSE FUNCTION FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Integration by parts gives a formula for ∫ f⁻¹(x) dx in terms of ∫ f(x) dx:

  ∫ f⁻¹(x) dx = x f⁻¹(x) − ∫ f( f⁻¹(x) ) · (f⁻¹)'(x) dx.

If y = f⁻¹(x), so x = f(y), then dx = f'(y) dy, and the formula becomes

  ∫ f⁻¹(x) dx = x f⁻¹(x) − ∫ f(y) dy.

This is the integration-by-parts formula with u = f⁻¹(x) and dv = dx.

Worked example ∫ ln x dx (f = e^x, f⁻¹ = ln x):

  ∫ ln x dx = x ln x − ∫ e^y dy = x ln x − e^y + C = x ln x − x + C (since e^y = x).

Worked example ∫ arcsin x dx (f = sin, f⁻¹ = arcsin x):

  ∫ arcsin x dx = x arcsin x − ∫ sin y dy = x arcsin x + cos y + C
                 = x arcsin x + √(1 − x²) + C (since cos y = √(1 − sin² y) = √(1 − x²)).

Worked example ∫ arctan x dx (f = tan, f⁻¹ = arctan x):

  ∫ arctan x dx = x arctan x − ∫ tan y dy = x arctan x + ln|cos y| + C
                 = x arctan x + ln|cos(arctan x)| + C
                 = x arctan x − (1/2) ln(1 + x²) + C.

The inverse-function formula is a direct consequence of integration by parts. It is the reason the integrals of ln, arcsin, arccos, arctan, and other inverse functions are all obtained by the same procedure: u = the inverse function, dv = dx.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. INTEGRATION BY PARTS AND THE GAMMA FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Gamma function is defined by the improper integral

  Γ(n) = ∫ from 0 to ∞ x^{n−1} e^{−x} dx   (n > 0).

Integration by parts gives the fundamental recursion:

  Γ(n + 1) = ∫ from 0 to ∞ x^n e^{−x} dx
          = [−x^n e^{−x}] from 0 to ∞ + n ∫ from 0 to ∞ x^{n−1} e^{−x} dx
          = n Γ(n).

So Γ(n + 1) = n Γ(n). Since Γ(1) = ∫ from 0 to ∞ e^{−x} dx = 1, this gives Γ(n + 1) = n! for positive integers n. The Gamma function extends the factorial to non-integer and complex arguments.

The Gamma function recursion is the integration-by-parts identity applied to the improper integral ∫ x^n e^{−x} dx. The boundary term vanishes at both endpoints (x^n e^{−x} → 0 as x → ∞, and x^n e^{−x} → 0 as x → 0 for n > 0), and the residual integral is Γ(n).

Worked example Γ(5/2):

  Γ(5/2) = (3/2) Γ(3/2) = (3/2)(1/2) Γ(1/2) = (3/4) √π.

The Gamma function is one of the most important applications of integration by parts in analysis: it appears throughout probability theory (the Gamma distribution, the Beta distribution), mathematical physics, and number theory.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WHEN TO USE INTEGRATION BY PARTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Integration by parts is the method of choice for the following classes of integrals:

  • POLYNOMIAL × EXPONENTIAL:    ∫ x^n e^{ax} dx.
  • POLYNOMIAL × TRIGONOMETRIC:  ∫ x^n sin(ax) dx,  ∫ x^n cos(ax) dx.
  • LOGARITHMIC:                 ∫ ln x dx,  ∫ x^n ln x dx,  ∫ ln(f(x)) dx.
  • INVERSE TRIGONOMETRIC:       ∫ arcsin x dx,  ∫ arctan x dx.
  • EXPONENTIAL × TRIGONOMETRIC: ∫ e^{ax} sin(bx) dx,  ∫ e^{ax} cos(bx) dx.
  • PRODUCTS OF TWO DIFFERENT KINDS: any integral of the form (algebraic) ×
    (transcendental), where the algebraic factor reduces under differentiation
    and the transcendental factor is integrable.
  • REDUCTION FORMULAS:          any integral parameterized by n for which a
    reduction to n−1 or n−2 is possible.
  • INVERSE FUNCTIONS:           any ∫ f⁻¹(x) dx via u = f⁻¹(x), dv = dx.
  • SOME TRIGONOMETRIC POWERS:   ∫ sec^n x dx,  ∫ csc^n x dx,  ∫ tan^n x dx.
  • SOME SPECIAL INTEGRALS:      ∫ x^n (ln x)^m dx,  ∫ arcsin^n x dx.

When to NOT use integration by parts:

  • When substitution works: ∫ x e^{x²} dx is handled by u = x², not by parts.
  • When the integrand is a simple rational function: partial fractions.
  • When trigonometric identities simplify the integrand: use the identity first.
  • When the integrand is a product of the same kind (e.g., sin x cos x, or
    sin x sin x): use trigonometric identities, not integration by parts.

The decision between substitution and integration by parts:

  • Substitution: the integrand is f(g(x)) g'(x) a function of a function
    times the derivative of the inside.
  • Integration by parts: the integrand is a product of two functions of
    different kinds (algebraic × transcendental), where neither is the
    derivative of the other.

When both methods might apply, substitution is usually tried first (it is
simpler), and integration by parts is tried if substitution fails.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Polynomial × exponential:

  ∫ x e^x dx = e^x(x − 1) + C.
  Verify: d/dx[e^x(x − 1)] = e^x(x − 1) + e^x = x e^x. ✔

Problem 2 Repeated polynomial × exponential:

  ∫ x² e^x dx = e^x(x² − 2x + 2) + C.
  Verify: d/dx[e^x(x² − 2x + 2)] = e^x(x² − 2x + 2) + e^x(2x − 2) = e^x · x² = x² e^x. ✔

Problem 3 Polynomial × trigonometric:

  ∫ x sin x dx = −x cos x + sin x + C.

Problem 4 Polynomial × trigonometric, repeated:

  ∫ x² cos x dx = x² sin x + 2x cos x − 2 sin x + C.

Problem 5 Logarithmic:

  ∫ ln x dx = x ln x − x + C.

Problem 6 Logarithmic with polynomial:

  ∫ x ln x dx = (x²/2) ln x − x²/4 + C.
  (u = ln x, dv = x dx, du = dx/x, v = x²/2.)

Problem 7 Inverse trigonometric:

  ∫ arctan x dx = x arctan x − (1/2) ln(1 + x²) + C.
  ∫ arcsin x dx = x arcsin x + √(1 − x²) + C.

Problem 8 Cyclic reduction:

  ∫ e^x sin x dx = (1/2) e^x (sin x − cos x) + C.
  ∫ e^x cos x dx = (1/2) e^x (sin x + cos x) + C.

Problem 9 Definite integral:

  ∫ from 0 to 1 x e^x dx = 1.

Problem 10 Definite logarithmic:

  ∫ from 1 to e ln x dx = 1.

Problem 11 Tabular method:

  ∫ x⁴ e^x dx = e^x(x⁴ − 4x³ + 12x² − 24x + 24) + C.

Problem 12 Reduction formula:

  ∫ x^n e^x dx = e^x(x^n − n x^{n−1} + n(n−1) x^{n−2} − … + (−1)^n n!) + C.

Problem 13 Mixed:

  ∫ x arctan x dx (integration by parts with u = arctan x, dv = x dx):
    u = arctan x,  du = dx/(1 + x²),  dv = x dx,  v = x²/2.
    ∫ x arctan x dx = (x²/2) arctan x − (1/2) ∫ x²/(1 + x²) dx
                    = (x²/2) arctan x − (1/2) ∫ [1 − 1/(1 + x²)] dx
                    = (x²/2) arctan x − x/2 + (1/2) arctan x + C
                    = (1/2)(x² + 1) arctan x − x/2 + C.

These examples cover the full range of integration by parts: polynomial × exponential (single and repeated), polynomial × trigonometric (single and repeated), logarithmic (alone and with polynomial), inverse trigonometric, cyclic reduction, definite integrals, tabular method, reduction formula, and mixed inverse-trigonometric-polynomial products.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Wrong sign in the formula.
    ∫ u dv = uv − ∫ v du, not uv + ∫ v du. The minus sign is essential.

  Mistake 2: Choosing u and dv badly.
    If the resulting ∫ v du is more complicated than the original ∫ u dv,
    the choice was wrong. Try the other assignment, or use LIATE as a guide.

  Mistake 3: Forgetting the differential in dv.
    dv = e^x dx, not just e^x. The differential is what you integrate to get v.

  Mistake 4: Forgetting the constant of integration.
    Indefinite integrals always require +C.

  Mistake 5: Forgetting the chain rule in du.
    If u = ln(x² + 1), then du = 2x/(x² + 1) dx, not dx/(x² + 1).

  Mistake 6: Applying integration by parts when substitution works.
    ∫ x e^{x²} dx is handled by u = x², not by parts. The derivative x e^{x²}
    is not a product of two different function types it is a composition.

  Mistake 7: Forgetting the boundary term in definite integration.
    ∫ from a to b u dv = [uv] from a to b − ∫ from a to b v du. The [uv] term
    must be evaluated at both endpoints.

  Mistake 8: Forgetting the minus sign in cyclic reduction.
    In ∫ e^x sin x dx, the equation is I = −e^x cos x + e^x sin x − I, so
    2I = e^x(sin x − cos x). Forgetting the minus on the second I gives the
    wrong answer.

  Mistake 9: Losing track of signs in the tabular method.
    The signs alternate (+, −, +, −, …). A missing sign flips the terms.

  Mistake 10: Applying integration by parts to a product of the same type.
    ∫ sin x cos x dx is handled by the identity sin(2x)/2, not by parts.

  Mistake 11: Forgetting to distribute the boundary term.
    In ∫ from a to b u dv = u(b)v(b) − u(a)v(a) − ∫ v du, the subtraction is
    at the evaluation of the boundary term, not in the integrand.

  Mistake 12: Misapplying the inverse-function formula.
    ∫ f⁻¹(x) dx = x f⁻¹(x) − ∫ f(y) dy, with y = f⁻¹(x). The second integral
    is with respect to y, not x. Substituting back to x is required for the
    final answer.

  Mistake 13: Forgetting the extra terms in repeated integration by parts.
    Each application introduces a new term (the boundary term) and a new
    residual integral. Dropping a term gives the wrong answer.

  Mistake 14: Confusing ∫ u dv with uv − ∫ v du.
    The ∫ belongs on the second term. The first term uv has no integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FORMULA (INDEFINITE)
    ∫ u dv = uv − ∫ v du.

  FORMULA (DEFINITE)
    ∫ from a to b u dv = [uv] from a to b − ∫ from a to b v du,
    where [uv] from a to b = u(b)v(b) − u(a)v(a).

  DERIVATION
    d(uv) = u dv + v du  ⇒  ∫ u dv = uv − ∫ v du.

  LIATE (CHOICE OF u)
    L Logarithmic
    I Inverse trigonometric
    A Algebraic
    T Trigonometric
    E Exponential
    Choose u as the earliest function in LIATE.

  FOUR QUANTITIES TO IDENTIFY
    u,   dv,   du = u' dx,   v = ∫ dv.

  STRATEGY
    Choose u and dv so that ∫ v du is simpler than ∫ u dv.

  COMMON PATTERNS
    ∫ x^n e^{ax} dx:     u = x^n,  dv = e^{ax} dx; repeat n times.
    ∫ x^n sin(ax) dx:    u = x^n,  dv = sin(ax) dx; repeat n times.
    ∫ x^n cos(ax) dx:    u = x^n,  dv = cos(ax) dx; repeat n times.
    ∫ ln x dx:           u = ln x, dv = dx.
    ∫ arctan x dx:       u = arctan x, dv = dx.
    ∫ arcsin x dx:       u = arcsin x, dv = dx.
    ∫ e^{ax} sin(bx) dx: apply twice, solve for the integral.
    ∫ e^{ax} cos(bx) dx: apply twice, solve for the integral.

  CYCLIC REDUCTION RESULTS
    ∫ e^x sin x dx = (1/2) e^x (sin x − cos x) + C.
    ∫ e^x cos x dx = (1/2) e^x (sin x + cos x) + C.
    ∫ e^{ax} sin(bx) dx = (e^{ax}/(a² + b²))(a sin(bx) − b cos(bx)) + C.
    ∫ e^{ax} cos(bx) dx = (e^{ax}/(a² + b²))(a cos(bx) + b sin(bx)) + C.

  TABULAR METHOD
    Left column: repeated derivatives of u (until 0).
    Right column: repeated integrals of dv.
    Multiply diagonally with alternating signs (+, −, +, −, …).

  REDUCTION FORMULAS
    ∫ x^n e^x dx = x^n e^x − n ∫ x^{n−1} e^x dx.
    ∫ sin^n x dx = −(1/n) sin^{n−1} x cos x + ((n − 1)/n) ∫ sin^{n−2} x dx.
    ∫ cos^n x dx = (1/n) cos^{n−1} x sin x + ((n − 1)/n) ∫ cos^{n−2} x dx.
    ∫ sec^n x dx = (1/(n − 1)) sec^{n−2} x tan x + ((n − 2)/(n − 1)) ∫ sec^{n−2} x dx.

  INVERSE FUNCTION FORMULA
    ∫ f⁻¹(x) dx = x f⁻¹(x) − ∫ f(y) dy,   with y = f⁻¹(x).

  GAMMA FUNCTION RECURSION
    Γ(n + 1) = n Γ(n),  Γ(1) = 1,  Γ(n + 1) = n! for positive integers.

  WORKED EXAMPLE RESULTS
    ∫ x e^x dx = e^x(x − 1) + C.
    ∫ x² e^x dx = e^x(x² − 2x + 2) + C.
    ∫ x³ e^x dx = e^x(x³ − 3x² + 6x − 6) + C.
    ∫ x sin x dx = −x cos x + sin x + C.
    ∫ x cos x dx = x sin x + cos x + C.
    ∫ x² sin x dx = −x² cos x + 2x sin x + 2 cos x + C.
    ∫ x² cos x dx = x² sin x + 2x cos x − 2 sin x + C.
    ∫ ln x dx = x ln x − x + C.
    ∫ x ln x dx = (x²/2) ln x − x²/4 + C.
    ∫ arctan x dx = x arctan x − (1/2) ln(1 + x²) + C.
    ∫ arcsin x dx = x arcsin x + √(1 − x²) + C.
    ∫ e^x sin x dx = (1/2) e^x (sin x − cos x) + C.
    ∫ e^x cos x dx = (1/2) e^x (sin x + cos x) + C.
    ∫ x arctan x dx = (1/2)(x² + 1) arctan x − x/2 + C.
    ∫ from 0 to 1 x e^x dx = 1.
    ∫ from 0 to π x sin x dx = π.
    ∫ from 0 to 1 ln(x + 1) dx = 2 ln 2 − 1.
    ∫ from 1 to e ln x dx = 1.

  COMMON MISTAKES
    Wrong sign in the formula; bad choice of u; forgetting dx; forgetting +C;
    forgetting the chain rule in du; using parts when substitution works;
    forgetting the boundary term; losing signs in cyclic reduction; losing
    track of signs in tabular; applying parts to same-type products; misapplying
    the inverse-function formula; dropping terms in repeated reduction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Integration by parts is the integrated Product Rule. It converts a difficult
  product integral into a boundary term plus a hopefully simpler integral. The
  entire technique is the choice of u and dv so that the new integral is easier
  than the original.

The five operational truths:

  1. The formula is the Product Rule, integrated.
       ∫ u dv = uv − ∫ v du. Every application is a rearrangement of the
       Product Rule d(uv) = u dv + v du. The formula is exact and universal.

  2. The choice of u and dv is the entire skill.
       The formula only helps if the resulting ∫ v du is simpler than ∫ u dv.
       LIATE is a guide: choose u as the highest-priority function (log,
       inverse trig, algebraic, trig, exponential), and dv as the rest.
       Verify that the new integral is simpler; if not, try the other assignment.

  3. There are three standard patterns: repeated, cyclic, and reduction.
       Repeated: polynomial × exponential or polynomial × trig, where each
       application reduces the polynomial degree by one.
       Cyclic: exponential × trig, where two applications return the original
       integral, which is then solved algebraically.
       Reduction: parameterized integrals (∫ sin^n x dx, ∫ x^n e^x dx),
       where the formula expresses the n-th integral in terms of lower-order
       integrals.

  4. The definite-integral formula is the same, with the boundary term
     evaluated at the endpoints.
       ∫ from a to b u dv = [uv] from a to b − ∫ from a to b v du. The
       constant of integration cancels and is not needed.

  5. Integration by parts is the reverse of the Product Rule, just as
     substitution is the reverse of the Chain Rule.
       The two integration techniques correspond to the two differentiation
       rules: substitution ↔ chain rule; integration by parts ↔ product rule.
       Recognizing which rule produced the integrand determines which
       technique to use.

Integration by parts is one of the two central techniques of integral calculus
(the other being substitution). It is the method for products of different
function types, the source of the reduction formulas, the engine of cyclic
reduction, and the reverse of the Product Rule. Master the formula, the LIATE
strategy, the repeated-reduction and cyclic-reduction patterns, and the
definite-integral version, and the entire class of product integrals the
polynomial-exponential, polynomial-trig, logarithmic, inverse-trigonometric,
and exponential-trigonometric integrals becomes a systematic exercise.
  `,
  examples: [
    "Formula: ∫ u dv = uv − ∫ v du (from the Product Rule d(uv) = u dv + v du)",
    "LIATE: L (log), I (inverse trig), A (algebraic), T (trig), E (exponential)",
    "∫ x e^x dx = e^x(x − 1) + C (u = x, dv = e^x dx)",
    "∫ x² e^x dx = e^x(x² − 2x + 2) + C (repeated integration by parts)",
    "∫ x³ e^x dx = e^x(x³ − 3x² + 6x − 6) + C",
    "∫ x⁴ e^x dx = e^x(x⁴ − 4x³ + 12x² − 24x + 24) + C (tabular method)",
    "∫ x sin x dx = −x cos x + sin x + C",
    "∫ x cos x dx = x sin x + cos x + C",
    "∫ x² sin x dx = −x² cos x + 2x sin x + 2 cos x + C",
    "∫ x² cos x dx = x² sin x + 2x cos x − 2 sin x + C",
    "∫ ln x dx = x ln x − x + C (u = ln x, dv = dx)",
    "∫ x ln x dx = (x²/2) ln x − x²/4 + C",
    "∫ ln(x² + 1) dx = x ln(x² + 1) − 2x + 2 arctan x + C",
    "∫ arctan x dx = x arctan x − (1/2) ln(1 + x²) + C",
    "∫ arcsin x dx = x arcsin x + √(1 − x²) + C",
    "∫ e^x sin x dx = (1/2) e^x (sin x − cos x) + C (cyclic reduction)",
    "∫ e^x cos x dx = (1/2) e^x (sin x + cos x) + C (cyclic reduction)",
    "∫ e^(2x) sin(3x) dx = (e^(2x)/13)(2 sin 3x − 3 cos 3x) + C",
    "∫ x arctan x dx = (1/2)(x² + 1) arctan x − x/2 + C",
    "Definite: ∫ from 0 to 1 x e^x dx = [x e^x] from 0 to 1 − ∫ from 0 to 1 e^x dx = e − (e − 1) = 1",
    "Definite: ∫ from 0 to π x sin x dx = [−x cos x] from 0 to π + ∫ from 0 to π cos x dx = π",
    "Definite: ∫ from 0 to 1 ln(x + 1) dx = 2 ln 2 − 1",
    "Definite: ∫ from 1 to e ln x dx = 1",
    "Tabular method for x³ e^x: left column x³, 3x², 6x, 6, 0; right column e^x, e^x, e^x, e^x, e^x; signs +, −, +, −; result e^x(x³ − 3x² + 6x − 6)",
    "Reduction formula: ∫ x^n e^x dx = x^n e^x − n ∫ x^{n−1} e^x dx",
    "Reduction formula: ∫ sin^n x dx = −(1/n) sin^{n−1} x cos x + ((n−1)/n) ∫ sin^{n−2} x dx",
    "Reduction formula: ∫ sec^n x dx = (1/(n−1)) sec^{n−2} x tan x + ((n−2)/(n−1)) ∫ sec^{n−2} x dx",
    "Inverse function formula: ∫ f⁻¹(x) dx = x f⁻¹(x) − ∫ f(y) dy, y = f⁻¹(x)",
    "Gamma function recursion: Γ(n + 1) = n Γ(n), Γ(n + 1) = n! for positive integers",
    "Verification: d/dx[e^x(x − 1)] = x e^x confirms ∫ x e^x dx = e^x(x − 1) + C",
    "When to use: polynomial × exponential, polynomial × trig, logarithmic, inverse trig, exponential × trig, reduction formulas",
    "When NOT to use: substitution works (∫ x e^{x²} dx), rational functions (partial fractions), same-type products (∫ sin x cos x dx via identity)",
    "Common error: forgetting the minus sign ∫ u dv = uv − ∫ v du, not uv + ∫ v du",
    "Common error: choosing u badly the resulting ∫ v du must be simpler than ∫ u dv",
    "Common error: forgetting the differential dv = e^x dx, not just e^x",
    "Common error: forgetting +C on indefinite integrals",
    "Common error: losing signs in cyclic reduction in ∫ e^x sin x dx, the equation is I = −e^x cos x + e^x sin x − I",
    "Common error: forgetting the boundary term in definite integrals",
    "Common error: applying integration by parts to same-type products like sin x cos x",
  ],
};

export default topic;