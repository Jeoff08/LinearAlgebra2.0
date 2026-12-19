// filename: DerivativesOfInverseTrigonometricFunctions.ts

const topic = {
  id: "derivatives-of-inverse-trigonometric-functions",
  title: "Derivatives of Inverse Trigonometric Functions",
  summary:
    "A comprehensive guide to differentiating inverse trigonometric functions arcsin, arccos, arctan, arccot, arcsec, and arccsc. The three most important formulas are d/dx(arcsin x) = 1/√(1 − x²), d/dx(arccos x) = −1/√(1 − x²), and d/dx(arctan x) = 1/(1 + x²). The complete set adds d/dx(arccot x) = −1/(1 + x²), d/dx(arcsec x) = 1/(|x|√(x² − 1)), and d/dx(arccsc x) = −1/(|x|√(x² − 1)). Each formula is derived by implicit differentiation: write y = arcsin x, convert to sin y = x, differentiate both sides (cos y · dy/dx = 1), solve for dy/dx = 1/cos y, and use a Pythagorean identity plus the range of the inverse trig function (e.g., cos y ≥ 0 on [−π/2, π/2]) to rewrite the answer in terms of x. With the Chain Rule, each formula generalizes: d/dx[arcsin(u)] = u'/√(1 − u²), etc. The formulas have important domain restrictions (arcsin/arccos require |x| < 1; arcsec/arccsc require |x| > 1), and the absolute value in the arcsec/arccsc formulas is essential. The derivatives are also the key to recognizing antiderivatives in integration. This treatment develops the definitions and principal ranges, full derivations for each of the six formulas, the range-based justification for the positive square root, the Chain Rule versions, a full catalogue of worked examples (including Product Rule and Quotient Rule applications), the connection to integration, the domain restrictions, the fifteen common mistakes, and the role of these formulas in calculus.",
  details: `
Inverse trigonometric functions reverse the trigonometric functions: they take a ratio and return an angle. Because they appear throughout calculus in differentiation, integration, trigonometric substitution, physics, engineering, and computer graphics their derivatives are among the most useful formulas to memorize. This topic derives all six inverse trig derivatives via implicit differentiation and shows how to apply them with the Chain Rule.

The one-sentence idea:

  The derivative of an inverse trigonometric function is an algebraic
  expression in the input variable, found by implicit differentiation
  of the equivalent trigonometric equation and the Pythagorean
  identity.

The one-formula summary:

  THE SIX BASE FORMULAS:

    d/dx (arcsin x)  =  1 / √(1 − x²).
    d/dx (arccos x)  =  −1 / √(1 − x²).
    d/dx (arctan x)  =  1 / (1 + x²).
    d/dx (arccot x)  =  −1 / (1 + x²).
    d/dx (arcsec x)  =  1 / (|x| √(x² − 1)).
    d/dx (arccsc x)  =  −1 / (|x| √(x² − 1)).

  THE CHAIN RULE VERSIONS:

    d/dx [arcsin(u)]  =  u' / √(1 − u²).
    d/dx [arccos(u)]  =  −u' / √(1 − u²).
    d/dx [arctan(u)]  =  u' / (1 + u²).
    d/dx [arccot(u)]  =  −u' / (1 + u²).
    d/dx [arcsec(u)]  =  u' / (|u| √(u² − 1)).
    d/dx [arccsc(u)]  =  −u' / (|u| √(u² − 1)).

  THE DOMAIN RESTRICTIONS:

    arcsin, arccos:    |x| < 1.
    arctan, arccot:    all real x.
    arcsec, arccsc:    |x| > 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inverse trigonometric functions are the inverses of the trigonometric functions. Their derivatives are algebraic surprisingly, they contain no trig functions in the final answer. This algebraic form makes them especially useful in integration, where they appear as antiderivatives of rational functions involving 1/(1+x²), 1/√(1−x²), etc.

  THE PROBLEM:

    Given y = arcsin x (or any inverse trig function), find dy/dx.

    The standard method is implicit differentiation: convert to the
    corresponding trigonometric equation, differentiate both sides,
    and solve for dy/dx.

  WHY THE RESULT IS ALGEBRAIC:

    After implicit differentiation, you get dy/dx = 1/trig(y). The
    trigonometric expression in y is rewritten as an algebraic
    expression in x using the Pythagorean identity and the range of
    the inverse trig function. The range matters because it determines
    the sign of the square root.

  WHY THE SIGN MATTERS:

    • arcsin has positive derivative because on its range [−π/2, π/2],
      cosine is nonnegative, so √(1 − x²) = cos y is the positive root.

    • arccos has negative derivative because on its range [0, π],
      sine is nonnegative, so the derivative picks up a minus sign.

    • arctan has 1/(1 + x²) because sec²y = 1 + tan²y = 1 + x², with
      no sign ambiguity.

  WHY THESE FORMULAS MATTER BEYOND DIFFERENTIATION:

    They are the reverse of the standard integration formulas:
      ∫ 1/√(1 − x²) dx = arcsin x + C.
      ∫ 1/(1 + x²) dx  = arctan x + C.

    These antiderivatives appear constantly in integration, in
    trigonometric substitution, and in the solution of differential
    equations.

  THE MEMORY PATTERNS:

    • arcsin and arctan:  POSITIVE derivative.
    • arccos and arccot:  NEGATIVE derivative.
    • arcsec and arccsc:  contain |x| and √(x² − 1), with arcsec positive
                          and arccsc negative.

  THE CENTRAL DISCIPLINE:

    For any expression involving an inverse trig function of an inner
    function u(x), the derivative is:

      (formula evaluated at u) × u'.

    The Chain Rule is ALWAYS needed. Forgetting it is the most common
    error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHAT IS AN INVERSE TRIGONOMETRIC FUNCTION?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An inverse trigonometric function takes a ratio and returns an angle. It is the inverse of the corresponding trigonometric function, restricted to a principal range where the trig function is one-to-one.

  THE BASIC RELATIONSHIP:

    y = arcsin x  ⇔  sin y = x,  with y ∈ [−π/2, π/2].

    The "arcsin" (or "inverse sine") undoes the sine function but
    only on a restricted range, because sine is not one-to-one on ℝ.

  THE PRINCIPAL RANGES:

    Function      Domain         Principal Range
    ─────────────┼──────────────┼────────────────────
    arcsin x      [−1, 1]        [−π/2, π/2]
    arccos x      [−1, 1]        [0, π]
    arctan x      (−∞, ∞)        (−π/2, π/2)
    arccot x      (−∞, ∞)        (0, π)  (one convention)
    arcsec x      (−∞,−1]∪[1,∞)  [0, π/2) ∪ (π/2, π]
    arccsc x      (−∞,−1]∪[1,∞)  [−π/2, 0) ∪ (0, π/2]

  THE NOTATION WARNING:

    "arcsin x" and "sin⁻¹x" mean the same thing the INVERSE sine.
    They do NOT mean "1/sin x," which is the RECIPROCAL, denoted
    csc x.

    This is a very common source of confusion (see §15, Mistake 4).

  WHY THE RESTRICTED RANGE?

    Trigonometric functions are periodic, so they fail the horizontal
    line test on ℝ. To define an inverse, we restrict the domain of
    the trig function to an interval on which it is strictly monotonic
   its principal range. For example:

    • sin is one-to-one on [−π/2, π/2], so arcsin takes values in
      that interval.

    • cos is one-to-one on [0, π], so arccos takes values in that
      interval.

    • tan is one-to-one on (−π/2, π/2), so arctan takes values in
      that interval.

  THE TYPICAL EXAMPLES:

    arcsin(1/2) = π/6 (since sin(π/6) = 1/2).
    arccos(0) = π/2 (since cos(π/2) = 0).
    arctan(1) = π/4 (since tan(π/4) = 1).
    arcsin(√2/2) = π/4.
    arccos(−1) = π (since cos π = −1).

  WHY THESE FUNCTIONS APPEAR IN CALCULUS:

    They are the natural solutions to differential equations involving
    oscillatory systems, and they appear as antiderivatives in
    integration (especially with trigonometric substitution). Their
    derivatives are needed to differentiate composite expressions that
    contain them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE THREE MOST IMPORTANT FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If you memorize only three derivatives of inverse trig functions, these are the ones.

  THE THREE FORMULAS:

    d/dx (arcsin x) = 1 / √(1 − x²).

    d/dx (arccos x) = −1 / √(1 − x²).

    d/dx (arctan x) = 1 / (1 + x²).

  THE PATTERNS TO NOTICE:

    • arcsin and arccos have the SAME denominator √(1 − x²), but
      opposite signs. This is because arccos(x) = π/2 − arcsin(x),
      so d/dx(arccos x) = −d/dx(arcsin x).

    • arctan has a different denominator 1 + x² (no square root).

    • arcsin and arctan are positive; arccos is negative.

  THE DOMAIN OF VALIDITY:

    arcsin and arccos require |x| < 1 (so the radicand 1 − x² > 0).
    arctan is valid for all real x (1 + x² > 0 always).

  THE MEMORY PHRASE:

    "Arc-sin and arc-tan are positive; arc-cos is negative."

    Or: "Sin and tan positive. Cos negative."

  WHY THESE THREE ARE MOST IMPORTANT:

    • They appear most frequently in textbooks and exams.

    • They are the primary antiderivatives used in integration.

    • They are the derivatives you will encounter in trigonometric
      substitution and standard calculus problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DERIVING THE FORMULA INVERSE SINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The full derivation of d/dx(arcsin x) via implicit differentiation.

  THE SETUP:

    Let y = arcsin x. Then sin y = x, with y ∈ [−π/2, π/2].

  STEP 1 DIFFERENTIATE BOTH SIDES WITH RESPECT TO x.

    d/dx (sin y) = d/dx (x).

    Using the Chain Rule on the left:

      cos y · dy/dx = 1.

  STEP 2 SOLVE FOR dy/dx.

    dy/dx = 1 / cos y.

  STEP 3 REWRITE cos y IN TERMS OF x.

    Use the Pythagorean identity: sin²y + cos²y = 1.

    Since sin y = x:

      x² + cos²y = 1  ⇒  cos²y = 1 − x².

    Therefore cos y = ±√(1 − x²).

  STEP 4 CHOOSE THE SIGN USING THE RANGE.

    Since y ∈ [−π/2, π/2], cos y ≥ 0. So:

      cos y = √(1 − x²)  (positive root).

  STEP 5 CONCLUDE.

    dy/dx = 1 / √(1 − x²).

  THE FULL RESULT:

    d/dx (arcsin x) = 1 / √(1 − x²),  |x| < 1.

  THE STRUCTURE OF THE DERIVATION:

    1. Identify the inverse trig equation.
    2. Differentiate implicitly.
    3. Solve for the derivative.
    4. Use a Pythagorean identity to convert trig(y) to an algebraic
       function of x.
    5. Use the RANGE of the inverse function to choose the correct sign
       of any square root.

  WHY THE RANGE STEP IS CRITICAL:

    Without the range, cos y = ±√(1 − x²) is ambiguous. The range
    [−π/2, π/2] tells us cos y ≥ 0, so we choose the positive sign.
    Without this step, the derivative could be either sign, and the
    formula would be wrong.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WHY THE SQUARE ROOT IS POSITIVE THE RANGE STEP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The range of each inverse trig function determines the sign of the derivative. This is why the formulas for arcsin/arccos have a positive denominator, and why the formulas for arcsec/arccsc have an absolute value.

  THE PRINCIPLE:

    After implicit differentiation, the derivative is 1/trig(y), or
    some expression involving trig(y). When you rewrite that expression
    in terms of x (using a Pythagorean identity), you get ±√(...). The
    RANGE of the inverse trig function determines the sign.

  APPLIED TO ARC SINE:

    y ∈ [−π/2, π/2].
    On [−π/2, π/2], cos y ≥ 0.
    So cos y = +√(1 − x²), not −√(1 − x²).
    The derivative is 1/√(1 − x²), with NO negative sign.

  APPLIED TO ARC COSINE:

    y ∈ [0, π].
    On [0, π], sin y ≥ 0.
    So sin y = +√(1 − x²), not −√(1 − x²).
    The derivative is −1/√(1 − x²), with a negative sign from the
    derivative of the equation cos y = x (which gives −sin y · y' = 1,
    so y' = −1/sin y).

  APPLIED TO ARC TANGENT:

    y ∈ (−π/2, π/2).
    On (−π/2, π/2), sec y > 0 (since cos y > 0).
    So sec y = +√(1 + x²).
    The derivative is 1/(1 + x²), with no sign ambiguity (the square
    is positive).

  APPLIED TO ARC SECANT:

    y ∈ [0, π/2) ∪ (π/2, π].
    On [0, π/2): tan y ≥ 0 (secant and tangent have the same sign
      when x > 1).
    On (π/2, π]: tan y < 0.
    So the derivative involves |x| to handle both branches (the
    absolute value is needed because the sign of tan y depends on
    which branch we are on).

  WHY THIS MATTERS FOR PRACTICE:

    You do not need to redo the range analysis every time the
    formulas already encode the sign. But understanding the range is
    essential for knowing why the formulas look the way they do, and
    for reproducing them when you forget.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. DERIVING THE FORMULA INVERSE COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE SETUP:

    Let y = arccos x. Then cos y = x, with y ∈ [0, π].

  STEP 1 DIFFERENTIATE BOTH SIDES.

    d/dx (cos y) = d/dx (x).
    −sin y · dy/dx = 1.

  STEP 2 SOLVE FOR dy/dx.

    dy/dx = −1 / sin y.

  STEP 3 REWRITE sin y IN TERMS OF x.

    Use sin²y + cos²y = 1. Since cos y = x:

      sin²y + x² = 1  ⇒  sin²y = 1 − x².

    So sin y = ±√(1 − x²).

  STEP 4 CHOOSE THE SIGN USING THE RANGE.

    Since y ∈ [0, π], sin y ≥ 0. So:

      sin y = √(1 − x²).

  STEP 5 CONCLUDE.

    dy/dx = −1 / √(1 − x²).

  THE RESULT:

    d/dx (arccos x) = −1 / √(1 − x²),  |x| < 1.

  THE RELATIONSHIP TO ARC SINE:

    arccos x + arcsin x = π/2, so differentiating gives:

      d/dx (arccos x) + d/dx (arcsin x) = 0.

    So d/dx(arccos x) = −d/dx(arcsin x) = −1/√(1 − x²).

    This identity provides an independent check of the sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. DERIVING THE FORMULA INVERSE TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE SETUP:

    Let y = arctan x. Then tan y = x, with y ∈ (−π/2, π/2).

  STEP 1 DIFFERENTIATE BOTH SIDES.

    d/dx (tan y) = d/dx (x).
    sec²y · dy/dx = 1.

  STEP 2 SOLVE FOR dy/dx.

    dy/dx = 1 / sec²y.

  STEP 3 REWRITE sec²y IN TERMS OF x.

    Use the identity sec²y = 1 + tan²y. Since tan y = x:

      sec²y = 1 + x².

  STEP 4 CONCLUDE.

    dy/dx = 1 / (1 + x²).

  THE RESULT:

    d/dx (arctan x) = 1 / (1 + x²),  x ∈ ℝ.

  WHY NO SQUARE ROOT SIGN AMBIGUITY:

    The identity sec²y = 1 + tan²y avoids a square root entirely. The
    denominator is 1 + x², which is always positive. So no range-based
    sign analysis is needed the formula is directly unambiguous.

  THE COMPARISON:

    arcsin/arccos: denominators √(1 − x²) need sign analysis.
    arctan/arccot: denominators 1 + x² no sign analysis needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. DERIVING THE FORMULA INVERSE COTANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE SETUP:

    Let y = arccot x. Then cot y = x, with y ∈ (0, π) (using the
    common convention).

  STEP 1 DIFFERENTIATE BOTH SIDES.

    d/dx (cot y) = d/dx (x).
    −csc²y · dy/dx = 1.

  STEP 2 SOLVE FOR dy/dx.

    dy/dx = −1 / csc²y.

  STEP 3 REWRITE csc²y IN TERMS OF x.

    Use csc²y = 1 + cot²y. Since cot y = x:

      csc²y = 1 + x².

  STEP 4 CONCLUDE.

    dy/dx = −1 / (1 + x²).

  THE RESULT:

    d/dx (arccot x) = −1 / (1 + x²),  x ∈ ℝ.

  THE CONVENTION CAVEAT:

    The definition and range of arccot vary by textbook:

    • Common calculus convention: arccot x ∈ (0, π), with
      d/dx(arccot x) = −1/(1 + x²).

    • Alternative convention (used by some software): arccot x ∈
      (−π/2, π/2], which gives a DIFFERENT derivative formula
      (sometimes +1/(1 + x²) on part of the domain).

    The formula −1/(1 + x²) is the one used in most calculus textbooks
    and in this topic.

  THE SIGN CHECK:

    arccot x + arctan x = π/2 (for x > 0, and appropriate adjustments
    for x < 0), so:
      d/dx (arccot x) + d/dx (arctan x) = 0.

    So d/dx(arccot x) = −d/dx(arctan x) = −1/(1 + x²). Confirms the
    sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. DERIVING THE FORMULA INVERSE SECANT AND COSECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The arcsec and arccsc formulas involve an absolute value and a square root, because the sign of the underlying trig function depends on which branch of the inverse we are on.

  INVERSE SECANT:

    Let y = arcsec x. Then sec y = x, with y ∈ [0, π/2) ∪ (π/2, π].

    Differentiate: sec y tan y · dy/dx = 1.

    So dy/dx = 1/(sec y tan y) = 1/(x · tan y).

    Using tan²y = sec²y − 1 = x² − 1, we get tan y = ±√(x² − 1).

    The sign of tan y depends on which branch of the range:
      • On [0, π/2) (x ≥ 1):  tan y ≥ 0.
      • On (π/2, π] (x ≤ −1): tan y ≤ 0.

    So tan y = (x/|x|) · √(x² − 1).

    Therefore:
      dy/dx = 1/(x · (x/|x|) · √(x² − 1)) = |x|/(x² · √(x² − 1)) = 1/(|x| √(x² − 1)).

    THE RESULT:

      d/dx (arcsec x) = 1 / (|x| √(x² − 1)),  |x| > 1.

  INVERSE COSECANT:

    Similar derivation (using csc y = x, d/dx(csc y) = −csc y cot y):

    THE RESULT:

      d/dx (arccsc x) = −1 / (|x| √(x² − 1)),  |x| > 1.

  WHY THE ABSOLUTE VALUE?

    Without the absolute value, the formula 1/(x√(x² − 1)) would be
    negative for x < −1 (since x is negative and √ is positive),
    which would be wrong the derivative of arcsec is POSITIVE on
    both branches of its domain. The |x| ensures the sign is always
    positive (for arcsec) or always negative (for arccsc), matching
    the actual derivative on both branches.

  THE DOMAIN RESTRICTION:

    arcsec and arccsc require |x| > 1 (because the radicand x² − 1
    must be positive, and the denominators x and √(x² − 1) must be
    nonzero). The formula is only valid on this domain.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE COMPLETE DERIVATIVE TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Function      Derivative                    Domain
  ──────────────┼─────────────────────────────┼─────────────────────
  arcsin x      1 / √(1 − x²)                 |x| < 1
  arccos x      −1 / √(1 − x²)                |x| < 1
  arctan x      1 / (1 + x²)                  all x
  arccot x      −1 / (1 + x²)                 all x
  arcsec x      1 / (|x| √(x² − 1))           |x| > 1
  arccsc x      −1 / (|x| √(x² − 1))          |x| > 1

  THE PAIRINGS:

    arcsin and arccos: same denominator, opposite signs.
    arctan and arccot: same denominator, opposite signs.
    arcsec and arccsc: same denominator, opposite signs.

    This pattern reflects the identities:
      arccos x = π/2 − arcsin x.
      arccot x = π/2 − arctan x (with appropriate conventions).
      arccsc x = π/2 − arcsec x (with appropriate conventions).

    Differentiating each identity gives the negative relationship.

  THE SYMMETRY:

    For each pair, the derivative of the "co-" function is the
    negative of the derivative of the un-prefixed function. This is
    a universal pattern in trigonometry (the "co-" prefix means
    "complementary angle").

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE CHAIN RULE WITH INVERSE TRIGONOMETRIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Most calculus problems involve an inner function u(x) inside the inverse trig function. The Chain Rule generalizes each formula.

  THE CHAIN RULE VERSIONS:

    d/dx [arcsin(u)] = u' / √(1 − u²).
    d/dx [arccos(u)] = −u' / √(1 − u²).
    d/dx [arctan(u)] = u' / (1 + u²).
    d/dx [arccot(u)] = −u' / (1 + u²).
    d/dx [arcsec(u)] = u' / (|u| √(u² − 1)).
    d/dx [arccsc(u)] = −u' / (|u| √(u² − 1)).

  THE PROCEDURE:

    Step 1: Identify the inverse trig function and the inner function u.
    Step 2: Differentiate u to get u'.
    Step 3: Apply the base formula with u substituted for x.
    Step 4: Multiply by u'.

  THE COMMON PATTERN:

    Every formula has the form:

      (base derivative evaluated at u) × (u').

    The base derivative is the formula from §10 with x replaced by u.
    The u' factor comes from the Chain Rule.

  THE MOST COMMON ERROR:

    Forgetting the u' factor. For arcsin(3x), the derivative is
    3/√(1 − 9x²), NOT 1/√(1 − 9x²). The 3 is u' and must be included.

  THE DOMAIN OF VALIDITY:

    The domain of the chain rule version requires u in the domain of
    the base function:
      • |u| < 1 for arcsin(u) and arccos(u).
      • u ∈ ℝ for arctan(u) and arccot(u).
      • |u| > 1 for arcsec(u) and arccsc(u).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 1 d/dx[arcsin(3x)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A direct Chain Rule application.

  THE FUNCTION: y = arcsin(3x).

  STEP 1 IDENTIFY u.

    u = 3x.

  STEP 2 DIFFERENTIATE u.

    u' = 3.

  STEP 3 APPLY THE BASE FORMULA.

    d/dx[arcsin(u)] = u' / √(1 − u²) = 3 / √(1 − (3x)²) = 3 / √(1 − 9x²).

  STEP 4 STATE THE RESULT.

    y' = 3 / √(1 − 9x²),  |3x| < 1, i.e., |x| < 1/3.

  THE DOMAIN NOTE:

    The formula is valid for |3x| < 1, i.e., |x| < 1/3. At x = ±1/3,
    the radicand 1 − 9x² is zero, and the derivative is undefined
    (vertical tangent).

  THE COMMON ERROR:

    Forgetting the 3. The answer 1/√(1 − 9x²) is WRONG; it omits the
    u' factor from the Chain Rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 2 d/dx[arccos(2x)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Chain Rule application with the negative sign.

  THE FUNCTION: y = arccos(2x).

  STEP 1 IDENTIFY u.

    u = 2x.

  STEP 2 DIFFERENTIATE u.

    u' = 2.

  STEP 3 APPLY THE BASE FORMULA.

    d/dx[arccos(u)] = −u' / √(1 − u²) = −2 / √(1 − (2x)²) = −2 / √(1 − 4x²).

  STEP 4 STATE THE RESULT.

    y' = −2 / √(1 − 4x²),  |2x| < 1, i.e., |x| < 1/2.

  THE DOMAIN NOTE:

    Valid for |x| < 1/2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 3 d/dx[arctan(5x²)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Chain Rule application with a polynomial inner function.

  THE FUNCTION: y = arctan(5x²).

  STEP 1 IDENTIFY u.

    u = 5x².

  STEP 2 DIFFERENTIATE u.

    u' = 10x.

  STEP 3 APPLY THE BASE FORMULA.

    d/dx[arctan(u)] = u' / (1 + u²) = 10x / (1 + (5x²)²) = 10x / (1 + 25x⁴).

  STEP 4 STATE THE RESULT.

    y' = 10x / (1 + 25x⁴),  all x.

  THE DOMAIN NOTE:

    arctan is defined for all real x, and 1 + 25x⁴ > 0 for all x, so
    the formula is valid for all real x.

  THE INTERESTING OBSERVATION:

    The derivative is an odd function (10x is odd, 1 + 25x⁴ is even).
    This reflects the fact that arctan(5x²) is an even function (its
    derivative is odd). The symmetry is expected: even functions have
    odd derivatives.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE 4 d/dx[arccot(4x)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Chain Rule application with the negative sign for the "co-" function.

  THE FUNCTION: y = arccot(4x).

  STEP 1 IDENTIFY u.

    u = 4x.

  STEP 2 DIFFERENTIATE u.

    u' = 4.

  STEP 3 APPLY THE BASE FORMULA.

    d/dx[arccot(u)] = −u' / (1 + u²) = −4 / (1 + (4x)²) = −4 / (1 + 16x²).

  STEP 4 STATE THE RESULT.

    y' = −4 / (1 + 16x²),  all x.

  THE DOMAIN NOTE:

    arccot is defined for all real x (under the standard convention),
    and 1 + 16x² > 0 always.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WORKED EXAMPLE 5 d/dx[arcsec(3x)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Chain Rule application with the absolute value in the arcsec formula.

  THE FUNCTION: y = arcsec(3x).

  STEP 1 IDENTIFY u.

    u = 3x.

  STEP 2 DIFFERENTIATE u.

    u' = 3.

  STEP 3 APPLY THE BASE FORMULA.

    d/dx[arcsec(u)] = u' / (|u| √(u² − 1)) = 3 / (|3x| √((3x)² − 1)) = 3 / (|3x| √(9x² − 1)).

  STEP 4 SIMPLIFY.

    |3x| = 3|x|. So:

      y' = 3 / (3|x| √(9x² − 1)) = 1 / (|x| √(9x² − 1)).

  STEP 5 STATE THE RESULT.

    y' = 1 / (|x| √(9x² − 1)),  |3x| > 1, i.e., |x| > 1/3.

  THE DOMAIN NOTE:

    Valid for |x| > 1/3 (so that 9x² − 1 > 0 and the denominator is
    well-defined).

  WHY THE ABSOLUTE VALUE MATTERS:

    Without the |x|, the formula 1/(x√(9x² − 1)) would be negative for
    x < −1/3 (since x is negative). But the derivative of arcsec is
    positive on both branches of its domain, so the |x| is required to
    keep the derivative positive.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. WORKED EXAMPLE 6 d/dx[arccsc(2x)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The mirror image of Example 5, with a negative sign.

  THE FUNCTION: y = arccsc(2x).

  STEP 1 IDENTIFY u.

    u = 2x.

  STEP 2 DIFFERENTIATE u.

    u' = 2.

  STEP 3 APPLY THE BASE FORMULA.

    d/dx[arccsc(u)] = −u' / (|u| √(u² − 1)) = −2 / (|2x| √(4x² − 1)).

  STEP 4 SIMPLIFY.

    |2x| = 2|x|. So:

      y' = −2 / (2|x| √(4x² − 1)) = −1 / (|x| √(4x² − 1)).

  STEP 5 STATE THE RESULT.

    y' = −1 / (|x| √(4x² − 1)),  |2x| > 1, i.e., |x| > 1/2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. WORKED EXAMPLE 7 d/dx[arcsin(x²)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Chain Rule application with a polynomial inner function.

  THE FUNCTION: y = arcsin(x²).

  STEP 1 IDENTIFY u.

    u = x².

  STEP 2 DIFFERENTIATE u.

    u' = 2x.

  STEP 3 APPLY THE BASE FORMULA.

    d/dx[arcsin(u)] = u' / √(1 − u²) = 2x / √(1 − (x²)²) = 2x / √(1 − x⁴).

  STEP 4 STATE THE RESULT.

    y' = 2x / √(1 − x⁴),  |x²| < 1, i.e., |x| < 1.

  THE DOMAIN NOTE:

    Valid for |x²| < 1, which for real x means |x| < 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WORKED EXAMPLE 8 d/dx[arctan(√x)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Chain Rule application with a radical inner function.

  THE FUNCTION: y = arctan(√x).

  STEP 1 IDENTIFY u.

    u = √x.

  STEP 2 DIFFERENTIATE u.

    u' = 1 / (2√x).

  STEP 3 APPLY THE BASE FORMULA.

    d/dx[arctan(u)] = u' / (1 + u²) = [1/(2√x)] / (1 + (√x)²) = [1/(2√x)] / (1 + x).

  STEP 4 SIMPLIFY.

    y' = 1 / (2√x (1 + x)).

  STEP 5 STATE THE RESULT.

    y' = 1 / (2√x(1 + x)),  x > 0.

  THE DOMAIN NOTE:

    √x requires x > 0 for the derivative to be defined (x = 0 gives
    √x = 0, making the denominator 0). So the domain is x > 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WORKED EXAMPLE 9 d/dx[x · arctan(x)] (PRODUCT RULE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Product Rule application where one factor is an inverse trig function.

  THE FUNCTION: y = x · arctan(x).

  STEP 1 APPLY THE PRODUCT RULE.

    (uv)' = u'v + uv', with u = x and v = arctan(x).

  STEP 2 DIFFERENTIATE EACH FACTOR.

    u' = 1.
    v' = 1 / (1 + x²).

  STEP 3 SUBSTITUTE.

    y' = 1 · arctan(x) + x · 1/(1 + x²) = arctan(x) + x / (1 + x²).

  STEP 4 STATE THE RESULT.

    y' = arctan(x) + x / (1 + x²),  all x.

  THE STRUCTURE:

    The answer is a SUM of two terms: the derivative of the first
    factor times the second, plus the first factor times the
    derivative of the second. The arctan derivative appears in the
    second term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. WORKED EXAMPLE 10 d/dx[arcsin(x) / x] (QUOTIENT RULE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Quotient Rule application.

  THE FUNCTION: y = arcsin(x) / x.

  STEP 1 APPLY THE QUOTIENT RULE.

    (u/v)' = (u'v − uv')/v², with u = arcsin(x) and v = x.

  STEP 2 DIFFERENTIATE EACH PART.

    u' = 1 / √(1 − x²).
    v' = 1.

  STEP 3 SUBSTITUTE.

    y' = [ (1/√(1 − x²)) · x − arcsin(x) · 1 ] / x²
       = [ x/√(1 − x²) − arcsin(x) ] / x².

  STEP 4 STATE THE RESULT.

    y' = [ x/√(1 − x²) − arcsin(x) ] / x²,  0 < |x| < 1.

  THE DOMAIN NOTE:

    x ≠ 0 (denominator), and |x| < 1 (arcsin domain). So the domain
    of the derivative is 0 < |x| < 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. THE GENERAL METHOD IMPLICIT DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

All six inverse trig derivatives are derived by the same five-step method. If you forget a formula, you can always re-derive it.

  THE FIVE-STEP METHOD:

    Step 1: Write the equation y = (inverse trig function)(x).
    Step 2: Rewrite as the corresponding trig equation: trig(y) = x.
    Step 3: Differentiate both sides with respect to x (using the
            Chain Rule on the left).
    Step 4: Solve for dy/dx.
    Step 5: Use a Pythagorean identity to rewrite trig(y) in terms of
            x, and use the RANGE of the inverse function to determine
            the sign.

  THE SPECIFIC APPLICATIONS:

    For arcsin x: sin y = x ⇒ cos y · y' = 1 ⇒ y' = 1/cos y. Since
      y ∈ [−π/2, π/2], cos y ≥ 0, so cos y = √(1 − x²).

    For arccos x: cos y = x ⇒ −sin y · y' = 1 ⇒ y' = −1/sin y. Since
      y ∈ [0, π], sin y ≥ 0, so sin y = √(1 − x²).

    For arctan x: tan y = x ⇒ sec²y · y' = 1 ⇒ y' = 1/sec²y. Using
      sec²y = 1 + tan²y = 1 + x².

    For arccot x: cot y = x ⇒ −csc²y · y' = 1 ⇒ y' = −1/csc²y. Using
      csc²y = 1 + cot²y = 1 + x².

    For arcsec x: sec y = x ⇒ sec y tan y · y' = 1 ⇒ y' = 1/(sec y tan y).
      Using tan²y = sec²y − 1 = x² − 1, tan y = ±√(x² − 1). The
      sign depends on the branch, leading to |x| in the denominator.

    For arccsc x: csc y = x ⇒ −csc y cot y · y' = 1 ⇒
      y' = −1/(csc y cot y). Similar analysis leads to the |x|
      formula with a minus sign.

  WHY THIS METHOD IS IMPORTANT:

    If you forget a formula in an exam, you can reconstruct it in
    seconds by this method. The only tricky part is the range step,
    which determines the sign of the square root. Once you remember
    the five-step structure, you can derive any of the six formulas
    on demand.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. DOMAIN RESTRICTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The domain of each derivative formula is restricted by the requirements of the square root and the denominator.

  ARC SINE AND ARC COSINE:

    The denominator √(1 − x²) requires 1 − x² > 0, i.e., |x| < 1.

    So the derivative formulas 1/√(1 − x²) and −1/√(1 − x²) are
    valid only for |x| < 1. At x = ±1, the denominator vanishes
    (the derivative is undefined a vertical tangent).

  ARC TANGENT AND ARC COTANGENT:

    The denominator 1 + x² is positive for all real x.

    So the derivative formulas 1/(1 + x²) and −1/(1 + x²) are valid
    for all x ∈ ℝ.

  ARC SECANT AND ARC COSECANT:

    The denominator |x| √(x² − 1) requires:
      • x ≠ 0 (for the |x| factor to be in the denominator).
      • x² − 1 > 0, i.e., |x| > 1 (for the square root to be real).

    So the derivative formulas are valid for |x| > 1. At x = ±1, the
    square root vanishes (the derivative is undefined).

  THE CHAIN RULE VERSIONS:

    For u(x), the domain of the derivative additionally requires u to
    be in the domain of the corresponding base function:
      • arcsin(u), arccos(u): |u| < 1.
      • arctan(u), arccot(u): u ∈ ℝ.
      • arcsec(u), arccsc(u): |u| > 1.

    And the derivative of the inner function u' must exist.

  WHY DOMAIN RESTRICTIONS MATTER:

    When differentiating an inverse trig expression, the answer is only
    valid on the domain where the expression is differentiable. In
    particular, at points where the inner function crosses the boundary
    of the domain (e.g., u = ±1 for arcsin(u)), the derivative has a
    vertical tangent and the formula fails. Students often forget to
    check the domain, leading to answers that apply only on part of
    the given interval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. CONNECTION TO INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse trig derivatives are the reverse of the standard integration formulas. Recognizing the derivative patterns is essential for integration.

  THE STANDARD ANTIDERIVATIVES:

    ∫ 1/√(1 − x²) dx = arcsin x + C.
    ∫ 1/(1 + x²) dx  = arctan x + C.
    ∫ −1/√(1 − x²) dx = arccos x + C.
    ∫ −1/(1 + x²) dx  = arccot x + C.

  THE RECOGNITION PATTERNS:

    When you see ∫ 1/√(1 − u²) du → arcsin(u).
    When you see ∫ 1/(1 + u²) du  → arctan(u).

    These are the two most commonly used patterns in integration
    involving inverse trig functions.

  THE TRIGONOMETRIC SUBSTITUTION CONNECTION:

    Trigonometric substitution uses these derivatives in reverse:

    • ∫ √(a² − x²) dx: substitute x = a sin θ, dx = a cos θ dθ,
      and the integrand simplifies via the identity cos²θ = 1 − sin²θ.
      The resulting integral involves θ = arcsin(x/a), whose derivative
      is the integrand's inverse.

    • ∫ √(a² + x²) dx: substitute x = a tan θ, dx = a sec²θ dθ, and
      use sec²θ = 1 + tan²θ. The resulting integral involves
      θ = arctan(x/a).

    • ∫ √(x² − a²) dx: substitute x = a sec θ, dx = a sec θ tan θ dθ,
      and use tan²θ = sec²θ − 1. The resulting integral involves
      θ = arcsec(x/a).

  THE CONNECTION TO DIFFERENTIAL EQUATIONS:

    The differential equation y' = 1/(1 + x²) has the general solution
    y = arctan(x) + C. These inverse trig functions appear as solutions
    to first-order ODEs and in oscillatory systems.

  THE PRACTICAL SIGNIFICANCE:

    The derivatives of inverse trig functions are the "fingerprints"
    that identify antiderivatives of certain algebraic expressions.
    Recognizing these fingerprints is one of the key skills in
    integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Forgetting the Chain Rule factor u'.
    The most common error. For arcsin(3x), the derivative is
    3/√(1 − 9x²), NOT 1/√(1 − 9x²). Always multiply by u'.

  MISTAKE 2: Forgetting the negative sign for arccos and arccot.
    d/dx(arccos x) = −1/√(1 − x²), NOT +1/√(1 − x²).
    d/dx(arccot x) = −1/(1 + x²), NOT +1/(1 + x²).
    The "co-" prefix signals the negative derivative.

  MISTAKE 3: Forgetting the absolute value in arcsec/arccsc.
    The correct formula is 1/(|x| √(x² − 1)), NOT 1/(x √(x² − 1)).
    Without the |x|, the sign would be wrong for x < −1.

  MISTAKE 4: Confusing arcsin x with csc x.
    arcsin x = inverse sine (returns an angle).
    csc x = 1/sin x = reciprocal sine (returns a ratio).
    These are completely different functions.

  MISTAKE 5: Confusing arcsin x with 1/sin x.
    arcsin x ≠ 1/sin x. The notation sin⁻¹x means arcsin x (inverse),
    NOT 1/sin x (which is csc x). This is a very common notational
    confusion.

  MISTAKE 6: Wrong sign in the Chain Rule application.
    When u is negative (e.g., u = −3x), u' = −3, so the derivative of
    arcsin(−3x) is −3/√(1 − 9x²). Do not forget the sign of u'.

  MISTAKE 7: Not simplifying the denominator.
    For arcsin(3x), the denominator is √(1 − (3x)²) = √(1 − 9x²),
    NOT √(1 − 3x²). Be careful with the squaring.

  MISTAKE 8: Forgetting that the square root is positive.
    In the derivation, cos y = +√(1 − x²) (not ±) for arcsin because
    cos y ≥ 0 on [−π/2, π/2]. If you forget the range step, you might
    get the wrong sign.

  MISTAKE 9: Applying the formula outside its domain.
    arcsin and arccos derivatives require |x| < 1. arcsec and arccsc
    require |x| > 1. Applying the formula outside the domain is
    meaningless.

  MISTAKE 10: Confusing the arccot derivative conventions.
    The derivative of arccot x depends on the convention used for the
    range of arccot. In most calculus textbooks, d/dx(arccot x) =
    −1/(1 + x²) with range (0, π). Some software uses a different
    convention with a different derivative formula. Check the
    convention in your course.

  MISTAKE 11: Not using the Product Rule when multiplying.
    For y = x · arcsin x, you must use the Product Rule. The answer
    is arcsin x + x/√(1 − x²), NOT just 1/√(1 − x²).

  MISTAKE 12: Not using the Quotient Rule when dividing.
    For y = arcsin(x)/x, you must use the Quotient Rule. The answer
    involves both arcsin(x) and 1/√(1 − x²).

  MISTAKE 13: Forgetting the negative sign in the arccot derivation.
    The derivative of cot y is −csc²y (with a minus sign), so the
    derivative of arccot x is −1/(1 + x²). Forgetting this minus sign
    gives the wrong answer.

  MISTAKE 14: Misapplying the Pythagorean identity.
    For arcsin, cos²y = 1 − sin²y = 1 − x². For arctan, sec²y = 1 + tan²y
    = 1 + x². Do not mix up the identities (sin² + cos² = 1 vs.
    1 + tan² = sec²).

  MISTAKE 15: Forgetting to check the domain of the composite function.
    For arcsin(√x), the domain requires √x < 1 (i.e., x < 1) AND x ≥ 0
    (for √x to be real). The derivative is valid only on [0, 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE SIX BASE FORMULAS
    d/dx (arcsin x)  = 1 / √(1 − x²),      |x| < 1.
    d/dx (arccos x)  = −1 / √(1 − x²),     |x| < 1.
    d/dx (arctan x)  = 1 / (1 + x²),       all x.
    d/dx (arccot x)  = −1 / (1 + x²),      all x.
    d/dx (arcsec x)  = 1 / (|x| √(x² − 1)), |x| > 1.
    d/dx (arccsc x)  = −1 / (|x| √(x² − 1)), |x| > 1.

  THE CHAIN RULE VERSIONS
    d/dx [arcsin(u)] = u' / √(1 − u²).
    d/dx [arccos(u)] = −u' / √(1 − u²).
    d/dx [arctan(u)] = u' / (1 + u²).
    d/dx [arccot(u)] = −u' / (1 + u²).
    d/dx [arcsec(u)] = u' / (|u| √(u² − 1)).
    d/dx [arccsc(u)] = −u' / (|u| √(u² − 1)).

  THE MEMORY PATTERNS
    arcsin, arctan:  positive derivative.
    arccos, arccot:  negative derivative.
    arcsec, arccsc:  |x| in the denominator, √(x² − 1) under the
                     square root, with arcsec positive and arccsc
                     negative.

  THE PAIRING SYMMETRY
    For each "co-" function, the derivative is the negative of the
    un-prefixed function's derivative:
      arccos' = −arcsin'.
      arccot' = −arctan'.
      arccsc' = −arcsec'.

  THE DOMAIN RESTRICTIONS
    arcsin, arccos:  |x| < 1 (1 − x² > 0).
    arctan, arccot:  all x (1 + x² > 0).
    arcsec, arccsc:  |x| > 1 (x² − 1 > 0).

  THE FIVE-STEP DERIVATION METHOD
    1. Write y = inverse trig function of x.
    2. Rewrite as trig(y) = x.
    3. Differentiate both sides (implicit differentiation).
    4. Solve for dy/dx.
    5. Use the Pythagorean identity and the RANGE to convert trig(y)
       to ±√(...) with the correct sign.

  THE INTEGRATION CONNECTION
    ∫ 1/√(1 − x²) dx = arcsin x + C.
    ∫ 1/(1 + x²) dx  = arctan x + C.
    These are the reverse of the differentiation formulas, used in
    trigonometric substitution.

  THE WORKED EXAMPLES (summary)
    arcsin(3x):      3/√(1 − 9x²).
    arccos(2x):      −2/√(1 − 4x²).
    arctan(5x²):     10x/(1 + 25x⁴).
    arccot(4x):      −4/(1 + 16x²).
    arcsec(3x):      3/(|3x| √(9x² − 1)) = 1/(|x| √(9x² − 1)).
    arccsc(2x):      −2/(|2x| √(4x² − 1)) = −1/(|x| √(4x² − 1)).
    arcsin(x²):      2x/√(1 − x⁴).
    arctan(√x):      1/(2√x(1 + x)).
    x · arctan x:    arctan x + x/(1 + x²).
    arcsin(x)/x:     [x/√(1 − x²) − arcsin(x)]/x².

  COMMON ERRORS
    Forgetting the u' Chain Rule factor.
    Forgetting the negative sign for arccos/arccot.
    Forgetting the absolute value in arcsec/arccsc.
    Confusing arcsin x with csc x or 1/sin x.
    Wrong sign in u' when u is negative.
    Not squaring correctly in the denominator (√(1 − (3x)²) = √(1 − 9x²)).
    Applying the formula outside its domain.
    Not using the Product/Quotient Rule when appropriate.
    Confusing the arccot convention.
    Misapplying the Pythagorean identities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The derivatives of inverse trigonometric functions are algebraic
  expressions derived by implicit differentiation of the equivalent
  trigonometric equations. They are the "fingerprints" that appear as
  antiderivatives in integration and trigonometric substitution, and
  they are essential for differentiating composite expressions
  involving arcsin, arccos, arctan, arccot, arcsec, and arccsc.

The five operational truths:

  1. The derivatives are algebraic, not trigonometric.
       Despite starting from trigonometric functions, the final
       derivatives contain only √(1 − x²) or (1 + x²) in the
       denominator. This algebraic form is what makes them useful as
       antiderivatives in integration.

  2. The Chain Rule is always needed.
       For any inverse trig function of an inner function u(x), the
       derivative is (base formula evaluated at u) × u'. Forgetting
       the u' factor is the most common error in practice.

  3. The "co-" prefix gives the negative derivative.
       arccos' = −arcsin', arccot' = −arctan', arccsc' = −arcsec'.
       This reflects the identities (arccos x = π/2 − arcsin x, etc.)
       and is a universal pattern in trigonometry.

  4. The range of each inverse function determines the sign.
       After implicit differentiation, you get ±√(...) when converting
       from trig(y) to an algebraic expression in x. The range of the
       inverse function (e.g., [−π/2, π/2] for arcsin, [0, π] for
       arccos) determines which sign is correct. For arcsec/arccsc,
       the range spans both positive and negative x, so the absolute
       value |x| is needed in the formula.

  5. The domain restrictions matter.
       arcsin and arccos require |x| < 1; arcsec and arccsc require
       |x| > 1; arctan and arccot are defined for all x. Applying a
       formula outside its domain is meaningless. Always check the
       domain when differentiating an inverse trig expression.

The connection to the rest of calculus:

  The chain of implications is:

    Trigonometric functions  →  Inverse trigonometric functions.
    Implicit differentiation  →  Derivatives of inverse trig functions.
    The range step  →  Correct sign of the square root.
    The Chain Rule  →  Derivatives of compositions with inverse trig.
    Integration  →  Reverse recognition of the derivative patterns.
    Trigonometric substitution  →  Standard integrals involving
                                   √(a² − x²), √(a² + x²), √(x² − a²).
    Differential equations  →  Solutions involving inverse trig
                               functions.

  The topic connects to:

    • Differentiation rules: implicit differentiation and the Chain
      Rule are the main tools for deriving these formulas.

    • Trigonometric identities: Pythagorean identities (sin² + cos² = 1,
      1 + tan² = sec², etc.) are used to convert trig(y) to algebraic
      expressions in x.

    • The range of inverse functions: the sign of the square root is
      determined by the range of each inverse trig function.

    • Integration: the derivatives are the reverse of standard
      antiderivatives (arcsin, arctan, etc.).

    • Trigonometric substitution: the derivatives identify the
      antiderivatives that appear in integrals involving
      √(a² − x²), √(a² + x²), √(x² − a²).

    • Differential equations: inverse trig functions appear as
      solutions to first-order ODEs (e.g., y' = 1/(1 + x²) has
      solution y = arctan x + C).

  The single most important formula:
    d/dx(arcsin x) = 1/√(1 − x²).
    d/dx(arccos x) = −1/√(1 − x²).
    d/dx(arctan x) = 1/(1 + x²).
    (And the Chain Rule versions: multiply by u'.)

  The single most important discipline:
    Identify the inverse trig function, identify the inner function u,
    apply the base formula evaluated at u, and multiply by u'. Check
    the domain (|u| < 1 for arcsin/arccos, |u| > 1 for arcsec/arccsc).
    Remember the "co-" prefix gives the negative derivative. Every
    inverse trig derivative problem reduces to this sequence, and
    every common error is a failure to follow it.
  `,
  examples: [
    "d/dx (arcsin x) = 1/√(1 − x²), |x| < 1",
    "d/dx (arccos x) = −1/√(1 − x²), |x| < 1",
    "d/dx (arctan x) = 1/(1 + x²), all x",
    "d/dx (arccot x) = −1/(1 + x²), all x",
    "d/dx (arcsec x) = 1/(|x| √(x² − 1)), |x| > 1",
    "d/dx (arccsc x) = −1/(|x| √(x² − 1)), |x| > 1",
    "d/dx (arcsin(3x)) = 3/√(1 − 9x²), |x| < 1/3",
    "d/dx (arccos(2x)) = −2/√(1 − 4x²), |x| < 1/2",
    "d/dx (arctan(5x²)) = 10x/(1 + 25x⁴), all x",
    "d/dx (arccot(4x)) = −4/(1 + 16x²), all x",
    "d/dx (arcsec(3x)) = 3/(|3x| √(9x² − 1)) = 1/(|x| √(9x² − 1)), |x| > 1/3",
    "d/dx (arccsc(2x)) = −2/(|2x| √(4x² − 1)) = −1/(|x| √(4x² − 1)), |x| > 1/2",
    "d/dx (arcsin(x²)) = 2x/√(1 − x⁴), |x| < 1",
    "d/dx (arctan(√x)) = 1/(2√x(1 + x)), x > 0",
    "d/dx (x · arctan x) = arctan x + x/(1 + x²) (Product Rule)",
    "d/dx (arcsin(x)/x) = [x/√(1 − x²) − arcsin(x)]/x² (Quotient Rule), 0 < |x| < 1",
    "The derivation: y = arcsin x ⇒ sin y = x ⇒ cos y · y' = 1 ⇒ y' = 1/cos y = 1/√(1 − x²) using range [−π/2, π/2] to choose positive root",
    "The derivation: y = arccos x ⇒ cos y = x ⇒ −sin y · y' = 1 ⇒ y' = −1/sin y = −1/√(1 − x²) using range [0, π] to choose positive root",
    "The derivation: y = arctan x ⇒ tan y = x ⇒ sec²y · y' = 1 ⇒ y' = 1/sec²y = 1/(1 + tan²y) = 1/(1 + x²)",
    "The derivation: y = arccot x ⇒ cot y = x ⇒ −csc²y · y' = 1 ⇒ y' = −1/csc²y = −1/(1 + cot²y) = −1/(1 + x²)",
    "The derivation: y = arcsec x ⇒ sec y tan y · y' = 1 ⇒ y' = 1/(sec y tan y) = 1/(x · tan y); using tan y = ±√(x² − 1) with branch-dependent sign and |x| to handle both branches",
    "The range step: arcsin y ∈ [−π/2, π/2] ⇒ cos y ≥ 0 ⇒ positive root; arccos y ∈ [0, π] ⇒ sin y ≥ 0 ⇒ positive root; arctan y ∈ (−π/2, π/2) ⇒ sec y > 0",
    "The domain restrictions: arcsin/arccos require |x| < 1; arcsec/arccsc require |x| > 1; arctan/arccot valid for all x",
    "The integration connection: ∫ 1/√(1 − x²) dx = arcsin x + C; ∫ 1/(1 + x²) dx = arctan x + C reverse of the derivative formulas",
    "Trigonometric substitution: √(a² − x²) → x = a sin θ; √(a² + x²) → x = a tan θ; √(x² − a²) → x = a sec θ",
    "Common error: forgetting the u' Chain Rule factor arcsin(3x)' = 3/√(1 − 9x²), NOT 1/√(1 − 9x²)",
    "Common error: forgetting the negative sign for arccos and arccot d/dx(arccos x) = −1/√(1 − x²), not +",
    "Common error: forgetting the absolute value in arcsec/arccsc the correct formula is 1/(|x|√(x² − 1))",
    "Common error: confusing arcsin x with csc x or 1/sin x arcsin is the inverse (returns angle), csc is the reciprocal (returns ratio)",
    "Common error: forgetting to square correctly √(1 − (3x)²) = √(1 − 9x²), not √(1 − 3x²)",
    "Common error: applying the formula outside the domain arcsin' requires |x| < 1, arcsec' requires |x| > 1",
    "Common error: forgetting the negative sign in the arccot derivation cot' = −csc², so arccot' = −1/(1 + x²)",
  ],
};

export default topic;