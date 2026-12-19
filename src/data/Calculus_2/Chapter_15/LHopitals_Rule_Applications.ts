// filename: LHopitalsRuleApplications.ts

const topic = {
  id: "lhopitals-rule-applications",
  title: "L'Hôpital's Rule Applications",
  summary:
    "An expanded, self-contained guide to L'Hôpital's Rule. It develops the statement and hypotheses, the two direct forms (0/0 and ∞/∞), the rule of separate differentiation, transformations for the five other indeterminate forms (0·∞, ∞−∞, 0⁰, 1^∞, ∞⁰), repeated application, the logarithmic trick for powers, growth-rate comparisons (polynomial vs exponential vs logarithmic), the relationship to the derivative and to Taylor series, the conditions under which L'Hôpital fails, a comparison with algebraic methods, a step-by-step strategy, worked examples for every form, comparison tables, applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
L'Hôpital's Rule is one of the most powerful and frequently used techniques for
evaluating limits that produce an indeterminate form. It applies directly to
quotients that give:

  0/0

or:

  ∞/∞,

and it allows us to replace a difficult quotient of functions with a quotient
of their derivatives.

The rule is named after the Marquis de l'Hôpital, who published it in 1696 in
the first calculus textbook; the result was communicated to him by Johann
Bernoulli. It is one of the earliest and most enduring tools of differential
calculus.

The central idea is this: when numerator and denominator both vanish (or both
blow up), their ratio is governed by the ratio of their RATES of vanishing (or
growth). Those rates are the derivatives. So differentiating numerator and
denominator separately exposes the true limiting ratio.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of a limit and the idea of direct substitution;
  - the seven indeterminate forms: 0/0, ∞/∞, 0·∞, ∞−∞, 0⁰, 1^∞, ∞⁰;
  - the derivative rules: power rule, product rule, quotient rule, chain rule;
  - the derivatives of the elementary functions:
      d/dx (xⁿ) = n x^(n−1),  d/dx (sin x) = cos x,  d/dx (cos x) = −sin x,
      d/dx (tan x) = sec²x,   d/dx (eˣ) = eˣ,        d/dx (ln x) = 1/x,
      d/dx (aˣ) = aˣ ln a,    d/dx (arctan x) = 1/(1 + x²);
  - the natural logarithm and its basic properties: ln(ab) = ln a + ln b,
    ln(aᵇ) = b ln a, ln 1 = 0, ln e = 1;
  - the exponential function and the identity e^(ln y) = y;
  - limits at infinity of the standard functions:
      lim_{x→∞} 1/x = 0,  lim_{x→∞} eˣ = ∞,  lim_{x→∞} ln x = ∞;
  - the fundamental trigonometric limit lim_{x→0} sin x / x = 1;
  - the notion of a one-sided limit (needed for forms like x ln x as x → 0⁺);
  - algebraic manipulation: factoring, rationalizing, combining fractions.

The single most important prerequisite is fluency with DIFFERENTIATION. Every
application of L'Hôpital's Rule requires differentiating numerator and
denominator separately and correctly. A single differentiation slip corrupts
the entire computation.

The second most important prerequisite is recognizing INDETERMINATE FORMS.
L'Hôpital's Rule applies ONLY to 0/0 and ∞/∞ directly. Applying it to any other
form (including determinate forms like 0/5 or 5/0, or to non-quotient forms like
0·∞) produces wrong answers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE STATEMENT OF L'HÔPITAL'S RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FORMAL STATEMENT (0/0 CASE)

  Suppose f and g are differentiable on an open interval containing a (except
  possibly at a itself), that g'(x) ≠ 0 on that interval (except possibly at
  a), and that:

    lim_{x→a} f(x) = 0   and   lim_{x→a} g(x) = 0.

  If:

    lim_{x→a} f'(x)/g'(x)

  exists (as a finite number, +∞, or −∞), then:

    lim_{x→a} f(x)/g(x) = lim_{x→a} f'(x)/g'(x).

FORMAL STATEMENT (∞/∞ CASE)

  The same conclusion holds if:

    lim_{x→a} f(x) = ±∞   and   lim_{x→a} g(x) = ±∞,

  with the same hypotheses on differentiability and the existence of the
  derivative ratio.

EXTENSIONS

  The rule also holds for:

    - one-sided limits (x → a⁺ or x → a⁻);
    - limits as x → +∞ or x → −∞ (with the appropriate form);
    - the case where the derivative ratio tends to ±∞ (then the original
      ratio also tends to ±∞).

THE PLAIN-ENGLISH VERSION

  If a quotient gives 0/0 or ∞/∞, differentiate the numerator and denominator
  SEPARATELY, then evaluate the new limit. If the new limit exists (or is ±∞),
  it equals the original limit.

