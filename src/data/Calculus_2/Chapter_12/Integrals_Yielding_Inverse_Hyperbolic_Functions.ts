// filename: IntegralsYieldingInverseHyperbolicFunctions.ts

const topic = {
  id: "integrals-yielding-inverse-hyperbolic-functions",
  title: "Integrals Yielding Inverse Hyperbolic Functions",
  summary:
    "An expanded guide to integrals whose antiderivatives involve the inverse hyperbolic functions sinh⁻¹, cosh⁻¹, tanh⁻¹, coth⁻¹, sech⁻¹ and csch⁻¹. Covers the prerequisite derivative table, the three main forms and their logarithmic equivalents, the domain restrictions that decide which form applies, completing the square, linear arguments inside radicals, the radical integrals √(x² + a²) and √(x² − a²), hyperbolic substitution, the comparison with inverse trigonometric integrals, recognition patterns, worked examples, definite and improper integrals, common mistakes, and a practice set with solutions.",
  details: `
Some integrands have no elementary antiderivative built from algebraic,
exponential, logarithmic or trigonometric functions, but their antiderivatives
are perfectly elementary when we allow the inverse hyperbolic functions. The
classic example is

  ∫ dx/√(x² + 1) = sinh⁻¹ x + C.

The subject is the mirror image of the inverse trigonometric integrals. The
decisive difference is the SIGN inside the radical or in the denominator:

  a² − x²   →   inverse trigonometric   (sin⁻¹, tan⁻¹, sec⁻¹ …)
  x² + a²   →   inverse hyperbolic       (sinh⁻¹, tanh⁻¹ …)
  x² − a²   →   inverse hyperbolic       (cosh⁻¹, coth⁻¹) or a logarithm.

Everything in this guide is built on that sign table plus the derivative table
of the inverse hyperbolic functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the derivative of the six inverse hyperbolic functions (Section 1);
  - the definition of the inverse hyperbolic functions via logarithms;
  - u-substitution and the chain-rule factor (1/a) for a scaled argument;
  - the difference of squares factorization x² − a² = (x − a)(x + a);
  - completing the square for a quadratic ax² + bx + c;
  - the basic inverse trigonometric integral formulas, for comparison;
  - why an indefinite integral always carries +C.

The single most common error in this topic is picking the wrong form
(sinh⁻¹ vs cosh⁻¹ vs tanh⁻¹) because the sign pattern of the integrand was not
read carefully. Once the sign pattern is read correctly, the answer follows in
one or two lines.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DERIVATIVE TABLE OF THE INVERSE HYPERBOLIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every integral in this guide is the reverse of one of these six derivatives.

  FUNCTION       DERIVATIVE                        DOMAIN
  ─────────────  ───────────────────────────────   ─────────────────
  sinh⁻¹ x       1/√(x² + 1)                      all real x
  cosh⁻¹ x       1/√(x² − 1)                      x > 1
  tanh⁻¹ x       1/(1 − x²)                       |x| < 1
  coth⁻¹ x       1/(1 − x²)                       |x| > 1
  sech⁻¹ x       −1/(x√(1 − x²))                  0 < x < 1
  csch⁻¹ x       −1/(|x|√(1 + x²))                x ≠ 0

The four that matter for elementary integrals are the first four. sech⁻¹ and
csch⁻¹ appear rarely and always after algebraic rearrangement.

The logarithmic definitions that accompany the derivatives are:

  sinh⁻¹ x = ln(x + √(x² + 1))               (all real x)
  cosh⁻¹ x = ln(x + √(x² − 1))               (x ≥ 1)
  tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x))       (|x| < 1)
  coth⁻¹ x = (1/2) ln((x + 1)/(x − 1))       (|x| > 1)
  sech⁻¹ x = ln((1 + √(1 − x²))/x)           (0 < x ≤ 1)
  csch⁻¹ x = ln((1 + √(1 + x²))/|x|)         (x ≠ 0)

The logarithmic definitions are why the antiderivatives of the reciprocal-radical
integrands always take a logarithm form as an alternative representation: the
inverse hyperbolic function IS a logarithm.

Chain-rule versions. For a differentiable u(x):

  d/dx sinh⁻¹ u = u′ / √(u² + 1)
  d/dx cosh⁻¹ u = u′ / √(u² − 1)
  d/dx tanh⁻¹ u = u′ / (1 − u²)
  d/dx coth⁻¹ u = u′ / (1 − u²)

The scaled-argument versions are the ones actually used in the integration
formulas. For example:

  d/dx sinh⁻¹(x/a) = (1/a) / √((x/a)² + 1) = 1/√(x² + a²).

  d/dx cosh⁻¹(x/a) = (1/a) / √((x/a)² − 1) = 1/√(x² − a²).

  d/dx tanh⁻¹(x/a) = (1/a) / (1 − (x/a)²) = a/(a² − x²).

  d/dx coth⁻¹(x/a) = (1/a) / (1 − (x/a)²) = a/(a² − x²).

Notice the remarkable fact that tanh⁻¹ and coth⁻¹ have the SAME derivative
formula on their respective domains: 1/(1 − x²). They differ only in which
domain they apply to: tanh⁻¹ for |x| < 1, coth⁻¹ for |x| > 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An integral yields an inverse hyperbolic function precisely when the integrand
matches the derivative of an inverse hyperbolic function up to a constant
multiple. Just as

  d/dx (ln x) = 1/x   ⇒   ∫ dx/x = ln|x| + C,

we have

  d/dx (sinh⁻¹ x) = 1/√(x² + 1)   ⇒   ∫ dx/√(x² + 1) = sinh⁻¹ x + C.

Integration is therefore a recognition exercise: given a rational function or
radical, look at its sign pattern, match it to one of the six derivative
templates, adjust the constant by u-substitution, and add C.

The general principle is:

  ∫ du/√(u² + a²) = sinh⁻¹(u/a) + C,
  ∫ du/√(u² − a²) = cosh⁻¹(u/a) + C   (u > a > 0),
  ∫ du/(a² − u²) = (1/a) tanh⁻¹(u/a) + C   (|u| < a),
  ∫ du/(u² − a²) = (1/(2a)) ln|(u − a)/(u + a)| + C   (all u ≠ ±a).

The last formula avoids the domain split of tanh⁻¹/coth⁻¹ entirely, which is
why it is the safest form to use whenever a definite integral or a sign
question is involved.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. INTEGRAL YIELDING INVERSE HYPERBOLIC SINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The fundamental formula is

  ∫ dx/√(x² + a²) = sinh⁻¹(x/a) + C      (a > 0).

The logarithmic equivalent is

  ∫ dx/√(x² + a²) = ln(x + √(x² + a²)) + C.

No absolute value is needed in the logarithm, because x + √(x² + a²) > 0 for
all real x: the radical √(x² + a²) exceeds |x|, so the sum is always positive.

Why the formula works. Recall

  d/dx sinh⁻¹ x = 1/√(x² + 1).

Replace x with x/a. By the chain rule,

  d/dx sinh⁻¹(x/a) = (1/a) · 1/√((x/a)² + 1).

Simplify the radical:

  √((x/a)² + 1) = √(x²/a² + 1) = √((x² + a²)/a²) = √(x² + a²)/a.

Hence

  d/dx sinh⁻¹(x/a) = (1/a) · a/√(x² + a²) = 1/√(x² + a²).

So sinh⁻¹(x/a) is the antiderivative of 1/√(x² + a²).   ✔

Equivalence of the two forms. The difference between sinh⁻¹(x/a) and
ln(x + √(x² + a²)) is the constant ln a:

  sinh⁻¹(x/a) = ln(x/a + √(x²/a² + 1)) = ln((x + √(x² + a²))/a)
              = ln(x + √(x² + a²)) − ln a.

The −ln a is absorbed into C, so both forms are equally correct.

Worked example 3.1
  Evaluate ∫ dx/√(x² + 9).
  Here a² = 9, so a = 3. Hence
    = sinh⁻¹(x/3) + C = ln(x + √(x² + 9)) + C.

Worked example 3.2
  Evaluate ∫ dx/√(x² + 25).
  a = 5, so
    = sinh⁻¹(x/5) + C = ln(x + √(x² + 25)) + C.

Worked example 3.3
  Evaluate ∫ dx/√(4x² + 9).
  Write 4x² + 9 = (2x)² + 3². Let u = 2x, du = 2 dx, dx = du/2.
    = (1/2) ∫ du/√(u² + 9)
    = (1/2) sinh⁻¹(u/3) + C
    = (1/2) sinh⁻¹(2x/3) + C.

Worked example 3.4
  Evaluate ∫ 3 dx/√(9x² + 4).
  Write 9x² + 4 = (3x)² + 2². Let u = 3x, du = 3 dx, so 3 dx = du.
    = ∫ du/√(u² + 4)
    = sinh⁻¹(u/2) + C
    = sinh⁻¹(3x/2) + C.

Worked example 3.5
  Evaluate ∫ dx/√(x² + 1).
  a = 1, so
    = sinh⁻¹ x + C = ln(x + √(x² + 1)) + C.

Worked example 3.6 (a numerical check)
  Evaluate ∫₀¹ dx/√(x² + 1).
  Antiderivative: sinh⁻¹ x. So
    = sinh⁻¹(1) − sinh⁻¹(0) = sinh⁻¹(1) − 0 = ln(1 + √2) ≈ 0.8814.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. INTEGRAL YIELDING INVERSE HYPERBOLIC COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The second fundamental form is

  ∫ dx/√(x² − a²) = cosh⁻¹(x/a) + C      (x > a > 0).

The logarithmic equivalent is

  ∫ dx/√(x² − a²) = ln|x + √(x² − a²)| + C.

Absolute value is used here because for x < −a, x + √(x² − a²) can be negative.
For the standard domain x > a, the absolute value can be dropped:
ln(x + √(x² − a²)).

Why the domain matters. The radical √(x² − a²) is real only when

  x² − a² ≥ 0   ⇔   |x| ≥ a.

The inverse cosine cosh⁻¹ is defined only for arguments ≥ 1. So the form
cosh⁻¹(x/a) requires x/a ≥ 1, i.e. x ≥ a. For x ≤ −a, we must use
cosh⁻¹(|x|/a) or the logarithmic form, because cosh⁻¹ is not an odd function.

Why the formula works. Recall

  d/dx cosh⁻¹ x = 1/√(x² − 1)      (x > 1).

Scaling x → x/a and applying the chain rule:

  d/dx cosh⁻¹(x/a) = (1/a) · 1/√((x/a)² − 1)
                  = (1/a) · a/√(x² − a²)
                  = 1/√(x² − a²).

So cosh⁻¹(x/a) is the antiderivative of 1/√(x² − a²) on x > a.   ✔

Worked example 4.1
  Evaluate ∫ dx/√(x² − 16).
  a² = 16, so a = 4. Hence
    = cosh⁻¹(x/4) + C   (x > 4)
    = ln|x + √(x² − 16)| + C.

Worked example 4.2
  Evaluate ∫ dx/√(x² − 9).
  a = 3, so
    = cosh⁻¹(x/3) + C   (x > 3)
    = ln|x + √(x² − 9)| + C.

Worked example 4.3
  Evaluate ∫ dx/√(4x² − 25).
  Write 4x² − 25 = (2x)² − 5². Let u = 2x, du = 2 dx, dx = du/2.
    = (1/2) ∫ du/√(u² − 25)
    = (1/2) cosh⁻¹(u/5) + C   (u > 5)
    = (1/2) cosh⁻¹(2x/5) + C.

Worked example 4.4
  Evaluate ∫ dx/√(x² − 1).
  a = 1, so
    = cosh⁻¹ x + C   (x > 1)
    = ln(x + √(x² − 1)) + C.

Worked example 4.5 (numerical check)
  Evaluate ∫₂^⁵ dx/√(x² − 9).
  Antiderivative: cosh⁻¹(x/3) + C. So
    = cosh⁻¹(5/3) − cosh⁻¹(2/3).
  cosh⁻¹(2/3) is not real (2/3 < 1). The lower limit is below the domain of
  the integrand. The integrand √(x² − 9) is real only for x ≥ 3, so the
  integral is really ∫₃^⁵, which is improper at x = 3 but converges:
    = cosh⁻¹(5/3) − lim_{x→3⁺} cosh⁻¹(x/3) = cosh⁻¹(5/3) − 0
    = ln(5/3 + √(25/9 − 1)) = ln(5/3 + 4/3) = ln(3) ≈ 1.0986.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. INTEGRAL YIELDING INVERSE HYPERBOLIC TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The third fundamental form is

  ∫ dx/(a² − x²) = (1/a) tanh⁻¹(x/a) + C      (|x| < a, a > 0).

The logarithmic equivalent is

  ∫ dx/(a² − x²) = (1/(2a)) ln|(a + x)/(a − x)| + C.

The absolute value in the logarithm is needed in general; on |x| < a the
quantity (a + x)/(a − x) is positive, so the absolute value can be dropped.

Why the formula works. Recall

  d/dx tanh⁻¹ x = 1/(1 − x²)     (|x| < 1).

Scaling x → x/a and applying the chain rule:

  d/dx tanh⁻¹(x/a) = (1/a) · 1/(1 − (x/a)²)
                  = (1/a) · a²/(a² − x²)
                  = a/(a² − x²).

Then multiply by 1/a:

  d/dx [(1/a) tanh⁻¹(x/a)] = 1/(a² − x²).

So (1/a) tanh⁻¹(x/a) is the antiderivative of 1/(a² − x²) for |x| < a.   ✔

The logarithmic form is the direct algebraic one, obtained by partial fractions:

  1/(a² − x²) = 1/((a − x)(a + x)) = (1/(2a))[1/(a − x) + 1/(a + x)].

Integrating term by term:

  ∫ dx/(a² − x²) = (1/(2a))[−ln|a − x| + ln|a + x|] + C
                = (1/(2a)) ln|(a + x)/(a − x)| + C.

This form is valid on ALL intervals where the integrand is defined (i.e. for
all x ≠ ±a), not just for |x| < a. It is therefore the safest form for definite
integrals.

Worked example 5.1
  Evaluate ∫ dx/(25 − x²).
  a² = 25, so a = 5. Hence
    = (1/5) tanh⁻¹(x/5) + C   (|x| < 5)
    = (1/10) ln|(5 + x)/(5 − x)| + C.

Worked example 5.2
  Evaluate ∫ dx/(9 − x²).
  a = 3, so
    = (1/3) tanh⁻¹(x/3) + C   (|x| < 3)
    = (1/6) ln|(3 + x)/(3 − x)| + C.

Worked example 5.3
  Evaluate ∫ dx/(1 − x²).
  a = 1, so
    = tanh⁻¹ x + C   (|x| < 1)
    = (1/2) ln|(1 + x)/(1 − x)| + C.

Worked example 5.4
  Evaluate ∫ dx/(4 − 9x²).
  Write 4 − 9x² = 4 − (3x)². Let u = 3x, du = 3 dx, dx = du/3.
    = (1/3) ∫ du/(4 − u²)
    = (1/3)(1/2) tanh⁻¹(u/2) + C
    = (1/6) tanh⁻¹(3x/2) + C   (|3x| < 2, i.e. |x| < 2/3).

Worked example 5.5 (numerical check)
  Evaluate ∫₀¹ dx/(1 + x²) this is trigonometric, not hyperbolic, but worth
  comparing: = arctan(1) − arctan(0) = π/4.
  ∫₀^(1/2) dx/(1 − x²) this is hyperbolic:
    = tanh⁻¹(1/2) − tanh⁻¹(0) = tanh⁻¹(1/2) = (1/2) ln(3) ≈ 0.5493.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. INTEGRAL YIELDING INVERSE HYPERBOLIC COTANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative of coth⁻¹ is the same formula as that of tanh⁻¹:

  d/dx coth⁻¹ x = 1/(1 − x²)      (|x| > 1).

The domain, however, is |x| > 1 instead of |x| < 1. This makes coth⁻¹ the
correct antiderivative on the outer branch.

So on |x| > a > 0:

  ∫ dx/(a² − x²) = (1/a) coth⁻¹(x/a) + C      (|x| > a).

However, the safest and most commonly used form, valid on all x ≠ ±a, is the
logarithmic form:

  ∫ dx/(a² − x²) = (1/(2a)) ln|(a + x)/(a − x)| + C.

And for the "flipped" form

  ∫ dx/(x² − a²) = (1/(2a)) ln|(x − a)/(x + a)| + C,

equivalently

  ∫ dx/(x² − a²) = −(1/a) coth⁻¹(x/a) + C      (|x| > a).

The minus sign arises because 1/(x² − a²) = −1/(a² − x²).

Sign care is essential here: the value of ∫ dx/(x² − a²) is NEGATIVE of the
value of ∫ dx/(a² − x²). Always re-derive the sign by differentiating the
candidate answer if in doubt.

Worked example 6.1
  Evaluate ∫ dx/(x² − 16).
  = (1/(2·4)) ln|(x − 4)/(x + 4)| + C
  = (1/8) ln|(x − 4)/(x + 4)| + C.
  Check: d/dx [(1/8)(ln|x − 4| − ln|x + 4|)] = (1/8)(1/(x − 4) − 1/(x + 4))
       = (1/8)(8/(x² − 16)) = 1/(x² − 16).   ✔

Worked example 6.2
  Evaluate ∫ dx/(x² − 9).
  = (1/6) ln|(x − 3)/(x + 3)| + C
  = −(1/3) coth⁻¹(x/3) + C   (|x| > 3).

Worked example 6.3
  Evaluate ∫ dx/(x² − 1).
  = (1/2) ln|(x − 1)/(x + 1)| + C
  = −coth⁻¹ x + C   (|x| > 1).

Worked example 6.4 (a warning about the sign)
  Some references give ∫ dx/(a² − x²) = (1/a) coth⁻¹(x/a) + C.
  That is correct ONLY because the denominator is a² − x², not x² − a².
  The sign flips when the order is reversed. Always match:
  (a² − x²) → +(1/a) tanh⁻¹(x/a) or +(1/a) coth⁻¹(x/a) (different domains)
  (x² − a²) → −(1/a) coth⁻¹(x/a)
  As a check, differentiate (1/a) tanh⁻¹(x/a) and confirm you get 1/(a² − x²).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. COMPLETING THE SQUARE GETTING TO STANDARD FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Most inverse-hyperbolic integrals do not appear in the exact standard form;
they arise from a quadratic inside a radical or in a denominator. Completing
the square reduces the quadratic to (u)² ± (constant)², after which the standard
formulas apply.

Worked example 7.1
  Evaluate ∫ dx/√(x² + 4x + 5).
  Complete the square: x² + 4x + 5 = (x + 2)² + 1. Let u = x + 2, du = dx.
    = ∫ du/√(u² + 1) = sinh⁻¹ u + C = sinh⁻¹(x + 2) + C.

Worked example 7.2
  Evaluate ∫ dx/√(x² + 6x + 13).
  x² + 6x + 13 = (x + 3)² + 4. Let u = x + 3, du = dx.
    = ∫ du/√(u² + 4) = sinh⁻¹(u/2) + C = sinh⁻¹((x + 3)/2) + C.

Worked example 7.3
  Evaluate ∫ dx/√(x² − 4x + 3).
  x² − 4x + 3 = (x − 2)² − 1. Let u = x − 2, du = dx, valid for |x − 2| > 1.
    = ∫ du/√(u² − 1) = cosh⁻¹(u) + C = cosh⁻¹(x − 2) + C   (x > 3).

Worked example 7.4
  Evaluate ∫ dx/√(x² − 2x + 5).
  x² − 2x + 5 = (x − 1)² + 4. Let u = x − 1, du = dx.
    = ∫ du/√(u² + 4) = sinh⁻¹((x − 1)/2) + C.

Worked example 7.5
  Evaluate ∫ dx/(x² + 4x + 5).
  Wait: x² + 4x + 5 = (x + 2)² + 1 has NO real roots. Its integral is a
  trigonometric arctangent, not a hyperbolic function:
    ∫ dx/((x + 2)² + 1) = arctan(x + 2) + C.
  This is a useful comparison: a quadratic with a POSITIVE discriminant gives
  a logarithm; a quadratic with a NEGATIVE discriminant gives arctan; a
  quadratic of the form (u)² − c² gives an inverse hyperbolic cosine or a
  logarithm. Read the sign and discriminant first.

Worked example 7.6
  Evaluate ∫ dx/(x² − 4x + 3).
  x² − 4x + 3 = (x − 2)² − 1. Let u = x − 2, du = dx.
    = ∫ du/(u² − 1) = (1/2) ln|(u − 1)/(u + 1)| + C
    = (1/2) ln|(x − 3)/(x − 1)| + C.
  (Equivalently, −coth⁻¹(x − 2) + C on |x − 2| > 1.)

Summary of the completing-the-square decision tree:
  - quadratic has NEGATIVE discriminant (b² − 4ac < 0) → result contains arctan
    or arcsin (inverse trigonometric).
  - quadratic has POSITIVE discriminant (b² − 4ac > 0) → result contains a
    logarithm (partial fractions) or an inverse hyperbolic function (cosh⁻¹ or
    coth⁻¹).
  - quadratic has ZERO discriminant → repeated root; result is a power of
    (x − r).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. LINEAR EXPRESSION INSIDE THE RADICAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the argument inside the radical is a linear function (ax) rather than x
itself, use u = ax so that du = a dx and dx = du/a.

Worked example 8.1
  Evaluate ∫ dx/√(4x² + 9).
  Let u = 2x, du = 2 dx, dx = du/2.
    = (1/2) ∫ du/√(u² + 9) = (1/2) sinh⁻¹(u/3) + C
    = (1/2) sinh⁻¹(2x/3) + C.

Worked example 8.2
  Evaluate ∫ dx/√(9x² − 16).
  Let u = 3x, du = 3 dx, dx = du/3.
    = (1/3) ∫ du/√(u² − 16) = (1/3) cosh⁻¹(u/4) + C
    = (1/3) cosh⁻¹(3x/4) + C   (x > 4/3).

Worked example 8.3
  Evaluate ∫ dx/(25 − 4x²).
  Let u = 2x, du = 2 dx, dx = du/2.
    = (1/2) ∫ du/(25 − u²) = (1/2)(1/5) tanh⁻¹(u/5) + C
    = (1/10) tanh⁻¹(2x/5) + C   (|x| < 5/2).

Worked example 8.4
  Evaluate ∫ 3 dx/√(9x² + 4).
  Let u = 3x, du = 3 dx, so 3 dx = du.
    = ∫ du/√(u² + 4) = sinh⁻¹(u/2) + C = sinh⁻¹(3x/2) + C.

Worked example 8.5
  Evaluate ∫ (x + 1) dx/√(x² + 2x + 5).
  Complete the square: x² + 2x + 5 = (x + 1)² + 4.
  Let u = x + 1, du = dx. The numerator x + 1 becomes u.
    = ∫ u du/√(u² + 4).
  Let w = u² + 4, dw = 2u du, so u du = dw/2.
    = (1/2) ∫ dw/√w = (1/2) · 2√w + C = √(u² + 4) + C = √(x² + 2x + 5) + C.
  This problem is a reminder: not every quadratic-under-a-radical integral
  needs an inverse hyperbolic function. Check whether the numerator is (a
  multiple of) the derivative of the quadratic first.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE RADICAL INTEGRAL √(x² + a²)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the radical is in the numerator (rather than its reciprocal), the
antiderivative contains BOTH an algebraic term and an inverse hyperbolic term:

  ∫ √(x² + a²) dx = (x/2)√(x² + a²) + (a²/2) sinh⁻¹(x/a) + C
                  = (x/2)√(x² + a²) + (a²/2) ln(x + √(x² + a²)) + C.

The derivation uses hyperbolic substitution (Section 11) or integration by
parts (write √(x² + a²) = (x² + a²)/√(x² + a²) and integrate by parts).

Derivation via integration by parts:
  Let I = ∫ √(x² + a²) dx.
  Integrate by parts with u = √(x² + a²), dv = dx, du = x/√(x² + a²) dx, v = x:
    I = x√(x² + a²) − ∫ x²/√(x² + a²) dx.
  Rewrite x² = (x² + a²) − a²:
    I = x√(x² + a²) − ∫ √(x² + a²) dx + a² ∫ dx/√(x² + a²)
      = x√(x² + a²) − I + a² sinh⁻¹(x/a) + C.
  Solve for I:
    2I = x√(x² + a²) + a² sinh⁻¹(x/a) + C
     I = (x/2)√(x² + a²) + (a²/2) sinh⁻¹(x/a) + C.   ✔

Worked example 9.1
  Evaluate ∫ √(x² + 4) dx.
  a = 2:
    = (x/2)√(x² + 4) + (4/2) sinh⁻¹(x/2) + C
    = (x/2)√(x² + 4) + 2 sinh⁻¹(x/2) + C.

Worked example 9.2
  Evaluate ∫ √(x² + 9) dx.
  a = 3:
    = (x/2)√(x² + 9) + (9/2) sinh⁻¹(x/3) + C.

Worked example 9.3
  Evaluate ∫ √(x² + 1) dx.
  a = 1:
    = (x/2)√(x² + 1) + (1/2) sinh⁻¹ x + C.

Worked example 9.4
  Evaluate ∫ √(4x² + 9) dx.
  Factor 4: √(4x² + 9) = 2√(x² + 9/4). Then
    = 2 ∫ √(x² + 9/4) dx
    = 2[(x/2)√(x² + 9/4) + (9/8) sinh⁻¹(2x/3)] + C
    = x√(x² + 9/4) + (9/4) sinh⁻¹(2x/3) + C
    = (1/2)x√(4x² + 9) + (9/4) sinh⁻¹(2x/3) + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE RADICAL INTEGRAL √(x² − a²)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Similarly,

  ∫ √(x² − a²) dx = (x/2)√(x² − a²) − (a²/2) cosh⁻¹(x/a) + C      (x > a > 0)
                  = (x/2)√(x² − a²) − (a²/2) ln(x + √(x² − a²)) + C.

Note the MINUS sign in front of the inverse hyperbolic cosine. It is the
opposite of the plus sign in the √(x² + a²) formula.

Derivation by integration by parts mirrors Section 9:
  I = ∫ √(x² − a²) dx,
  I = x√(x² − a²) − ∫ x²/√(x² − a²) dx,
    = x√(x² − a²) − ∫ √(x² − a²) dx − a² ∫ dx/√(x² − a²),
  so
    2I = x√(x² − a²) − a² cosh⁻¹(x/a) + C
     I = (x/2)√(x² − a²) − (a²/2) cosh⁻¹(x/a) + C.   ✔

Worked example 10.1
  Evaluate ∫ √(x² − 9) dx.
  a = 3:
    = (x/2)√(x² − 9) − (9/2) cosh⁻¹(x/3) + C   (x > 3).

Worked example 10.2
  Evaluate ∫ √(x² − 4) dx.
  a = 2:
    = (x/2)√(x² − 4) − 2 cosh⁻¹(x/2) + C   (x > 2).

Worked example 10.3
  Evaluate ∫ √(x² − 1) dx.
  a = 1:
    = (x/2)√(x² − 1) − (1/2) cosh⁻¹ x + C   (x > 1).

Worked example 10.4
  Evaluate ∫ √(9x² − 16) dx.
  Factor 9: √(9x² − 16) = 3√(x² − 16/9), a = 4/3.
    = 3[(x/2)√(x² − 16/9) − (16/18) cosh⁻¹(3x/4)] + C
    = (3x/2)√(x² − 16/9) − (8/3) cosh⁻¹(3x/4) + C
    = (1/2)x√(9x² − 16) − (8/3) cosh⁻¹(3x/4) + C   (x > 4/3).

The companion trigonometric form is worth noting:
  ∫ √(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a) + C.
There is NO real hyperbolic version of √(a² − x²) because a² − a² sinh²t is
negative for real t; the trigonometric substitution x = a sin θ is the correct
one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. HYPERBOLIC SUBSTITUTION WHERE THE INVERSE FUNCTIONS COME FROM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse hyperbolic functions appear naturally when a radical is simplified
by a hyperbolic substitution. The key identity is

  cosh² u − sinh² u = 1,

which produces two useful rearrangements:

  1 + sinh² u = cosh² u,
  cosh² u − 1 = sinh² u.

These two lines dictate the substitutions:

  √(x² + a²):  put x = a sinh u, then √(x² + a²) = a cosh u.
  √(x² − a²):  put x = a cosh u, then √(x² − a²) = a sinh u.
  √(a² − x²):  no real hyperbolic substitution; use x = a sin θ.

Worked example 11.1 (derivation of the sinh⁻¹ formula)
  Evaluate ∫ dx/√(x² + 4).
  Put x = 2 sinh u, dx = 2 cosh u du. Then
    √(x² + 4) = √(4 sinh² u + 4) = 2√(sinh² u + 1) = 2 cosh u.
  So
    ∫ (2 cosh u du)/(2 cosh u) = ∫ du = u + C.
  Since x = 2 sinh u, we have u = sinh⁻¹(x/2). Hence
    ∫ dx/√(x² + 4) = sinh⁻¹(x/2) + C.

Worked example 11.2 (derivation of the cosh⁻¹ formula)
  Evaluate ∫ dx/√(x² − 9), x > 3.
  Put x = 3 cosh u, dx = 3 sinh u du, √(x² − 9) = 3 sinh u.
    = ∫ (3 sinh u du)/(3 sinh u) = ∫ du = u + C = cosh⁻¹(x/3) + C.

Worked example 11.3 (derivation of the √(x² + a²) formula)
  Evaluate ∫ √(x² + 4) dx.
  Put x = 2 sinh u, dx = 2 cosh u du, √(x² + 4) = 2 cosh u.
    = ∫ (2 cosh u)(2 cosh u) du = 4 ∫ cosh² u du
    = 4 ∫ (cosh 2u + 1)/2 du
    = 2 ∫ (cosh 2u + 1) du
    = sinh 2u + 2u + C
    = 2 sinh u cosh u + 2u + C.
  Back-substitute: sinh u = x/2, cosh u = √(x² + 4)/2, u = sinh⁻¹(x/2).
    = 2 · (x/2) · (√(x² + 4)/2) + 2 sinh⁻¹(x/2) + C
    = (x/2)√(x² + 4) + 2 sinh⁻¹(x/2) + C.

Worked example 11.4 (derivation of the √(x² − a²) formula)
  Evaluate ∫ √(x² − 9) dx, x > 3.
  Put x = 3 cosh u, dx = 3 sinh u du, √(x² − 9) = 3 sinh u.
    = 9 ∫ sinh² u du = 9 ∫ (cosh 2u − 1)/2 du
    = (9/2)[(sinh 2u)/2 − u] + C
    = (9/2) sinh u cosh u − (9/2) u + C.
  Back-substitute: sinh u = √(x² − 9)/3, cosh u = x/3, u = cosh⁻¹(x/3).
    = (9/2) · (√(x² − 9)/3) · (x/3) − (9/2) cosh⁻¹(x/3) + C
    = (x/2)√(x² − 9) − (9/2) cosh⁻¹(x/3) + C.

Worked example 11.5 (a harder hyperbolic substitution)
  Evaluate ∫ √(x² + 1) / x² dx.
  Put x = sinh u, dx = cosh u du, √(x² + 1) = cosh u.
    = ∫ (cosh u)(cosh u du)/sinh² u = ∫ cosh² u/sinh² u du = ∫ coth² u du.
  Use coth² u = 1 + csch² u:
    = ∫ (1 + csch² u) du = u − coth u + C.
  Back-substitute: u = sinh⁻¹ x, coth u = cosh u/sinh u = √(x² + 1)/x.
    = sinh⁻¹ x − √(x² + 1)/x + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMPARISON WITH INVERSE TRIGONOMETRIC INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse trigonometric and inverse hyperbolic integrals look nearly
identical. The sign pattern is the whole story.

  Expression                  Result
  ──────────────────────────  ──────────────────────────────────
  ∫ dx/√(a² − x²)             sin⁻¹(x/a) + C            (trigonometric)
  ∫ dx/√(x² + a²)             sinh⁻¹(x/a) + C           (hyperbolic)
  ∫ dx/√(x² − a²)             cosh⁻¹(x/a) + C           (hyperbolic, x > a)
  ∫ dx/(a² + x²)              (1/a) arctan(x/a) + C     (trigonometric)
  ∫ dx/(a² − x²)              (1/a) tanh⁻¹(x/a) + C     (hyperbolic, |x| < a)
  ∫ dx/(x² − a²)              (1/(2a)) ln|(x−a)/(x+a)|+C (hyperbolic/log)
  ∫ √(a² − x²) dx             (x/2)√(a²−x²)+(a²/2)sin⁻¹(x/a)+C
  ∫ √(x² + a²) dx             (x/2)√(x²+a²)+(a²/2)sinh⁻¹(x/a)+C
  ∫ √(x² − a²) dx             (x/2)√(x²−a²)−(a²/2)cosh⁻¹(x/a)+C

Three quick rules of thumb:

  - a² − x² under a radical → sin⁻¹; a² + x² in a denominator → arctan.
  - x² + a² under a radical → sinh⁻¹.
  - x² − a² under a radical → cosh⁻¹ (or log).
  - a² − x² in a denominator → tanh⁻¹ (or log); x² − a² in a denominator →
    log (sign flips).

The reason the sign flips trace back to cos² + sin² = 1 (circle) versus
cosh² − sinh² = 1 (hyperbola).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. RECOGNITION PATTERNS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Pattern 1 reciprocal radical with PLUS
  ∫ dx/√(x² + a²) = sinh⁻¹(x/a) + C = ln(x + √(x² + a²)) + C.

Pattern 2 reciprocal radical with MINUS (x > a)
  ∫ dx/√(x² − a²) = cosh⁻¹(x/a) + C = ln|x + √(x² − a²)| + C.

Pattern 3 reciprocal quadratic a² − x² (|x| < a)
  ∫ dx/(a² − x²) = (1/a) tanh⁻¹(x/a) + C = (1/(2a)) ln|(a + x)/(a − x)| + C.

Pattern 4 reciprocal quadratic x² − a² (|x| > a)
  ∫ dx/(x² − a²) = −(1/a) coth⁻¹(x/a) + C = (1/(2a)) ln|(x − a)/(x + a)| + C.

Pattern 5 radical in numerator, PLUS
  ∫ √(x² + a²) dx = (x/2)√(x² + a²) + (a²/2) sinh⁻¹(x/a) + C.

Pattern 6 radical in numerator, MINUS
  ∫ √(x² − a²) dx = (x/2)√(x² − a²) − (a²/2) cosh⁻¹(x/a) + C.

Pattern 7 quadratic under the radical
  Complete the square first; reduce to Pattern 1, 2, 5, or 6 with an
  adjusted constant and a shifted variable.

Pattern 8 linear argument inside the radical
  Substitute u = ax + b; extract the (1/a) chain-rule factor.

Pattern 9 numerator is the derivative of the inside
  If the numerator equals a constant multiple of the derivative of the
  inside function, the integral is algebraic no inverse hyperbolic needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. DEFINITE AND IMPROPER INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Worked example 14.1
  Evaluate ∫₀¹ dx/√(x² + 1).
  Antiderivative: sinh⁻¹ x. So
    = sinh⁻¹(1) − sinh⁻¹(0) = ln(1 + √2) ≈ 0.8814.

Worked example 14.2
  Evaluate ∫₀³ dx/√(x² + 9).
  Antiderivative: sinh⁻¹(x/3). So
    = sinh⁻¹(1) − sinh⁻¹(0) = ln(1 + √2) ≈ 0.8814.

Worked example 14.3
  Evaluate ∫₀^(3/5) dx/(9 − 25x²).
  Write as 9 − 25x² = 9 − (5x)², a = 3, let u = 5x, du = 5 dx.
    = (1/5) ∫ du/(9 − u²) = (1/5)(1/3) tanh⁻¹(u/3) + C.
  Limits: x = 0 → u = 0; x = 3/5 → u = 3.
  At u = 3, tanh⁻¹(3/3) = tanh⁻¹(1) which is infinite: the integral is
  improper at the upper limit, but converges:
    = (1/15) lim_{u→3⁻} tanh⁻¹(u/3) = (1/15) · ∞ = ∞.
  Actually, wait: tanh⁻¹(1) = ∞, so this definite integral diverges. Let's
  pick a safer upper limit, say x = 3/10 → u = 3/2:
    = (1/15)[tanh⁻¹(3/2 / 3) − tanh⁻¹(0)] = (1/15) tanh⁻¹(1/2)
    = (1/15)(1/2) ln 3 = (1/30) ln 3 ≈ 0.0366.

Worked example 14.4 (improper, convergent)
  Evaluate ∫₁^∞ dx/(x² + 1).
  Antiderivative: arctan x. So
    = lim_{b→∞} arctan b − arctan 1 = π/2 − π/4 = π/4.

Worked example 14.5 (improper, divergent)
  Evaluate ∫₁^∞ dx/√(x² + 1).
  Antiderivative: sinh⁻¹ x = ln(x + √(x² + 1)) → ∞ as x → ∞.
  So the integral diverges.

Worked example 14.6 (a convergent improper inverse-hyperbolic integral)
  Evaluate ∫₀^∞ dx/(e^x + e^(−x)) = ∫₀^∞ sech x /2 dx.
  Using sech x dx = 2 dt/(t²+1) with t = e^x:
    = (1/2) ∫₀^∞ sech x dx = (1/2)(π/2) = π/4.
  (This is a trigonometric result, but the path uses the hyperbolic function;
  it illustrates that hyperbolic and trigonometric integrals are intertwined.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE COMPLETE TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Integral Pattern                        Antiderivative
  ──────────────────────────────────────  ─────────────────────────────────────
  ∫ dx/√(x² + a²)                         sinh⁻¹(x/a) + C
                                          = ln(x + √(x² + a²)) + C
  ∫ dx/√(x² − a²)                         cosh⁻¹(x/a) + C   (x > a)
                                          = ln|x + √(x² − a²)| + C
  ∫ dx/(a² − x²)                          (1/a) tanh⁻¹(x/a) + C   (|x| < a)
                                          = (1/(2a)) ln|(a + x)/(a − x)| + C
                                          = (1/a) coth⁻¹(x/a) + C   (|x| > a)
  ∫ dx/(x² − a²)                          (1/(2a)) ln|(x − a)/(x + a)| + C
                                          = −(1/a) coth⁻¹(x/a) + C   (|x| > a)
  ∫ √(x² + a²) dx                         (x/2)√(x² + a²) + (a²/2) sinh⁻¹(x/a) + C
  ∫ √(x² − a²) dx                         (x/2)√(x² − a²) − (a²/2) cosh⁻¹(x/a) + C
                                          (x > a)
  ∫ x dx/√(x² + a²)                       √(x² + a²) + C
  ∫ x dx/√(x² − a²)                       √(x² − a²) + C   (x > a)
  ∫ x dx/(a² − x²)                        −(1/2) ln|a² − x²| + C

Composite-argument versions (u = ax + b, du = a dx):

  ∫ du/√(u² + c²) = sinh⁻¹(u/c) + C
  ∫ du/√(u² − c²) = cosh⁻¹(u/c) + C   (u > c > 0)
  ∫ du/(c² − u²) = (1/c) tanh⁻¹(u/c) + C   (|u| < c)
  ∫ du/(u² − c²) = (1/(2c)) ln|(u − c)/(u + c)| + C

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ∫ dx/√(x² + a²) = sinh⁻¹(x/a) + C
  ∫ dx/√(x² − a²) = cosh⁻¹(x/a) + C, x > a
  ∫ dx/(a² − x²) = (1/a) tanh⁻¹(x/a) + C, |x| < a
  ∫ dx/(x² − a²) = (1/(2a)) ln|(x − a)/(x + a)| + C
  ∫ √(x² + a²) dx = (x/2)√(x² + a²) + (a²/2) sinh⁻¹(x/a) + C
  ∫ √(x² − a²) dx = (x/2)√(x² − a²) − (a²/2) cosh⁻¹(x/a) + C, x > a

Rules of thumb:

  - a² + x² under a radical → sinh⁻¹
  - x² − a² under a radical → cosh⁻¹
  - a² − x² in a denominator → tanh⁻¹ (or coth⁻¹ on |x| > a)
  - x² − a² in a denominator → log form (sign flips relative to a² − x²)
  - a² − x² under a radical → sin⁻¹ (trigonometric, not hyperbolic)
  - a² + x² in a denominator → arctan (trigonometric, not hyperbolic)
  - Complete the square for any quadratic first
  - Substitute u = ax + b when the argument is linear
  - Always add +C

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMPLETE WORKED EXAMPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluate

  ∫ 3 dx/√(9x² + 4).

Step 1 Put the radical in standard form.
  9x² + 4 = (3x)² + 2².
  So a = 2 and the linear factor is 3x.

Step 2 Substitute.
  Let u = 3x, du = 3 dx, so 3 dx = du.
  The integral becomes
    ∫ du/√(u² + 4).

Step 3 Recognize the formula.
  This matches ∫ du/√(u² + a²) with a = 2, so
    = sinh⁻¹(u/2) + C.

Step 4 Substitute back.
  u = 3x gives
    = sinh⁻¹(3x/2) + C.

Step 5 Verify.
  d/dx sinh⁻¹(3x/2) = (3/2) / √((3x/2)² + 1) = (3/2) / √((9x²/4) + 1)
                    = (3/2) / (√(9x² + 4)/2) = 3/√(9x² + 4).   ✔

A second complete example.

Evaluate

  ∫ dx/(x² − 6x + 5).

Step 1 Complete the square.
  x² − 6x + 5 = (x − 3)² − 4.

Step 2 Substitute.
  Let u = x − 3, du = dx. The integral becomes
    ∫ du/(u² − 4).

Step 3 Recognize the formula.
  This matches ∫ du/(u² − a²) with a = 2, so
    = (1/(2·2)) ln|(u − 2)/(u + 2)| + C.

Step 4 Substitute back.
  = (1/4) ln|(x − 5)/(x − 1)| + C.

Step 5 Verify.
  d/dx [(1/4)(ln|x − 5| − ln|x − 1|)] = (1/4)[1/(x − 5) − 1/(x − 1)]
                                       = (1/4)[4/((x − 5)(x − 1))]
                                       = 1/(x² − 6x + 5).   ✔

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Confusing sinh⁻¹ x with 1/sinh x = csch x.
     sinh⁻¹ x is the inverse hyperbolic sine, not the reciprocal.
     The reciprocal of sinh x is csch x.

  2. Reading the sign inside the radical wrong.
     a² − x² → sin⁻¹ (trigonometric), NOT sinh⁻¹.
     x² + a² → sinh⁻¹ (hyperbolic), NOT sin⁻¹.
     x² − a² → cosh⁻¹ (hyperbolic), NOT sinh⁻¹.

  3. Dropping the absolute value in the cosh⁻¹ logarithmic form.
     ∫ dx/√(x² − a²) = ln|x + √(x² − a²)| + C, with bars.
     (No bars are needed for ln(x + √(x² + a²)), which is always positive.)

  4. Dropping the absolute value in the logarithm of ∫ dx/(a² − x²).
     The safe form is (1/(2a)) ln|(a + x)/(a − x)| + C, with bars.

  5. Sign error between a² − x² and x² − a².
     ∫ dx/(a² − x²) = +(1/a) tanh⁻¹(x/a) + C   (|x| < a),
     ∫ dx/(x² − a²) = −(1/a) coth⁻¹(x/a) + C   (|x| > a),
     ∫ dx/(x² − a²) = +(1/(2a)) ln|(x − a)/(x + a)| + C   (all x ≠ ±a).
     Differentiate the candidate to fix the sign.

  6. Forgetting the (1/a) chain-rule factor.
     d/dx sinh⁻¹(x/3) = 1/√(x² + 9), but
     ∫ dx/√(x² + 9) = sinh⁻¹(x/3) + C, NOT sinh⁻¹(x) + C.
     The "1/a" appears in the derivative but is absorbed into the constant
     in the integral formula.

  7. Forgetting the (1/a) factor for the tanh⁻¹ integral.
     ∫ dx/(a² − x²) = (1/a) tanh⁻¹(x/a) + C.
     It is (1/a), not just 1.

  8. Ignoring domain restrictions.
     cosh⁻¹(x/a) requires x/a ≥ 1 (so x ≥ a);
     tanh⁻¹(x/a) requires |x/a| < 1 (so |x| < a);
     the logarithmic form is valid everywhere the integrand is defined.

  9. Confusing cosh⁻¹ with sech⁻¹ (and sinh⁻¹ with csch⁻¹).
     cosh⁻¹ is the inverse cosine; sech⁻¹ is the inverse secant. Their
     derivatives differ (1/√(x² − 1) versus −1/(x√(1 − x²))).

  10. Forgetting the +C on indefinite integrals.

  11. Mishandling the derivative of cosh⁻¹ near x = a.
      d/dx cosh⁻¹(x/a) blows up as x → a⁺, so the integral is improper at
      x = a. In a definite integral with lower limit x = a, take the limit
      from the correct side.

  12. Forgetting the chain-rule factor for a linear argument.
      ∫ dx/√(4x² + 9) is (1/2) sinh⁻¹(2x/3) + C, not sinh⁻¹(2x/3) + C.

  13. Misapplying the √(x² ± a²) formulas.
      The √(x² + a²) formula has a PLUS in front of the inverse hyperbolic term;
      the √(x² − a²) formula has a MINUS.

  14. Not verifying by differentiating.
      Differentiate every answer. It catches sign errors, missing constants,
      and missing factors in seconds.

  15. Assuming a quadratic with negative discriminant yields an inverse
      hyperbolic function. It yields arctan, not sinh⁻¹ or tanh⁻¹.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. ∫ dx/√(x² + 16)
     Solution: sinh⁻¹(x/4) + C = ln(x + √(x² + 16)) + C.

  2. ∫ dx/√(x² + 36)
     Solution: sinh⁻¹(x/6) + C = ln(x + √(x² + 36)) + C.

  3. ∫ dx/√(x² − 25)
     Solution: cosh⁻¹(x/5) + C (x > 5) = ln|x + √(x² − 25)| + C.

  4. ∫ dx/√(x² − 49)
     Solution: cosh⁻¹(x/7) + C (x > 7) = ln|x + √(x² − 49)| + C.

  5. ∫ dx/(16 − x²)
     Solution: (1/4) tanh⁻¹(x/4) + C (|x| < 4)
             = (1/8) ln|(4 + x)/(4 − x)| + C.

  6. ∫ dx/(x² − 25)
     Solution: (1/10) ln|(x − 5)/(x + 5)| + C
             = −(1/5) coth⁻¹(x/5) + C (|x| > 5).

  7. ∫ dx/√(4x² + 16)
     Solution: (1/2) sinh⁻¹(x/2) + C.

  8. ∫ dx/√(9x² − 4)
     Solution: (1/3) cosh⁻¹(3x/2) + C (x > 2/3).

  9. ∫ dx/(9 − 4x²)
     Solution: (1/6) tanh⁻¹(2x/3) + C (|x| < 3/2).

  10. ∫ dx/(4x² − 9)
      Solution: (1/12) ln|(2x − 3)/(2x + 3)| + C
              = −(1/6) coth⁻¹(2x/3) + C (|x| > 3/2).

  11. ∫ √(x² + 25) dx
      Solution: (x/2)√(x² + 25) + (25/2) sinh⁻¹(x/5) + C.

  12. ∫ √(x² − 16) dx
      Solution: (x/2)√(x² − 16) − 8 cosh⁻¹(x/4) + C (x > 4).

  13. ∫ √(x² + 1) dx
      Solution: (x/2)√(x² + 1) + (1/2) sinh⁻¹ x + C.

  14. ∫ √(x² − 1) dx
      Solution: (x/2)√(x² − 1) − (1/2) cosh⁻¹ x + C (x > 1).

  15. ∫ dx/√(x² + 4x + 13)
      Complete the square: x² + 4x + 13 = (x + 2)² + 9.
      Solution: sinh⁻¹((x + 2)/3) + C.

  16. ∫ dx/√(x² − 6x + 5)
      Complete the square: x² − 6x + 5 = (x − 3)² − 4.
      Solution: cosh⁻¹((x − 3)/2) + C (x > 5)
              = ln|x − 3 + √(x² − 6x + 5)| + C.

  17. ∫ dx/(x² + 2x + 10)
      Complete the square: (x + 1)² + 9. This is arctan, not hyperbolic:
      Solution: (1/3) arctan((x + 1)/3) + C.

  18. ∫ dx/(x² − 4x + 3)
      Complete the square: (x − 2)² − 1.
      Solution: (1/2) ln|(x − 3)/(x − 1)| + C.

  19. ∫ (2x + 3) dx/√(x² + 3x + 5)
      Note that d/dx(x² + 3x + 5) = 2x + 3, so this is the algebraic type:
      Solution: 2√(x² + 3x + 5) + C.

  20. ∫ x dx/√(x² + 9)
      Solution: √(x² + 9) + C.

  21. ∫₀³ dx/√(x² + 9)
      Solution: sinh⁻¹(1) = ln(1 + √2) ≈ 0.8814.

  22. ∫₀^(1/2) dx/(1 − x²)
      Solution: tanh⁻¹(1/2) = (1/2) ln 3 ≈ 0.5493.

  23. ∫₁³ dx/√(x² − 1)
      Solution: cosh⁻¹(3) − cosh⁻¹(1) = cosh⁻¹(3) − 0
              = ln(3 + 2√2) ≈ 1.7627.

  24. ∫₂^⁴ dx/(x² − 4)
      This is improper at the lower limit; the integrand behaves like
      1/(4(x − 2)) near x = 2, so the integral diverges.

  25. ∫₁^∞ dx/(x² + 1)
      Solution: π/2 − π/4 = π/4.

  26. ∫₁^∞ dx/x² check that this is algebraic, not hyperbolic.
      Solution: 1 (not an inverse hyperbolic integral).

  27. ∫₀¹ dx/√(4x² + 1)
      Solution: (1/2) sinh⁻¹(2) ≈ (1/2)(1.4436) ≈ 0.7218.

  28. Verify d/dx [ln(x + √(x² + a²))] = 1/√(x² + a²).
      Solution: d/dx ln(x + √(x² + a²)) = [1 + x/√(x² + a²)]/(x + √(x² + a²))
              = [(√(x² + a²) + x)/√(x² + a²)]/(x + √(x² + a²))
              = 1/√(x² + a²).   ✔

  29. Verify d/dx [ln|x + √(x² − a²)|] = 1/√(x² − a²).
      Solution: d/dx ln|x + √(x² − a²)| = [1 + x/√(x² − a²)]/(x + √(x² − a²))
              = 1/√(x² − a²).   ✔

  30. Verify d/dx [(1/a) tanh⁻¹(x/a)] = 1/(a² − x²).
      Solution: (1/a) · (1/a) / (1 − (x/a)²) = (1/a²) / ((a² − x²)/a²)
              = 1/(a² − x²).   ✔

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DERIVATIVES OF INVERSE HYPERBOLIC FUNCTIONS
    (sinh⁻¹ x)′ = 1/√(x² + 1)
    (cosh⁻¹ x)′ = 1/√(x² − 1)         (x > 1)
    (tanh⁻¹ x)′ = 1/(1 − x²)          (|x| < 1)
    (coth⁻¹ x)′ = 1/(1 − x²)          (|x| > 1)
    (sech⁻¹ x)′ = −1/(x√(1 − x²))     (0 < x < 1)
    (csch⁻¹ x)′ = −1/(|x|√(1 + x²))   (x ≠ 0)

  LOGARITHMIC DEFINITIONS
    sinh⁻¹ x = ln(x + √(x² + 1))
    cosh⁻¹ x = ln(x + √(x² − 1))
    tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x))
    coth⁻¹ x = (1/2) ln((x + 1)/(x − 1))

  MAIN INTEGRAL FORMULAS
    ∫ dx/√(x² + a²) = sinh⁻¹(x/a) + C = ln(x + √(x² + a²)) + C
    ∫ dx/√(x² − a²) = cosh⁻¹(x/a) + C = ln|x + √(x² − a²)| + C
    ∫ dx/(a² − x²) = (1/a) tanh⁻¹(x/a) + C = (1/(2a)) ln|(a + x)/(a − x)| + C
    ∫ dx/(x² − a²) = (1/(2a)) ln|(x − a)/(x + a)| + C

  RADICAL INTEGRALS
    ∫ √(x² + a²) dx = (x/2)√(x² + a²) + (a²/2) sinh⁻¹(x/a) + C
    ∫ √(x² − a²) dx = (x/2)√(x² − a²) − (a²/2) cosh⁻¹(x/a) + C

  SIGN TABLE
    a² − x² under a radical   → sin⁻¹
    x² + a² under a radical   → sinh⁻¹
    x² − a² under a radical   → cosh⁻¹
    a² + x² in a denominator  → arctan
    a² − x² in a denominator  → tanh⁻¹
    x² − a² in a denominator  → log form (sign flips)

  STRATEGY
    1. Inspect the sign pattern (plus or minus, radical or denominator).
    2. Complete the square if the quadratic is not already in standard form.
    3. Substitute u = ax + b if the argument is linear.
    4. Match to one of the six standard formulas.
    5. Use the logarithmic form when domain issues arise or when definite
       limits are involved.
    6. Differentiate the answer to verify.
    7. Always add +C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Integrals yielding inverse hyperbolic functions are the exact reverse of the
  derivatives of sinh⁻¹, cosh⁻¹, tanh⁻¹, coth⁻¹, sech⁻¹ and csch⁻¹. The sign
  pattern of the integrand decides which form applies: x² + a² under a radical
  gives sinh⁻¹; x² − a² under a radical gives cosh⁻¹; a² − x² in a denominator
  gives tanh⁻¹; x² − a² in a denominator gives a logarithm; and a² − x² under a
  radical or a² + x² in a denominator belongs to the trigonometric family.

The four operational truths:

  1. The derivative table is the engine. Every integral in this topic is the
     reverse of one of the six inverse hyperbolic derivatives, with a scaling
     factor (1/a) when the argument is scaled.

  2. The sign pattern is the whole story. A single plus or minus distinguishes
     sinh⁻¹ from cosh⁻¹, from sin⁻¹, from tanh⁻¹, from arctan. Read it first.

  3. Domain matters. cosh⁻¹(x/a) requires x ≥ a; tanh⁻¹(x/a) requires |x| < a;
     the logarithmic forms handle the remaining cases without domain trouble.
     Use the log forms for definite integrals and sign-sensitive problems.

  4. Complete the square, substitute when linear, differentiate to verify,
     and always add +C. These four habits make the topic mechanical.

The logarithmic forms are equivalent to the inverse hyperbolic forms; the
difference is a constant (ln a) for the sinh⁻¹ and cosh⁻¹ cases, and is a
function of the quadrant / domain choice for the tanh⁻¹ and coth⁻¹ cases. Either
form is correct when used with the right domain.

Master the derivative table, the sign table, the six standard formulas, the
completing-the-square technique, the hyperbolic substitutions, and the
verify-by-differentiation habit, and the entire subject of integrals yielding
inverse hyperbolic functions becomes systematic and reliable.
  `,
  examples: [
    "∫ dx/√(x² + 9) = sinh⁻¹(x/3) + C",
    "∫ dx/√(x² + 9) = ln(x + √(x² + 9)) + C",
    "∫ dx/√(x² + 16) = sinh⁻¹(x/4) + C",
    "∫ dx/√(x² + 25) = sinh⁻¹(x/5) + C",
    "∫ dx/√(x² + 1) = sinh⁻¹ x + C = ln(x + √(x² + 1)) + C",
    "∫ dx/√(x² − 16) = cosh⁻¹(x/4) + C, x > 4",
    "∫ dx/√(x² − 16) = ln|x + √(x² − 16)| + C",
    "∫ dx/√(x² − 9) = cosh⁻¹(x/3) + C, x > 3",
    "∫ dx/√(x² − 1) = cosh⁻¹ x + C, x > 1",
    "∫ dx/(25 − x²) = (1/5) tanh⁻¹(x/5) + C, |x| < 5",
    "∫ dx/(25 − x²) = (1/10) ln|(5 + x)/(5 − x)| + C",
    "∫ dx/(9 − x²) = (1/3) tanh⁻¹(x/3) + C, |x| < 3",
    "∫ dx/(1 − x²) = tanh⁻¹ x + C, |x| < 1",
    "∫ dx/(a² − x²) = (1/a) tanh⁻¹(x/a) + C",
    "∫ dx/(x² − 16) = (1/8) ln|(x − 4)/(x + 4)| + C",
    "∫ dx/(x² − 16) = −(1/4) coth⁻¹(x/4) + C, |x| > 4",
    "∫ dx/(x² − 9) = (1/6) ln|(x − 3)/(x + 3)| + C",
    "∫ dx/(x² − 9) = −(1/3) coth⁻¹(x/3) + C, |x| > 3",
    "∫ dx/√(4x² + 9) = (1/2) sinh⁻¹(2x/3) + C",
    "∫ dx/√(9x² + 4) = (1/3) sinh⁻¹(3x/2) + C",
    "∫ 3 dx/√(9x² + 4) = sinh⁻¹(3x/2) + C",
    "∫ dx/√(9x² − 16) = (1/3) cosh⁻¹(3x/4) + C, x > 4/3",
    "∫ dx/(25 − 4x²) = (1/10) tanh⁻¹(2x/5) + C, |x| < 5/2",
    "∫ dx/(4 − 9x²) = (1/6) tanh⁻¹(3x/2) + C, |x| < 2/3",
    "∫ √(x² + 4) dx = (x/2)√(x² + 4) + 2 sinh⁻¹(x/2) + C",
    "∫ √(x² + 9) dx = (x/2)√(x² + 9) + (9/2) sinh⁻¹(x/3) + C",
    "∫ √(x² + 1) dx = (x/2)√(x² + 1) + (1/2) sinh⁻¹ x + C",
    "∫ √(x² + a²) dx = (x/2)√(x² + a²) + (a²/2) sinh⁻¹(x/a) + C",
    "∫ √(x² − 9) dx = (x/2)√(x² − 9) − (9/2) cosh⁻¹(x/3) + C, x > 3",
    "∫ √(x² − 4) dx = (x/2)√(x² − 4) − 2 cosh⁻¹(x/2) + C, x > 2",
    "∫ √(x² − 1) dx = (x/2)√(x² − 1) − (1/2) cosh⁻¹ x + C, x > 1",
    "∫ √(x² − a²) dx = (x/2)√(x² − a²) − (a²/2) cosh⁻¹(x/a) + C",
    "∫ √(4x² + 9) dx = (1/2)x√(4x² + 9) + (9/4) sinh⁻¹(2x/3) + C",
    "∫ √(9x² − 16) dx = (1/2)x√(9x² − 16) − (8/3) cosh⁻¹(3x/4) + C",
    "∫ dx/√(x² + 4x + 5) = sinh⁻¹(x + 2) + C",
    "∫ dx/√(x² + 6x + 13) = sinh⁻¹((x + 3)/2) + C",
    "∫ dx/√(x² − 4x + 3) = cosh⁻¹(x − 2) + C, x > 3",
    "∫ dx/√(x² − 2x + 5) = sinh⁻¹((x − 1)/2) + C",
    "∫ dx/(x² − 4x + 3) = (1/2) ln|(x − 3)/(x − 1)| + C",
    "∫ dx/(x² + 4x + 5) = arctan(x + 2) + C  (trigonometric, not hyperbolic)",
    "∫ x dx/√(x² + 9) = √(x² + 9) + C",
    "∫ x dx/√(x² − 9) = √(x² − 9) + C, x > 3",
    "∫ x dx/(a² − x²) = −(1/2) ln|a² − x²| + C",
    "∫ (x + 1) dx/√(x² + 2x + 5) = √(x² + 2x + 5) + C",
    "∫ (2x + 3) dx/√(x² + 3x + 5) = 2√(x² + 3x + 5) + C",
    "Hyperbolic substitution: x = a sinh u for √(x² + a²); x = a cosh u for √(x² − a²)",
    "∫ dx/√(x² + 4): put x = 2 sinh u, √(x² + 4) = 2 cosh u, integral reduces to ∫ du = u = sinh⁻¹(x/2)",
    "∫ dx/√(x² − 9), x > 3: put x = 3 cosh u, √(x² − 9) = 3 sinh u, integral reduces to ∫ du = u = cosh⁻¹(x/3)",
    "∫ √(x² + 4) dx via hyperbolic substitution: = (x/2)√(x² + 4) + 2 sinh⁻¹(x/2) + C",
    "∫ √(x² − 9) dx via hyperbolic substitution: = (x/2)√(x² − 9) − (9/2) cosh⁻¹(x/3) + C",
    "∫ √(x² + 1)/x² dx = sinh⁻¹ x − √(x² + 1)/x + C",
    "∫₀¹ dx/√(x² + 1) = sinh⁻¹(1) = ln(1 + √2) ≈ 0.8814",
    "∫₀³ dx/√(x² + 9) = sinh⁻¹(1) − sinh⁻¹(0) = ln(1 + √2) ≈ 0.8814",
    "∫₀^(1/2) dx/(1 − x²) = tanh⁻¹(1/2) = (1/2) ln 3 ≈ 0.5493",
    "∫₁³ dx/√(x² − 1) = cosh⁻¹(3) = ln(3 + 2√2) ≈ 1.7627",
    "∫₃^⁵ dx/√(x² − 9) = cosh⁻¹(5/3) = ln 3 ≈ 1.0986  (improper at x = 3, converges)",
    "∫₀¹ dx/√(4x² + 1) = (1/2) sinh⁻¹(2) ≈ 0.7218",
    "∫₁^∞ dx/(x² + 1) = π/4  (trigonometric, for comparison)",
    "∫₁^∞ dx/√(x² + 1) diverges (sinh⁻¹ x → ∞)",
    "∫₂^⁴ dx/(x² − 4) diverges (1/(4(x − 2)) singularity at lower limit)",
    "Verification: d/dx ln(x + √(x² + a²)) = 1/√(x² + a²)",
    "Verification: d/dx ln|x + √(x² − a²)| = 1/√(x² − a²)",
    "Verification: d/dx [(1/a) tanh⁻¹(x/a)] = 1/(a² − x²)",
    "Verification: d/dx [sinh⁻¹(x/a)] = 1/√(x² + a²)",
    "Verification: d/dx [cosh⁻¹(x/a)] = 1/√(x² − a²)",
    "Verification: d/dx [(1/a) coth⁻¹(x/a)] = 1/(a² − x²)  (|x| > a)",
    "Sign table: a² − x² under radical → sin⁻¹; x² + a² under radical → sinh⁻¹; x² − a² under radical → cosh⁻¹",
    "Sign table: a² + x² in denominator → arctan; a² − x² in denominator → tanh⁻¹; x² − a² in denominator → log",
    "Warning: sinh⁻¹ x ≠ 1/sinh x; the reciprocal is csch x",
    "Warning: ∫ dx/(x² − a²) has the opposite sign to ∫ dx/(a² − x²); differentiate to fix the sign",
    "Warning: cosh⁻¹(x/a) requires x ≥ a; tanh⁻¹(x/a) requires |x| < a",
    "Warning: never drop the absolute value in ln|(a + x)/(a − x)| or ln|x + √(x² − a²)|",
    "Warning: don't forget the (1/a) chain-rule factor for linear arguments",
    "Warning: a quadratic with negative discriminant yields arctan, not sinh⁻¹ or tanh⁻¹",
    "Warning: there is no real hyperbolic substitution for √(a² − x²); use x = a sin θ",
    "Warning: check whether the numerator is a multiple of the inside derivative before applying inverse hyperbolic formulas",
    "Warning: always verify by differentiation and always add +C",
  ],
};

export default topic;