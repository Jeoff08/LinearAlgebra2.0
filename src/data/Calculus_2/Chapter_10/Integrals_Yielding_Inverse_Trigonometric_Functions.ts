// filename: IntegralsYieldingInverseTrigonometricFunctions.ts

const topic = {
  id: "integrals-yielding-inverse-trigonometric-functions",
  title: "Integrals Yielding Inverse Trigonometric Functions",
  summary:
    "A comprehensive guide to integrals whose antiderivatives are inverse trigonometric functions arcsin, arctan, and arcsec arising from the reverse of the inverse-trigonometric derivative formulas. The three main forms are: ∫ 1/√(a² − x²) dx = arcsin(x/a) + C (for a > 0); ∫ 1/(a² + x²) dx = (1/a)·arctan(x/a) + C (for a > 0); and ∫ 1/(x√(x² − a²)) dx = (1/a)·arcsec(x/a) + C (for x > a > 0, with domain caveats in the general form). The Chain Rule versions generalize these: ∫ u'/√(a² − u²) dx = arcsin(u/a) + C, ∫ u'/(a² + u²) dx = (1/a)·arctan(u/a) + C, and ∫ u'/(|u|√(u² − a²)) dx = (1/a)·arcsec(|u|/a) + C. Pattern recognition is the primary skill: a² − x² under a square root suggests arcsin; a² + x² in a denominator suggests arctan; x² − a² under a square root with an x in the denominator suggests arcsec. When the denominator is a quadratic that does not immediately match one of these forms, completing the square transforms it into the standard pattern. When the integrand contains a composite argument (like x², 2x, x + 3), u-substitution brings it into standard form. This treatment develops the reverse-differentiation foundation, each of the three main formulas with full derivations, the Chain Rule versions, the completing-the-square technique, pattern recognition, a full catalogue of worked examples (arcsin, arctan, arcsec, composite arguments, completing the square, quadratic coefficients), the verification-by-differentiation discipline, the connection to the inverse trig derivative formulas, the applications in physics/engineering/probability/geometry, and the fifteen common mistakes that produce wrong answers.",
  details: `
Integrals yielding inverse trigonometric functions are integrals whose antiderivatives are arcsin, arctan, or arcsec. They arise from reversing the inverse-trigonometric derivative formulas: since d/dx(arcsin x) = 1/√(1 − x²), the integral ∫ 1/√(1 − x²) dx = arcsin x + C; since d/dx(arctan x) = 1/(1 + x²), the integral ∫ 1/(1 + x²) dx = arctan x + C; and so on. Mastering these integrals is essential because many rational and radical integrals including the integrals arising from trigonometric substitution reduce to them.

The one-sentence idea:

  Integrals yielding inverse trigonometric functions are evaluated by
  recognizing the reverse of the inverse-trig derivative patterns:
  1/√(a² − x²) → arcsin, 1/(a² + x²) → arctan, 1/(x√(x² − a²)) → arcsec,
  with u-substitution and completing the square to bring the integrand
  into standard form.

The one-formula summary:

  THE THREE MAIN FORMS:

    ∫ 1/√(a² − x²) dx       = arcsin(x/a) + C           (a > 0).
    ∫ 1/(a² + x²) dx        = (1/a) · arctan(x/a) + C   (a > 0).
    ∫ 1/(x √(x² − a²)) dx   = (1/a) · arcsec(x/a) + C   (x > a > 0).

  THE CHAIN RULE VERSIONS:

    ∫ u'/√(a² − u²) dx      = arcsin(u/a) + C.
    ∫ u'/(a² + u²) dx       = (1/a) · arctan(u/a) + C.
    ∫ u'/(|u| √(u² − a²)) dx = (1/a) · arcsec(|u|/a) + C.

  THE PATTERN RECOGNITION:

    a² − x² under a square root           →  arcsin.
    a² + x² in a denominator              →  arctan.
    x² − a² under a square root with x    →  arcsec.

  THE REVERSE-DIFFERENTIATION PRINCIPLE:

    Every formula is the reverse of the corresponding derivative:
      d/dx(arcsin x) = 1/√(1 − x²).
      d/dx(arctan x) = 1/(1 + x²).
      d/dx(arcsec x) = 1/(|x| √(x² − 1)).

  THE COMPLETING-THE-SQUARE TRANSFORMATION:

    For a quadratic denominator x² + bx + c that does not directly match:
      x² + bx + c = (x + b/2)² + (c − b²/4).
    Then substitute u = x + b/2, and the integral reduces to the
    arctan pattern (or, if the constant term is negative, the arcsin
    or arcsec pattern).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The topic is fundamentally about recognizing derivative patterns in reverse. Each inverse-trigonometric derivative formula, read backwards, gives an integration formula.

  THE REVERSE-DIFFERENTIATION PRINCIPLE:

    Integration is the reverse of differentiation.

    d/dx(arcsin x) = 1/√(1 − x²)  ⇒  ∫ 1/√(1 − x²) dx = arcsin x + C.
    d/dx(arctan x) = 1/(1 + x²)  ⇒  ∫ 1/(1 + x²) dx = arctan x + C.
    d/dx(arcsec x) = 1/(|x|√(x² − 1))  ⇒  ∫ 1/(|x|√(x² − 1)) dx = arcsec x + C.

  WHY THE INTEGRALS ARE NON-ELEMENTARY IN OTHERWISE:

    These integrals cannot be expressed using algebraic functions,
    exponentials, or logarithms. The inverse trigonometric functions
    are the natural antiderivatives for these specific integrands
    the same way that ln x is the natural antiderivative of 1/x.

  WHY THE PATTERNS MATTER:

    In practice, many complicated-looking integrals reduce (after
    substitution or completing the square) to one of these three
    patterns. Recognizing the pattern is the fastest path to the
    answer. This is the "pattern recognition" skill at the heart of
    the topic.

  THE WIDER CONTEXT:

    These integrals appear throughout calculus in trigonometric
    substitution (where √(a² − x²) becomes an arcsin integral),
    in the solution of differential equations, in probability
    (the Cauchy distribution has a probability density involving
    1/(1 + x²), whose integral is arctan), and in physics (integrals
    representing angles subtended by objects).

  THE DISCIPLINE:

    Identify the pattern. Match the parameters (a² = ...). Apply the
    formula. Verify by differentiating. If the integrand does not
    immediately match, use u-substitution or completing the square
    to bring it into standard form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHAT "YIELDING" MEANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The word "yielding" in the topic title means "producing" or "resulting in."

  THE DEFINITION:

    An integral "yields" an inverse trigonometric function if its
    antiderivative is (or contains) an inverse trig function.

  THE EXAMPLES:

    ∫ 1/(1 + x²) dx yields arctan x + C.
    ∫ 1/√(1 − x²) dx yields arcsin x + C.
    ∫ 1/(x√(x² − 1)) dx yields arcsec x + C.

  THE CONTRAST WITH OTHER INTEGRALS:

    Some integrals yield polynomials: ∫ x² dx = x³/3 + C.
    Some yield exponentials: ∫ e^x dx = e^x + C.
    Some yield logarithms: ∫ 1/x dx = ln|x| + C.
    Some yield trigonometric functions: ∫ cos x dx = sin x + C.
    Some yield inverse trigonometric functions: ∫ 1/(1 + x²) dx = arctan x + C.

  WHY "YIELDING" IS IN THE TITLE:

    The word emphasizes that the RESULT of the integration is an
    inverse trig function (not a trigonometric function, and not an
    algebraic expression). This distinguishes the topic from
    "integrals involving trigonometric functions" (where the
    integrands are trig functions) and "integrals involving powers
    of sine and cosine" (where the integrands are trig powers).

  THE SUBTLE DISTINCTION:

    "Integrals INVOLVING trigonometric functions": the integrand
    contains sin, cos, tan, etc.
    "Integrals YIELDING inverse trigonometric functions": the
    integrand contains algebraic or rational expressions (no trig
    functions!), and the ANTIDERIVATIVE is an inverse trig function.

    So the "involving" and "yielding" are opposites: one describes
    the integrand, the other describes the result.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE THREE MOST IMPORTANT INTEGRAL FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three main forms correspond to the three inverse trig functions arcsin, arctan, and arcsec.

  FORM 1 INVERSE SINE:

    ∫ 1/√(a² − x²) dx = arcsin(x/a) + C,   a > 0.

    The condition a > 0 ensures √(a² − x²) is real and the formula
    is valid.

    The domain is |x| < a (so the radicand a² − x² is positive).

  FORM 2 INVERSE TANGENT:

    ∫ 1/(a² + x²) dx = (1/a) · arctan(x/a) + C,   a > 0.

    The condition a > 0 again ensures the formula's sign convention.

    The domain is all real x (since a² + x² > 0 always).

  FORM 3 INVERSE SECANT:

    ∫ 1/(x √(x² − a²)) dx = (1/a) · arcsec(x/a) + C,   x > a > 0.

    The restricted condition x > a > 0 ensures the radicand x² − a²
    is positive AND the absolute value in the arcsec derivative
    simplifies to x > 0.

    The more general form (with domain caveats) is:

      ∫ 1/(|x| √(x² − a²)) dx = (1/a) · arcsec(|x|/a) + C.

    In introductory problems, the simpler x > a > 0 form is usually
    intended.

  THE COMPARISON:

    Form 1: denominator √(a² − x²), difference inside square root.
    Form 2: denominator a² + x², sum, no square root.
    Form 3: denominator x √(x² − a²), difference inside square root,
            with an x factor outside.

  THE RECOGNITION KEY:

    The SIGN inside the square root distinguishes Form 1 from Form 3:
      a² − x² (minus) → arcsin.
      x² − a² (also minus, but in the "x² minus" form) → arcsec.

    The presence of the "x" outside the square root in Form 3 is the
    distinguishing feature.

  THE DERIVATION SOURCE:

    All three formulas come from reversing the corresponding
    derivatives:
      d/dx(arcsin x) = 1/√(1 − x²).
      d/dx(arctan x) = 1/(1 + x²).
      d/dx(arcsec x) = 1/(|x| √(x² − 1)).

  THE PARAMETER a:

    Each formula has a parameter a > 0, which appears as:
      a² under the square root (or in the sum).
      x/a as the argument of the inverse trig function.
      1/a (or absent in Form 1, but with a in the denominator of x/a).

  THE ROLE OF a:

    a is determined by the constant term in the integrand. For example,
    in ∫ 1/(x² + 4) dx, a² = 4, so a = 2, giving (1/2) arctan(x/2) + C.
    In ∫ 1/√(9 − x²) dx, a² = 9, so a = 3, giving arcsin(x/3) + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE IMPORTANCE OF THE CONSTANT a
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The constant a in each formula is determined by the constant term in the integrand.

  THE IDENTIFICATION PROCEDURE:

    Step 1: Identify the form of the integrand (1/√(a² − x²), 1/(a² + x²),
            or 1/(x √(x² − a²))).
    Step 2: Match the constant term to a². Take the positive square
            root to get a.
    Step 3: Substitute a into the formula.

  THE EXAMPLES:

    ∫ 1/√(9 − x²) dx:   a² = 9  ⇒  a = 3.
                          Result: arcsin(x/3) + C.

    ∫ 1/√(25 − x²) dx:  a² = 25 ⇒  a = 5.
                          Result: arcsin(x/5) + C.

    ∫ 1/(x² + 4) dx:     a² = 4  ⇒  a = 2.
                          Result: (1/2) arctan(x/2) + C.

    ∫ 1/(x² + 16) dx:    a² = 16 ⇒  a = 4.
                          Result: (1/4) arctan(x/4) + C.

    ∫ 1/(x √(x² − 16)) dx (x > 4):  a² = 16 ⇒ a = 4.
                          Result: (1/4) arcsec(x/4) + C.

  THE COMMON ERROR:

    Forgetting the 1/a factor in Form 2. For ∫ 1/(x² + 4) dx, the
    answer is (1/2) arctan(x/2) + C, NOT arctan(x/2) + C. The
    1/a factor comes from the Chain Rule (the derivative of
    arctan(x/a) includes a factor of 1/a, and the antiderivative
    compensates with 1/(1/a) = 1/a as an overall factor... wait,
    let me re-derive this).

    Let me check: if F(x) = (1/a) arctan(x/a), then
    F'(x) = (1/a) · (1/(1 + (x/a)²)) · (1/a) = (1/a²) · 1/(1 + x²/a²)
          = (1/a²) · (a²/(a² + x²)) = 1/(a² + x²). ✓

    So the 1/a factor in the antiderivative is correct it comes from
    the chain rule acting on arctan(x/a) (which contributes 1/a) and
    the compensating factor 1/a outside.

    The overall formula is (1/a) arctan(x/a), where the outside 1/a
    is NOT cancelled by the chain rule's 1/a the two 1/a factors
    combine to 1/a² times the derivative's factor, which equals the
    integrand. Let me verify once more:
    d/dx[(1/a) arctan(x/a)] = (1/a) · d/dx[arctan(x/a)]
                            = (1/a) · [1/(1 + (x/a)²)] · (1/a)
                            = (1/a²) · [a²/(a² + x²)]
                            = 1/(a² + x²). ✓

    So (1/a) arctan(x/a) is the correct antiderivative of
    1/(a² + x²). The 1/a factor is essential.

  THE REMINDER:

    Never forget the 1/a factor in the arctan form. It is NOT 1.
    For a = 1 (the special case ∫ 1/(1 + x²) dx = arctan x + C),
    the 1/a factor equals 1 and can be omitted, which is why the
    "basic" formula has no 1/a. But for general a, the 1/a is
    always there.

  THE PARAMETER-SIGN RULE:

    a is always taken as POSITIVE (a > 0). The formula is stated
    for a > 0 to fix the sign convention. If a were negative, the
    formula would need adjustment (but in practice a is determined
    from a² = constant > 0, so a is automatically positive).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE INVERSE SINE INTEGRAL FORMULA AND DERIVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse sine integral is the reverse of the arcsin derivative formula.

  THE FORMULA:

    ∫ 1/√(a² − x²) dx = arcsin(x/a) + C,   a > 0,   |x| < a.

  THE DERIVATION (VERIFICATION BY DIFFERENTIATION):

    Let F(x) = arcsin(x/a).

    F'(x) = 1/√(1 − (x/a)²) · d/dx(x/a)           (Chain Rule)
          = 1/√(1 − x²/a²) · (1/a).
          = 1/(√((a² − x²)/a²)) · (1/a).
          = 1/(√(a² − x²)/a) · (1/a)                (since a > 0).
          = a/√(a² − x²) · (1/a).
          = 1/√(a² − x²). ✓

    So arcsin(x/a) is indeed an antiderivative of 1/√(a² − x²).

  THE GENERALITY:

    The derivation shows that arcsin(x/a) works for ANY a > 0. The
    constant a enters both in the argument (x/a) and in the
    denominator (through the simplification √(a²) = a).

  THE SPECIAL CASE (a = 1):

    ∫ 1/√(1 − x²) dx = arcsin x + C.

    This is the "basic" form, recovered by setting a = 1 in the
    general formula.

  THE DOMAIN:

    The radicand a² − x² must be positive, so |x| < a. At the
    endpoints x = ±a, the integrand blows up (vertical tangent),
    and the integral is improper. The formula is valid for |x| < a,
    with the antiderivative extending to the endpoints by continuity
    (arctan(x/a) reaches ±π/2 at x = ±a).

  THE CHECK:

    Differentiate arcsin(x/a) to confirm the formula (shown above).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE INVERSE TANGENT INTEGRAL FORMULA AND DERIVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse tangent integral is the reverse of the arctan derivative formula.

  THE FORMULA:

    ∫ 1/(a² + x²) dx = (1/a) · arctan(x/a) + C,   a > 0.

  THE DERIVATION (VERIFICATION BY DIFFERENTIATION):

    Let F(x) = (1/a) · arctan(x/a).

    F'(x) = (1/a) · [1/(1 + (x/a)²)] · d/dx(x/a)    (Chain Rule)
          = (1/a) · [1/(1 + x²/a²)] · (1/a)
          = (1/a²) · [a²/(a² + x²)]                 (multiply num/den by a²)
          = 1/(a² + x²). ✓

    So (1/a) arctan(x/a) is the antiderivative of 1/(a² + x²).

  THE GENERALITY:

    The parameter a enters in three places:
      • In the denominator (a² + x²).
      • In the outside factor (1/a).
      • In the argument of arctan (x/a).

  THE SPECIAL CASE (a = 1):

    ∫ 1/(1 + x²) dx = arctan x + C.

    This is the basic form. The 1/a factor becomes 1, and the
    argument x/a becomes x.

  THE DOMAIN:

    a² + x² > 0 for all real x (when a > 0), so the integrand is
    defined for all real x. The antiderivative is also defined for
    all real x.

  THE IMPORTANCE OF THE 1/a FACTOR:

    The 1/a factor is the most commonly forgotten piece of this
    formula. For ∫ 1/(x² + 4) dx, the answer is (1/2) arctan(x/2) + C,
    NOT arctan(x/2) + C. Differentiating arctan(x/2) gives
    (1/2) · 1/(1 + x²/4) = 2/(4 + x²), which is NOT 1/(4 + x²). The
    correct antiderivative needs the 1/2 factor.

  THE CHECK:

    Differentiate (1/a) arctan(x/a) to confirm the formula (shown above).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE INVERSE SECANT INTEGRAL FORMULA AND DERIVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse secant integral is the reverse of the arcsec derivative formula, with domain caveats.

  THE FORMULA (RESTRICTED FORM):

    ∫ 1/(x √(x² − a²)) dx = (1/a) · arcsec(x/a) + C,   x > a > 0.

  THE FORMULA (GENERAL FORM):

    ∫ 1/(|x| √(x² − a²)) dx = (1/a) · arcsec(|x|/a) + C.

  THE DERIVATION (RESTRICTED FORM):

    Let F(x) = (1/a) · arcsec(x/a).

    Recall: d/dx(arcsec u) = 1/(|u| √(u² − 1)) for |u| > 1.

    For x > a > 0, we have x/a > 1 (positive), so |x/a| = x/a.

    F'(x) = (1/a) · [1/((x/a) √((x/a)² − 1))] · d/dx(x/a)   (Chain Rule)
          = (1/a) · [1/((x/a) √(x²/a² − 1))] · (1/a)
          = (1/a²) · [a/(x √((x² − a²)/a²))]
          = (1/a²) · [a/(x √(x² − a²)/a)]                  (a > 0)
          = (1/a²) · [a²/(x √(x² − a²))]
          = 1/(x √(x² − a²)). ✓

    So (1/a) arcsec(x/a) is the antiderivative of 1/(x √(x² − a²))
    on the domain x > a > 0.

  THE DOMAIN CAVEAT:

    The arcsec function has two branches:
      • On x > 1: arcsec(x) ∈ (0, π/2).
      • On x < −1: arcsec(x) ∈ (π/2, π).

    On the negative branch, the derivative formula uses |x|, which
    affects the sign. The restricted form x > a > 0 avoids the issue.

  THE GENERAL FORM:

    For the full domain, the antiderivative is (1/a) arcsec(|x|/a),
    with the absolute value handling the negative branch.

    In many introductory problems, the restricted x > a > 0 form is
    intended, and the absolute value is not needed.

  THE SPECIAL CASE (a = 1, x > 1):

    ∫ 1/(x √(x² − 1)) dx = arcsec x + C.

    This is the basic form.

  THE CHECK:

    Differentiate (1/a) arcsec(x/a) on x > a > 0 to confirm the formula
    (shown above).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE CHAIN RULE VERSIONS COMPOSITE ARGUMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the integrand contains a composite argument u(x), the Chain Rule produces the generalized formulas.

  THE THREE CHAIN RULE VERSIONS:

    ∫ u'/√(a² − u²) dx     = arcsin(u/a) + C.
    ∫ u'/(a² + u²) dx      = (1/a) · arctan(u/a) + C.
    ∫ u'/(|u| √(u² − a²)) dx = (1/a) · arcsec(|u|/a) + C.

  THE PROCEDURE:

    Step 1: Identify the composite argument u(x).
    Step 2: Compute u'.
    Step 3: Check that u' appears in the integrand (up to a constant
            factor).
    Step 4: If u' is present, substitute and apply the formula.
    Step 5: If u' is missing, the integral may not be directly
            evaluable by this method try algebraic manipulation or
            other techniques.

  THE KEY INSIGHT:

    The Chain Rule version requires the DERIVATIVE of the inner
    function to appear (up to a constant multiple) in the integrand.
    Without the u' factor, the substitution does not work.

  THE EXAMPLE:

    ∫ 2x/(1 + x⁴) dx.

    Identify u = x². Then u' = 2x. The integrand contains 2x dx
    (= du), so the substitution works:

    ∫ 2x/(1 + x⁴) dx = ∫ (1/(1 + (x²)²)) · 2x dx = ∫ du/(1 + u²)
                     = arctan(u) + C = arctan(x²) + C.

    Here a = 1 (since 1 + u² matches 1 + u²), so the formula is
    simply arctan(u) + C.

  THE EXAMPLE WITH a ≠ 1:

    ∫ 6x/(9 + x⁴) dx.

    Identify u = x². Then u' = 2x. The integrand contains 6x = 3 · 2x
    = 3u'.

    ∫ 6x/(9 + x⁴) dx = 3 ∫ (2x)/(9 + (x²)²) dx = 3 ∫ du/(9 + u²)
                     = 3 · [(1/3) arctan(u/3)] + C
                     = arctan(u/3) + C
                     = arctan(x²/3) + C.

    Here a² = 9 ⇒ a = 3, so the formula (1/a) arctan(u/a) applies.

  THE EXAMPLE FOR arcsin:

    ∫ 2x/√(9 − x⁴) dx.

    Identify u = x². Then u' = 2x. The integrand contains 2x dx = du.

    ∫ 2x/√(9 − x⁴) dx = ∫ du/√(9 − u²).

    Here a² = 9 ⇒ a = 3, so:

    = arcsin(u/3) + C = arcsin(x²/3) + C.

  THE IMPORTANCE OF MATCHING u':

    If the integrand has a u' factor, the substitution works. If not,
    the integral may not be in this family at all (or may require
    additional manipulation).

  THE COMMON ERROR:

    Forgetting the constant factor adjustment. For ∫ 6x/(9 + x⁴) dx,
    the 6x is not just u' = 2x it's 3u'. The factor of 3 must be
    accounted for in the final answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. COMPLETING THE SQUARE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the denominator is a quadratic that does not immediately match a standard form, completing the square transforms it.

  THE PROBLEM TYPE:

    Integrals with a quadratic denominator x² + bx + c (or a radical
    involving such a quadratic).

  THE PROCEDURE:

    Step 1: Write the quadratic as x² + bx + c.
    Step 2: Complete the square:
            x² + bx + c = (x + b/2)² + (c − b²/4).
    Step 3: Let d = c − b²/4 (the constant remaining).
    Step 4: Substitute u = x + b/2, du = dx.
    Step 5: The integral becomes ∫ du/(u² + d) or similar.
    Step 6: Match to the arctan form (if d > 0) or the arcsin/arcsec
            form (if d < 0, after an appropriate rewrite).

  THE CLASSIFICATION BY SIGN OF d:

    • d > 0: denominator u² + d = u² + a² (with a = √d) ⇒ arctan form.
      ∫ du/(u² + a²) = (1/a) arctan(u/a) + C.

    • d < 0: denominator u² + d = u² − a² (with a = √|d|) ⇒ arcsec
      form (in the radical case) or partial fractions (in the
      polynomial case).

  THE EXAMPLE WITH d > 0 (THE ARCTAN FORM):

    ∫ 1/(x² + 6x + 13) dx.

    Complete the square:
      x² + 6x + 13 = (x² + 6x + 9) + 4 = (x + 3)² + 4 = (x + 3)² + 2².

    So d = 4 > 0, a = 2.

    Substitute u = x + 3, du = dx:

    ∫ du/(u² + 4) = (1/2) arctan(u/2) + C = (1/2) arctan((x + 3)/2) + C.

  THE EXAMPLE WITH d < 0 (THE ARC TAN / PARTIAL FRACTIONS):

    ∫ 1/(x² − 4x + 3) dx.

    Complete the square:
      x² − 4x + 3 = (x² − 4x + 4) − 1 = (x − 2)² − 1.

    So d = −1 < 0, a = 1.

    ∫ du/(u² − 1), with u = x − 2.

    This is ∫ du/((u − 1)(u + 1)), which requires partial fractions
    (not an inverse trig form). The antiderivative is
    (1/2) ln|(u − 1)/(u + 1)| + C.

    So when d < 0 in a rational (non-radical) integral, the integral
    is typically solved by partial fractions, not by inverse trig.

  THE EXAMPLE WITH d < 0 AND A RADICAL:

    ∫ 1/√(4x − x²) dx.

    Complete the square inside the radical:
      4x − x² = −(x² − 4x) = −((x − 2)² − 4) = 4 − (x − 2)².

    So the radical is √(4 − (x − 2)²) = √(2² − (x − 2)²).

    Substitute u = x − 2, du = dx:

    ∫ du/√(4 − u²) = arcsin(u/2) + C = arcsin((x − 2)/2) + C.

    Here d = 4 > 0 in the radical's completed-square form (a² − u²),
    leading to arcsin.

  THE GENERAL PATTERN:

    Completing the square is the key technique for integrals with
    quadratic denominators or quadratic expressions under a square
    root. It converts a seemingly complex integrand into one of the
    standard inverse trig forms.

  THE COMMON ERROR:

    Forgetting to substitute back to the original variable after
    completing the square. The result should be in terms of x, not
    the shifted variable u.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. PATTERN RECOGNITION THE KEY SKILL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Pattern recognition is the most important skill for this topic. It allows you to identify the correct formula quickly.

  THE PATTERN GUIDE:

    If you see:                                Think:
    ─────────────────────────────────────────  ──────────────────────
    1/√(a² − x²)                               arcsin (Form 1).
    1/(a² + x²)                                arctan (Form 2).
    1/(x √(x² − a²))                           arcsec (Form 3).
    1/(quadratic) with no real roots           arctan (complete square).
    √(a² − x²) in the numerator, √ in denom   arcsin (trig subst).
    u'/√(a² − u²)                              arcsin (Chain Rule).
    u'/(a² + u²)                               arctan (Chain Rule).
    u'/(|u| √(u² − a²))                        arcsec (Chain Rule).

  THE THREE MAIN SIGN PATTERNS:

    • MINUS INSIDE SQUARE ROOT (a² − x²) → arcsin.
    • PLUS IN DENOMINATOR (a² + x²) → arctan.
    • MINUS INSIDE SQUARE ROOT WITH x OUTSIDE (x² − a², x√...) → arcsec.

  THE DISTINGUISHING FEATURES:

    • arcsin: the denominator is a pure square root, with the
      constant as the "positive" term (a² − x²).
    • arctan: the denominator has no square root, and the constant
      and x² are added (a² + x²).
    • arcsec: the denominator has a square root containing x² − a²
      (with the constant subtracted), AND an x outside the square root.

  THE CONNECTION TO TRIGONOMETRIC SUBSTITUTION:

    The patterns align with trigonometric substitution:
      √(a² − x²): substitute x = a sin θ, giving a cos θ · dθ, which
                  leads to arcsin(x/a).
      √(a² + x²): substitute x = a tan θ, giving a sec θ · dθ, which
                  leads to arctan(x/a).
      √(x² − a²): substitute x = a sec θ, giving a tan θ · dθ, which
                  leads to arcsec(x/a).

  THE PRACTICAL SHORTCUT:

    When facing a complicated integral, first check if it matches one
    of these patterns. If yes, apply the formula. If not, try
    substitution or completing the square. Only if those fail, use
    more elaborate techniques.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 1 THE BASIC ARC SINE INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest application of the arcsin formula.

  THE INTEGRAL: ∫ 1/√(25 − x²) dx.

  STEP 1 IDENTIFY THE FORM.

    The integrand has the form 1/√(a² − x²), with a² = 25.

  STEP 2 DETERMINE a.

    a² = 25  ⇒  a = 5 (positive root).

  STEP 3 APPLY THE FORMULA.

    ∫ 1/√(a² − x²) dx = arcsin(x/a) + C.

    Therefore:

    ∫ 1/√(25 − x²) dx = arcsin(x/5) + C.

  STEP 4 CHECK BY DIFFERENTIATING.

    d/dx(arcsin(x/5)) = (1/√(1 − (x/5)²)) · (1/5)
                      = (1/√(1 − x²/25)) · (1/5)
                      = (1/√((25 − x²)/25)) · (1/5)
                      = (5/√(25 − x²)) · (1/5)
                      = 1/√(25 − x²). ✓

  THE DOMAIN:

    |x| < 5 (so the radicand is positive).

  THE INTERPRETATION:

    The integral of the function 1/√(25 − x²) is arcsin(x/5) + C.
    This is the "inverse sine" pattern: the constant 25 determines
    a = 5, and the answer is arcsin of x divided by 5.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 2 THE BASIC ARC TANGENT INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest application of the arctan formula.

  THE INTEGRAL: ∫ 1/(x² + 4) dx.

  STEP 1 IDENTIFY THE FORM.

    The integrand has the form 1/(a² + x²), with a² = 4.

  STEP 2 DETERMINE a.

    a² = 4  ⇒  a = 2.

  STEP 3 APPLY THE FORMULA.

    ∫ 1/(a² + x²) dx = (1/a) · arctan(x/a) + C.

    Therefore:

    ∫ 1/(x² + 4) dx = (1/2) · arctan(x/2) + C.

  STEP 4 CHECK BY DIFFERENTIATING.

    d/dx[(1/2) arctan(x/2)] = (1/2) · (1/(1 + (x/2)²)) · (1/2)
                            = (1/4) · (1/(1 + x²/4))
                            = (1/4) · (4/(4 + x²))
                            = 1/(4 + x²) = 1/(x² + 4). ✓

  THE DOMAIN:

    All real x (since x² + 4 > 0 always).

  THE IMPORTANCE OF THE 1/a FACTOR:

    The factor 1/2 in the answer is essential. Forgetting it gives
    arctan(x/2) + C, which differentiates to (1/2) · 1/(1 + x²/4)
    = 2/(4 + x²), not 1/(4 + x²).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 3 THE BASIC ARC SECANT INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An application of the arcsec formula on the restricted domain.

  THE INTEGRAL: ∫ 1/(x √(x² − 16)) dx, with x > 4.

  STEP 1 IDENTIFY THE FORM.

    The integrand has the form 1/(x √(x² − a²)), with a² = 16.

  STEP 2 DETERMINE a.

    a² = 16  ⇒  a = 4.

  STEP 3 CHECK THE DOMAIN.

    For the restricted form, we need x > a = 4. The problem specifies
    x > 4, so the restricted form applies.

  STEP 4 APPLY THE FORMULA.

    ∫ 1/(x √(x² − a²)) dx = (1/a) · arcsec(x/a) + C.

    Therefore:

    ∫ 1/(x √(x² − 16)) dx = (1/4) · arcsec(x/4) + C.

  STEP 5 CHECK BY DIFFERENTIATING.

    d/dx[(1/4) arcsec(x/4)] = (1/4) · [1/((x/4) √((x/4)² − 1))] · (1/4)
                            = (1/16) · [1/((x/4) √(x²/16 − 1))]
                            = (1/16) · [1/((x/4) √((x² − 16)/16))]
                            = (1/16) · [1/((x/4) · √(x² − 16)/4)]
                            = (1/16) · [16/(x √(x² − 16))]
                            = 1/(x √(x² − 16)). ✓

  THE DOMAIN:

    x > 4 (so the radicand x² − 16 is positive, and x > 0 so |x| = x).

  THE IMPORTANCE OF THE DOMAIN:

    If x < −4 (the other branch of arcsec), the formula changes sign
    because of the absolute value in the arcsec derivative. The
    restricted form x > a > 0 avoids this issue.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 4 CONSTANT NUMERATOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the integrand has a constant numerator, factor it out.

  THE INTEGRAL: ∫ 3/(x² + 9) dx.

  STEP 1 FACTOR THE CONSTANT.

    3 ∫ 1/(x² + 9) dx.

  STEP 2 IDENTIFY THE FORM.

    1/(x² + 9) = 1/(x² + 3²), so a² = 9, a = 3.

  STEP 3 APPLY THE FORMULA.

    3 ∫ 1/(x² + 3²) dx = 3 · [(1/3) arctan(x/3)] + C
                       = arctan(x/3) + C.

  STEP 4 CHECK.

    d/dx(arctan(x/3)) = (1/(1 + (x/3)²)) · (1/3)
                      = (1/(1 + x²/9)) · (1/3)
                      = (9/(9 + x²)) · (1/3)
                      = 3/(9 + x²). ✓

  THE SIMPLIFICATION:

    The 3 from the numerator and the 1/3 from the arctan formula
    cancel, giving arctan(x/3) + C. This is a common simplification
    when the constant numerator matches the square root of the
    constant denominator.

  THE GENERAL PATTERN:

    ∫ k/(x² + k²) dx = arctan(x/k) + C.

    This is because k · (1/k) arctan(x/k) = arctan(x/k).

  THE CAUTION:

    This simplification only works when the numerator k matches the
    "a" in the denominator (k = a). If the numerator is a different
    constant (say 5 with a = 3), the factor does NOT cancel and must
    be kept:

    ∫ 5/(x² + 9) dx = 5 · (1/3) arctan(x/3) + C = (5/3) arctan(x/3) + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE 5 COMPOSITE ARGUMENT (ARCTAN)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An integral with a composite argument handled by u-substitution.

  THE INTEGRAL: ∫ 2x/(1 + x⁴) dx.

  STEP 1 IDENTIFY THE INNER FUNCTION.

    The denominator 1 + x⁴ = 1 + (x²)².

    Let u = x². Then u' = 2x.

  STEP 2 CHECK FOR u' IN THE INTEGRAND.

    The integrand has 2x dx in the numerator, which is exactly du.
    So the substitution works:

    ∫ 2x/(1 + x⁴) dx = ∫ (1/(1 + u²)) du.

  STEP 3 IDENTIFY THE FORM.

    1/(1 + u²) matches the arctan form with a = 1.

  STEP 4 APPLY THE FORMULA.

    ∫ 1/(1 + u²) du = arctan u + C.

  STEP 5 SUBSTITUTE BACK.

    = arctan(x²) + C.

  STEP 6 CHECK.

    d/dx(arctan(x²)) = (1/(1 + (x²)²)) · (2x) = 2x/(1 + x⁴). ✓

  THE GENERAL PRINCIPLE:

    When the integrand has the form u'/(a² + u²) for a composite u,
    the substitution u = (inner function) brings it to the standard
    arctan form.

  THE IMPORTANCE OF THE u' FACTOR:

    Without the u' factor (e.g., ∫ 1/(1 + x⁴) dx), the integral does
    NOT reduce to arctan. The 2x is essential it IS the u' that makes
    the substitution work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WORKED EXAMPLE 6 COMPOSITE ARGUMENT WITH PARAMETER a ≠ 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An integral with a composite argument and a parameter a ≠ 1.

  THE INTEGRAL: ∫ 6x/(9 + x⁴) dx.

  STEP 1 IDENTIFY THE INNER FUNCTION.

    u = x², u' = 2x.

  STEP 2 ACCOUNT FOR THE CONSTANT FACTOR.

    The numerator 6x = 3 · 2x = 3u'.

    ∫ 6x/(9 + x⁴) dx = 3 ∫ (2x)/(9 + (x²)²) dx = 3 ∫ du/(9 + u²).

  STEP 3 IDENTIFY THE FORM.

    1/(9 + u²) matches 1/(a² + u²) with a² = 9, a = 3.

  STEP 4 APPLY THE FORMULA.

    3 ∫ du/(9 + u²) = 3 · [(1/3) arctan(u/3)] + C
                    = arctan(u/3) + C.

  STEP 5 SUBSTITUTE BACK.

    = arctan(x²/3) + C.

  STEP 6 CHECK.

    d/dx(arctan(x²/3)) = (1/(1 + (x²/3)²)) · (2x/3)
                        = (1/(1 + x⁴/9)) · (2x/3)
                        = (9/(9 + x⁴)) · (2x/3)
                        = 6x/(9 + x⁴). ✓

  THE SIMPLIFICATION:

    The 3 from the numerator and the 1/3 from the arctan formula
    cancel, leaving arctan(x²/3) + C. This happens because the
    constant factor in the numerator matches the "a" in the denominator.

  THE GENERAL PATTERN:

    For ∫ k · u' / (a² + u²) dx with k = a, the result is
    arctan(u/a) + C (the k and 1/a cancel). For general k ≠ a, keep
    the factors:

    ∫ k · u' / (a² + u²) dx = (k/a) arctan(u/a) + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. WORKED EXAMPLE 7 COMPOSITE ARGUMENT (ARC SINE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An integral with a composite argument handled by u-substitution for the arcsin form.

  THE INTEGRAL: ∫ 2x/√(9 − x⁴) dx.

  STEP 1 IDENTIFY THE INNER FUNCTION.

    The denominator has 9 − x⁴ = 9 − (x²)².

    Let u = x². Then u' = 2x.

  STEP 2 CHECK FOR u' IN THE INTEGRAND.

    The integrand has 2x dx in the numerator, which is exactly du.
    So the substitution works:

    ∫ 2x/√(9 − x⁴) dx = ∫ du/√(9 − u²).

  STEP 3 IDENTIFY THE FORM.

    1/√(9 − u²) matches 1/√(a² − u²) with a² = 9, a = 3.

  STEP 4 APPLY THE FORMULA.

    ∫ du/√(9 − u²) = arcsin(u/3) + C.

  STEP 5 SUBSTITUTE BACK.

    = arcsin(x²/3) + C.

  STEP 6 CHECK.

    d/dx(arcsin(x²/3)) = (1/√(1 − (x²/3)²)) · (2x/3)
                        = (1/√(1 − x⁴/9)) · (2x/3)
                        = (1/√((9 − x⁴)/9)) · (2x/3)
                        = (3/√(9 − x⁴)) · (2x/3)
                        = 2x/√(9 − x⁴). ✓

  THE DOMAIN:

    |x²| < 3, i.e., |x| < √3, so the radicand 9 − x⁴ is positive.

  THE GENERAL PATTERN:

    For ∫ u'/√(a² − u²) dx with u = (inner function), the
    substitution brings the integral to arcsin(u/a) + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. WORKED EXAMPLE 8 COMPLETING THE SQUARE (ARCTAN FORM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An integral requiring completing the square to reveal the arctan pattern.

  THE INTEGRAL: ∫ 1/(x² + 6x + 13) dx.

  STEP 1 COMPLETE THE SQUARE.

    x² + 6x + 13 = (x² + 6x + 9) + 4 = (x + 3)² + 4 = (x + 3)² + 2².

    So the integrand becomes 1/((x + 3)² + 2²).

  STEP 2 SUBSTITUTE.

    Let u = x + 3. Then du = dx.

    ∫ 1/((x + 3)² + 2²) dx = ∫ du/(u² + 4).

  STEP 3 IDENTIFY THE FORM.

    1/(u² + 4) matches 1/(a² + u²) with a² = 4, a = 2.

  STEP 4 APPLY THE FORMULA.

    ∫ du/(u² + 4) = (1/2) arctan(u/2) + C.

  STEP 5 SUBSTITUTE BACK.

    = (1/2) arctan((x + 3)/2) + C.

  STEP 6 CHECK.

    d/dx[(1/2) arctan((x + 3)/2)] = (1/2) · [1/(1 + ((x + 3)/2)²)] · (1/2)
                                   = (1/4) · [1/(1 + (x + 3)²/4)]
                                   = (1/4) · [4/(4 + (x + 3)²)]
                                   = 1/((x + 3)² + 4)
                                   = 1/(x² + 6x + 13). ✓

  THE SHIFT:

    The substitution u = x + 3 shifts the variable, but the final
    answer must be in terms of x, not u. The completed-square
    transformation produces the (x + 3)/2 argument.

  THE IMPORTANCE:

    Completing the square is the essential first step for quadratics
    that do not already match the standard form. It converts a
    "disguised" arctan integral into a standard one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WORKED EXAMPLE 9 COEFFICIENT ON x²
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the quadratic has a coefficient on x² that is not 1, factor it out or substitute to normalize.

  THE INTEGRAL: ∫ 1/(4x² + 1) dx.

  STEP 1 REWRITE.

    4x² + 1 = (2x)² + 1.

    Let u = 2x. Then du = 2 dx, so dx = du/2.

  STEP 2 SUBSTITUTE.

    ∫ 1/((2x)² + 1) dx = ∫ 1/(u² + 1) · (du/2) = (1/2) ∫ du/(u² + 1).

  STEP 3 IDENTIFY THE FORM.

    1/(u² + 1) matches the arctan form with a = 1.

  STEP 4 APPLY THE FORMULA.

    (1/2) ∫ du/(u² + 1) = (1/2) arctan u + C.

  STEP 5 SUBSTITUTE BACK.

    = (1/2) arctan(2x) + C.

  STEP 6 CHECK.

    d/dx[(1/2) arctan(2x)] = (1/2) · [1/(1 + (2x)²)] · 2
                           = 1/(1 + 4x²). ✓

  THE TECHNIQUE:

    When the coefficient on x² is not 1, factor it out of the
    quadratic or use substitution u = (coefficient) · x. The
    coefficient enters the answer as a factor of 1/(coefficient).

  THE GENERAL PATTERN:

    For ∫ 1/(b²x² + a²) dx, substitute u = bx (du = b dx), giving:

    ∫ 1/(b²x² + a²) dx = (1/b) ∫ du/(u² + a²) = (1/(ab)) arctan(u/a) + C
                        = (1/(ab)) arctan(bx/a) + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WORKED EXAMPLE 10 COMPLETING THE SQUARE (RADICAL FORM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An integral with a quadratic under a square root, handled by completing the square for the arcsin form.

  THE INTEGRAL: ∫ 1/√(4x − x²) dx.

  STEP 1 COMPLETE THE SQUARE INSIDE THE RADICAL.

    4x − x² = −(x² − 4x) = −(x² − 4x + 4 − 4) = −((x − 2)² − 4) = 4 − (x − 2)².

    So the radical is √(4 − (x − 2)²) = √(2² − (x − 2)²).

  STEP 2 SUBSTITUTE.

    Let u = x − 2. Then du = dx.

    ∫ 1/√(4 − (x − 2)²) dx = ∫ 1/√(4 − u²) du.

  STEP 3 IDENTIFY THE FORM.

    1/√(4 − u²) matches 1/√(a² − u²) with a² = 4, a = 2.

  STEP 4 APPLY THE FORMULA.

    ∫ du/√(4 − u²) = arcsin(u/2) + C.

  STEP 5 SUBSTITUTE BACK.

    = arcsin((x − 2)/2) + C.

  STEP 6 CHECK.

    d/dx[arcsin((x − 2)/2)] = (1/√(1 − ((x − 2)/2)²)) · (1/2)
                             = (1/√(1 − (x − 2)²/4)) · (1/2)
                             = (1/√((4 − (x − 2)²)/4)) · (1/2)
                             = (2/√(4 − (x − 2)²)) · (1/2)
                             = 1/√(4 − (x − 2)²)
                             = 1/√(4 − (x² − 4x + 4))
                             = 1/√(4x − x²). ✓

  THE DOMAIN:

    4 − (x − 2)² > 0, i.e., |x − 2| < 2, i.e., 0 < x < 4.

  THE GENERAL PATTERN:

    For ∫ 1/√(quadratic with negative x² coefficient) dx, complete
    the square to bring it to the form √(a² − u²), then apply arcsin.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every integral yielding an inverse trigonometric function follows a systematic procedure.

  THE PROCEDURE:

    Step 1 INSPECT THE INTEGRAND.

      Determine whether the integrand has the form 1/√(a² − x²),
      1/(a² + x²), 1/(x√(x² − a²)), or a composite-argument version
      of one of these.

    Step 2 CHECK FOR A COMPOSITE ARGUMENT.

      If there is an inner function u(x), check if u' appears in the
      integrand (up to a constant). If so, prepare for u-substitution.

    Step 3 CHECK FOR A QUADRATIC DENOMINATOR OR RADICAND.

      If the quadratic does not match the standard form, complete
      the square to bring it into the standard form.

    Step 4 IDENTIFY a.

      Determine a² from the constant term in the standard form, then
      a = √(a²) (positive root).

    Step 5 APPLY THE APPROPRIATE FORMULA.

      Use the formula for the identified form:
        arcsin: ∫ 1/√(a² − x²) dx = arcsin(x/a) + C.
        arctan: ∫ 1/(a² + x²) dx = (1/a) arctan(x/a) + C.
        arcsec: ∫ 1/(x√(x² − a²)) dx = (1/a) arcsec(x/a) + C
                (for x > a > 0).

    Step 6 SUBSTITUTE BACK.

      If a substitution u = ... was used, substitute back to the
      original variable x.

    Step 7 ADD THE CONSTANT.

      Add + C for indefinite integrals.

    Step 8 CHECK BY DIFFERENTIATING.

      Differentiate the answer to confirm it matches the integrand.
      This catches missing factors (like 1/a) and sign errors.

  THE SPECIAL CASES:

    • If the integrand has a coefficient in the numerator, factor it
      out and keep it in the answer.
    • If a simplification is possible (e.g., the coefficient in the
      numerator matches the a in the denominator, allowing the 1/a
      to cancel), simplify the answer.
    • If the domain restricts x (e.g., x > a for arcsec), check that
      the formula's restricted form applies.

  THE COMMON PATHOLOGIES:

    • Missing 1/a factor in the arctan answer.
    • Wrong sign in arcsin/arcsec (arcsin requires a² − x², not x² − a²).
    • Forgetting the absolute value in arcsec when the domain is not
      restricted.
    • Misidentifying the inner function (u = x² vs. u = 2x vs. u = x + 3).
    • Forgetting to substitute back to x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. THE CONNECTION TO TRIGONOMETRIC SUBSTITUTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These integrals are the output of trigonometric substitution. Every trigonometric substitution reduces an algebraic integral to one of the forms in this topic.

  THE THREE STANDARD SUBSTITUTIONS:

    For √(a² − x²) in the integrand:
      Substitute x = a sin θ, dx = a cos θ dθ.
      √(a² − x²) = a cos θ.
      The integral becomes an integral in θ, often yielding arcsin.

    For √(a² + x²) in the integrand:
      Substitute x = a tan θ, dx = a sec²θ dθ.
      √(a² + x²) = a sec θ.
      The integral becomes an integral in θ, often yielding arctan.

    For √(x² − a²) in the integrand:
      Substitute x = a sec θ, dx = a sec θ tan θ dθ.
      √(x² − a²) = a tan θ.
      The integral becomes an integral in θ, often yielding arcsec.

  THE CONNECTION:

    After the substitution, the integral in θ is often of the form
    ∫ 1/(something) dθ or ∫ (trig function) dθ, which may yield
    arcsin, arctan, or arcsec when converted back to x.

    In particular:
      ∫ 1/√(a² − x²) dx arises from the substitution x = a sin θ.
      ∫ 1/(a² + x²) dx arises from the substitution x = a tan θ.
      ∫ 1/(x√(x² − a²)) dx arises from the substitution x = a sec θ.

  THE WORKED EXAMPLE:

    ∫ √(1 − x²) dx.

    Substitute x = sin θ, dx = cos θ dθ. Then √(1 − x²) = cos θ.

    ∫ √(1 − x²) dx = ∫ cos²θ dθ = (1/2)∫ (1 + cos 2θ) dθ
                    = (1/2)(θ + (1/2) sin 2θ) + C
                    = (1/2)θ + (1/4) sin 2θ + C.

    Now sin 2θ = 2 sin θ cos θ = 2x √(1 − x²). And θ = arcsin x.

    So ∫ √(1 − x²) dx = (1/2) arcsin x + (1/2) x √(1 − x²) + C.

    The arcsin x appears as part of the antiderivative the
    substitution x = sin θ naturally produces an arcsin term.

  THE IMPORTANCE:

    Trigonometric substitution is one of the primary applications of
    this topic. Without the ability to integrate 1/√(a² − x²) and
    similar forms, trigonometric substitution would not work.

  THE REVERSE DIRECTION:

    Every integral of the form 1/√(a² − x²) can be "seen" as
    arising from the substitution x = a sin θ. This is a useful
    mental model the integral "is" a trigonometric substitution in
    reverse.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. APPLICATIONS IN PHYSICS, ENGINEERING, PROBABILITY, AND GEOMETRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These integrals appear in numerous applied contexts.

  PHYSICS:

    • Motion problems: integrals involving √(a² − x²) or 1/(a² + x²)
      appear in calculating trajectories, work, and energy.
    • Wave equations: 1/(1 + x²) appears in integrals related to
      Lorentzian wave profiles and resonance.
    • Force calculations: gravitational or electrostatic force
      integrals involving 1/(a² + x²) lead to arctan.

  ENGINEERING:

    • Signal analysis: Fourier transforms of certain signals yield
      arctan-based frequency responses.
    • Electrical systems: integrals of 1/(a² + x²) appear in
      impedance calculations and transfer functions.
    • Mechanical models: arcsin appears in integrals related to
      angular motion and pendulums.

  PROBABILITY AND STATISTICS:

    • The Cauchy distribution has probability density function
      f(x) = 1/(π(1 + x²)). Its cumulative distribution function
      is (1/π) arctan x + 1/2 a direct application of the arctan
      integral.
    • Geometric probability: arcsin appears in integrals computing
      probabilities of random points falling in certain regions.

  GEOMETRY:

    • Arc length: the arc length of certain curves involves integrals
      of √(a² − x²) or similar, leading to arcsin.
    • Area of circular segments: the area of a circular segment
      involves arcsin.
    • Angles from ratios: arcsin, arccos, arctan are used to compute
      angles from geometric ratios.

  THE COMMON THREAD:

    Any time an inverse trigonometric function appears as a
    cumulative quantity (area, arc length, probability, angle), its
    derivation traces back to one of the integrals in this topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Forgetting the 1/a factor in the arctan formula.
    The most common error. For ∫ 1/(x² + 9) dx, the answer is
    (1/3) arctan(x/3) + C, NOT arctan(x/3) + C. The 1/a factor is
    essential.

  MISTAKE 2: Using arcsin for a² + x².
    The sign inside the radical distinguishes the forms:
      a² − x² → arcsin.
      a² + x² → arctan (no radical).

    Using arcsin for 1/(a² + x²) is a category error the integrand
    has no square root.

  MISTAKE 3: Forgetting the Chain Rule factor from the inner function.
    For ∫ 2x/(1 + x⁴) dx, the substitution u = x² (du = 2x dx) is
    needed. The answer is arctan(x²) + C, NOT arctan(x) + C.

  MISTAKE 4: Misidentifying a when the constant is not a perfect square.
    For ∫ 1/(x² + 5) dx, a² = 5 so a = √5, giving (1/√5) arctan(x/√5) + C.
    Writing (1/5) arctan(x/5) + C (treating a² = 5 as a = 5) is wrong.

  MISTAKE 5: Forgetting the absolute value in the arcsec formula.
    The general arcsec derivative uses |x|. The restricted form
    x > a > 0 avoids the issue, but if the domain is x < −a, the
    absolute value is needed.

  MISTAKE 6: Using the arcsin form for x² − a² (which is actually
    the arcsec form).

    The sign of the radicand distinguishes the forms:
      a² − x² (constant first) → arcsin.
      x² − a² (x² first) → arcsec (with x in the denominator).

  MISTAKE 7: Forgetting to complete the square when the quadratic is
    not in standard form.

    For ∫ 1/(x² + 6x + 13) dx, the direct formula does NOT apply.
    Completing the square is required first: x² + 6x + 13 =
    (x + 3)² + 4, which then matches the arctan form.

  MISTAKE 8: Forgetting to substitute back to the original variable.
    After the substitution u = x², the answer should be in terms of x
    (arctan(x²)), not u (arctan(u)). Failing to substitute back gives
    an incomplete answer.

  MISTAKE 9: Losing the constant factor when the numerator is a
    multiple of u'.

    For ∫ 6x/(9 + x⁴) dx, the numerator 6x = 3 · 2x = 3u'. The
    factor of 3 must be carried through. Getting arctan(x²/3) + C
    requires correctly handling the 3.

  MISTAKE 10: Confusing the domain restrictions for arcsec.
    The arcsec formula requires x > a > 0 in the restricted form.
    For x < −a, the absolute value in the general form is needed.
    Using the restricted form for negative x gives the wrong sign.

  MISTAKE 11: Forgetting to add + C for indefinite integrals.
    Every indefinite integral requires the constant of integration.
    Omitting it is a common and point-losing error.

  MISTAKE 12: Misidentifying the inner function when the integrand has
    a composite argument.

    For ∫ 2x/(1 + x⁴) dx, the inner function is u = x², NOT u = x⁴.
    The denominator 1 + x⁴ = 1 + (x²)² must be rewritten in terms of
    u = x², and the numerator 2x must match du.

  MISTAKE 13: Forgetting to factor the coefficient on x² when it's not 1.
    For ∫ 1/(4x² + 1) dx, the 4x² = (2x)², so u = 2x, du = 2 dx,
    giving (1/2) arctan(2x) + C. Treating 4x² as x² with a = 2 (giving
    (1/2) arctan(x/2) + C) is wrong.

  MISTAKE 14: Forgetting to check the sign when completing the square.
    When completing the square yields (x + 3)² + 4, the constant 4 is
    positive (a² = 4). If it were (x + 3)² − 4, the form would be
    different (potentially arcsec or partial fractions). The sign of
    the residual constant determines the correct form.

  MISTAKE 15: Using the wrong formula for the argument (x/a vs x).
    The argument of the inverse trig function is x/a, NOT x. For
    ∫ 1/(x² + 4) dx, the answer is (1/2) arctan(x/2) + C, NOT
    (1/2) arctan(x) + C. The division by a is essential.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE THREE MAIN FORMS
    ∫ 1/√(a² − x²) dx       = arcsin(x/a) + C           (a > 0, |x| < a).
    ∫ 1/(a² + x²) dx        = (1/a) arctan(x/a) + C     (a > 0, all x).
    ∫ 1/(x √(x² − a²)) dx   = (1/a) arcsec(x/a) + C     (x > a > 0).

  THE CHAIN RULE VERSIONS
    ∫ u'/√(a² − u²) dx       = arcsin(u/a) + C.
    ∫ u'/(a² + u²) dx        = (1/a) arctan(u/a) + C.
    ∫ u'/(|u| √(u² − a²)) dx = (1/a) arcsec(|u|/a) + C.

  THE PATTERN RECOGNITION
    a² − x² under square root                →  arcsin.
    a² + x² in denominator                   →  arctan.
    x² − a² under square root with x outside →  arcsec.

  THE PARAMETER a
    a = √(constant term) (positive root).
    a appears in: the argument (x/a), the 1/a factor (Form 2),
    and the square root (Forms 1 and 3).

  THE COMPLETING-THE-SQUARE STEP
    For quadratic denominators not in standard form:
      x² + bx + c = (x + b/2)² + (c − b²/4).
    If the residual is positive, the arctan form (or arcsin if a
    radical is present) applies.
    If the residual is negative, partial fractions or a different
    substitution is needed.

  THE SYSTEMATIC PROCEDURE
    1. Inspect the integrand for a standard form or composite-argument form.
    2. Check for u' factor (Chain Rule).
    3. Complete the square if necessary.
    4. Identify a.
    5. Apply the formula.
    6. Substitute back (if a substitution was used).
    7. Add + C.
    8. Check by differentiating.

  THE WORKED EXAMPLES (summary)
    ∫ 1/√(25 − x²) dx = arcsin(x/5) + C.
    ∫ 1/(x² + 4) dx = (1/2) arctan(x/2) + C.
    ∫ 1/(x √(x² − 16)) dx = (1/4) arcsec(x/4) + C (x > 4).
    ∫ 3/(x² + 9) dx = arctan(x/3) + C.
    ∫ 2x/(1 + x⁴) dx = arctan(x²) + C.
    ∫ 6x/(9 + x⁴) dx = arctan(x²/3) + C.
    ∫ 2x/√(9 − x⁴) dx = arcsin(x²/3) + C.
    ∫ 1/(x² + 6x + 13) dx = (1/2) arctan((x + 3)/2) + C.
    ∫ 1/(4x² + 1) dx = (1/2) arctan(2x) + C.
    ∫ 1/√(4x − x²) dx = arcsin((x − 2)/2) + C.

  THE APPLICATIONS
    • Trigonometric substitution (reverse direction).
    • Physics: motion, waves, force calculations.
    • Engineering: signal analysis, electrical circuits, mechanical models.
    • Probability: Cauchy distribution, geometric probability.
    • Geometry: arc length, area of circular segments, angles from ratios.

  THE COMMON ERRORS
    Forgetting the 1/a factor in the arctan formula.
    Using arcsin for a² + x² (should be arctan).
    Forgetting the Chain Rule factor u'.
    Misidentifying a when the constant is not a perfect square.
    Forgetting the absolute value in arcsec on the negative branch.
    Forgetting to complete the square.
    Forgetting to substitute back to x.
    Losing the constant factor (k · u').
    Confusing domain restrictions for arcsec.
    Forgetting + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Integrals yielding inverse trigonometric functions are the reverse
  of the inverse-trigonometric derivative formulas. They arise in
  integrals of rational and radical expressions whose antiderivatives
  cannot be expressed in terms of algebraic, exponential, or
  logarithmic functions arcsin, arctan, and arcsec are the natural
  antiderivatives for these forms.

The five operational truths:

  1. The reverse-differentiation principle generates the formulas.
       Every integration formula in this topic is the reverse of a
       derivative formula: 1/√(1 − x²) ↔ arcsin, 1/(1 + x²) ↔
       arctan, 1/(|x|√(x² − 1)) ↔ arcsec. Memorizing the derivative
       formulas therefore gives the integration formulas.

  2. The three main forms are distinguished by their structural features.
       arcsin: a square root with a² − x² (constant first, minus
         inside).
       arctan: no square root, with a² + x² (sum, constant first).
       arcsec: a square root with x² − a² (minus, x² first) and an
         x outside the root.
       The presence or absence of the square root, the sign inside,
       and the position of the constant are the distinguishing
       features.

  3. The parameter a appears in multiple places.
       a = √(constant term). It enters the argument (x/a), the
       1/a factor (arctan form), and the square-root structure
       (arcsin and arcsec forms). Forgetting the 1/a factor (in
       arctan) or the a in the argument (all forms) are the most
       common errors.

  4. Composite arguments require the Chain Rule.
       When the integrand has a composite argument u(x), the u'
       factor must appear (up to a constant) for the substitution to
       work. The Chain Rule versions (u'/√(a² − u²), u'/(a² + u²),
       etc.) are the operational formulas.

  5. Completing the square extends the reach of the formulas.
       When the denominator is a quadratic that does not directly
       match a standard form, completing the square transforms it
       into the standard form. The residual constant determines
       whether the result is arcsin, arctan, or (if negative) partial
       fractions.

The connection to the rest of calculus:

  The chain of implications is:

    Inverse trig derivatives  →  Inverse trig integration formulas.
    Pattern recognition  →  Identify the form.
    Substitution (Chain Rule)  →  Handle composite arguments.
    Completing the square  →  Handle non-standard quadratics.
    Verification (differentiation)  →  Confirm the answer.

  The topic connects to:

    • Derivatives of inverse trigonometric functions: the integration
      formulas are the reverse of the derivative formulas.

    • Trigonometric substitution: integrals of √(a² − x²),
      √(a² + x²), √(x² − a²) reduce, after substitution, to
      integrals of this type.

    • Partial fractions: for rational functions with quadratic
      denominators that do not match the standard forms, partial
      fractions may be needed (especially when the residual constant
      after completing the square is negative).

    • Differential equations: integrals of 1/(1 + x²) appear in
      solutions of ODEs; arctan is the antiderivative.

    • Probability: the Cauchy distribution and other distributions
      have cumulative distribution functions involving arctan.

    • Physics: integrals representing angles, energy, and forces
      often reduce to these forms.

    • Geometry: arc length, area, and angle problems produce these
      integrals.

  The single most important formula:
    ∫ 1/√(a² − x²) dx = arcsin(x/a) + C.
    ∫ 1/(a² + x²) dx = (1/a) arctan(x/a) + C.
    ∫ 1/(x √(x² − a²)) dx = (1/a) arcsec(x/a) + C (x > a > 0).

  The single most important discipline:
    Inspect the integrand, identify the form (arcsin, arctan, or
    arcsec), determine a, apply the formula, complete the square or
    substitute as needed, and verify by differentiating. Every
    integral of this type reduces to this sequence, and every common
    error is a failure to follow one of these steps.
  `,
  examples: [
    "∫ 1/√(25 − x²) dx = arcsin(x/5) + C a² = 25, a = 5",
    "∫ 1/(x² + 4) dx = (1/2) arctan(x/2) + C a² = 4, a = 2; 1/a factor essential",
    "∫ 1/(x √(x² − 16)) dx = (1/4) arcsec(x/4) + C (x > 4) a² = 16, a = 4",
    "∫ 3/(x² + 9) dx = arctan(x/3) + C constant 3 cancels with 1/3 factor from a = 3",
    "∫ 2x/(1 + x⁴) dx = arctan(x²) + C u = x², u' = 2x (present), a = 1",
    "∫ 6x/(9 + x⁴) dx = arctan(x²/3) + C u = x², 6x = 3u', 3 cancels 1/3 factor from a = 3",
    "∫ 2x/√(9 − x⁴) dx = arcsin(x²/3) + C u = x², a² = 9, a = 3",
    "∫ 1/(x² + 6x + 13) dx = (1/2) arctan((x + 3)/2) + C complete square: (x+3)² + 4",
    "∫ 1/(4x² + 1) dx = (1/2) arctan(2x) + C u = 2x, du = 2 dx; factor 1/2 from du",
    "∫ 1/√(4x − x²) dx = arcsin((x − 2)/2) + C complete square: 4 − (x−2)²",
    "∫ 5/(x² + 9) dx = (5/3) arctan(x/3) + C constant 5 does not cancel 1/3",
    "∫ 1/(x² + 5) dx = (1/√5) arctan(x/√5) + C a = √5 (not perfect square)",
    "The three main forms: arcsin (a² − x² under root), arctan (a² + x² in denom), arcsec (x² − a² under root with x outside)",
    "The pattern guide: a² − x² → arcsin; a² + x² → arctan; x² − a² with x in denom → arcsec",
    "The 1/a factor: essential in arctan form; forgetting it is the most common error",
    "The argument: x/a, not x the division by a is essential in all three forms",
    "The Chain Rule versions: ∫ u'/√(a² − u²) = arcsin(u/a) + C; ∫ u'/(a² + u²) = (1/a) arctan(u/a) + C",
    "The completing-the-square step: for x² + bx + c, write (x + b/2)² + (c − b²/4); the residual sign determines the form",
    "The verification rule: differentiate the antiderivative to recover the integrand catches missing 1/a factors and wrong signs",
    "The trigonometric-substitution connection: √(a² − x²) → x = a sin θ → arcsin; √(a² + x²) → x = a tan θ → arctan; √(x² − a²) → x = a sec θ → arcsec",
    "The probability connection: Cauchy distribution f(x) = 1/(π(1+x²)) has CDF = (1/π) arctan x + 1/2",
    "The physics connection: integrals of 1/(a² + x²) appear in force, energy, and wave calculations",
    "The geometry connection: arcsin appears in area of circular segments and arc length integrals",
    "Common error: forgetting the 1/a factor in the arctan formula ∫ 1/(x² + 9) dx = (1/3) arctan(x/3) + C, not arctan(x/3) + C",
    "Common error: using arcsin for a² + x² must use arctan (no radical)",
    "Common error: forgetting the Chain Rule factor from u' ∫ 2x/(1 + x⁴) dx = arctan(x²) + C, not arctan(x) + C",
    "Common error: misidentifying a when the constant is not a perfect square a = √(constant)",
    "Common error: forgetting the absolute value in arcsec on the negative branch",
    "Common error: using arcsin form for x² − a² must use arcsec (with x in denominator)",
    "Common error: forgetting to complete the square ∫ 1/(x² + 6x + 13) dx requires completing the square first",
    "Common error: forgetting to substitute back to x after u-substitution",
    "Common error: losing the constant factor k when the numerator is a multiple of u'",
    "Common error: forgetting to factor the coefficient on x² when it's not 1 ∫ 1/(4x² + 1) dx requires u = 2x",
    "Common error: using the wrong argument (x instead of x/a) in the inverse trig function",
    "The Big Idea: inverse trig integrals reverse the derivative formulas; the three main forms are distinguished by structure (arcsin: root with a² − x²; arctan: sum a² + x²; arcsec: root with x² − a² plus x outside); the parameter a appears in multiple places; composite arguments need the Chain Rule; completing the square extends the reach; verify by differentiating",
  ],
};

export default topic;