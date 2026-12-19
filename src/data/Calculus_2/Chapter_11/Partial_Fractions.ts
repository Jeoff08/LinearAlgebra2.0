// filename: partial-fractions-calculus.ts

const topic = {
  id: "partial-fractions-calculus",
  title: "Partial Fractions A Calculus Perspective",
  summary:
    "Partial fractions is the decomposition of a rational function P(x)/Q(x) into a sum of simpler fractions whose integrals are elementary logarithms and arctangents (plus rational terms for repeated factors). In calculus, partial fractions is the complete algorithm for integrating rational functions: after polynomial division (for improper fractions), factoring Q, and decomposing according to the four cases (distinct linear, repeated linear, distinct irreducible quadratic, repeated irreducible quadratic), each simple fraction integrates to ln|x − a|, (1/a) arctan(x/a), or a rational power. This treatment develops the algorithmic procedure, the four cases with full derivations, the Heaviside cover-up method, the integration of each type of simple fraction, reduction formulas for higher powers, the connection to the logarithmic derivative, and the standard pitfalls.",
  details: `
Partial fractions is the algebraic decomposition of a rational function P(x)/Q(x) into a sum of simpler fractions. In calculus, it is the complete algorithm for integrating rational functions: after the algebraic decomposition, each simple fraction integrates to a logarithm, an arctangent, or a rational power. The whole procedure reduces the integration of any rational function to the four standard antiderivatives

  ∫ dx/x = ln|x| + C
  ∫ dx/(x − a) = ln|x − a| + C
  ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C
  ∫ dx/(x² + a²)^n  (reduction formula)

The topic is therefore the bridge between rational-function algebra and the four standard integrals.

  • Proper vs improper:    deg P < deg Q → proper; deg P ≥ deg Q → improper.
  • Improper:             polynomial division first, then integrate the remainder.
  • Factor Q:             complete factorization into linear and irreducible quadratic factors.
  • The four cases:       distinct linear, repeated linear, distinct irreducible
                          quadratic, repeated irreducible quadratic.
  • The constants:        found by substitution (Heaviside), coefficient matching,
                          or a mix.
  • The integration:      each simple fraction integrates to ln, arctan, or a
                          rational power.
  • Verification:         differentiate the result; it must equal the original
                          integrand.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE ALGORITHM THE COMPLETE PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given ∫ P(x)/Q(x) dx, follow this procedure:

  STEP 1 Check degrees.
    If deg P ≥ deg Q, perform polynomial long division:
      P(x) = S(x) Q(x) + R(x),   deg R < deg Q.
    Then
      ∫ P/Q dx = ∫ S(x) dx + ∫ R(x)/Q(x) dx.
    The first integral is a polynomial integral; the second is proper.

  STEP 2 Factor Q completely.
    Write Q(x) as a product of linear factors (x − r)^m and irreducible
    quadratic factors (x² + bx + c)^n, where x² + bx + c has no real roots
    (discriminant b² − 4ac < 0).

  STEP 3 Write the partial-fraction decomposition.
    According to the factors of Q, write the decomposition in one of the
    four forms (see §4–§7).

  STEP 4 Determine the constants.
    Multiply both sides by Q(x), then solve for the constants using:
      • Substitution at the roots of Q (Heaviside cover-up method).
      • Coefficient matching of powers of x.
      • A mix of the two.
      • Convenient values of x.

  STEP 5 Integrate each simple fraction.
    Each term integrates to ln|x − r|, (1/a) arctan(x/a), or a rational power.

  STEP 6 Verify by differentiation.
    The derivative of the result must equal the original integrand.

The algorithm always terminates: every rational function is integrable by this procedure. The integral of any rational function is always a combination of:
  • a polynomial,
  • logarithms of linear factors,
  • arctangents (and rational terms) from quadratic factors,
  • rational terms from repeated linear factors.

There are no other function types in the integral of a rational function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. IMPROPER RATIONAL FUNCTIONS POLYNOMIAL LONG DIVISION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When deg P ≥ deg Q, the fraction is improper and must be reduced by polynomial long division before partial fractions applies. The division produces a polynomial part and a proper remainder.

  P(x) = S(x) Q(x) + R(x),   deg R < deg Q.

Then

  ∫ P(x)/Q(x) dx = ∫ S(x) dx + ∫ R(x)/Q(x) dx.

The polynomial part S(x) is integrated directly (power rule); the proper part R/Q is handled by partial fractions.

Worked example ∫ (x² + 1)/(x − 1) dx:

  Divide: x² + 1 = (x − 1)(x + 1) + 2.
  So (x² + 1)/(x − 1) = x + 1 + 2/(x − 1).
  ∫ (x² + 1)/(x − 1) dx = ∫ (x + 1) dx + ∫ 2/(x − 1) dx
                         = x²/2 + x + 2 ln|x − 1| + C.

Worked example ∫ (x³ + 1)/(x² − 1) dx:

  Divide: x³ + 1 = x(x² − 1) + (x + 1).
  So (x³ + 1)/(x² − 1) = x + (x + 1)/(x² − 1) = x + 1/(x − 1) (after
  cancelling the common factor x + 1 from numerator and denominator).
  ∫ = x²/2 + ln|x − 1| + C.

Worked example ∫ x³/(x² + 1) dx:

  Divide: x³ = x(x² + 1) − x.
  So x³/(x² + 1) = x − x/(x² + 1).
  ∫ = x²/2 − (1/2) ln(x² + 1) + C.
  (The second integral is u = x² + 1, du = 2x dx.)

The division step is essential: integrating an improper fraction directly is rarely possible. The polynomial part is easy; the proper remainder is where partial fractions applies.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE DENOMINATOR FACTORIZATION THE FOUR CASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A real polynomial Q(x) factors completely into linear factors (x − r)^m and irreducible quadratic factors (x² + bx + c)^n (with b² − 4ac < 0). Each factor type produces a specific partial-fraction form.

  CASE 1 DISTINCT LINEAR FACTORS:
    Q contains (x − r₁)(x − r₂)…(x − rₙ) with distinct rᵢ.
    Form:  A₁/(x − r₁) + A₂/(x − r₂) + … + Aₙ/(x − rₙ).

  CASE 2 REPEATED LINEAR FACTORS:
    Q contains (x − r)^m.
    Form:  A₁/(x − r) + A₂/(x − r)² + … + Aₘ/(x − r)^m.

  CASE 3 DISTINCT IRREDUCIBLE QUADRATIC FACTORS:
    Q contains (x² + bx + c), with b² − 4ac < 0.
    Form:  (Ax + B)/(x² + bx + c).

  CASE 4 REPEATED IRREDUCIBLE QUADRATIC FACTORS:
    Q contains (x² + bx + c)^n.
    Form:  (A₁x + B₁)/(x² + bx + c) + (A₂x + B₂)/(x² + bx + c)² + … + (Aₙx + Bₙ)/(x² + bx + c)^n.

Each case contributes one partial fraction for each distinct factor, plus one extra term for each repeated power. The rule "every power must be represented" is the key to setting up the decomposition correctly. Missing a repeated-power term is the most common setup error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CASE 1 DISTINCT LINEAR FACTORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If Q(x) = (x − r₁)(x − r₂)⋯(x − rₙ) with distinct roots rᵢ, then

  P(x)/Q(x) = A₁/(x − r₁) + A₂/(x − r₂) + ⋯ + Aₙ/(x − rₙ).

The constants Aᵢ are found by the Heaviside cover-up method: multiply by Q(x) and evaluate at x = rᵢ:

  Aᵢ = P(rᵢ) / Q'(rᵢ)   (equivalently, the value of the covering of the
                          i-th factor at x = rᵢ).

The general formula for a simple root rᵢ:

  Aᵢ = lim(x→rᵢ) [(x − rᵢ) P(x)/Q(x)] = P(rᵢ)/∏_{j≠i}(rᵢ − rⱼ).

Each term integrates to a logarithm:

  ∫ Aᵢ/(x − rᵢ) dx = Aᵢ ln|x − rᵢ| + C.

Worked example ∫ 1/[(x − 1)(x + 2)] dx:

  Decomposition:  A/(x − 1) + B/(x + 2).
  Cover-up for A:  A = 1/(1 + 2) = 1/3.
  Cover-up for B:  B = 1/(−2 − 1) = −1/3.
  ∫ = (1/3) ln|x − 1| − (1/3) ln|x + 2| + C
    = (1/3) ln|(x − 1)/(x + 2)| + C.

Worked example ∫ (2x + 3)/[(x − 1)(x + 2)] dx:

  Decomposition:  A/(x − 1) + B/(x + 2).
  A = (2·1 + 3)/(1 + 2) = 5/3.
  B = (2·(−2) + 3)/(−2 − 1) = (−1)/(−3) = 1/3.
  ∫ = (5/3) ln|x − 1| + (1/3) ln|x + 2| + C.

Worked example ∫ (x² + 1)/[(x − 1)(x − 2)(x − 3)] dx:

  Decomposition:  A/(x − 1) + B/(x − 2) + C/(x − 3).
  A = (1 + 1)/((1 − 2)(1 − 3)) = 2/2 = 1.
  B = (4 + 1)/((2 − 1)(2 − 3)) = 5/(1·(−1)) = −5.
  C = (9 + 1)/((3 − 1)(3 − 2)) = 10/(2·1) = 5.
  ∫ = ln|x − 1| − 5 ln|x − 2| + 5 ln|x − 3| + C.

The Heaviside cover-up method is fast and mechanical for distinct linear factors. It gives the constants directly without solving a linear system.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CASE 2 REPEATED LINEAR FACTORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If Q(x) contains (x − r)^m, the decomposition contains m terms:

  A₁/(x − r) + A₂/(x − r)² + ⋯ + Aₘ/(x − r)^m.

The constants Aᵢ are found by multiplying by Q(x) and either substituting at x = r for Aₘ or taking derivatives:

  Aₘ = lim(x→r) [(x − r)^m P(x)/Q(x)].
  Aₘ₋₁ = lim(x→r) d/dx [(x − r)^m P(x)/Q(x)].
  Aₘ₋₂ = (1/2!) lim(x→r) d²/dx² [(x − r)^m P(x)/Q(x)].
  …

The integration:

  ∫ A₁/(x − r) dx = A₁ ln|x − r| + C.
  ∫ Aⱼ/(x − r)^j dx = Aⱼ · (−1/(j − 1))/(x − r)^{j−1} + C   for j ≥ 2.

So a repeated linear factor produces one logarithm term (from j = 1) plus rational terms for j ≥ 2.

Worked example ∫ 1/[x(x − 1)²] dx:

  Decomposition:  A/x + B/(x − 1) + C/(x − 1)².
  Multiply:  1 = A(x − 1)² + Bx(x − 1) + Cx.
  x = 0:  1 = A.
  x = 1:  1 = C.
  x = 2:  1 = 1 + 2B + 2 ⇒ B = −1.
  ∫ = ln|x| − ln|x − 1| − 1/(x − 1) + C = ln|x/(x − 1)| − 1/(x − 1) + C.

Worked example ∫ (x² + 1)/[x(x − 1)²] dx:

  Decomposition:  A/x + B/(x − 1) + C/(x − 1)².
  Multiply:  x² + 1 = A(x − 1)² + Bx(x − 1) + Cx.
  x = 0:  1 = A.
  x = 1:  2 = C.
  x = 2:  5 = A + 2B + 2C = 1 + 2B + 4 ⇒ B = 0.
  ∫ = ln|x| − 2/(x − 1) + C.

The repeated-linear case produces logarithms and rational powers; the rational powers arise from integrating (x − r)^{−j} for j ≥ 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. CASE 3 DISTINCT IRREDUCIBLE QUADRATIC FACTORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If Q(x) contains an irreducible quadratic (x² + bx + c) with b² − 4ac < 0, the decomposition contains a term with a linear numerator:

  (Ax + B)/(x² + bx + c).

The linear numerator is essential: the numerator of each partial fraction must have degree strictly less than the degree of its denominator factor.

After determining A and B, the integration is performed by completing the square and splitting the numerator:

  (Ax + B)/(x² + bx + c) = (A/2)(2x + b)/(x² + bx + c) + (B − Ab/2)/(x² + bx + c).

The first term integrates to a logarithm:

  ∫ (A/2)(2x + b)/(x² + bx + c) dx = (A/2) ln(x² + bx + c) + C.

The second term is integrated by completing the square to the arctangent form:

  x² + bx + c = (x + b/2)² + k²,   k² = c − b²/4 > 0.
  ∫ dx/(x² + bx + c) = (1/k) arctan((x + b/2)/k) + C.

Worked example ∫ (x + 3)/(x² + 4) dx:

  Q = x² + 4 is irreducible (discriminant −16 < 0).
  Decomposition:  (x + 3)/(x² + 4) = (Ax + B)/(x² + 4)  with A = 1, B = 3.
  Split:  x/(x² + 4) + 3/(x² + 4).
  ∫ x/(x² + 4) dx = (1/2) ln(x² + 4) + C.
  ∫ 3/(x² + 4) dx = (3/2) arctan(x/2) + C.
  Total: (1/2) ln(x² + 4) + (3/2) arctan(x/2) + C.

Worked example ∫ (3x + 5)/[(x − 1)(x² + 4)] dx:

  Decomposition:  A/(x − 1) + (Bx + C)/(x² + 4).
  Multiply:  3x + 5 = A(x² + 4) + (Bx + C)(x − 1)
                     = (A + B)x² + (−B + C)x + (4A − C).
  Match:
    A + B = 0,  −B + C = 3,  4A − C = 5.
  Solve:  B = −A,  C = 3 + B = 3 − A,  4A − (3 − A) = 5 ⇒ 5A = 8 ⇒ A = 8/5.
          B = −8/5,  C = 7/5.
  ∫ = (8/5) ln|x − 1| + ∫ ((−8/5)x + 7/5)/(x² + 4) dx.
    Split the quadratic numerator:
      (−8/5)x/(x² + 4) integrates to −(4/5) ln(x² + 4).
      (7/5)/(x² + 4) integrates to (7/10) arctan(x/2).
  Total: (8/5) ln|x − 1| − (4/5) ln(x² + 4) + (7/10) arctan(x/2) + C.

Worked example ∫ dx/(x² + 4x + 8):

  Complete the square:  x² + 4x + 8 = (x + 2)² + 4.
  Substitute u = x + 2,  du = dx:
  ∫ du/(u² + 4) = (1/2) arctan(u/2) + C = (1/2) arctan((x + 2)/2) + C.

The irreducible-quadratic case produces logarithms (from the odd part of the numerator) and arctangents (from the even part, after completing the square). It never produces a logarithm of the quadratic alone without the arctangent contribution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. CASE 4 REPEATED IRREDUCIBLE QUADRATIC FACTORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If Q(x) contains (x² + bx + c)^n, the decomposition contains n terms:

  (A₁x + B₁)/(x² + bx + c) + (A₂x + B₂)/(x² + bx + c)² + ⋯ + (Aₙx + Bₙ)/(x² + bx + c)^n.

For each term, the integration proceeds by completing the square and using a reduction formula for the higher powers:

  ∫ dx/(x² + a²)^n  =  [x/(2(n − 1)a²(x² + a²)^{n−1})]
                     +  [(2n − 3)/(2(n − 1)a²)] ∫ dx/(x² + a²)^{n−1}.

The j = 1 term integrates to an arctangent; the j ≥ 2 terms integrate to rational terms plus a lower-power arctangent term (recursively).

Worked example ∫ dx/(x² + 1)²:

  Reduction formula with a = 1, n = 2:
  ∫ dx/(x² + 1)² = x/(2(x² + 1)) + (1/2) ∫ dx/(x² + 1)
                 = x/(2(x² + 1)) + (1/2) arctan x + C.

Worked example ∫ x/(x² + 1)² dx:

  u = x² + 1,  du = 2x dx:
  ∫ x/(x² + 1)² dx = (1/2) ∫ u^(−2) du = −1/(2u) + C = −1/(2(x² + 1)) + C.

For a complete decomposition with a repeated quadratic factor, the setup looks like:

  1/[(x − 1)(x² + 4)²] = A/(x − 1) + (Bx + C)/(x² + 4) + (Dx + E)/(x² + 4)².

The constants are found by multiplying by (x − 1)(x² + 4)² and matching coefficients (or by substitution at the roots of linear factors). The resulting integrals use the formulas from §5 and §6, with the reduction formula applied for the repeated power.

The repeated-quadratic case is the most algebraically involved but follows the same pattern: decomposition, constant-finding, and integration by completing the square and reduction formulas.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE HEAVISIDE COVER-UP METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For distinct linear factors, the Heaviside cover-up method finds the constants quickly and mechanically. Given

  P(x)/Q(x) = A/(x − r) + (other terms),

multiply by (x − r) and evaluate at x = r:

  A = [(x − r) P(x)/Q(x)] evaluated at x = r = P(r)/Q'(r)  (if Q = (x − r)Q̃ and Q̃(r) ≠ 0).

The name "cover-up" comes from the procedure: mentally cover up the factor (x − r) in the denominator, evaluate the remaining expression at x = r, and the result is A.

Worked example ∫ (x + 1)/[(x − 1)(x − 2)(x − 3)] dx:

  A₁ = (1 + 1)/((1 − 2)(1 − 3)) = 2/((−1)(−2)) = 1.
  A₂ = (2 + 1)/((2 − 1)(2 − 3)) = 3/(1·(−1)) = −3.
  A₃ = (3 + 1)/((3 − 1)(3 − 2)) = 4/(2·1) = 2.
  So (x + 1)/[(x − 1)(x − 2)(x − 3)] = 1/(x − 1) − 3/(x − 2) + 2/(x − 3).
  ∫ = ln|x − 1| − 3 ln|x − 2| + 2 ln|x − 3| + C.

The cover-up method is the fastest way to find the constants when all linear factors are distinct. For repeated factors or quadratic factors, coefficient matching or a mix is needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. FINDING THE CONSTANTS THE GENERAL METHODS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Three methods for finding the constants in a partial-fraction decomposition:

  METHOD 1 HEAVISIDE COVER-UP (DISTINCT LINEAR FACTORS):
    For each distinct linear factor (x − rᵢ), cover up the factor and
    evaluate at x = rᵢ. Fast and mechanical.

  METHOD 2 COEFFICIENT MATCHING (GENERAL):
    Multiply both sides by Q(x), expand the right-hand side, and equate
    coefficients of x^k on both sides. This gives a linear system for the
    constants. Works for all cases, but is more algebraically involved.

  METHOD 3 CONVENIENT VALUES (MIXED):
    Substitute strategic values of x (usually the roots of linear factors,
    plus simple values like x = 0, 1, −1) to eliminate terms. This is often
    the fastest practical method for mixed decompositions.

  METHOD 4 DERIVATIVE FORMULA (REPEATED LINEAR FACTORS):
    For a repeated factor (x − r)^m, the highest-power constant Aₘ is found
    by cover-up, and the lower-power constants Aⱼ are found by differentiating:

      Aₘ = lim(x→r) [(x − r)^m P(x)/Q(x)].
      Aₘ₋₁ = lim(x→r) d/dx [(x − r)^m P(x)/Q(x)].
      Aₘ₋₂ = (1/2!) lim(x→r) d²/dx² [(x − r)^m P(x)/Q(x)].
      …

  The choice of method is a matter of convenience. The Heaviside method is fastest for distinct linear factors; coefficient matching is the universal fallback; convenient values are often quickest for mixed cases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. INTEGRATION OF EACH TYPE OF SIMPLE FRACTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each simple fraction from the decomposition integrates to one of four standard forms:

  TYPE A:  A/(x − r)  →  A ln|x − r| + C.

  TYPE B:  A/(x − r)^j  (j ≥ 2)  →  A · (−1/(j − 1))/(x − r)^{j−1} + C.

  TYPE C:  (Ax + B)/(x² + bx + c)  →
    Split the numerator:
      (A/2)(2x + b)/(x² + bx + c)  →  (A/2) ln(x² + bx + c) + C.
      (B − Ab/2)/(x² + bx + c)  →  (B − Ab/2)/k · arctan((x + b/2)/k) + C,
    where k² = c − b²/4 > 0.

  TYPE D:  (Ax + B)/(x² + bx + c)^j  (j ≥ 2)  →
    Split the numerator into an odd part (which integrates to a rational
    function of (x² + bx + c)) and an even part (which integrates to a
    lower-power arctangent term via the reduction formula).

Every rational-function integral is therefore a combination of:
  • Polynomial terms (from S(x) after division),
  • Logarithms ln|x − r| and ln(x² + bx + c),
  • Arctangents arctan((x + b/2)/k),
  • Rational terms 1/(x − r)^{j−1} and (linear)/(x² + bx + c)^{j−1}.

There are no other function types in the integral of a rational function. This is a structural theorem: every rational function has an elementary antiderivative that is a combination of polynomials, logarithms, and arctangents.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. VERIFICATION BY DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every partial-fraction integral should be verified by differentiating the result. The derivative must equal the original integrand:

  d/dx [F(x)] = P(x)/Q(x).

This check catches:
  • Missing or incorrect constants in the decomposition,
  • Missing terms (especially repeated-power terms),
  • Incorrect signs,
  • Arithmetic errors in the integration.

Worked example verify ∫ 1/[(x − 1)(x + 2)] dx = (1/3) ln|(x − 1)/(x + 2)| + C:

  d/dx [(1/3) ln|(x − 1)/(x + 2)|] = (1/3)[1/(x − 1) − 1/(x + 2)]
                                   = (1/3)[(x + 2 − (x − 1))/((x − 1)(x + 2))]
                                   = (1/3)[3/((x − 1)(x + 2))]
                                   = 1/[(x − 1)(x + 2)].  ✔

Worked example verify ∫ (x + 3)/(x² + 4) dx = (1/2) ln(x² + 4) + (3/2) arctan(x/2) + C:

  d/dx [(1/2) ln(x² + 4) + (3/2) arctan(x/2)]
    = (1/2)(2x/(x² + 4)) + (3/2)(1/(1 + x²/4))(1/2)
    = x/(x² + 4) + (3/4)(4/(4 + x²))
    = x/(x² + 4) + 3/(x² + 4)
    = (x + 3)/(x² + 4).  ✔

Verification is the single most reliable check in partial-fraction work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Distinct linear:

  ∫ 1/[(x − 1)(x + 2)] dx = (1/3) ln|(x − 1)/(x + 2)| + C.

Problem 2 Distinct linear with nontrivial numerator:

  ∫ (2x + 3)/[(x − 1)(x + 2)] dx = (5/3) ln|x − 1| + (1/3) ln|x + 2| + C.

Problem 3 Repeated linear:

  ∫ 1/[x(x − 1)²] dx = ln|x/(x − 1)| − 1/(x − 1) + C.

Problem 4 Repeated linear with polynomial numerator:

  ∫ (x² + 1)/[x(x − 1)²] dx = ln|x| − 2/(x − 1) + C.

Problem 5 Irreducible quadratic:

  ∫ (x + 3)/(x² + 4) dx = (1/2) ln(x² + 4) + (3/2) arctan(x/2) + C.

Problem 6 Mixed linear and quadratic:

  ∫ (3x + 5)/[(x − 1)(x² + 4)] dx = (8/5) ln|x − 1| − (4/5) ln(x² + 4)
                                      + (7/10) arctan(x/2) + C.

Problem 7 Completing the square:

  ∫ dx/(x² + 4x + 8) = (1/2) arctan((x + 2)/2) + C.

Problem 8 Repeated irreducible quadratic:

  ∫ dx/(x² + 1)² = x/(2(x² + 1)) + (1/2) arctan x + C.

Problem 9 Improper fraction:

  ∫ (x² + 1)/(x − 1) dx = x²/2 + x + 2 ln|x − 1| + C.

Problem 10 Cover-up method:

  ∫ (x + 1)/[(x − 1)(x − 2)(x − 3)] dx = ln|x − 1| − 3 ln|x − 2| + 2 ln|x − 3| + C.

Problem 11 Complex decomposition:

  ∫ x/[(x − 1)²(x + 2)] dx.
  Decomposition: A/(x − 1) + B/(x − 1)² + C/(x + 2).
  Multiply: x = A(x − 1)(x + 2) + B(x + 2) + C(x − 1)².
  x = 1: 1 = 3B ⇒ B = 1/3.
  x = −2: −2 = 9C ⇒ C = −2/9.
  x = 0: 0 = −2A + 2B + C = −2A + 2/3 − 2/9 ⇒ 2A = 4/9 ⇒ A = 2/9.
  ∫ = (2/9) ln|x − 1| − 1/(3(x − 1)) − (2/9) ln|x + 2| + C.

Problem 12 Verification:

  d/dx[(1/3) ln|(x − 1)/(x + 2)|] = 1/[(x − 1)(x + 2)] (verified).

These examples cover the full range of partial fractions: distinct linear, repeated linear, irreducible quadratic, mixed, completing the square, repeated quadratic, improper fraction, cover-up method, complex decomposition, and verification.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting polynomial division for improper fractions.
    If deg P ≥ deg Q, division must come first. Integrating an improper
    fraction directly is rarely possible.

  Mistake 2: Not factoring the denominator completely.
    Q must be fully factored into linear and irreducible quadratic factors
    before setting up the decomposition. Missing a factor gives the wrong
    form.

  Mistake 3: Wrong form for repeated linear factors.
    (x − a)² requires A/(x − a) + B/(x − a)², not just A/(x − a)².
    (x − a)³ requires A/(x − a) + B/(x − a)² + C/(x − a)³.

  Mistake 4: Wrong form for irreducible quadratics.
    (x² + bx + c) requires (Ax + B)/(x² + bx + c), not A/(x² + bx + c).
    The linear numerator is essential.

  Mistake 5: Wrong form for repeated irreducible quadratics.
    (x² + bx + c)² requires (A₁x + B₁)/(x² + bx + c) + (A₂x + B₂)/(x² + bx + c)².

  Mistake 6: Miscomputing the constants.
    Solving the linear system for the constants is error-prone. Verify by
    checking a few values of x, or by recombining the decomposition.

  Mistake 7: Forgetting absolute values in logarithms.
    ∫ A/(x − r) dx = A ln|x − r| + C, not A ln(x − r) + C.

  Mistake 8: Forgetting the 1/a factor in the arctangent.
    ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C.

  Mistake 9: Not completing the square correctly.
    x² + 4x + 8 = (x + 2)² + 4, not (x + 2)² + 8 or (x + 4)².

  Mistake 10: Forgetting to split the quadratic numerator.
    (Ax + B)/(x² + bx + c) must be split into (A/2)(2x + b)/(x² + bx + c)
    + (B − Ab/2)/(x² + bx + c). The first part gives a logarithm; the second
    gives an arctangent.

  Mistake 11: Forgetting the reduction formula for higher powers.
    ∫ dx/(x² + a²)² requires the reduction formula, not just the basic
    arctangent formula.

  Mistake 12: Forgetting the polynomial part after division.
    ∫ (x² + 1)/(x − 1) dx = x²/2 + x + 2 ln|x − 1| + C all three terms
    must be integrated.

  Mistake 13: Not verifying by differentiation.
    Always differentiate the result. This catches sign errors, missing
    factors, and algebra mistakes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE ALGORITHM
    1. Check degrees. If deg P ≥ deg Q, divide.
    2. Factor Q completely.
    3. Write the decomposition according to the four cases.
    4. Determine the constants (cover-up, coefficient matching, or mixed).
    5. Integrate each simple fraction.
    6. Verify by differentiation.

  THE FOUR CASES
    Distinct linear:        A₁/(x − r₁) + A₂/(x − r₂) + …
    Repeated linear:        A₁/(x − r) + A₂/(x − r)² + … + Aₘ/(x − r)^m
    Distinct quadratic:     (Ax + B)/(x² + bx + c)
    Repeated quadratic:     (A₁x + B₁)/(x² + bx + c) + (A₂x + B₂)/(x² + bx + c)² + …

  THE STANDARD INTEGRALS
    ∫ dx/x = ln|x| + C.
    ∫ dx/(x − a) = ln|x − a| + C.
    ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C.
    ∫ dx/(x − a)^j = −1/((j − 1)(x − a)^{j−1}) + C,  j ≥ 2.
    ∫ dx/(x² + a²)^n = x/(2(n − 1)a²(x² + a²)^{n−1})
                        + (2n − 3)/(2(n − 1)a²) ∫ dx/(x² + a²)^{n−1}.

  COMPLETING THE SQUARE
    x² + bx + c = (x + b/2)² + k²,   k² = c − b²/4 > 0.
    ∫ dx/(x² + bx + c) = (1/k) arctan((x + b/2)/k) + C.

  SPLITTING A QUADRATIC NUMERATOR
    (Ax + B)/(x² + bx + c) = (A/2)(2x + b)/(x² + bx + c)
                            + (B − Ab/2)/(x² + bx + c).

  HEAVISIDE COVER-UP
    For a distinct linear factor (x − r): A = P(r)/∏_{j≠i}(r − rⱼ).

  WORKED EXAMPLE RESULTS
    ∫ 1/[(x − 1)(x + 2)] dx = (1/3) ln|(x − 1)/(x + 2)| + C.
    ∫ (2x + 3)/[(x − 1)(x + 2)] dx = (5/3) ln|x − 1| + (1/3) ln|x + 2| + C.
    ∫ 1/[x(x − 1)²] dx = ln|x/(x − 1)| − 1/(x − 1) + C.
    ∫ (x² + 1)/[x(x − 1)²] dx = ln|x| − 2/(x − 1) + C.
    ∫ (x + 3)/(x² + 4) dx = (1/2) ln(x² + 4) + (3/2) arctan(x/2) + C.
    ∫ (3x + 5)/[(x − 1)(x² + 4)] dx = (8/5) ln|x − 1| − (4/5) ln(x² + 4) + (7/10) arctan(x/2) + C.
    ∫ dx/(x² + 4x + 8) = (1/2) arctan((x + 2)/2) + C.
    ∫ dx/(x² + 1)² = x/(2(x² + 1)) + (1/2) arctan x + C.
    ∫ (x² + 1)/(x − 1) dx = x²/2 + x + 2 ln|x − 1| + C.
    ∫ (x + 1)/[(x − 1)(x − 2)(x − 3)] dx = ln|x − 1| − 3 ln|x − 2| + 2 ln|x − 3| + C.
    ∫ x/[(x − 1)²(x + 2)] dx = (2/9) ln|x − 1| − 1/(3(x − 1)) − (2/9) ln|x + 2| + C.

  COMMON MISTAKES
    Forgetting polynomial division; not factoring completely; wrong form for
    repeated linear or quadratic factors; miscomputing constants; forgetting
    absolute values in logs; forgetting 1/a in the arctangent; completing
    the square incorrectly; forgetting to split the quadratic numerator;
    forgetting the reduction formula for higher powers; forgetting the
    polynomial part after division; not verifying by differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Partial fractions is the complete algorithm for integrating rational
  functions. After polynomial division (for improper fractions), factoring
  the denominator, and decomposing into the four partial-fraction cases,
  each simple fraction integrates to a logarithm, an arctangent, or a
  rational term. Every rational function has an elementary antiderivative
  of this form.

The five operational truths:

  1. The algorithm is complete.
       Every rational function P(x)/Q(x) is integrable by the procedure:
       check degrees → divide → factor → decompose → find constants → integrate
       → verify. There is no rational function whose integral cannot be found
       by this algorithm.

  2. The four cases cover every factorization.
       Distinct linear, repeated linear, distinct irreducible quadratic,
       repeated irreducible quadratic these four cases exhaust every possible
       factorization of the denominator. The decomposition form is determined
       entirely by the factorization.

  3. The numerator degree must be less than the denominator degree.
       For a linear factor, the numerator is a constant. For an irreducible
       quadratic factor, the numerator is linear (Ax + B). For a repeated
       factor, every power contributes a term with the appropriate numerator
       degree.

  4. The constants are found by cover-up, coefficient matching, or a mix.
       The Heaviside cover-up method is fastest for distinct linear factors.
       Coefficient matching is the universal fallback. Convenient values
       often simplify mixed cases. For repeated factors, differentiation
       gives the constants for the lower powers.

  5. Every simple fraction integrates to a standard form.
       A/(x − r) → A ln|x − r| + C.
       A/(x − r)^j (j ≥ 2) → rational term.
       (Ax + B)/(x² + bx + c) → split into a logarithm (odd part) and an
       arctangent (even part, after completing the square).
       (Ax + B)/(x² + bx + c)^j (j ≥ 2) → split and use a reduction formula.
       Every rational-function integral is therefore a combination of
       polynomials, logarithms, arctangents, and rational terms and nothing
       else.

Partial fractions is the bridge between rational-function algebra and the
four standard integrals. Its algorithm is complete, its cases are exhaustive,
and its output is always elementary. Master the four cases, the constant-
finding methods, and the integration of each simple fraction, and every
rational function becomes integrable by a systematic, purely algebraic
procedure.
  `,
  examples: [
    "The algorithm: check degrees → divide if improper → factor Q → decompose → find constants → integrate → verify",
    "Distinct linear form: A/(x − r₁) + B/(x − r₂) + …",
    "Repeated linear form: A₁/(x − r) + A₂/(x − r)² + … + Aₘ/(x − r)^m",
    "Distinct quadratic form: (Ax + B)/(x² + bx + c)",
    "Repeated quadratic form: (A₁x + B₁)/(x² + bx + c) + (A₂x + B₂)/(x² + bx + c)² + …",
    "Standard integrals: ∫ dx/(x − a) = ln|x − a| + C; ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C",
    "∫ 1/[(x − 1)(x + 2)] dx = (1/3) ln|(x − 1)/(x + 2)| + C",
    "∫ (2x + 3)/[(x − 1)(x + 2)] dx = (5/3) ln|x − 1| + (1/3) ln|x + 2| + C",
    "∫ 1/[x(x − 1)²] dx = ln|x/(x − 1)| − 1/(x − 1) + C",
    "∫ (x² + 1)/[x(x − 1)²] dx = ln|x| − 2/(x − 1) + C",
    "∫ (x + 3)/(x² + 4) dx = (1/2) ln(x² + 4) + (3/2) arctan(x/2) + C",
    "∫ (3x + 5)/[(x − 1)(x² + 4)] dx = (8/5) ln|x − 1| − (4/5) ln(x² + 4) + (7/10) arctan(x/2) + C",
    "∫ dx/(x² + 4x + 8) = (1/2) arctan((x + 2)/2) + C (completing the square)",
    "∫ dx/(x² + 1)² = x/(2(x² + 1)) + (1/2) arctan x + C (reduction formula)",
    "Improper: ∫ (x² + 1)/(x − 1) dx = x²/2 + x + 2 ln|x − 1| + C",
    "Improper: ∫ (x³ + 1)/(x² − 1) dx = x²/2 + ln|x − 1| + C",
    "Improper: ∫ x³/(x² + 1) dx = x²/2 − (1/2) ln(x² + 1) + C",
    "Cover-up: ∫ (x + 1)/[(x − 1)(x − 2)(x − 3)] dx = ln|x − 1| − 3 ln|x − 2| + 2 ln|x − 3| + C",
    "Complex: ∫ x/[(x − 1)²(x + 2)] dx = (2/9) ln|x − 1| − 1/(3(x − 1)) − (2/9) ln|x + 2| + C",
    "Heaviside formula: A = P(r)/∏_{j≠i}(r − rⱼ) for a simple root r",
    "Repeated-root formula: Aₘ = lim(x→r) [(x − r)^m P/Q]; Aₘ₋₁ = lim(x→r) d/dx [(x − r)^m P/Q]",
    "Splitting quadratic numerator: (Ax + B)/(x² + bx + c) = (A/2)(2x + b)/(x² + bx + c) + (B − Ab/2)/(x² + bx + c)",
    "Completing the square: x² + bx + c = (x + b/2)² + k² with k² = c − b²/4 > 0",
    "Reduction formula: ∫ dx/(x² + a²)^n = x/(2(n − 1)a²(x² + a²)^{n−1}) + (2n − 3)/(2(n − 1)a²) ∫ dx/(x² + a²)^{n−1}",
    "Verification: d/dx[(1/3) ln|(x − 1)/(x + 2)|] = 1/[(x − 1)(x + 2)]",
    "Structural theorem: every rational-function integral is a combination of polynomials, logarithms, arctangents, and rational terms and nothing else",
    "Common error: forgetting polynomial division for improper fractions",
    "Common error: not factoring Q completely missing a factor gives the wrong form",
    "Common error: wrong form for repeated linear factors (x−a)² requires A/(x−a) + B/(x−a)²",
    "Common error: wrong form for irreducible quadratics requires (Ax+B)/(x²+bx+c), not A/(x²+bx+c)",
    "Common error: wrong form for repeated quadratics requires (A₁x+B₁)/(x²+bx+c) + (A₂x+B₂)/(x²+bx+c)²",
    "Common error: miscomputing the constants verify by recombining or checking values",
    "Common error: forgetting absolute values in logs ln|x − r|, not ln(x − r)",
    "Common error: forgetting 1/a in the arctangent ∫ dx/(x²+a²) = (1/a) arctan(x/a) + C",
    "Common error: completing the square incorrectly x² + 4x + 8 = (x + 2)² + 4",
    "Common error: not splitting the quadratic numerator need (A/2)(2x+b)/(x²+bx+c) + const/(x²+bx+c)",
    "Common error: forgetting the reduction formula for higher powers of quadratics",
    "Common error: forgetting the polynomial part after division integrate all terms",
    "Common error: not verifying by differentiation",
  ],
};

export default topic;