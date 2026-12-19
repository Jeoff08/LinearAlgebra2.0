// filename: OtherIndeterminateForms.ts

const topic = {
  id: "other-indeterminate-forms",
  title: "Other Indeterminate Forms",
  summary:
    "An expanded, self-contained guide to all seven indeterminate forms: 0/0, ∞/∞, 0·∞, ∞−∞, 0⁰, 1^∞, and ∞⁰. It develops what an indeterminate form is, why each of the seven is indeterminate, the transformation strategy for each, the logarithmic method for powers, the distinction between indeterminate and determinate forms, growth-rate comparisons, a step-by-step decision process, worked examples for every form, comparison tables, applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
In limits, the form 0/0 is only one of several indeterminate forms. Other forms
arise when direct substitution of the limiting value into an expression produces
a pattern that does not, by itself, determine the limit.

The seven classical indeterminate forms are:

  0/0,   ∞/∞,   0·∞,   ∞−∞,   0⁰,   1^∞,   ∞⁰.

They are called INDETERMINATE because the form alone does not tell us what the
limit will be. Different functions producing the same form can lead to
completely different limits a finite number, zero, infinity, or no limit at
all.

For example, expressions that produce 1^∞ can have limits equal to 1, e, 0,
∞, or other values, depending on the functions involved.

The central idea is this: an indeterminate form is NOT an answer. It is a
signal that direct substitution has failed and that a transformation algebraic
or logarithmic is required before the limit can be found.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of a limit and the idea of direct substitution;
  - the seven indeterminate forms listed above;
  - the distinction between an indeterminate form and a determinate expression;
  - factoring, rationalizing, and combining fractions;
  - the standard limits:
      lim_{x→0} sin x / x = 1,
      lim_{x→0} (eˣ − 1)/x = 1,
      lim_{x→0} ln(1 + x)/x = 1;
  - L'Hôpital's Rule for 0/0 and ∞/∞ quotients (differentiate numerator and
    denominator separately);
  - the natural logarithm and its properties:
      ln(ab) = ln a + ln b,  ln(aᵇ) = b ln a,  ln 1 = 0,  ln e = 1;
  - the exponential function and the identity e^(ln y) = y;
  - limits at infinity of the standard functions:
      lim_{x→∞} 1/x = 0,  lim_{x→∞} eˣ = ∞,  lim_{x→∞} ln x = ∞;
  - the growth hierarchy as x → ∞:
      ln x  ≪  x^ε  ≪  x  ≪  x²  ≪  eˣ  ≪  x!;
  - one-sided limits (needed for forms like x ln x as x → 0⁺);
  - the algebraic identities: a² − b² = (a − b)(a + b), and the conjugate trick.

The single most important prerequisite is fluency with DIRECT SUBSTITUTION
followed by CLASSIFICATION of the resulting form. Every problem in this topic
begins the same way: substitute, identify which of the seven forms (if any)
appeared, then choose the matching transformation.

The second most important prerequisite is fluency with the LOGARITHM METHOD for
powers. Three of the seven forms (0⁰, 1^∞, ∞⁰) are handled by taking a logarithm
and reducing to a product, which is then turned into a quotient. This single
technique resolves all three power forms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS AN INDETERMINATE FORM?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we have:

  lim_{x→a} f(x).

If direct substitution of x = a produces an ordinary finite number, the limit
is that number (provided f is continuous at a), and we are done.

If direct substitution produces a pattern whose value cannot immediately
determine the limit, we have an INDETERMINATE FORM.

For example:

  lim_{x→0} sin x / x

gives:

  sin 0 / 0 = 0/0.

We cannot simply say the answer is 0. We cannot simply say the answer is 1.
The form 0/0 gives no information by itself; the actual limit depends on how
sin x and x compare near 0. (In fact, sin x ~ x near 0, so the limit is 1.)

The same principle applies to the other indeterminate forms.

THE WORD "INDETERMINATE"

  "Indeterminate" means: the form alone does not determine the value of the
  limit. It tells us that the expression has reached a configuration where the
  competing tendencies (one factor wanting the result to be large, another
  wanting it small, or both wanting zero, etc.) must be resolved by further
  analysis.

THE TWO CATEGORIES OF INDETERMINATE FORM

  QUOTIENT FORMS (directly accessible to L'Hôpital's Rule):
    0/0,   ∞/∞.

  NON-QUOTIENT FORMS (must be transformed before L'Hôpital's Rule applies):
    0·∞,   ∞−∞,   0⁰,   1^∞,   ∞⁰.

  The first four of the seven are "algebraic" (involving sums, products, or
  ratios). The last three are "exponential" (involving a variable in an
  exponent). The algebraic forms are handled by rewriting; the exponential
  forms are handled by logarithms.

THE CONTRAST WITH DETERMINATE FORMS

  Some expressions involving 0 and ∞ ARE determinate: they always produce the
  same kind of answer.

    0/5   = 0              (zero numerator, nonzero denominator: zero)
    5/0   = undefined       (or ±∞ depending on side; never a finite number)
    0·5   = 0              (zero times finite: zero)
    5/∞   = 0              (finite over infinite: zero)
    ∞ + 5 = ∞              (infinite plus finite: infinite)
    ∞ · 5 = ∞              (infinite times positive finite: infinite)

  But the seven forms:

    0/0,  ∞/∞,  0·∞,  ∞ − ∞,  0⁰,  1^∞,  ∞⁰

  are indeterminate. Each one requires further analysis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE SEVEN COMMON INDETERMINATE FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The seven classical indeterminate forms and their standard approaches:

  INDETERMINATE FORM    TYPICAL APPROACH
  ────────────────────  ────────────────────────────────────────────────
  0/0                   Factor, simplify, rationalize, L'Hôpital
  ∞/∞                   Divide by dominant term, L'Hôpital
  0·∞                   Rewrite as a quotient (0/0 or ∞/∞)
  ∞−∞                   Combine fractions, rationalize, factor
  0⁰                    Take logarithms, rewrite as 0·∞, then quotient
  1^∞                   Take logarithms, rewrite as 0·∞, then quotient
  ∞⁰                    Take logarithms, rewrite as 0·∞, then quotient

THE ORGANIZING PRINCIPLE

  All seven forms are resolved by reducing them to 0/0 or ∞/∞ (the two forms
  L'Hôpital's Rule handles directly) or to a known standard limit.

  - 0/0 and ∞/∞: already in the target form; apply L'Hôpital or simplify.
  - 0·∞: rewrite as a quotient (f/(1/g) or g/(1/f)); now 0/0 or ∞/∞.
  - ∞−∞: combine over a common denominator or rationalize; now 0/0 or ∞/∞.
  - 0⁰, 1^∞, ∞⁰: take logarithms; now a product g·ln f, which is 0·∞; then
    rewrite as a quotient; now 0/0 or ∞/∞.

  So the seven forms collapse into two "base" forms plus four transformations.

THE IMPORTANT DISTINCTION

  Three of the seven forms are QUOTIENTS (0/0, ∞/∞) or can become quotients
  immediately (0·∞). One is a DIFFERENCE (∞−∞) that must be combined. Three
  are POWERS (0⁰, 1^∞, ∞⁰) that must be logged.

  Recognizing which category a problem belongs to determines the first move.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. INDETERMINATE FORM ∞/∞
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The form:

  ∞/∞

occurs when both the numerator and denominator become infinitely large.

This does NOT mean the answer is 1. The relative growth rates of the numerator
and denominator determine the actual limit.

WHY IT IS INDETERMINATE

  If the numerator grows faster, the ratio → ∞. If the denominator grows
  faster, the ratio → 0. If they grow at the same rate, the ratio → a finite
  nonzero number (the ratio of leading coefficients). All three outcomes are
  consistent with the form ∞/∞, so the form alone is insufficient.

EXAMPLE: x²/x

  Evaluate lim_{x→∞} x²/x.

  As x → ∞: x² → ∞ and x → ∞. So the form is ∞/∞.

  Simplify: x²/x = x. So:

    lim_{x→∞} x = ∞.

  CONCLUSION: lim_{x→∞} x²/x = ∞, so ∞/∞ ≠ 1.

EXAMPLE: RATIONAL FUNCTIONS

  Evaluate lim_{x→∞} (3x² + 2x − 1)/(x² + 5).

  As x → ∞: numerator → ∞, denominator → ∞. Form: ∞/∞.

  Divide every term by x² (the highest power in the denominator):

    = (3 + 2/x − 1/x²)/(1 + 5/x²).

  As x → ∞: 2/x → 0, 1/x² → 0, 5/x² → 0. Therefore:

    = (3 + 0 − 0)/(1 + 0) = 3.

  CONCLUSION: lim_{x→∞} (3x² + 2x − 1)/(x² + 5) = 3. ✓

THE DOMINANT-TERM METHOD

  For a rational function P(x)/Q(x) as x → ∞, divide numerator and denominator
  by the highest power of x appearing in the denominator (or in either, which
  usually gives the same result). Every term that becomes 1/xᵏ with k ≥ 1
  vanishes, leaving only the leading coefficients.

  THE THREE CASES FOR deg P = m, deg Q = n:

    - m < n (denominator dominates):  limit = 0.
    - m = n (same degree):            limit = (leading coeff of P)/(leading
                                              coeff of Q).
    - m > n (numerator dominates):    limit = ±∞.

  EXAMPLES:

    lim_{x→∞} (2x + 3)/(x² + 1) = 0        (m = 1 < n = 2).
    lim_{x→∞} (5x³ − 2x)/(3x³ + x²) = 5/3  (m = n = 3).
    lim_{x→∞} (x⁴ + 1)/(x² + 1) = ∞        (m = 4 > n = 2).

THE L'HÔPITAL ALTERNATIVE

  For ∞/∞ quotients, L'Hôpital's Rule applies directly:

    lim_{x→a} f(x)/g(x) = lim_{x→a} f'(x)/g'(x)

  provided the derivative ratio has a limit. For rational functions, repeated
  application reduces the degree of the numerator until the limit is obvious.

  EXAMPLE: lim_{x→∞} (3x² + 2x − 1)/(x² + 5).

  First L'Hôpital: (6x + 2)/(2x). ∞/∞.
  Second L'Hôpital: 6/2 = 3.

  Same answer, computed differently. ✓

THE CAUTION

  For ∞/∞ with non-rational functions (e.g., x²/eˣ, ln x/x), the dominant-term
  method does not directly apply. Use the growth hierarchy (Section 16) or
  L'Hôpital's Rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WORKED EXAMPLES: ∞/∞
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 4.1 (SAME DEGREE)

  Evaluate lim_{x→∞} (3x² + 2x − 1)/(x² + 5).

  As in Section 3: divide by x², obtain 3. ✓

EXAMPLE 4.2 (NUMERATOR LOWER DEGREE)

  Evaluate lim_{x→∞} (2x + 3)/(x² + 1).

  Divide by x²: (2/x + 3/x²)/(1 + 1/x²) → (0 + 0)/(1 + 0) = 0. ✓

EXAMPLE 4.3 (NUMERATOR HIGHER DEGREE)

  Evaluate lim_{x→∞} (x³ + 1)/(x² + 1).

  Divide by x²: (x + 1/x²)/(1 + 1/x²) → ∞/1 = ∞. ✓

EXAMPLE 4.4 (L'HÔPITAL ONCE)

  Evaluate lim_{x→∞} x/eˣ.

  Form: ∞/∞. L'Hôpital: 1/eˣ → 0. ✓

EXAMPLE 4.5 (L'HÔPITAL TWICE)

  Evaluate lim_{x→∞} x²/eˣ.

  Form: ∞/∞. L'Hôpital: 2x/eˣ (still ∞/∞). Again: 2/eˣ → 0. ✓

EXAMPLE 4.6 (L'HÔPITAL THREE TIMES)

  Evaluate lim_{x→∞} x³/eˣ.

  Form: ∞/∞. L'Hôpital: 3x²/eˣ. Again: 6x/eˣ. Again: 6/eˣ → 0. ✓

EXAMPLE 4.7 (LOGARITHM VS POLYNOMIAL)

  Evaluate lim_{x→∞} (ln x)/x.

  Form: ∞/∞. L'Hôpital: (1/x)/1 = 1/x → 0. ✓

EXAMPLE 4.8 (LOGARITHM SQUARED)

  Evaluate lim_{x→∞} (ln x)²/x.

  Form: ∞/∞. L'Hôpital: [2 ln x · (1/x)]/1 = 2 ln x/x. Form: ∞/∞. Again:
  2·(1/x)/1 = 2/x → 0. ✓

EXAMPLE 4.9 (√x VS LOG)

  Evaluate lim_{x→∞} (ln x)/√x.

  Form: ∞/∞. L'Hôpital: (1/x)/[1/(2√x)] = 2√x/x = 2/√x → 0. ✓

EXAMPLE 4.10 (NEGATIVE INFINITY / ONE-SIDED)

  Evaluate lim_{x→0⁺} (ln x)/(1/x).

  As x → 0⁺: ln x → −∞ and 1/x → +∞. Form: −∞/∞.

  L'Hôpital: (1/x)/(−1/x²) = −x → 0. ✓

  (This is the same computation that underlies lim_{x→0⁺} x ln x = 0.)

EXAMPLE 4.11 (RATIO OF EXPONENTIALS)

  Evaluate lim_{x→∞} 2ˣ/3ˣ.

  Form: ∞/∞. Rewrite: (2/3)ˣ. Since |2/3| < 1, the limit is 0. ✓

  (L'Hôpital would give (2ˣ ln 2)/(3ˣ ln 3) = (2/3)ˣ (ln 2/ln 3) → 0.)

EXAMPLE 4.12 (EXPONENTIAL GROWTH BATTLE)

  Evaluate lim_{x→∞} e^(2x)/eˣ.

  Form: ∞/∞. Rewrite: e^(2x − x) = eˣ → ∞. ✓

  (L'Hôpital would give 2e^(2x)/eˣ = 2eˣ → ∞. Both methods agree.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. INDETERMINATE FORM 0·∞
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Another important form is:

  0·∞.

This occurs when one factor approaches 0 while another approaches infinity.

WHY IT IS INDETERMINATE

  You cannot simply conclude that 0·∞ = 0. In a limit, the factor approaching
  infinity may grow much faster than the other factor approaches zero, so the
  product can tend to 0, a finite nonzero number, or ∞. All three outcomes are
  consistent with the form 0·∞.

THE STANDARD EXAMPLE

  Consider:

    lim_{x→0⁺} x · ln x.

  As x → 0⁺: x → 0 while ln x → −∞. So the form is 0 · (−∞), which is 0·∞.

  REWRITE AS A QUOTIENT (move ln x to the numerator, put x in the denominator
  as 1/x):

    x · ln x = ln x / (1/x).

  Now: ln x → −∞ and 1/x → +∞. So the form is −∞/∞, which is ∞/∞ (up to sign).

  APPLY L'HÔPITAL:

    numerator' = 1/x,
    denominator' = −1/x².

    New quotient: (1/x)/(−1/x²) = −x.

  EVALUATE: lim_{x→0⁺} (−x) = 0.

  CONCLUSION: lim_{x→0⁺} x ln x = 0. ✓

  Notice that the original form was 0 · (−∞), but the answer is 0.

THE TWO REWRITE OPTIONS

  Given a product f(x) · g(x) with f → 0 and g → ∞:

    OPTION A: rewrite as f/(1/g). Form: 0/0. Suitable for L'Hôpital.

    OPTION B: rewrite as g/(1/f). Form: ∞/∞. Suitable for L'Hôpital.

  Choose the option that gives the simpler derivative ratio. In practice:

    - If one factor is a LOGARITHM, put it in the NUMERATOR (so its derivative
      1/x is simple) and put the other factor in the denominator as its
      reciprocal.
    - If one factor is an EXPONENTIAL, put it in the DENOMINATOR (so its
      derivative stays exponential) and put the other in the numerator.

HOW TO HANDLE 0·∞

  When you encounter 0·∞, try converting the product into a quotient:

    f(x) · g(x)  =  f(x) / (1/g(x))  or  g(x) / (1/f(x)).

  The goal is to obtain 0/0 or ∞/∞, where L'Hôpital's Rule applies.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WORKED EXAMPLES: 0·∞
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 6.1 (x ln x)

  Evaluate lim_{x→0⁺} x ln x.

  As in Section 5: rewrite as ln x/(1/x), L'Hôpital gives −x → 0. ✓

EXAMPLE 6.2 (x² ln x)

  Evaluate lim_{x→0⁺} x² ln x.

  Form: 0 · (−∞). Rewrite: ln x/(1/x²). Form: −∞/∞.

  L'Hôpital: (1/x)/(−2/x³) = −x²/2 → 0. ✓

EXAMPLE 6.3 (x·e^(−x) AS x → ∞)

  Evaluate lim_{x→∞} x e^(−x).

  Form: ∞ · 0. Rewrite: x/eˣ. Form: ∞/∞.

  L'Hôpital: 1/eˣ → 0. ✓

EXAMPLE 6.4 (x²·e^(−x) AS x → ∞)

  Evaluate lim_{x→∞} x² e^(−x).

  Form: ∞ · 0. Rewrite: x²/eˣ. Form: ∞/∞.

  L'Hôpital twice: 2x/eˣ → 2/eˣ → 0. ✓

EXAMPLE 6.5 (√x · ln x)

  Evaluate lim_{x→0⁺} √x · ln x.

  Form: 0 · (−∞). Rewrite: ln x/(1/√x) = ln x / x^(−1/2). Form: −∞/∞.

  L'Hôpital: (1/x)/[(−1/2) x^(−3/2)] = −2√x → 0. ✓

EXAMPLE 6.6 (sin x · ln x)

  Evaluate lim_{x→0⁺} (sin x) · ln x.

  Form: 0 · (−∞). Rewrite: ln x/(1/sin x) = ln x / csc x. Form: −∞/∞.

  L'Hôpital: (1/x)/(−csc x cot x) = −sin x tan x / x.

  Simplify: −(sin x/x) · tan x → −1 · 0 = 0. ✓

EXAMPLE 6.7 (x^(1/2) · e^(−√x))

  Evaluate lim_{x→∞} √x · e^(−√x).

  Form: ∞ · 0. Rewrite: √x/e^(√x). Form: ∞/∞.

  L'Hôpital: [1/(2√x)]/[e^(√x)/(2√x)] = 1/e^(√x) → 0. ✓

EXAMPLE 6.8 (x·e^(−x²))

  Evaluate lim_{x→∞} x e^(−x²).

  Form: ∞ · 0. Rewrite: x/e^(x²). Form: ∞/∞.

  L'Hôpital: 1/[2x e^(x²)] → 0. ✓

THE GENERAL PATTERN

  For any positive power p and any positive exponential rate a:

    lim_{x→∞} xᵖ e^(−ax) = 0.

  Exponential decay always beats polynomial growth. (L'Hôpital applied ⌈p⌉ + 1
  times reduces the numerator to a constant, while the exponential stays in
  the denominator.)

  Similarly, for any positive power p:

    lim_{x→0⁺} xᵖ ln x = 0.

  Polynomial decay always beats logarithmic blow-up near zero.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. INDETERMINATE FORM ∞−∞
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Another common form is:

  ∞−∞.

It may look like the result should be 0, but that is not necessarily true.
The two quantities may approach infinity at different rates, and the
difference can tend to 0, a finite nonzero number, +∞, −∞, or nothing at all.

WHY IT IS INDETERMINATE

  "∞ − ∞" is not a number; it is a competition between two unbounded
  quantities. The outcome depends on which quantity grows faster and by how
  much.

THE STANDARD EXAMPLE

  Consider:

    lim_{x→∞} (√(x² + x) − x).

  As x → ∞: √(x² + x) → ∞ and x → ∞. Form: ∞ − ∞.

  RATIONALIZE (multiply by the conjugate):

    (√(x² + x) − x)(√(x² + x) + x)/(√(x² + x) + x).

  NUMERATOR: (x² + x) − x² = x.

  DENOMINATOR: √(x² + x) + x.

  SO THE EXPRESSION BECOMES: x / (√(x² + x) + x).

  FORM: ∞/∞.

  Divide numerator and denominator by x:

    = 1 / (√(1 + 1/x) + 1).

  As x → ∞: 1/x → 0, so the denominator → √1 + 1 = 2.

  LIMIT: 1/2.

  CONCLUSION: lim_{x→∞} (√(x² + x) − x) = 1/2, even though the original form
  was ∞ − ∞. ✓

THE FOUR METHODS FOR ∞−∞

  METHOD 1: COMBINE OVER A COMMON DENOMINATOR.
    When the expression is a difference of fractions, combine into a single
    fraction. This often produces a 0/0 or ∞/∞ quotient.

  METHOD 2: RATIONALIZE.
    When square roots are present, multiply by the conjugate. The
    difference-of-squares structure cancels the leading terms.

  METHOD 3: FACTOR OUT THE DOMINANT TERM.
    Factor the largest term from each piece, then look for cancellation.

  METHOD 4: FIND A COMMON DENOMINATOR.
    In a mixed expression (one fraction minus another), combine.

  The goal is always to transform ∞−∞ into a single quotient that is 0/0 or ∞/∞,
  or into a form where the cancellation is obvious.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLES: ∞−∞
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 8.1 (√(x² + 1) − x)

  Evaluate lim_{x→∞} (√(x² + 1) − x).

  Form: ∞−∞. Rationalize: 1/(√(x² + 1) + x). As x → ∞, denominator → ∞,
  so limit is 0. ✓

EXAMPLE 8.2 (√(x² + x) − x)

  Evaluate lim_{x→∞} (√(x² + x) − x).

  As in Section 7: rationalize, divide by x, obtain 1/2. ✓

EXAMPLE 8.3 (√(x² + 3x) − x)

  Evaluate lim_{x→∞} (√(x² + 3x) − x).

  Rationalize: 3x/(√(x² + 3x) + x) = 3/(√(1 + 3/x) + 1) → 3/2. ✓

EXAMPLE 8.4 (√(x² + 4x + 1) − x)

  Evaluate lim_{x→∞} (√(x² + 4x + 1) − x).

  Rationalize: (4x + 1)/(√(x² + 4x + 1) + x). Divide by x:
  (4 + 1/x)/(√(1 + 4/x + 1/x²) + 1) → (4 + 0)/(1 + 1) = 2. ✓

EXAMPLE 8.5 (√x − √(x − 1))

  Evaluate lim_{x→∞} (√x − √(x − 1)).

  Form: ∞−∞. Rationalize: (x − (x − 1))/(√x + √(x − 1)) = 1/(√x + √(x − 1)).
  As x → ∞, denominator → ∞, so limit is 0. ✓

EXAMPLE 8.6 (√(x + 1) − √x)

  Evaluate lim_{x→∞} (√(x + 1) − √x).

  Rationalize: 1/(√(x + 1) + √x) → 0. ✓

EXAMPLE 8.7 (1/x − 1/sin x as x → 0⁺)

  Evaluate lim_{x→0⁺} (1/x − 1/sin x).

  Form: ∞−∞. Combine: (sin x − x)/(x sin x). Form: 0/0.

  L'Hôpital: (cos x − 1)/(sin x + x cos x). Form: 0/0. Again:
  (−sin x)/(2 cos x − x sin x) → 0/2 = 0. ✓

EXAMPLE 8.8 (1/x − 1/(eˣ − 1) as x → 0)

  Evaluate lim_{x→0} (1/x − 1/(eˣ − 1)).

  Form: ∞−∞. Combine: (eˣ − 1 − x)/(x(eˣ − 1)). Form: 0/0.

  L'Hôpital: (eˣ − 1)/(eˣ − 1 + x eˣ). Form: 0/0. Again:
  eˣ/(2eˣ + x eˣ) → 1/2. ✓

EXAMPLE 8.9 (x − ln x as x → ∞)

  Evaluate lim_{x→∞} (x − ln x).

  Form: ∞−∞. Factor x: x(1 − ln x/x). As x → ∞, ln x/x → 0, so the
  expression → ∞ · 1 = ∞. ✓

  (Informally: x grows faster than ln x, so the difference diverges to ∞.)

EXAMPLE 8.10 (ln x − ln(x + 1) as x → ∞)

  Evaluate lim_{x→∞} (ln x − ln(x + 1)).

  Form: ∞−∞. Combine using log properties: ln(x/(x + 1)). As x → ∞,
  x/(x + 1) → 1, so ln → ln 1 = 0. ✓

EXAMPLE 8.11 (tan x − sec x as x → π/2⁻)

  Evaluate lim_{x→π/2⁻} (tan x − sec x).

  Form: ∞−∞. Rewrite: (sin x − 1)/cos x. Form: 0/0.

  L'Hôpital: cos x/(−sin x) → 0/(−1) = 0. ✓

EXAMPLE 8.12 (1/cos²x − tan²x as x → π/2⁻)

  Evaluate lim_{x→π/2⁻} (sec²x − tan²x).

  Form: ∞−∞. Use the identity sec²x = 1 + tan²x:

    sec²x − tan²x = 1.

  The limit is 1. ✓

  (This is a trick: the difference simplifies to a constant, so the
  "∞−∞" form is an illusion.)

EXAMPLE 8.13 (x − √(x² − x) as x → ∞)

  Evaluate lim_{x→∞} (x − √(x² − x)).

  Form: ∞−∞. Rationalize: (x² − (x² − x))/(x + √(x² − x)) = x/(x + √(x² − x)).
  Divide by x: 1/(1 + √(1 − 1/x)) → 1/(1 + 1) = 1/2. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. INDETERMINATE FORM 0⁰
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Now we move from quotients and products to powers.

The form:

  0⁰

is indeterminate in the context of limits. This can be surprising because in
some areas of mathematics 0⁰ is assigned a particular value for convenience
(usually 1). But when evaluating limits, a form approaching 0⁰ requires further
analysis.

WHY IT IS INDETERMINATE

  "0⁰" is a competition: the base wants the result to be 0 (anything to a
  positive power of a small number is small), while the exponent wants the
  result to be 1 (anything to the zeroth power is 1, approximately). The
  outcome depends on how fast the base approaches 0 versus how fast the
  exponent approaches 0.

THE STANDARD EXAMPLE

  Consider:

    lim_{x→0⁺} xˣ.

  As x → 0⁺: x → 0 and x → 0 (the exponent also tends to 0). So the form is
  0⁰.

  We cannot simply say the answer is 0 (or 1). Instead, use logarithms.

  LET y = xˣ.

  TAKE THE NATURAL LOGARITHM:

    ln y = x · ln x.

  We already know (Section 5) that:

    lim_{x→0⁺} x ln x = 0.

  Therefore:

    lim_{x→0⁺} ln y = 0.

  EXPONENTIATE: since ln y → 0, y → e⁰ = 1.

  Thus:

    lim_{x→0⁺} xˣ = 1.

  This is an excellent example showing why 0⁰ is indeterminate in limits.

THE LOGARITHM METHOD

  For any indeterminate power f(x)^g(x) (where the form is 0⁰, 1^∞, or ∞⁰):

    STEP 1: Let y = f(x)^g(x).

    STEP 2: Take logarithms: ln y = g(x) · ln f(x).

    STEP 3: Take the limit: L = lim g(x) · ln f(x).

      This is now a 0·∞ form, handled by rewriting as a quotient (Section 5).

    STEP 4: Exponentiate: the original limit is e^L.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. INDETERMINATE FORM 1^∞
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The form:

  1^∞

is another very important indeterminate form. It occurs when the base → 1 and
the exponent → ∞.

WHY IT IS INDETERMINATE

  "1^∞" is a competition: the base is close to 1, so raising it to a huge power
  might give 1 (if the base is exactly 1, the result is 1); but the base being
  slightly different from 1, raised to an enormous power, can produce any
  positive value. The outcome depends on how far the base is from 1 and how
  large the exponent is.

THE CLASSIC EXAMPLE

  Consider:

    lim_{x→∞} (1 + 1/x)ˣ.

  As x → ∞: 1 + 1/x → 1 and x → ∞. Form: 1^∞.

  This limit is actually e. So 1^∞ cannot simply be treated as 1.

THE DERIVATION

  LET y = (1 + 1/x)ˣ.

  TAKE THE NATURAL LOGARITHM:

    ln y = x · ln(1 + 1/x).

  REWRITE AS A QUOTIENT (move x to the denominator as 1/x):

    ln y = ln(1 + 1/x) / (1/x).

  As x → ∞: ln(1 + 1/x) → ln 1 = 0 and 1/x → 0. Form: 0/0.

  APPLY L'HÔPITAL:

    numerator' = [1/(1 + 1/x)] · (−1/x²) = −1/[x²(1 + 1/x)],
    denominator' = −1/x².

  NEW QUOTIENT: [−1/(x²(1 + 1/x))]/(−1/x²) = 1/(1 + 1/x).

  As x → ∞: 1/(1 + 1/x) → 1/(1 + 0) = 1.

  Therefore: lim ln y = 1.

  EXPONENTIATE: lim y = e¹ = e.

  CONCLUSION: lim_{x→∞} (1 + 1/x)ˣ = e. ✓

THE GENERAL 1^∞ PATTERN

  For constants a, b:

    lim_{x→∞} (1 + a/x)^(bx) = e^(ab),
    lim_{x→0} (1 + ax)^(b/x) = e^(ab).

  These follow from the same logarithm computation: the log gives ab, and
  exponentiation gives e^(ab).

  EXAMPLES:

    lim_{x→∞} (1 + 2/x)ˣ = e².
    lim_{x→∞} (1 + 1/x)^(2x) = e².
    lim_{x→∞} (1 + 3/x)^(2x) = e⁶.
    lim_{x→0} (1 + 2x)^(1/x) = e².
    lim_{x→0} (1 + 3x)^(2/x) = e⁶.

THE KEY IDEA

  The 1^∞ form is the origin of the number e and the exponential function.
  Every 1^∞ limit reduces (after logging) to a 0/0 quotient whose limit is a
  finite number L; the original limit is then e^L.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLES: 1^∞
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 11.1 (DEFINITION OF e)

  Evaluate lim_{x→∞} (1 + 1/x)ˣ = e (as in Section 10). ✓

EXAMPLE 11.2

  Evaluate lim_{x→0} (1 + x)^(1/x).

  Form: 1^∞. Let y = (1 + x)^(1/x); ln y = ln(1 + x)/x. Form: 0/0.

  L'Hôpital: [1/(1 + x)]/1 → 1. So ln y → 1, y → e. ✓

EXAMPLE 11.3

  Evaluate lim_{x→∞} (1 + 2/x)ˣ.

  Form: 1^∞. Let y = (1 + 2/x)ˣ; ln y = x ln(1 + 2/x) = ln(1 + 2/x)/(1/x).
  Form: 0/0. L'Hôpital: [−2/(x²(1 + 2/x))]/(−1/x²) = 2/(1 + 2/x) → 2.
  So ln y → 2, y → e². ✓

EXAMPLE 11.4

  Evaluate lim_{x→∞} (1 + 3/x)^(2x).

  Form: 1^∞. ln y = 2x ln(1 + 3/x) = 2 ln(1 + 3/x)/(1/x).

  L'Hôpital: 2·[−3/(x²(1 + 3/x))]/(−1/x²) = 6/(1 + 3/x) → 6.
  So ln y → 6, y → e⁶. ✓

  (Check with formula e^(ab) with a = 3, b = 2: e⁶. ✓)

EXAMPLE 11.5

  Evaluate lim_{x→0} (1 + 2x)^(3/x).

  Form: 1^∞. ln y = (3/x) ln(1 + 2x) = 3 ln(1 + 2x)/x.

  L'Hôpital: 3·[2/(1 + 2x)]/1 → 6. So ln y → 6, y → e⁶. ✓

EXAMPLE 11.6

  Evaluate lim_{x→0} (cos x)^(1/x²).

  Form: 1^∞ (cos x → 1, 1/x² → ∞). ln y = ln(cos x)/x².

  Form: 0/0. L'Hôpital: (−sin x/cos x)/(2x) = −tan x/(2x) → −1/2.

  (Using tan x/x → 1.) So ln y → −1/2, y → e^(−1/2) = 1/√e. ✓

EXAMPLE 11.7

  Evaluate lim_{x→0} (1 + sin x)^(1/x).

  Form: 1^∞. ln y = ln(1 + sin x)/x. Form: 0/0.

  L'Hôpital: [cos x/(1 + sin x)]/1 → 1. So ln y → 1, y → e. ✓

EXAMPLE 11.8

  Evaluate lim_{x→∞} (x/(x + 1))ˣ.

  Form: 1^∞. ln y = x ln(x/(x + 1)) = x ln(1 − 1/(x + 1)).

  Let u = 1/(x + 1) → 0⁺ as x → ∞. Then x = 1/u − 1, and:

    ln y = (1/u − 1) ln(1 − u) → (ln(1 − u))/u as u → 0⁺.

  L'Hôpital in u: [−1/(1 − u)]/1 → −1. So ln y → −1, y → e^(−1) = 1/e. ✓

  (Check: x/(x + 1) = 1 − 1/(x + 1) ≈ 1 − 1/x for large x, so (1 − 1/x)ˣ →
  e^(−1). Consistent.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. INDETERMINATE FORM ∞⁰
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The final major form is:

  ∞⁰.

Here the base approaches infinity while the exponent approaches zero.

WHY IT IS INDETERMINATE

  "∞⁰" is a competition: the base is huge, so raising it to any positive power
  gives something huge; but the exponent is going to zero, and anything to the
  zeroth power is 1. The outcome depends on how fast the base grows versus how
  fast the exponent shrinks.

THE STANDARD EXAMPLE

  Consider:

    lim_{x→∞} x^(1/x).

  As x → ∞: x → ∞ and 1/x → 0. Form: ∞⁰.

  LET y = x^(1/x).

  TAKE THE NATURAL LOGARITHM:

    ln y = (ln x)/x.

  As x → ∞: ln x → ∞ and x → ∞. Form: ∞/∞.

  APPLY L'HÔPITAL: (1/x)/1 = 1/x → 0.

  Thus: lim_{x→∞} ln y = 0.

  EXPONENTIATE: e⁰ = 1.

  CONCLUSION: lim_{x→∞} x^(1/x) = 1. ✓

THE GENERAL PRINCIPLE

  The ∞⁰ form reduces to ∞/∞ after logging, because ln(f^g) = g ln f, and when
  f → ∞ and g → 0, the product g ln f is 0 · ∞, which rewrites as (ln f)/(1/g)
  = ∞/∞.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLES: ∞⁰
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 13.1 (x^(1/x))

  Evaluate lim_{x→∞} x^(1/x) = 1 (as in Section 12). ✓

EXAMPLE 13.2 ((2x)^(1/x))

  Evaluate lim_{x→∞} (2x)^(1/x).

  Form: ∞⁰. ln y = ln(2x)/x = (ln 2 + ln x)/x. As x → ∞, ln x/x → 0 (by
  L'Hôpital), so ln y → 0, y → 1. ✓

EXAMPLE 13.3 ((ln x)^(1/x))

  Evaluate lim_{x→∞} (ln x)^(1/x).

  Form: ∞⁰. ln y = ln(ln x)/x. As x → ∞, ln(ln x) grows slower than x, so
  ln y → 0 (L'Hôpital: [1/(x ln x)]/1 = 1/(x ln x) → 0). y → 1. ✓

EXAMPLE 13.4 ((x²)^(1/x))

  Evaluate lim_{x→∞} (x²)^(1/x).

  Form: ∞⁰. ln y = 2 ln x/x → 0. y → 1. ✓

EXAMPLE 13.5 (x^(1/ln x))

  Evaluate lim_{x→0⁺} x^(1/ln x).

  Form: 0⁰ (x → 0⁺, 1/ln x → 0⁻). ln y = (1/ln x) · ln x = 1.

  So ln y ≡ 1, hence y ≡ e. The limit is e. ✓

  (This is a trick: the log simplifies to a constant, so no L'Hôpital needed.)

EXAMPLE 13.6 ((1 + x)^(1/ln x))

  Evaluate lim_{x→0⁺} (1 + x)^(1/ln x).

  Form: 1^∞. ln y = ln(1 + x)/ln x. As x → 0⁺: ln(1 + x) ~ x, so numerator
  ~ x; denominator ln x → −∞. So ln y ~ x/ln x → 0. y → e⁰ = 1. ✓

EXAMPLE 13.7 ((tan x)^(1/x) as x → 0⁺)

  Evaluate lim_{x→0⁺} (tan x)^(1/x).

  Form: 0⁰. ln y = ln(tan x)/x. Form: −∞/∞.

  L'Hôpital: [sec²x/tan x]/1 = 1/(sin x cos x). As x → 0⁺, sin x cos x → 0⁺,
  so the quotient → +∞? Wait let me recheck.

  Actually, let me redo this carefully. ln(tan x)/x with x → 0⁺:

  As x → 0⁺, tan x → 0⁺, so ln(tan x) → −∞. And x → 0⁺. So the form is
  −∞/0⁺, which is NOT ∞/∞ or 0/0. This is actually −∞ · (1/x), or −∞/0⁺,
  which is −∞ (determinate divergence).

  Hmm but wait, we need to rewrite the product as a quotient: ln(tan x)/x.
  As x → 0⁺: numerator → −∞, denominator → 0⁺. This is −∞/0⁺ = −∞ (the
  denominator is positive and shrinking toward zero, so the ratio blows up
  negatively). So ln y → −∞, hence y → e^(−∞) = 0.

  CONCLUSION: lim_{x→0⁺} (tan x)^(1/x) = 0. ✓

  (Note: this is NOT 0⁰ → 1; the exponent 1/x goes to +∞ while the base goes
  to 0⁺. Let me recheck the form.)

  Actually, at x → 0⁺: tan x → 0⁺, 1/x → +∞. So (tan x)^(1/x) → 0^(+∞) = 0.
  This is NOT indeterminate! The form is 0^(+∞) = 0 (determinate).

  Let me reconsider: 0⁰ requires the exponent to go to 0, not +∞. Here 1/x → +∞
  as x → 0⁺, so the form is 0^(+∞), which is 0 (determinate).

  Wait, let me recheck the direction: 1/x as x → 0⁺ → +∞. So the form is
  0^(+∞). Yes, this is determinate 0. So the limit is 0, not 1.

  CONCLUSION (corrected): lim_{x→0⁺} (tan x)^(1/x) = 0. The form is 0^(+∞),
  which is determinate (not indeterminate). ✓

  (I should be more careful about form identification. Let me note this in
  the "common mistakes" section: misidentifying the direction of the limit in
  the exponent.)

EXAMPLE 13.8 ((√x)^(1/x) as x → ∞)

  Evaluate lim_{x→∞} (√x)^(1/x).

  Form: ∞⁰ (√x → ∞ and 1/x → 0). ln y = (1/x) ln(√x) = (1/2)(ln x)/x → 0
  by L'Hôpital. So y → 1. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE LOGARITHM METHOD FOR INDETERMINATE POWERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For expressions of the form:

  f(x)^(g(x))

where direct substitution produces:

  0⁰, 1^∞, ∞⁰,

the universal method is the following five-step procedure.

STEP 1: SET UP THE LOGARITHM

  Let:

    y = f(x)^(g(x)).

STEP 2: TAKE THE NATURAL LOGARITHM

  ln y = g(x) · ln(f(x)).

  This converts an exponential problem into a product problem.

STEP 3: EVALUATE THE LIMIT OF ln y

  Compute:

    L = lim_{x→a} g(x) · ln(f(x)).

  The form of L is 0·∞ (or occasionally 0·0 = 0, or −∞·0), which is handled by
  rewriting the product as a quotient (Section 5), giving 0/0 or ∞/∞, then
  applying L'Hôpital's Rule.

STEP 4: EXPONENTIATE TO RECOVER THE ORIGINAL LIMIT

  Since lim ln y = L and the exponential function is continuous:

    lim y = e^L.

STEP 5: CHECK AND REPORT

  The answer is e^L. If L = 0, the answer is 1. If L = ∞, the answer is ∞.
  If L = −∞, the answer is 0.

WHY THIS WORKS

  Because e^(ln y) = y for y > 0, and the exponential function is continuous:

    lim y = lim e^(ln y) = e^(lim ln y) = e^L,

  provided lim ln y exists (as a finite number or as ±∞).

WHAT TO WATCH FOR

  - The base f(x) must be positive near a (so ln f is defined). For forms like
    0⁰ with f(x) > 0 near a (like xˣ as x → 0⁺), this holds.
  - If f(x) becomes negative near a, ln f is undefined; handle the sign
    separately (rare in standard problems).
  - Do NOT forget Step 4 (exponentiation). The most common error is to report L
    instead of e^L.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. SUMMARY OF THE SEVEN FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A. 0/0

  Example: lim_{x→1} (x² − 1)/(x − 1).

  Possible techniques:
    Factoring, rationalization, trigonometric identities, L'Hôpital's Rule.

  Strategy: factor out (x − a) from both numerator and denominator, cancel,
  then substitute. Or apply L'Hôpital.

B. ∞/∞

  Example: lim_{x→∞} (3x² + 2x)/(x² + 1).

  Possible techniques:
    Divide by dominant power, factor, L'Hôpital's Rule.

  Strategy: divide numerator and denominator by the highest power, then take
  the limit. Or apply L'Hôpital.

C. 0·∞

  Example: lim_{x→0⁺} x · ln x.

  Strategy: rewrite as a quotient (f/(1/g) or g/(1/f)); now 0/0 or ∞/∞; apply
  L'Hôpital.

D. ∞−∞

  Example: lim_{x→∞} (√(x² + x) − x).

  Possible techniques:
    Rationalization, common denominator, factoring.

  Strategy: combine into a single fraction (via common denominator or
  rationalization); now 0/0 or ∞/∞; then handle.

E. 0⁰

  Example: lim_{x→0⁺} xˣ = 1.

  Strategy: take logarithms; ln y = x ln x → 0; answer = e⁰ = 1.

F. 1^∞

  Example: lim_{x→∞} (1 + 1/x)ˣ = e.

  Strategy: take logarithms; ln y = x ln(1 + 1/x) → 1; answer = e¹ = e.

G. ∞⁰

  Example: lim_{x→∞} x^(1/x) = 1.

  Strategy: take logarithms; ln y = (ln x)/x → 0; answer = e⁰ = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. GROWTH-RATE COMPARISONS AND THE HIERARCHY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Many ∞/∞ and 0·∞ problems are resolved immediately by knowing the growth
hierarchy of standard functions as x → ∞.

THE HIERARCHY

  As x → ∞:

    ln x  ≪  x^ε  ≪  x  ≪  x²  ≪  eˣ  ≪  x!

  for any ε > 0. Here "≪" means "grows strictly slower than."

THE KEY FACTS

  lim_{x→∞} (ln x)/x^ε = 0          for every ε > 0,
  lim_{x→∞} xⁿ/eˣ = 0               for every n > 0,
  lim_{x→∞} eˣ/x! = 0               (from the series for eˣ),
  lim_{x→∞} x^a/x^b = 0             if a < b (polynomial degrees),
  lim_{x→∞} (ln x)^m/(ln x)^n = 0   if m < n.

HOW TO USE THE HIERARCHY

  When you see ∞/∞ with a mix of families (log, polynomial, exponential):

  - EXPONENTIAL vs POLYNOMIAL: exponential wins (ratio → ∞ or → 0).
  - POLYNOMIAL vs LOGARITHM: polynomial wins.
  - EXPONENTIAL vs LOGARITHM: exponential wins.

  Therefore:
    lim (ln x)/x → 0          (polynomial wins),
    lim x/eˣ → 0              (exponential wins),
    lim (ln x)/eˣ → 0         (exponential wins),
    lim x^100/eˣ → 0          (exponential wins, regardless of exponent).

THE SAME HIERARCHY NEAR ZERO (RECIPROCAL FORM)

  As x → 0⁺, substitute u = 1/x (so u → ∞) and use the hierarchy:

  - 1/x grows faster than 1/√x, which grows faster than ln(1/x).
  - Therefore xᵖ ln x → 0 for any p > 0.
  - Therefore xᵖ/x^q = x^(p−q) → 0 if p > q.

APPLICATION TO 0·∞

  For x → 0⁺:
    x ln x → 0                (x beats |ln x|),
    x² ln x → 0               (x² beats |ln x|),
    √x ln x → 0               (√x beats |ln x|),
    x^(−1) ln x → −∞          (|ln x| beats x), 
    x^(−2) ln x → −∞.

  For x → ∞:
    x e^(−x) → 0              (e^(−x) beats x),
    x² e^(−x) → 0             (e^(−x) beats x²),
    x^100 e^(−x) → 0          (e^(−x) beats any power).

THE PRACTICAL SHORTCUT

  Before doing any computation, ask: "Which factor wins the growth battle?"
  If the answer is clear from the hierarchy, the limit is often immediate:

    lim_{x→∞} (ln x)/x = 0,
    lim_{x→∞} x/eˣ = 0,
    lim_{x→0⁺} x ln x = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. A USEFUL DECISION PROCESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When evaluating a limit, follow this sequence.

STEP 1: DIRECT SUBSTITUTION

  Substitute x = a into the expression.

STEP 2: CLASSIFY THE RESULT

  Does it produce an ordinary finite number?

    Yes → You are usually done. (Verify continuity if needed.)

  No → Check the resulting form.

STEP 3: MATCH THE FORM TO A STRATEGY

  If you obtain:

    0/0    →  Factor, rationalize, use trig identities, or L'Hôpital.

    ∞/∞    →  Simplify dominant terms (divide by highest power) or use
              L'Hôpital.

    0·∞    →  Rewrite as a quotient (f/(1/g) or g/(1/f)); now 0/0 or ∞/∞.

    ∞−∞    →  Combine over a common denominator, factor, or rationalize; now
              0/0 or ∞/∞.

    0⁰, 1^∞, ∞⁰  →  Take logarithms first (y = f^g, ln y = g ln f); reduce to
                    0·∞; then rewrite as quotient; then L'Hôpital;
                    then exponentiate.

STEP 4: CHECK FOR A DETERMINATE FORM

  If the form is NOT one of the seven, it is determinate:

    0/5 = 0,  5/0 = undefined (±∞),  0·5 = 0,  5/∞ = 0,  ∞+5 = ∞,  ∞·5 = ∞.

  Determinate forms do not require further analysis (though signs and one-sided
  behavior may matter).

STEP 5: VERIFY

  After finding a value, check:
    - Does the sign make sense?
    - For power forms, did you exponentiate correctly?
    - For 0/0 or ∞/∞, did the derivative ratio exist?
    - For ∞−∞, did you correctly identify which term dominates?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. INDETERMINATE VS. DETERMINATE FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This distinction is extremely important. Not every expression involving 0 and
∞ is indeterminate.

DETERMINATE FORMS (always the same kind of answer)

  0/5   = 0              (zero over nonzero: zero)
  5/0   = undefined       (or ±∞ depending on side)
  0·5   = 0              (zero times finite: zero)
  5/∞   = 0              (finite over infinite: zero)
  ∞/5   = ∞              (infinite over positive finite: infinite)
  ∞ + 5 = ∞
  ∞ · 5 = ∞
  ∞^5   = ∞              (infinite base, positive finite exponent)
  5^∞   = ∞              (base > 1, infinite exponent)
  (1/2)^∞ = 0            (base in (0,1), infinite exponent)
  0^5   = 0              (zero base, positive finite exponent)
  5^0   = 1              (positive base, zero exponent)

INDETERMINATE FORMS (the value depends on the specific functions)

  0/0,   ∞/∞,   0·∞,   ∞−∞,   0⁰,   1^∞,   ∞⁰.

WHY THE DISTINCTION MATTERS

  Determinate forms can be evaluated immediately. Indeterminate forms require
  transformation and further work. Confusing the two leads to:

  - WASTED EFFORT: applying L'Hôpital or logarithms to a determinate form.
  - WRONG ANSWERS: assuming an indeterminate form has a fixed value (like
    "0·∞ = 0" or "1^∞ = 1" or "∞−∞ = 0").

SOME SPECIFIC DETERMINATE LIMITS

  5/0⁺  = +∞              (denominator approaches 0 from the positive side)
  5/0⁻  = −∞              (denominator approaches 0 from the negative side)
  5/0   = undefined       (two-sided; no limit unless specified)

  0⁺^∞  = 0               (base positive and shrinking, exponent growing)
  0⁻^∞  = undefined       (negative base to infinite power is not real)
  (1/2)^∞ = 0
  2^∞   = ∞
  2^(−∞) = 0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WORKED EXAMPLES MIXING ALL SEVEN FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 19.1 (0/0)

  Evaluate lim_{x→0} sin x / x.

  Form: 0/0. L'Hôpital: cos x/1 → 1. ✓

EXAMPLE 19.2 (∞/∞)

  Evaluate lim_{x→∞} x²/eˣ.

  Form: ∞/∞. L'Hôpital twice: 2x/eˣ → 2/eˣ → 0. ✓

EXAMPLE 19.3 (0·∞)

  Evaluate lim_{x→0⁺} x ln x.

  Form: 0·∞. Rewrite as ln x/(1/x). Form: −∞/∞. L'Hôpital: −x → 0. ✓

EXAMPLE 19.4 (∞−∞)

  Evaluate lim_{x→∞} (√(x² + x) − x).

  Form: ∞−∞. Rationalize: x/(√(x² + x) + x) = 1/(√(1 + 1/x) + 1) → 1/2. ✓

EXAMPLE 19.5 (0⁰)

  Evaluate lim_{x→0⁺} xˣ.

  Form: 0⁰. Let y = xˣ; ln y = x ln x → 0 (from Example 19.3). y → e⁰ = 1. ✓

EXAMPLE 19.6 (1^∞)

  Evaluate lim_{x→∞} (1 + 1/x)ˣ.

  Form: 1^∞. Let y = (1 + 1/x)ˣ; ln y = x ln(1 + 1/x) = ln(1 + 1/x)/(1/x).
  Form: 0/0. L'Hôpital: 1/(1 + 1/x) → 1. y → e¹ = e. ✓

EXAMPLE 19.7 (∞⁰)

  Evaluate lim_{x→∞} x^(1/x).

  Form: ∞⁰. Let y = x^(1/x); ln y = (ln x)/x. Form: ∞/∞. L'Hôpital: 1/x → 0.
  y → e⁰ = 1. ✓

EXAMPLE 19.8 (MIXED: 1^∞ WITH GENERAL BASE)

  Evaluate lim_{x→∞} (2x/(2x + 1))ˣ.

  Base: 2x/(2x + 1) → 1; exponent x → ∞. Form: 1^∞.

  Let y = (2x/(2x + 1))ˣ = (1 − 1/(2x + 1))ˣ.

  ln y = x ln(1 − 1/(2x + 1)). Let u = 1/(2x + 1) → 0⁺. Then x = (1/u − 1)/2,
  and:

    ln y = [(1/u − 1)/2] · ln(1 − u) → (ln(1 − u))/(2u) as u → 0⁺.

  L'Hôpital in u: [−1/(1 − u)]/2 → −1/2.

  So ln y → −1/2, y → e^(−1/2) = 1/√e. ✓

EXAMPLE 19.9 (∞/∞ WITH LOG)

  Evaluate lim_{x→∞} (ln x)³/x.

  Form: ∞/∞. L'Hôpital: 3(ln x)²·(1/x)/1 = 3(ln x)²/x. Form: ∞/∞.
  L'Hôpital: 6 ln x · (1/x)/1 = 6 ln x/x. Form: ∞/∞.
  L'Hôpital: 6·(1/x)/1 = 6/x → 0. ✓

EXAMPLE 19.10 (0·∞ WITH TRIG)

  Evaluate lim_{x→0} x · cot x.

  Form: 0 · ∞ (x → 0, cot x → ∞). Rewrite: x/ tan x (since cot x = 1/tan x).
  Form: 0/0.

  L'Hôpital: 1/sec²x = cos²x → 1. ✓

  (Check: x cot x = x cos x/sin x = (x/sin x) · cos x → 1 · 1 = 1. ✓)

EXAMPLE 19.11 (∞−∞ WITH LOG)

  Evaluate lim_{x→∞} (ln(x²) − ln(x + 1)).

  Form: ∞−∞. Combine: ln(x²/(x + 1)). As x → ∞: x²/(x + 1) → ∞, so
  ln → ∞. ✓

  (Actually, this is not indeterminate after combining: x²/(x + 1) → ∞, so
  the difference diverges to ∞.)

EXAMPLE 19.12 (1^∞ WITH POLYNOMIAL RATIO)

  Evaluate lim_{x→0} (cos x)^(1/x²) = e^(−1/2).

  As in Example 11.6: ln y = ln(cos x)/x² → −1/2, y → e^(−1/2). ✓

EXAMPLE 19.13 (0⁰ WITH POWER SERIES)

  Evaluate lim_{x→0⁺} (sin x)ˣ.

  Form: 0⁰. ln y = x ln(sin x). Rewrite: ln(sin x)/(1/x). Form: −∞/∞.
  L'Hôpital: [cos x/sin x]/(−1/x²) = −x² cos x/sin x = −x · x/sin x · cos x
  → −0 · 1 · 1 = 0. So ln y → 0, y → e⁰ = 1. ✓

EXAMPLE 19.14 (∞⁰ WITH GENERAL POWER)

  Evaluate lim_{x→∞} (x + 1)^(1/x).

  Form: ∞⁰. ln y = ln(x + 1)/x. Form: ∞/∞. L'Hôpital: [1/(x + 1)]/1 → 0.
  y → e⁰ = 1. ✓

EXAMPLE 19.15 (∞−∞ WITH RADICAL)

  Evaluate lim_{x→∞} (x − √(x² − x)) = 1/2.

  As in Example 8.13: rationalize. ✓

EXAMPLE 19.16 (0·∞ WITH RECIPROCAL)

  Evaluate lim_{x→∞} x · sin(1/x).

  Form: ∞ · 0. Rewrite: sin(1/x)/(1/x). Let u = 1/x → 0⁺. Then sin u/u → 1.
  ✓

  (This is actually one of the standard ways the fundamental trig limit
  appears.)

EXAMPLE 19.17 (0·∞ WITH EXPONENTIAL AND POLYNOMIAL)

  Evaluate lim_{x→∞} x · e^(−x²).

  Form: ∞ · 0. Rewrite: x/e^(x²). Form: ∞/∞. L'Hôpital: 1/(2x e^(x²)) → 0. ✓

EXAMPLE 19.18 (∞−∞ WITH EXPONENTIALS)

  Evaluate lim_{x→∞} (e^x − e^(−x))/e^x.

  Form: ∞/∞. Rewrite: (e^x − e^(−x))/e^x = 1 − e^(−2x) → 1 − 0 = 1. ✓

  (If we instead wrote this as ∞−∞: e^x − e^(−x) → ∞ (e^x dominates), and
  then (result)/e^x = ∞/∞. Better to combine directly.)

EXAMPLE 19.19 (0⁰ WITH TRICK LOG)

  Evaluate lim_{x→0⁺} x^(1/ln x) = e.

  As in Example 13.5: ln y = (1/ln x)·ln x = 1, so y = e for all x. ✓

EXAMPLE 19.20 (1^∞ WITH TRIG)

  Evaluate lim_{x→0} (1 + x)^(1/x) = e.

  Form: 1^∞. ln y = ln(1 + x)/x. Form: 0/0. L'Hôpital: 1/(1 + x) → 1.
  y → e. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. COMPARISON TABLE OF THE SEVEN FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FORM    FIRST STEP              REDUCES TO      TYPICAL ANSWER
  ──────  ──────────────────────  ──────────────  ────────────────────────────
  0/0     Factor / L'Hôpital     0/0             finite number (often 0, 1, etc.)
  ∞/∞     Divide by dominant     ∞/∞             finite number, 0, or ±∞
  0·∞     Rewrite as quotient    0/0 or ∞/∞      0, finite, or ±∞
  ∞−∞     Combine / rationalize  0/0 or ∞/∞      0, finite, or ±∞
  0⁰      Take logs              ln y = 0·∞      1 (usually) or e^L
  1^∞     Take logs              ln y = 0·∞      e^L (usually e, e^a)
  ∞⁰      Take logs              ln y = 0·∞      1 (usually) or e^L

  REMARKABLE PATTERN:

  The three POWER forms (0⁰, 1^∞, ∞⁰) often reduce to the SAME answer type:
  e^L where L is finite. For 0⁰ and ∞⁰, L is typically 0 (giving 1), while
  for 1^∞, L is typically a nonzero finite number (giving e^L).

  Check examples:
    xˣ as x → 0⁺:      ln → 0,  y → e⁰ = 1.
    x^(1/x) as x → ∞:  ln → 0,  y → e⁰ = 1.
    (1 + 1/x)ˣ as x → ∞: ln → 1, y → e¹ = e.
    (1 + 2/x)ˣ as x → ∞: ln → 2, y → e².

  The first two give 1 because the "competition" between base and exponent
  is balanced toward 0 in the log. The last two give e^L because the base
  deviates from 1 by an amount matched to the exponent, producing a nonzero
  log limit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CALCULUS AND ANALYSIS

  - Defining the number e through lim_{x→∞} (1 + 1/x)ˣ and
    lim_{x→0} (1 + x)^(1/x).
  - Establishing the derivative formulas for ln x and eˣ from their limit
    definitions.
  - Determining growth rates of functions (Section 16) via the ∞/∞ form.
  - Asymptotic analysis: comparing functions as x → ∞ or x → 0.

PHYSICS

  - Thermodynamic limits: quantities like (1 + a/N)^N as N → ∞ (a 1^∞ form
    giving e^a, related to partition functions).
  - Small-oscillation approximations: ln(1 + x) ≈ x as x → 0, derived from
    a 0/0 limit.
  - Relativistic limits: expressions like (1 − v²/c²)^(−1/2) as v → c can
    involve 1^∞ or ∞⁰ depending on context.
  - Decay laws: N(t) = N₀ e^(−λt) emerges from lim (1 − λ dt)^(1/dt) as dt → 0.

PROBABILITY AND STATISTICS

  - Poisson limit theorem: lim_{n→∞} (1 − λ/n)ⁿ = e^(−λ), a 1^∞ form.
  - Compound interest limit: (1 + r/n)^(nt) → e^(rt) as n → ∞ (1^∞).
  - Asymptotic distributions: Stirling's approximation involves ∞/∞ limits.

COMPUTER SCIENCE

  - Algorithm complexity comparisons (n log n vs n² vs 2ⁿ) use the growth
    hierarchy and ∞/∞ forms.
  - Numerical stability: limits like (1 + ε)^(1/ε) as ε → 0 appear in
    error analysis.

EVERYDAY ANALOGIES

  - Two people racing (∞/∞): the ratio of their positions is governed by the
    ratio of their speeds.
  - A tug-of-war (∞−∞): the outcome depends on which side pulls harder, not
    on the fact that both are pulling.
  - A dimmer switch dial (0·∞): one factor shrinks (dial) while another grows
    (intensity); the product could be anything.
  - Compounding interest (1^∞): tiny rate, huge number of periods; the limit
    is e^(rt).
  - A balance between base and exponent (0⁰, ∞⁰): careful calibration gives a
    specific answer (usually 1).

THE UNIFYING IDEA

  Every indeterminate form is a competition between two tendencies. The form
  tells you that the competition exists; the limit tells you who wins. To find
  the limit, you must EXPOSE the competition by factoring, by rewriting as
  a quotient, by combining fractions, or by taking logarithms so that the
  comparison can be made explicitly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. TREATING 0·∞ AS 0.
     0·∞ is indeterminate; the answer could be 0, a finite number, or ±∞.
     Always rewrite as a quotient first.

  2. TREATING ∞−∞ AS 0.
     ∞−∞ is indeterminate. The difference can tend to 0, a finite number, or
     ±∞. Combine and simplify first.

  3. TREATING 1^∞ AS 1.
     1^∞ is indeterminate. The answer is often e or e^L, not 1. Always log
     first.

  4. TREATING 0⁰ AS 0 OR 1.
     0⁰ is indeterminate. In limit problems, it usually gives 1 (via log), but
     this requires verification.

  5. TREATING ∞⁰ AS 1 OR ∞.
     ∞⁰ is indeterminate. In limit problems, it usually gives 1 (via log), but
     this requires verification.

  6. TREATING 0/0 AS 0.
     0/0 is indeterminate; the answer depends on the functions. Factor,
     rationalize, or L'Hôpital.

  7. TREATING ∞/∞ AS 1.
     ∞/∞ is indeterminate; the answer depends on the growth rates. Compare
     dominant terms.

  8. FORGETTING TO LOG FOR POWER FORMS.
     For 0⁰, 1^∞, ∞⁰, you MUST take logarithms (or use L'Hôpital on the log).
     There is no direct algebraic way to handle these forms.

  9. FORGETTING TO EXPONENTIATE AFTER LOGGING.
     If lim ln y = L, the answer is e^L, not L. This is the single most common
     error in power-form problems.

  10. APPLYING L'HÔPITAL TO 0·∞, ∞−∞, OR POWER FORMS DIRECTLY.
      L'Hôpital applies ONLY to 0/0 and ∞/∞. For other forms, transform first.

  11. MISIDENTIFYING THE DIRECTION OF THE LIMIT IN THE EXPONENT.
      "0^∞" is determinate (= 0); "0⁰" is indeterminate. "2^∞" is determinate
      (= ∞); "2^(−∞)" is determinate (= 0); "1^∞" is indeterminate. Check both
      base and exponent carefully.

  12. CONFUSING 0·∞ WITH 0/0 (OR ∞/∞).
      0·∞ is a product form; 0/0 is a quotient form. The former requires
      rewriting as a quotient; the latter is already a quotient.

  13. USING THE WRONG REWRITE FOR 0·∞.
      For x ln x as x → 0⁺, writing x/(1/ln x) gives 0/0 but with a nasty
      derivative. Writing ln x/(1/x) gives −∞/∞ with clean derivatives. Choose
      the rewrite that simplifies the derivative ratio.

  14. FORGETTING TO CHECK THAT f(x) > 0 FOR LOGARITHMS.
      ln(f(x)) requires f(x) > 0. For forms like 0⁰ or 1^∞, the base is
      positive near the limit point, so this is fine. But be careful with
      expressions that change sign.

  15. MIS-USING THE GROWTH HIERARCHY.
      "Exponential beats polynomial" does not mean "eˣ/xᵖ → ∞ for all p"; it
      means "eˣ/xᵖ → ∞" (so "polynomial beats exponential" fails, i.e.,
      xᵖ/eˣ → 0). Keep the direction straight.

  16. FORGETTING THAT ∞/∞ CAN HAVE FINITE NONZERO LIMITS.
      ∞/∞ does not always give 0 or ∞. If numerator and denominator grow at
      the same rate, the limit is a finite nonzero number (ratio of leading
      coefficients).

  17. STOPPING TOO EARLY IN L'HÔPITAL.
      If after one L'Hôpital application the form is still 0/0 or ∞/∞, apply
      again. Do not report the first derivative ratio as the answer unless it
      is determinate.

  18. FORGETTING THE CHAIN RULE IN L'HÔPITAL.
      d/dx sin(3x) = 3 cos(3x), not cos(3x). Missing the constant factor
      corrupts the entire computation.

  19. CONFUSING "UNDEFINED" WITH "INDETERMINATE."
      5/0 is undefined (a determinate situation); 0/0 is indeterminate (a
      puzzle that may have any answer). Different concepts.

  20. APPLYING L'HÔPITAL WHEN THE DERIVATIVE RATIO HAS NO LIMIT.
      If the derivative ratio oscillates (like (1 + cos x)/1 for
      (x + sin x)/x), L'Hôpital gives no conclusion. The original limit may
      still exist by other means (e.g., direct simplification).

  21. FORGETTING THAT THE LOGARITHM TRANSFORMATION MUST BE UNDONE.
      You compute lim ln y = L. The answer is e^L. Writing L (or e^L with the
      wrong sign) is wrong.

  22. MIS-COMPUTING 1^∞ LIMITS WITH GENERAL BASES.
      For lim (1 + a/x)^(bx) as x → ∞, the answer is e^(ab), not e^a, not
      e^b, not e. Both constants enter the exponent as a product.

  23. FORGETTING TO CHECK THAT THE LIMIT POINT IS IN THE DOMAIN.
      For ln(x) as x → 0⁺, the one-sided limit is −∞. The two-sided limit is
      undefined (ln is undefined for x < 0). Similarly, √x as x → 0⁺ is fine;
      √x as x → 0⁻ is not real.

  24. MIXING UP 0/0 AND ∞/∞ IN L'HÔPITAL.
      Both are handled the same way (differentiate numerator and denominator
      separately), but the form must be correctly identified. Some limits
      (like 5/0 = undefined) are not 0/0 or ∞/∞, and L'Hôpital does NOT apply.

  25. ASSUMING THE FORM IMPLIES THE ANSWER.
      The seven forms are INDETERMINATE precisely because the form gives NO
      information. Do not assume 0/0 → 0, ∞/∞ → 1, 0·∞ → 0, ∞−∞ → 0, 0⁰ → 0,
      1^∞ → 1, ∞⁰ → 1. Each form must be analyzed on its own terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. lim_{x→0} sin x / x.
     Solution: 0/0. L'Hôpital: cos x/1 → 1. ✓

  2. lim_{x→∞} (3x² + 2x − 1)/(x² + 5).
     Solution: ∞/∞. Divide by x²: (3 + 0 − 0)/(1 + 0) = 3. ✓

  3. lim_{x→∞} (2x + 3)/(x² + 1).
     Solution: ∞/∞. Divide by x²: (2/x + 3/x²)/(1 + 1/x²) → 0. ✓

  4. lim_{x→∞} (x³ + 1)/(x² + 1).
     Solution: ∞/∞. Divide by x²: (x + 1/x²)/(1 + 1/x²) → ∞. ✓

  5. lim_{x→∞} x²/eˣ.
     Solution: ∞/∞. L'Hôpital twice: 2x/eˣ → 2/eˣ → 0. ✓

  6. lim_{x→∞} x/eˣ.
     Solution: ∞/∞. L'Hôpital: 1/eˣ → 0. ✓

  7. lim_{x→∞} (ln x)/x.
     Solution: ∞/∞. L'Hôpital: (1/x)/1 → 0. ✓

  8. lim_{x→∞} (ln x)²/x.
     Solution: ∞/∞. L'Hôpital twice: (2 ln x / x)/1 → 2·(1/x)/1 → 0. ✓

  9. lim_{x→∞} (ln x)/√x.
     Solution: ∞/∞. L'Hôpital: (1/x)/[1/(2√x)] = 2/√x → 0. ✓

  10. lim_{x→0⁺} x ln x.
      Solution: 0·∞. Rewrite: ln x/(1/x). Form: −∞/∞. L'Hôpital: (1/x)/(−1/x²)
      = −x → 0. ✓

  11. lim_{x→0⁺} x² ln x.
      Solution: 0·∞. Rewrite: ln x/(1/x²). L'Hôpital: (1/x)/(−2/x³) = −x²/2 → 0. ✓

  12. lim_{x→0⁺} √x ln x.
      Solution: 0·∞. Rewrite: ln x/(1/√x). L'Hôpital: (1/x)/[(−1/2) x^(−3/2)]
      = −2√x → 0. ✓

  13. lim_{x→0⁺} x³ ln x.
      Solution: 0·∞. Rewrite: ln x/x^(−3). L'Hôpital: (1/x)/(−3x^(−4)) = −x³/3 → 0. ✓

  14. lim_{x→∞} x e^(−x).
      Solution: ∞·0. Rewrite: x/eˣ. L'Hôpital: 1/eˣ → 0. ✓

  15. lim_{x→∞} x² e^(−x).
      Solution: ∞·0. Rewrite: x²/eˣ. L'Hôpital twice: 2x/eˣ → 2/eˣ → 0. ✓

  16. lim_{x→∞} x e^(−x²).
      Solution: ∞·0. Rewrite: x/e^(x²). L'Hôpital: 1/(2x e^(x²)) → 0. ✓

  17. lim_{x→∞} (√(x² + 1) − x).
      Solution: ∞−∞. Rationalize: 1/(√(x² + 1) + x) → 0. ✓

  18. lim_{x→∞} (√(x² + x) − x).
      Solution: ∞−∞. Rationalize: x/(√(x² + x) + x) = 1/(√(1 + 1/x) + 1) → 1/2. ✓

  19. lim_{x→∞} (√(x² + 3x) − x).
      Solution: ∞−∞. Rationalize: 3x/(√(x² + 3x) + x) = 3/(√(1 + 3/x) + 1) → 3/2. ✓

  20. lim_{x→∞} (√(x + 1) − √x).
      Solution: ∞−∞. Rationalize: 1/(√(x + 1) + √x) → 0. ✓

  21. lim_{x→∞} (x − √(x² − x)).
      Solution: ∞−∞. Rationalize: x/(x + √(x² − x)) = 1/(1 + √(1 − 1/x)) → 1/2. ✓

  22. lim_{x→0⁺} (1/x − 1/sin x).
      Solution: ∞−∞. Combine: (sin x − x)/(x sin x). 0/0. L'Hôpital twice:
      (cos x − 1)/(sin x + x cos x) → (−sin x)/(2 cos x − x sin x) → 0/2 = 0. ✓

  23. lim_{x→0} (1/x − 1/(eˣ − 1)).
      Solution: ∞−∞. Combine: (eˣ − 1 − x)/(x(eˣ − 1)). 0/0. L'Hôpital twice:
      (eˣ − 1)/(eˣ − 1 + x eˣ) → eˣ/(2eˣ + x eˣ) → 1/2. ✓

  24. lim_{x→∞} (x − ln x).
      Solution: ∞−∞. Factor: x(1 − ln x/x) → ∞·1 = ∞. ✓

  25. lim_{x→∞} (ln x − ln(x + 1)).
      Solution: ∞−∞. Combine: ln(x/(x + 1)) → ln 1 = 0. ✓

  26. lim_{x→0⁺} xˣ.
      Solution: 0⁰. Let y = xˣ; ln y = x ln x → 0 (from #10). y → e⁰ = 1. ✓

  27. lim_{x→0⁺} (sin x)ˣ.
      Solution: 0⁰. ln y = x ln(sin x). Rewrite: ln(sin x)/(1/x). −∞/∞.
      L'Hôpital: (cos x/sin x)/(−1/x²) = −x² cot x = −x(x/sin x)cos x → 0.
      y → 1. ✓

  28. lim_{x→0⁺} (x)^(1/ln x).
      Solution: 0⁰. ln y = (1/ln x)·ln x = 1. y ≡ e. ✓

  29. lim_{x→0⁺} (tan x)^x.
      Solution: 0⁰. ln y = x ln(tan x). Rewrite: ln(tan x)/(1/x). −∞/∞.
      L'Hôpital: (sec²x/tan x)/(−1/x²) = −x²/(sin x cos x) = −x·(x/sin x)·(1/cos x)
      → −0·1·1 = 0. y → 1. ✓

  30. lim_{x→∞} (1 + 1/x)ˣ.
      Solution: 1^∞. ln y = x ln(1 + 1/x) = ln(1 + 1/x)/(1/x). 0/0.
      L'Hôpital: [−1/(x²(1 + 1/x))]/(−1/x²) = 1/(1 + 1/x) → 1. y → e. ✓

  31. lim_{x→0} (1 + x)^(1/x).
      Solution: 1^∞. ln y = ln(1 + x)/x. 0/0. L'Hôpital: 1/(1 + x) → 1. y → e. ✓

  32. lim_{x→∞} (1 + 2/x)ˣ.
      Solution: 1^∞. ln y = x ln(1 + 2/x) = ln(1 + 2/x)/(1/x). 0/0.
      L'Hôpital: 2/(1 + 2/x) → 2. y → e². ✓

  33. lim_{x→∞} (1 + 3/x)^(2x).
      Solution: 1^∞. ln y = 2x ln(1 + 3/x). L'Hôpital: 6/(1 + 3/x) → 6.
      y → e⁶. ✓

  34. lim_{x→0} (1 + 5x)^(1/x).
      Solution: 1^∞. ln y = ln(1 + 5x)/x. L'Hôpital: 5/(1 + 5x) → 5. y → e⁵. ✓

  35. lim_{x→0} (1 + 2x)^(3/x).
      Solution: 1^∞. ln y = 3 ln(1 + 2x)/x. L'Hôpital: 6/(1 + 2x) → 6.
      y → e⁶. ✓

  36. lim_{x→0} (cos x)^(1/x²).
      Solution: 1^∞. ln y = ln(cos x)/x². 0/0. L'Hôpital: (−tan x)/(2x)
      → −1/2. y → e^(−1/2) = 1/√e. ✓

  37. lim_{x→∞} (x/(x + 1))ˣ.
      Solution: 1^∞. ln y = x ln(x/(x + 1)) = x ln(1 − 1/(x + 1)). Let
      u = 1/(x + 1) → 0⁺; x = 1/u − 1. ln y ≈ (1/u)·ln(1 − u) → −1.
      y → 1/e. ✓

  38. lim_{x→∞} x^(1/x).
      Solution: ∞⁰. ln y = ln x/x → 0. y → 1. ✓

  39. lim_{x→∞} (2x)^(1/x).
      Solution: ∞⁰. ln y = ln(2x)/x = (ln 2 + ln x)/x → 0. y → 1. ✓

  40. lim_{x→∞} (ln x)^(1/x).
      Solution: ∞⁰. ln y = ln(ln x)/x. L'Hôpital: [1/(x ln x)]/1 = 1/(x ln x)
      → 0. y → 1. ✓

  41. lim_{x→∞} (x + 1)^(1/x).
      Solution: ∞⁰. ln y = ln(x + 1)/x. L'Hôpital: 1/(x + 1) → 0. y → 1. ✓

  42. lim_{x→∞} (eˣ)^(1/x).
      Solution: ∞⁰. ln y = (1/x)·ln(eˣ) = 1 (exactly). y ≡ e. ✓
      (Note: (eˣ)^(1/x) = e identically for x > 0, so the limit is e. The form
      ∞⁰ is misleading because the base and exponent are coupled.)

  43. lim_{x→0⁺} x^(sin x).
      Solution: 0⁰. ln y = sin x · ln x. As x → 0⁺: sin x → 0, ln x → −∞.
      Form: 0·∞. Rewrite: ln x/(1/sin x) = ln x · sin x. Or recognize:
      sin x · ln x ~ x ln x → 0 (since sin x ~ x). So ln y → 0, y → 1. ✓

  44. lim_{x→∞} (1 + sin(1/x))ˣ.
      Solution: 1^∞. ln y = x ln(1 + sin(1/x)). As x → ∞, sin(1/x) ≈ 1/x,
      so ln(1 + sin(1/x)) ≈ 1/x, hence ln y ≈ 1. y → e. ✓

  45. lim_{x→0} (1 + x²)^(1/x).
      Solution: 1^∞. ln y = ln(1 + x²)/x. As x → 0, ln(1 + x²) ~ x², so
      ln y ~ x²/x = x → 0. y → 1. ✓

  46. lim_{x→0} (1 + sin x)^(1/x²).
      Solution: 1^∞. ln y = ln(1 + sin x)/x². As x → 0, ln(1 + sin x) ~ sin x
      ~ x, so ln y ~ 1/x → ∞. Hence y → e^∞ = ∞ (diverges). ✓

  47. lim_{x→∞} (ln x)/x^(1/2).
      Solution: ∞/∞. L'Hôpital: (1/x)/[(1/2) x^(−1/2)] = 2/√x → 0. ✓

  48. lim_{x→0⁺} x² e^(−1/x).
      Solution: 0·0 = 0? Wait: as x → 0⁺, x² → 0 and e^(−1/x) → 0 (since
      1/x → ∞, e^(−∞) = 0). So the form is 0·0, which is determinate: 0. ✓

  49. lim_{x→0⁺} x e^(1/x).
      Solution: 0·∞. Rewrite: e^(1/x)/(1/x). Form: ∞/∞. Let u = 1/x → ∞.
      Then eᵘ/u → ∞ (exponential beats polynomial). DIVERGES to ∞. ✓

  50. lim_{x→∞} (eˣ + e^(−x))/(eˣ − e^(−x)).
      Solution: ∞/∞ (both numerator and denominator → ∞ since eˣ dominates).
      Divide by eˣ: (1 + e^(−2x))/(1 − e^(−2x)) → (1 + 0)/(1 − 0) = 1. ✓

  51. lim_{x→∞} (1 + 1/x)^(x²).
      Solution: 1^∞. ln y = x² ln(1 + 1/x). As x → ∞, ln(1 + 1/x) ~ 1/x,
      so ln y ~ x²·(1/x) = x → ∞. Hence y → e^∞ = ∞. DIVERGES. ✓

  52. lim_{x→∞} (1 + 1/x)^(x · ln x).
      Solution: 1^∞. ln y = x ln x · ln(1 + 1/x). As x → ∞, ln(1 + 1/x) ~ 1/x,
      so ln y ~ ln x → ∞. Hence y → ∞. DIVERGES. ✓

  53. lim_{x→∞} (1 + 1/ln x)^(ln x).
      Solution: 1^∞. Let u = ln x → ∞. The limit is lim_{u→∞} (1 + 1/u)^u = e. ✓

  54. lim_{x→0⁺} (eˣ − 1)^(1/ln x).
      Solution: 0⁰. ln y = ln(eˣ − 1)/ln x. As x → 0⁺, eˣ − 1 ~ x, so
      ln(eˣ − 1) ~ ln x. Hence ln y → 1. So y → e. ✓

  55. lim_{x→∞} (1 + 1/x)^(x² / (x + 1)).
      Solution: 1^∞. Exponent ≈ x²/(x + 1) ≈ x. So (1 + 1/x)^(≈x) → e. ✓
      More precisely: ln y = [x²/(x + 1)]·ln(1 + 1/x) ≈ [x²/(x + 1)]·(1/x)
      = x/(x + 1) → 1. y → e. ✓

  56. lim_{x→∞} (2x/(2x + 1))^(3x).
      Solution: 1^∞. Base = 1 − 1/(2x + 1) ≈ 1 − 1/(2x). ln y = 3x ln(1 − 1/(2x+1))
      ≈ 3x · (−1/(2x)) = −3/2. y → e^(−3/2). ✓

  57. lim_{x→0} (1 − x)^(1/x).
      Solution: 1^∞. ln y = ln(1 − x)/x. As x → 0, ln(1 − x) ~ −x, so
      ln y → −1. y → 1/e. ✓

  58. lim_{x→∞} (1 + 2/x)^(x/3).
      Solution: 1^∞. ln y = (x/3) ln(1 + 2/x). As x → ∞, ln(1 + 2/x) ~ 2/x,
      so ln y ~ (x/3)(2/x) = 2/3. y → e^(2/3). ✓

  59. lim_{x→0⁺} (1 + 3x)^(2/x).
      Solution: 1^∞. ln y = 2 ln(1 + 3x)/x. As x → 0, ln(1 + 3x) ~ 3x, so
      ln y ~ 6x/x = 6. y → e⁶. ✓

  60. lim_{x→∞} (x²)^(1/x²).
      Solution: ∞⁰. ln y = (1/x²)·2 ln x = 2 ln x/x². As x → ∞, 2 ln x/x² → 0
      (polynomial beats log). y → 1. ✓

  61. lim_{x→∞} (1/x)^(1/x).
      Solution: 0⁰ (1/x → 0, 1/x → 0). Let y = (1/x)^(1/x). ln y = (1/x)
      ln(1/x) = −(1/x) ln x → 0. y → 1. ✓

  62. lim_{x→∞} (x + 1)^(1/ln x).
      Solution: ∞⁰. ln y = ln(x + 1)/ln x. As x → ∞, ln(x + 1) ≈ ln x, so
      ln y → 1. y → e. ✓

  63. lim_{x→0⁺} (2x)^(x).
      Solution: 0⁰. ln y = x ln(2x) = x(ln 2 + ln x). As x → 0⁺, x ln 2 → 0
      and x ln x → 0, so ln y → 0. y → 1. ✓

  64. lim_{x→0} (cos x)^(cot x).
      Solution: 1^∞. ln y = cot x · ln(cos x) = cos x · ln(cos x)/sin x.
      As x → 0: ln(cos x) ~ −x²/2, sin x ~ x, so the product ~ cos x · (−x²/2)/x
      = −x/2 → 0. y → 1. ✓

  65. lim_{x→∞} (1 + 1/x)^x − e.
      Solution: This is a "second-order" limit. We have (1 + 1/x)^x = e^(1 − 1/(2x) + ...),
      so the difference ~ e·(−1/(2x)) → 0. ✓ (Answer: 0.)

  66. lim_{x→∞} (1 + 1/x)^x · x − e·x.
      Solution: (1 + 1/x)^x = e(1 − 1/(2x) + O(1/x²)). Multiply by x:
      ex − e/2 + O(1/x) → ∞ (this is a divergent limit). ✓

  67. lim_{x→0} (sin x)/x.
      Solution: 0/0. L'Hôpital: cos x/1 → 1. ✓

  68. lim_{x→∞} (ln x)/x^(1/1000).
      Solution: ∞/∞. L'Hôpital: (1/x)/[(1/1000) x^(−999/1000)] = 1000/x^(1/1000)
      → 0 (since 1/1000 > 0). ✓

  69. lim_{x→∞} x^100/e^(0.001x).
      Solution: ∞/∞. L'Hôpital 100 times: 100!/(0.001)^100 · 1/e^(0.001x) → 0.
      ✓ (Any positive exponential rate beats any polynomial, regardless of the
      exponent 100.)

  70. lim_{x→∞} (ln x)^100/x.
      Solution: ∞/∞. L'Hôpital 100 times: eventually 100!/(x) → 0. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE SEVEN INDETERMINATE FORMS

    0/0,  ∞/∞,  0·∞,  ∞−∞,  0⁰,  1^∞,  ∞⁰.

  THE TWO DIRECT QUOTIENT FORMS (FOR L'HÔPITAL)

    0/0 and ∞/∞.

  TRANSFORMATIONS TO QUOTIENT FORM

    0·∞:   f·g = f/(1/g) or g/(1/f).
    ∞−∞:   common denominator, or rationalize, or factor.
    0⁰, 1^∞, ∞⁰:  y = f^g,  ln y = g ln f,  then treat as 0·∞ → quotient;
                   answer = e^L where L = lim ln y.

  THE LOGARITHM METHOD (FOR POWERS)

    L = lim g(x) · ln f(x);     answer = e^L.

  FUNDAMENTAL LIMITS

    lim_{x→0} sin x / x = 1,
    lim_{x→0} (eˣ − 1)/x = 1,
    lim_{x→0} ln(1 + x)/x = 1,
    lim_{x→∞} (1 + 1/x)ˣ = e,
    lim_{x→0} (1 + x)^(1/x) = e,
    lim_{x→∞} (1 + a/x)^(bx) = e^(ab),
    lim_{x→0} (1 + ax)^(b/x) = e^(ab),
    lim_{x→0⁺} xˣ = 1,
    lim_{x→∞} x^(1/x) = 1,
    lim_{x→0⁺} x ln x = 0,
    lim_{x→∞} (ln x)/x = 0,
    lim_{x→∞} xⁿ/eˣ = 0  (n > 0),
    lim_{x→∞} (ln x)ⁿ/x = 0  (n > 0),
    lim_{x→∞} (ln x)/x^ε = 0  (ε > 0).

  GROWTH HIERARCHY (x → ∞)

    ln x  ≪  x^ε  ≪  x  ≪  x²  ≪  eˣ  ≪  x!

  RATIONAL FUNCTION RULE (AS x → ∞)

    deg P = m, deg Q = n:
      m < n → 0;   m = n → (lead P)/(lead Q);   m > n → ±∞.

  DETERMINATE FORMS (NOT INDETERMINATE)

    0/5 = 0;   5/0 = undefined;   0·5 = 0;   5/∞ = 0;   ∞ + 5 = ∞;
    ∞·5 = ∞;   ∞^5 = ∞;   2^∞ = ∞;   (1/2)^∞ = 0;   0^5 = 0;   5^0 = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The key idea behind all indeterminate forms is that the apparent form does NOT
reveal the final behavior of the limit. The functions involved and their rates
of growth or decay determine the actual answer.

THE SEVEN FORMS TO MEMORIZE

  0/0,  ∞/∞,  0·∞,  ∞−∞,  0⁰,  1^∞,  ∞⁰.

For example:

  0/0 could lead to 0, 1, 2, ∞, −∞, or no limit.
  1^∞ does not automatically equal 1 (it often equals e or e^L).
  ∞−∞ does not automatically equal 0 (it can equal anything).
  0·∞ does not automatically equal 0 (it can equal anything).
  0⁰ and ∞⁰ often equal 1, but this requires verification.
  ∞/∞ does not automatically equal 1 (it can equal anything).

THE ORGANIZING PRINCIPLE

  - FIRST FOUR FORMS (0/0, ∞/∞, 0·∞, ∞−∞): REWRITE ALGEBRAICALLY
    into a single quotient of the form 0/0 or ∞/∞. Then apply L'Hôpital's Rule
    or simplify further.

  - LAST THREE FORMS (0⁰, 1^∞, ∞⁰): USE LOGARITHMS
    to convert the power into a product, then into a quotient of the form
    0/0 or ∞/∞, then apply L'Hôpital, then EXPONENTIATE.

THE STEP-BY-STEP STRATEGY

  1. Substitute directly.
  2. If ordinary number → done.
  3. Identify the form:
       0/0 or ∞/∞ → L'Hôpital or simplify.
       0·∞ → rewrite as quotient → L'Hôpital.
       ∞−∞ → combine/rationalize → L'Hôpital.
       0⁰, 1^∞, ∞⁰ → log → 0·∞ → quotient → L'Hôpital → exponentiate.
  4. Verify: check sign, exponentiation, hypotheses.

THE BIG IDEA

  An indeterminate form is a COMPETITION between two tendencies. The form
  tells you the competition exists; the limit tells you who wins. To find the
  limit, you must EXPOSE the competition by factoring, by rewriting as a
  quotient, by combining fractions, or by taking logarithms so that the
  comparison between the competing tendencies can be made explicit.

EASY WAY TO REMEMBER

  The seven indeterminate forms are 0/0, ∞/∞, 0·∞, ∞−∞, 0⁰, 1^∞, and ∞⁰.
  For the first four, rewrite algebraically to get 0/0 or ∞/∞.
  For the last three, take logarithms (ln y = g ln f), then rewrite as 0/0 or
  ∞/∞, then apply L'Hôpital, then exponentiate to recover e^L.
  An indeterminate form is NOT an answer. It is a signal that you need another
  technique to determine the actual limit.
`,
  examples: [
    "lim_{x→∞} x²/x = ∞ (∞/∞, numerator grows faster)",
    "lim_{x→∞} (3x² + 2x − 1)/(x² + 5) = 3 (∞/∞, divide by dominant term)",
    "lim_{x→∞} (2x + 3)/(x² + 1) = 0 (∞/∞, denominator grows faster)",
    "lim_{x→∞} x²/eˣ = 0 (∞/∞, exponential beats polynomial)",
    "lim_{x→∞} (ln x)/x = 0 (∞/∞, polynomial beats logarithm)",
    "lim_{x→0⁺} x ln x = 0 (0·∞, rewrite as ln x/(1/x))",
    "lim_{x→0⁺} x² ln x = 0 (0·∞, rewrite as ln x/(1/x²))",
    "lim_{x→∞} x e^(−x) = 0 (∞·0, rewrite as x/eˣ)",
    "lim_{x→∞} (√(x² + x) − x) = 1/2 (∞−∞, rationalize)",
    "lim_{x→∞} (√(x² + 1) − x) = 0 (∞−∞, rationalize)",
    "lim_{x→∞} (√(x² + 3x) − x) = 3/2 (∞−∞, rationalize)",
    "lim_{x→0⁺} (1/x − 1/sin x) = 0 (∞−∞, common denominator)",
    "lim_{x→0} (1/x − 1/(eˣ − 1)) = 1/2 (∞−∞, common denominator)",
    "lim_{x→∞} (x − ln x) = ∞ (∞−∞, polynomial beats log)",
    "lim_{x→∞} (ln x − ln(x + 1)) = 0 (∞−∞, combine logs)",
    "lim_{x→0⁺} xˣ = 1 (0⁰, log gives 0, exponentiate)",
    "lim_{x→0⁺} (sin x)ˣ = 1 (0⁰, log gives 0, exponentiate)",
    "lim_{x→0⁺} x^(1/ln x) = e (0⁰, log simplifies to 1)",
    "lim_{x→∞} (1 + 1/x)ˣ = e (1^∞, log gives 1, exponentiate)",
    "lim_{x→0} (1 + x)^(1/x) = e (1^∞, log gives 1)",
    "lim_{x→∞} (1 + 2/x)ˣ = e² (1^∞, log gives 2)",
    "lim_{x→∞} (1 + 3/x)^(2x) = e⁶ (1^∞, log gives 6)",
    "lim_{x→0} (1 + 2x)^(3/x) = e⁶ (1^∞, log gives 6)",
    "lim_{x→0} (cos x)^(1/x²) = e^(−1/2) (1^∞, log gives −1/2)",
    "lim_{x→∞} (x/(x + 1))ˣ = 1/e (1^∞, log gives −1)",
    "lim_{x→∞} x^(1/x) = 1 (∞⁰, log gives 0, exponentiate)",
    "lim_{x→∞} (2x)^(1/x) = 1 (∞⁰, log gives 0)",
    "lim_{x→∞} (ln x)^(1/x) = 1 (∞⁰, log gives 0)",
    "lim_{x→∞} (eˣ)^(1/x) = e (∞⁰, log gives 1, base and exponent coupled)",
    "5/0⁺ = +∞ (determinate, not indeterminate)",
    "5/∞ = 0 (determinate, not indeterminate)",
    "0^5 = 0, 5^0 = 1, 2^∞ = ∞, (1/2)^∞ = 0 (all determinate)",
    "Growth hierarchy: ln x ≪ x^ε ≪ x ≪ x² ≪ eˣ ≪ x!",
    "Logarithm method: y = f^g, ln y = g ln f, L = lim(g ln f), answer = e^L",
    "All seven forms reduce to 0/0 or ∞/∞ via rewriting or logarithms",
  ],
};

export default topic;