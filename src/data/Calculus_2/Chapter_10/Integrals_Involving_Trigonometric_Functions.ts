// filename: IntegralsInvolvingTrigonometricFunctions.ts

const topic = {
  id: "integrals-involving-trigonometric-functions",
  title: "Integrals Involving Trigonometric Functions",
  summary:
    "A comprehensive guide to integrating the six trigonometric functions sine, cosine, tangent, cotangent, secant, and cosecant together with powers of these functions. The basic antiderivative formulas are: ∫ sin x dx = −cos x + C; ∫ cos x dx = sin x + C; ∫ sec²x dx = tan x + C; ∫ csc²x dx = −cot x + C; ∫ sec x tan x dx = sec x + C; ∫ csc x cot x dx = −csc x + C; ∫ tan x dx = −ln|cos x| + C = ln|sec x| + C; ∫ cot x dx = ln|sin x| + C; ∫ sec x dx = ln|sec x + tan x| + C; ∫ csc x dx = ln|csc x − cot x| + C. These ten formulas are the foundation of trigonometric integration. For higher powers, the strategy depends on the parity of the exponents: for ∫ sinᵐx cosⁿx dx, if m is odd save one sin x and substitute u = cos x; if n is odd save one cos x and substitute u = sin x; if both are even use power-reduction identities. For ∫ tanᵐx secⁿx dx, if n is even save sec²x and substitute u = tan x; if m is odd save sec x tan x and substitute u = sec x. Analogous strategies apply for cotᵐx cscⁿx dx. For composed arguments like sin(3x) or sec²(5x), the reverse Chain Rule (u-substitution) introduces a factor of 1/(inner derivative). The treatment develops each basic formula with derivations, the complete table, the parity-based strategies for powers, the decision guide, a full catalogue of worked examples (basic integrals, composite arguments, powers of sine/cosine, powers of tangent/secant, definite integrals), the trigonometric identities needed, the connection to the derivative formulas, and the fifteen common mistakes that produce wrong answers.",
  details: `
Integrals involving trigonometric functions are among the most common integrals in calculus, and they appear throughout physics, engineering, and applied mathematics in the analysis of waves, oscillations, periodic motion, electrical circuits, and geometry. The subject rests on ten basic formulas (obtained by reversing the derivative rules) plus systematic strategies for powers and composite arguments.

The one-sentence idea:

  Trigonometric integration reverses the trigonometric derivative
  rules: each basic antiderivative is the inverse of a derivative
  formula, higher powers are handled by parity-based substitutions,
  and composite arguments are handled by the reverse Chain Rule.

The one-formula summary:

  THE TEN BASIC ANTIDERIVATIVES:

    ∫ sin x dx          = −cos x + C.
    ∫ cos x dx          = sin x + C.
    ∫ sec²x dx          = tan x + C.
    ∫ csc²x dx          = −cot x + C.
    ∫ sec x tan x dx    = sec x + C.
    ∫ csc x cot x dx    = −csc x + C.
    ∫ tan x dx          = −ln|cos x| + C = ln|sec x| + C.
    ∫ cot x dx          = ln|sin x| + C.
    ∫ sec x dx          = ln|sec x + tan x| + C.
    ∫ csc x dx          = ln|csc x − cot x| + C.

  THE REVERSE CHAIN RULE (COMPOSED ARGUMENTS):

    ∫ f(g(x)) · g'(x) dx = F(g(x)) + C,

    where F is an antiderivative of f. Examples:
      ∫ cos(3x) dx = (1/3) sin(3x) + C.
      ∫ sec²(5x) dx = (1/5) tan(5x) + C.

  THE POWERS OF SINE AND COSINE:

    ∫ sinᵐx cosⁿx dx:
      m odd  →  save one sin x, convert sin²x = 1 − cos²x, u = cos x.
      n odd  →  save one cos x, convert cos²x = 1 − sin²x, u = sin x.
      both even → power-reduction: sin²x = (1 − cos 2x)/2,
                                    cos²x = (1 + cos 2x)/2.

  THE POWERS OF TANGENT AND SECANT:

    ∫ tanᵐx secⁿx dx:
      n even  →  save sec²x, convert sec²x = 1 + tan²x, u = tan x.
      m odd   →  save sec x tan x, convert tan²x = sec²x − 1, u = sec x.

  THE POWERS OF COTANGENT AND COSECANT:

    ∫ cotᵐx cscⁿx dx:
      n even  →  save csc²x, convert csc²x = 1 + cot²x, u = cot x.
      m odd   →  save csc x cot x, convert cot²x = csc²x − 1, u = csc x.

  THE IDENTITIES NEEDED:

    Pythagorean:    sin²x + cos²x = 1;
                    1 + tan²x = sec²x;
                    1 + cot²x = csc²x.
    Power-reduction: sin²x = (1 − cos 2x)/2;
                     cos²x = (1 + cos 2x)/2.
    Double-angle:   sin 2x = 2 sin x cos x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every basic trigonometric integral is the reverse of a trigonometric derivative. Memorizing the derivative formulas therefore gives you the integration formulas.

  THE FUNDAMENTAL RELATIONSHIP:

    If F'(x) = f(x), then ∫ f(x) dx = F(x) + C.

    The antiderivative "undoes" the derivative, up to an additive
    constant C.

  THE TRIGONOMETRIC VERSION:

    Each trigonometric derivative formula d/dx[F(x)] = f(x) reverses
    to the integration formula ∫ f(x) dx = F(x) + C.

    For example:
      d/dx(sin x) = cos x  ⇔  ∫ cos x dx = sin x + C.
      d/dx(cos x) = −sin x ⇔  ∫ sin x dx = −cos x + C.
      d/dx(tan x) = sec²x  ⇔  ∫ sec²x dx = tan x + C.
      (and so on).

  WHY THE REVERSAL IS NOT OBVIOUS FOR SOME:

    For the "simple" derivatives (sin, cos, tan), the reversal is
    straightforward: the derivative of one function is another
    function, so its integral is the original function.

    For the "logarithmic" integrals (tan, cot, sec, csc), the reversal
    requires algebraic manipulation (writing tan x = sin x / cos x,
    multiplying sec x by (sec x + tan x)/(sec x + tan x), etc.) before
    the logarithmic antiderivative appears.

  THE TWO FAMILIES:

    DIRECT ANTIDERIVATIVES (polynomial-like forms):
      ∫ sin x dx, ∫ cos x dx, ∫ sec²x dx, ∫ csc²x dx,
      ∫ sec x tan x dx, ∫ csc x cot x dx.
      These give trig functions as antiderivatives.

    LOGARITHMIC ANTIDERIVATIVES:
      ∫ tan x dx, ∫ cot x dx, ∫ sec x dx, ∫ csc x dx.
      These give logarithms as antiderivatives.

  WHY THE DISTINCTION MATTERS:

    Direct antiderivatives are evaluated by recognizing a derivative
    pattern (or by substitution). Logarithmic antiderivatives require
    the more elaborate derivations shown in §7–§10 and are often
    memorized as formulas.

  WHY TRIGONOMETRIC INTEGRATION IS IMPORTANT:

    • Physics: waves, SHM, alternating current, optics, quantum
      mechanics.

    • Engineering: signal processing, control systems, vibrations.

    • Geometry: area under a curve, volume of revolution, arc length
      of curves with trigonometric parametrization.

    • Pure mathematics: Fourier analysis, differential equations,
      complex analysis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE BASIC INTEGRAL OF SINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of sine follows directly from the derivative of cosine.

  THE FORMULA:

    ∫ sin x dx = −cos x + C.

  THE DERIVATION:

    Since d/dx(cos x) = −sin x:

      d/dx(−cos x) = −(−sin x) = sin x.

    So −cos x is an antiderivative of sin x:

      ∫ sin x dx = −cos x + C.

  THE NEGATIVE SIGN:

    The antiderivative of sin x has a NEGATIVE sign because the
    derivative of cos x is NEGATIVE sin x. To "undo" the derivative
    and get sin x, you need −cos x.

  THE EXAMPLE:

    ∫ 5 sin x dx = 5 ∫ sin x dx = 5(−cos x) + C = −5 cos x + C.

  THE CHECK:

    d/dx(−cos x + C) = sin x. ✓

  THE MEMORY PHRASE:

    "Sine integrates to negative cosine" the minus sign comes from
    the derivative of cos being −sin.

  THE COMMON ERROR:

    Forgetting the negative sign: writing "cos x + C" instead of
    "−cos x + C." Differentiating cos x + C gives −sin x, which is
    the negative of the integrand. To verify, always differentiate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE BASIC INTEGRAL OF COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of cosine follows from the derivative of sine.

  THE FORMULA:

    ∫ cos x dx = sin x + C.

  THE DERIVATION:

    Since d/dx(sin x) = cos x:

      d/dx(sin x) = cos x.

    So sin x is an antiderivative of cos x:

      ∫ cos x dx = sin x + C.

  THE POSITIVE SIGN:

    The antiderivative of cos x has a POSITIVE sign because the
    derivative of sin x is positive cos x.

  THE EXAMPLE:

    ∫ 4 cos x dx = 4 ∫ cos x dx = 4 sin x + C.

  THE CHECK:

    d/dx(sin x + C) = cos x. ✓

  THE MEMORY PHRASE:

    "Cosine integrates to sine" no sign change.

  THE COMMON ERROR:

    Confusing with the sine integral and inserting an unnecessary
    minus sign. If you differentiate sin x + C, you get cos x, not
    −cos x. No minus sign is needed.

  THE SYMMETRY WITH THE SINE CASE:

    ∫ sin x dx = −cos x + C  (negative, from cos' = −sin).
    ∫ cos x dx = +sin x + C  (positive, from sin' = +cos).

    The two formulas are mirror images with opposite signs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE BASIC INTEGRAL OF SECANT SQUARED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of sec²x is the reverse of the derivative of tangent.

  THE FORMULA:

    ∫ sec²x dx = tan x + C.

  THE DERIVATION:

    Since d/dx(tan x) = sec²x:

      d/dx(tan x) = sec²x.

    So tan x is an antiderivative of sec²x:

      ∫ sec²x dx = tan x + C.

  THE EXAMPLE:

    ∫ 7 sec²x dx = 7 tan x + C.

  THE CHECK:

    d/dx(tan x + C) = sec²x. ✓

  THE IMPORTANCE:

    This formula is one of the most frequently used in trigonometric
    substitution (where √(a² + x²) becomes sec²θ after substitution)
    and in Fourier analysis.

  THE GENERAL PATTERN:

    Any expression of the form ∫ f(x) sec²x dx where f(x) is a
    polynomial in tan x can be integrated by substituting u = tan x
    (du = sec²x dx). The polynomial in u integrates term by term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE BASIC INTEGRAL OF COSECANT SQUARED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of csc²x is the reverse of the derivative of cotangent.

  THE FORMULA:

    ∫ csc²x dx = −cot x + C.

  THE DERIVATION:

    Since d/dx(cot x) = −csc²x:

      d/dx(−cot x) = csc²x.

    So −cot x is an antiderivative of csc²x:

      ∫ csc²x dx = −cot x + C.

  THE NEGATIVE SIGN:

    The antiderivative of csc²x has a NEGATIVE sign because the
    derivative of cot x is NEGATIVE csc²x. To "undo" the derivative
    and get csc²x, you need −cot x.

  THE EXAMPLE:

    ∫ 3 csc²x dx = 3(−cot x) + C = −3 cot x + C.

  THE CHECK:

    d/dx(−cot x + C) = csc²x. ✓

  THE MIRROR RELATIONSHIP:

    ∫ sec²x dx = +tan x + C  (positive, from tan' = +sec²).
    ∫ csc²x dx = −cot x + C  (negative, from cot' = −csc²).

  THE GENERAL PATTERN:

    Any expression of the form ∫ f(x) csc²x dx where f(x) is a
    polynomial in cot x can be integrated by substituting u = cot x
    (du = −csc²x dx). The polynomial in u integrates term by term,
    with an extra minus sign from du.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE BASIC INTEGRALS OF SECANT TANGENT AND COSECANT COTANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two product integrals are the reverse of the derivatives of secant and cosecant.

  SECANT TIMES TANGENT:

    Formula:  ∫ sec x tan x dx = sec x + C.

    Derivation:  d/dx(sec x) = sec x tan x  ⇒  the antiderivative
    is sec x itself.

    Example:  ∫ 2 sec x tan x dx = 2 sec x + C.

    Check:  d/dx(sec x + C) = sec x tan x. ✓

  COSECANT TIMES COTANGENT:

    Formula:  ∫ csc x cot x dx = −csc x + C.

    Derivation:  d/dx(csc x) = −csc x cot x  ⇒  the antiderivative
    is −csc x.

    Example:  ∫ 6 csc x cot x dx = 6(−csc x) + C = −6 csc x + C.

    Check:  d/dx(−csc x + C) = csc x cot x. ✓

  THE SIGN PATTERN:

    ∫ sec x tan x dx = +sec x + C  (positive, from sec' = +sec tan).
    ∫ csc x cot x dx = −csc x + C  (negative, from csc' = −csc cot).

  THE MEMORY PHRASE:

    "Secant times tangent integrates to secant; cosecant times
    cotangent integrates to negative cosecant."

  THE GENERAL PATTERN:

    Any expression of the form ∫ f(x) sec x tan x dx where f(x) is a
    polynomial in sec x can be integrated by substituting u = sec x
    (du = sec x tan x dx).

    Similarly, ∫ f(x) csc x cot x dx with f(x) a polynomial in csc x
    can be integrated by substituting u = csc x (du = −csc x cot x dx),
    with an extra minus sign from du.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE INTEGRAL OF TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of tangent is not a trigonometric function it is a logarithm. The derivation requires a substitution.

  THE FORMULA:

    ∫ tan x dx = −ln|cos x| + C = ln|sec x| + C.

  THE DERIVATION:

    Step 1: Rewrite tan x = sin x / cos x.

    Step 2: Substitute u = cos x, du = −sin x dx.

    Step 3: The integral becomes:

      ∫ (sin x / cos x) dx = ∫ (1/u) · (−du) = −∫ (1/u) du.

    Step 4: Integrate:

      −∫ (1/u) du = −ln|u| + C = −ln|cos x| + C.

  THE EQUIVALENT FORM:

    −ln|cos x| = ln|cos x|^(−1) = ln|1/cos x| = ln|sec x|.

    So:

      ∫ tan x dx = ln|sec x| + C.

  THE ABSOLUTE VALUE:

    The absolute value is essential because cos x (and sec x) can be
    negative on part of the domain. The logarithm is only defined for
    positive arguments, so |cos x| ensures the argument is positive
    wherever tan x is defined.

  THE CHECK:

    d/dx(−ln|cos x|) = −(1/cos x)(−sin x) = sin x / cos x = tan x. ✓

  THE EXAMPLE:

    ∫ tan(3x) dx:  u = 3x, du = 3 dx, so dx = du/3.

    ∫ tan(3x) dx = (1/3)∫ tan u du = (1/3)(−ln|cos u|) + C
                 = −(1/3) ln|cos 3x| + C.

  THE COMMON ERROR:

    Forgetting the absolute value inside the logarithm: writing
    −ln(cos x) instead of −ln|cos x|. On intervals where cos x < 0,
    −ln(cos x) is undefined, but −ln|cos x| is well-defined.

  THE SUBSTITUTION PATTERN:

    Any integral of the form ∫ f(tan x) sec²x dx is handled by
    u = tan x. The tangent integral is the special case where the
    "extra factor" is sec²x = 1 + tan²x, giving ∫ (tan x)(1 + tan²x)
    / (1 + tan²x) ... no, that's circular. The direct derivation uses
    u = cos x, not u = tan x. But conceptually, the presence of
    sin x / cos x with the derivative of cos gives the logarithmic
    form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE INTEGRAL OF COTANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of cotangent is the mirror image of the tangent integral.

  THE FORMULA:

    ∫ cot x dx = ln|sin x| + C.

  THE DERIVATION:

    Step 1: Rewrite cot x = cos x / sin x.

    Step 2: Substitute u = sin x, du = cos x dx.

    Step 3: The integral becomes:

      ∫ (cos x / sin x) dx = ∫ (1/u) du.

    Step 4: Integrate:

      ∫ (1/u) du = ln|u| + C = ln|sin x| + C.

  THE POSITIVE SIGN:

    Unlike the tangent integral (which has a minus sign), the
    cotangent integral has a positive sign. This is because du = cos x
    dx has NO minus sign (whereas for tangent, du = −sin x dx had a
    minus sign).

  THE ABSOLUTE VALUE:

    The absolute value is essential because sin x can be negative on
    part of the domain.

  THE CHECK:

    d/dx(ln|sin x|) = (1/sin x)(cos x) = cos x / sin x = cot x. ✓

  THE EXAMPLE:

    ∫ cot(4x) dx:  u = 4x, du = 4 dx, so dx = du/4.

    ∫ cot(4x) dx = (1/4)∫ cot u du = (1/4) ln|sin u| + C
                 = (1/4) ln|sin 4x| + C.

  THE COMPARISON WITH TANGENT:

    ∫ tan x dx = −ln|cos x| + C  (minus sign, from du = −sin x dx).
    ∫ cot x dx = +ln|sin x| + C  (plus sign, from du = cos x dx).

  THE COMMON ERROR:

    Using the wrong sign writing "−ln|sin x| + C" for cotangent
    (copying the tangent formula). Verify by differentiating: the
    derivative of ln|sin x| is cot x, not −cot x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE INTEGRAL OF SECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of secant requires a clever algebraic trick multiplying by (sec x + tan x)/(sec x + tan x) to create a logarithmic antiderivative.

  THE FORMULA:

    ∫ sec x dx = ln|sec x + tan x| + C.

  THE DERIVATION:

    Step 1: Multiply the integrand by 1 in the form (sec x + tan x)
            / (sec x + tan x):

      ∫ sec x dx = ∫ sec x · (sec x + tan x)/(sec x + tan x) dx.

    Step 2: Distribute the numerator:

      = ∫ (sec²x + sec x tan x)/(sec x + tan x) dx.

    Step 3: Notice that the numerator is the derivative of the
            denominator:

      d/dx(sec x + tan x) = sec x tan x + sec²x.

    Step 4: Substitute u = sec x + tan x, du = (sec²x + sec x tan x) dx:

      = ∫ (1/u) du.

    Step 5: Integrate:

      = ln|u| + C = ln|sec x + tan x| + C.

  THE KEY TRICK:

    The multiplication by (sec x + tan x)/(sec x + tan x) is not
    obvious it is a "magic" algebraic manipulation that creates an
    integrand of the form g'(x)/g(x), which integrates to ln|g(x)|.
    This is a classic "technique trick" in integration.

  THE ABSOLUTE VALUE:

    The absolute value ensures the argument is positive. For x in the
    domain of sec x (where cos x ≠ 0), sec x + tan x has the same sign
    as ... well, its sign varies, so the absolute value is needed.

  THE CHECK:

    d/dx(ln|sec x + tan x|) = (sec x tan x + sec²x)/(sec x + tan x)
                            = sec x (tan x + sec x)/(sec x + tan x)
                            = sec x. ✓

  THE EQUIVALENT FORM:

    ln|sec x + tan x| = ln|tan(π/4 + x/2)|.

    This is sometimes seen in textbooks, derived from the identity
    sec x + tan x = tan(π/4 + x/2). Both forms are correct.

  THE EXAMPLE:

    ∫ sec(2x) dx:  u = 2x, du = 2 dx, so dx = du/2.

    ∫ sec(2x) dx = (1/2)∫ sec u du = (1/2) ln|sec u + tan u| + C
                 = (1/2) ln|sec 2x + tan 2x| + C.

  THE IMPORTANCE:

    This integral appears in navigation (Mercator projection), in the
    solution of certain differential equations, and in the analysis
    of curves.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE INTEGRAL OF COSECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of cosecant is the mirror image of the secant integral, derived by a similar trick.

  THE FORMULA:

    ∫ csc x dx = ln|csc x − cot x| + C.

  THE EQUIVALENT FORM:

    ∫ csc x dx = −ln|csc x + cot x| + C.

  THE DERIVATION (USING THE COSECANT FORM):

    Step 1: Multiply the integrand by (csc x − cot x)/(csc x − cot x):

      ∫ csc x dx = ∫ csc x · (csc x − cot x)/(csc x − cot x) dx.

    Step 2: Distribute:

      = ∫ (csc²x − csc x cot x)/(csc x − cot x) dx.

    Step 3: Notice that the numerator is the negative of the
            derivative of the denominator:

      d/dx(csc x − cot x) = −csc x cot x + csc²x = csc²x − csc x cot x.

    So the numerator is EXACTLY the derivative of the denominator.

    Step 4: Substitute u = csc x − cot x, du = (csc²x − csc x cot x) dx:

      = ∫ (1/u) du.

    Step 5: Integrate:

      = ln|u| + C = ln|csc x − cot x| + C.

  THE ALTERNATIVE DERIVATION (USING THE PLUS FORM):

    Multiply by (csc x + cot x)/(csc x + cot x):

      ∫ csc x dx = ∫ (csc²x + csc x cot x)/(csc x + cot x) dx.

    Now note that d/dx(csc x + cot x) = −csc x cot x − csc²x
    = −(csc²x + csc x cot x).

    So the numerator is the negative of the derivative of the
    denominator. Setting u = csc x + cot x:

      = ∫ (1/u) · (−du) = −ln|u| + C = −ln|csc x + cot x| + C.

  THE EQUIVALENCE:

    ln|csc x − cot x| = −ln|csc x + cot x|.

    (They differ by a sign, which is absorbed into the integration
    constant. To see the equivalence, use the identity
    csc²x − cot²x = 1, so (csc x − cot x)(csc x + cot x) = 1, hence
    csc x − cot x = 1/(csc x + cot x), so ln|csc x − cot x| =
    −ln|csc x + cot x|.)

  THE CHECK:

    d/dx(ln|csc x − cot x|) = (1/(csc x − cot x))(csc²x − csc x cot x)
                            = (csc x)(csc x − cot x)/(csc x − cot x)
                            = csc x. ✓

    (The numerator factors as csc x (csc x − cot x), so the ratio
    simplifies to csc x.)

  THE EXAMPLE:

    ∫ csc(3x) dx:  u = 3x, du = 3 dx, so dx = du/3.

    ∫ csc(3x) dx = (1/3)∫ csc u du = (1/3) ln|csc 3x − cot 3x| + C
                 = −(1/3) ln|csc 3x + cot 3x| + C.

  THE MEMORY PHRASE:

    "Secant integrates to ln|sec + tan|; cosecant integrates to
    ln|csc − cot| (or −ln|csc + cot|)."

  THE COMMON ERROR:

    Mixing up the signs and forms. The correct pair is:
    ∫ sec x dx = ln|sec x + tan x| + C (plus inside the log).
    ∫ csc x dx = ln|csc x − cot x| + C (minus inside the log).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE COMPLETE TABLE OF BASIC TRIGONOMETRIC INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Integral                Result
  ────────────────────────┼───────────────────────────────────
  ∫ sin x dx              −cos x + C.
  ∫ cos x dx              sin x + C.
  ∫ sec²x dx              tan x + C.
  ∫ csc²x dx              −cot x + C.
  ∫ sec x tan x dx        sec x + C.
  ∫ csc x cot x dx        −csc x + C.
  ∫ tan x dx              −ln|cos x| + C = ln|sec x| + C.
  ∫ cot x dx              ln|sin x| + C.
  ∫ sec x dx              ln|sec x + tan x| + C.
  ∫ csc x dx              ln|csc x − cot x| + C
                          = −ln|csc x + cot x| + C.

  THE PATTERNS:

    • The first six are "direct" antiderivatives: they return trig
      functions (sin, cos, tan, cot, sec, csc).
    • The last four are "logarithmic" antiderivatives: they return
      logarithms.
    • The sign pattern matches the derivative's sign: positive
      derivative ⇒ positive antiderivative (for the direct six); the
      logarithmic ones have the signs determined by their respective
      derivative identities.

  THE MEMORY STRUCTURE:

    Group them in pairs:
      sin ↔ −cos  (negative sign, from cos' = −sin).
      sec² ↔ tan  (positive sign, from tan' = +sec²).
      csc² ↔ −cot  (negative sign, from cot' = −csc²).
      sec·tan ↔ sec  (positive, from sec' = +sec tan).
      csc·cot ↔ −csc  (negative, from csc' = −csc cot).
      tan ↔ −ln|cos|  (negative, from du = −sin x dx).
      cot ↔ +ln|sin|  (positive, from du = +cos x dx).
      sec ↔ +ln|sec + tan|  (positive, from the trick).
      csc ↔ ln|csc − cot|  (with the sign structure of the trick).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. INTEGRALS INVOLVING POWERS OF SINE AND COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When sine and cosine appear with powers, the parity of the exponents determines the strategy.

  THE PROBLEM TYPE:

    ∫ sinᵐx cosⁿx dx, where m and n are nonnegative integers.

  THE THREE CASES:

    Case 1 m ODD:
      Save one sin x, convert sin²x = 1 − cos²x, substitute u = cos x
      (du = −sin x dx). The integral becomes −∫ (1 − u²)^((m−1)/2) uⁿ du.

    Case 2 n ODD:
      Save one cos x, convert cos²x = 1 − sin²x, substitute u = sin x
      (du = cos x dx). The integral becomes ∫ uᵐ (1 − u²)^((n−1)/2) du.

    Case 3 BOTH EVEN:
      Use power-reduction: sin²x = (1 − cos 2x)/2, cos²x = (1 + cos 2x)/2.
      Apply repeatedly until all powers reduce to linear terms in
      sin or cos.

  THE EXAMPLE FOR CASE 1:

    ∫ sin³x cos²x dx:
      sin³x = sin²x · sin x = (1 − cos²x) · sin x.
      u = cos x, du = −sin x dx.
      −∫ (1 − u²) u² du = −u³/3 + u⁵/5 + C = −cos³x/3 + cos⁵x/5 + C.

  THE EXAMPLE FOR CASE 2:

    ∫ sin²x cos³x dx:
      cos³x = cos²x · cos x = (1 − sin²x) · cos x.
      u = sin x, du = cos x dx.
      ∫ u² (1 − u²) du = u³/3 − u⁵/5 + C = sin³x/3 − sin⁵x/5 + C.

  THE EXAMPLE FOR CASE 3:

    ∫ sin²x cos²x dx:
      sin²x cos²x = [(1 − cos 2x)/2][(1 + cos 2x)/2] = (1 − cos²2x)/4
                  = sin²2x/4 = (1/4)(1 − cos 4x)/2 = (1 − cos 4x)/8.
      ∫ = (1/8)∫ (1 − cos 4x) dx = x/8 − sin 4x/32 + C.

  THE DECISION GUIDE:

    1. Is the sine power odd?  →  Case 1 (u = cos x).
    2. Is the cosine power odd?  →  Case 2 (u = sin x).
    3. Both even?  →  Case 3 (power-reduction).

  THE SIGN PATTERN:

    Case 1 (u = cos x): MINUS sign from du = −sin x dx.
    Case 2 (u = sin x): NO sign from du = cos x dx.

  THE COMMON ERROR:

    Using the wrong substitution for the parity. If the sine power
    is odd, you need u = cos x (so that the saved sin x becomes part
    of du). If you use u = sin x instead, the integral does not
    simplify. The parity determines the substitution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. INTEGRALS INVOLVING POWERS OF TANGENT AND SECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The same parity-based strategy applies to products of tanᵐx and secⁿx, but with different identities.

  THE PROBLEM TYPE:

    ∫ tanᵐx secⁿx dx, where m and n are nonnegative integers.

  THE TWO MAIN CASES:

    Case 1 n EVEN:
      Save sec²x, convert sec²x = 1 + tan²x, substitute u = tan x
      (du = sec²x dx). The integral becomes ∫ uᵐ (1 + u²)^((n−2)/2) du.

    Case 2 m ODD (and n odd or zero):
      Save sec x tan x, convert tan²x = sec²x − 1, substitute u = sec x
      (du = sec x tan x dx). The integral becomes ∫ (u² − 1)^((m−1)/2) u^(n−1) du.

  THE EXAMPLE FOR CASE 1:

    ∫ tan²x sec⁴x dx:
      sec⁴x = sec²x · sec²x.
      Convert one sec²x: sec²x = 1 + tan²x.
      ∫ tan²x (1 + tan²x) sec²x dx.
      u = tan x, du = sec²x dx.
      ∫ u²(1 + u²) du = u³/3 + u⁵/5 + C = tan³x/3 + tan⁵x/5 + C.

  THE EXAMPLE FOR CASE 2:

    ∫ tan³x sec x dx:
      tan³x = tan²x · tan x = (sec²x − 1) · tan x.
      ∫ (sec²x − 1) tan x sec x dx.
      Save sec x tan x, substitute u = sec x (du = sec x tan x dx).
      ∫ (u² − 1) du = u³/3 − u + C = sec³x/3 − sec x + C.

  THE DECISION GUIDE:

    1. Is the secant power even?  →  u = tan x.
    2. Is the tangent power odd?  →  u = sec x.
    3. Both odd, secant power ≥ 2?  →  Can use either, but sometimes
       integration by parts is needed for cases like ∫ sec³x dx.

  THE SPECIAL CASES:

    ∫ sec³x dx (secant power odd, tangent power zero):
      This is a classic integration-by-parts problem.
      Result: (1/2)(sec x tan x + ln|sec x + tan x|) + C.

    ∫ tan x dx (tangent power odd, secant power zero):
      This is one of the basic formulas (−ln|cos x| + C).

    ∫ sec x dx (tangent power zero, secant power odd = 1):
      This is one of the basic formulas (ln|sec x + tan x| + C).

  THE IDENTITIES USED:

    sec²x = 1 + tan²x.
    tan²x = sec²x − 1.

  THE COMMON ERROR:

    Using u = sin x or u = cos x when the parity calls for u = tan x
    or u = sec x. The tan/sec integrals require the tan/sec identities
    (sec² = 1 + tan², etc.), not the sin/cos identities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. INTEGRALS INVOLVING POWERS OF COTANGENT AND COSECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The cot/csc case is the mirror image of the tan/sec case, with sign changes in the derivatives.

  THE PROBLEM TYPE:

    ∫ cotᵐx cscⁿx dx, where m and n are nonnegative integers.

  THE TWO MAIN CASES:

    Case 1 n EVEN:
      Save csc²x, convert csc²x = 1 + cot²x, substitute u = cot x
      (du = −csc²x dx). The integral becomes −∫ uᵐ (1 + u²)^((n−2)/2) du.

    Case 2 m ODD:
      Save csc x cot x, convert cot²x = csc²x − 1, substitute u = csc x
      (du = −csc x cot x dx). The integral becomes −∫ (u² − 1)^((m−1)/2) u^(n−1) du.

  THE SIGN PATTERN:

    Both du factors have minus signs:
      u = cot x:  du = −csc²x dx.
      u = csc x:  du = −csc x cot x dx.

    So both Case 1 and Case 2 introduce a minus sign.

  THE IDENTITIES USED:

    csc²x = 1 + cot²x.
    cot²x = csc²x − 1.

  THE EXAMPLE:

    ∫ cot³x csc x dx:
      cot³x = cot²x · cot x = (csc²x − 1) cot x.
      ∫ (csc²x − 1) cot x csc x dx.
      Save csc x cot x, substitute u = csc x (du = −csc x cot x dx).
      −∫ (u² − 1) du = −(u³/3 − u) + C = −csc³x/3 + csc x + C.

  THE COMPARISON WITH TAN/SEC:

    tan/sec:  u = tan x (du = sec²x dx) no sign; u = sec x (du = sec x tan x dx) no sign.
    cot/csc:  u = cot x (du = −csc²x dx) minus sign; u = csc x (du = −csc x cot x dx) minus sign.

    The minus signs in the cot/csc case come from the negative
    derivatives of cot and csc.

  THE COMMON ERROR:

    Forgetting the minus sign in the du substitution. Both Case 1
    and Case 2 produce a minus sign, which must appear in the final
    answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE REVERSE CHAIN RULE COMPOSED ARGUMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the argument of a trigonometric function is a linear or nonlinear function of x, the reverse Chain Rule (u-substitution) introduces a factor of 1/(inner derivative).

  THE RULE:

    ∫ f(g(x)) · g'(x) dx = F(g(x)) + C,

    where F is an antiderivative of f.

  THE LINEAR ARGUMENT CASE (g(x) = ax + b):

    ∫ f(ax + b) dx = (1/a) F(ax + b) + C.

    The factor 1/a comes from the fact that d/dx(F(ax + b)) = a f(ax + b),
    so to get f(ax + b) alone, we divide by a.

  THE EXAMPLES:

    ∫ cos(3x) dx = (1/3) sin(3x) + C.
    ∫ sin(5x) dx = −(1/5) cos(5x) + C.
    ∫ sec²(4x) dx = (1/4) tan(4x) + C.
    ∫ csc²(2x) dx = −(1/2) cot(2x) + C.
    ∫ tan(3x) dx = −(1/3) ln|cos(3x)| + C.
    ∫ sec(2x) dx = (1/2) ln|sec(2x) + tan(2x)| + C.

  THE NONLINEAR ARGUMENT CASE (g(x) = x², sin x, etc.):

    ∫ f(g(x)) · g'(x) dx is required the derivative of the inner
    function must appear in the integrand (up to a constant factor)
    for the substitution to work.

    Example: ∫ 2x cos(x²) dx.
      g(x) = x², g'(x) = 2x, so u = x², du = 2x dx.
      ∫ cos u du = sin u + C = sin(x²) + C.

    Example: ∫ cos x sin(sin x) dx.
      g(x) = sin x, g'(x) = cos x, so u = sin x, du = cos x dx.
      ∫ sin u du = −cos u + C = −cos(sin x) + C.

  THE COMMON ERROR:

    Forgetting the 1/a factor in the linear case. For ∫ sin(3x) dx,
    the answer is −(1/3) cos(3x) + C, NOT −cos(3x) + C. The factor
    comes from the Chain Rule in reverse.

  THE CHECK:

    d/dx(−(1/3) cos(3x)) = −(1/3)(−3 sin(3x)) = sin(3x). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every trigonometric integration problem follows the same procedure.

  STEP 1 IDENTIFY THE STRUCTURE.

    Is the integrand:
      • A basic trig function (sin, cos, tan, cot, sec, csc)?
      • A product of trig functions (sin x cos x, sec x tan x, etc.)?
      • A power of a trig function (sin²x, tan³x, etc.)?
      • A composition with an inner function (sin(3x), cos(x²), etc.)?
      • A combination of these (sin²x cos x, etc.)?

  STEP 2 CHECK FOR A BASIC FORMULA.

    If the integrand matches a basic formula (or a constant multiple
    of one), use it directly.

  STEP 3 CHECK FOR AN INNER FUNCTION.

    If the argument is a function of x, check if the derivative of
    that function appears in the integrand (up to a constant). If so,
    use u-substitution.

  STEP 4 CHECK THE PARITY FOR POWERS.

    For sinᵐx cosⁿx:
      • m odd → u = cos x.
      • n odd → u = sin x.
      • both even → power-reduction.

    For tanᵐx secⁿx:
      • n even → u = tan x.
      • m odd → u = sec x.

    For cotᵐx cscⁿx:
      • n even → u = cot x.
      • m odd → u = csc x.

  STEP 5 USE TRIGONOMETRIC IDENTITIES TO REWRITE.

    Convert the integrand into a form where substitution or a basic
    formula applies. The key identities:
      sin²x + cos²x = 1.
      1 + tan²x = sec²x.
      1 + cot²x = csc²x.
      sin²x = (1 − cos 2x)/2.
      cos²x = (1 + cos 2x)/2.
      sin 2x = 2 sin x cos x.

  STEP 6 INTEGRATE.

    Apply the appropriate formula or substitution, integrate, and
    substitute back to the original variable.

  STEP 7 CHECK BY DIFFERENTIATING.

    Differentiate the result to verify it equals the original
    integrand. This catches sign errors and missing factors.

  STEP 8 ADD THE CONSTANT.

    For indefinite integrals, always add + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE DECISION GUIDE QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Integral Type                    Best Strategy
  ─────────────────────────────────┼─────────────────────────────────────
  Basic trig function               Use the basic formula from §11.
  Linear argument (ax + b)          Use u = ax + b (factor 1/a).
  Nonlinear argument                Check if inner derivative is present;
                                    use u-substitution if so.
  Odd power of sin                  Save one sin x, u = cos x.
  Odd power of cos                  Save one cos x, u = sin x.
  Both sin/cos powers even          Use power-reduction.
  Even power of secant              Save sec²x, u = tan x.
  Odd power of tangent              Save sec x tan x, u = sec x.
  Even power of cosecant            Save csc²x, u = cot x.
  Odd power of cotangent            Save csc x cot x, u = csc x.
  Product sec x tan x               Basic formula (sec x + C).
  Product csc x cot x               Basic formula (−csc x + C).

  THE DECISION FLOW:

    1. Is it a basic formula? → Use it.
    2. Is there an inner function? → Try u-substitution.
    3. Is there a power? → Check parity.
    4. Is there a product? → Check for derivative pattern.
    5. Rewrite with identities and try again.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. WORKED EXAMPLE 1 BASIC INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Several basic integrals evaluated directly.

  EXAMPLE A: ∫ 5 sin x dx.

    = 5 ∫ sin x dx = 5(−cos x) + C = −5 cos x + C.

  EXAMPLE B: ∫ 4 cos x dx.

    = 4 ∫ cos x dx = 4 sin x + C.

  EXAMPLE C: ∫ 7 sec²x dx.

    = 7 tan x + C.

  EXAMPLE D: ∫ 3 csc²x dx.

    = 3(−cot x) + C = −3 cot x + C.

  EXAMPLE E: ∫ 2 sec x tan x dx.

    = 2 sec x + C.

  EXAMPLE F: ∫ 6 csc x cot x dx.

    = 6(−csc x) + C = −6 csc x + C.

  THE PATTERN:

    Each basic integral is just the basic formula multiplied by the
    constant. The signs follow the derivative signs (see §11).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WORKED EXAMPLE 2 LOGARITHMIC INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The four logarithmic integrals.

  EXAMPLE A: ∫ tan x dx.

    = −ln|cos x| + C = ln|sec x| + C.

  EXAMPLE B: ∫ cot x dx.

    = ln|sin x| + C.

  EXAMPLE C: ∫ sec x dx.

    = ln|sec x + tan x| + C.

  EXAMPLE D: ∫ csc x dx.

    = ln|csc x − cot x| + C = −ln|csc x + cot x| + C.

  THE SIGN PATTERNS:

    tan x:  negative log (from du = −sin x dx).
    cot x:  positive log (from du = +cos x dx).
    sec x:  positive log (from the sec + tan trick).
    csc x:  log with csc − cot inside (or negative log with csc + cot).

  THE ABSOLUTE VALUES:

    All four logarithmic answers require absolute value bars inside
    the log, because the argument can be negative on part of the
    domain.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WORKED EXAMPLE 3 COMPOSITE ARGUMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Integrals with inner functions, using the reverse Chain Rule.

  EXAMPLE A: ∫ cos(3x) dx.

    u = 3x, du = 3 dx, dx = du/3.
    = (1/3) ∫ cos u du = (1/3) sin u + C = (1/3) sin(3x) + C.

  EXAMPLE B: ∫ sin(5x) dx.

    u = 5x, du = 5 dx, dx = du/5.
    = (1/5) ∫ sin u du = −(1/5) cos u + C = −(1/5) cos(5x) + C.

  EXAMPLE C: ∫ sec²(4x) dx.

    u = 4x, du = 4 dx, dx = du/4.
    = (1/4) ∫ sec²u du = (1/4) tan u + C = (1/4) tan(4x) + C.

  EXAMPLE D: ∫ tan(2x) dx.

    u = 2x, du = 2 dx, dx = du/2.
    = (1/2) ∫ tan u du = (1/2)(−ln|cos u|) + C = −(1/2) ln|cos(2x)| + C.

  EXAMPLE E: ∫ sec(3x) dx.

    u = 3x, du = 3 dx, dx = du/3.
    = (1/3) ∫ sec u du = (1/3) ln|sec u + tan u| + C
    = (1/3) ln|sec(3x) + tan(3x)| + C.

  EXAMPLE F: ∫ csc(4x) dx.

    u = 4x, du = 4 dx, dx = du/4.
    = (1/4) ∫ csc u du = (1/4) ln|csc(4x) − cot(4x)| + C.

  THE 1/a FACTOR:

    In each case, the factor 1/a (where a is the coefficient of x in
    the argument) appears from the reverse Chain Rule. Forgetting
    this factor is the most common error in this section.

  THE NONLINEAR EXAMPLE: ∫ 2x cos(x²) dx.

    u = x², du = 2x dx.
    = ∫ cos u du = sin u + C = sin(x²) + C.

    Here the inner derivative 2x is already present (so no 1/a factor
    is needed; the integral is directly in the form f(g(x))g'(x)).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. WORKED EXAMPLE 4 POWERS OF SINE AND COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Three examples covering the parity cases.

  CASE 1 (odd sine): ∫ sin³x cos²x dx.

    sin³x = sin²x sin x = (1 − cos²x) sin x.
    u = cos x, du = −sin x dx.
    −∫ (1 − u²) u² du = −∫ (u² − u⁴) du
                     = −(u³/3 − u⁵/5) + C
                     = −cos³x/3 + cos⁵x/5 + C.

  CASE 2 (odd cosine): ∫ sin²x cos³x dx.

    cos³x = cos²x cos x = (1 − sin²x) cos x.
    u = sin x, du = cos x dx.
    ∫ u² (1 − u²) du = ∫ (u² − u⁴) du
                    = u³/3 − u⁵/5 + C
                    = sin³x/3 − sin⁵x/5 + C.

  CASE 3 (both even): ∫ sin²x cos²x dx.

    sin²x cos²x = [(1 − cos 2x)/2][(1 + cos 2x)/2]
                = (1 − cos²2x)/4
                = sin²2x/4
                = (1/4)(1 − cos 4x)/2
                = (1 − cos 4x)/8.
    ∫ = (1/8)∫ (1 − cos 4x) dx = (1/8)(x − sin 4x/4) + C
      = x/8 − sin 4x/32 + C.

  THE COMPARISON:

    Case 1 and 2: both give polynomial-like results in the substituted
    variable (with signs determined by du).
    Case 3: gives a result that is linear in x plus a sine term.

  THE CHECK:

    Differentiate each answer to verify the original integrand.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. WORKED EXAMPLE 5 POWERS OF TANGENT AND SECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two examples showing the parity strategy for tan/sec.

  CASE 1 (even secant): ∫ tan²x sec⁴x dx.

    sec⁴x = sec²x sec²x.
    Convert one: sec²x = 1 + tan²x.
    = ∫ tan²x (1 + tan²x) sec²x dx.
    u = tan x, du = sec²x dx.
    = ∫ u²(1 + u²) du = u³/3 + u⁵/5 + C
      = tan³x/3 + tan⁵x/5 + C.

  CASE 2 (odd tangent): ∫ tan³x sec x dx.

    tan³x = tan²x tan x = (sec²x − 1) tan x.
    = ∫ (sec²x − 1) tan x sec x dx.
    Save sec x tan x, u = sec x, du = sec x tan x dx.
    = ∫ (u² − 1) du = u³/3 − u + C
      = sec³x/3 − sec x + C.

  THE IDENTITIES USED:

    sec²x = 1 + tan²x.
    tan²x = sec²x − 1.

  THE SIGN PATTERN:

    Both Case 1 and Case 2 for tan/sec give NO sign from du
    (du = sec²x dx and du = sec x tan x dx are both positive).

  THE CHECK:

    Differentiate the answers to confirm.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. WORKED EXAMPLE 6 POWERS OF COTANGENT AND COSECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An example of the cot/csc case.

  THE EXAMPLE: ∫ cot³x csc x dx.

    cot³x = cot²x cot x = (csc²x − 1) cot x.
    = ∫ (csc²x − 1) cot x csc x dx.
    Save csc x cot x, u = csc x, du = −csc x cot x dx.
    = −∫ (u² − 1) du = −(u³/3 − u) + C
      = −csc³x/3 + csc x + C.

  THE SIGN:

    The minus sign comes from du = −csc x cot x dx. It is essential.

  THE IDENTITY USED:

    cot²x = csc²x − 1.

  THE CHECK:

    Differentiate: d/dx(−csc³x/3 + csc x)
    = −(3 csc²x)(−csc x cot x)/3 + (−csc x cot x)
    = csc³x cot x − csc x cot x
    = csc x cot x (csc²x − 1)
    = csc x cot x · cot²x
    = cot³x csc x. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. WORKED EXAMPLE 7 DEFINITE INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definite integrals use the Fundamental Theorem of Calculus.

  THE EXAMPLE: ∫₀^π sin x dx.

    Antiderivative: ∫ sin x dx = −cos x.
    Evaluate at endpoints: [−cos x]₀^π = (−cos π) − (−cos 0) = 1 − (−1) = 2.

    So ∫₀^π sin x dx = 2.

  THE INTERPRETATION:

    The signed area under one arch of the sine curve (from 0 to π) is
    exactly 2. This is a classic definite-integral result.

  THE EXAMPLE: ∫₀^(π/2) cos x dx.

    Antiderivative: sin x.
    [sin x]₀^(π/2) = sin(π/2) − sin 0 = 1 − 0 = 1.

    So ∫₀^(π/2) cos x dx = 1.

  THE EXAMPLE: ∫₀^(2π) cos x dx.

    [sin x]₀^(2π) = sin(2π) − sin 0 = 0 − 0 = 0.

    Over a full period, the integral of cosine is 0.

  THE EXAMPLE: ∫₀^(2π) sin x dx.

    [−cos x]₀^(2π) = (−cos 2π) − (−cos 0) = (−1) − (−1) = 0.

    Over a full period, the integral of sine is 0.

  THE SIGNED-AREA INTERPRETATION:

    The definite integral of a periodic function over a full period is
    typically 0 (the positive and negative lobes cancel). Over a
    half-period, the integral measures the "net area" of one lobe.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Forgetting the negative sign in ∫ sin x dx = −cos x + C.
    The most common error. Differentiating cos x gives −sin x, so the
    antiderivative of sin x is −cos x, not cos x. Always verify by
    differentiating.

  MISTAKE 2: Forgetting the negative sign in ∫ csc²x dx = −cot x + C.
    Similar to Mistake 1: the derivative of cot x is −csc²x, so the
    antiderivative of csc²x is −cot x.

  MISTAKE 3: Forgetting the negative sign in ∫ csc x cot x dx = −csc x + C.
    The derivative of csc x is −csc x cot x, so the antiderivative of
    csc x cot x is −csc x.

  MISTAKE 4: Forgetting the sign in ∫ tan x dx = −ln|cos x| + C.
    The minus sign comes from du = −sin x dx. Writing ln|cos x| + C
    is wrong (its derivative is −tan x, not tan x).

  MISTAKE 5: Mixing up the signs of ∫ tan x dx and ∫ cot x dx.
    ∫ tan x dx = −ln|cos x| + C (negative log of cos).
    ∫ cot x dx = +ln|sin x| + C (positive log of sin).
    These have opposite sign patterns.

  MISTAKE 6: Mixing up the signs of ∫ sec x dx and ∫ csc x dx.
    ∫ sec x dx = ln|sec x + tan x| + C (plus inside the log).
    ∫ csc x dx = ln|csc x − cot x| + C (minus inside the log).

  MISTAKE 7: Forgetting the absolute value inside the logarithm.
    All four logarithmic antiderivatives require |...| inside the
    log, because the argument can be negative on part of the domain.

  MISTAKE 8: Forgetting the 1/a factor for linear arguments.
    For ∫ sin(3x) dx, the answer is −(1/3) cos(3x) + C, NOT
    −cos(3x) + C. The 1/3 comes from the reverse Chain Rule.

  MISTAKE 9: Using the wrong substitution for the parity.
    For ∫ sin³x cos²x dx (odd sine), you need u = cos x (so the
    saved sin x becomes du). Using u = sin x fails because there is
    no cos x factor for du.

  MISTAKE 10: Using power-reduction when one power is odd.
    Power-reduction is only for the both-even case. For odd powers,
    use substitution. Using power-reduction for odd powers gives a
    harder integral.

  MISTAKE 11: Using substitution when both powers are even.
    For ∫ sin²x cos²x dx (both even), neither substitution has the
    needed du factor. Power-reduction is the correct method.

  MISTAKE 12: Forgetting the sign from du = −sin x dx in the
    odd-sine case.

    For ∫ sin³x cos²x dx with u = cos x, the answer has a negative
    sign from du = −sin x dx. The final answer is
    −cos³x/3 + cos⁵x/5 + C, NOT cos³x/3 + cos⁵x/5 + C.

  MISTAKE 13: Forgetting the sign from du in the cot/csc cases.
    Both cot and csc substitutions introduce minus signs from their
    derivatives. The final answers must reflect these signs.

  MISTAKE 14: Forgetting to add + C for indefinite integrals.
    Every indefinite integral requires the constant of integration.
    Omitting it is a common and point-losing error.

  MISTAKE 15: Confusing ∫ sec²x dx with ∫ sec x dx.
    ∫ sec²x dx = tan x + C (polynomial-like antiderivative).
    ∫ sec x dx = ln|sec x + tan x| + C (logarithmic antiderivative).
    They are completely different integrals with completely different
    answers. Do not confuse sec² with sec.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE TEN BASIC INTEGRALS
    ∫ sin x dx          = −cos x + C.
    ∫ cos x dx          = sin x + C.
    ∫ sec²x dx          = tan x + C.
    ∫ csc²x dx          = −cot x + C.
    ∫ sec x tan x dx    = sec x + C.
    ∫ csc x cot x dx    = −csc x + C.
    ∫ tan x dx          = −ln|cos x| + C = ln|sec x| + C.
    ∫ cot x dx          = ln|sin x| + C.
    ∫ sec x dx          = ln|sec x + tan x| + C.
    ∫ csc x dx          = ln|csc x − cot x| + C
                          = −ln|csc x + cot x| + C.

  THE KEY IDENTITIES
    Pythagorean:      sin²x + cos²x = 1.
                      1 + tan²x = sec²x.
                      1 + cot²x = csc²x.
    Power-reduction:  sin²x = (1 − cos 2x)/2.
                      cos²x = (1 + cos 2x)/2.
    Double-angle:     sin 2x = 2 sin x cos x.

  THE REVERSE CHAIN RULE
    ∫ f(ax + b) dx = (1/a) F(ax + b) + C.
    ∫ f(g(x)) · g'(x) dx = F(g(x)) + C.

  THE PARITY STRATEGIES

    For ∫ sinᵐx cosⁿx dx:
      m odd  →  save one sin x, convert sin²x = 1 − cos²x, u = cos x.
      n odd  →  save one cos x, convert cos²x = 1 − sin²x, u = sin x.
      both even →  power-reduction.

    For ∫ tanᵐx secⁿx dx:
      n even  →  save sec²x, convert sec²x = 1 + tan²x, u = tan x.
      m odd  →  save sec x tan x, convert tan²x = sec²x − 1, u = sec x.

    For ∫ cotᵐx cscⁿx dx:
      n even  →  save csc²x, convert csc²x = 1 + cot²x, u = cot x.
      m odd  →  save csc x cot x, convert cot²x = csc²x − 1, u = csc x.

  THE SIGN PATTERNS
    du = cos x dx:    no sign.
    du = −sin x dx:   minus sign.
    du = sec²x dx:    no sign.
    du = −csc²x dx:   minus sign.
    du = sec x tan x dx:  no sign.
    du = −csc x cot x dx: minus sign.

  THE WORKED EXAMPLES (summary)
    ∫ sin x dx = −cos x + C.
    ∫ 5 sin x dx = −5 cos x + C.
    ∫ cos x dx = sin x + C.
    ∫ sec²x dx = tan x + C.
    ∫ tan x dx = −ln|cos x| + C.
    ∫ sec x dx = ln|sec x + tan x| + C.
    ∫ sin(3x) dx = −(1/3) cos(3x) + C.
    ∫ cos(3x) dx = (1/3) sin(3x) + C.
    ∫ sin³x cos²x dx = −cos³x/3 + cos⁵x/5 + C.
    ∫ sin²x cos³x dx = sin³x/3 − sin⁵x/5 + C.
    ∫ sin²x cos²x dx = x/8 − sin 4x/32 + C.
    ∫ tan²x sec⁴x dx = tan³x/3 + tan⁵x/5 + C.
    ∫ tan³x sec x dx = sec³x/3 − sec x + C.
    ∫ cot³x csc x dx = −csc³x/3 + csc x + C.
    ∫₀^π sin x dx = 2.

  THE COMMON ERRORS
    Forgetting the minus sign in ∫ sin x dx = −cos x + C.
    Forgetting the minus sign in ∫ csc²x dx = −cot x + C.
    Forgetting the minus sign in ∫ csc x cot x dx = −csc x + C.
    Forgetting the minus sign in ∫ tan x dx = −ln|cos x| + C.
    Mixing up the signs of ∫ tan x dx and ∫ cot x dx.
    Mixing up the signs of ∫ sec x dx and ∫ csc x dx.
    Forgetting the absolute value inside the logarithm.
    Forgetting the 1/a factor for linear arguments.
    Using the wrong substitution for the parity.
    Using power-reduction when one power is odd.
    Using substitution when both powers are even.
    Forgetting the sign from du = −sin x dx in the odd-sine case.
    Forgetting the sign from du in the cot/csc cases.
    Forgetting to add + C.
    Confusing ∫ sec²x dx with ∫ sec x dx.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Integrals involving trigonometric functions rest on ten basic
  formulas (the reverse of the six trigonometric derivative rules,
  plus four logarithmic antiderivatives), extended by the reverse
  Chain Rule for composite arguments and by parity-based strategies
  for powers. The entire subject is a systematic application of
  these tools.

The five operational truths:

  1. The ten basic formulas are the foundation.
       ∫ sin x dx, ∫ cos x dx, ∫ sec²x dx, ∫ csc²x dx, ∫ sec x tan x dx,
       ∫ csc x cot x dx, ∫ tan x dx, ∫ cot x dx, ∫ sec x dx, and
       ∫ csc x dx are the ten formulas that every calculus student
       must memorize. They are the reverse of the derivative rules
       and the starting point for every trigonometric integral.

  2. The reverse Chain Rule handles composed arguments.
       For ∫ f(ax + b) dx, the answer is (1/a) F(ax + b) + C. For
       ∫ f(g(x)) · g'(x) dx, the answer is F(g(x)) + C. The factor
       1/a (or the presence of g'(x)) is the key forgetting it is
       the most common error.

  3. The parity determines the substitution for powers.
       For sinᵐx cosⁿx: odd sine → u = cos x; odd cosine → u = sin x;
       both even → power-reduction. For tanᵐx secⁿx: even secant →
       u = tan x; odd tangent → u = sec x. For cotᵐx cscⁿx: even
       cosecant → u = cot x; odd cotangent → u = csc x. The parity
       is the first thing to check.

  4. The sign comes from the du substitution.
       Whenever du involves a negative factor (e.g., du = −sin x dx,
       du = −csc²x dx, du = −csc x cot x dx), the integral picks up a
       minus sign. Forgetting these signs is a common source of
       errors. Always verify by differentiating.

  5. Every integral can be checked by differentiating.
       Because indefinite integrals are antiderivatives, differentiating
       the answer must recover the original integrand. This is the
       definitive check for any trigonometric integration it catches
       sign errors, missing factors, and algebraic slips.

The connection to the rest of calculus:

  The chain of implications is:

    Trig derivative rules  →  Trig integration formulas (reverse).
    Pythagorean identities  →  Reduction strategies.
    Reverse Chain Rule  →  Composite arguments.
    Parity analysis  →  Choice of substitution for powers.
    Definite integrals  →  Signed areas and physical quantities.
    Verification  →  Differentiate to check.

  The topic connects to:

    • Trigonometric derivatives: every basic integral is the reverse
      of a derivative formula. Memorizing both sets together is the
      most efficient way to master trigonometric calculus.

    • Trigonometric identities: the Pythagorean, power-reduction, and
      double-angle identities are the tools that make the reduction
      possible.

    • U-substitution: the substitution step in the power cases is a
      direct application of the standard u-substitution technique.

    • Integration by parts: for integrals like ∫ sec³x dx (odd secant
      power, no tangent), integration by parts is required, which
      uses the same trigonometric identities.

    • Trigonometric substitution: integrals of the form ∫ √(a² − x²) dx
      reduce, after substitution, to trigonometric integrals of the
      types discussed here.

    • Fourier analysis: Fourier coefficients involve integrals of
      trigonometric products, often with powers.

    • Physics and engineering: waves, oscillations, SHM, AC circuits,
      optics, and signal processing all use these integrals.

  The single most important formula:
    The ten basic formulas (see §11), together with the parity-based
    substitutions for powers and the reverse Chain Rule for composed
    arguments.

  The single most important discipline:
    Identify the integral type, apply the appropriate formula or
    substitution, remember the signs from du, and verify by
    differentiating. Every trigonometric integration problem reduces
    to this sequence, and every common error is a failure to follow
    one of these steps.
  `,
  examples: [
    "∫ sin x dx = −cos x + C",
    "∫ cos x dx = sin x + C",
    "∫ sec²x dx = tan x + C",
    "∫ csc²x dx = −cot x + C",
    "∫ sec x tan x dx = sec x + C",
    "∫ csc x cot x dx = −csc x + C",
    "∫ tan x dx = −ln|cos x| + C = ln|sec x| + C",
    "∫ cot x dx = ln|sin x| + C",
    "∫ sec x dx = ln|sec x + tan x| + C",
    "∫ csc x dx = ln|csc x − cot x| + C = −ln|csc x + cot x| + C",
    "∫ 5 sin x dx = −5 cos x + C",
    "∫ 4 cos x dx = 4 sin x + C",
    "∫ 7 sec²x dx = 7 tan x + C",
    "∫ 3 csc²x dx = −3 cot x + C",
    "∫ 2 sec x tan x dx = 2 sec x + C",
    "∫ 6 csc x cot x dx = −6 csc x + C",
    "∫ cos(3x) dx = (1/3) sin(3x) + C reverse Chain Rule",
    "∫ sin(5x) dx = −(1/5) cos(5x) + C",
    "∫ sec²(4x) dx = (1/4) tan(4x) + C",
    "∫ tan(2x) dx = −(1/2) ln|cos(2x)| + C",
    "∫ sec(3x) dx = (1/3) ln|sec(3x) + tan(3x)| + C",
    "∫ csc(4x) dx = (1/4) ln|csc(4x) − cot(4x)| + C",
    "∫ 2x cos(x²) dx = sin(x²) + C nonlinear inner function",
    "∫ sin³x cos²x dx = −cos³x/3 + cos⁵x/5 + C odd sine, u = cos x",
    "∫ sin²x cos³x dx = sin³x/3 − sin⁵x/5 + C odd cosine, u = sin x",
    "∫ sin²x cos²x dx = x/8 − sin 4x/32 + C both even, power-reduction",
    "∫ tan²x sec⁴x dx = tan³x/3 + tan⁵x/5 + C even secant, u = tan x",
    "∫ tan³x sec x dx = sec³x/3 − sec x + C odd tangent, u = sec x",
    "∫ cot³x csc x dx = −csc³x/3 + csc x + C odd cotangent, u = csc x (minus sign from du)",
    "∫₀^π sin x dx = 2 the area of one arch of the sine curve",
    "∫₀^(2π) sin x dx = 0 and ∫₀^(2π) cos x dx = 0 full-period integrals vanish",
    "The key identities: sin²x + cos²x = 1; 1 + tan²x = sec²x; 1 + cot²x = csc²x; sin²x = (1 − cos 2x)/2; cos²x = (1 + cos 2x)/2; sin 2x = 2 sin x cos x",
    "The parity strategy for sinᵐx cosⁿx: odd sine → u = cos x; odd cosine → u = sin x; both even → power-reduction",
    "The parity strategy for tanᵐx secⁿx: even secant → u = tan x; odd tangent → u = sec x",
    "The parity strategy for cotᵐx cscⁿx: even cosecant → u = cot x; odd cotangent → u = csc x",
    "The sign patterns: du = cos x dx (no sign); du = −sin x dx (minus); du = sec²x dx (no sign); du = −csc²x dx (minus); du = sec x tan x dx (no sign); du = −csc x cot x dx (minus)",
    "The reverse Chain Rule for linear arguments: ∫ f(ax + b) dx = (1/a) F(ax + b) + C forgetting 1/a is the most common error",
    "The verification rule: differentiate the antiderivative to recover the integrand catches sign errors and missing factors",
    "Common error: forgetting the minus sign in ∫ sin x dx = −cos x + C",
    "Common error: forgetting the minus sign in ∫ csc²x dx = −cot x + C",
    "Common error: mixing up the signs of ∫ tan x dx and ∫ cot x dx (tan has minus, cot has plus)",
    "Common error: mixing up the signs of ∫ sec x dx and ∫ csc x dx (sec has plus, csc has minus inside log)",
    "Common error: forgetting the absolute value inside the logarithm",
    "Common error: forgetting the 1/a factor for linear arguments",
    "Common error: using the wrong substitution for the parity (using u = sin x for odd sine, etc.)",
    "Common error: using power-reduction when one power is odd, or substitution when both are even",
    "Common error: forgetting the sign from du = −sin x dx in the odd-sine case",
    "Common error: forgetting to add + C for indefinite integrals",
    "Common error: confusing ∫ sec²x dx = tan x + C with ∫ sec x dx = ln|sec x + tan x| + C",
    "The Big Idea: ten basic antiderivatives (reverse of trig derivatives); reverse Chain Rule for composite arguments; parity-based substitutions for powers; signs from du; verify by differentiating; these tools connect to trigonometric substitution, Fourier analysis, physics, and all oscillatory phenomena",
  ],
};

export default topic;