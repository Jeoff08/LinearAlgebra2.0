// filename: integration-of-rational-functions-of-sine-and-cosine-calculus.ts

const topic = {
  id: "integration-of-rational-functions-of-sine-and-cosine-calculus",
  title: "Integration of Rational Functions of Sine and Cosine A Calculus Perspective",
  summary:
    "An integral of the form ∫ R(sin x, cos x) dx, where R is a rational function, is converted into an algebraic integral by an appropriate substitution the three parity-based substitutions (u = cos x, u = sin x, u = tan x) cover the structured cases, and the universal Weierstrass substitution t = tan(x/2) converts every case into a rational-function integral. In calculus, this is the systematic algorithm that reduces trigonometric rational integrals to the partial-fraction and standard-integral machinery of the rational-functions topic. This treatment develops the classification by parity, the three parity-based substitutions, the Weierstrass substitution and its formulas, worked examples of each type, the standard integrals ∫ dx/(a + b cos x) and ∫ dx/(a + b sin x), the special techniques (multiplying by conjugates, the symmetric ∫ sin x/(sin x + cos x) dx, the tangent-half-angle method), and the standard pitfalls.",
  details: `
An integral of the form

  ∫ R(sin x, cos x) dx,

where R is a rational function of its two arguments, is integrated by reducing it to an algebraic integral specifically, to a rational-function integral that is then handled by the partial-fraction algorithm of the Integration of Rational Functions topic. The reduction is achieved by a substitution, and the choice of substitution depends on the parity of the integrand in sin x and cos x.

  • Parity in sin:     R(−sin x, cos x) = −R(sin x, cos x)  ⇒  substitute u = cos x.
  • Parity in cos:     R(sin x, −cos x) = −R(sin x, cos x)  ⇒  substitute u = sin x.
  • Parity in both:    R(−sin x, −cos x) = R(sin x, cos x)  ⇒  substitute u = tan x.
  • General case:      the Weierstrass substitution t = tan(x/2) always works.
  • Universal formulas:  sin x = 2t/(1 + t²),  cos x = (1 − t²)/(1 + t²),
                          dx = 2 dt/(1 + t²),  tan x = 2t/(1 − t²).

The three parity-based substitutions are efficient special cases. The Weierstrass substitution is the universal method: it converts every rational function of sin x and cos x into a rational function of t, which is then integrated by the algorithm of the previous topic. The cost of the universal substitution is often a longer algebraic computation, so the parity-based substitutions are preferred when the integrand has the required symmetry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT A RATIONAL FUNCTION OF SIN AND COS IS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A rational function of sin x and cos x is an expression built from sin x and cos x using addition, subtraction, multiplication, and division, with no other functions of x and no radicals of sin x or cos x.

Examples:

  ∫ cos x/(1 + sin² x) dx               rational in sin x and cos x.
  ∫ sin x cos x/(sin x + cos x) dx      rational in sin x and cos x.
  ∫ dx/(2 + cos x)                       rational in sin x and cos x.
  ∫ sin² x/(1 + cos³ x) dx               rational in sin x and cos x.
  ∫ tan x dx = ∫ sin x/cos x dx          rational in sin x and cos x.
  ∫ sec x dx = ∫ 1/cos x dx              rational in sin x and cos x.

Non-examples (not rational functions of sin x and cos x):

  ∫ sin(√x) dx             the argument is not x.
  ∫ √(sin x) dx            a radical of sin x.
  ∫ sin(sin x) dx          sin of sin.
  ∫ x sin x dx             an explicit x appears outside the trigonometric arguments.

The classification is the first step: only integrals of the specified form are handled by this topic. Integrals of the other forms require substitution, integration by parts, or trigonometric substitution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE PARITY CLASSIFICATION THE THREE STRUCTURED CASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let R(s, c) be a rational function of s = sin x and c = cos x. Check the parity of R under the sign changes s → −s and c → −c.

CASE A ODD IN SIN:

  R(−s, c) = −R(s, c).

In this case, the integrand is odd in sin x. Substitute u = cos x, du = −sin x dx. Since R is odd in sin x, it contains an overall factor of sin x (in the sense that R(s, c) = s · R̃(s², c) for a rational function R̃), so the substitution removes sin x from the integrand and converts everything to powers of cos x.

  Worked example ∫ sin³ x dx:

    sin³ x = sin x · sin² x = sin x · (1 − cos² x).
    Substitute u = cos x, du = −sin x dx:
      ∫ sin³ x dx = −∫ (1 − u²) du = −u + u³/3 + C = −cos x + (1/3) cos³ x + C.

  Worked example ∫ sin x/(1 + cos² x) dx:

    Substitute u = cos x, du = −sin x dx:
      ∫ sin x/(1 + cos² x) dx = −∫ du/(1 + u²) = −arctan(u) + C = −arctan(cos x) + C.

  Worked example ∫ sin³ x cos² x dx:

    = ∫ sin x (1 − cos² x) cos² x dx.
    u = cos x, du = −sin x dx:
    = −∫ (1 − u²) u² du = −∫ (u² − u⁴) du = −u³/3 + u⁵/5 + C
    = −cos³ x/3 + cos⁵ x/5 + C.

CASE B ODD IN COS:

  R(s, −c) = −R(s, c).

Substitute u = sin x, du = cos x dx. The integrand is odd in cos x, so it contains an overall factor of cos x; the substitution removes cos x and converts everything to powers of sin x.

  Worked example ∫ cos³ x dx:

    cos³ x = cos x · cos² x = cos x · (1 − sin² x).
    u = sin x, du = cos x dx:
    = ∫ (1 − u²) du = u − u³/3 + C = sin x − (1/3) sin³ x + C.

  Worked example ∫ cos x/(1 + sin² x) dx:

    u = sin x, du = cos x dx:
    = ∫ du/(1 + u²) = arctan(sin x) + C.

  Worked example ∫ cos³ x sin² x dx:

    = ∫ cos x (1 − sin² x) sin² x dx.
    u = sin x, du = cos x dx:
    = ∫ (1 − u²) u² du = ∫ (u² − u⁴) du = u³/3 − u⁵/5 + C
    = sin³ x/3 − sin⁵ x/5 + C.

CASE C EVEN IN BOTH (OR ODD IN BOTH):

  R(−s, −c) = R(s, c).

This is the case where the integrand is invariant under (sin x, cos x) → (−sin x, −cos x). Every term in the rational function has a total degree that is even in (sin x, cos x). Substitute u = tan x, du = sec² x dx = (1 + tan² x) dx = (1 + u²) dx, so dx = du/(1 + u²). Express everything in terms of tan x and sec² x:

  sin² x = u²/(1 + u²),   cos² x = 1/(1 + u²),   sec² x = 1 + u²,
  sin x cos x = u/(1 + u²),   tan x = u.

Since the integrand is even in both (or odd in both), the terms involving sin x or cos x to an odd power appear only as products sin x cos x (which is u/(1 + u²)) or as sin x cos x times an even function; the substitution converts the whole integrand to a rational function of u.

  Worked example ∫ dx/(sin² x cos² x):

    Write 1/(sin² x cos² x) = (sin² x + cos² x)/(sin² x cos² x) = 1/cos² x + 1/sin² x
                             = sec² x + csc² x.
    ∫ (sec² x + csc² x) dx = tan x − cot x + C.
    (Alternatively, u = tan x, dx = du/(1 + u²), sin² x cos² x = u²/(1 + u²)²,
    ∫ = ∫ (1 + u²)/u² du = ∫ (1/u² + 1) du = −1/u + u + C = −cot x + tan x + C.)

  Worked example ∫ sec² x dx:

    u = tan x, du = sec² x dx:
    ∫ sec² x dx = ∫ du = u + C = tan x + C.

  Worked example ∫ tan x dx:

    tan x = sin x/cos x. Both parity tests pass: R(−s, c) = −R(s, c) (odd in sin)
    and R(s, −c) = −R(s, c) (odd in cos). Use u = cos x:
    ∫ sin x/cos x dx = −∫ du/u = −ln|u| + C = −ln|cos x| + C.

  Worked example ∫ dx/(1 + sin² x):

    This integrand is even in sin x (depends on sin² x) and even in cos x (does
    not depend on cos x). Neither parity test A nor B applies directly. Try the
    universal substitution t = tan(x/2), or, more efficiently, the half-angle
    manipulation:

    Divide numerator and denominator by cos² x:
      1/(1 + sin² x) = sec² x/(sec² x + tan² x) = sec² x/(1 + 2 tan² x).
    Substitute u = tan x, du = sec² x dx:
      ∫ sec² x/(1 + 2 tan² x) dx = ∫ du/(1 + 2u²)
                                    = (1/√2) arctan(√2 u) + C
                                    = (1/√2) arctan(√2 tan x) + C.

    This is a case where the parity tests fail (the integrand is even in both
    but not a pure function of tan x in the simple sense), and the trick of
    dividing by cos² x converts it to the u = tan x form. In general, for
    integrals of the form ∫ f(tan x) sec² x dx, the substitution u = tan x
    works.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE WEIERSTRASS SUBSTITUTION THE UNIVERSAL METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The universal substitution for ∫ R(sin x, cos x) dx is

  t = tan(x/2).

With this substitution:

  sin x = 2t/(1 + t²)
  cos x = (1 − t²)/(1 + t²)
  tan x = 2t/(1 − t²)
  dx    = 2 dt/(1 + t²)

Derivation:

  From the double-angle formulas with θ = x/2:
    sin x = 2 sin(x/2) cos(x/2) = 2 tan(x/2) cos²(x/2) = 2t/(1 + t²).
    cos x = cos²(x/2) − sin²(x/2) = cos²(x/2)(1 − tan²(x/2)) = (1 − t²)/(1 + t²).
    sec²(x/2) = 1 + tan²(x/2) = 1 + t², so:
    dx = 2 · (1/2) · sec²(x/2) d(x/2) · 2 = 2 dt/(1 + t²).

With these formulas, every occurrence of sin x, cos x, and dx in the integrand is replaced by a rational function of t, giving

  ∫ R(sin x, cos x) dx = ∫ R( 2t/(1 + t²),  (1 − t²)/(1 + t²) ) · 2/(1 + t²) dt.

The right-hand side is a rational function of t a rational-function integral in the sense of the Integration of Rational Functions topic, solvable by partial fractions.

Worked example ∫ dx/(2 + cos x):

  Substitute t = tan(x/2):
    cos x = (1 − t²)/(1 + t²),  dx = 2 dt/(1 + t²).

    ∫ dx/(2 + cos x) = ∫ [1/(2 + (1 − t²)/(1 + t²))] · 2/(1 + t²) dt
                      = ∫ [2/(2(1 + t²) + (1 − t²))] dt
                      = ∫ 2/(2 + 2t² + 1 − t²) dt
                      = ∫ 2/(3 + t²) dt.

    = 2 · (1/√3) arctan(t/√3) + C = (2/√3) arctan(tan(x/2)/√3) + C.

  This is the standard form ∫ dx/(a + b cos x) = (2/√(a² − b²)) arctan(√((a − b)/(a + b)) tan(x/2)) + C for a = 2, b = 1.

Worked example ∫ dx/(1 + sin x):

  Substitute t = tan(x/2):
    ∫ dx/(1 + sin x) = ∫ [1/(1 + 2t/(1 + t²))] · 2/(1 + t²) dt
                      = ∫ [2/(1 + t² + 2t)] dt
                      = ∫ 2/(t + 1)² dt
                      = −2/(t + 1) + C
                      = −2/(tan(x/2) + 1) + C.

  Multiply numerator and denominator by cos(x/2) to rewrite in standard form:
    = −2 cos(x/2)/(sin(x/2) + cos(x/2)) + C.
    = −(sin x + cos x) + ... (further simplification possible, but the t-form
    is already a valid antiderivative).

  Alternative: use the half-angle identity 1 + sin x = (sin(x/2) + cos(x/2))²,
  then ∫ dx/(1 + sin x) = ∫ sec²(x/2 − π/4)/2 dx = tan(x/2 − π/4) + C.
  Both forms are correct and differ by a constant (the t-substitution gives
  −2/(tan(x/2) + 1) = −2 cos(x/2)/(sin(x/2) + cos(x/2)) = ... an equivalent
  expression).

Worked example ∫ dx/(sin x + cos x):

  Substitute t = tan(x/2):
    sin x + cos x = 2t/(1 + t²) + (1 − t²)/(1 + t²) = (2t + 1 − t²)/(1 + t²).
    ∫ dx/(sin x + cos x) = ∫ [(1 + t²)/(1 + 2t − t²)] · 2/(1 + t²) dt
                          = ∫ 2/(1 + 2t − t²) dt
                          = ∫ 2/[2 − (t − 1)²] dt.
    Let v = t − 1:
    = 2 ∫ dv/(2 − v²) = 2 · (1/√2) · (1/2) ln|(√2 + v)/(√2 − v)| + C
    = (1/√2) ln|(√2 + t − 1)/(√2 − t + 1)| + C,  with t = tan(x/2).

  Alternatively, use the identity sin x + cos x = √2 sin(x + π/4):
    ∫ dx/[√2 sin(x + π/4)] = (1/√2) ∫ csc(x + π/4) dx
                            = (1/√2) ln|tan((x + π/4)/2)| + C
                            = (1/√2) ln|tan(x/2 + π/8)| + C.

  Both methods give the same answer, related by trigonometric identities.

The Weierstrass substitution always works, but the algebraic computation can be long. It is the method of last resort use the parity-based substitutions first if the integrand has the appropriate symmetry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE STANDARD INTEGRALS ∫ dx/(a + b cos x) AND ∫ dx/(a + b sin x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two integrals appear repeatedly in applications and are best evaluated by the Weierstrass substitution, with the result expressed in closed form.

  ∫ dx/(a + b cos x) = (2/√(a² − b²)) arctan(√((a − b)/(a + b)) tan(x/2)) + C,
    provided a > |b| > 0 (so a² − b² > 0).

  ∫ dx/(a + b sin x) = (2/√(a² − b²)) arctan(√((a − b)/(a + b)) tan(x/2)) + C,
    after the phase shift sin x → cos(x − π/2).

The derivation of the first:

  Substitute t = tan(x/2), cos x = (1 − t²)/(1 + t²), dx = 2 dt/(1 + t²):
    ∫ dx/(a + b cos x) = ∫ [2/(a(1 + t²) + b(1 − t²))] dt
                       = ∫ 2/[(a + b) + (a − b) t²] dt.
    = 2/(a − b) · ∫ dt/[ (a + b)/(a − b) + t² ]
    = 2/(a − b) · √((a − b)/(a + b)) · arctan(t · √((a − b)/(a + b))) + C
    = 2/√(a² − b²) · arctan(√((a − b)/(a + b)) · tan(x/2)) + C.

The formula is valid for a > |b|. When |b| > a, the integral involves a logarithm instead of an arctangent (the denominator has real roots in t).

  Worked example ∫ dx/(2 + cos x) with a = 2, b = 1:
    √(a² − b²) = √3,  √((a − b)/(a + b)) = √(1/3) = 1/√3.
    = (2/√3) arctan((1/√3) tan(x/2)) + C.

  Worked example ∫ dx/(5 + 4 cos x) with a = 5, b = 4:
    √(a² − b²) = √9 = 3,  √((a − b)/(a + b)) = √(1/9) = 1/3.
    = (2/3) arctan((1/3) tan(x/2)) + C.

  Worked example ∫ dx/(3 + 5 sin x) here a = 3 < b = 5, so the denominator's
  quadratic has real roots and the antiderivative involves logarithms. Using
  the substitution t = tan(x/2), the integral becomes ∫ 2/[3(1 + t²) + 5(2t)] dt
  = ∫ 2/(3t² + 10t + 3) dt = ∫ 2/[(3t + 1)(t + 3)] dt, which requires partial
  fractions (Case 1: distinct linear factors in t).

These two standard integrals are the closed forms for the most common trigonometric-rational integrands. They are obtained by the Weierstrass substitution applied to the general case, and they are the direct analog of the arctangent integral for rational functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE SYMMETRIC INTEGRAL ∫ sin x/(sin x + cos x) dx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Some integrals of the form ∫ R(sin x, cos x) dx have a structure that admits an elegant symmetry trick, avoiding the Weierstrass substitution entirely.

The classic case:

  I = ∫ sin x/(sin x + cos x) dx.

Notice that the integrand and its "swapped" version cos x/(sin x + cos x) satisfy

  sin x/(sin x + cos x) + cos x/(sin x + cos x) = (sin x + cos x)/(sin x + cos x) = 1,
  sin x/(sin x + cos x) − cos x/(sin x + cos x) = (sin x − cos x)/(sin x + cos x).

The first combination is trivial to integrate: ∫ 1 dx = x + C. The second combination simplifies with u = sin x + cos x: du = (cos x − sin x) dx = −(sin x − cos x) dx. So

  ∫ (sin x − cos x)/(sin x + cos x) dx = −∫ du/u = −ln|sin x + cos x| + C.

Adding and subtracting the two integrals:

  2I = ∫ 1 dx − ∫ (cos x − sin x)/(sin x + cos x) dx
     = x + ln|sin x + cos x| + C.

  Therefore: I = (1/2)[x + ln|sin x + cos x|] + C.

Similarly, ∫ cos x/(sin x + cos x) dx = (1/2)[x − ln|sin x + cos x|] + C.

The trick works because the integrand and its "partner" add to a trivial integral (the identity) and subtract to a logarithmic-derivative integral. This is the **symmetry trick** for trigonometric rational integrals.

The general pattern: for integrals of the form ∫ [a sin x + b cos x]/[c sin x + d cos x] dx, write the numerator as

  a sin x + b cos x = α(c sin x + d cos x) + β(c cos x − d sin x),

where c sin x + d cos x is the denominator and c cos x − d sin x is its derivative (up to a factor). Then the integral becomes

  ∫ α dx + ∫ β (denominator)'/(denominator) dx = αx + β ln|denominator| + C.

Solving for α and β:

  a = αc − βd,   b = αd + βc
  ⇒  α = (ac + bd)/(c² + d²),   β = (bc − ad)/(c² + d²).

Worked example ∫ (3 sin x + 2 cos x)/(sin x + cos x) dx:

  c = 1, d = 1. α = (3·1 + 2·1)/(1 + 1) = 5/2, β = (2·1 − 3·1)/(1 + 1) = −1/2.
  ∫ = (5/2) x − (1/2) ln|sin x + cos x| + C.

This symmetry trick is a shortcut for the most common class of trigonometric rational integrals, and it avoids the algebra of the Weierstrass substitution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. INTEGRALS OF THE FORM ∫ R(sin x) cos x dx OR ∫ R(cos x) sin x dx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the integrand is already of the form R(sin x) cos x dx (a rational function of sin x times cos x dx), the substitution u = sin x is immediate:

  ∫ R(sin x) cos x dx = ∫ R(u) du   (u = sin x, du = cos x dx).

Similarly, for R(cos x) sin x dx, substitute u = cos x, du = −sin x dx:

  ∫ R(cos x) sin x dx = −∫ R(u) du   (u = cos x, du = −sin x dx).

Worked example ∫ sin x · cos x dx:

  = ∫ sin x · cos x dx = ∫ u du  (u = sin x, du = cos x dx) = u²/2 + C = sin² x/2 + C.
  (Equivalently: −cos² x/2 + C, or −cos(2x)/4 + C all differ by a constant.)

Worked example ∫ sin² x cos³ x dx:

  = ∫ sin² x cos² x cos x dx = ∫ sin² x (1 − sin² x) cos x dx.
  u = sin x, du = cos x dx:
  = ∫ u²(1 − u²) du = ∫ (u² − u⁴) du = u³/3 − u⁵/5 + C
  = sin³ x/3 − sin⁵ x/5 + C.

Worked example ∫ cos x/(1 + cos² x) dx:

  Does not match the form R(cos x) sin x dx (there is a cos x in the numerator,
  not a sin x). But it matches R(sin x) cos x dx if we write
  1 + cos² x = 1 + (1 − sin² x) = 2 − sin² x:
    ∫ cos x/(2 − sin² x) dx.
  u = sin x, du = cos x dx:
    = ∫ du/(2 − u²) = (1/(2√2)) ln|(√2 + u)/(√2 − u)| + C
    = (1/(2√2)) ln|(√2 + sin x)/(√2 − sin x)| + C.

These "obvious substitution" cases are the easiest in the topic. The parity tests in §2 generalize them: the case-A test (odd in sin x) is the pattern R(sin x) cos x dx, and the case-B test (odd in cos x) is R(cos x) sin x dx.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. TRIGONOMETRIC IDENTITIES AS A PREPROCESSING STEP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before applying any substitution, simplify the integrand using trigonometric identities. Common simplifications:

  • Half-angle identities:
      sin² x = (1 − cos 2x)/2,   cos² x = (1 + cos 2x)/2,
      sin x cos x = sin(2x)/2.

  • Pythagorean identities:
      sin² x + cos² x = 1,   sec² x = 1 + tan² x,   csc² x = 1 + cot² x.

  • Angle-addition / subtraction:
      sin(x ± y) = sin x cos y ± cos x sin y,
      cos(x ± y) = cos x cos y ∓ sin x sin y.

  • Product-to-sum:
      sin A cos B = (sin(A + B) + sin(A − B))/2,
      sin A sin B = (cos(A − B) − cos(A + B))/2,
      cos A cos B = (cos(A − B) + cos(A + B))/2.

  • Tangent half-angle form:
      t = tan(x/2), or the identity 1 + sin x = (sin(x/2) + cos(x/2))²,
      1 − sin x = (sin(x/2) − cos(x/2))²,
      1 + cos x = 2 cos²(x/2),   1 − cos x = 2 sin²(x/2).

Worked example ∫ sin² x dx:

  sin² x = (1 − cos 2x)/2.
  ∫ (1 − cos 2x)/2 dx = x/2 − (sin 2x)/4 + C.

Worked example ∫ sin x cos x dx:

  = ∫ sin(2x)/2 dx = −cos(2x)/4 + C.

Worked example ∫ sin² x cos² x dx:

  = ∫ (sin² x)(cos² x) dx = ∫ (1/4) sin²(2x) dx
  = (1/4) ∫ (1 − cos 4x)/2 dx = x/8 − (sin 4x)/32 + C.

These simplifications are often the fastest route faster than any substitution when the integrand is a power of sin x and cos x with no mixed rational structure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Odd in sin (substitute u = cos x):

  ∫ sin³ x dx = −cos x + (1/3) cos³ x + C.

Problem 2 Odd in sin (substitute u = cos x):

  ∫ sin x/(1 + cos² x) dx = −arctan(cos x) + C.

Problem 3 Odd in cos (substitute u = sin x):

  ∫ cos³ x dx = sin x − (1/3) sin³ x + C.

Problem 4 Odd in cos (substitute u = sin x):

  ∫ cos x/(1 + sin² x) dx = arctan(sin x) + C.

Problem 5 Even in both (substitute u = tan x):

  ∫ dx/(sin² x cos² x) = tan x − cot x + C.

Problem 6 Even in both (substitute u = tan x):

  ∫ dx/(1 + sin² x) = (1/√2) arctan(√2 tan x) + C.

Problem 7 Universal substitution (Weierstrass):

  ∫ dx/(2 + cos x) = (2/√3) arctan(tan(x/2)/√3) + C.

Problem 8 Universal substitution:

  ∫ dx/(1 + sin x) = −2/(tan(x/2) + 1) + C.

Problem 9 Universal substitution:

  ∫ dx/(sin x + cos x) = (1/√2) ln|(√2 + tan(x/2) − 1)/(√2 − tan(x/2) + 1)| + C.

Problem 10 Standard form:

  ∫ dx/(5 + 4 cos x) = (2/3) arctan(tan(x/2)/3) + C.

Problem 11 Symmetry trick:

  ∫ sin x/(sin x + cos x) dx = (1/2)[x + ln|sin x + cos x|] + C.

Problem 12 Symmetry trick (general):

  ∫ (3 sin x + 2 cos x)/(sin x + cos x) dx = (5/2) x − (1/2) ln|sin x + cos x| + C.

Problem 13 Obvious substitution:

  ∫ sin² x cos³ x dx = sin³ x/3 − sin⁵ x/5 + C.

Problem 14 Identity preprocessing:

  ∫ sin² x dx = x/2 − (sin 2x)/4 + C.

Problem 15 Identity preprocessing:

  ∫ sin² x cos² x dx = x/8 − (sin 4x)/32 + C.

These examples cover the full range: the three parity-based substitutions (u = cos x, u = sin x, u = tan x), the universal Weierstrass substitution, the standard closed forms, the symmetry trick, the obvious substitution cases, and identity preprocessing. The pattern is to check parity first (cheap), use the standard forms or symmetry trick where possible (cheap), and fall back to the Weierstrass substitution only when the structured methods fail (more algebra but always works).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the negative sign in du = −sin x dx.
    When substituting u = cos x, du = −sin x dx, not +sin x dx. The sign
    error flips the answer.

  Mistake 2: Using the wrong parity substitution.
    If the integrand is odd in sin x, use u = cos x; if odd in cos x, use
    u = sin x. Swapping them makes the substitution fail.

  Mistake 3: Applying a parity substitution when the integrand has no
  appropriate parity.
    For ∫ dx/(1 + sin² x), the integrand is even in both sin x and cos x,
    but neither u = sin x nor u = cos x works. Use u = tan x (after dividing
    by cos² x) or the Weierstrass substitution.

  Mistake 4: Forgetting the Weierstrass formulas.
    sin x = 2t/(1 + t²),  cos x = (1 − t²)/(1 + t²),  dx = 2 dt/(1 + t²).
    Dropping the 2 in dx is the most common error.

  Mistake 5: Forgetting that tan(x/2) has a domain restriction.
    t = tan(x/2) is undefined at x = π + 2kπ. The antiderivative is valid on
    any interval not containing these points, and the constant may differ
    across intervals.

  Mistake 6: Applying the standard formula ∫ dx/(a + b cos x) when a ≤ |b|.
    The formula with arctan requires a > |b|. When |b| > a, the integral
    involves a logarithm instead.

  Mistake 7: Forgetting the absolute value in logarithms.
    ∫ dx/(sin x + cos x) gives ln|...|, not ln(...).

  Mistake 8: Misapplying the symmetry trick.
    The trick ∫ [a sin x + b cos x]/[c sin x + d cos x] dx works only when
    the numerator is a linear combination of the denominator and its derivative.
    For general rational functions of sin x and cos x, the trick does not apply.

  Mistake 9: Forgetting the factor in dx after a substitution.
    When substituting u = tan x, dx = du/(1 + u²), not du. The factor 1/(1 + u²)
    is essential.

  Mistake 10: Not simplifying the integrand with identities before substituting.
    For ∫ sin² x dx, the half-angle identity is faster than any substitution.
    Use identities first.

  Mistake 11: Applying the Weierstrass substitution when a parity substitution
  would work.
    The Weierstrass substitution always works but produces long algebra. The
    parity-based substitutions are much faster when applicable.

  Mistake 12: Confusing ∫ R(sin x, cos x) dx with ∫ R(sin x) dx.
    The first is a rational function of both sin x and cos x; the second is a
    power of sin x alone. The second is integrated by reduction formulas, not
    by the parity / Weierstrass substitutions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  RECOGNITION
    ∫ R(sin x, cos x) dx rational function of sin x and cos x.

  PARITY CLASSIFICATION
    R(−sin x, cos x) = −R(sin x, cos x)  ⇒  u = cos x,  du = −sin x dx.
    R(sin x, −cos x) = −R(sin x, cos x)  ⇒  u = sin x,  du = cos x dx.
    R(−sin x, −cos x) = R(sin x, cos x)   ⇒  u = tan x,  dx = du/(1 + u²).

  WEIERSTRASS SUBSTITUTION (UNIVERSAL)
    t = tan(x/2).
    sin x = 2t/(1 + t²).
    cos x = (1 − t²)/(1 + t²).
    dx = 2 dt/(1 + t²).
    tan x = 2t/(1 − t²).

  STANDARD FORMULAS
    ∫ dx/(a + b cos x) = (2/√(a² − b²)) arctan(√((a − b)/(a + b)) · tan(x/2)) + C,
                         for a > |b| > 0.
    ∫ dx/(a + b sin x) = (2/√(a² − b²)) arctan(√((a − b)/(a + b)) · tan(x/2 − π/4)) + C,
                         after a phase shift.

  SYMMETRY TRICK
    For ∫ (a sin x + b cos x)/(c sin x + d cos x) dx:
      α = (ac + bd)/(c² + d²),  β = (bc − ad)/(c² + d²).
      = α x + β ln|c sin x + d cos x| + C.
    Special case: ∫ sin x/(sin x + cos x) dx = (1/2)[x + ln|sin x + cos x|] + C.

  OBVIOUS SUBSTITUTIONS
    ∫ R(sin x) cos x dx = ∫ R(u) du  (u = sin x).
    ∫ R(cos x) sin x dx = −∫ R(u) du  (u = cos x).

  IDENTITY PREPROCESSING
    sin² x = (1 − cos 2x)/2,   cos² x = (1 + cos 2x)/2,
    sin x cos x = sin(2x)/2,
    sin² x + cos² x = 1,
    1 + sin x = (sin(x/2) + cos(x/2))²,
    1 − sin x = (sin(x/2) − cos(x/2))²,
    1 + cos x = 2 cos²(x/2),   1 − cos x = 2 sin²(x/2).

  WORKED EXAMPLE RESULTS
    ∫ sin³ x dx = −cos x + (1/3) cos³ x + C.
    ∫ sin x/(1 + cos² x) dx = −arctan(cos x) + C.
    ∫ cos³ x dx = sin x − (1/3) sin³ x + C.
    ∫ cos x/(1 + sin² x) dx = arctan(sin x) + C.
    ∫ dx/(sin² x cos² x) = tan x − cot x + C.
    ∫ dx/(1 + sin² x) = (1/√2) arctan(√2 tan x) + C.
    ∫ dx/(2 + cos x) = (2/√3) arctan(tan(x/2)/√3) + C.
    ∫ dx/(1 + sin x) = −2/(tan(x/2) + 1) + C.
    ∫ dx/(sin x + cos x) = (1/√2) ln|(√2 + tan(x/2) − 1)/(√2 − tan(x/2) + 1)| + C.
    ∫ dx/(5 + 4 cos x) = (2/3) arctan(tan(x/2)/3) + C.
    ∫ sin x/(sin x + cos x) dx = (1/2)[x + ln|sin x + cos x|] + C.
    ∫ (3 sin x + 2 cos x)/(sin x + cos x) dx = (5/2) x − (1/2) ln|sin x + cos x| + C.
    ∫ sin² x cos³ x dx = sin³ x/3 − sin⁵ x/5 + C.
    ∫ sin² x dx = x/2 − (sin 2x)/4 + C.
    ∫ sin² x cos² x dx = x/8 − (sin 4x)/32 + C.

  DECISION GUIDE
    1. Simplify the integrand with trigonometric identities.
    2. Check parity:
         Odd in sin → u = cos x.
         Odd in cos → u = sin x.
         Even in both (or odd in both) → u = tan x.
    3. Check for the symmetry trick: numerator = α·denominator + β·(denominator)'.
    4. Use the Weierstrass substitution t = tan(x/2) for the general case.
    5. Reduce to a rational-function integral and apply partial fractions.

  COMMON MISTAKES
    Forgetting the minus sign in du = −sin x dx; using the wrong parity
    substitution; applying a parity substitution when no appropriate parity
    exists; forgetting the Weierstrass dx factor of 2; forgetting the domain
    restriction of tan(x/2); applying the standard arctangent formula when
    a ≤ |b|; forgetting absolute values in logarithms; misapplying the
    symmetry trick; forgetting the 1/(1 + u²) factor in dx for u = tan x;
    not simplifying with identities before substituting; applying Weierstrass
    when a parity substitution would work; confusing ∫ R(sin x, cos x) dx
    with ∫ R(sin x) dx.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  An integral of a rational function of sin x and cos x is reduced to a
  rational-function integral by an appropriate substitution the parity-based
  substitutions (u = cos x, u = sin x, u = tan x) for structured cases, and
  the universal Weierstrass substitution t = tan(x/2) for every case. The
  resulting algebraic integral is solved by the partial-fraction algorithm
  of the Integration of Rational Functions topic.

The five operational truths:

  1. Every ∫ R(sin x, cos x) dx is integrable by a substitution that converts
     it to a rational-function integral.
       The Weierstrass substitution t = tan(x/2) works universally, giving
       sin x = 2t/(1 + t²), cos x = (1 − t²)/(1 + t²), dx = 2 dt/(1 + t²).
       After the substitution, the integral is a rational function of t, which
       is integrated by partial fractions.

  2. The parity-based substitutions are the efficient special cases.
       If R is odd in sin x, use u = cos x (du = −sin x dx).
       If R is odd in cos x, use u = sin x (du = cos x dx).
       If R is even in both (or odd in both), use u = tan x (dx = du/(1 + u²)).
       These substitutions are usually faster than the universal Weierstrass
       substitution when they apply.

  3. Simplification with identities is often the fastest route.
       Half-angle identities (sin² x = (1 − cos 2x)/2, etc.) and Pythagorean
       identities frequently reduce the integrand to a form that is trivial
       to integrate. Simplify before substituting.

  4. The symmetry trick handles the standard linear-fractional case.
       For ∫ (a sin x + b cos x)/(c sin x + d cos x) dx, write the numerator
       as α·(c sin x + d cos x) + β·(c cos x − d sin x). Then the integral
       becomes αx + β ln|c sin x + d cos x| + C, where
       α = (ac + bd)/(c² + d²) and β = (bc − ad)/(c² + d²).

  5. The Weierstrass substitution turns the trigonometric problem into a
     rational-function problem.
       After the substitution, the integral has the form ∫ R̃(t) dt for a
       rational function R̃. This is integrated by polynomial division (if
       improper), partial fractions (for the four cases), and the four standard
       integrals (ln|x − a|, (1/a) arctan(x/a), ln|x|, ln|f(x)|). The two
       topics together trigonometric rational functions and rational functions
       of a single variable form a complete algorithm for integrating every
       function of the form R(sin x, cos x).

Integration of rational functions of sine and cosine is the bridge between
trigonometric integrals and the algebraic partial-fraction algorithm. Its
three parity-based substitutions handle the most common integrands quickly,
its symmetry trick handles the linear-fractional forms elegantly, and its
universal Weierstrass substitution reduces every remaining case to the
rational-function algorithm. Master the parity classification, the Weierstrass
formulas, the standard forms, and the symmetry trick, and every integral of
the form ∫ R(sin x, cos x) dx becomes a systematic, purely algebraic procedure.
  `,
  examples: [
    "Parity odd in sin: u = cos x, du = −sin x dx",
    "Parity odd in cos: u = sin x, du = cos x dx",
    "Parity even in both (or odd in both): u = tan x, dx = du/(1 + u²)",
    "Weierstrass substitution: t = tan(x/2), sin x = 2t/(1 + t²), cos x = (1 − t²)/(1 + t²), dx = 2 dt/(1 + t²)",
    "∫ sin³ x dx = −cos x + (1/3) cos³ x + C (u = cos x)",
    "∫ sin x/(1 + cos² x) dx = −arctan(cos x) + C (u = cos x)",
    "∫ cos³ x dx = sin x − (1/3) sin³ x + C (u = sin x)",
    "∫ cos x/(1 + sin² x) dx = arctan(sin x) + C (u = sin x)",
    "∫ dx/(sin² x cos² x) = tan x − cot x + C (u = tan x)",
    "∫ dx/(1 + sin² x) = (1/√2) arctan(√2 tan x) + C (divide by cos² x, u = tan x)",
    "∫ dx/(2 + cos x) = (2/√3) arctan(tan(x/2)/√3) + C (Weierstrass)",
    "∫ dx/(1 + sin x) = −2/(tan(x/2) + 1) + C (Weierstrass)",
    "∫ dx/(sin x + cos x) = (1/√2) ln|(√2 + tan(x/2) − 1)/(√2 − tan(x/2) + 1)| + C",
    "Standard form: ∫ dx/(5 + 4 cos x) = (2/3) arctan(tan(x/2)/3) + C",
    "Standard form: ∫ dx/(a + b cos x) = (2/√(a² − b²)) arctan(√((a − b)/(a + b)) tan(x/2)) + C, a > |b|",
    "Symmetry trick: ∫ sin x/(sin x + cos x) dx = (1/2)[x + ln|sin x + cos x|] + C",
    "General symmetry: ∫ (a sin x + b cos x)/(c sin x + d cos x) dx = αx + β ln|c sin x + d cos x| + C, α = (ac + bd)/(c² + d²), β = (bc − ad)/(c² + d²)",
    "Symmetry worked: ∫ (3 sin x + 2 cos x)/(sin x + cos x) dx = (5/2) x − (1/2) ln|sin x + cos x| + C",
    "Obvious substitution: ∫ sin² x cos³ x dx = sin³ x/3 − sin⁵ x/5 + C",
    "Obvious substitution: ∫ sin x cos x dx = sin² x/2 + C",
    "Identity preprocessing: ∫ sin² x dx = x/2 − (sin 2x)/4 + C",
    "Identity preprocessing: ∫ sin² x cos² x dx = x/8 − (sin 4x)/32 + C",
    "Identity preprocessing: ∫ sin x cos x dx = −cos(2x)/4 + C",
    "Decision guide: simplify with identities → check parity (u = cos x, u = sin x, u = tan x) → symmetry trick → Weierstrass substitution → partial fractions",
    "Common error: forgetting the minus sign in du = −sin x dx when substituting u = cos x",
    "Common error: using u = sin x for an integrand odd in sin x (should be u = cos x)",
    "Common error: forgetting the factor 2 in dx = 2 dt/(1 + t²) for the Weierstrass substitution",
    "Common error: applying the arctan standard form ∫ dx/(a + b cos x) when |b| > a",
    "Common error: forgetting the domain restriction of tan(x/2) at x = π + 2kπ",
    "Common error: forgetting absolute values in logarithms ln|sin x + cos x|, not ln(sin x + cos x)",
    "Common error: applying the symmetry trick when the numerator is not a linear combination of the denominator and its derivative",
    "Common error: not simplifying with trigonometric identities before substituting",
    "Common error: applying Weierstrass when a parity substitution would work the algebra is much longer",
    "Common error: confusing ∫ R(sin x, cos x) dx with ∫ R(sin x) dx the first uses the parity or Weierstrass substitution, the second uses reduction formulas",
  ],
};

export default topic;