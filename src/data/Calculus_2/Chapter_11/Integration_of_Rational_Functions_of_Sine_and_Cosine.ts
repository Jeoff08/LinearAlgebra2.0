// filename: integration-of-rational-functions-calculus.ts

const topic = {
  id: "integration-of-rational-functions-calculus",
  title: "Integration of Rational Functions A Calculus Perspective",
  summary:
    "A rational function P(x)/Q(x) is integrated by a systematic procedure: polynomial division for improper fractions, u-substitution when the numerator resembles the derivative of the denominator, partial fractions for proper fractions with factorable denominators (covering distinct linear, repeated linear, distinct irreducible quadratic, and repeated irreducible quadratic factors), completing the square and the arctangent form for irreducible quadratics, and trigonometric substitution when radicals appear. In calculus, this is the complete algorithm for integrating every rational function the algebraic analogue of the FTC applied after algebraic decomposition. This treatment develops the decision tree, all four partial-fraction cases, the standard integrals (ln, arctan), the reduction of improper fractions, the connection to the logarithmic derivative, and the standard pitfalls.",
  details: `
A rational function is a quotient of two polynomials:

  f(x) = P(x)/Q(x),   Q(x) ≠ 0.

There is no single differentiation-style rule for integrating rational functions. Instead, integration of rational functions is a *decision procedure*: based on the degrees of P and Q and the factorization of Q, choose one of a small set of techniques polynomial division, u-substitution, partial fractions, completing the square, or trigonometric substitution and apply it. The integration of any rational function reduces, after the appropriate algebraic preprocessing, to one or more of the four standard integrals:

  ∫ dx/x = ln|x| + C
  ∫ dx/(x − a) = ln|x − a| + C
  ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C
  ∫ f'(x)/f(x) dx = ln|f(x)| + C

  • Proper vs improper:   deg P < deg Q → proper;  deg P ≥ deg Q → improper.
  • Improper:            polynomial division first, then integrate the remainder.
  • Proper, factorable:  partial fractions.
  • Proper, quadratic:   completing the square → arctan form.
  • Derivative match:    if P is a multiple of Q', use u = Q.
  • The four PF cases:   distinct linear, repeated linear, distinct irreducible
                         quadratic, repeated irreducible quadratic.
  • Standard integrals:  ln|x − a|,  (1/a) arctan(x/a),  ln|f(x)|.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DECISION TREE THE COMPLETE ALGORITHM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given ∫ P(x)/Q(x) dx, follow this procedure:

  STEP 1 Check degrees.
    If deg P ≥ deg Q, perform polynomial division:
      P/Q = S(x) + R(x)/Q(x),  deg R < deg Q.
    Integrate S(x) directly; handle R/Q as a proper fraction.

  STEP 2 Check for a derivative match.
    If P(x) is a constant multiple of Q'(x), use u = Q(x):
      ∫ Q'(x)/Q(x) dx = ln|Q(x)| + C.
    (If P is a linear combination of Q' and a constant, split the numerator
    as (a Q' + b) and integrate each part.)

  STEP 3 Factor the denominator.
    Write Q(x) as a product of linear factors (x − r)^m and irreducible
    quadratic factors (x² + bx + c)^n, with x² + bx + c having no real roots.

  STEP 4 Partial fractions.
    Decompose R/Q into a sum of simple fractions according to the four cases.

  STEP 5 Integrate each simple fraction using the standard integrals.

The decision tree is the complete algorithm: every rational function is integrated by this procedure, and every step reduces the problem to one of the four standard integrals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. IMPROPER RATIONAL FUNCTIONS POLYNOMIAL DIVISION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When deg P ≥ deg Q, divide P by Q:

  P(x) = S(x) Q(x) + R(x),   deg R < deg Q.

Then

  ∫ P(x)/Q(x) dx = ∫ S(x) dx + ∫ R(x)/Q(x) dx.

The first integral is a polynomial integral. The second is a proper rational function, handled by partial fractions or the standard integrals.

Worked example ∫ (x² + 1)/(x − 1) dx:

  Divide: x² + 1 = (x − 1)(x + 1) + 2.
  So (x² + 1)/(x − 1) = x + 1 + 2/(x − 1).
  ∫ (x + 1 + 2/(x − 1)) dx = x²/2 + x + 2 ln|x − 1| + C.

Worked example ∫ x³/(x² + 1) dx:

  Divide: x³ = x(x² + 1) − x.
  So x³/(x² + 1) = x − x/(x² + 1).
  ∫ x dx − ∫ x/(x² + 1) dx = x²/2 − (1/2) ln(x² + 1) + C.
  (The second integral is u = x² + 1, du = 2x dx.)

Worked example ∫ (x³ + 1)/(x² − 1) dx:

  Divide: x³ + 1 = x(x² − 1) + x + 1.
  So (x³ + 1)/(x² − 1) = x + (x + 1)/(x² − 1) = x + (x + 1)/[(x − 1)(x + 1)]
                       = x + 1/(x − 1).
  ∫ x dx + ∫ 1/(x − 1) dx = x²/2 + ln|x − 1| + C.

The division step is essential: integrating an improper fraction directly is rarely possible without the algebraic decomposition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE LOGARITHMIC DERIVATIVE u-SUBSTITUTION MATCH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The single most important pattern is

  ∫ Q'(x)/Q(x) dx = ln|Q(x)| + C.

This is the logarithmic derivative: the integrand is the derivative of a logarithm. Whenever the numerator is the derivative of the denominator (or a constant multiple of it), the integral is immediately a logarithm.

Worked example ∫ (2x + 3)/(x² + 3x + 7) dx:

  Q = x² + 3x + 7,  Q' = 2x + 3.  The numerator is exactly Q'.
  ∫ Q'/Q dx = ln|x² + 3x + 7| + C = ln(x² + 3x + 7) + C.
  (Since the quadratic is always positive discriminant 9 − 28 < 0.)

Worked example ∫ x/(x² + 1) dx:

  Q' = 2x,  numerator = x = Q'/2.
  ∫ x/(x² + 1) dx = (1/2) ∫ Q'/Q dx = (1/2) ln(x² + 1) + C.

Worked example ∫ 6x²/(2x³ + 5) dx:

  Q' = 6x²,  numerator = 6x².  Matches exactly.
  ∫ 6x²/(2x³ + 5) dx = ln|2x³ + 5| + C.

More generally, when P is a linear combination

  P = a Q' + b   (a, b constants),

split the numerator:

  ∫ (a Q' + b)/Q dx = a ln|Q| + b ∫ dx/Q.

The first part is the logarithm; the second part is handled by completing the square (if Q is a quadratic) or by partial fractions (if Q is a higher-degree polynomial).

Worked example ∫ (x + 1)/(x² + 1) dx:

  P = x + 1 = (1/2)(2x) + 1 = (1/2) Q' + 1.
  ∫ = (1/2) ln(x² + 1) + arctan x + C.

This splitting technique is the standard way to handle numerators that are "almost" the derivative of the denominator. After the split, one part becomes a logarithm and the other becomes an arctangent (or a partial-fraction problem).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PARTIAL FRACTIONS THE FOUR CASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a proper rational function R(x)/Q(x), factor Q into linear and irreducible quadratic factors. The partial-fraction decomposition has one of the following four forms, depending on the factors.

CASE 1 DISTINCT LINEAR FACTORS:

  If Q(x) = (x − r₁)(x − r₂)⋯(x − rₙ), then

    R(x)/Q(x) = A₁/(x − r₁) + A₂/(x − r₂) + ⋯ + Aₙ/(x − rₙ).

  Each term integrates to Aᵢ ln|x − rᵢ|.

Worked example ∫ 1/(x² − x − 6) dx:

  Q = (x − 3)(x + 2).
  1/[(x − 3)(x + 2)] = A/(x − 3) + B/(x + 2).
  1 = A(x + 2) + B(x − 3).
  x = 3: 1 = 5A ⇒ A = 1/5.
  x = −2: 1 = −5B ⇒ B = −1/5.
  ∫ = (1/5) ln|x − 3| − (1/5) ln|x + 2| + C = (1/5) ln|(x − 3)/(x + 2)| + C.

CASE 2 REPEATED LINEAR FACTORS:

  If Q(x) contains (x − r)^m, the decomposition contains

    A₁/(x − r) + A₂/(x − r)² + ⋯ + Aₘ/(x − r)^m.

  The terms integrate to A₁ ln|x − r| + A₂(−1)/(x − r) + ⋯ + Aₘ(−1/(m−1))/(x − r)^{m−1}.

Worked example ∫ 1/[x(x − 1)²] dx:

  Decomposition:  A/x + B/(x − 1) + C/(x − 1)².
  1 = A(x − 1)² + Bx(x − 1) + Cx.
  x = 0: 1 = A ⇒ A = 1.
  x = 1: 1 = C ⇒ C = 1.
  x = 2: 1 = A + 2B + 2C = 1 + 2B + 2 ⇒ 2B = −2 ⇒ B = −1.
  ∫ = ln|x| − ln|x − 1| − 1/(x − 1) + C = ln|x/(x − 1)| − 1/(x − 1) + C.

CASE 3 DISTINCT IRREDUCIBLE QUADRATIC FACTORS:

  If Q(x) contains an irreducible quadratic (x² + bx + c) (no real roots), the
  decomposition contains

    (Ax + B)/(x² + bx + c).

  After determining A and B, split the numerator as (A/2)(2x + b) + (B − Ab/2),
  integrate the first part as a logarithm and the second part as an arctangent
  (after completing the square).

Worked example ∫ (x + 3)/(x² + 4) dx:

  Q = x² + 4 is irreducible.
  Decomposition (no other factors):  (x + 3)/(x² + 4) = (Ax + B)/(x² + 4).
  So A = 1, B = 3.
  Split: x/(x² + 4) + 3/(x² + 4).
  ∫ x/(x² + 4) dx = (1/2) ln(x² + 4) + C.
  ∫ 3/(x² + 4) dx = (3/2) arctan(x/2) + C.
  Total: (1/2) ln(x² + 4) + (3/2) arctan(x/2) + C.

CASE 4 REPEATED IRREDUCIBLE QUADRATIC FACTORS:

  If Q(x) contains (x² + bx + c)^n, the decomposition contains

    (A₁x + B₁)/(x² + bx + c) + (A₂x + B₂)/(x² + bx + c)² + ⋯ + (Aₙx + Bₙ)/(x² + bx + c)^n.

  Each term is integrated by completing the square (for the (x² + bx + c) part)
  and by a reduction formula (for the higher powers). This is the most involved
  case, and it rarely appears in a first course beyond n = 2.

Worked example partial-fraction setup for 1/[(x − 1)(x² + 4)²]:

  Decomposition:
    A/(x − 1) + (Bx + C)/(x² + 4) + (Dx + E)/(x² + 4)².

The four cases cover every proper rational function. The decomposition is determined by solving for the unknown constants A, B, C, … by clearing denominators and matching coefficients (or by evaluating at the roots of the linear factors).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMPLETING THE SQUARE AND THE ARCTANGENT FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the denominator is an irreducible quadratic ax² + bx + c (a ≠ 0, discriminant b² − 4ac < 0), the standard approach is to complete the square:

  ax² + bx + c = a[(x + b/(2a))² + (c/a − b²/(4a²))].

Let u = x + b/(2a) and k² = c/a − b²/(4a²) > 0 (since the quadratic is irreducible, k² > 0). Then

  ax² + bx + c = a(u² + k²).

The integral ∫ dx/(ax² + bx + c) becomes (1/a) ∫ du/(u² + k²) = (1/(ak)) arctan(u/k) + C.

For a numerator of the form Ax + B, split:

  (Ax + B)/(ax² + bx + c) = (A/(2a)) · (2ax + b)/(ax² + bx + c) + [B − Ab/(2a)]/(ax² + bx + c).

The first term integrates to (A/(2a)) ln|ax² + bx + c|. The second term is the arctangent integral with the constant [B − Ab/(2a)].

Worked example ∫ 1/(x² + 4x + 8) dx:

  Complete the square: x² + 4x + 8 = (x + 2)² + 4.
  Let u = x + 2, du = dx:
    ∫ du/(u² + 4) = (1/2) arctan(u/2) + C = (1/2) arctan((x + 2)/2) + C.

Worked example ∫ (2x + 5)/(x² + 4x + 8) dx:

  Split: 2x + 5 = (2x + 4) + 1 = Q' + 1.
  ∫ (2x + 4)/(x² + 4x + 8) dx = ln(x² + 4x + 8) + C.
  ∫ 1/(x² + 4x + 8) dx = (1/2) arctan((x + 2)/2) + C.
  Total: ln(x² + 4x + 8) + (1/2) arctan((x + 2)/2) + C.

Worked example ∫ 1/(9x² + 4) dx:

  Factor out 9: (1/9) ∫ 1/(x² + 4/9) dx = (1/9) · (1/(2/3)) arctan(x/(2/3)) + C
             = (1/6) arctan(3x/2) + C.

Completing the square is the universal tool for irreducible quadratic denominators. It converts every such denominator into the arctangent form u² + k².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE STANDARD INTEGRALS THE FOUR BUILDING BLOCKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every rational-function integral reduces, after the decision tree and the algebraic preprocessing, to a linear combination of four standard forms:

  LOGARITHMIC (simple linear factor):
    ∫ dx/(x − a) = ln|x − a| + C.

  RECIPROCAL (special case):
    ∫ dx/x = ln|x| + C.

  ARCTANGENT (irreducible quadratic, already in standard form):
    ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C.

  LOGARITHMIC DERIVATIVE:
    ∫ f'(x)/f(x) dx = ln|f(x)| + C.

Every partial-fraction term is one of these (or a power of a linear factor, which integrates to a negative power, or a power of an irreducible quadratic, which integrates by a reduction formula to arctangent and rational terms). The integration of any rational function is therefore completely determined by these four formulas plus algebra.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. TRIGONOMETRIC SUBSTITUTION WHEN RADICALS APPEAR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Trigonometric substitution is used when the integrand involves a radical of the form √(a² − x²), √(x² + a²), or √(x² − a²), and the integrand is rational in x and the radical. This is technically outside the strict category of rational functions (the radical is not a polynomial), but it arises in practice when rational functions are composed with radicals.

  • √(a² − x²):  substitute x = a sin θ,  dx = a cos θ dθ.
  • √(x² + a²):  substitute x = a tan θ,  dx = a sec² θ dθ.
  • √(x² − a²):  substitute x = a sec θ,  dx = a sec θ tan θ dθ.

Trigonometric substitution is not part of the rational-function integration algorithm per se it is an additional technique for integrals that are rational in a radical. It is treated in a separate topic. The decision tree in §1 covers the strictly rational case.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Improper, polynomial division:

  ∫ (x² + 1)/(x − 1) dx = x²/2 + x + 2 ln|x − 1| + C.

Problem 2 Improper, division + u-substitution:

  ∫ x³/(x² + 1) dx = x²/2 − (1/2) ln(x² + 1) + C.

Problem 3 Proper, distinct linear factors:

  ∫ 1/(x² − x − 6) dx = (1/5) ln|(x − 3)/(x + 2)| + C.

Problem 4 Proper, repeated linear factors:

  ∫ 1/[x(x − 1)²] dx = ln|x/(x − 1)| − 1/(x − 1) + C.

Problem 5 Proper, irreducible quadratic:

  ∫ (x + 3)/(x² + 4) dx = (1/2) ln(x² + 4) + (3/2) arctan(x/2) + C.

Problem 6 Proper, completing the square:

  ∫ 1/(x² + 4x + 8) dx = (1/2) arctan((x + 2)/2) + C.

Problem 7 Derivative match:

  ∫ (2x + 3)/(x² + 3x + 7) dx = ln(x² + 3x + 7) + C.

Problem 8 Split numerator:

  ∫ (x + 1)/(x² + 1) dx = (1/2) ln(x² + 1) + arctan x + C.

Problem 9 Mixed (partial fractions with quadratic):

  ∫ (3x + 5)/[(x − 1)(x² + 4)] dx.

  Decomposition:  A/(x − 1) + (Bx + C)/(x² + 4).
  3x + 5 = A(x² + 4) + (Bx + C)(x − 1) = (A + B)x² + (−B + C)x + (4A − C).
  Match: A + B = 0, −B + C = 3, 4A − C = 5.
  From A + B = 0: B = −A.
  From −B + C = 3: A + C = 3 ⇒ C = 3 − A.
  From 4A − C = 5: 4A − (3 − A) = 5 ⇒ 5A − 3 = 5 ⇒ A = 8/5.
  Then B = −8/5, C = 3 − 8/5 = 7/5.
  ∫ = (8/5) ln|x − 1| + ∫ (−(8/5)x + 7/5)/(x² + 4) dx
    = (8/5) ln|x − 1| − (4/5) ln(x² + 4) + (7/10) arctan(x/2) + C.

Problem 10 Repeated irreducible quadratic:

  ∫ 1/(x² + 1)² dx.

  Use reduction: ∫ dx/(x² + a²)² = x/(2a²(x² + a²)) + (1/(2a²)) ∫ dx/(x² + a²).
  With a = 1: ∫ dx/(x² + 1)² = x/(2(x² + 1)) + (1/2) arctan x + C.

Problem 11 Improper with repeated factor:

  ∫ (x² + 1)/(x(x − 1)²) dx.

  Divide: deg P = 2, deg Q = 3, so the fraction is actually proper (no
  division needed). Q = x(x − 1)².
  Decomposition: A/x + B/(x − 1) + C/(x − 1)².
  x² + 1 = A(x − 1)² + Bx(x − 1) + Cx.
  x = 0: 1 = A.
  x = 1: 2 = C.
  x = 2: 5 = A + 2B + 2C = 1 + 2B + 4 ⇒ 2B = 0 ⇒ B = 0.
  ∫ = ln|x| + 2 ∫ 1/(x − 1)² dx = ln|x| − 2/(x − 1) + C.

Problem 12 Standard arctangent form:

  ∫ 1/(x² + 9) dx = (1/3) arctan(x/3) + C.

These examples cover the full range: polynomial division, u-substitution match, partial fractions (distinct linear, repeated linear, distinct quadratic), completing the square, splitting the numerator, mixed partial fractions, repeated quadratic with reduction, and the standard arctangent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Not checking degrees.
    If deg P ≥ deg Q, polynomial division must be done first. Integrating an
    improper fraction directly is rarely possible.

  Mistake 2: Not factoring the denominator completely.
    Q must be factored into linear and irreducible quadratic factors before
    the partial-fraction decomposition. Missing a factor gives the wrong form.

  Mistake 3: Wrong partial-fraction form for repeated factors.
    (x − a)² requires A/(x − a) + B/(x − a)², not just A/(x − a)².
    (x − a)³ requires A/(x − a) + B/(x − a)² + C/(x − a)³.

  Mistake 4: Wrong partial-fraction form for irreducible quadratics.
    An irreducible quadratic (x² + bx + c) requires (Ax + B)/(x² + bx + c),
    not A/(x² + bx + c). The linear numerator is essential.

  Mistake 5: Forgetting to split the numerator in a quadratic factor.
    For (Ax + B)/(x² + bx + c), split into (A/2)(2x + b)/(x² + bx + c) +
    [B − Ab/2]/(x² + bx + c). The first integrates to a logarithm, the
    second to an arctangent (after completing the square).

  Mistake 6: Forgetting absolute values in logarithms.
    ∫ dx/(x − a) = ln|x − a| + C, not ln(x − a) + C. The absolute value is
    required for x < a.

  Mistake 7: Forgetting the 1/a factor in the arctangent integral.
    ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C. Forgetting 1/a gives the wrong
    answer.

  Mistake 8: Completing the square incorrectly.
    x² + 4x + 8 = (x + 2)² + 4, not (x + 2)² + 8 or (x + 4)².

  Mistake 9: Forgetting the u-substitution factor.
    ∫ x/(x² + 1) dx = (1/2) ln(x² + 1) + C, not ln(x² + 1) + C.
    The factor 1/2 comes from du = 2x dx.

  Mistake 10: Miscomputing the constants in partial fractions.
    Solving the linear system for A, B, C, … is error-prone. Verify by
    checking a few values of x, or by recombining the decomposition.

  Mistake 11: Forgetting to integrate the polynomial part after division.
    ∫ (x + 1 + 2/(x − 1)) dx = x²/2 + x + 2 ln|x − 1| + C all three terms
    must be integrated.

  Mistake 12: Using trigonometric substitution for a purely rational integrand.
    Trigonometric substitution is only needed when radicals appear. For a
    rational function without radicals, use the decision tree.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DECISION TREE
    1. Check degrees. If deg P ≥ deg Q, divide.
    2. Check for derivative match: P = c Q' or P = a Q' + b → split and use ln.
    3. Factor Q into linear and irreducible quadratic factors.
    4. Decompose the proper remainder by partial fractions.
    5. Integrate each simple fraction.

  PARTIAL-FRACTION CASES
    Distinct linear:      A/(x − r₁) + B/(x − r₂) + …
    Repeated linear:      A₁/(x − r) + A₂/(x − r)² + … + Aₘ/(x − r)^m
    Distinct quadratic:   (Ax + B)/(x² + bx + c)
    Repeated quadratic:   (A₁x + B₁)/(x² + bx + c) + (A₂x + B₂)/(x² + bx + c)² + …

  STANDARD INTEGRALS
    ∫ dx/x = ln|x| + C.
    ∫ dx/(x − a) = ln|x − a| + C.
    ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C.
    ∫ f'(x)/f(x) dx = ln|f(x)| + C.

  COMPLETING THE SQUARE
    ax² + bx + c = a[(x + b/(2a))² + (c/a − b²/(4a²))].
    Then ∫ dx/(ax² + bx + c) = (1/(ak)) arctan((x + b/(2a))/k) + C,
    where k² = c/a − b²/(4a²) > 0 (irreducible case).

  SPLITTING A QUADRATIC NUMERATOR
    (Ax + B)/(x² + bx + c) = (A/2)(2x + b)/(x² + bx + c)
                           + (B − Ab/2)/(x² + bx + c).
    The first is a logarithm; the second is an arctangent (after completing
    the square).

  WORKED EXAMPLE RESULTS
    ∫ (x² + 1)/(x − 1) dx = x²/2 + x + 2 ln|x − 1| + C.
    ∫ x³/(x² + 1) dx = x²/2 − (1/2) ln(x² + 1) + C.
    ∫ 1/(x² − x − 6) dx = (1/5) ln|(x − 3)/(x + 2)| + C.
    ∫ 1/[x(x − 1)²] dx = ln|x/(x − 1)| − 1/(x − 1) + C.
    ∫ (x + 3)/(x² + 4) dx = (1/2) ln(x² + 4) + (3/2) arctan(x/2) + C.
    ∫ 1/(x² + 4x + 8) dx = (1/2) arctan((x + 2)/2) + C.
    ∫ (2x + 3)/(x² + 3x + 7) dx = ln(x² + 3x + 7) + C.
    ∫ (x + 1)/(x² + 1) dx = (1/2) ln(x² + 1) + arctan x + C.
    ∫ 1/(x² + 9) dx = (1/3) arctan(x/3) + C.
    ∫ 1/(x² + 1)² dx = x/(2(x² + 1)) + (1/2) arctan x + C.

  COMMON MISTAKES
    Not checking degrees; not factoring the denominator; wrong PF form for
    repeated factors or irreducible quadratics; not splitting the numerator
    for a quadratic factor; forgetting absolute values in logs; forgetting
    1/a in the arctangent integral; completing the square incorrectly;
    forgetting the u-substitution factor; miscomputing constants in PF;
    forgetting the polynomial part after division; using trig substitution
    for a purely rational integrand.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Integration of rational functions is a complete algorithm: divide if improper,
  factor the denominator, decompose by partial fractions (using the four cases),
  and integrate each simple fraction using the four standard integrals. Every
  rational function is integrable by this procedure the integral is always a
  combination of polynomial terms, logarithms, arctangents, and rational
  functions.

The five operational truths:

  1. The decision tree is the algorithm.
       Check degrees → divide → check derivative match → factor → partial
       fractions → integrate. Every rational function follows this procedure.
       There is no rational function whose integral cannot be found by it.

  2. Proper vs improper is the first split.
       If deg P ≥ deg Q, polynomial division reduces the problem to a
       polynomial integral plus a proper rational integral. The polynomial
       part is integrated directly; the remainder goes through the partial-
       fraction procedure.

  3. The logarithmic derivative is the fastest path.
       If the numerator is (a multiple of) the derivative of the denominator,
       the integral is immediately a logarithm:
       ∫ Q'/Q dx = ln|Q(x)| + C.
       Recognizing this pattern can bypass the whole partial-fraction procedure.

  4. Partial fractions is the general method for proper fractions.
       The four cases distinct linear, repeated linear, distinct quadratic,
       repeated quadratic cover every factorization of the denominator. The
       decomposition reduces the integral to a sum of simple fractions, each
       of which integrates to a logarithm, an arctangent, or a rational term.

  5. The four standard integrals are the building blocks.
       ∫ dx/x = ln|x| + C.
       ∫ dx/(x − a) = ln|x − a| + C.
       ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C.
       ∫ f'/f dx = ln|f| + C.
       Every rational-function integral reduces to a linear combination of
       these four, plus polynomial terms and rational terms from repeated
       factors.

Integration of rational functions is therefore not a collection of unrelated
tricks it is a single algorithm with a fixed decision tree, a finite list of
partial-fraction cases, and four standard integrals. Master the decision tree,
the four partial-fraction forms, and the four standard integrals, and every
rational function becomes integrable by a systematic, purely algebraic
procedure.
  `,
  examples: [
    "∫ 1/x dx = ln|x| + C",
    "∫ 1/(x − a) dx = ln|x − a| + C",
    "∫ 1/(x² + a²) dx = (1/a) arctan(x/a) + C",
    "∫ f'(x)/f(x) dx = ln|f(x)| + C",
    "Improper: ∫ (x² + 1)/(x − 1) dx = x²/2 + x + 2 ln|x − 1| + C",
    "Improper: ∫ x³/(x² + 1) dx = x²/2 − (1/2) ln(x² + 1) + C",
    "Distinct linear: ∫ 1/(x² − x − 6) dx = (1/5) ln|(x − 3)/(x + 2)| + C",
    "Repeated linear: ∫ 1/[x(x − 1)²] dx = ln|x/(x − 1)| − 1/(x − 1) + C",
    "Irreducible quadratic: ∫ (x + 3)/(x² + 4) dx = (1/2) ln(x² + 4) + (3/2) arctan(x/2) + C",
    "Complete the square: ∫ 1/(x² + 4x + 8) dx = (1/2) arctan((x + 2)/2) + C",
    "Derivative match: ∫ (2x + 3)/(x² + 3x + 7) dx = ln(x² + 3x + 7) + C",
    "Split numerator: ∫ (x + 1)/(x² + 1) dx = (1/2) ln(x² + 1) + arctan x + C",
    "Standard arctangent: ∫ 1/(x² + 9) dx = (1/3) arctan(x/3) + C",
    "Repeated quadratic: ∫ 1/(x² + 1)² dx = x/(2(x² + 1)) + (1/2) arctan x + C",
    "Mixed PF: ∫ (3x + 5)/[(x − 1)(x² + 4)] dx = (8/5) ln|x − 1| − (4/5) ln(x² + 4) + (7/10) arctan(x/2) + C",
    "u-substitution: ∫ x/(x² + 1) dx = (1/2) ln(x² + 1) + C",
    "u-substitution: ∫ 6x²/(2x³ + 5) dx = ln|2x³ + 5| + C",
    "Decision tree: check degrees → divide → check derivative match → factor → partial fractions → integrate",
    "Partial-fraction forms: distinct linear A/(x−r₁) + B/(x−r₂); repeated linear A/(x−r) + B/(x−r)²; distinct quadratic (Ax+B)/(x²+bx+c); repeated quadratic (A₁x+B₁)/(x²+bx+c) + (A₂x+B₂)/(x²+bx+c)²",
    "Completing the square: ax² + bx + c = a[(x + b/(2a))² + k²] where k² = c/a − b²/(4a²) > 0",
    "Splitting numerator: (Ax+B)/(x²+bx+c) = (A/2)(2x+b)/(x²+bx+c) + (B − Ab/2)/(x²+bx+c)",
    "Common error: not checking degrees polynomial division must come first if deg P ≥ deg Q",
    "Common error: not factoring Q completely missing a factor gives the wrong PF form",
    "Common error: wrong PF form for repeated factors (x−a)² requires A/(x−a) + B/(x−a)²",
    "Common error: wrong PF form for irreducible quadratics requires (Ax+B)/(x²+bx+c), not A/(x²+bx+c)",
    "Common error: not splitting the numerator for a quadratic factor need (A/2)Q' + const",
    "Common error: forgetting absolute values in logs ln|x − a|, not ln(x − a)",
    "Common error: forgetting 1/a in ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C",
    "Common error: completing the square incorrectly x² + 4x + 8 = (x + 2)² + 4, not (x + 2)² + 8",
    "Common error: forgetting the u-substitution factor ∫ x/(x²+1) dx = (1/2) ln(x²+1) + C, not ln(x²+1) + C",
    "Common error: miscomputing constants in partial fractions verify by recombining",
    "Common error: forgetting the polynomial part after division integrate all terms",
  ],
};

export default topic;