THE CENTRAL MECHANISM

  When f(a) = g(a) = 0, both f and g contain (x − a) as a factor:

    f(x) = (x − a) F(x),   g(x) = (x − a) G(x),

  with F(a) = f'(a) and G(a) = g'(a). Then:

    f(x)/g(x) = F(x)/G(x) → F(a)/G(a) = f'(a)/g'(a).

  So L'Hôpital's Rule is, at bottom, the same cancellation-of-(x − a) argument
  as factoring, expressed in terms of derivatives. This is why it works, and
  this is why it agrees with factoring whenever both apply.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE HYPOTHESES (DO NOT SKIP THEM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

L'Hôpital's Rule has four hypotheses. Each must be checked before applying the
rule. Violating any one of them can produce a wrong answer.

HYPOTHESIS 1: THE FORM MUST BE 0/0 OR ∞/∞

  The limit must produce one of these two indeterminate forms BEFORE
  differentiating. Applying L'Hôpital to a determinate form (like 0/5 or 5/0)
  or to another indeterminate form (like 0·∞ or 1^∞) is invalid.

  CHECK: substitute x = a into numerator and denominator separately. Verify
  that both are zero (for 0/0) or both are ±∞ (for ∞/∞).

HYPOTHESIS 2: DIFFERENTIABILITY NEAR a

  f and g must be differentiable on an open interval containing a (except
  possibly at a). For limits as x → ±∞, f and g must be differentiable for
  sufficiently large |x|.

HYPOTHESIS 3: g'(x) ≠ 0 NEAR a

  The derivative of the denominator must be nonzero on the interval (except
  possibly at a). Otherwise the derivative ratio f'/g' is undefined and the
  rule cannot be applied.

HYPOTHESIS 4: THE DERIVATIVE RATIO MUST HAVE A LIMIT

  The limit lim f'(x)/g'(x) must exist (as a finite number, +∞, or −∞). If it
  does not exist (for example, it oscillates), L'Hôpital's Rule gives NO
  conclusion even if the original limit exists.

  IMPORTANT: This is the hypothesis most often overlooked. When the derivative
  ratio fails to have a limit, the rule is simply inapplicable, not "the
  original limit does not exist."

WHY THE HYPOTHESES MATTER

  Hypothesis 1 prevents applying the rule to the wrong form.
  Hypotheses 2 and 3 ensure the derivative ratio is well defined.
  Hypothesis 4 ensures the conclusion follows from the computation.

  Skipping any of these can produce a correct-looking but wrong answer, or a
  wrong conclusion that the limit does not exist when it actually does.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DIFFERENTIATE SEPARATELY NOT THE QUOTIENT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The single most common mechanical error in applying L'Hôpital's Rule is using
the quotient rule instead of differentiating numerator and denominator
separately.

WHAT L'HÔPITAL SAYS

  f(x)/g(x)  →  f'(x)/g'(x).

WHAT THE QUOTIENT RULE SAYS (WRONG HERE)

  d/dx [f(x)/g(x)] = (f'g − fg')/g².

  This is the derivative of the quotient, NOT the ratio of derivatives. Using
  it inside L'Hôpital's Rule is a category error.

THE CORRECT PROCEDURE

  Step 1: Differentiate the numerator by itself to get f'(x).
  Step 2: Differentiate the denominator by itself to get g'(x).
  Step 3: Form the new quotient f'(x)/g'(x).
  Step 4: Evaluate the limit of that new quotient.

A VISUAL CHECK

  If you find yourself writing (f'g − fg') anywhere in an L'Hôpital computation,
  STOP. You have made the quotient-rule error. Start over and differentiate
  each piece separately.

EXAMPLE

  lim_{x→0} sin x / x.

  Correct: numerator' = cos x, denominator' = 1, ratio = cos x / 1 → 1.

  Wrong: d/dx [sin x / x] = (x cos x − sin x)/x², then trying to take the
  limit of that this is the derivative of the quotient, not the ratio of
  derivatives, and it does not give the limit of sin x / x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE TWO DIRECT FORMS: 0/0 AND ∞/∞
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

L'Hôpital's Rule applies directly to exactly two indeterminate forms.

FORM 1: 0/0

  Both numerator and denominator tend to zero. This is the prototypical case.

  TYPICAL EXAMPLES:
    lim_{x→0} sin x / x,
    lim_{x→0} (eˣ − 1)/x,
    lim_{x→1} ln x / (x − 1),
    lim_{x→2} (x² − 4)/(x − 2).

FORM 2: ∞/∞

  Both numerator and denominator tend to ±∞ (with any combination of signs).

  TYPICAL EXAMPLES:
    lim_{x→∞} x²/eˣ,
    lim_{x→∞} (ln x)/x,
    lim_{x→∞} x/eˣ,
    lim_{x→0⁺} (ln x)/(1/x).

WHAT IS NOT COVERED DIRECTLY

  The other five indeterminate forms 0·∞, ∞−∞, 0⁰, 1^∞, ∞⁰ require
  TRANSFORMATION before L'Hôpital's Rule can be applied. These transformations
  are the subject of Sections 11–14.

  Determinate forms 0/5, 5/0, 0·5, 5/∞, 1^∞ (note: 1^∞ is indeterminate;
  but 1^5 is determinate), etc. do not require L'Hôpital's Rule at all.

THE IMPORTANT DISTINCTION

  L'Hôpital's Rule is a tool for the two QUOTIENT indeterminate forms. For
  every other indeterminate form, the strategy is: transform to a quotient
  that gives 0/0 or ∞/∞, THEN apply L'Hôpital.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WORKED EXAMPLE: THE 0/0 FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 5.1: THE FUNDAMENTAL TRIGONOMETRIC LIMIT

  Evaluate lim_{x→0} sin x / x.

  STEP 1: Direct substitution

    sin 0 / 0 = 0/0. ✓ (Form confirmed.)

  STEP 2: Differentiate numerator and denominator separately

    d/dx (sin x) = cos x,
    d/dx (x) = 1.

  STEP 3: Form the new quotient

    cos x / 1.

  STEP 4: Evaluate the new limit

    lim_{x→0} cos x / 1 = cos 0 / 1 = 1.

  STEP 5: Conclude

    lim_{x→0} sin x / x = 1. ✓

EXAMPLE 5.2: POLYNOMIAL QUOTIENT

  Evaluate lim_{x→2} (x² − 4)/(x − 2).

  STEP 1: Direct substitution

    (4 − 4)/(2 − 2) = 0/0. ✓

  STEP 2: Differentiate

    d/dx (x² − 4) = 2x,
    d/dx (x − 2) = 1.

  STEP 3: New quotient

    2x / 1.

  STEP 4: Evaluate

    lim_{x→2} 2x / 1 = 4.

  CONCLUSION: lim_{x→2} (x² − 4)/(x − 2) = 4. ✓

  (Note: factoring gives the same answer faster: (x − 2)(x + 2)/(x − 2) = x + 2
  → 4. L'Hôpital works but factoring is simpler here. See Section 19.)

EXAMPLE 5.3: EXPONENTIAL QUOTIENT

  Evaluate lim_{x→0} (eˣ − 1)/x.

  STEP 1: Direct substitution

    (e⁰ − 1)/0 = (1 − 1)/0 = 0/0. ✓

  STEP 2: Differentiate

    d/dx (eˣ − 1) = eˣ,
    d/dx (x) = 1.

  STEP 3: New quotient

    eˣ / 1.

  STEP 4: Evaluate

    lim_{x→0} eˣ / 1 = e⁰ / 1 = 1.

  CONCLUSION: lim_{x→0} (eˣ − 1)/x = 1. ✓

EXAMPLE 5.4: LOGARITHMIC QUOTIENT

  Evaluate lim_{x→1} ln x / (x − 1).

  STEP 1: Direct substitution

    ln 1 / (1 − 1) = 0/0. ✓

  STEP 2: Differentiate

    d/dx (ln x) = 1/x,
    d/dx (x − 1) = 1.

  STEP 3: New quotient

    (1/x) / 1 = 1/x.

  STEP 4: Evaluate

    lim_{x→1} 1/x = 1/1 = 1.

  CONCLUSION: lim_{x→1} ln x / (x − 1) = 1. ✓

EXAMPLE 5.5: MIXED FUNCTIONS

  Evaluate lim_{x→0} (tan x − x)/x³.

  STEP 1: Direct substitution

    (0 − 0)/0 = 0/0. ✓

  STEP 2: Differentiate

    d/dx (tan x − x) = sec²x − 1,
    d/dx (x³) = 3x².

  STEP 3: New quotient

    (sec²x − 1)/(3x²).

  STEP 4: Direct substitution

    (sec²0 − 1)/(3·0) = (1 − 1)/0 = 0/0. ✗ Still indeterminate.

  STEP 5: Simplify using the identity sec²x − 1 = tan²x

    The quotient becomes tan²x / (3x²) = (1/3) · (tan x / x)².

  STEP 6: Evaluate the limit using the standard limit tan x / x → 1

    (1/3) · 1² = 1/3.

  CONCLUSION: lim_{x→0} (tan x − x)/x³ = 1/3. ✓

  (This example illustrates that L'Hôpital sometimes leaves an indeterminate
  form that is easier to resolve by an identity than by another L'Hôpital
  application.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WORKED EXAMPLES: THE ∞/∞ FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 6.1: POLYNOMIAL VS EXPONENTIAL

  Evaluate lim_{x→∞} x²/eˣ.

  STEP 1: Direct substitution (i.e., x → ∞)

    x² → ∞,   eˣ → ∞. So ∞/∞. ✓

  STEP 2: Differentiate

    d/dx (x²) = 2x,
    d/dx (eˣ) = eˣ.

  STEP 3: New quotient

    2x / eˣ.

  STEP 4: Substitute x → ∞

    2x → ∞,   eˣ → ∞. So ∞/∞. ✗ Still indeterminate.

  STEP 5: Differentiate again

    d/dx (2x) = 2,
    d/dx (eˣ) = eˣ.

  STEP 6: New quotient

    2 / eˣ.

  STEP 7: Substitute x → ∞

    2/eˣ → 2/∞ = 0.

  CONCLUSION: lim_{x→∞} x²/eˣ = 0. ✓

EXAMPLE 6.2: LOGARITHM VS POLYNOMIAL

  Evaluate lim_{x→∞} (ln x)/x.

  STEP 1: Direct substitution

    ln x → ∞,   x → ∞. So ∞/∞. ✓

  STEP 2: Differentiate

    d/dx (ln x) = 1/x,
    d/dx (x) = 1.

  STEP 3: New quotient

    (1/x)/1 = 1/x.

  STEP 4: Substitute x → ∞

    1/x → 0.

  CONCLUSION: lim_{x→∞} (ln x)/x = 0. ✓

EXAMPLE 6.3: POLYNOMIAL VS POLYNOMIAL

  Evaluate lim_{x→∞} (3x² + 2x + 1)/(5x² − x + 4).

  STEP 1: Direct substitution

    Both numerator and denominator → ∞. So ∞/∞. ✓

  STEP 2: Differentiate

    numerator' = 6x + 2,
    denominator' = 10x − 1.

  STEP 3: New quotient

    (6x + 2)/(10x − 1).

  STEP 4: Direct substitution

    Both → ∞. So ∞/∞. ✗

  STEP 5: Differentiate again

    numerator' = 6,
    denominator' = 10.

  STEP 6: New quotient

    6/10 = 3/5.

  CONCLUSION: lim_{x→∞} (3x² + 2x + 1)/(5x² − x + 4) = 3/5. ✓

  (This is the standard fact that the limit of a ratio of equal-degree
  polynomials is the ratio of leading coefficients. L'Hôpital recovers it.)

EXAMPLE 6.4: EXPONENTIAL VS POLYNOMIAL (HIGHER DEGREE)

  Evaluate lim_{x→∞} x³/eˣ.

  STEP 1: ∞/∞. ✓

  STEP 2: Differentiate: 3x²/eˣ. Still ∞/∞. ✗

  STEP 3: Differentiate: 6x/eˣ. Still ∞/∞. ✗

  STEP 4: Differentiate: 6/eˣ. Now 6/∞ = 0.

  CONCLUSION: lim_{x→∞} x³/eˣ = 0. ✓

EXAMPLE 6.5: NEGATIVE INFINITY / ONE-SIDED

  Evaluate lim_{x→0⁺} (ln x)/(1/x).

  STEP 1: As x → 0⁺, ln x → −∞ and 1/x → +∞. So −∞/∞. ✓

  STEP 2: Differentiate

    numerator' = 1/x,
    denominator' = −1/x².

  STEP 3: New quotient

    (1/x)/(−1/x²) = −x.

  STEP 4: Evaluate

    lim_{x→0⁺} (−x) = 0.

  CONCLUSION: lim_{x→0⁺} (ln x)/(1/x) = 0. ✓

  (This is the same computation that underlies lim_{x→0⁺} x ln x = 0, which is
  a 0·∞ form; see Section 11.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. REPEATED APPLICATION OF L'HÔPITAL'S RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Often one application of L'Hôpital leaves another 0/0 or ∞/∞ form. In that
case, apply the rule again provided the hypotheses still hold.

THE PATTERN

  Original → 0/0 or ∞/∞  →  apply L'Hôpital  →  still 0/0 or ∞/∞
  →  apply L'Hôpital again  →  still 0/0 or ∞/∞  →  apply again …
  →  determinate form  →  evaluate.

WHEN TO STOP

  Stop applying L'Hôpital as soon as the new quotient is NOT 0/0 or ∞/∞.
  Continuing past that point is an error: it differentiates a determinate
  quotient and produces a wrong answer.

EXAMPLE 7.1: DOUBLE APPLICATION

  Evaluate lim_{x→0} (eˣ − 1 − x)/x².

  STEP 1: Direct substitution: (1 − 1 − 0)/0 = 0/0. ✓

  STEP 2: First L'Hôpital: (eˣ − 1)/(2x). Still 0/0. ✗

  STEP 3: Second L'Hôpital: eˣ/2.

  STEP 4: Now substitute: e⁰/2 = 1/2. Determinate. STOP.

  CONCLUSION: lim_{x→0} (eˣ − 1 − x)/x² = 1/2. ✓

EXAMPLE 7.2: TRIPLE APPLICATION

  Evaluate lim_{x→0} (x − sin x)/x³.

  STEP 1: (0 − 0)/0 = 0/0. ✓

  STEP 2: First: (1 − cos x)/(3x²). 0/0. ✗

  STEP 3: Second: (sin x)/(6x). 0/0. ✗

  STEP 4: Third: (cos x)/6.

  STEP 5: Substitute: cos 0/6 = 1/6. Determinate. STOP.

  CONCLUSION: lim_{x→0} (x − sin x)/x³ = 1/6. ✓

EXAMPLE 7.3: REPEATED APPLICATION TO ∞/∞

  Evaluate lim_{x→∞} x⁴/eˣ.

  STEP 1: ∞/∞. ✓

  STEP 2: 4x³/eˣ. ∞/∞. ✗
  STEP 3: 12x²/eˣ. ∞/∞. ✗
  STEP 4: 24x/eˣ. ∞/∞. ✗
  STEP 5: 24/eˣ. Determinate.

  STEP 6: lim_{x→∞} 24/eˣ = 0.

  CONCLUSION: lim_{x→∞} x⁴/eˣ = 0. ✓

WHEN REPEATED APPLICATION BECOMES TEDIOUS

  For higher powers like x¹⁰⁰/eˣ, applying L'Hôpital 100 times is impractical.
  The general fact is:

    lim_{x→∞} xⁿ/eˣ = 0     for every n > 0,

  which can be proved once by induction and then quoted. Similarly:

    lim_{x→∞} (ln x)ⁿ/x = 0     for every n > 0.

  See Sections 15–17 for the growth-rate comparison framework that subsumes all
  these cases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WHEN L'HÔPITAL'S RULE FAILS OR LOOPS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The rule is powerful but not infallible. There are three common failure modes.

FAILURE MODE 1: THE DERIVATIVE RATIO HAS NO LIMIT

  Example: lim_{x→∞} (x + sin x)/x.

  This is ∞/∞. Applying L'Hôpital gives:

    (1 + cos x)/1 = 1 + cos x,

  which oscillates between 0 and 2 as x → ∞. The derivative ratio has NO
  limit.

  Does this mean the original limit does not exist? NO. The original limit is:

    (x + sin x)/x = 1 + sin x / x → 1 + 0 = 1.

  So the original limit EXISTS and equals 1, but L'Hôpital's Rule gives no
  information because its last hypothesis (existence of the derivative ratio)
  fails.

  THE LESSON: When the derivative ratio has no limit, L'Hôpital is inapplicable
 not "the original limit does not exist."

FAILURE MODE 2: THE RULE LOOPS

  Example: lim_{x→∞} eˣ/eˣ.

  This is ∞/∞. Applying L'Hôpital gives eˣ/eˣ, which is the SAME expression.
  Differentiating again gives the same expression again. The rule never
  resolves.

  Of course, eˣ/eˣ = 1 identically, so the limit is 1. The lesson: if
  differentiating returns the same quotient, L'Hôpital cannot help; simplify
  directly.

  A subtler loop: lim_{x→∞} √(x² + 1)/x.

  Direct: ∞/∞. L'Hôpital: [x/√(x² + 1)]/1 = x/√(x² + 1), which is the
  reciprocal of the original quotient. Applying L'Hôpital again returns the
  original. The rule cycles.

  The direct approach: divide numerator and denominator by x to get
  √(1 + 1/x²)/1 → 1. So the limit is 1, found without L'Hôpital.

FAILURE MODE 3: APPLYING TO THE WRONG FORM

  Example: lim_{x→0} (x + 1)/x.

  Direct substitution gives 1/0, which is NOT an indeterminate form (it is
  undefined; the limit is ±∞ depending on the side). Applying L'Hôpital
  gives 1/1 = 1, which is WRONG.

  The lesson: always confirm the form before differentiating. If the form is
  not 0/0 or ∞/∞, L'Hôpital does not apply.

A FOURTH FAILURE: DIFFERENTIATING INCORRECTLY

  If the derivative of the numerator or denominator is computed incorrectly
  (missing chain rule, wrong sign, etc.), the resulting quotient is not the
  derivative ratio, and the answer will be wrong. Check derivatives carefully.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE LOGARITHMIC TRICK FOR POWERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Indeterminate powers 0⁰, 1^∞, ∞⁰ cannot be handled by L'Hôpital directly
because they are not quotients. The universal technique is to take the natural
logarithm first, turning the power into a product, and then rewrite the product
as a quotient.

THE GENERAL PROCEDURE

  Given lim_{x→a} f(x)^g(x) with an indeterminate power form:

  STEP 1: Let y = f(x)^g(x).

  STEP 2: Take logarithms: ln y = g(x) · ln f(x).

  STEP 3: Take the limit: L = lim_{x→a} g(x) · ln f(x).

    The form of L is now one of:
      - 0 · (−∞) if f → 0 and g → 0 (from 0⁰),
      - ∞ · 0 if f → 1 and g → ∞ (from 1^∞),
      - 0 · ∞ if f → ∞ and g → 0 (from ∞⁰).

    Each is a 0·∞ form, which is handled by rewriting as a quotient (Section 10).

  STEP 4: Once L is found, recover the original limit:

    lim_{x→a} f(x)^g(x) = e^L.

WHY THIS WORKS

  Because e^(ln y) = y for y > 0, and the exponential function is continuous:

    lim y = lim e^(ln y) = e^(lim ln y) = e^L,

  provided lim ln y = L exists.

THE THREE POWER FORMS

  FORM 0⁰: f → 0, g → 0.
    ln y = g ln f → 0 · (−∞). Rewrite as (ln f)/(1/g), which is 0/0 (if
    g → 0 and ln f → −∞) or ∞/∞.

  FORM 1^∞: f → 1, g → ∞.
    ln y = g ln f → ∞ · 0. Rewrite as (ln f)/(1/g), which is 0/0.

  FORM ∞⁰: f → ∞, g → 0.
    ln y = g ln f → 0 · ∞. Rewrite as (ln f)/(1/g), which is ∞/∞.

  In every case, rewriting as (ln f)/(1/g) converts the product into a 0/0 or
  ∞/∞ quotient suitable for L'Hôpital.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. TRANSFORMING 0·∞ INTO A QUOTIENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The form 0·∞ is indeterminate because one factor wants the product to shrink
and the other wants it to grow. To apply L'Hôpital, rewrite the product as a
quotient.

THE TWO REWRITES

  Given f(x) · g(x) with f → 0 and g → ∞ (or vice versa):

  OPTION A: rewrite as f/(1/g).
    As g → ∞, 1/g → 0, so the form becomes 0/0. Suitable for L'Hôpital.

  OPTION B: rewrite as g/(1/f).
    As f → 0, 1/f → ∞, so the form becomes ∞/∞. Suitable for L'Hôpital.

  Choose whichever option gives the simpler derivative ratio. In practice,
  moving the logarithm or the slower-growing factor to the denominator often
  works best.

WORKED EXAMPLE 10.1

  Evaluate lim_{x→0⁺} x · ln x.

  STEP 1: Form check.

    x → 0⁺,   ln x → −∞. So 0 · (−∞). ✓

  STEP 2: Rewrite as a quotient (Option A: move ln x to denominator).

    x · ln x = ln x / (1/x).

    As x → 0⁺: ln x → −∞, 1/x → +∞. So −∞/∞. ✓

  STEP 3: Apply L'Hôpital.

    numerator' = 1/x,
    denominator' = −1/x².

    New quotient: (1/x)/(−1/x²) = −x.

  STEP 4: Evaluate.

    lim_{x→0⁺} (−x) = 0.

  CONCLUSION: lim_{x→0⁺} x ln x = 0. ✓

WORKED EXAMPLE 10.2

  Evaluate lim_{x→0⁺} x² ln x.

  STEP 1: 0 · (−∞). ✓

  STEP 2: Rewrite: x² ln x = ln x / (1/x²).

    As x → 0⁺: ln x → −∞, 1/x² → +∞. So −∞/∞. ✓

  STEP 3: L'Hôpital.

    numerator' = 1/x,
    denominator' = −2/x³.

    New quotient: (1/x)/(−2/x³) = −x²/2.

  STEP 4: Evaluate: lim_{x→0⁺} (−x²/2) = 0.

  CONCLUSION: lim_{x→0⁺} x² ln x = 0. ✓

WORKED EXAMPLE 10.3

  Evaluate lim_{x→∞} x · e^(−x).

  STEP 1: Form check.

    x → ∞,   e^(−x) → 0. So ∞ · 0. ✓

  STEP 2: Rewrite: x · e^(−x) = x / eˣ.

    As x → ∞: ∞/∞. ✓

  STEP 3: L'Hôpital.

    numerator' = 1,
    denominator' = eˣ.

    New quotient: 1/eˣ.

  STEP 4: Evaluate: 1/∞ = 0.

  CONCLUSION: lim_{x→∞} x e^(−x) = 0. ✓

WORKED EXAMPLE 10.4

  Evaluate lim_{x→0⁺} (sin x) · ln x.

  STEP 1: sin x → 0, ln x → −∞. So 0 · (−∞). ✓

  STEP 2: Rewrite: (sin x) ln x = ln x / (1/sin x) = ln x / csc x.

    As x → 0⁺: ln x → −∞, csc x → +∞. So −∞/∞. ✓

  STEP 3: L'Hôpital.

    numerator' = 1/x,
    denominator' = −csc x cot x.

    New quotient: (1/x)/(−csc x cot x) = −sin x tan x / x.

  STEP 4: Simplify.

    −sin x tan x / x = −(sin x / x) · tan x.

    As x → 0⁺: sin x / x → 1 and tan x → 0. So the limit is −1 · 0 = 0.

  CONCLUSION: lim_{x→0⁺} (sin x) ln x = 0. ✓

THE CHOICE OF REWRITE

  For x·ln x, moving ln x to the denominator works well because 1/(1/x) = x
  differentiates cleanly. Moving x to the denominator (giving ln x / (1/x) is
  the same thing here). In general:

  - If one factor is a logarithm, put it in the NUMERATOR (so its derivative
    1/x is simple) and put the other factor in the denominator as its
    reciprocal.
  - If one factor is an exponential, put it in the DENOMINATOR (so its
    derivative stays an exponential, which dominates) and put the other in the
    numerator.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. TRANSFORMING ∞ − ∞ INTO A QUOTIENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The form ∞ − ∞ is indeterminate because both terms want the difference to be
large, but the difference may be small or even finite. To apply L'Hôpital,
combine the terms over a common denominator (or rationalize) to get a single
quotient.

THE TWO MAIN TECHNIQUES

  TECHNIQUE 1: COMMON DENOMINATOR (for rational expressions).

    If f(x) − g(x) with f, g → ∞ and both are fractions, combine them:

      f − g = (common denominator) / (product of denominators).

    This often produces a 0/0 or ∞/∞ quotient.

  TECHNIQUE 2: RATIONALIZE (for expressions involving square roots).

    If √A − √B with A, B → ∞, multiply by the conjugate:

      (√A − √B)(√A + √B)/(√A + √B) = (A − B)/(√A + √B).

    The numerator A − B is often a polynomial that simplifies, and the
    denominator is still large.

WORKED EXAMPLE 11.1: COMMON DENOMINATOR

  Evaluate lim_{x→0⁺} (1/x − 1/sin x).

  STEP 1: Form check.

    As x → 0⁺: 1/x → ∞, 1/sin x → ∞. So ∞ − ∞. ✓

  STEP 2: Combine over a common denominator.

    1/x − 1/sin x = (sin x − x)/(x sin x).

  STEP 3: Form check on the combined expression.

    As x → 0⁺: sin x − x → 0 (order x³), x sin x → 0 (order x²). So 0/0. ✓

  STEP 4: L'Hôpital.

    numerator' = cos x − 1,
    denominator' = sin x + x cos x.

    Form at 0: 0/0. ✗ Still indeterminate.

  STEP 5: L'Hôpital again.

    numerator'' = −sin x,
    denominator'' = cos x + cos x − x sin x = 2 cos x − x sin x.

    Form at 0: 0/(2 − 0) = 0/2 = 0.

  CONCLUSION: lim_{x→0⁺} (1/x − 1/sin x) = 0. ✓

WORKED EXAMPLE 11.2: RATIONALIZING

  Evaluate lim_{x→∞} (√(x² + 1) − x).

  STEP 1: Form check.

    As x → ∞: √(x² + 1) → ∞, x → ∞. So ∞ − ∞. ✓

  STEP 2: Rationalize.

    (√(x² + 1) − x)(√(x² + 1) + x)/(√(x² + 1) + x)
      = ((x² + 1) − x²)/(√(x² + 1) + x)
      = 1/(√(x² + 1) + x).

  STEP 3: Direct evaluation.

    As x → ∞: denominator → ∞, so the fraction → 0.

  CONCLUSION: lim_{x→∞} (√(x² + 1) − x) = 0. ✓

  (Note: this problem was solved by rationalization alone; L'Hôpital was not
  needed. The lesson: after transforming ∞ − ∞ to a quotient, the resulting
  quotient may be immediately evaluable without L'Hôpital.)

WORKED EXAMPLE 11.3: RATIONALIZING (NONZERO LIMIT)

  Evaluate lim_{x→∞} (√(x² + x) − x).

  STEP 1: ∞ − ∞. ✓

  STEP 2: Rationalize.

    (√(x² + x) − x)(√(x² + x) + x)/(√(x² + x) + x)
      = ((x² + x) − x²)/(√(x² + x) + x)
      = x/(√(x² + x) + x).

  STEP 3: Form check: ∞/∞. ✓

  STEP 4: Divide numerator and denominator by x.

    = 1/(√(1 + 1/x) + 1).

  STEP 5: Evaluate as x → ∞: 1 + 1/x → 1, so denominator → 1 + 1 = 2.

  CONCLUSION: lim_{x→∞} (√(x² + x) − x) = 1/2. ✓

  (Alternatively, after rationalizing to x/(√(x² + x) + x), L'Hôpital gives
  numerator' = 1, denominator' = (2x + 1)/(2√(x² + x)) + 1, which as x → ∞
  gives 1/(1 + 1) = 1/2. Both methods agree.)

WORKED EXAMPLE 11.4: COMBINING FRACTIONS

  Evaluate lim_{x→0} (1/sin²x − 1/x²).

  STEP 1: ∞ − ∞. ✓

  STEP 2: Combine: (x² − sin²x)/(x² sin²x).

  STEP 3: Form: 0/0. ✓

  STEP 4: L'Hôpital is messy here (products, chain rule). Instead, use the
  series: sin x ≈ x − x³/6, so sin²x ≈ x² − x⁴/3, and:

    x² − sin²x ≈ x⁴/3,
    x² sin²x ≈ x⁴.

  So the ratio ≈ (x⁴/3)/x⁴ = 1/3.

  CONCLUSION: lim_{x→0} (1/sin²x − 1/x²) = 1/3. ✓

  (This illustrates that for ∞ − ∞ with trigonometric or exponential pieces,
  series expansion is often cleaner than repeated L'Hôpital.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE 1^∞ FORM AND THE NUMBER e
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The 1^∞ form is the source of the most famous limits in calculus, including the
definition of the number e.

THE STANDARD EXAMPLE

  Evaluate lim_{x→∞} (1 + 1/x)ˣ.

  STEP 1: Form check.

    (1 + 1/x) → 1,   exponent x → ∞. So 1^∞. ✓

  STEP 2: Let y = (1 + 1/x)ˣ.

  STEP 3: Take logarithms.

    ln y = x · ln(1 + 1/x).

  STEP 4: Rewrite as a quotient.

    ln y = ln(1 + 1/x) / (1/x).

    As x → ∞: ln(1 + 1/x) → 0, 1/x → 0. So 0/0. ✓

  STEP 5: Apply L'Hôpital.

    numerator' = [1/(1 + 1/x)] · (−1/x²) = −1/[x²(1 + 1/x)],
    denominator' = −1/x².

    New quotient: [−1/(x²(1 + 1/x))]/(−1/x²) = 1/(1 + 1/x).

  STEP 6: Evaluate as x → ∞.

    1/(1 + 1/x) → 1/(1 + 0) = 1.

  STEP 7: Recover y.

    ln y → 1, so y → e¹ = e.

  CONCLUSION: lim_{x→∞} (1 + 1/x)ˣ = e. ✓

THE GENERAL FORM

  The same technique handles:

    lim_{x→0} (1 + x)^(1/x) = e,
    lim_{x→∞} (1 + a/x)^(bx) = e^(ab),
    lim_{x→0} (1 + ax)^(b/x) = e^(ab).

  In each case, the log transformation reduces 1^∞ to a 0/0 quotient.

WORKED EXAMPLE 12.1

  Evaluate lim_{x→0} (1 + 2x)^(3/x).

  STEP 1: Form check.

    (1 + 2x) → 1,   3/x → ∞. So 1^∞. ✓

  STEP 2: Let y = (1 + 2x)^(3/x).

  STEP 3: ln y = (3/x) · ln(1 + 2x) = 3 ln(1 + 2x)/x.

  STEP 4: Form: 0/0. ✓

  STEP 5: L'Hôpital.

    numerator' = 3 · 2/(1 + 2x) = 6/(1 + 2x),
    denominator' = 1.

    New quotient: 6/(1 + 2x).

  STEP 6: Evaluate at x = 0: 6/(1 + 0) = 6.

  STEP 7: Recover: y → e⁶.

  CONCLUSION: lim_{x→0} (1 + 2x)^(3/x) = e⁶. ✓

WORKED EXAMPLE 12.2

  Evaluate lim_{x→∞} (1 + 3/x)^(2x).

  STEP 1: 1^∞. ✓

  STEP 2: ln y = 2x ln(1 + 3/x) = 2 ln(1 + 3/x)/(1/x).

  STEP 3: Form 0/0. ✓

  STEP 4: L'Hôpital.

    numerator' = 2 · [1/(1 + 3/x)] · (−3/x²) = −6/[x²(1 + 3/x)],
    denominator' = −1/x².

    New quotient: 6/(1 + 3/x).

  STEP 5: Evaluate as x → ∞: 6/(1 + 0) = 6.

  STEP 6: y → e⁶.

  CONCLUSION: lim_{x→∞} (1 + 3/x)^(2x) = e⁶. ✓

  (Check with the general formula: e^(ab) with a = 3, b = 2 gives e⁶. ✓)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE 0⁰ FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The 0⁰ form arises when both base and exponent approach zero. The base wants
the result to be small; the exponent wants it to be 1 (anything to the zeroth
power is 1). The competition can go either way.

WORKED EXAMPLE 13.1: THE CLASSIC CASE

  Evaluate lim_{x→0⁺} xˣ.

  STEP 1: Form check.

    x → 0⁺,   exponent x → 0. So 0⁰. ✓

  STEP 2: Let y = xˣ.

  STEP 3: ln y = x · ln x.

  STEP 4: Form: 0 · (−∞). ✓

  STEP 5: Rewrite as quotient: ln y = ln x / (1/x).

    Form: −∞/∞. ✓

  STEP 6: L'Hôpital.

    numerator' = 1/x,
    denominator' = −1/x².

    New quotient: (1/x)/(−1/x²) = −x.

  STEP 7: Evaluate: lim_{x→0⁺} (−x) = 0.

  STEP 8: Recover: ln y → 0, so y → e⁰ = 1.

  CONCLUSION: lim_{x→0⁺} xˣ = 1. ✓

WORKED EXAMPLE 13.2

  Evaluate lim_{x→0⁺} (sin x)ˣ.

  STEP 1: 0⁰. ✓

  STEP 2: ln y = x · ln(sin x).

  STEP 3: Form: 0 · (−∞). ✓

  STEP 4: Rewrite: ln(sin x)/(1/x). Form: −∞/∞. ✓

  STEP 5: L'Hôpital.

    numerator' = cos x / sin x = cot x,
    denominator' = −1/x².

    New quotient: −x² cot x = −x² cos x / sin x.

  STEP 6: Simplify: −x² cos x / sin x = −x · (x/sin x) · cos x.

    As x → 0⁺: x → 0, x/sin x → 1, cos x → 1. So the limit is −0 · 1 · 1 = 0.

  STEP 7: ln y → 0, so y → 1.

  CONCLUSION: lim_{x→0⁺} (sin x)ˣ = 1. ✓

WORKED EXAMPLE 13.3

  Evaluate lim_{x→0⁺} x^(1/ln x).

  STEP 1: Form check.

    x → 0⁺, 1/ln x → 0 (since ln x → −∞, 1/ln x → 0⁻). So 0⁰. ✓

  STEP 2: ln y = (1/ln x) · ln x = 1.

  STEP 3: ln y is identically 1 (for x ≠ 1, x > 0).

  STEP 4: So y = e¹ = e identically.

  CONCLUSION: lim_{x→0⁺} x^(1/ln x) = e. ✓

  (This example is a trick: the log transformation produces a constant, so no
  L'Hôpital is needed.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE ∞⁰ FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The ∞⁰ form arises when the base blows up and the exponent goes to zero. The
base wants the result to be infinite; the exponent wants it to be 1. The
competition can go either way.

WORKED EXAMPLE 14.1

  Evaluate lim_{x→∞} x^(1/x).

  STEP 1: Form check.

    x → ∞, 1/x → 0. So ∞⁰. ✓

  STEP 2: Let y = x^(1/x).

  STEP 3: ln y = (1/x) · ln x = ln x / x.

  STEP 4: Form: ∞/∞. ✓

  STEP 5: L'Hôpital.

    numerator' = 1/x,
    denominator' = 1.

    New quotient: 1/x.

  STEP 6: Evaluate: lim_{x→∞} 1/x = 0.

  STEP 7: Recover: ln y → 0, so y → e⁰ = 1.

  CONCLUSION: lim_{x→∞} x^(1/x) = 1. ✓

WORKED EXAMPLE 14.2

  Evaluate lim_{x→∞} (2x + 1)^(1/x).

  STEP 1: ∞⁰. ✓

  STEP 2: ln y = ln(2x + 1)/x.

  STEP 3: Form: ∞/∞. ✓

  STEP 4: L'Hôpital.

    numerator' = 2/(2x + 1),
    denominator' = 1.

    New quotient: 2/(2x + 1).

  STEP 5: Evaluate: lim_{x→∞} 2/(2x + 1) = 0.

  STEP 6: ln y → 0, so y → 1.

  CONCLUSION: lim_{x→∞} (2x + 1)^(1/x) = 1. ✓

WORKED EXAMPLE 14.3

  Evaluate lim_{x→∞} (ln x)^(1/x).

  STEP 1: ∞⁰. ✓

  STEP 2: ln y = ln(ln x)/x.

  STEP 3: Form: ∞/∞. ✓

  STEP 4: L'Hôpital.

    numerator' = [1/ln x] · [1/x] = 1/(x ln x),
    denominator' = 1.

    New quotient: 1/(x ln x).

  STEP 5: Evaluate: lim_{x→∞} 1/(x ln x) = 0.

  STEP 6: ln y → 0, so y → 1.

  CONCLUSION: lim_{x→∞} (ln x)^(1/x) = 1. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. GROWTH-RATE COMPARISONS: POLYNOMIAL VS EXPONENTIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the most important applications of L'Hôpital's Rule is establishing the
relative growth rates of the standard families of functions as x → ∞.

THE THREE FAMILIES

  LOGARITHMIC:  ln x,   (ln x)²,   (ln x)ⁿ
  POLYNOMIAL:   x,      x²,       xⁿ
  EXPONENTIAL:  eˣ,     e^(2x),   e^(ax) for a > 0

THE GROWTH HIERARCHY

  As x → ∞:

    ln x  ≪  x^ε  ≪  x  ≪  x²  ≪  eˣ  ≪  x!

  for any ε > 0. More precisely:

    lim_{x→∞} (ln x)/x^ε = 0          for every ε > 0,
    lim_{x→∞} xⁿ/eˣ = 0               for every n > 0,
    lim_{x→∞} eˣ/x! = 0               (from the series for eˣ).

PROOF THAT EXPONENTIAL BEATS EVERY POLYNOMIAL

  For any positive integer n:

    lim_{x→∞} xⁿ/eˣ = 0.

  PROOF BY REPEATED L'HÔPITAL:

    Apply L'Hôpital n times. Each application reduces the degree of the
    numerator by 1 and leaves the denominator eˣ unchanged:

      xⁿ/eˣ  →  n x^(n−1)/eˣ  →  n(n−1) x^(n−2)/eˣ  →  …  →  n!/eˣ.

    As x → ∞, n!/eˣ → 0. ∎

  Since n is arbitrary, the exponential eˣ eventually dominates every
  polynomial.

PROOF THAT POLYNOMIAL BEATS EVERY LOGARITHM

  For any positive integer n:

    lim_{x→∞} (ln x)ⁿ/x = 0.

  PROOF FOR n = 1:

    lim_{x→∞} (ln x)/x. Apply L'Hôpital: (1/x)/1 = 1/x → 0. ∎

  PROOF FOR GENERAL n:

    Substitute u = ln x, so x = eᵘ and u → ∞. The limit becomes:

      lim_{u→∞} uⁿ/eᵘ = 0     (from the exponential-beats-polynomial result).

    ∎

THE PRACTICAL CONSEQUENCES

  When evaluating limits of the form f(x)/g(x) as x → ∞:

  - If f grows faster than g, the limit is ∞ (or −∞).
  - If g grows faster than f, the limit is 0.
  - If they grow at the same rate, the limit is a finite nonzero number
    (the ratio of leading coefficients).

  THE HIERARCHY:
    exponential > polynomial > logarithm

  determines most ∞/∞ limits at a glance.

EXAMPLE 15.1

  lim_{x→∞} x^100/eˣ = 0. (Exponential beats polynomial, regardless of degree.)

EXAMPLE 15.2

  lim_{x→∞} (ln x)^50/x = 0. (Polynomial beats logarithm.)

EXAMPLE 15.3

  lim_{x→∞} x^100/e^(0.001x) = 0. (Any positive exponential rate beats any
  polynomial, no matter how small the rate.)

EXAMPLE 15.4

  lim_{x→∞} (2x³ + 5x)/(3x³ + x²) = 2/3. (Same degree: ratio of leading
  coefficients.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE RELATIONSHIP TO THE DERIVATIVE AND TO TAYLOR SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

L'Hôpital's Rule is not an isolated trick. It is a restatement of the
derivative definition, and it is closely tied to Taylor series expansion.

L'HÔPITAL AS THE DERIVATIVE DEFINITION

  The derivative definition is:

    f'(a) = lim_{x→a} (f(x) − f(a))/(x − a).

  This is a 0/0 limit. L'Hôpital's Rule applied to it:

    lim_{x→a} (f(x) − f(a))/(x − a) = lim_{x→a} f'(x)/1 = f'(a).

  So the derivative definition is a special case of L'Hôpital's Rule. In other
  words, L'Hôpital's Rule generalizes the derivative definition to quotients of
  arbitrary functions (not just (f(x) − f(a))/(x − a)).

L'HÔPITAL AND TAYLOR SERIES

  For a 0/0 limit where f and g are smooth near a:

    f(x) = f(a) + f'(a)(x − a) + f''(a)(x − a)²/2 + …
         = f'(a)(x − a) + f''(a)(x − a)²/2 + …     (since f(a) = 0),

    g(x) = g'(a)(x − a) + g''(a)(x − a)²/2 + …     (since g(a) = 0).

  Dividing:

    f(x)/g(x) = [f'(a) + f''(a)(x − a)/2 + …] / [g'(a) + g''(a)(x − a)/2 + …].

  As x → a, the ratio tends to f'(a)/g'(a) provided g'(a) ≠ 0.

  If g'(a) = 0 too, then the leading terms are f''(a)(x − a)²/2 and
  g''(a)(x − a)²/2, and the ratio tends to f''(a)/g''(a). This is exactly
  what repeated L'Hôpital computes.

  In short: L'Hôpital's Rule is the statement that the leading term of the
  Taylor expansion of f divided by the leading term of the Taylor expansion of
  g gives the limit.

PRACTICAL IMPLICATION

  When L'Hôpital requires three or more applications, Taylor series is often
  faster:

    lim_{x→0} (sin x − x)/x³.

  Series: sin x − x = −x³/6 + x⁵/120 − …, so the ratio is −1/6 + O(x²) → −1/6
  in one step (vs. three L'Hôpital applications).

  THE RULE OF THUMB:
    - One or two L'Hôpital applications: use L'Hôpital.
    - Three or more: consider Taylor series instead.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. L'HÔPITAL VS ALGEBRAIC METHODS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

L'Hôpital's Rule is powerful, but it is not always the best first choice. The
experienced problem solver matches the method to the problem.

WHEN ALGEBRAIC SIMPLIFICATION WINS

  - Factoring: (x² − 4)/(x − 2) = x + 2 → 4. Faster than L'Hôpital.
  - Rationalizing: (√(x + 1) − 1)/x. Algebraic simplification is transparent.
  - Trigonometric identities: sin(2x)/x = 2 sin x cos x / x = 2 cos x (sin x/x)
    → 2. Uses the fundamental limit, no differentiation needed.
  - Common denominators: combining fractions before taking limits.

WHEN L'HÔPITAL WINS

  - Transcendental combinations with no algebraic simplification:
    (eˣ − 1)/x, (sin x − x)/x³, ln x/(x − 1).
  - Limits at infinity where factoring is hopeless: x²/eˣ, (ln x)/x.
  - Indeterminate powers after taking logarithms: (1 + 1/x)ˣ, xˣ.
  - Any case where the quotient is a mix of functions that do not factor.

THE COMPARISON TABLE

  SITUATION                            PREFERRED METHOD
  ───────────────────────────────────  ──────────────────────────────────────
  Polynomial / polynomial              Factoring (or L'Hôpital)
  Square root / polynomial             Rationalizing
  Trig / polynomial at 0               Trig identities + sin x/x = 1
  Exp or ln / polynomial at 0          L'Hôpital
  Exp or ln / polynomial at ∞          L'Hôpital (or growth hierarchy)
  Ratio of same-degree polynomials     Leading-coefficient ratio
  Indeterminate power (0⁰, 1^∞, ∞⁰)    Logarithm + L'Hôpital
  0·∞ or ∞−∞                           Transform to quotient first
  Oscillatory functions                Squeeze theorem (L'Hôpital may fail)

THE STRATEGY

  1. Try direct substitution.
  2. If 0/0 or ∞/∞, try algebraic simplification (factoring, rationalizing,
     common denominators, trig identities).
  3. If simplification is awkward or impossible, try L'Hôpital.
  4. If L'Hôpital loops or fails, try series expansion or a substitution.
  5. If the form is not 0/0 or ∞/∞, transform it first (log for powers,
     reciprocal for products).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE STEP-BY-STEP STRATEGY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 1: SUBSTITUTE

  Evaluate the limit by direct substitution. Get a definite form, an
  indeterminate form, or "undefined."

STEP 2: IDENTIFY THE FORM

  Classify the result:
    - Determinate (finite, ±∞ from a determinate pattern, or clearly DNE):
      done.
    - 0/0 or ∞/∞: L'Hôpital may apply directly (Step 4).
    - 0·∞, ∞−∞, 0⁰, 1^∞, ∞⁰: transform first (Step 3).

STEP 3: TRANSFORM (IF NEEDED)

  - 0·∞: rewrite as f/(1/g) or g/(1/f), giving 0/0 or ∞/∞.
  - ∞−∞: combine over a common denominator or rationalize, giving 0/0 or ∞/∞.
  - 0⁰, 1^∞, ∞⁰: take ln, then rewrite the product as a quotient, giving 0/0
    or ∞/∞. (Remember to exponentiate at the end.)

STEP 4: CHECK THE HYPOTHESES (FOR L'HÔPITAL)

  - Is the form 0/0 or ∞/∞? (Yes by Step 2 or 3.)
  - Are f and g differentiable near a? (Usually yes for elementary functions.)
  - Is g'(x) ≠ 0 near a? (Check the derivative of the denominator.)
  - Does the derivative ratio f'/g' have a limit? (Unknown until computed, but
    be alert for oscillation.)

STEP 5: DIFFERENTIATE SEPARATELY

  Compute f'(x) and g'(x) separately. Do NOT use the quotient rule.

STEP 6: FORM THE NEW QUOTIENT AND SUBSTITUTE

  Evaluate lim f'(x)/g'(x) by direct substitution.

STEP 7: REPEAT IF NECESSARY

  If the new quotient is still 0/0 or ∞/∞, return to Step 5. Stop as soon as
  the quotient is determinate.

STEP 8: RECOVER THE ORIGINAL LIMIT (IF LOG TRANSFORMATION WAS USED)

  If the computation was for ln y, then the original limit is e^(result).

STEP 9: SANITY-CHECK

  - Does the answer match the expected form (finite, 0, ±∞, e^L)?
  - Does the sign make sense near the limit point?
  - If L'Hôpital failed (oscillation, loop), try algebraic or series methods.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 19.1 (0/0, ONE APPLICATION)

  Evaluate lim_{x→0} sin x / x.

  Substitution: 0/0. ✓
  L'Hôpital: cos x / 1 → 1.
  Answer: 1. ✓

EXAMPLE 19.2 (0/0, ONE APPLICATION)

  Evaluate lim_{x→0} (eˣ − 1)/x.

  Substitution: 0/0. ✓
  L'Hôpital: eˣ / 1 → 1.
  Answer: 1. ✓

EXAMPLE 19.3 (0/0, ONE APPLICATION)

  Evaluate lim_{x→1} ln x / (x − 1).

  Substitution: 0/0. ✓
  L'Hôpital: (1/x)/1 → 1.
  Answer: 1. ✓

EXAMPLE 19.4 (0/0, TWO APPLICATIONS)

  Evaluate lim_{x→0} (eˣ − 1 − x)/x².

  Substitution: 0/0. ✓
  First L'Hôpital: (eˣ − 1)/(2x). Still 0/0. ✗
  Second L'Hôpital: eˣ/2 → 1/2.
  Answer: 1/2. ✓

EXAMPLE 19.5 (0/0, THREE APPLICATIONS)

  Evaluate lim_{x→0} (x − sin x)/x³.

  Substitution: 0/0. ✓
  First: (1 − cos x)/(3x²). 0/0. ✗
  Second: sin x / (6x). 0/0. ✗
  Third: cos x / 6 → 1/6.
  Answer: 1/6. ✓

EXAMPLE 19.6 (0/0, WITH TRIG IDENTITY)

  Evaluate lim_{x→0} (tan x − x)/x³.

  Substitution: 0/0. ✓
  L'Hôpital: (sec²x − 1)/(3x²) = tan²x/(3x²) = (1/3)(tan x/x)² → 1/3.
  Answer: 1/3. ✓

EXAMPLE 19.7 (∞/∞, TWO APPLICATIONS)

  Evaluate lim_{x→∞} x²/eˣ.

  Substitution: ∞/∞. ✓
  First L'Hôpital: 2x/eˣ. ∞/∞. ✗
  Second L'Hôpital: 2/eˣ → 0.
  Answer: 0. ✓

EXAMPLE 19.8 (∞/∞, ONE APPLICATION)

  Evaluate lim_{x→∞} (ln x)/x.

  Substitution: ∞/∞. ✓
  L'Hôpital: (1/x)/1 = 1/x → 0.
  Answer: 0. ✓

EXAMPLE 19.9 (0·∞)

  Evaluate lim_{x→0⁺} x ln x.

  Form: 0 · (−∞). ✓
  Rewrite: ln x / (1/x). Form: −∞/∞. ✓
  L'Hôpital: (1/x)/(−1/x²) = −x → 0.
  Answer: 0. ✓

EXAMPLE 19.10 (∞−∞)

  Evaluate lim_{x→∞} (√(x² + 1) − x).

  Form: ∞ − ∞. ✓
  Rationalize: 1/(√(x² + 1) + x) → 0.
  Answer: 0. ✓

EXAMPLE 19.11 (1^∞)

  Evaluate lim_{x→∞} (1 + 1/x)ˣ.

  Form: 1^∞. ✓
  Let y = (1 + 1/x)ˣ; ln y = x ln(1 + 1/x) = ln(1 + 1/x)/(1/x).
  Form: 0/0. ✓
  L'Hôpital: [−1/(x²(1 + 1/x))]/(−1/x²) = 1/(1 + 1/x) → 1.
  So ln y → 1, y → e.
  Answer: e. ✓

EXAMPLE 19.12 (0⁰)

  Evaluate lim_{x→0⁺} xˣ.

  Form: 0⁰. ✓
  Let y = xˣ; ln y = x ln x = ln x/(1/x).
  Form: −∞/∞. ✓
  L'Hôpital: (1/x)/(−1/x²) = −x → 0.
  So ln y → 0, y → e⁰ = 1.
  Answer: 1. ✓

EXAMPLE 19.13 (∞⁰)

  Evaluate lim_{x→∞} x^(1/x).

  Form: ∞⁰. ✓
  Let y = x^(1/x); ln y = (ln x)/x.
  Form: ∞/∞. ✓
  L'Hôpital: (1/x)/1 = 1/x → 0.
  So ln y → 0, y → 1.
  Answer: 1. ✓

EXAMPLE 19.14 (L'HÔPITAL FAILS SQUEEZE THEOREM NEEDED)

  Evaluate lim_{x→∞} (x + sin x)/x.

  Form: ∞/∞. ✓
  L'Hôpital: (1 + cos x)/1 oscillates, no limit. L'Hôpital FAILS (hypothesis 4
  unmet).

  But directly: (x + sin x)/x = 1 + sin x / x → 1 + 0 = 1.
  Answer: 1. ✓

EXAMPLE 19.15 (L'HÔPITAL LOOPS SIMPLIFY DIRECTLY)

  Evaluate lim_{x→∞} eˣ/eˣ.

  Form: ∞/∞. ✓
  L'Hôpital: eˣ/eˣ (same expression loops).
  But eˣ/eˣ = 1 identically, so the limit is 1.
  Answer: 1. ✓

EXAMPLE 19.16 (L'HÔPITAL LOOPS DIVIDE BY x)

  Evaluate lim_{x→∞} √(x² + 1)/x.

  Form: ∞/∞. ✓
  L'Hôpital: [x/√(x² + 1)]/1 = x/√(x² + 1), the reciprocal of the original.
  Applying again returns the original loops.

  Direct: divide numerator and denominator by x: √(1 + 1/x²)/1 → 1.
  Answer: 1. ✓

EXAMPLE 19.17 (COMMON DENOMINATOR FOR ∞−∞)

  Evaluate lim_{x→0⁺} (1/x − 1/sin x).

  Form: ∞ − ∞. ✓
  Combine: (sin x − x)/(x sin x). Form: 0/0. ✓
  L'Hôpital: (cos x − 1)/(sin x + x cos x). 0/0. ✗
  L'Hôpital again: (−sin x)/(2 cos x − x sin x) → 0/2 = 0.
  Answer: 0. ✓

EXAMPLE 19.18 (LOGARITHM + L'HÔPITAL)

  Evaluate lim_{x→0} (1 + 2x)^(3/x).

  Form: 1^∞. ✓
  ln y = 3 ln(1 + 2x)/x. Form: 0/0. ✓
  L'Hôpital: 3 · 2/(1 + 2x) → 6.
  So ln y → 6, y → e⁶.
  Answer: e⁶. ✓

EXAMPLE 19.19 (RATIO OF POLYNOMIALS)

  Evaluate lim_{x→∞} (2x³ + 5x)/(3x³ + x²).

  Form: ∞/∞. ✓
  L'Hôpital once: (6x² + 5)/(9x² + 2x). ∞/∞. ✗
  L'Hôpital twice: (12x)/(18x + 2). ∞/∞. ✗
  L'Hôpital thrice: 12/18 = 2/3.
  Answer: 2/3. ✓
  (Faster: ratio of leading coefficients = 2/3.)

EXAMPLE 19.20 (MIXED FUNCTION)

  Evaluate lim_{x→0} (1 − cos x)/(x sin x).

  Substitution: 0/0. ✓
  L'Hôpital: sin x/(sin x + x cos x). 0/0. ✗
  L'Hôpital again: cos x/(2 cos x − x sin x) → 1/2.
  Answer: 1/2. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. COMPARISON TABLE OF COMMON LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  LIMIT                                  FORM      VALUE        NOTES
  ─────────────────────────────────────  ────────  ───────────  ──────────────
  lim_{x→0} sin x / x                    0/0       1            fundamental
  lim_{x→0} tan x / x                    0/0       1            trig
  lim_{x→0} (eˣ − 1)/x                   0/0       1            exp
  lim_{x→0} (aˣ − 1)/x                   0/0       ln a         exp (a > 0)
  lim_{x→0} ln(1 + x)/x                  0/0       1            log
  lim_{x→0} (1 − cos x)/x²               0/0       1/2          trig
  lim_{x→0} (1 − cos x)/x                0/0       0            trig
  lim_{x→0} (eˣ − 1 − x)/x²              0/0       1/2          2× L'Hôpital
  lim_{x→0} (x − sin x)/x³               0/0       1/6          3× L'Hôpital
  lim_{x→0} (tan x − x)/x³               0/0       1/3          identity + limit
  lim_{x→0} (sin x − x)/x³               0/0       −1/6         3× L'Hôpital
  lim_{x→1} ln x / (x − 1)               0/0       1            log
  lim_{x→0} (√(1 + x) − 1)/x             0/0       1/2          rationalize
  lim_{x→∞} x²/eˣ                        ∞/∞       0            2× L'Hôpital
  lim_{x→∞} x³/eˣ                        ∞/∞       0            3× L'Hôpital
  lim_{x→∞} xⁿ/eˣ  (n > 0)               ∞/∞       0            n× L'Hôpital
  lim_{x→∞} (ln x)/x                     ∞/∞       0            1× L'Hôpital
  lim_{x→∞} (ln x)ⁿ/x  (n > 0)           ∞/∞       0            substitution
  lim_{x→∞} (2x³ + 5x)/(3x³ + x²)        ∞/∞       2/3          leading coeff
  lim_{x→0⁺} x ln x                      0·∞       0            transform
  lim_{x→0⁺} x² ln x                     0·∞       0            transform
  lim_{x→∞} x e^(−x)                     ∞·0       0            rewrite
  lim_{x→∞} (√(x² + 1) − x)              ∞−∞       0            rationalize
  lim_{x→∞} (√(x² + x) − x)              ∞−∞       1/2          rationalize
  lim_{x→0⁺} (1/x − 1/sin x)             ∞−∞       0            common denom
  lim_{x→∞} (1 + 1/x)ˣ                   1^∞       e            log + L'Hôpital
  lim_{x→0} (1 + x)^(1/x)                1^∞       e            log + L'Hôpital
  lim_{x→∞} (1 + a/x)^(bx)               1^∞       e^(ab)       log + L'Hôpital
  lim_{x→0⁺} xˣ                          0⁰        1            log + L'Hôpital
  lim_{x→0⁺} x^(1/ln x)                  0⁰        e            log = 1
  lim_{x→∞} x^(1/x)                      ∞⁰        1            log + L'Hôpital
  lim_{x→∞} (ln x)^(1/x)                 ∞⁰        1            log + L'Hôpital
  lim_{x→∞} (x + sin x)/x                ∞/∞       1            L'Hôpital fails;
                                                                  split directly
  lim_{x→∞} eˣ/eˣ                        ∞/∞       1            L'Hôpital loops;
                                                                  simplify directly
  lim_{x→∞} √(x² + 1)/x                  ∞/∞       1            L'Hôpital loops;
                                                                  divide by x

THE PATTERN

  Every convergent value comes from one of:
    (i)  a finite derivative ratio at a (for 0/0),
    (ii) a dominant term comparison (for ∞/∞),
    (iii) exponentiation of a finite log-limit (for powers).

  Every divergent case comes from:
    (i)  a derivative ratio that is ±∞,
    (ii) a dominant-term ratio that is ∞/0 or 0/∞,
    (iii) a log-limit that is ±∞.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CALCULUS AND ANALYSIS

  - Defining the number e through lim_{x→∞} (1 + 1/x)ˣ and
    lim_{x→0} (1 + x)^(1/x).
  - Establishing the derivative formulas for sin x, eˣ, and ln x from their
    limit definitions (each definition is a 0/0 limit).
  - Proving growth-rate hierarchies: exponential dominates polynomial
    dominates logarithm.
  - Determining the convergence of series via the ratio test (which uses
    limits of ratios of consecutive terms as n → ∞).
  - Asymptotic analysis: comparing functions as x → ∞ (Big-O, Little-o,
    asymptotic equivalence).

PHYSICS AND ENGINEERING

  - Relativistic corrections: quantities like v/c as v → c (a 0/0 or ∞/∞
    computation in the relativistic limit).
  - Escape velocity and gravitational binding: evaluating limits of energy
    expressions as r → ∞.
  - Damped oscillations: limits of e^(−at) cos(ωt) as t → ∞ (exponential
    decay beats oscillation).
  - Small-angle approximations: sin θ ≈ θ as θ → 0, derived from the
    fundamental limit.

PROBABILITY AND STATISTICS

  - Asymptotic normality: limits of density ratios as sample size → ∞.
  - Tail behavior of distributions: comparing exponential and polynomial
    tails.
  - Maximum likelihood: limits of log-likelihood ratios (often 0/0 or ∞/∞).

COMPUTER SCIENCE

  - Algorithm complexity: comparing growth rates of running times (n log n vs
    n² vs 2ⁿ) via L'Hôpital-type limits.
  - Asymptotic notation: proving that log n = o(n) and n = o(2ⁿ) uses the same
    growth hierarchy.
  - Numerical analysis: convergence rates of iterative methods, expressed as
    ratios of successive errors.

EVERYDAY ANALOGIES

  - Two runners whose positions both go to infinity: the ratio of their
    distances is governed by the ratio of their speeds (the derivatives).
  - Two quantities both vanishing: their ratio is governed by the ratio of
    their rates of vanishing.
  - A shrinking object and a growing one (0 · ∞): the outcome depends on which
    effect wins, which is exactly what the transformed quotient measures.

THE UNIFYING IDEA

  L'Hôpital's Rule is the calculus of competitions: when numerator and
  denominator both vanish or both blow up, the ratio is decided by the ratio of
  their rates of change. That single principle resolves every indeterminate
  quotient and, through transformations, every indeterminate form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. APPLYING L'HÔPITAL TO A DETERMINATE FORM.
     For lim_{x→2} (x² + 3), direct substitution gives 7; there is no
     indeterminate form. Differentiating numerator and denominator gives 2x/0
     nonsense. Always check the form first.

  2. APPLYING L'HÔPITAL TO 0·∞, ∞−∞, 0⁰, 1^∞, OR ∞⁰ WITHOUT TRANSFORMING.
     These forms are not quotients; L'Hôpital applies only to 0/0 and ∞/∞.
     Transform first (log for powers, reciprocal for products, common
     denominator or rationalization for differences).

  3. USING THE QUOTIENT RULE INSTEAD OF SEPARATE DIFFERENTIATION.
     L'Hôpital says f/g → f'/g', NOT (f'g − fg')/g². Differentiate numerator
     and denominator separately.

  4. DIFFERENTIATING ONLY ONE PART.
     Both numerator and denominator must be differentiated. Differentiating
     only the numerator (or only the denominator) produces a wrong quotient.

  5. FORGETTING THE CHAIN RULE.
     d/dx sin(3x) = 3 cos(3x), not cos(3x). d/dx e^(2x) = 2e^(2x), not e^(2x).
     Missing the chain rule factor is the most frequent differentiation
     error.

  6. STOPPING TOO EARLY.
     If the new quotient is still 0/0 or ∞/∞, apply L'Hôpital again. Do not
     assume the first derivative ratio is the answer.

  7. CONTINUING PAST A DETERMINATE FORM.
     If the new quotient is NOT 0/0 or ∞/∞, STOP. Differentiating a
     determinate quotient is an error (it differentiates something that was
     not indeterminate).

  8. FORGETTING TO EXPONENTIATE AFTER THE LOG TRANSFORMATION.
     For 0⁰, 1^∞, ∞⁰: the L'Hôpital computation gives L = lim ln y, not
     lim y. The original limit is e^L. Forgetting the final exponentiation
     gives L instead of e^L.

  9. TAKING THE LOGARITHM OF A NEGATIVE QUANTITY.
     ln y requires y > 0. For forms like 0⁰ or 1^∞, the base is positive near
     the point, so this is fine. But for expressions that change sign, take
     absolute values or handle the sign separately.

  10. IGNORING THE HYPOTHESIS THAT THE DERIVATIVE RATIO HAS A LIMIT.
      If lim f'/g' does not exist (oscillates), L'Hôpital gives no conclusion.
      The original limit may still exist (e.g., (x + sin x)/x → 1). Try
      algebraic simplification or the Squeeze Theorem instead.

  11. ASSUMING THE ORIGINAL LIMIT DOES NOT EXIST WHEN L'HÔPITAL FAILS.
      Failure of L'Hôpital means the rule is inapplicable, not that the limit
      is nonexistent. Check other methods before concluding DNE.

  12. NOT SIMPLIFYING AFTER DIFFERENTIATING.
      After L'Hôpital, the derivative ratio is often a complicated fraction
      that simplifies dramatically. Simplify before evaluating.

  13. MISIDENTIFYING THE FORM AT INFINITY.
      At x → ∞, both numerator and denominator must go to ±∞ for ∞/∞. If one
      is bounded (like sin x), the form is not ∞/∞. For (x + sin x)/x, the
      numerator is not → ∞ cleanly (it oscillates), so the form is actually
      not a clean ∞/∞; direct division is the right approach.

  14. FORGETTING THE ONE-SIDED LIMIT IN x ln x.
      For lim_{x→0⁺} x ln x, the domain restricts x > 0 (since ln x is
      undefined for x ≤ 0). The limit is one-sided. The form is 0 · (−∞),
      not a two-sided limit.

  15. CHOOSING THE WRONG REWRITE FOR 0·∞.
      For x ln x as x → 0⁺, writing x ln x = x/(1/ln x) gives 0/0, but the
      denominator 1/ln x has a nasty derivative. Writing ln x/(1/x) gives
      −∞/∞ with clean derivatives. Choose the rewrite that simplifies.

  16. FORGETTING THAT e^(ln y) = y.
      After finding ln y → L, the answer is e^L. Do not leave the answer as L.

  17. MISCOMPUTING LIMITS OF THE FORM (1 + a/x)^(bx).
      The answer is e^(ab). It is NOT e, NOT e^a, NOT e^b. For example,
      (1 + 3/x)^(2x) → e⁶, not e³ or e².

  18. MIS-USING THE FUNDAMENTAL TRIG LIMIT.
      lim_{x→0} sin(3x)/x = 3, not 1. The argument must match the denominator:
      sin(3x)/(3x) → 1, so sin(3x)/x = 3 · sin(3x)/(3x) → 3.

  19. FORGETTING THE CONSTANT MULTIPLIER IN L'HÔPITAL.
      For lim_{x→0} (e^(2x) − 1)/x: numerator' = 2e^(2x), denominator' = 1,
      ratio = 2e^(2x) → 2. Do not drop the factor 2 from the chain rule.

  20. APPLYING L'HÔPITAL TO NON-QUOTIENT LIMITS.
      lim_{x→0} x sin(1/x) is a 0 · bounded product, which is immediately 0
      by the Squeeze Theorem. There is no quotient; L'Hôpital does not apply.

  21. FAILING TO CHECK BOTH SIDES FOR ONE-SIDED FORMS.
      For lim_{x→0⁺} x ln x, the right-sided limit is 0. The left-sided limit
      does not exist (ln x is undefined for x < 0). The two-sided limit does
      not exist over the reals.

  22. CONFUSING THE DERIVATIVE OF A QUOTIENT WITH THE RATIO OF DERIVATIVES.
      (sin x / x)' = (x cos x − sin x)/x², NOT cos x / 1. The first is the
      derivative; the second is what L'Hôpital uses. They are different
      objects.

  23. ASSUMING L'HÔPITAL IS ALWAYS FASTER THAN ALGEBRA.
      For (x² − 4)/(x − 2) at x = 2, factoring gives 4 in one line; L'Hôpital
      gives 2x/1 = 4 in two lines. Factoring is usually simpler when it
      applies.

  24. FORGETTING THE DOMAIN OF THE FUNCTIONS.
      ln x requires x > 0; arcsin x requires |x| ≤ 1; √x requires x ≥ 0.
      Limits approaching the boundary must respect the domain (one-sided).

  25. NOT RECHECKING THE FORM AFTER TRANSFORMATION.
      After rewriting 0·∞ as a quotient, recheck which form (0/0 or ∞/∞) you
      now have. The sign of the infinity matters: −∞/∞ is still valid for
      L'Hôpital.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. lim_{x→0} sin x / x.
     Solution: 0/0. L'Hôpital: cos x/1 → 1. ✓

  2. lim_{x→0} tan x / x.
     Solution: 0/0. L'Hôpital: sec²x/1 → 1. ✓

  3. lim_{x→0} (eˣ − 1)/x.
     Solution: 0/0. L'Hôpital: eˣ/1 → 1. ✓

  4. lim_{x→0} (e^(3x) − 1)/x.
     Solution: 0/0. L'Hôpital: 3e^(3x)/1 → 3. ✓

  5. lim_{x→0} ln(1 + x)/x.
     Solution: 0/0. L'Hôpital: [1/(1 + x)]/1 → 1. ✓

  6. lim_{x→0} ln(1 + 5x)/x.
     Solution: 0/0. L'Hôpital: [5/(1 + 5x)]/1 → 5. ✓

  7. lim_{x→1} ln x / (x − 1).
     Solution: 0/0. L'Hôpital: (1/x)/1 → 1. ✓

  8. lim_{x→2} (x² − 4)/(x − 2).
     Solution: 0/0. L'Hôpital: 2x/1 → 4. (Or factor: x + 2 → 4.) ✓

  9. lim_{x→3} (x³ − 27)/(x − 3).
     Solution: 0/0. L'Hôpital: 3x²/1 → 27. ✓

  10. lim_{x→0} (1 − cos x)/x².
      Solution: 0/0. L'Hôpital: sin x/(2x). Still 0/0. Again: cos x/2 → 1/2. ✓

  11. lim_{x→0} (1 − cos x)/x.
      Solution: 0/0. L'Hôpital: sin x/1 → 0. ✓

  12. lim_{x→0} (sin x − x)/x³.
      Solution: 0/0. L'Hôpital 3 times: (cos x − 1)/(3x²) → (−sin x)/(6x) →
      (−cos x)/6 → −1/6. ✓

  13. lim_{x→0} (x − sin x)/x³.
      Solution: 0/0. L'Hôpital 3 times: (1 − cos x)/(3x²) → sin x/(6x) →
      cos x/6 → 1/6. ✓

  14. lim_{x→0} (eˣ − 1 − x)/x².
      Solution: 0/0. L'Hôpital twice: (eˣ − 1)/(2x) → eˣ/2 → 1/2. ✓

  15. lim_{x→0} (eˣ − 1 − x − x²/2)/x³.
      Solution: 0/0. L'Hôpital three times: (eˣ − 1 − x)/(3x²) →
      (eˣ − 1)/(6x) → eˣ/6 → 1/6. ✓

  16. lim_{x→0} (sin x − x + x³/6)/x⁵.
      Solution: 0/0. Series: sin x = x − x³/6 + x⁵/120 − …, so numerator
      = x⁵/120 − …, divide by x⁵ → 1/120. ✓

  17. lim_{x→0} (tan x − x)/x³.
      Solution: 0/0. L'Hôpital: (sec²x − 1)/(3x²) = tan²x/(3x²) =
      (1/3)(tan x/x)² → 1/3. ✓

  18. lim_{x→0} (sin(3x))/(sin(2x)).
      Solution: 0/0. L'Hôpital: (3 cos(3x))/(2 cos(2x)) → 3/2. ✓

  19. lim_{x→0} sin(5x)/x.
      Solution: 0/0. L'Hôpital: 5 cos(5x)/1 → 5. ✓

  20. lim_{x→0} (√(1 + x) − 1)/x.
      Solution: 0/0. L'Hôpital: [1/(2√(1 + x))]/1 → 1/2. ✓
      (Or rationalize; both give 1/2.)

  21. lim_{x→4} (√x − 2)/(x − 4).
      Solution: 0/0. L'Hôpital: [1/(2√x)]/1 → 1/4. ✓

  22. lim_{x→∞} x²/eˣ.
      Solution: ∞/∞. L'Hôpital twice: 2x/eˣ → 2/eˣ → 0. ✓

  23. lim_{x→∞} x³/eˣ.
      Solution: ∞/∞. L'Hôpital 3 times: 3x²/eˣ → 6x/eˣ → 6/eˣ → 0. ✓

  24. lim_{x→∞} x/eˣ.
      Solution: ∞/∞. L'Hôpital: 1/eˣ → 0. ✓

  25. lim_{x→∞} (ln x)/x.
      Solution: ∞/∞. L'Hôpital: (1/x)/1 → 0. ✓

  26. lim_{x→∞} (ln x)²/x.
      Solution: ∞/∞. L'Hôpital: [2 ln x · (1/x)]/1 = 2 ln x/x. Still ∞/∞.
      L'Hôpital again: 2 · (1/x)/1 = 2/x → 0. ✓

  27. lim_{x→∞} (ln x)/√x.
      Solution: ∞/∞. L'Hôpital: (1/x)/[1/(2√x)] = 2√x/x = 2/√x → 0. ✓

  28. lim_{x→∞} (2x³ + 5x)/(3x³ + x²).
      Solution: ∞/∞. Ratio of leading coefficients: 2/3. (Or L'Hôpital 3
      times.) ✓

  29. lim_{x→∞} (x² + 1)/(x + 1).
      Solution: ∞/∞. L'Hôpital: 2x/1 → ∞. So the limit is +∞. ✓

  30. lim_{x→∞} x · e^(−x).
      Solution: ∞ · 0. Rewrite: x/eˣ. ∞/∞. L'Hôpital: 1/eˣ → 0. ✓

  31. lim_{x→0⁺} x ln x.
      Solution: 0 · (−∞). Rewrite: ln x/(1/x). −∞/∞. L'Hôpital:
      (1/x)/(−1/x²) = −x → 0. ✓

  32. lim_{x→0⁺} x² ln x.
      Solution: 0 · (−∞). Rewrite: ln x/(1/x²). −∞/∞. L'Hôpital:
      (1/x)/(−2/x³) = −x²/2 → 0. ✓

  33. lim_{x→0⁺} √x · ln x.
      Solution: 0 · (−∞). Rewrite: ln x/(1/√x) = ln x/x^(−1/2). −∞/∞.
      L'Hôpital: (1/x)/[(−1/2)x^(−3/2)] = −2√x → 0. ✓

  34. lim_{x→∞} (√(x² + 1) − x).
      Solution: ∞ − ∞. Rationalize: 1/(√(x² + 1) + x) → 0. ✓

  35. lim_{x→∞} (√(x² + x) − x).
      Solution: ∞ − ∞. Rationalize: x/(√(x² + x) + x) = 1/(√(1 + 1/x) + 1)
      → 1/2. ✓

  36. lim_{x→∞} (√(x² + 3x) − x).
      Solution: ∞ − ∞. Rationalize: 3x/(√(x² + 3x) + x) = 3/(√(1 + 3/x) + 1)
      → 3/2. ✓

  37. lim_{x→0⁺} (1/x − 1/sin x).
      Solution: ∞ − ∞. Combine: (sin x − x)/(x sin x). 0/0. L'Hôpital twice:
      (cos x − 1)/(sin x + x cos x) → (−sin x)/(2 cos x − x sin x) → 0/2 = 0. ✓

  38. lim_{x→∞} (1 + 1/x)ˣ.
      Solution: 1^∞. Let y = ..., ln y = x ln(1 + 1/x) = ln(1 + 1/x)/(1/x).
      0/0. L'Hôpital: [−1/(x²(1 + 1/x))]/(−1/x²) = 1/(1 + 1/x) → 1.
      So y → e. ✓

  39. lim_{x→0} (1 + x)^(1/x).
      Solution: 1^∞. ln y = ln(1 + x)/x → 1 (by L'Hôpital). So y → e. ✓

  40. lim_{x→∞} (1 + 2/x)ˣ.
      Solution: 1^∞. ln y = x ln(1 + 2/x) = ln(1 + 2/x)/(1/x). 0/0.
      L'Hôpital: [−2/(x²(1 + 2/x))]/(−1/x²) = 2/(1 + 2/x) → 2. So y → e². ✓

  41. lim_{x→0} (1 + 3x)^(1/x).
      Solution: 1^∞. ln y = ln(1 + 3x)/x. 0/0. L'Hôpital: 3/(1 + 3x) → 3.
      So y → e³. ✓

  42. lim_{x→0⁺} xˣ.
      Solution: 0⁰. ln y = x ln x → 0 (as in #31). So y → e⁰ = 1. ✓

  43. lim_{x→0⁺} (tan x)ˣ.
      Solution: 0⁰. ln y = x ln(tan x). As x → 0⁺: x → 0, ln(tan x) → −∞.
      Rewrite: ln(tan x)/(1/x). −∞/∞. L'Hôpital: [sec²x/tan x]/(−1/x²) =
      −x² sec²x/tan x = −x²/(sin x cos x) = −x · x/(sin x cos x) → −0 ·
      1 · 1 = 0. So y → 1. ✓

  44. lim_{x→∞} x^(1/x).
      Solution: ∞⁰. ln y = ln x/x → 0 (as in #25). So y → 1. ✓

  45. lim_{x→∞} (2x)^(1/x).
      Solution: ∞⁰. ln y = ln(2x)/x = (ln 2 + ln x)/x → 0. So y → 1. ✓

  46. lim_{x→∞} (ln x)^(1/x).
      Solution: ∞⁰. ln y = ln(ln x)/x → 0 (ln grows slower than x). So y → 1. ✓

  47. lim_{x→0} (1 + sin x)^(1/x).
      Solution: 1^∞. ln y = ln(1 + sin x)/x. 0/0. L'Hôpital: [cos x/(1 +
      sin x)]/1 → 1. So y → e. ✓

  48. lim_{x→∞} (x + sin x)/x.
      Solution: ∞/∞ nominally, but L'Hôpital gives (1 + cos x)/1, which
      oscillates. Direct: 1 + sin x/x → 1 + 0 = 1. ✓

  49. lim_{x→∞} eˣ/eˣ.
      Solution: ∞/∞. L'Hôpital loops (gives eˣ/eˣ). Direct: 1. ✓

  50. lim_{x→∞} √(x² + 1)/x.
      Solution: ∞/∞. L'Hôpital loops. Direct: divide by x: √(1 + 1/x²) → 1. ✓

  51. lim_{x→0} (e^(2x) − 1)/(e^x − 1).
      Solution: 0/0. L'Hôpital: 2e^(2x)/eˣ = 2eˣ → 2. ✓

  52. lim_{x→0} (sin x)/(eˣ − 1).
      Solution: 0/0. L'Hôpital: cos x / eˣ → 1. ✓

  53. lim_{x→0} (eˣ − cos x)/x.
      Solution: 0/0. L'Hôpital: (eˣ + sin x)/1 → 1. ✓

  54. lim_{x→0} (x + sin 3x)/(x − sin 2x).
      Solution: 0/0. L'Hôpital: (1 + 3 cos 3x)/(1 − 2 cos 2x) → (1 + 3)/(1 −
      2) = 4/(−1) = −4. ✓

  55. lim_{x→0} (eˣ − 1)/(sin x).
      Solution: 0/0. L'Hôpital: eˣ/cos x → 1/1 = 1. ✓

  56. lim_{x→∞} (2ˣ)/(3ˣ).
      Solution: ∞/∞. L'Hôpital: (2ˣ ln 2)/(3ˣ ln 3) = (2/3)ˣ (ln 2/ln 3) → 0.
      ✓ (Also directly: (2/3)ˣ → 0.)

  57. lim_{x→0} (aˣ − bˣ)/x for a, b > 0.
      Solution: 0/0. L'Hôpital: (aˣ ln a − bˣ ln b)/1 → ln a − ln b = ln(a/b). ✓

  58. lim_{x→0} ((1 + x)^(1/2) − (1 − x)^(1/2))/x.
      Solution: 0/0. L'Hôpital: [(1/2)(1 + x)^(−1/2) + (1/2)(1 − x)^(−1/2)]/1
      → 1/2 + 1/2 = 1. ✓

  59. lim_{x→0} (sin(ax))/(sin(bx)) for a, b ≠ 0.
      Solution: 0/0. L'Hôpital: (a cos(ax))/(b cos(bx)) → a/b. ✓

  60. lim_{x→∞} (xⁿ)/(aˣ) for n > 0 and a > 1.
      Solution: ∞/∞. L'Hôpital n times: n!/(aˣ (ln a)ⁿ) → 0. ✓

  61. lim_{x→0} (1/(1 − cos x) − 2/x²).
      Solution: ∞ − ∞. Combine: (x² − 2(1 − cos x))/(x²(1 − cos x)).
      0/0. Series: 1 − cos x ≈ x²/2 − x⁴/24, so 2(1 − cos x) ≈ x² − x⁴/12,
      numerator ≈ x⁴/12, denominator ≈ x² · x²/2 = x⁴/2. Ratio → (1/12)/(1/2)
      = 1/6. ✓

  62. lim_{x→0} (1/x − 1/(eˣ − 1)).
      Solution: ∞ − ∞. Combine: (eˣ − 1 − x)/(x(eˣ − 1)). 0/0. L'Hôpital
      twice: (eˣ − 1)/(eˣ − 1 + x eˣ) → eˣ/(2eˣ + x eˣ) → 1/2. ✓

  63. lim_{x→0} (eˣ − e^(−x))/(sin x).
      Solution: 0/0. L'Hôpital: (eˣ + e^(−x))/cos x → 2/1 = 2. ✓

  64. lim_{x→π/2} (sec x − tan x).
      Solution: ∞ − ∞. Rewrite: (1 − sin x)/cos x. 0/0. L'Hôpital:
      (−cos x)/(−sin x) = cos x/sin x → 0/1 = 0. ✓

  65. lim_{x→0} (x + x²)/(sin x).
      Solution: 0/0. L'Hôpital: (1 + 2x)/cos x → 1/1 = 1. ✓

  66. lim_{x→∞} (ln(ln x))/(ln x).
      Solution: ∞/∞. L'Hôpital: [1/(x ln x)]/(1/x) = 1/ln x → 0. ✓

  67. lim_{x→0} (2^x − 1)/x.
      Solution: 0/0. L'Hôpital: 2^x ln 2 / 1 → ln 2. ✓

  68. lim_{x→0} (arctan x)/x.
      Solution: 0/0. L'Hôpital: [1/(1 + x²)]/1 → 1. ✓

  69. lim_{x→∞} (arctan x)/(1/x).
      Solution: ∞/∞. L'Hôpital: [1/(1 + x²)]/(−1/x²) = −x²/(1 + x²) → −1. ✓
      (Check: arctan x → π/2, 1/x → 0⁺, ratio → +∞, NOT −1. Wait: 1/x → 0
      from positive side, arctan x → π/2, so π/2 / 0⁺ = +∞. Let me recheck.)

      ACTUALLY: lim_{x→∞} arctan x/(1/x). Numerator → π/2, denominator → 0⁺.
      Form is π/2 / 0⁺ = +∞, not ∞/∞. L'Hôpital does NOT apply (numerator is
      not ∞). The correct answer is +∞.

      CORRECTED SOLUTION: The form is finite/0⁺ = +∞. No L'Hôpital needed. ✓

  70. lim_{x→0} (sin x − x cos x)/x³.
      Solution: 0/0. L'Hôpital: (cos x − cos x + x sin x)/(3x²) = x sin x/(3x²)
      = sin x/(3x) → 1/3. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE RULE

    If lim f = lim g = 0 (or both ±∞), and hypotheses hold:
      lim_{x→a} f(x)/g(x) = lim_{x→a} f'(x)/g'(x).

    Differentiate numerator and denominator SEPARATELY. Never use the quotient
    rule.

  THE TWO DIRECT FORMS

    0/0 and ∞/∞.

  THE FIVE INDIRECT FORMS AND THEIR TRANSFORMATIONS

    0·∞:    rewrite as f/(1/g) or g/(1/f) → 0/0 or ∞/∞.
    ∞−∞:    common denominator or rationalize → 0/0 or ∞/∞.
    0⁰:     y = f^g, ln y = g ln f; rewrite g ln f as a quotient → 0/0 or
            ∞/∞; result = e^L.
    1^∞:    same as 0⁰.
    ∞⁰:     same as 0⁰.

  THE LOGARITHMIC TRICK

    For f^g with indeterminate power:
      L = lim g · ln f,     answer = e^L.

  FUNDAMENTAL LIMITS (DERIVED BY L'HÔPITAL)

    lim_{x→0} sin x / x = 1,
    lim_{x→0} (eˣ − 1)/x = 1,
    lim_{x→0} ln(1 + x)/x = 1,
    lim_{x→1} ln x / (x − 1) = 1,
    lim_{x→0} (aˣ − 1)/x = ln a,
    lim_{x→0} (1 + x)^(1/x) = e,
    lim_{x→∞} (1 + 1/x)ˣ = e,
    lim_{x→∞} (1 + a/x)^(bx) = e^(ab).

  GROWTH-RATE HIERARCHY (AS x → ∞)

    ln x  ≪  x^ε  ≪  x  ≪  x²  ≪  eˣ  ≪  x!

    lim_{x→∞} xⁿ/eˣ = 0   (n > 0),
    lim_{x→∞} (ln x)ⁿ/x = 0   (n > 0),
    lim_{x→∞} (ln x)/x^ε = 0   (ε > 0).

  REPEATED-APPLICATION LIMITS

    lim_{x→0} (eˣ − 1 − x)/x² = 1/2        (2× L'Hôpital),
    lim_{x→0} (x − sin x)/x³ = 1/6         (3× L'Hôpital),
    lim_{x→0} (sin x − x)/x³ = −1/6        (3× L'Hôpital),
    lim_{x→0} (tan x − x)/x³ = 1/3         (identity + limit).

  TRANSFORMED LIMITS

    lim_{x→0⁺} x ln x = 0,
    lim_{x→0⁺} x² ln x = 0,
    lim_{x→∞} x e^(−x) = 0,
    lim_{x→∞} (√(x² + 1) − x) = 0,
    lim_{x→∞} (√(x² + x) − x) = 1/2,
    lim_{x→0⁺} (1/x − 1/sin x) = 0,
    lim_{x→0⁺} xˣ = 1,
    lim_{x→∞} x^(1/x) = 1.

  THE HYPOTHESES (CHECKLIST)

    1. Form is 0/0 or ∞/∞.
    2. f, g differentiable near a.
    3. g'(x) ≠ 0 near a.
    4. lim f'/g' exists (finite or ±∞).

  WHEN L'HÔPITAL FAILS

    - Derivative ratio oscillates: use Squeeze Theorem or algebra.
    - Rule loops: simplify directly (e.g., divide by x).
    - Wrong form: do not apply; transform or evaluate directly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

L'Hôpital's Rule is a tool for comparing the rates at which the numerator and
denominator approach zero or infinity.

THE CORE IDEA

  Indeterminate quotient (0/0 or ∞/∞) → differentiate numerator and denominator
  separately → evaluate the new limit.

THE TWO DIRECT FORMS

  0/0 and ∞/∞.

THE FIVE INDIRECT FORMS

  0·∞, ∞−∞, 0⁰, 1^∞, ∞⁰ each must be transformed into 0/0 or ∞/∞ first.

THE TRANSFORMATIONS

  - 0·∞: rewrite as f/(1/g) or g/(1/f).
  - ∞−∞: combine over a common denominator, or rationalize.
  - 0⁰, 1^∞, ∞⁰: take ln, rewrite as a quotient, apply L'Hôpital, then
    exponentiate (answer = e^L).

THE BROADER STRATEGY

  Recognize the form → Transform if necessary → Check hypotheses → Differentiate
  separately → Evaluate → Repeat if still indeterminate → Exponentiate if a log
  was used.

THE CRITICAL CAUTIONS

  - Differentiate SEPARATELY, never use the quotient rule.
  - Only apply to 0/0 or ∞/∞.
  - Stop when the form is no longer indeterminate.
  - If the derivative ratio oscillates or loops, try algebra, series, or
    Squeeze Theorem instead.
  - Verify the form before every application.

EASY WAY TO REMEMBER

  If a limit gives 0/0 or ∞/∞, differentiate the top and bottom separately
  (NOT the quotient rule), then try the limit again. Repeat if needed. If the
  form is a power or a product, transform it first (logarithms for powers,
  reciprocals for products, common denominators for differences).

THE BIG IDEA

  L'Hôpital's Rule is the calculus of competitions. When numerator and
  denominator both vanish or both blow up, the ratio is decided by the ratio
  of their rates of change. The derivatives measure those rates, so the ratio
  of derivatives measures the limiting ratio. The rule is, at bottom, the
  derivative definition of the limit, generalized from (f(x) − f(a))/(x − a)
  to arbitrary quotients. Its hypotheses (form, differentiability, nonzero
  denominator derivative, existence of the derivative ratio) ensure that the
  rate comparison is meaningful. When the hypotheses hold, the rule turns a
  difficult limit into an easy one; when they fail, the rule is silent and
  other tools (algebra, series, Squeeze Theorem) take over.
`,
  examples: [
    "lim_{x→0} sin x / x = 1 (0/0, one application)",
    "lim_{x→0} (eˣ − 1)/x = 1 (0/0, one application)",
    "lim_{x→0} ln(1 + x)/x = 1 (0/0, one application)",
    "lim_{x→1} ln x / (x − 1) = 1 (0/0, one application)",
    "lim_{x→2} (x² − 4)/(x − 2) = 4 (0/0, or factor)",
    "lim_{x→0} (1 − cos x)/x² = 1/2 (0/0, two applications)",
    "lim_{x→0} (eˣ − 1 − x)/x² = 1/2 (0/0, two applications)",
    "lim_{x→0} (x − sin x)/x³ = 1/6 (0/0, three applications)",
    "lim_{x→0} (sin x − x)/x³ = −1/6 (0/0, three applications)",
    "lim_{x→0} (tan x − x)/x³ = 1/3 (identity + fundamental limit)",
    "lim_{x→∞} x²/eˣ = 0 (∞/∞, two applications)",
    "lim_{x→∞} x³/eˣ = 0 (∞/∞, three applications)",
    "lim_{x→∞} xⁿ/eˣ = 0 for any n > 0 (growth hierarchy)",
    "lim_{x→∞} (ln x)/x = 0 (∞/∞, one application)",
    "lim_{x→∞} (ln x)²/x = 0 (∞/∞, two applications)",
    "lim_{x→∞} (2x³ + 5x)/(3x³ + x²) = 2/3 (leading coefficients)",
    "lim_{x→0⁺} x ln x = 0 (0·∞ → quotient)",
    "lim_{x→0⁺} x² ln x = 0 (0·∞ → quotient)",
    "lim_{x→∞} x e^(−x) = 0 (∞·0 → quotient)",
    "lim_{x→∞} (√(x² + 1) − x) = 0 (∞−∞ → rationalize)",
    "lim_{x→∞} (√(x² + x) − x) = 1/2 (∞−∞ → rationalize)",
    "lim_{x→0⁺} (1/x − 1/sin x) = 0 (∞−∞ → common denominator)",
    "lim_{x→∞} (1 + 1/x)ˣ = e (1^∞ → log + L'Hôpital)",
    "lim_{x→0} (1 + x)^(1/x) = e (1^∞ → log + L'Hôpital)",
    "lim_{x→∞} (1 + a/x)^(bx) = e^(ab) (1^∞ → log + L'Hôpital)",
    "lim_{x→0} (1 + 2x)^(3/x) = e⁶ (1^∞ → log + L'Hôpital)",
    "lim_{x→0⁺} xˣ = 1 (0⁰ → log + L'Hôpital)",
    "lim_{x→0⁺} x^(1/ln x) = e (0⁰, log collapses to constant)",
    "lim_{x→∞} x^(1/x) = 1 (∞⁰ → log + L'Hôpital)",
    "lim_{x→∞} (ln x)^(1/x) = 1 (∞⁰ → log + L'Hôpital)",
    "lim_{x→∞} (x + sin x)/x = 1 (L'Hôpital fails; split directly)",
    "lim_{x→∞} eˣ/eˣ = 1 (L'Hôpital loops; simplify directly)",
    "lim_{x→∞} √(x² + 1)/x = 1 (L'Hôpital loops; divide by x)",
    "Differentiate separately: f/g → f'/g', NEVER (f'g − fg')/g²",
    "Hypotheses: 0/0 or ∞/∞, differentiability, g' ≠ 0, derivative ratio exists",
    "Growth hierarchy: ln x ≪ x^ε ≪ x ≪ x² ≪ eˣ ≪ x!",
    "lim_{x→0} (aˣ − 1)/x = ln a (derived by L'Hôpital)",
  ],
};

export default topic;