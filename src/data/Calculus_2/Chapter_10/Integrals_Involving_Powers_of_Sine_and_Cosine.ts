// filename: IntegralsInvolvingPowersOfSineAndCosine.ts

const topic = {
  id: "integrals-involving-powers-of-sine-and-cosine",
  title: "Integrals Involving Powers of Sine and Cosine",
  summary:
    "A comprehensive guide to evaluating integrals of the form ∫ sinᵐ(x) cosⁿ(x) dx for nonnegative integers m and n, with strategies for odd and even powers, power-reduction identities, and substitution methods. The method depends on the parity of the exponents: if the power of sine is odd, save one factor of sin x and convert the remaining even power sin²x = 1 − cos²x, then substitute u = cos x (with du = −sin x dx); if the power of cosine is odd, save one factor of cos x and convert the remaining even power cos²x = 1 − sin²x, then substitute u = sin x (with du = cos x dx); if both powers are even, use the power-reduction identities sin²x = (1 − cos 2x)/2 and cos²x = (1 + cos 2x)/2 to lower the degree, then expand and integrate term by term, possibly applying power-reduction repeatedly. If both powers are odd, either substitution works; choose whichever gives simpler algebra. The product identity sin x cos x = (1/2) sin 2x provides a shortcut for products where both powers are ≥ 1. After the appropriate substitution, the trigonometric integral reduces to an ordinary polynomial integral ∫ uᵏ du, integrated term by term. This treatment develops the key trigonometric identities, the three main cases (odd sine, odd cosine, both even), the decision guide, a full catalogue of worked examples (sin³x cos²x, sin²x cos³x, sin²x cos²x, sin⁵x cos²x, sin⁴x cos³x, sin³x cos⁵x, sin⁴x, cos⁴x, sin²x cos⁴x), the definite-integral versions, the reduction-formula alternative, the connection to trigonometric substitution and Fourier series, and the fifteen common mistakes that produce wrong answers.",
  details: `
Integrals of the form ∫ sinᵐ(x) cosⁿ(x) dx are a cornerstone of integral calculus. They appear throughout physics and engineering in the analysis of oscillatory systems, in Fourier series, in trigonometric substitution, and in the evaluation of definite integrals representing physical quantities (areas, moments, energies). The method for evaluating them depends on the parity (odd or even) of the exponents m and n. Once you identify the case, the integral reduces to a polynomial, which is straightforward to integrate.

The one-sentence idea:

  For ∫ sinᵐx cosⁿx dx, the parity of the exponents dictates
  the substitution: odd sine power → save one sin x, convert sin²x
  = 1 − cos²x, substitute u = cos x; odd cosine power → save one
  cos x, convert cos²x = 1 − sin²x, substitute u = sin x; both
  even → use power-reduction identities.

The one-formula summary:

  KEY IDENTITIES:

    Pythagorean:        sin²x + cos²x = 1.
    Power-reduction:    sin²x = (1 − cos 2x)/2.
                        cos²x = (1 + cos 2x)/2.
    Double-angle:       sin x cos x = (1/2) sin 2x.

  THE THREE CASES FOR ∫ sinᵐx cosⁿx dx:

    CASE 1 sine power m is ODD:
      Write sinᵐx = sinᵐ⁻¹x · sin x (save one sine).
      Convert sinᵐ⁻¹x = (sin²x)^((m−1)/2) = (1 − cos²x)^((m−1)/2).
      Substitute u = cos x, du = −sin x dx.
      The integral becomes −∫ (1 − u²)^((m−1)/2) · uⁿ du, a polynomial
      in u.

    CASE 2 cosine power n is ODD:
      Write cosⁿx = cosⁿ⁻¹x · cos x (save one cosine).
      Convert cosⁿ⁻¹x = (cos²x)^((n−1)/2) = (1 − sin²x)^((n−1)/2).
      Substitute u = sin x, du = cos x dx.
      The integral becomes ∫ uᵐ (1 − u²)^((n−1)/2) du, a polynomial
      in u.

    CASE 3 both m and n are EVEN:
      Use power-reduction identities to lower the degree:
        sin²x = (1 − cos 2x)/2,   cos²x = (1 + cos 2x)/2.
      Apply repeatedly until all powers are 1 (or apply to the
      product directly).

  THE SHORTCUT FOR sin x cos x:

    sin x cos x = (1/2) sin 2x.

    So sin²x cos²x = (1/4) sin²2x, etc.

  THE GENERAL PRINCIPLE:

    After the appropriate substitution, the trigonometric integral
    becomes a polynomial integral ∫ (polynomial) du, integrated
    term by term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Integrals of the form ∫ sinᵐx cosⁿx dx are evaluated by a systematic, three-case method. The key is to identify the parity of the exponents before integrating.

  THE PROBLEM:

    Evaluate ∫ sinᵐx cosⁿx dx, where m and n are nonnegative integers.

  THE CORE INSIGHT:

    The substitution u = sin x requires a cos x factor to appear in
    the integrand (since du = cos x dx). The substitution u = cos x
    requires a sin x factor (since du = −sin x dx). So:

    • If m is odd, we can factor out one sin x (which will become
      part of du if u = cos x), leaving an even power of sine that
      converts to cosines via sin²x = 1 − cos²x.

    • If n is odd, we can factor out one cos x (which will become
      part of du if u = sin x), leaving an even power of cosine that
      converts to sines via cos²x = 1 − sin²x.

    • If both m and n are even, neither substitution has the needed
      du factor. We must first use power-reduction identities to
      lower the exponents.

  WHY THE METHOD WORKS:

    Once the parity is used to select the right substitution, the
    integrand becomes a polynomial in u (after converting the even
    power of the remaining trig function via the Pythagorean identity).
    Polynomial integrals are straightforward.

  WHY THESE INTEGRALS MATTER:

    • They appear in trigonometric substitution (integration of
      √(a² − x²), √(a² + x²), √(x² − a²)).

    • They appear in Fourier series (computing Fourier coefficients
      requires evaluating integrals of trig powers).

    • They model average values of oscillatory quantities average
      power in an AC circuit, average intensity of a wave, etc.

    • They appear in physics (moments of inertia of rotating bodies,
      electromagnetic field energy, etc.).

  THE DISCIPLINE:

    Identify the parity of m and n. Choose the case. Apply the
    substitution. Convert to polynomial. Integrate. Substitute back.
    Check by differentiating. Every integral of this form reduces to
    this sequence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE IMPORTANT TRIGONOMETRIC IDENTITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Three families of identities are the tools for evaluating these integrals.

  THE PYTHAGOREAN IDENTITY:

    sin²x + cos²x = 1.

    Rearrangements:
      sin²x = 1 − cos²x.
      cos²x = 1 − sin²x.

    These are used to convert an even power of one function into the
    other, preparing for substitution.

  THE POWER-REDUCTION IDENTITIES:

    sin²x = (1 − cos 2x)/2.
    cos²x = (1 + cos 2x)/2.

    These lower an even power (degree 2) to degree 1 (plus a cos 2x
    term). They are used when both powers are even.

    Iterated versions (for higher even powers):
      sin⁴x = (sin²x)² = [(1 − cos 2x)/2]²
            = (1 − 2 cos 2x + cos²2x)/4
            = (1 − 2 cos 2x + (1 + cos 4x)/2)/4
            = (3 − 4 cos 2x + cos 4x)/8.

      cos⁴x = (cos²x)² = [(1 + cos 2x)/2]²
            = (1 + 2 cos 2x + cos²2x)/4
            = (3 + 4 cos 2x + cos 4x)/8.

      sin⁶x = (sin²x)³ = [(1 − cos 2x)/2]³
            = (1 − 3 cos 2x + 3 cos²2x − cos³2x)/8
            = ... (continues with power-reduction).

    General higher even powers require repeated application of the
    power-reduction identity.

  THE PRODUCT (DOUBLE-ANGLE) IDENTITY:

    sin x cos x = (1/2) sin 2x.

    This is used to simplify products where both factors are present:
      sin²x cos²x = (sin x cos x)² = (1/4) sin²2x = (1/8)(1 − cos 4x).

    It is a shortcut when both m and n are ≥ 1 and the exponents are
    even.

  THE DERIVED IDENTITIES:

    From the above, additional identities can be derived:
      sin²x cos²x = (1/8)(1 − cos 4x).
      sin³x cos x = (1/4) sin²2x · ... (usually just use substitution).
      sin²x cos⁴x = (1/16)(1 − cos 2x)(1 + cos 2x)² (expand and reduce).

  THE MEMORY RULE:

    Pythagorean = "convert between sin and cos."
    Power-reduction = "lower the even power."
    Double-angle = "simplify products."

  THE DISCIPLINE:

    Before integrating, check which identities apply. The parity of the
    exponents determines which identities are needed. Using the wrong
    identity makes the integral harder, not easier.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE DECISION GUIDE WHICH CASE APPLIES?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The first step in evaluating ∫ sinᵐx cosⁿx dx is to determine which case applies.

  THE DECISION FLOW:

    Step 1: Is the power of sine (m) odd?
      If YES → Case 1 (save one sin x, substitute u = cos x).
      If NO → Step 2.

    Step 2: Is the power of cosine (n) odd?
      If YES → Case 2 (save one cos x, substitute u = sin x).
      If NO → Step 3.

    Step 3: Both m and n are even.
      → Case 3 (use power-reduction identities).

  THE SPECIAL CASES:

    • If m = 0 (only cosines): the integral is ∫ cosⁿx dx. If n is
      odd, use Case 2; if n is even, use Case 3.

    • If n = 0 (only sines): the integral is ∫ sinᵐx dx. If m is
      odd, use Case 1; if m is even, use Case 3.

    • If both m and n are odd: either Case 1 or Case 2 works; choose
      whichever gives the simpler algebra.

    • If one power is even and the other is odd: use the odd-power
      case (Cases 1 or 2, depending on which is odd).

  THE PARITY TABLE:

    m (sin power)    n (cos power)    Case        Substitution
    ────────────────┼────────────────┼─────────────┼───────────────────
    Odd              Any              Case 1      u = cos x
    Any              Odd              Case 2      u = sin x
    Even             Even             Case 3      Power reduction
    Odd              Odd              Case 1 or 2 Either; choose simpler
    Odd              Even             Case 1      u = cos x
    Even             Odd              Case 2      u = sin x

  WHY THE PARITY OF THE "OTHER" FUNCTION MATTERS:

    When you save one factor of the odd function, the remaining power
    is even. So the "other" function's power (in the original integrand)
    can be any parity it just carries through to the polynomial.

    For example, in ∫ sin³x cos⁴x dx (m = 3 odd, n = 4 even):
      Save one sin x, convert sin²x = 1 − cos²x.
      The integral becomes ∫ (1 − cos²x) cos⁴x sin x dx.
      Substitute u = cos x: −∫ (1 − u²) u⁴ du = −∫ (u⁴ − u⁶) du.
      Integrate: −u⁵/5 + u⁷/7 + C = −cos⁵x/5 + cos⁷x/7 + C.

  THE KEY OBSERVATION:

    Only the parity of the "saved" function's power matters. The other
    function's power can be anything it becomes part of the
    polynomial after substitution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CASE 1 SINE POWER IS ODD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the power of sine (m) is odd, save one sin x and substitute u = cos x.

  THE PROCEDURE:

    Step 1: Rewrite sinᵐx = sinᵐ⁻¹x · sin x (save one sine factor).
    Step 2: Since m − 1 is even, use sin²x = 1 − cos²x to convert:
              sinᵐ⁻¹x = (sin²x)^((m−1)/2) = (1 − cos²x)^((m−1)/2).
    Step 3: Substitute u = cos x, du = −sin x dx.
    Step 4: The integral becomes −∫ (1 − u²)^((m−1)/2) · uⁿ du, a
            polynomial in u.
    Step 5: Integrate term by term.
    Step 6: Substitute back u = cos x.

  THE WORKED EXAMPLE: ∫ sin³x cos²x dx.

    m = 3 (odd), n = 2.

    Step 1: sin³x = sin²x · sin x.

    Step 2: sin²x = 1 − cos²x.

    The integral becomes ∫ (1 − cos²x) cos²x · sin x dx.

    Step 3: Substitute u = cos x, du = −sin x dx.

    Step 4: The integral becomes −∫ (1 − u²) u² du.

    Step 5: −∫ (u² − u⁴) du = −(u³/3 − u⁵/5) + C.

    Step 6: Substitute back: −cos³x/3 + cos⁵x/5 + C.

  WHY THE NEGATIVE SIGN:

    du = −sin x dx, so when you substitute, the integral picks up a
    negative sign (the sin x dx becomes −du). The final polynomial is
    integrated with this minus sign outside.

  THE MEMORY RULE:

    "Odd sine → save a sine, convert sin² = 1 − cos², substitute
    u = cos x."

  THE GENERAL PATTERN:

    For m = 2k + 1 (odd):
      ∫ sin^(2k+1)x · (cos x)^n dx
      = −∫ (1 − u²)^k · uⁿ du,   u = cos x.

  THE COMMON ERROR:

    Forgetting the negative sign from du = −sin x dx. The answer
    should be −(cos-power terms) + (cos-power terms) + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CASE 2 COSINE POWER IS ODD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the power of cosine (n) is odd, save one cos x and substitute u = sin x.

  THE PROCEDURE:

    Step 1: Rewrite cosⁿx = cosⁿ⁻¹x · cos x (save one cosine factor).
    Step 2: Since n − 1 is even, use cos²x = 1 − sin²x to convert:
              cosⁿ⁻¹x = (cos²x)^((n−1)/2) = (1 − sin²x)^((n−1)/2).
    Step 3: Substitute u = sin x, du = cos x dx.
    Step 4: The integral becomes ∫ uᵐ (1 − u²)^((n−1)/2) du, a
            polynomial in u.
    Step 5: Integrate term by term.
    Step 6: Substitute back u = sin x.

  THE WORKED EXAMPLE: ∫ sin²x cos³x dx.

    m = 2 (even), n = 3 (odd).

    Step 1: cos³x = cos²x · cos x.

    Step 2: cos²x = 1 − sin²x.

    The integral becomes ∫ sin²x (1 − sin²x) · cos x dx.

    Step 3: Substitute u = sin x, du = cos x dx.

    Step 4: The integral becomes ∫ u²(1 − u²) du = ∫ (u² − u⁴) du.

    Step 5: u³/3 − u⁵/5 + C.

    Step 6: Substitute back: sin³x/3 − sin⁵x/5 + C.

  WHY THERE IS NO NEGATIVE SIGN:

    du = cos x dx, so the integral has NO minus sign from the
    substitution. The polynomial is integrated with a positive sign.

  THE MEMORY RULE:

    "Odd cosine → save a cosine, convert cos² = 1 − sin², substitute
    u = sin x."

  THE GENERAL PATTERN:

    For n = 2k + 1 (odd):
      ∫ (sin x)^m · cos^(2k+1)x dx
      = ∫ uᵐ (1 − u²)^k du,   u = sin x.

  THE ASYMMETRY BETWEEN CASE 1 AND CASE 2:

    Case 1 (u = cos x) produces a MINUS sign from du = −sin x dx.
    Case 2 (u = sin x) produces NO minus sign from du = cos x dx.

    This asymmetry comes from the derivatives:
      d/dx(cos x) = −sin x.
      d/dx(sin x) = +cos x.

    The sign of the derivative of the "saved" function determines the
    sign of the integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. CASE 3 BOTH POWERS ARE EVEN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When both m and n are even, neither substitution works directly. Use power-reduction identities.

  THE PROCEDURE:

    Step 1: Replace each sin²x with (1 − cos 2x)/2 and each cos²x
            with (1 + cos 2x)/2.
    Step 2: Expand the resulting expression.
    Step 3: Apply power-reduction again if any even powers of sin 2x
            or cos 2x appear.
    Step 4: Integrate term by term.

  THE WORKED EXAMPLE: ∫ sin²x cos²x dx.

    m = 2 (even), n = 2 (even).

    Method A direct power-reduction:
      sin²x cos²x = [(1 − cos 2x)/2] · [(1 + cos 2x)/2]
                  = (1 − cos²2x)/4
                  = (1/4) − (1/4) cos²2x
                  = (1/4) − (1/4) · (1 + cos 4x)/2
                  = (1/4) − (1/8) − (1/8) cos 4x
                  = (1/8) − (1/8) cos 4x.

      ∫ sin²x cos²x dx = ∫ [(1/8) − (1/8) cos 4x] dx
                        = x/8 − sin 4x/32 + C.

    Method B double-angle shortcut:
      sin²x cos²x = (sin x cos x)² = [(1/2) sin 2x]² = (1/4) sin²2x
                  = (1/4) · (1 − cos 4x)/2
                  = (1/8) − (1/8) cos 4x.

      (Same result.)

  THE HIGHER EVEN POWERS:

    For ∫ sin⁴x dx:
      sin⁴x = (sin²x)² = [(1 − cos 2x)/2]²
            = (1 − 2 cos 2x + cos²2x)/4.
      cos²2x = (1 + cos 4x)/2.
      sin⁴x = (1 − 2 cos 2x + (1 + cos 4x)/2)/4
            = (2 − 4 cos 2x + 1 + cos 4x)/8
            = (3 − 4 cos 2x + cos 4x)/8.
      ∫ sin⁴x dx = (3/8)x − (4/8)(sin 2x/2) + (1/8)(sin 4x/4) + C
                  = (3/8)x − (1/4) sin 2x + (1/32) sin 4x + C.

    For ∫ cos⁴x dx:
      cos⁴x = (3 + 4 cos 2x + cos 4x)/8.
      ∫ cos⁴x dx = (3/8)x + (1/4) sin 2x + (1/32) sin 4x + C.

  THE PATTERN FOR HIGHER EVEN POWERS:

    Each application of the power-reduction identity lowers the degree
    by 2 but introduces a cos 2nx term that may itself require
    reduction. The process terminates when all remaining cos terms
    have odd argument (in which case they integrate directly) or
    when all remaining terms are constants and cosines of multiples
    of 2x (which integrate directly).

  THE MEMORY RULE:

    "Both even → power-reduce. Repeat until integrable."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE 1 ∫ sin³x cos²x dx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The classic Case 1 example.

  THE INTEGRAL: ∫ sin³x cos²x dx.

  STEP 1 IDENTIFY THE CASE.

    m = 3 (odd), n = 2 (even).
    Case 1: sine power is odd.

  STEP 2 SAVE ONE SINE.

    sin³x = sin²x · sin x.

    So ∫ sin³x cos²x dx = ∫ sin²x cos²x · sin x dx.

  STEP 3 CONVERT sin²x.

    sin²x = 1 − cos²x.

    So ∫ sin³x cos²x dx = ∫ (1 − cos²x) cos²x · sin x dx.

  STEP 4 SUBSTITUTE.

    u = cos x, du = −sin x dx.
    So sin x dx = −du.

    ∫ (1 − cos²x) cos²x · sin x dx = ∫ (1 − u²) u² · (−du) = −∫ (1 − u²) u² du.

  STEP 5 EXPAND AND INTEGRATE.

    −∫ (u² − u⁴) du = −(u³/3 − u⁵/5) + C = −u³/3 + u⁵/5 + C.

  STEP 6 SUBSTITUTE BACK.

    −cos³x/3 + cos⁵x/5 + C.

  THE FINAL ANSWER:

    ∫ sin³x cos²x dx = −cos³x/3 + cos⁵x/5 + C.

  THE CHECK:

    Differentiate: d/dx(−cos³x/3 + cos⁵x/5)
    = −(3 cos²x)(−sin x)/3 + (5 cos⁴x)(−sin x)/5
    = cos²x sin x − cos⁴x sin x
    = cos²x sin x (1 − cos²x)
    = cos²x sin x · sin²x
    = sin³x cos²x. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE 2 ∫ sin²x cos³x dx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The classic Case 2 example.

  THE INTEGRAL: ∫ sin²x cos³x dx.

  STEP 1 IDENTIFY THE CASE.

    m = 2 (even), n = 3 (odd).
    Case 2: cosine power is odd.

  STEP 2 SAVE ONE COSINE.

    cos³x = cos²x · cos x.

    So ∫ sin²x cos³x dx = ∫ sin²x cos²x · cos x dx.

  STEP 3 CONVERT cos²x.

    cos²x = 1 − sin²x.

    So ∫ sin²x cos³x dx = ∫ sin²x (1 − sin²x) · cos x dx.

  STEP 4 SUBSTITUTE.

    u = sin x, du = cos x dx.

    ∫ sin²x (1 − sin²x) · cos x dx = ∫ u² (1 − u²) du.

  STEP 5 EXPAND AND INTEGRATE.

    ∫ (u² − u⁴) du = u³/3 − u⁵/5 + C.

  STEP 6 SUBSTITUTE BACK.

    sin³x/3 − sin⁵x/5 + C.

  THE FINAL ANSWER:

    ∫ sin²x cos³x dx = sin³x/3 − sin⁵x/5 + C.

  THE CHECK:

    Differentiate: d/dx(sin³x/3 − sin⁵x/5)
    = (3 sin²x cos x)/3 − (5 sin⁴x cos x)/5
    = sin²x cos x − sin⁴x cos x
    = sin²x cos x (1 − sin²x)
    = sin²x cos x · cos²x
    = sin²x cos³x. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE 3 ∫ sin²x cos²x dx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The classic Case 3 example (both even).

  THE INTEGRAL: ∫ sin²x cos²x dx.

  STEP 1 IDENTIFY THE CASE.

    m = 2 (even), n = 2 (even).
    Case 3: both even.

  STEP 2 USE POWER-REDUCTION.

    sin²x cos²x = [(1 − cos 2x)/2] · [(1 + cos 2x)/2]
                = (1 − cos 2x)(1 + cos 2x)/4
                = (1 − cos²2x)/4
                = sin²2x/4  (using 1 − cos²2x = sin²2x)
                = (1/4) · (1 − cos 4x)/2
                = (1 − cos 4x)/8.

  STEP 3 INTEGRATE.

    ∫ sin²x cos²x dx = ∫ (1 − cos 4x)/8 dx
                      = (1/8)∫ dx − (1/8)∫ cos 4x dx
                      = x/8 − (1/8)(sin 4x / 4) + C
                      = x/8 − sin 4x/32 + C.

  THE FINAL ANSWER:

    ∫ sin²x cos²x dx = x/8 − sin 4x/32 + C.

  THE CHECK:

    Differentiate: d/dx(x/8 − sin 4x/32)
    = 1/8 − (4 cos 4x)/32
    = 1/8 − cos 4x/8
    = (1 − cos 4x)/8
    = sin²x cos²x. ✓

  THE SHORTCUT ROUTE:

    sin²x cos²x = (sin x cos x)² = [(1/2) sin 2x]² = (1/4) sin²2x
                = (1/4)(1 − cos 4x)/2 = (1 − cos 4x)/8.

    Same result, faster computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE 4 ∫ sin⁵x cos²x dx (HIGHER ODD POWER)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A higher odd power of sine, still Case 1.

  THE INTEGRAL: ∫ sin⁵x cos²x dx.

  STEP 1 IDENTIFY THE CASE.

    m = 5 (odd), n = 2 (even). Case 1.

  STEP 2 SAVE ONE SINE.

    sin⁵x = sin⁴x · sin x = (sin²x)² · sin x.

  STEP 3 CONVERT sin⁴x.

    sin²x = 1 − cos²x.
    sin⁴x = (1 − cos²x)².

    Integral: ∫ (1 − cos²x)² cos²x · sin x dx.

  STEP 4 SUBSTITUTE.

    u = cos x, du = −sin x dx.

    ∫ (1 − u²)² u² · (−du) = −∫ (1 − u²)² u² du.

  STEP 5 EXPAND.

    (1 − u²)² = 1 − 2u² + u⁴.
    (1 − u²)² u² = u² − 2u⁴ + u⁶.

    Integral: −∫ (u² − 2u⁴ + u⁶) du.

  STEP 6 INTEGRATE.

    −(u³/3 − 2u⁵/5 + u⁷/7) + C = −u³/3 + 2u⁵/5 − u⁷/7 + C.

  STEP 7 SUBSTITUTE BACK.

    −cos³x/3 + 2 cos⁵x/5 − cos⁷x/7 + C.

  THE FINAL ANSWER:

    ∫ sin⁵x cos²x dx = −cos³x/3 + 2 cos⁵x/5 − cos⁷x/7 + C.

  THE CHECK:

    Differentiate:
    d/dx(−cos³x/3 + 2 cos⁵x/5 − cos⁷x/7)
    = −(3 cos²x)(−sin x)/3 + 2(5 cos⁴x)(−sin x)/5 − (7 cos⁶x)(−sin x)/7
    = cos²x sin x − 2 cos⁴x sin x + cos⁶x sin x
    = cos²x sin x (1 − 2 cos²x + cos⁴x)
    = cos²x sin x (1 − cos²x)²
    = cos²x sin x · sin⁴x
    = sin⁵x cos²x. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 5 ∫ sin⁴x cos³x dx (HIGHER ODD POWER OF COSINE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A higher odd power of cosine, Case 2.

  THE INTEGRAL: ∫ sin⁴x cos³x dx.

  STEP 1 IDENTIFY THE CASE.

    m = 4 (even), n = 3 (odd). Case 2.

  STEP 2 SAVE ONE COSINE.

    cos³x = cos²x · cos x.

    So ∫ sin⁴x cos²x · cos x dx.

  STEP 3 CONVERT cos²x.

    cos²x = 1 − sin²x.

    Integral: ∫ sin⁴x (1 − sin²x) · cos x dx.

  STEP 4 SUBSTITUTE.

    u = sin x, du = cos x dx.

    ∫ u⁴(1 − u²) du = ∫ (u⁴ − u⁶) du.

  STEP 5 INTEGRATE.

    u⁵/5 − u⁷/7 + C.

  STEP 6 SUBSTITUTE BACK.

    sin⁵x/5 − sin⁷x/7 + C.

  THE FINAL ANSWER:

    ∫ sin⁴x cos³x dx = sin⁵x/5 − sin⁷x/7 + C.

  THE CHECK:

    Differentiate: d/dx(sin⁵x/5 − sin⁷x/7)
    = (5 sin⁴x cos x)/5 − (7 sin⁶x cos x)/7
    = sin⁴x cos x − sin⁶x cos x
    = sin⁴x cos x (1 − sin²x)
    = sin⁴x cos x · cos²x
    = sin⁴x cos³x. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 6 ∫ sin³x cos⁵x dx (BOTH ODD)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When both powers are odd, either substitution works; choose the simpler algebra.

  THE INTEGRAL: ∫ sin³x cos⁵x dx.

  STEP 1 IDENTIFY THE CASE.

    m = 3 (odd), n = 5 (odd). Both odd choose Case 1 or Case 2.

  OPTION A CASE 1 (save one sine, u = cos x).

    sin³x = sin²x · sin x = (1 − cos²x) · sin x.

    Integral: ∫ (1 − cos²x) cos⁵x · sin x dx.

    u = cos x, du = −sin x dx.

    −∫ (1 − u²) u⁵ du = −∫ (u⁵ − u⁷) du = −(u⁶/6 − u⁸/8) + C
    = −cos⁶x/6 + cos⁸x/8 + C.

  OPTION B CASE 2 (save one cosine, u = sin x).

    cos⁵x = cos⁴x · cos x = (1 − sin²x)² · cos x.

    Integral: ∫ sin³x (1 − sin²x)² · cos x dx.

    u = sin x, du = cos x dx.

    ∫ u³ (1 − u²)² du = ∫ u³ (1 − 2u² + u⁴) du
                      = ∫ (u³ − 2u⁵ + u⁷) du
                      = u⁴/4 − u⁶/3 + u⁸/8 + C
                      = sin⁴x/4 − sin⁶x/3 + sin⁸x/8 + C.

  BOTH ANSWERS ARE CORRECT:

    They differ only by a constant (which is absorbed into C). To see
    this, note that:

    −cos⁶x/6 + cos⁸x/8 + C.

    Use cos²x = 1 − sin²x:
    cos⁶x = (1 − sin²x)³ = 1 − 3 sin²x + 3 sin⁴x − sin⁶x.
    cos⁸x = (1 − sin²x)⁴.

    Expanding gives a polynomial in sin²x, which matches the
    Option B answer plus a constant. The two answers are equivalent.

  THE LESSON:

    When both powers are odd, either substitution works. Choose the
    one that gives the simpler polynomial. In this example, Option A
    gives a polynomial with two terms (u⁵ − u⁷); Option B gives a
    polynomial with three terms (u³ − 2u⁵ + u⁷). Option A is slightly
    simpler.

  THE RECOMMENDATION:

    When both powers are odd, choose the substitution that produces
    the simpler polynomial after expansion. Usually this means saving
    one factor from the smaller odd power (but not always it depends
    on the specific exponents).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 7 ∫ sin⁴x dx (EVEN POWER OF SINE ONLY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A pure even power of sine (n = 0, Case 3).

  THE INTEGRAL: ∫ sin⁴x dx.

  STEP 1 IDENTIFY THE CASE.

    m = 4 (even), n = 0 (even). Case 3.

  STEP 2 POWER-REDUCE.

    sin⁴x = (sin²x)² = [(1 − cos 2x)/2]²
          = (1 − 2 cos 2x + cos²2x)/4
          = (1 − 2 cos 2x + (1 + cos 4x)/2)/4
          = (2 − 4 cos 2x + 1 + cos 4x)/8
          = (3 − 4 cos 2x + cos 4x)/8.

  STEP 3 INTEGRATE.

    ∫ sin⁴x dx = ∫ (3 − 4 cos 2x + cos 4x)/8 dx
                = (3/8)∫ dx − (4/8)∫ cos 2x dx + (1/8)∫ cos 4x dx
                = (3/8)x − (1/2)(sin 2x/2) + (1/8)(sin 4x/4) + C
                = (3/8)x − (1/4) sin 2x + (1/32) sin 4x + C.

  THE FINAL ANSWER:

    ∫ sin⁴x dx = (3/8)x − (1/4) sin 2x + (1/32) sin 4x + C.

  THE CHECK:

    Differentiate: d/dx[(3/8)x − (1/4) sin 2x + (1/32) sin 4x]
    = 3/8 − (1/4)(2 cos 2x) + (1/32)(4 cos 4x)
    = 3/8 − (1/2) cos 2x + (1/8) cos 4x
    = (3 − 4 cos 2x + cos 4x)/8
    = sin⁴x. ✓

  THE GENERAL PATTERN:

    Even powers of sine or cosine are integrated by repeated power-
    reduction. The result is a linear combination of x (from the
    constant term after reduction) and sines/cosines of even multiples
    of x (from the reduced terms).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 8 ∫ cos⁴x dx (EVEN POWER OF COSINE ONLY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The cosine counterpart of the previous example.

  THE INTEGRAL: ∫ cos⁴x dx.

  STEP 1 POWER-REDUCE.

    cos⁴x = (cos²x)² = [(1 + cos 2x)/2]²
          = (1 + 2 cos 2x + cos²2x)/4
          = (1 + 2 cos 2x + (1 + cos 4x)/2)/4
          = (2 + 4 cos 2x + 1 + cos 4x)/8
          = (3 + 4 cos 2x + cos 4x)/8.

  STEP 2 INTEGRATE.

    ∫ cos⁴x dx = ∫ (3 + 4 cos 2x + cos 4x)/8 dx
                = (3/8)x + (1/2)(sin 2x/2) + (1/8)(sin 4x/4) + C
                = (3/8)x + (1/4) sin 2x + (1/32) sin 4x + C.

  THE FINAL ANSWER:

    ∫ cos⁴x dx = (3/8)x + (1/4) sin 2x + (1/32) sin 4x + C.

  THE COMPARISON WITH sin⁴x:

    ∫ sin⁴x dx = (3/8)x − (1/4) sin 2x + (1/32) sin 4x + C.
    ∫ cos⁴x dx = (3/8)x + (1/4) sin 2x + (1/32) sin 4x + C.

    The two differ only in the sign of the sin 2x term (and in the
    sign of the sin 4x term if you look carefully actually the
    sin 4x term has the same sign in both, because cos²2x = (1 +
    cos 4x)/2 appears in both with a positive sign).

    Wait let me re-check. For sin⁴x:
    sin²x = (1 − cos 2x)/2.
    sin⁴x = (1 − 2 cos 2x + cos²2x)/4.
    cos²2x = (1 + cos 4x)/2.
    So sin⁴x = (1 − 2 cos 2x + (1 + cos 4x)/2)/4 = (3 − 4 cos 2x + cos 4x)/8.

    For cos⁴x:
    cos²x = (1 + cos 2x)/2.
    cos⁴x = (1 + 2 cos 2x + cos²2x)/4.
    cos²2x = (1 + cos 4x)/2.
    So cos⁴x = (1 + 2 cos 2x + (1 + cos 4x)/2)/4 = (3 + 4 cos 2x + cos 4x)/8.

    Indeed: the sin 4x term comes from cos 4x (same sign in both),
    but the sin 2x term comes from cos 2x (opposite signs).

    So the integrals differ in the sign of the sin 2x term. The
    sin 4x term is the same.

  THE LESSON:

    The power-reduction for sin⁴x and cos⁴x differs in the sign of
    the sin 2x term, because sin²x = (1 − cos 2x)/2 has a minus sign
    in front of cos 2x, while cos²x = (1 + cos 2x)/2 has a plus sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE 9 ∫ sin²x cos⁴x dx (MIXED EVEN POWERS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A mixed even-power integral, Case 3.

  THE INTEGRAL: ∫ sin²x cos⁴x dx.

  STEP 1 IDENTIFY THE CASE.

    m = 2 (even), n = 4 (even). Case 3.

  STEP 2 USE POWER-REDUCTION.

    sin²x = (1 − cos 2x)/2.
    cos⁴x = (3 + 4 cos 2x + cos 4x)/8.

    sin²x cos⁴x = [(1 − cos 2x)/2] · [(3 + 4 cos 2x + cos 4x)/8]
                = (1/16)(1 − cos 2x)(3 + 4 cos 2x + cos 4x).

  STEP 3 EXPAND.

    (1 − cos 2x)(3 + 4 cos 2x + cos 4x)
    = 3 + 4 cos 2x + cos 4x − 3 cos 2x − 4 cos²2x − cos 2x cos 4x
    = 3 + cos 2x + cos 4x − 4 cos²2x − cos 2x cos 4x.

    Now:
      cos²2x = (1 + cos 4x)/2.
      cos 2x cos 4x = (1/2)[cos(4x − 2x) + cos(4x + 2x)] = (1/2)[cos 2x + cos 6x].

    So:
    3 + cos 2x + cos 4x − 4 · (1 + cos 4x)/2 − (1/2)(cos 2x + cos 6x)
    = 3 + cos 2x + cos 4x − 2 − 2 cos 4x − (1/2) cos 2x − (1/2) cos 6x
    = 1 + (1/2) cos 2x − cos 4x − (1/2) cos 6x.

  STEP 4 INTEGRATE.

    ∫ sin²x cos⁴x dx = (1/16)∫ [1 + (1/2) cos 2x − cos 4x − (1/2) cos 6x] dx
                      = (1/16)[x + (1/4) sin 2x − (1/4) sin 4x − (1/12) sin 6x] + C.

  THE FINAL ANSWER:

    ∫ sin²x cos⁴x dx = (1/16)[x + (1/4) sin 2x − (1/4) sin 4x − (1/12) sin 6x] + C.

  THE COMPLEXITY:

    This example shows that mixed even powers require expanding the
    product of reduced forms. The expansion can be lengthy but is
    always doable with the standard product-to-sum identities
    (cos A cos B = (1/2)[cos(A − B) + cos(A + B)]).

  THE GENERAL PATTERN:

    For ∫ sin^(2k)x cos^(2l)x dx, apply power-reduction to both
    factors (possibly repeatedly), expand the product using
    product-to-sum identities, and integrate the resulting sum of
    cosines (and possibly a constant).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE DEFINITE-INTEGRAL VERSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definite integrals of sinᵐx cosⁿx over specific intervals have special properties.

  OVER A FULL PERIOD [0, 2π]:

    For any m, n with at least one odd, the integral over [0, 2π] is
    generally NOT zero (individual odd powers vanish over [0, 2π],
    but products of odd powers may not).

    For m, n both even, the integral over [0, 2π] is:

      ∫₀^(2π) sinᵐx cosⁿx dx = (2π) · (coefficient from reduction).

    The result is a positive multiple of π.

  OVER A HALF-PERIOD [0, π]:

    For odd m or n, the integral may be nonzero.
    For both even, the integral is generally a positive multiple of π.

  OVER SYMMETRIC INTERVALS [-a, a]:

    For sinᵐx cosⁿx:
      • If m is odd: the integrand is odd (sinᵐ is odd when m is odd,
        and cosⁿ is even), so the integral over [−a, a] is 0.
      • If m is even: the integrand is even, so the integral is
        2∫₀ᵃ sinᵐx cosⁿx dx.

  THE "WALLIS FORMULA" SPECIAL INTEGRALS:

    For ∫₀^(π/2) sinᵐx cosⁿx dx, there is a famous closed-form
    formula (Wallis's formula):

    ∫₀^(π/2) sinᵐx cosⁿx dx = [(m−1)!!(n−1)!! / (m+n)!!] · (π/2 if
    both m,n even; 1 otherwise),

    where (k)!! is the double factorial. This is a shortcut for
    definite integrals over [0, π/2] with nonnegative integer m, n.

  THE PHYSICS CONNECTION:

    Definite integrals over a period appear in the calculation of:
      • RMS (root-mean-square) values of AC signals.
      • Average power in oscillatory systems.
      • Fourier coefficients.
      • Moments of inertia.

    These often reduce to powers of sine and cosine integrated over
    a period.

  THE COMPUTATIONAL EFFICIENCY:

    For definite integrals, the indefinite antiderivative (after
    power-reduction) is evaluated at the endpoints and subtracted.
    The power-reduction approach handles definite integrals in the
    same way as indefinite ones just add the limits.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. REDUCTION FORMULAS AN ALTERNATIVE APPROACH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Reduction formulas provide a recursive method for higher powers, sometimes faster than repeated power-reduction.

  THE REDUCTION FORMULA FOR ∫ sinⁿx dx:

    ∫ sinⁿx dx = −(sinⁿ⁻¹x cos x)/n + ((n − 1)/n) ∫ sinⁿ⁻²x dx.

    This relates the integral of sinⁿ to the integral of sinⁿ⁻².
    Applying it repeatedly reduces the power by 2 each time.

  THE REDUCTION FORMULA FOR ∫ cosⁿx dx:

    ∫ cosⁿx dx = (cosⁿ⁻¹x sin x)/n + ((n − 1)/n) ∫ cosⁿ⁻²x dx.

    Similarly reduces the power by 2 each time.

  THE REDUCTION FORMULA FOR ∫ sinᵐx cosⁿx dx:

    More complex, but the general principle is to relate the integral
    to a similar integral with smaller m + n.

  WHY REDUCTION FORMULAS ARE USEFUL:

    For large powers (e.g., ∫ sin¹⁰x dx), repeated power-reduction
    is tedious. The reduction formula gives a recursive structure
    that can be applied systematically without redoing the algebra
    for each step.

  THE DERIVATION (for sinⁿ):

    Start with the derivative of sinⁿ⁻¹x cos x:

    d/dx[sinⁿ⁻¹x cos x] = (n − 1) sinⁿ⁻²x cos²x − sinⁿx
                         = (n − 1) sinⁿ⁻²x (1 − sin²x) − sinⁿx
                         = (n − 1) sinⁿ⁻²x − n sinⁿx.

    Rearrange:
    n sinⁿx = (n − 1) sinⁿ⁻²x − d/dx[sinⁿ⁻¹x cos x].

    Integrate:
    n ∫ sinⁿx dx = (n − 1) ∫ sinⁿ⁻²x dx − sinⁿ⁻¹x cos x.

    So:
    ∫ sinⁿx dx = −sinⁿ⁻¹x cos x / n + ((n − 1)/n) ∫ sinⁿ⁻²x dx.

  THE PRACTICAL RULE:

    The reduction formula is a faster alternative to repeated power-
    reduction for higher powers. It is especially useful for definite
    integrals (evaluate at the endpoints and use the recursion).

  THE CONNECTION TO POWER-REDUCTION:

    Power-reduction identities are a SPECIAL CASE of reduction
    formulas (they reduce degree 2 to degree 0). Reduction formulas
    generalize this to arbitrary even powers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE CONNECTION TO TRIGONOMETRIC SUBSTITUTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Integrals of powers of sine and cosine appear naturally in trigonometric substitution.

  THE STANDARD SUBSTITUTIONS:

    For integrals involving √(a² − x²): substitute x = a sin θ.
      The integrand becomes a trigonometric expression in θ, often
      involving sinᵐθ cosⁿθ.

    For integrals involving √(a² + x²): substitute x = a tan θ.
      The integrand becomes trigonometric, often involving sec θ and
      tan θ (which convert to sin and cos).

    For integrals involving √(x² − a²): substitute x = a sec θ.
      Similar trigonometric expressions.

  THE CONNECTION:

    After the substitution, you often face ∫ sinᵐθ cosⁿθ dθ, which is
    then evaluated by the cases of this topic.

  THE WORKED EXAMPLE:

    Evaluate ∫ √(1 − x²) dx.

    Substitute x = sin θ, dx = cos θ dθ.
    √(1 − sin²θ) = √(cos²θ) = cos θ (for θ ∈ [−π/2, π/2]).

    Integral becomes ∫ cos θ · cos θ dθ = ∫ cos²θ dθ.

    Power-reduce: ∫ cos²θ dθ = ∫ (1 + cos 2θ)/2 dθ = θ/2 + sin 2θ/4 + C.

    Substitute back: θ = arcsin x, sin 2θ = 2 sin θ cos θ = 2x√(1 − x²).

    Final answer: (1/2) arcsin x + (1/2) x√(1 − x²) + C.

  THE LESSON:

    The trigonometric-substitution integrals often produce powers of
    sin and cos that must be integrated using the cases of this topic.
    Mastering both techniques is essential for advanced integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE CONNECTION TO FOURIER SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Fourier series decomposes periodic functions into sums of sines and cosines, and the coefficients involve integrals of trig powers.

  THE FOURIER COEFFICIENTS:

    For a periodic function f on [−L, L]:

    aₙ = (1/L) ∫₋_L^L f(x) cos(nπx/L) dx.
    bₙ = (1/L) ∫₋_L^L f(x) sin(nπx/L) dx.

    When f itself is a trig function (or a power of one), these
    integrals often become ∫ sinᵐx cosⁿx dx.

  THE ORTHOGONALITY:

    The integrals ∫₀^(2π) sin(mx) sin(nx) dx, ∫₀^(2π) sin(mx) cos(nx) dx,
    etc., are 0 for m ≠ n and π or 2π for m = n. This orthogonality
    is what makes the Fourier series expansion work.

  THE POWER-REDUCTION IN FOURIER ANALYSIS:

    Products of sines and cosines in the Fourier coefficients often
    require power-reduction to evaluate. For example, the Fourier
    coefficient of sin³x requires computing ∫ sin³x cos(nx) dx, which
    is a Case 1 integral.

  THE CONNECTION TO PARSEVAL'S THEOREM:

    Parseval's theorem relates the integral of |f(x)|² to the sum of
    squares of the Fourier coefficients. For f(x) = sin x, the
    integral ∫ |sin x|² dx = ∫ sin²x dx = π (over one period), which
    power-reduces to a simple evaluation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WORKED EXAMPLE 10 ∫ sin⁶x dx (HIGHER EVEN POWER)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A higher even power requiring multiple applications of power-reduction.

  THE INTEGRAL: ∫ sin⁶x dx.

  STEP 1 IDENTIFY THE CASE.

    m = 6 (even), n = 0 (even). Case 3.

  STEP 2 APPLY POWER-REDUCTION TWICE.

    sin⁶x = (sin²x)³ = [(1 − cos 2x)/2]³
          = (1 − 3 cos 2x + 3 cos²2x − cos³2x)/8.

  Now reduce each term:

    3 cos²2x = 3(1 + cos 4x)/2 = 3/2 + (3/2) cos 4x.

    cos³2x = cos²2x · cos 2x = [(1 + cos 4x)/2] cos 2x
           = (1/2) cos 2x + (1/2) cos 4x cos 2x
           = (1/2) cos 2x + (1/4)[cos 2x + cos 6x]
           = (3/4) cos 2x + (1/4) cos 6x.

  STEP 3 COMBINE.

    sin⁶x = (1/8)[1 − 3 cos 2x + (3/2 + (3/2) cos 4x) − ((3/4) cos 2x + (1/4) cos 6x)]
          = (1/8)[1 + 3/2 − 3 cos 2x − (3/4) cos 2x + (3/2) cos 4x − (1/4) cos 6x]
          = (1/8)[5/2 − (15/4) cos 2x + (3/2) cos 4x − (1/4) cos 6x]
          = 5/16 − (15/32) cos 2x + (3/16) cos 4x − (1/32) cos 6x.

  STEP 4 INTEGRATE.

    ∫ sin⁶x dx = (5/16)x − (15/32)(sin 2x / 2) + (3/16)(sin 4x / 4) − (1/32)(sin 6x / 6) + C
                = (5/16)x − (15/64) sin 2x + (3/64) sin 4x − (1/192) sin 6x + C.

  THE FINAL ANSWER:

    ∫ sin⁶x dx = (5/16)x − (15/64) sin 2x + (3/64) sin 4x − (1/192) sin 6x + C.

  THE COMPLEXITY:

    Higher even powers require multiple applications of power-reduction
    and expansion. The final answer is a linear combination of x and
    sines of even multiples of x. This is characteristic of ALL even-
    power integrals: the antiderivative is a polynomial in x plus a
    trigonometric polynomial with even-frequency terms.

  THE GENERAL PATTERN:

    ∫ sin^(2k)x dx = (linear in x) + (sum of sin(2nx) terms).

    ∫ cos^(2k)x dx = (linear in x) + (sum of sin(2nx) terms).

    ∫ sin^(2k)x cos^(2l)x dx = (linear in x) + (sum of sin/cos(2nx) terms).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. WORKED EXAMPLE 11 ∫ sin³x dx (ODD POWER, NO COSINE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A pure odd power of sine (n = 0, Case 1).

  THE INTEGRAL: ∫ sin³x dx.

  STEP 1 IDENTIFY THE CASE.

    m = 3 (odd), n = 0 (even). Case 1.

  STEP 2 SAVE ONE SINE.

    sin³x = sin²x · sin x = (1 − cos²x) · sin x.

  STEP 3 SUBSTITUTE.

    u = cos x, du = −sin x dx.

    ∫ (1 − u²)(−du) = −∫ (1 − u²) du = −(u − u³/3) + C = −u + u³/3 + C.

  STEP 4 SUBSTITUTE BACK.

    −cos x + cos³x/3 + C.

  THE FINAL ANSWER:

    ∫ sin³x dx = −cos x + cos³x/3 + C.

  THE CHECK:

    Differentiate: d/dx(−cos x + cos³x/3)
    = sin x + (3 cos²x)(−sin x)/3
    = sin x − cos²x sin x
    = sin x (1 − cos²x)
    = sin x · sin²x
    = sin³x. ✓

  THE SPECIAL CASE PATTERN:

    When n = 0 (only sine power), the integral ∫ sinᵐx dx is:
      • m odd: Case 1 (save one sine, u = cos x).
      • m even: Case 3 (power-reduction).

    Similarly for ∫ cosⁿx dx:
      • n odd: Case 2 (save one cosine, u = sin x).
      • n even: Case 3 (power-reduction).

  THE PURE-SINE AND PURE-COSINE CASES ARE SUBCASES:

    They are the simplest instances of Cases 1, 2, and 3, with n = 0
    or m = 0 respectively.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Using the wrong substitution for the parity.
    The most common error. If the sine power is odd, use u = cos x.
    If the cosine power is odd, use u = sin x. Mixing them up (e.g.,
    using u = sin x when the sine power is odd) fails because there
    is no cos x factor to serve as du.

  MISTAKE 2: Forgetting the negative sign from du = −sin x dx.
    When substituting u = cos x, the du factor is −sin x dx, so the
    integral picks up a minus sign. Forgetting this gives the wrong
    sign on every term.

  MISTAKE 3: Forgetting to convert the remaining even power.
    When you save one sin x (or cos x), the remaining power is even.
    You MUST convert sinᵐ⁻¹x to (1 − cos²x)^((m−1)/2) you cannot
    leave it as sinᵐ⁻¹x. If you forget this step, the integral is
    not yet a polynomial in u.

  MISTAKE 4: Using power-reduction when one power is odd.
    If one power is odd, use the substitution method (Cases 1 or 2).
    Power-reduction is only for the both-even case. Using power-
    reduction when a power is odd gives a much harder integral than
    necessary.

  MISTAKE 5: Using substitution when both powers are even.
    If both powers are even, neither substitution works directly.
    You must use power-reduction first. Trying to substitute u = sin x
    when both powers are even fails because there is no cos x factor
    to serve as du.

  MISTAKE 6: Misapplying the power-reduction identity.
    sin²x = (1 − cos 2x)/2, NOT (1 + cos 2x)/2.
    cos²x = (1 + cos 2x)/2, NOT (1 − cos 2x)/2.
    The signs differ. Confusing them gives wrong answers.

  MISTAKE 7: Forgetting the factor of 1/2 in the power-reduction.
    sin²x = (1 − cos 2x)/2, NOT (1 − cos 2x). The 1/2 is essential.
    Forgetting it doubles the answer.

  MISTAKE 8: Forgetting to handle higher even powers recursively.
    For sin⁴x, you need to apply power-reduction to sin²x AND then
    to the resulting cos²2x term. Stopping after one application
    gives an incomplete answer.

  MISTAKE 9: Expanding incorrectly when multiplying reduced terms.
    When multiplying (1 − cos 2x)(1 + cos 2x)/4, you get (1 − cos²2x)/4,
    which then reduces further. Be careful with the algebra.

  MISTAKE 10: Forgetting the constant of integration.
    Every indefinite integral needs + C. Omitting it is a common error.

  MISTAKE 11: Misapplying the double-angle identity.
    sin x cos x = (1/2) sin 2x, NOT sin 2x. Forgetting the 1/2 gives
    the wrong factor.

  MISTAKE 12: Forgetting the chain-rule factor when integrating cos 2x.
    ∫ cos 2x dx = (1/2) sin 2x + C, NOT sin 2x + C. The 1/2 comes
    from the chain rule in reverse.

  MISTAKE 13: Incorrectly evaluating definite integrals.
    When evaluating over a period [0, 2π] or a half-period [0, π],
    some terms vanish (because sin(kπ) = 0 for integer k) and some
    do not. Evaluate carefully at the endpoints.

  MISTAKE 14: Confusing the signs in Case 1 vs. Case 2.
    Case 1 (u = cos x) introduces a MINUS sign from du = −sin x dx.
    Case 2 (u = sin x) introduces NO sign from du = cos x dx. The
    final answers have different sign patterns.

  MISTAKE 15: Forgetting that ∫ sin x cos x dx can be done by
    substitution.

    ∫ sin x cos x dx = (1/2) sin²x + C (u = sin x) or
                      = −(1/2) cos²x + C (u = cos x) or
                      = −(1/4) cos 2x + C (double-angle).

    All three answers are equivalent (differ by a constant). Do not
    be alarmed if your answer differs from the textbook's by a sign
    check by differentiating.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE KEY IDENTITIES
    Pythagorean:       sin²x + cos²x = 1.
    Power-reduction:   sin²x = (1 − cos 2x)/2.
                       cos²x = (1 + cos 2x)/2.
    Double-angle:      sin x cos x = (1/2) sin 2x.

  THE THREE CASES
    CASE 1 m odd:
      Save one sin x, convert sin²x = 1 − cos²x, substitute u = cos x
      (du = −sin x dx). Result: −∫ (1 − u²)^((m−1)/2) uⁿ du.

    CASE 2 n odd:
      Save one cos x, convert cos²x = 1 − sin²x, substitute u = sin x
      (du = cos x dx). Result: ∫ uᵐ (1 − u²)^((n−1)/2) du.

    CASE 3 both m and n even:
      Use power-reduction identities repeatedly. Result: linear in x
      plus sines/cosines of even multiples of x.

  THE DECISION GUIDE
    1. Is the sine power odd?  → Case 1 (u = cos x).
    2. Is the cosine power odd? → Case 2 (u = sin x).
    3. Both even?               → Case 3 (power-reduction).

  THE MEMORY RULE
    "Odd sine → save a sine, u = cos."
    "Odd cosine → save a cosine, u = sin."
    "Both even → power-reduce."

  THE SIGN PATTERN
    Case 1: MINUS sign from du = −sin x dx.
    Case 2: NO sign from du = cos x dx.
    Case 3: depends on the reduction.

  THE WORKED EXAMPLES (summary)
    ∫ sin³x cos²x dx = −cos³x/3 + cos⁵x/5 + C.
    ∫ sin²x cos³x dx = sin³x/3 − sin⁵x/5 + C.
    ∫ sin²x cos²x dx = x/8 − sin 4x/32 + C.
    ∫ sin⁵x cos²x dx = −cos³x/3 + 2 cos⁵x/5 − cos⁷x/7 + C.
    ∫ sin⁴x cos³x dx = sin⁵x/5 − sin⁷x/7 + C.
    ∫ sin³x cos⁵x dx = −cos⁶x/6 + cos⁸x/8 + C (or equivalently
                       sin⁴x/4 − sin⁶x/3 + sin⁸x/8 + C).
    ∫ sin⁴x dx = (3/8)x − (1/4) sin 2x + (1/32) sin 4x + C.
    ∫ cos⁴x dx = (3/8)x + (1/4) sin 2x + (1/32) sin 4x + C.
    ∫ sin²x cos⁴x dx = (1/16)[x + (1/4) sin 2x − (1/4) sin 4x − (1/12) sin 6x] + C.
    ∫ sin⁶x dx = (5/16)x − (15/64) sin 2x + (3/64) sin 4x − (1/192) sin 6x + C.
    ∫ sin³x dx = −cos x + cos³x/3 + C.

  THE DEFINITE-INTEGRAL VERSIONS
    Over [0, 2π]: odd powers vanish; even powers give multiples of π.
    Over [−a, a]: sinᵐx (m odd) is odd ⇒ integral is 0;
                  sinᵐx (m even) is even ⇒ integral is 2∫₀ᵃ.
    Wallis's formula: closed form for ∫₀^(π/2) sinᵐx cosⁿx dx.

  THE REDUCTION-FORMULA ALTERNATIVE
    ∫ sinⁿx dx = −(sinⁿ⁻¹x cos x)/n + ((n − 1)/n) ∫ sinⁿ⁻²x dx.
    ∫ cosⁿx dx = (cosⁿ⁻¹x sin x)/n + ((n − 1)/n) ∫ cosⁿ⁻²x dx.

  THE COMMON ERRORS
    Wrong substitution for the parity (Case 1 vs Case 2).
    Forgetting the minus sign from du = −sin x dx in Case 1.
    Forgetting to convert the remaining even power.
    Using power-reduction when one power is odd.
    Using substitution when both powers are even.
    Misapplying power-reduction (wrong sign or missing 1/2).
    Forgetting to handle higher even powers recursively.
    Forgetting the constant of integration.
    Forgetting the 1/2 in sin x cos x = (1/2) sin 2x.
    Forgetting the chain-rule factor in ∫ cos 2x dx = (1/2) sin 2x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Integrals of the form ∫ sinᵐx cosⁿx dx are evaluated by a systematic
  three-case method determined by the parity of the exponents. If one
  power is odd, save one factor of that function and substitute the
  other; if both powers are even, use power-reduction identities. Once
  the substitution is made, the integral reduces to a polynomial and
  is integrated term by term.

The five operational truths:

  1. The parity of the exponents determines the case.
       If the sine power is odd, save one sine and substitute u = cos x.
       If the cosine power is odd, save one cosine and substitute
       u = sin x. If both powers are even, use power-reduction. This
       classification is the first and most important step using the
       wrong case produces either a much harder integral or an
       incorrect answer.

  2. The substitution converts the integral to a polynomial.
       After factoring out the saved sine (or cosine) and converting
       the remaining even power via the Pythagorean identity, the
       integral becomes a polynomial in u. This is the entire point
       of the method polynomial integrals are straightforward.

  3. The sign from du depends on the substitution.
       For u = cos x, du = −sin x dx introduces a MINUS sign. For
       u = sin x, du = cos x dx introduces NO sign. The final answer
       in Case 1 has a different sign pattern from Case 2, reflecting
       the sign of the derivative of the substituted function.

  4. Both-even powers require power-reduction.
       When m and n are both even, neither substitution works directly.
       Use sin²x = (1 − cos 2x)/2 and cos²x = (1 + cos 2x)/2 repeatedly
       to lower the degree, then integrate the resulting linear
       combination of x and sines/cosines of even multiples of x.

  5. The method generalizes and connects to broader calculus.
       These integrals appear in trigonometric substitution, Fourier
       series, and the analysis of oscillatory phenomena. The
       reduction-formula alternative (for higher powers) and the
       Wallis formula (for ∫₀^(π/2)) provide specialized tools. The
       parity-based method is the foundation for all of them.

The connection to the rest of calculus:

  The chain of implications is:

    Trig identities  →  Pythagorean, power-reduction, double-angle.
    Parity analysis  →  determine the case.
    Substitution  →  convert to polynomial.
    Polynomial integration  →  evaluate.
    Back-substitution  →  express in terms of original variable.
    Verification  →  differentiate to check.

  The topic connects to:

    • Differentiation of sine and cosine: the derivatives d/dx(sin) = cos
      and d/dx(cos) = −sin are the reverse of the integration formulas.

    • Trigonometric identities: the Pythagorean and power-reduction
      identities are the tools that make the reduction possible.

    • U-substitution: the substitution step is a direct application of
      the standard technique, with u = cos x or u = sin x.

    • Trigonometric substitution: integrals of √(a² − x²) etc. reduce
      to powers-of-sin-and-cos integrals.

    • Fourier series: the Fourier coefficients involve integrals of
      products of trig functions, often powers.

    • Reduction formulas: for large powers, recursive methods reduce
      the exponent by 2 per step.

    • Definite integrals and Wallis's formula: over [0, π/2],
      these integrals have closed forms with double factorials.

    • Physics: RMS values, power in AC circuits, moments of inertia,
      and other physical quantities involve these integrals.

  The single most important formula:
    For ∫ sinᵐx cosⁿx dx:
      • m odd: save one sin x, convert sin²x = 1 − cos²x, u = cos x.
      • n odd: save one cos x, convert cos²x = 1 − sin²x, u = sin x.
      • both even: sin²x = (1 − cos 2x)/2, cos²x = (1 + cos 2x)/2.

  The single most important discipline:
    Identify the parity of the exponents, choose the case, apply the
    substitution, convert to polynomial, integrate, substitute back.
    Remember the sign from du (minus in Case 1, no sign in Case 2).
    Power-reduce when both powers are even. Verify by differentiating.
    Every integral of this form reduces to this sequence, and every
    common error is a failure to follow it.
  `,
  examples: [
    "∫ sin³x cos²x dx: m = 3 odd → save one sin x; sin³x = sin²x·sin x = (1−cos²x)·sin x; u = cos x; −∫(1−u²)u² du = −u³/3 + u⁵/5 + C = −cos³x/3 + cos⁵x/5 + C",
    "∫ sin²x cos³x dx: n = 3 odd → save one cos x; cos³x = cos²x·cos x = (1−sin²x)·cos x; u = sin x; ∫u²(1−u²) du = u³/3 − u⁵/5 + C = sin³x/3 − sin⁵x/5 + C",
    "∫ sin²x cos²x dx: both even → sin²x cos²x = (1/8)(1 − cos 4x); ∫ = x/8 − sin 4x/32 + C",
    "∫ sin⁵x cos²x dx: m = 5 odd → save one sin x; sin⁵x = (1−cos²x)²·sin x; u = cos x; −∫(1−u²)²u² du = −cos³x/3 + 2cos⁵x/5 − cos⁷x/7 + C",
    "∫ sin⁴x cos³x dx: n = 3 odd → save one cos x; cos³x = (1−sin²x)·cos x; u = sin x; ∫u⁴(1−u²) du = sin⁵x/5 − sin⁷x/7 + C",
    "∫ sin³x cos⁵x dx: both odd → either substitution; Option A (u = cos x): −∫(1−u²)u⁵ du = −cos⁶x/6 + cos⁸x/8 + C; Option B (u = sin x): ∫u³(1−u²)² du = sin⁴x/4 − sin⁶x/3 + sin⁸x/8 + C; both equivalent",
    "∫ sin⁴x dx: m = 4 even, n = 0 even → power-reduce: sin⁴x = (3 − 4 cos 2x + cos 4x)/8; ∫ = (3/8)x − (1/4) sin 2x + (1/32) sin 4x + C",
    "∫ cos⁴x dx: both even → cos⁴x = (3 + 4 cos 2x + cos 4x)/8; ∫ = (3/8)x + (1/4) sin 2x + (1/32) sin 4x + C",
    "∫ sin²x cos⁴x dx: both even → expand (1−cos 2x)(3+4cos 2x+cos 4x)/16; reduces to (1/16)[x + (1/4) sin 2x − (1/4) sin 4x − (1/12) sin 6x] + C",
    "∫ sin⁶x dx: m = 6 even → power-reduce twice; sin⁶x = 5/16 − (15/32) cos 2x + (3/16) cos 4x − (1/32) cos 6x; ∫ = (5/16)x − (15/64) sin 2x + (3/64) sin 4x − (1/192) sin 6x + C",
    "∫ sin³x dx: m = 3 odd, n = 0 even → save one sin x; u = cos x; −∫(1−u²) du = −cos x + cos³x/3 + C",
    "∫ cos³x dx: n = 3 odd, m = 0 even → save one cos x; u = sin x; ∫(1−u²) du = sin x − sin³x/3 + C",
    "The key identities: sin²x + cos²x = 1; sin²x = (1 − cos 2x)/2; cos²x = (1 + cos 2x)/2; sin x cos x = (1/2) sin 2x",
    "Case 1 (m odd): save one sin x, convert sin²x = 1 − cos²x, u = cos x; du = −sin x dx introduces MINUS sign",
    "Case 2 (n odd): save one cos x, convert cos²x = 1 − sin²x, u = sin x; du = cos x dx introduces NO sign",
    "Case 3 (both even): power-reduce with sin²x = (1 − cos 2x)/2 and cos²x = (1 + cos 2x)/2; result is linear in x plus sines/cosines of even multiples",
    "The decision guide: 1. Is m odd? → Case 1. 2. Is n odd? → Case 2. 3. Both even → Case 3",
    "The sign pattern: Case 1 has a minus sign (from du = −sin x dx); Case 2 has no sign (from du = cos x dx)",
    "The double-angle shortcut: sin x cos x = (1/2) sin 2x; sin²x cos²x = (1/8)(1 − cos 4x)",
    "Higher even powers: sin⁴x = (3 − 4 cos 2x + cos 4x)/8; cos⁴x = (3 + 4 cos 2x + cos 4x)/8; sin⁶x = 5/16 − (15/32) cos 2x + (3/16) cos 4x − (1/32) cos 6x",
    "The definite-integral connection: over [0, 2π], odd powers of sin or cos vanish; over [−a, a], sinᵐx (m odd) gives 0 integral by oddness",
    "Wallis's formula: ∫₀^(π/2) sinᵐx cosⁿx dx has a closed form with double factorials π/2 if both even, 1 otherwise, times a ratio of double factorials",
    "The reduction formula: ∫ sinⁿx dx = −(sinⁿ⁻¹x cos x)/n + ((n−1)/n) ∫ sinⁿ⁻²x dx; reduces degree by 2 per step",
    "The reduction formula: ∫ cosⁿx dx = (cosⁿ⁻¹x sin x)/n + ((n−1)/n) ∫ cosⁿ⁻²x dx",
    "The trigonometric substitution connection: ∫ √(1 − x²) dx → x = sin θ → ∫ cos²θ dθ → (1/2) arcsin x + (1/2) x√(1 − x²) + C",
    "The Fourier connection: Fourier coefficients involve integrals of trig powers; power-reduction is used to evaluate them",
    "The check: differentiate the antiderivative to recover the original integrand",
    "Common error: wrong substitution for the parity use u = cos x for odd sine, u = sin x for odd cosine",
    "Common error: forgetting the minus sign from du = −sin x dx in Case 1",
    "Common error: forgetting to convert the remaining even power sinᵐ⁻¹x must become (1 − cos²x)^((m−1)/2)",
    "Common error: using power-reduction when one power is odd use substitution instead",
    "Common error: using substitution when both powers are even use power-reduction instead",
    "Common error: misapplying power-reduction sin²x = (1 − cos 2x)/2 (not plus), cos²x = (1 + cos 2x)/2 (not minus)",
    "Common error: forgetting the 1/2 factor in power-reduction",
    "Common error: forgetting to handle higher even powers recursively",
    "Common error: forgetting the constant of integration",
    "Common error: forgetting the 1/2 in sin x cos x = (1/2) sin 2x",
    "Common error: forgetting the chain-rule factor in ∫ cos 2x dx = (1/2) sin 2x",
    "The Big Idea: parity of exponents determines the case; odd sine → save one sin, u = cos x (minus sign); odd cosine → save one cos, u = sin x (no sign); both even → power-reduction; after substitution, integrate as polynomial; verify by differentiating",
  ],
};

export default topic;