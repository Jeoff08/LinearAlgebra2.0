// filename: introduction-to-techniques-of-integration-calculus.ts

const topic = {
  id: "introduction-to-techniques-of-integration-calculus",
  title: "Introduction to Techniques of Integration — A Calculus Perspective",
  summary:
    "Techniques of integration are the systematic methods for finding antiderivatives when the basic rules (power rule, constant multiple, sum rule) are not enough. In calculus, the whole toolkit is organised by one principle: every integration technique is a differentiation rule read backwards. Substitution reverses the chain rule; integration by parts reverses the product rule; trigonometric techniques reverse trigonometric differentiation; partial fractions reverses the algebra of rational combination; reduction formulas are repeated applications of the product rule or substitution; improper integrals are limits of definite integrals; numerical integration approximates the definite integral. This treatment develops the unifying principle, the full technique catalogue, the pattern-recognition decision tree, the worked examples for each technique, and the standard pitfalls.",
  details: `
Integration is the reverse of differentiation. For simple functions, the basic rules — power rule, constant multiple rule, sum rule, and the standard antiderivative formulas — suffice. But most integrals require one of a small set of systematic techniques. The entire toolkit is organised by a single unifying principle: **every integration technique is a differentiation rule read backwards**. This expanded treatment develops the unifying principle, the complete catalogue of techniques, the pattern-recognition decision tree, worked examples for each technique, and the standard pitfalls.

  • Substitution:         reverses the Chain Rule.
  • Integration by parts: reverses the Product Rule.
  • Trigonometric integrals: reverses the differentiation of sin^m x cos^n x.
  • Trigonometric substitution: reverses the differentiation of radical functions.
  • Partial fractions:    reverses the algebra of combining rational functions.
  • Reduction formulas:   reverses repeated differentiation (or repeated integration by parts).
  • Improper integrals:   extends the definite integral to infinite limits or unbounded integrands.
  • Numerical integration: approximates the definite integral when no elementary
                            antiderivative exists.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE UNIFYING PRINCIPLE — EVERY TECHNIQUE IS A DIFFERENTIATION RULE REVERSED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Differentiation has a small set of rules:

  • Sum Rule:        (f + g)' = f' + g'
  • Constant Multiple: (cf)' = cf'
  • Power Rule:      (x^n)' = n x^(n−1)
  • Product Rule:    (fg)' = f'g + fg'
  • Quotient Rule:   (f/g)' = (f'g − fg')/g²
  • Chain Rule:      (f(g(x)))' = f'(g(x)) g'(x)
  • Trigonometric rules: sin' = cos, cos' = −sin, tan' = sec², …
  • Exponential and log: (e^x)' = e^x, (ln x)' = 1/x
  • Inverse trigonometric: (arctan x)' = 1/(1 + x²), (arcsin x)' = 1/√(1 − x²), …

Every integration technique is one of these rules read backwards:

  Sum Rule         ↔  Sum Rule for integration
  Constant Multiple ↔  Constant Multiple for integration
  Power Rule       ↔  Reverse Power Rule
  Product Rule     ↔  Integration by Parts
  Quotient Rule    ↔  Partial Fractions (and the quotient-rule-derived identities)
  Chain Rule       ↔  Integration by Substitution
  Trig rules       ↔  Trigonometric Integrals and Trigonometric Substitution
  Exp/Log rules    ↔  ∫ e^x dx, ∫ dx/x
  Inverse trig     ↔  ∫ dx/(1 + x²), ∫ dx/√(1 − x²)

The practical consequence: when you see an integral, you identify the differentiation rule that *would have produced* the integrand, and you reverse it.

  • Integrand is a composition times the derivative of the inside → reverse the Chain Rule → **substitution**.
  • Integrand is a product of two functions of different kinds → reverse the Product Rule → **integration by parts**.
  • Integrand is a rational function → reverse the combination of partial fractions → **partial fractions**.
  • Integrand is a trigonometric power → reverse the trigonometric differentiation rules → **trigonometric integrals / identities**.
  • Integrand involves a radical √(a² ± x²) → reverse the trigonometric substitution → **trig substitution**.
  • Integrand is a high power → reverse repeated differentiation → **reduction formulas**.

The whole topic is therefore a catalogue of "reverse the rule" techniques, organised by the structure of the integrand.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE COMPLETE TECHNIQUE CATALOGUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard Calculus 2 techniques, in the order in which they are usually taught:

  BASIC RULES
    Power Rule:            ∫ x^n dx = x^(n+1)/(n+1) + C,  n ≠ −1.
    Constant Multiple:     ∫ c f dx = c ∫ f dx.
    Sum and Difference:    ∫ (f ± g) dx = ∫ f dx ± ∫ g dx.
    Standard formulas:     ∫ e^x dx = e^x + C, ∫ sin x dx = −cos x + C,
                           ∫ dx/x = ln|x| + C, ∫ dx/(1 + x²) = arctan x + C,
                           ∫ dx/√(1 − x²) = arcsin x + C.

  SUBSTITUTION (u-substitution)
    Reverses the Chain Rule. Used when the integrand is f(g(x))·g'(x).
    Formula: ∫ f(g(x)) g'(x) dx = ∫ f(u) du,  u = g(x), du = g'(x) dx.

  INTEGRATION BY PARTS
    Reverses the Product Rule. Used when the integrand is a product of two
    functions of different kinds (algebraic × exponential, algebraic × trig,
    logarithmic, inverse trig).
    Formula: ∫ u dv = u v − ∫ v du.

  TRIGONOMETRIC INTEGRALS
    Handles powers and products of sin x, cos x, tan x, sec x, csc x, cot x.
    Uses Pythagorean identities (sin² x + cos² x = 1, 1 + tan² x = sec² x,
    1 + cot² x = csc² x) and half-angle identities
    (sin² x = (1 − cos 2x)/2, cos² x = (1 + cos 2x)/2).

  TRIGONOMETRIC SUBSTITUTION
    Handles integrands containing √(a² − x²), √(a² + x²), √(x² − a²).
    Substitutions:
      √(a² − x²):  x = a sin θ,  dx = a cos θ dθ.
      √(a² + x²):  x = a tan θ,  dx = a sec² θ dθ.
      √(x² − a²):  x = a sec θ,  dx = a sec θ tan θ dθ.

  PARTIAL FRACTIONS
    Handles rational functions P(x)/Q(x). Decomposes the integrand into simpler
    fractions that integrate to logarithms and arctangents. The four cases:
    distinct linear, repeated linear, distinct irreducible quadratic, repeated
    irreducible quadratic.

  REDUCTION FORMULAS
    Express a family of integrals I_n in terms of lower-order integrals. Derived
    by integration by parts or substitution. Example:
      ∫ sin^n x dx = −(1/n) sin^(n−1) x cos x + ((n − 1)/n) ∫ sin^(n−2) x dx.

  IMPROPER INTEGRALS
    Extend the definite integral to infinite limits or unbounded integrands by
    taking a limit:
      ∫ from a to ∞ f dx = lim(t→∞) ∫ from a to t f dx.
      ∫ from a to b f dx (singular at a) = lim(t→a⁺) ∫ from t to b f dx.
    The integral converges if the limit is finite; otherwise it diverges.

  NUMERICAL INTEGRATION
    Approximates the definite integral when no elementary antiderivative exists:
      Trapezoidal Rule, Midpoint Rule, Simpson's Rule.
    Each is a weighted Riemann sum with a known error order.

Each technique is a "reverse the rule" method, and together they cover every
elementary antiderivative that exists in closed form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SUBSTITUTION — REVERSING THE CHAIN RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Chain Rule states: (f(g(x)))' = f'(g(x))·g'(x). Read backwards:

  ∫ f(g(x)) · g'(x) dx = ∫ f(u) du,   with u = g(x), du = g'(x) dx.

The integrand must contain a composition f(g(x)) *and* the derivative g'(x) of the inner function (up to a constant multiple). The substitution u = g(x) removes the composition and leaves an integral in u.

Worked example — ∫ 2x cos(x²) dx:

  u = x²,  du = 2x dx.
  ∫ 2x cos(x²) dx = ∫ cos u du = sin u + C = sin(x²) + C.

Worked example — ∫ x e^(x²) dx:

  u = x²,  du = 2x dx  ⇒  x dx = du/2.
  ∫ x e^(x²) dx = (1/2) ∫ e^u du = (1/2) e^u + C = (1/2) e^(x²) + C.

Worked example — ∫ 3x²/(x³ + 4) dx:

  u = x³ + 4,  du = 3x² dx.
  ∫ 3x²/(x³ + 4) dx = ∫ du/u = ln|u| + C = ln|x³ + 4| + C.

Worked example — ∫ cos x/(1 + sin² x) dx:

  u = sin x,  du = cos x dx.
  ∫ cos x/(1 + sin² x) dx = ∫ du/(1 + u²) = arctan u + C = arctan(sin x) + C.

The recognition pattern: a composition plus the derivative of the inside.
The most common error: forgetting the constant-multiple adjustment when
g'(x) is not exactly present.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. INTEGRATION BY PARTS — REVERSING THE PRODUCT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Product Rule states: (uv)' = u v' + v u'. Read backwards:

  ∫ u dv = u v − ∫ v du.

The formula converts a difficult product integral into a boundary term and a
hopefully simpler integral. The choice of u and dv is guided by LIATE (Log,
Inverse trig, Algebraic, Trig, Exponential): choose u as the highest-priority
function.

Worked example — ∫ x e^x dx:

  u = x,  dv = e^x dx,  du = dx,  v = e^x.
  ∫ x e^x dx = x e^x − ∫ e^x dx = x e^x − e^x + C = e^x(x − 1) + C.

Worked example — ∫ x sin x dx:

  u = x,  dv = sin x dx,  du = dx,  v = −cos x.
  ∫ x sin x dx = −x cos x − ∫ (−cos x) dx = −x cos x + sin x + C.

Worked example — ∫ ln x dx:

  u = ln x,  dv = dx,  du = dx/x,  v = x.
  ∫ ln x dx = x ln x − ∫ dx = x ln x − x + C.

Worked example — ∫ e^x sin x dx (cyclic):

  Two applications of integration by parts return the original integral; solving
  for it algebraically gives ∫ e^x sin x dx = (1/2) e^x (sin x − cos x) + C.

The recognition pattern: a product of two functions of different kinds, neither
being the derivative of the other.
The most common error: wrong choice of u and dv; the resulting integral must be
*simpler*, not more complicated.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. TRIGONOMETRIC INTEGRALS — REVERSING TRIGONOMETRIC DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Powers and products of sin x, cos x, tan x, sec x, csc x, cot x are integrated
by combining substitution with trigonometric identities.

  • ODD POWER OF SIN OR COS:
      Split off one factor and convert the rest using sin² + cos² = 1.
  • EVEN POWERS OF SIN AND COS:
      Use the half-angle identities sin² x = (1 − cos 2x)/2, cos² x = (1 + cos 2x)/2.
  • POWERS OF TAN AND SEC:
      Use 1 + tan² x = sec² x and 1 + cot² x = csc² x.
      When the power of sec is even, substitute u = tan x.
      When the power of tan is odd, substitute u = sec x.

Worked example — ∫ sin³ x cos x dx:

  u = sin x,  du = cos x dx.
  ∫ sin³ x cos x dx = ∫ u³ du = u⁴/4 + C = sin⁴ x/4 + C.

Worked example — ∫ cos² x dx:

  cos² x = (1 + cos 2x)/2.
  ∫ (1 + cos 2x)/2 dx = x/2 + (sin 2x)/4 + C.

Worked example — ∫ sin⁴ x dx:

  sin⁴ x = (sin² x)² = ((1 − cos 2x)/2)² = (1 − 2 cos 2x + cos² 2x)/4.
  ∫ = x/4 − (sin 2x)/8 + (1/4) ∫ cos² 2x dx.
  Use cos² 2x = (1 + cos 4x)/2:
  ∫ = x/4 − (sin 2x)/8 + x/8 + (sin 4x)/32 + C = (3x)/8 − (sin 2x)/8 + (sin 4x)/32 + C.

Worked example — ∫ tan x sec² x dx:

  u = tan x,  du = sec² x dx.
  ∫ tan x sec² x dx = ∫ u du = u²/2 + C = tan² x/2 + C.
  (Equivalently, sec² x/2 + C, since sec² x = 1 + tan² x.)

The recognition pattern: powers and products of trigonometric functions.
The most common error: forgetting the identities; choosing the wrong substitution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. TRIGONOMETRIC SUBSTITUTION — REVERSING THE DERIVATIVE OF RADICAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the integrand contains a radical of the form √(a² − x²), √(a² + x²), or
√(x² − a²), a trigonometric substitution removes the radical by using the
Pythagorean identities.

  RADICAL              SUBSTITUTION         IDENTITY USED
  ──────────────────── ──────────────────── ────────────────────────────────
  √(a² − x²)           x = a sin θ          a² − a² sin² θ = a² cos² θ
  √(a² + x²)           x = a tan θ          a² + a² tan² θ = a² sec² θ
  √(x² − a²)           x = a sec θ          a² sec² θ − a² = a² tan² θ

Worked example — ∫ √(a² − x²) dx:

  Substitute x = a sin θ,  dx = a cos θ dθ.
  √(a² − x²) = √(a² − a² sin² θ) = a cos θ.
  ∫ a cos θ · a cos θ dθ = a² ∫ cos² θ dθ = a²(θ/2 + sin 2θ/4) + C.
  Back-substitute θ = arcsin(x/a), sin 2θ = 2 sin θ cos θ = 2(x/a)(√(a² − x²)/a):
  ∫ = (a²/2) arcsin(x/a) + (x/2) √(a² − x²) + C.

Worked example — ∫ dx/(x² + a²):

  Substitute x = a tan θ,  dx = a sec² θ dθ.
  x² + a² = a² tan² θ + a² = a² sec² θ.
  ∫ a sec² θ dθ/(a² sec² θ) = (1/a) ∫ dθ = (1/a) θ + C = (1/a) arctan(x/a) + C.

Worked example — ∫ dx/(x√(x² − a²)):

  Substitute x = a sec θ,  dx = a sec θ tan θ dθ.
  x² − a² = a² tan² θ,  √(x² − a²) = a tan θ.
  ∫ a sec θ tan θ dθ / (a sec θ · a tan θ) = (1/a) ∫ dθ = θ/a + C
  = (1/a) arcsec(x/a) + C.

The recognition pattern: a radical of the form √(a² ± x²) or √(x² − a²).
The most common error: forgetting the dx substitution factor; failing to
back-substitute to x after integrating in θ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. PARTIAL FRACTIONS — REVERSING THE COMBINATION OF RATIONAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the integrand is a rational function P(x)/Q(x), the procedure is:

  Step 1 — If deg P ≥ deg Q, perform polynomial division.
  Step 2 — Factor Q into linear and irreducible quadratic factors.
  Step 3 — Decompose P/Q into partial fractions (four cases).
  Step 4 — Integrate each simple fraction (ln, arctan, or rational term).

Worked example — ∫ 1/((x − 1)(x + 2)) dx:

  Decomposition: A/(x − 1) + B/(x + 2) = 1/((x − 1)(x + 2)).
  1 = A(x + 2) + B(x − 1).
  x = 1: 1 = 3A ⇒ A = 1/3.  x = −2: 1 = −3B ⇒ B = −1/3.
  ∫ = (1/3) ln|x − 1| − (1/3) ln|x + 2| + C = (1/3) ln|(x − 1)/(x + 2)| + C.

Worked example — ∫ (2x + 3)/(x² + 3x + 7) dx:

  The numerator is exactly the derivative of the denominator. Use
  u = x² + 3x + 7,  du = (2x + 3) dx:
  ∫ = ln(x² + 3x + 7) + C.

Worked example — ∫ (x + 1)/(x² + 1) dx:

  Split: x + 1 = (1/2)(2x) + 1.
  ∫ = (1/2) ln(x² + 1) + arctan x + C.

The recognition pattern: a rational function with a factorable denominator.
The most common error: forgetting polynomial division for improper fractions;
choosing the wrong partial-fraction form for repeated or irreducible quadratic
factors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. REDUCTION FORMULAS — REVERSING REPEATED DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A reduction formula expresses an integral I_n in terms of a lower-order integral I_{n−1} or I_{n−2}, allowing high-power integrals to be computed recursively.

Derivation method: integration by parts with u = (the power factor) and dv = the rest.

Worked example — ∫ sin^n x dx:

  I_n = ∫ sin^n x dx = ∫ sin^{n−1} x · sin x dx.
  u = sin^{n−1} x,  dv = sin x dx,  du = (n−1) sin^{n−2} x cos x dx,  v = −cos x.
  I_n = −sin^{n−1} x cos x + (n − 1) ∫ sin^{n−2} x cos² x dx.
  Use cos² x = 1 − sin² x:
  I_n = −sin^{n−1} x cos x + (n − 1) I_{n−2} − (n − 1) I_n.
  Solve for I_n:
  I_n = −(1/n) sin^{n−1} x cos x + ((n − 1)/n) I_{n−2}.

Worked example — ∫ x^n e^x dx:

  I_n = ∫ x^n e^x dx = x^n e^x − n ∫ x^{n−1} e^x dx = x^n e^x − n I_{n−1}.
  Repeated application gives I_n = e^x(x^n − n x^{n−1} + n(n−1) x^{n−2} − … + (−1)^n n!) + C.

Worked example — ∫ sec^n x dx:

  I_n = (1/(n−1)) sec^{n−2} x tan x + ((n−2)/(n−1)) I_{n−2}.

The recognition pattern: a family of integrals parameterised by a power n; the
reduction formula computes the high-power case from the low-power case.
The most common error: forgetting the boundary term; mishandling the sign in
solving for I_n.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. IMPROPER INTEGRALS — LIMITS OF DEFINITE INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An improper integral is a definite integral with an infinite limit of integration
or with an unbounded integrand. It is defined as a limit:

  • Infinite upper limit:
      ∫ from a to ∞ f(x) dx = lim(t→∞) ∫ from a to t f(x) dx.
  • Infinite lower limit:
      ∫ from −∞ to b f(x) dx = lim(t→−∞) ∫ from t to b f(x) dx.
  • Both limits infinite:
      ∫ from −∞ to ∞ f(x) dx = ∫ from −∞ to c f dx + ∫ from c to ∞ f dx
      (requires both to converge separately).
  • Unbounded integrand at a:
      ∫ from a to b f(x) dx = lim(t→a⁺) ∫ from t to b f(x) dx.
  • Unbounded integrand at b:
      ∫ from a to b f(x) dx = lim(t→b⁻) ∫ from a to t f(x) dx.

The integral *converges* if the limit exists and is finite; it *diverges* otherwise.

Worked example — ∫ from 1 to ∞ 1/x² dx:

  lim(t→∞) ∫ from 1 to t x^(−2) dx = lim(t→∞) [−1/x] from 1 to t = lim(t→∞) (1 − 1/t) = 1.
  Converges to 1.

Worked example — ∫ from 1 to ∞ 1/x dx:

  lim(t→∞) [ln x] from 1 to t = lim(t→∞) ln t = ∞.
  Diverges.

Worked example — ∫ from 0 to 1 1/√x dx:

  lim(t→0⁺) ∫ from t to 1 x^(−1/2) dx = lim(t→0⁺) [2√x] from t to 1 = lim(t→0⁺) (2 − 2√t) = 2.
  Converges to 2.

The p-test:

  ∫ from 1 to ∞ 1/x^p dx converges iff p > 1.
  ∫ from 0 to 1 1/x^p dx converges iff p < 1.

The recognition pattern: infinite limit of integration or unbounded integrand.
The most common error: forgetting to take the limit; not checking convergence
on each piece separately when both endpoints are infinite.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. NUMERICAL INTEGRATION — APPROXIMATING THE DEFINITE INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When no elementary antiderivative exists (e.g., ∫ e^(−x²) dx, ∫ sin(x)/x dx,
∫ √(1 + x³) dx), the definite integral is approximated by a weighted Riemann sum.

  • TRAPEZOIDAL RULE:
      T_n = (Δx/2) [f(x₀) + 2 f(x₁) + 2 f(x₂) + … + 2 f(x_{n−1}) + f(x_n)].
      Error: O((Δx)²), with bound |E_T| ≤ (b − a) max|f''| (Δx)²/12.

  • MIDPOINT RULE:
      M_n = Δx [f(m₁) + f(m₂) + … + f(m_n)],
      where m_i is the midpoint of the i-th subinterval.
      Error: O((Δx)²), with bound |E_M| ≤ (b − a) max|f''| (Δx)²/24.

  • SIMPSON'S RULE:
      S_n = (Δx/3) [f(x₀) + 4 f(x₁) + 2 f(x₂) + 4 f(x₃) + … + f(x_n)],
      with n even.
      Error: O((Δx)⁴), with bound |E_S| ≤ (b − a) max|f^(4)| (Δx)⁴/180.

Worked example — approximate ∫ from 0 to 1 e^(−x²) dx with Simpson's rule (n = 4):

  Δx = 0.25.
  f(0) = 1,  f(0.25) ≈ 0.9394,  f(0.5) ≈ 0.7788,  f(0.75) ≈ 0.5698,  f(1) ≈ 0.3679.
  S₄ = (0.25/3) [1 + 4(0.9394) + 2(0.7788) + 4(0.5698) + 0.3679]
     = (0.25/3) [1 + 3.7576 + 1.5576 + 2.2792 + 0.3679]
     ≈ 0.7469.
  Actual ∫ from 0 to 1 e^(−x²) dx ≈ 0.7468. Simpson's rule is accurate to four
  decimal places at n = 4.

The recognition pattern: no elementary antiderivative exists, or a numerical
answer is required.
The most common error: using too few subintervals; using the wrong rule for
the required accuracy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE DECISION TREE — HOW TO CHOOSE THE TECHNIQUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given an integral ∫ f(x) dx, apply the following decision process in order.

  STEP 1 — Can the basic rules handle it?
    Power Rule, Constant Multiple, Sum Rule, standard antiderivatives
    (∫ e^x, ∫ sin x, ∫ dx/x, ∫ dx/(1 + x²), ∫ dx/√(1 − x²)).
    If yes, integrate directly.

  STEP 2 — Is there a derivative match (composition)?
    Look for f(g(x)) · g'(x), i.e., an inner function and the derivative of
    the inner function appearing outside.
    If yes, use u-substitution.

  STEP 3 — Is it a product of two different kinds of functions?
    Algebraic × exponential (x e^x), algebraic × trig (x sin x),
    logarithmic (ln x), inverse trig (arctan x).
    If yes, use integration by parts (LIATE for the choice of u).

  STEP 4 — Is the integrand a rational function?
    P(x)/Q(x) with Q factorable.
    If yes, use partial fractions (after polynomial division if improper).

  STEP 5 — Does the integrand contain trigonometric powers?
    sin^m x cos^n x, tan^m x sec^n x, etc.
    If yes, use trigonometric identities + substitution.

  STEP 6 — Does the integrand contain a radical √(a² ± x²) or √(x² − a²)?
    If yes, use trigonometric substitution.

  STEP 7 — Is the integral a family parameterised by a power n?
    If yes, use a reduction formula (or repeated integration by parts).

  STEP 8 — Is the limit of integration infinite or the integrand unbounded?
    If yes, the integral is improper — take the limit.

  STEP 9 — Is there no elementary antiderivative?
    If yes, use numerical integration (trapezoidal, midpoint, Simpson's).

  STEP 10 — Is the integrand a product of sin x and cos x with a linear fractional
  structure?
    If yes, use the symmetry trick or the Weierstrass substitution.

Most integrals fall into one of these categories, and the decision tree gives a
systematic way to identify the right technique. The skill is pattern recognition:
the shape of the integrand determines the technique.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE RECOGNITION TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Form of Integral                         Technique to Use
  ──────────────────────────────────────   ─────────────────────────────────────
  f(g(x)) · g'(x)                          Substitution (u = g(x))
  x^n e^x,  x^n sin x,  x^n cos x          Integration by parts (repeat n times)
  ln x,  arctan x,  arcsin x               Integration by parts (u = the function)
  e^x sin x,  e^x cos x                    Integration by parts (twice, solve)
  sin^m x cos^n x (one odd)                Substitution (u = the odd function)
  sin^m x cos^n x (both even)              Half-angle identities
  tan^m x sec^n x (sec even)               Substitution (u = tan x)
  tan^m x sec^n x (tan odd)                Substitution (u = sec x)
  √(a² − x²)                               Substitution x = a sin θ
  √(a² + x²)                               Substitution x = a tan θ
  √(x² − a²)                               Substitution x = a sec θ
  P(x)/Q(x), Q factored                    Partial fractions
  P(x)/Q(x), deg P ≥ deg Q                 Polynomial division + partial fractions
  (a sin x + b cos x)/(c sin x + d cos x)  Symmetry trick
  R(sin x, cos x) (general)                Weierstrass substitution t = tan(x/2)
  High-power trig or polynomial             Reduction formula
  Infinite limits or unbounded integrand   Improper integral (take the limit)
  No elementary antiderivative             Numerical integration

The recognition table is the practical summary of the decision tree. It maps the
shape of the integrand directly to the technique.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE UNIFYING IDEA — PATTERN RECOGNITION IS THE SKILL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The hardest part of integration is not the algebra. It is recognising which
technique applies. Once the technique is identified, the algebra is usually
mechanical. The skill is pattern recognition:

  • ∫ x cos(x²) dx — the presence of x alongside x² suggests u = x² (substitution).
  • ∫ x e^x dx — the product of algebraic and exponential suggests integration by parts.
  • ∫ 1/((x − 1)(x + 2)) dx — the factored denominator suggests partial fractions.
  • ∫ sin³ x cos x dx — the odd power and the derivative of sin suggests substitution.
  • ∫ √(a² − x²) dx — the radical suggests trigonometric substitution.
  • ∫ x^n e^x dx — the family of integrals suggests a reduction formula.
  • ∫ from 1 to ∞ dx/x² — the infinite limit suggests an improper integral.
  • ∫ e^(−x²) dx — the non-elementary antiderivative suggests numerical integration.

Each shape of the integrand maps to a technique. The decision tree is the
systematisation of this pattern recognition, and it is the single most valuable
skill in integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. HOW THE TECHNIQUES COMBINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Most nontrivial integrals require more than one technique. The standard
combinations:

  • Substitution + partial fractions:
      ∫ (2x + 1)/(x² + x − 6) dx — substitution u = x² + x − 6, then partial
      fractions if u-substitution does not clear the denominator.

  • Integration by parts + substitution:
      ∫ x e^(x²) dx — substitution first (u = x²), then the result is elementary.
      ∫ x ln x dx — integration by parts with u = ln x, dv = x dx.

  • Trigonometric identities + substitution:
      ∫ sin³ x cos² x dx — split off one sin x, convert the rest with
      sin² = 1 − cos², then substitute u = cos x.

  • Trigonometric substitution + integration by parts:
      ∫ √(a² − x²) dx — substitute x = a sin θ, then integrate cos² θ by the
      half-angle identity.

  • Partial fractions + integration by parts:
      Sometimes partial fractions gives a term ∫ arctan x dx, which needs
      integration by parts.

  • Improper integral + substitution:
      ∫ from 0 to ∞ e^(−x) dx — the integral is improper, but the antiderivative
      is found by substitution or directly by e^(−x).

  • Numerical integration + anything:
      When the integrand has no elementary antiderivative, numerical methods
      replace the analytical techniques.

The techniques are not independent — they form a hierarchy of methods that
combine to handle the full range of integrals encountered in calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the constant of integration.
    ∫ f(x) dx = F(x) + C. The +C is required for every indefinite integral.

  Mistake 2: Using the wrong technique.
    Trying integration by parts on ∫ 2x cos(x²) dx when u-substitution is
    the right method. The decision tree is the safeguard.

  Mistake 3: Forgetting the dx adjustment in substitution.
    When u = x², du = 2x dx, so x dx = du/2. The factor 1/2 is essential.

  Mistake 4: Wrong choice of u and dv in integration by parts.
    The resulting integral must be simpler than the original. LIATE is the
    guide; the simplicity test is the ultimate arbiter.

  Mistake 5: Forgetting the minus sign in the integration by parts formula.
    ∫ u dv = uv − ∫ v du, not uv + ∫ v du.

  Mistake 6: Forgetting the inner derivative in the chain rule when reversing.
    ∫ cos(3x) dx = (1/3) sin(3x) + C, not sin(3x) + C.

  Mistake 7: Using trigonometric substitution when the radical is not of the
  appropriate form.
    √(a² − x²), √(a² + x²), √(x² − a²) are the three standard cases.

  Mistake 8: Forgetting to back-substitute to x after trigonometric substitution.
    The integral in θ must be rewritten in x using θ = arcsin(x/a) (or
    arctan, arcsec), and the radical must be rewritten in x.

  Mistake 9: Wrong partial-fraction form for repeated or irreducible factors.
    (x − a)² requires A/(x − a) + B/(x − a)², not just A/(x − a)².
    (x² + bx + c) requires (Ax + B)/(x² + bx + c), not A/(x² + bx + c).

  Mistake 10: Forgetting polynomial division for improper rational functions.
    If deg P ≥ deg Q, divide first.

  Mistake 11: Forgetting the absolute value in logarithms.
    ∫ dx/x = ln|x| + C, ∫ dx/(x − a) = ln|x − a| + C.

  Mistake 12: Forgetting the limit in improper integrals.
    ∫ from 1 to ∞ f(x) dx = lim(t→∞) ∫ from 1 to t f(x) dx, not the result
    of plugging ∞ into the antiderivative.

  Mistake 13: Not checking convergence of improper integrals.
    An improper integral converges only if the limit is finite. The p-test is
    a standard check.

  Mistake 14: Using too few subintervals in numerical integration.
    The error bounds (O(Δx²) for trapezoidal and midpoint, O(Δx⁴) for Simpson's)
    tell you how many subintervals are needed for a target accuracy.

  Mistake 15: Not checking the answer by differentiating.
    d/dx[F(x)] should equal the original integrand. This is the standard
    verification habit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  UNIFYING PRINCIPLE
    Every integration technique is a differentiation rule read backwards.

  THE TECHNIQUES
    Substitution:             reverses the Chain Rule. ∫ f(g(x)) g'(x) dx = ∫ f(u) du.
    Integration by parts:     reverses the Product Rule. ∫ u dv = uv − ∫ v du.
    Trigonometric integrals:  reverses trig differentiation. Uses identities.
    Trigonometric substitution: reverses radical differentiation.
                              x = a sin θ (√(a²−x²)), x = a tan θ (√(a²+x²)),
                              x = a sec θ (√(x²−a²)).
    Partial fractions:        reverses rational combination. Decomposes P/Q.
    Reduction formulas:       reverses repeated differentiation. I_n in terms of I_{n−2}.
    Improper integrals:       limits of definite integrals.
    Numerical integration:    weighted Riemann sums when no antiderivative exists.

  DECISION TREE
    1. Basic rules.
    2. Composition + inner derivative → substitution.
    3. Product of two function types → integration by parts.
    4. Rational function → partial fractions.
    5. Trig powers → trigonometric identities.
    6. Radical √(a² ± x²) or √(x² − a²) → trigonometric substitution.
    7. Family parameterised by power n → reduction formula.
    8. Infinite limit or unbounded integrand → improper integral.
    9. No elementary antiderivative → numerical integration.

  RECOGNITION TABLE
    f(g(x)) g'(x)              → substitution
    x e^x, x sin x, x cos x    → integration by parts
    ln x, arctan x, arcsin x   → integration by parts
    e^x sin x, e^x cos x       → integration by parts (cyclic)
    sin^m x cos^n x (one odd)  → substitution
    sin^m x cos^n x (both even)→ half-angle identities
    tan^m x sec^n x            → substitution (u = tan x or sec x)
    √(a² − x²)                 → x = a sin θ
    √(a² + x²)                 → x = a tan θ
    √(x² − a²)                 → x = a sec θ
    P(x)/Q(x)                  → partial fractions
    (a sin x + b cos x)/(c sin x + d cos x) → symmetry trick
    R(sin x, cos x) general    → Weierstrass t = tan(x/2)
    High power                 → reduction formula
    Infinite limits            → improper integral
    No elementary antiderivative → numerical integration

  KEY FORMULAS
    ∫ f(g(x)) g'(x) dx = ∫ f(u) du,  u = g(x).
    ∫ u dv = uv − ∫ v du.
    sin² x + cos² x = 1;  sin² x = (1 − cos 2x)/2;  cos² x = (1 + cos 2x)/2.
    ∫ x^n e^x dx = x^n e^x − n ∫ x^{n−1} e^x dx.
    ∫ sin^n x dx = −(1/n) sin^{n−1} x cos x + ((n−1)/n) ∫ sin^{n−2} x dx.
    ∫ from a to ∞ f dx = lim(t→∞) ∫ from a to t f dx.
    Trapezoidal, midpoint, Simpson's rules for numerical approximation.

  WORKED EXAMPLE RESULTS
    ∫ 2x cos(x²) dx = sin(x²) + C (substitution).
    ∫ x e^x dx = e^x(x − 1) + C (integration by parts).
    ∫ x sin x dx = −x cos x + sin x + C (integration by parts).
    ∫ ln x dx = x ln x − x + C (integration by parts).
    ∫ e^x sin x dx = (1/2) e^x (sin x − cos x) + C (cyclic).
    ∫ sin³ x cos x dx = sin⁴ x/4 + C (substitution).
    ∫ cos² x dx = x/2 + (sin 2x)/4 + C (half-angle identity).
    ∫ sin⁴ x dx = (3x)/8 − (sin 2x)/8 + (sin 4x)/32 + C.
    ∫ tan x sec² x dx = tan² x/2 + C (substitution).
    ∫ √(a² − x²) dx = (a²/2) arcsin(x/a) + (x/2) √(a² − x²) + C.
    ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C.
    ∫ 1/((x − 1)(x + 2)) dx = (1/3) ln|(x − 1)/(x + 2)| + C.
    ∫ (2x + 3)/(x² + 3x + 7) dx = ln(x² + 3x + 7) + C.
    ∫ (x + 1)/(x² + 1) dx = (1/2) ln(x² + 1) + arctan x + C.
    ∫ from 1 to ∞ 1/x² dx = 1 (converges).
    ∫ from 1 to ∞ 1/x dx diverges.
    ∫ from 0 to 1 1/√x dx = 2 (converges).
    ∫ from 0 to 1 e^(−x²) dx ≈ 0.7469 (Simpson's rule, n = 4; exact ≈ 0.7468).

  COMMON MISTAKES
    Forgetting +C; wrong technique; forgetting the dx adjustment; wrong u/dv
    choice; wrong sign in parts; forgetting inner derivative; wrong trig
    substitution; forgetting back-substitution; wrong partial-fraction form;
    forgetting polynomial division; forgetting absolute values in logs;
    forgetting the limit in improper integrals; not checking convergence;
    too few subintervals in numerical integration; not verifying by
    differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Techniques of integration are the systematic methods for reversing
  differentiation. Every technique is a differentiation rule read backwards:
  substitution reverses the chain rule, integration by parts reverses the
  product rule, trigonometric techniques reverse trigonometric differentiation,
  partial fractions reverse rational combination, reduction formulas reverse
  repeated differentiation, improper integrals extend the definite integral
  by limits, and numerical integration approximates the definite integral when
  no elementary antiderivative exists.

The five operational truths:

  1. Every technique is a differentiation rule reversed.
       The toolbox of integration is exactly the toolbox of differentiation,
       read backwards. Substitution ↔ chain rule; parts ↔ product rule;
       trig integrals ↔ trig rules; partial fractions ↔ rational combination;
       reduction formulas ↔ repeated differentiation. When you see an integral,
       identify the differentiation rule that would have produced the integrand,
       and reverse it.

  2. The shape of the integrand determines the technique.
       Composition + inner derivative → substitution.
       Product of two function types → integration by parts.
       Rational function → partial fractions.
       Trigonometric powers → trigonometric identities.
       Radical √(a² ± x²) → trigonometric substitution.
       Family parameterised by power n → reduction formula.
       Infinite limit or unbounded integrand → improper integral.
       No elementary antiderivative → numerical integration.
       Pattern recognition is the skill; the decision tree is the systematic
       way to apply it.

  3. The standard formulas are the foundation.
       ∫ x^n dx, ∫ dx/x, ∫ e^x dx, ∫ sin x dx, ∫ cos x dx, ∫ dx/(1 + x²),
       ∫ dx/√(1 − x²) these are the basic building blocks. Every technique
       reduces a complicated integral to one or more of these.

  4. Most integrals combine techniques.
       The nontrivial integrals require substitution plus partial fractions,
       or integration by parts plus substitution, or trigonometric identities
       plus substitution, or trigonometric substitution plus integration by
       parts. The techniques form a hierarchy, and the skill is to know which
       to apply in which order.

  5. Verification by differentiation is the universal check.
       d/dx[F(x)] must equal the original integrand. This is the operational
       statement of the inverse relationship between differentiation and
       integration, and it catches every common error.

Techniques of integration are the bridge between the differentiation rules
learned in Calculus 1 and the applications of integral calculus. The
differentiation rules are small in number and systematic; the integration
techniques are their reverses, and they inherit the same structure: each
technique is a "reverse the rule" procedure with a clear recognition pattern,
a definite algebraic procedure, and a standard set of pitfalls. Master the
unifying principle, the decision tree, and the recognition table, and the
whole topic of integration becomes a systematic pattern-matching exercise
followed by mechanical algebra.
  `,
  examples: [
    "Unifying principle: every integration technique is a differentiation rule read backwards",
    "Substitution reverses the chain rule: ∫ 2x cos(x²) dx = sin(x²) + C",
    "Integration by parts reverses the product rule: ∫ x e^x dx = e^x(x − 1) + C",
    "Integration by parts (LIATE): ∫ x sin x dx = −x cos x + sin x + C",
    "Integration by parts (logarithmic): ∫ ln x dx = x ln x − x + C",
    "Integration by parts (cyclic): ∫ e^x sin x dx = (1/2) e^x (sin x − cos x) + C",
    "Trigonometric integral (odd power): ∫ sin³ x cos x dx = sin⁴ x/4 + C",
    "Trigonometric integral (even power, half-angle): ∫ cos² x dx = x/2 + (sin 2x)/4 + C",
    "Trigonometric integral (higher even power): ∫ sin⁴ x dx = (3x)/8 − (sin 2x)/8 + (sin 4x)/32 + C",
    "Trigonometric substitution (√(a² − x²)): x = a sin θ, ∫ √(a² − x²) dx = (a²/2) arcsin(x/a) + (x/2) √(a² − x²) + C",
    "Trigonometric substitution (√(a² + x²)): x = a tan θ, ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C",
    "Trigonometric substitution (√(x² − a²)): x = a sec θ, ∫ dx/(x√(x² − a²)) = (1/a) arcsec(x/a) + C",
    "Partial fractions (distinct linear): ∫ 1/((x − 1)(x + 2)) dx = (1/3) ln|(x − 1)/(x + 2)| + C",
    "Derivative match: ∫ (2x + 3)/(x² + 3x + 7) dx = ln(x² + 3x + 7) + C",
    "Splitting numerator: ∫ (x + 1)/(x² + 1) dx = (1/2) ln(x² + 1) + arctan x + C",
    "Reduction formula: ∫ sin^n x dx = −(1/n) sin^(n−1) x cos x + ((n − 1)/n) ∫ sin^(n−2) x dx",
    "Reduction formula: ∫ x^n e^x dx = x^n e^x − n ∫ x^(n−1) e^x dx",
    "Improper integral (convergent): ∫ from 1 to ∞ 1/x² dx = lim(t→∞) (1 − 1/t) = 1",
    "Improper integral (divergent): ∫ from 1 to ∞ 1/x dx = lim(t→∞) ln t = ∞",
    "Improper integral (unbounded at 0): ∫ from 0 to 1 1/√x dx = lim(t→0⁺) (2 − 2√t) = 2",
    "p-test: ∫ from 1 to ∞ 1/x^p dx converges iff p > 1; ∫ from 0 to 1 1/x^p dx converges iff p < 1",
    "Numerical integration (Simpson's rule): ∫ from 0 to 1 e^(−x²) dx ≈ 0.7469 (n = 4; exact ≈ 0.7468)",
    "Decision tree: basic rules → substitution → integration by parts → partial fractions → trig identities → trig substitution → reduction formulas → improper integrals → numerical integration",
    "Recognition: f(g(x)) g'(x) → substitution; x e^x → parts; P/Q → partial fractions; sin^m x cos^n x → trig identities; √(a²−x²) → trig substitution",
    "Recognition: high power family → reduction formula; infinite limits → improper integral; no elementary antiderivative → numerical integration",
    "Combining techniques: ∫ x ln x dx = integration by parts (u = ln x, dv = x dx) = (x²/2) ln x − x²/4 + C",
    "Combining techniques: ∫ sin³ x cos² x dx = substitution + trig identity (u = cos x)",
    "Common error: forgetting +C; wrong technique; forgetting the dx adjustment; wrong u/dv choice; wrong sign in parts; forgetting inner derivative; forgetting back-substitution",
    "Common error: wrong partial-fraction form for repeated or irreducible factors; forgetting polynomial division",
    "Common error: forgetting absolute values in logs; forgetting the limit in improper integrals; too few subintervals in numerical integration",
    "Common error: not verifying by differentiation — d/dx[F(x)] must equal the original integrand",
  ],
};

export default topic;