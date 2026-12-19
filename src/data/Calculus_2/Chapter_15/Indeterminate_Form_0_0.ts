// filename: IndeterminateForm00.ts

const topic = {
  id: "indeterminate-form-00",
  title: "Indeterminate Form (0/0)",
  summary:
    "An expanded, self-contained guide to the indeterminate form 0/0 in limits. It develops what 0/0 means, why it is indeterminate, the difference between indeterminate and undefined, the full toolkit for resolving it (factoring, difference of squares, difference of cubes, rationalization, trigonometric identities, the fundamental trig limits, L'Hôpital's Rule with its hypotheses, repeated application, series methods, and algebraic substitution), the relationship between 0/0 and the derivative, one-sided limits, a table of common 0/0 limits, a step-by-step strategy, worked examples for every technique, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
The indeterminate form 0/0 is the single most common special case encountered
when evaluating limits in calculus. It occurs when direct substitution of the
limiting value into a quotient produces:

  0/0.

This is NOT an answer. It is a signal that the limit cannot be read off by
substitution and that further work algebraic, trigonometric, or calculus-based is required to discover what the function actually approaches.

The expression 0/0 does not mean the limit is zero. It does not mean the limit
is one. It does not mean the limit fails to exist. It means: the information
available from substitution is insufficient, and the true behavior of the
quotient near the point must be investigated by other means.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the intuitive notion of a limit: lim_{x→a} f(x) is the value f(x) approaches
    as x approaches a, whether or not f(a) itself is defined;
  - direct substitution: the first attempt at every limit, obtained by plugging
    x = a into the expression;
  - one-sided limits lim_{x→a⁺} and lim_{x→a⁻} and the fact that the two-sided
    limit exists iff both one-sided limits exist and are equal;
  - the algebra of polynomials: expansion, factoring, and the standard
    factorization identities (difference of squares, difference of cubes);
  - rational expressions and the cancellation of common factors;
  - the conjugate of a binomial expression such as √(x + 1) + 1;
  - basic trigonometric identities: sin²x + cos²x = 1, 1 − cos x = 2 sin²(x/2),
    the double-angle formulas;
  - the fundamental trigonometric limit lim_{x→0} sin x / x = 1;
  - the derivatives of the elementary functions (needed for L'Hôpital's Rule):
    powers, sin, cos, tan, eˣ, ln x;
  - the concept of an undefined expression (such as 5/0) and the distinction
    between "undefined" and "indeterminate."

The single most important prerequisite is fluency with FACTORING and with
DIRECT SUBSTITUTION. Almost every 0/0 limit is resolved by recognizing a common
factor that causes both numerator and denominator to vanish at the point, and
then cancelling it. L'Hôpital's Rule is a powerful fallback, but factoring and
algebraic simplification come first.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT DOES 0/0 MEAN?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we want to evaluate:

  lim_{x→a} f(x)/g(x).

If direct substitution gives:

  f(a)/g(a) = 0/0,

then the expression has an INDETERMINATE FORM.

THE WORD "INDETERMINATE"

  "Indeterminate" means: the form alone does not determine the value of the
  limit. It tells us that the numerator and denominator are BOTH vanishing at
  x = a, so their ratio at x = a is 0/0, and the true limit depends on HOW
  FAST each one vanishes.

THE MECHANISM

  When f(a) = 0 and g(a) = 0, both numerator and denominator have (x − a) as a
  factor:

    f(x) = (x − a) · F(x),
    g(x) = (x − a) · G(x),

  for some functions F and G that are generally nonzero at a. Then for x ≠ a:

    f(x)/g(x) = F(x)/G(x),

  and the limit as x → a is F(a)/G(a) a number that depends on the residual
  ratio F(a)/G(a), not on the fact that both original functions vanished.

  In other words: 0/0 is a CANCELLATION problem. The common factor (x − a) is
  present in both numerator and denominator and must be removed before the
  limit can be read off.

EXAMPLE

  lim_{x→1} (x² − 1)/(x − 1).

  Direct substitution:

    (1² − 1)/(1 − 1) = 0/0.

  At this point we cannot conclude anything about the limit. We must factor:

    x² − 1 = (x − 1)(x + 1).

  Then for x ≠ 1:

    (x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1.

  And now substitution works:

    lim_{x→1} (x + 1) = 2.

  The limit is 2. The original expression is undefined at x = 1, but its limit
  as x → 1 is 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY IS 0/0 INDETERMINATE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To see why 0/0 cannot have a single assigned value, consider three expressions
that all give 0/0 by direct substitution but that have completely different
limits.

EXAMPLE A: RATIO 1

  lim_{x→0} x/x.

  Direct substitution: 0/0.

  For x ≠ 0, x/x = 1, so:

    lim_{x→0} x/x = 1.

  The limit is 1.

EXAMPLE B: RATIO 0

  lim_{x→0} x²/x.

  Direct substitution: 0/0.

  For x ≠ 0, x²/x = x, so:

    lim_{x→0} x²/x = lim_{x→0} x = 0.

  The limit is 0.

EXAMPLE C: DIVERGENT

  lim_{x→0} x/x².

  Direct substitution: 0/0.

  For x ≠ 0, x/x² = 1/x. As x → 0⁺, 1/x → +∞; as x → 0⁻, 1/x → −∞.

  The two-sided limit does not exist. The one-sided limits are +∞ and −∞.

THE CONCLUSION

  The same initial form 0/0 can lead to:

    1,   0,   +∞,   −∞,   or   no limit at all.

  There is no rule that assigns a single value to 0/0 because there is no
  single value consistent with all these cases. The form 0/0 is genuinely
  indeterminate: it carries no numerical information by itself.

THE CONTRAST WITH DETERMINATE FORMS

  Some forms ARE determinate: they always produce the same kind of answer.

    0/5  = 0                (numerator zero, denominator nonzero: zero)
    5/0  = undefined        (or ±∞; the sign depends on approach)
    0 · 5 = 0               (zero times finite: zero)
    5/∞  = 0                (finite over infinite: zero)

  But:

    0/0,  ∞/∞,  0·∞,  ∞ − ∞,  0⁰,  1^∞,  ∞⁰

  are the seven classical indeterminate forms. Each one requires further
  analysis to assign a limit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. INDETERMINATE VS. UNDEFINED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These two words are often confused. They are different.

UNDEFINED EXPRESSION

  An expression is UNDEFINED if the arithmetic itself cannot be carried out.
  For example:

    5/0        is undefined.
    √(−1)      is undefined over the reals.
    ln(0)      is undefined.

  An undefined expression has no value. Period.

INDETERMINATE FORM

  An INDETERMINATE FORM is a pattern that arises during the evaluation of a
  LIMIT. The pattern tells you that direct substitution has produced something
  like 0/0, ∞/∞, or 0·∞, and that the limit must be found by other methods.

  An indeterminate form is NOT undefined; it is a puzzle. The limit itself may
  well exist and may well equal a finite number.

THE RELATIONSHIP

  Consider:

    lim_{x→1} (x² − 1)/(x − 1).

  The expression (x² − 1)/(x − 1) is UNDEFINED at x = 1, because substituting
  x = 1 gives 0/0, which is not a number.

  But the LIMIT as x → 1 exists and equals 2, because for all x ≠ 1 the
  expression simplifies to x + 1, which approaches 2 as x → 1.

  So:
    - the function is undefined at x = 1;
    - the limit as x → 1 exists and is 2;
    - the form 0/0 at x = 1 is what tells us the function is undefined there
      AND is what tells us to look more carefully for the limit.

A SHARP DISTINCTION

  "Undefined" is a property of a value (an expression at a point).

  "Indeterminate" is a property of a form (a pattern in a limit computation).

  The same 0/0 that makes a function undefined at a point ALSO tells you that
  the limit may still exist. Finding that limit is the whole point of this topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE THREE-STEP DIAGNOSTIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Whenever a limit looks like 0/0, run this diagnostic before choosing a method.

STEP 1: VERIFY THE FORM

  Actually substitute x = a into the numerator and denominator separately:

    numerator   f(a) = ?
    denominator g(a) = ?

  Confirm that BOTH equal zero. Do not assume it. A limit that "looks like"
  0/0 may be 0/(nonzero) = 0 (determinate!) or (nonzero)/0 = undefined.

  EXAMPLE OF A FALSE ALARM:

    lim_{x→1} (x − 1)/(x + 1).

    Direct substitution: (1 − 1)/(1 + 1) = 0/2 = 0. This is DETERMINATE,
    not 0/0. The limit is 0. Do not invoke any indeterminate-form technique.

STEP 2: LOOK FOR A COMMON FACTOR

  If both numerator and denominator vanish at x = a, then (x − a) divides both.
  Try to factor (x − a) out of each and cancel it:

    f(x) = (x − a) · F(x),
    g(x) = (x − a) · G(x),

  giving f(x)/g(x) = F(x)/G(x) for x ≠ a.

  This is the most common and most elementary resolution.

STEP 3: CHOOSE A METHOD

  If factoring suffices, use it. If a square root is present, rationalize. If
  trigonometric functions appear, look for a fundamental trig limit. If
  factoring is hard or impossible, use L'Hôpital's Rule (subject to its
  hypotheses). If the limit still resists, try series expansion or a
  substitution to transform the form.

THE ORDER OF PREFERENCE

  1. Factoring (fastest, most reliable when it applies).
  2. Algebraic identities (difference of squares, difference of cubes).
  3. Rationalization (when square roots appear).
  4. Trigonometric identities + fundamental trig limits.
  5. L'Hôpital's Rule (when algebraic methods fail or are awkward).
  6. Series expansion (for the very hardest cases).
  7. Substitution to transform 0/0 into a known form.

  L'Hôpital's Rule is LAST, not first. It is powerful but it can fail
  (hypotheses unmet) and it can loop (repeated 0/0 with no progress). Algebraic
  simplification is usually faster and more transparent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. METHOD 1: FACTORING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The first and most important technique. If both numerator and denominator
vanish at x = a, then (x − a) divides both.

WORKED EXAMPLE 5.1

  lim_{x→1} (x² − 1)/(x − 1).

  Step 1: substitution gives 0/0.
  Step 2: factor the numerator: x² − 1 = (x − 1)(x + 1).
  Step 3: cancel: (x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1 for x ≠ 1.
  Step 4: substitute: lim_{x→1} (x + 1) = 1 + 1 = 2.

  Answer: 2.

WORKED EXAMPLE 5.2

  lim_{x→2} (x² − 4)/(x − 2).

  Substitution: (4 − 4)/(2 − 2) = 0/0.

  Factor: x² − 4 = (x − 2)(x + 2).

  Cancel: (x² − 4)/(x − 2) = x + 2 for x ≠ 2.

  Limit: lim_{x→2} (x + 2) = 4.

  Answer: 4.

WORKED EXAMPLE 5.3

  lim_{x→3} (x² − 5x + 6)/(x − 3).

  Substitution: (9 − 15 + 6)/(3 − 3) = 0/0.

  Factor the numerator: x² − 5x + 6 = (x − 2)(x − 3).

  Cancel: (x² − 5x + 6)/(x − 3) = x − 2 for x ≠ 3.

  Limit: lim_{x→3} (x − 2) = 1.

  Answer: 1.

WORKED EXAMPLE 5.4 (A HIGHER-DEGREE CASE)

  lim_{x→1} (x³ − x² − x + 1)/(x² − 1).

  Substitution: (1 − 1 − 1 + 1)/(1 − 1) = 0/0.

  Factor numerator by grouping: x³ − x² − x + 1 = x²(x − 1) − (x − 1)
    = (x − 1)(x² − 1) = (x − 1)(x − 1)(x + 1) = (x − 1)²(x + 1).

  Factor denominator: x² − 1 = (x − 1)(x + 1).

  Cancel: the ratio becomes (x − 1)²(x + 1)/[(x − 1)(x + 1)] = (x − 1) for
  x ≠ 1 and x ≠ −1 (the second factor cancels and the first cancels one power).

  Limit: lim_{x→1} (x − 1) = 0.

  Answer: 0.

THE GENERAL FACTORING PATTERN

  If P(a) = 0 for a polynomial P, then (x − a) divides P(x). This is the
  Factor Theorem. Finding the quotient P(x)/(x − a) can be done by polynomial
  long division or synthetic division, but in practice the given problems are
  designed to factor by inspection using the standard identities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. METHOD 2: STANDARD FACTORIZATION IDENTITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Three identities appear constantly in 0/0 problems.

DIFFERENCE OF SQUARES

  a² − b² = (a − b)(a + b).

  Used when the numerator or denominator is a difference of two squares.
  Example: x² − 9 = (x − 3)(x + 3); 4x² − 25 = (2x − 5)(2x + 5);
  x⁴ − 1 = (x² − 1)(x² + 1) = (x − 1)(x + 1)(x² + 1).

DIFFERENCE OF CUBES

  a³ − b³ = (a − b)(a² + ab + b²).

  Used when the numerator or denominator is a difference of two cubes.
  Example: x³ − 8 = (x − 2)(x² + 2x + 4); 27x³ − 1 = (3x − 1)(9x² + 3x + 1).

SUM OF CUBES

  a³ + b³ = (a + b)(a² − ab + b²).

  Example: x³ + 8 = (x + 2)(x² − 2x + 4); 27x³ + 1 = (3x + 1)(9x² − 3x + 1).

WORKED EXAMPLE 6.1 (DIFFERENCE OF CUBES)

  lim_{x→2} (x³ − 8)/(x − 2).

  Substitution: (8 − 8)/(2 − 2) = 0/0.

  Factor: x³ − 8 = (x − 2)(x² + 2x + 4).

  Cancel: (x³ − 8)/(x − 2) = x² + 2x + 4 for x ≠ 2.

  Limit: lim_{x→2} (x² + 2x + 4) = 4 + 4 + 4 = 12.

  Answer: 12.

WORKED EXAMPLE 6.2 (SUM OF CUBES)

  lim_{x→−2} (x³ + 8)/(x + 2).

  Substitution: (−8 + 8)/(−2 + 2) = 0/0.

  Factor: x³ + 8 = (x + 2)(x² − 2x + 4).

  Cancel: (x³ + 8)/(x + 2) = x² − 2x + 4 for x ≠ −2.

  Limit: lim_{x→−2} (x² − 2x + 4) = 4 + 4 + 4 = 12.

  Answer: 12.

WORKED EXAMPLE 6.3 (DIFFERENCE OF FOURTH POWERS)

  lim_{x→1} (x⁴ − 1)/(x − 1).

  Substitution: 0/0.

  Factor: x⁴ − 1 = (x² − 1)(x² + 1) = (x − 1)(x + 1)(x² + 1).

  Cancel: (x⁴ − 1)/(x − 1) = (x + 1)(x² + 1) for x ≠ 1.

  Limit: (1 + 1)(1 + 1) = 4.

  Answer: 4.

THE GENERAL POWER RULE (USEFUL SHORTCUT)

  For any positive integer n and any real a:

    lim_{x→a} (xⁿ − aⁿ)/(x − a) = n·a^(n−1).

  This is the derivative of xⁿ at x = a, viewed as a limit. It is a fast way
  to read off answers like the ones above without factoring.

  Check: lim_{x→2} (x³ − 8)/(x − 2) = 3·2² = 12. ✓

  Check: lim_{x→1} (x⁴ − 1)/(x − 1) = 4·1³ = 4. ✓

  This is the first appearance of the deep connection between 0/0 limits and
  derivatives (Section 13).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. METHOD 3: RATIONALIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a square root causes the 0/0 form, multiplying numerator and denominator
by the CONJUGATE removes the root and usually exposes a common factor.

THE CONJUGATE IDEA

  The conjugate of √(x + 1) − 1 is √(x + 1) + 1. Multiplying them produces a
  difference of squares:

    (√(x + 1) − 1)(√(x + 1) + 1) = (x + 1) − 1 = x.

  The square root disappears and the resulting numerator can be cancelled
  against the denominator.

WORKED EXAMPLE 7.1

  lim_{x→0} (√(x + 1) − 1)/x.

  Step 1: substitution gives (√1 − 1)/0 = 0/0.

  Step 2: multiply numerator and denominator by the conjugate:

    (√(x + 1) − 1)/x · (√(x + 1) + 1)/(√(x + 1) + 1).

  Step 3: simplify the numerator using (a − b)(a + b) = a² − b²:

    numerator = (x + 1) − 1 = x.

  So the expression becomes:

    x / [x(√(x + 1) + 1)].

  Step 4: cancel x (valid for x ≠ 0):

    1 / (√(x + 1) + 1).

  Step 5: substitute x = 0:

    1 / (√1 + 1) = 1/2.

  Answer: 1/2.

WORKED EXAMPLE 7.2

  lim_{x→0} (√(4 + x) − 2)/x.

  Substitution: (√4 − 2)/0 = 0/0.

  Multiply by conjugate (√(4 + x) + 2):

    (√(4 + x) − 2)(√(4 + x) + 2) / [x(√(4 + x) + 2)]
    = [(4 + x) − 4] / [x(√(4 + x) + 2)]
    = x / [x(√(4 + x) + 2)]
    = 1 / (√(4 + x) + 2).

  Substitute x = 0:

    1 / (2 + 2) = 1/4.

  Answer: 1/4.

WORKED EXAMPLE 7.3 (TWO ROOTS)

  lim_{x→0} (√(1 + x) − √(1 − x))/x.

  Substitution: (1 − 1)/0 = 0/0.

  Multiply by the conjugate √(1 + x) + √(1 − x):

    numerator = (1 + x) − (1 − x) = 2x,
    denominator = x(√(1 + x) + √(1 − x)).

  Cancel x:

    2 / (√(1 + x) + √(1 − x)).

  Substitute x = 0:

    2 / (1 + 1) = 1.

  Answer: 1.

WORKED EXAMPLE 7.4 (CUBE ROOT)

  lim_{x→0} (∛(1 + x) − 1)/x.

  Substitution: 0/0. Here the conjugate trick needs the cube-root identity:

    a³ − b³ = (a − b)(a² + ab + b²).

  Take a = ∛(1 + x), b = 1. Then a³ − b³ = (1 + x) − 1 = x.

  Multiply numerator and denominator by (a² + ab + b²):

    (a − b)(a² + ab + b²) / [x(a² + ab + b²)] = x / [x(a² + ab + b²)]
    = 1 / (a² + ab + b²).

  As x → 0, a → 1 and b = 1, so the denominator tends to 1 + 1 + 1 = 3.

  Answer: 1/3.

THE GENERAL PATTERN FOR n-TH ROOTS

  For a positive integer n:

    lim_{x→0} (ⁿ√(1 + x) − 1)/x = 1/n.

  This is the derivative of x^(1/n) at x = 1, viewed as a limit (Section 13).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. METHOD 4: TRIGONOMETRIC IDENTITIES AND FUNDAMENTAL LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Trigonometric 0/0 limits are handled by manipulating them into the fundamental
trigonometric limit or by using trigonometric identities.

THE FUNDAMENTAL TRIGONOMETRIC LIMIT

  lim_{x→0} sin x / x = 1.

  This is the cornerstone of every trigonometric limit. It says that near 0,
  sin x behaves like x. The same limit holds with any nonzero constant multiple:

    lim_{x→0} sin(kx)/(kx) = 1     (for any k ≠ 0).

  A useful companion:

    lim_{x→0} (1 − cos x)/x = 0     (since 1 − cos x ~ x²/2).

WORKED EXAMPLE 8.1

  lim_{x→0} sin(3x)/x.

  Substitution: sin 0/0 = 0/0.

  Multiply and divide by 3:

    sin(3x)/x = 3 · sin(3x)/(3x).

  Let u = 3x. As x → 0, u → 0, so:

    lim_{x→0} sin(3x)/(3x) = lim_{u→0} sin u / u = 1.

  Therefore:

    3 · 1 = 3.

  Answer: 3.

WORKED EXAMPLE 8.2

  lim_{x→0} sin(5x)/sin(2x).

  Substitution: 0/0.

  Multiply and divide by the appropriate factors:

    sin(5x)/sin(2x) = [sin(5x)/(5x)] · [2x/sin(2x)] · (5/2).

  Each bracketed factor tends to 1. So the limit is 5/2.

  Answer: 5/2.

WORKED EXAMPLE 8.3

  lim_{x→0} (1 − cos x)/x².

  Substitution: 0/0.

  Use the identity:

    1 − cos x = 2 sin²(x/2).

  Then:

    (1 − cos x)/x² = 2 sin²(x/2)/x².

  Rewrite:

    = (1/2) · [sin(x/2)/(x/2)]².

  As x → 0, sin(x/2)/(x/2) → 1, so the limit is:

    (1/2)(1)² = 1/2.

  Answer: 1/2.

WORKED EXAMPLE 8.4

  lim_{x→0} tan x / x.

  Substitution: 0/0.

  Write tan x = sin x / cos x:

    tan x / x = (sin x / x) · (1 / cos x).

  As x → 0, sin x / x → 1 and 1/cos x → 1, so the limit is 1.

  Answer: 1.

WORKED EXAMPLE 8.5

  lim_{x→0} (sin x − x)/x³.

  Substitution: 0/0.

  This one resists algebraic manipulation. Options:

  - L'Hôpital's Rule, three times (Section 9 and 10):
      (sin x − x)/x³  →  (cos x − 1)/(3x²)  →  (−sin x)/(6x)  →  (−cos x)/6
      →  −1/6.
  - Taylor series: sin x = x − x³/6 + x⁵/120 − …, so sin x − x = −x³/6 + …,
    and dividing by x³ gives −1/6 + O(x²) → −1/6.

  Answer: −1/6.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. METHOD 5: L'HÔPITAL'S RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When algebraic simplification is awkward or impossible, L'Hôpital's Rule is the
standard calculus tool.

THE STATEMENT

  Suppose:

    lim_{x→a} f(x) = 0  and  lim_{x→a} g(x) = 0,

  that f and g are differentiable on an open interval containing a (except
  possibly at a itself), that g'(x) ≠ 0 near a (except possibly at a), and that:

    lim_{x→a} f'(x)/g'(x)

  exists (as a finite number, +∞, or −∞). Then:

    lim_{x→a} f(x)/g(x) = lim_{x→a} f'(x)/g'(x).

  The same statement holds for one-sided limits and for limits as x → ±∞
  (with the appropriate 0/0 or ∞/∞ form).

THE HYPOTHESES (DO NOT SKIP THEM)

  1. The limit must be 0/0 or ∞/∞ BEFORE differentiating. Applying L'Hôpital
     to a non-indeterminate form produces a wrong answer.
  2. Numerator and denominator must be differentiable near a.
  3. The derivative of the denominator must be nonzero near a (except at a).
  4. The limit of the ratio of derivatives must exist (or be ±∞) for the
     conclusion to follow. If it does not exist, L'Hôpital gives no information
     (though the original limit might still exist by other methods).

WHY IT WORKS (SKETCH)

  The 0/0 form means f(x) = (x − a) F(x) and g(x) = (x − a) G(x) for continuous
  F, G with F(a) = f'(a) and G(a) = g'(a). Then:

    f(x)/g(x) = F(x)/G(x) → F(a)/G(a) = f'(a)/g'(a)   as x → a.

  So L'Hôpital's Rule is, at bottom, the same cancellation-of-(x − a) argument
  as factoring, expressed in terms of derivatives. That is why it works.

WORKED EXAMPLE 9.1

  lim_{x→0} sin x / x.

  Form: 0/0. ✓

  Differentiate numerator and denominator:

    d/dx (sin x) = cos x,     d/dx (x) = 1.

  Limit:

    lim_{x→0} cos x / 1 = cos 0 = 1.

  Answer: 1. ✓

WORKED EXAMPLE 9.2

  lim_{x→0} (eˣ − 1)/x.

  Form: 0/0. ✓

  Differentiate:

    d/dx (eˣ − 1) = eˣ,     d/dx (x) = 1.

  Limit:

    lim_{x→0} eˣ/1 = 1.

  Answer: 1. ✓

WORKED EXAMPLE 9.3

  lim_{x→0} ln(1 + x)/x.

  Form: 0/0. ✓

  Differentiate:

    d/dx ln(1 + x) = 1/(1 + x),     d/dx (x) = 1.

  Limit:

    lim_{x→0} 1/(1 + x) = 1.

  Answer: 1. ✓

WORKED EXAMPLE 9.4

  lim_{x→1} (x² − 1)/(x − 1).

  Form: 0/0. ✓

  Differentiate:

    d/dx (x² − 1) = 2x,     d/dx (x − 1) = 1.

  Limit:

    lim_{x→1} 2x = 2.

  Answer: 2. ✓ (Matches the factoring result.)

WORKED EXAMPLE 9.5 (WHEN L'HÔPITAL FAILS)

  lim_{x→∞} (x + sin x)/x.

  This is not a 0/0 form (it is ∞/∞). L'Hôpital gives:

    (1 + cos x)/1,

  whose limit as x → ∞ does not exist. But the original limit DOES exist:

    (x + sin x)/x = 1 + sin x / x → 1 + 0 = 1.

  The lesson: when the derivative ratio has no limit, L'Hôpital gives no
  conclusion, but the original limit may still exist. Always check whether the
  derivative ratio behaves better than the original before committing to
  L'Hôpital.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. REPEATED APPLICATION OF L'HÔPITAL'S RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Often one application of L'Hôpital leaves another 0/0 form. In that case,
apply the rule again provided the hypotheses still hold.

THE PATTERN

  If:

    lim f/g   is 0/0  →  lim f'/g'   is still 0/0  →  lim f''/g''  is defined,

  then the original limit equals the final limit, provided each step meets the
  hypotheses.

WORKED EXAMPLE 10.1

  lim_{x→0} (eˣ − 1 − x)/x².

  Form: (1 − 1 − 0)/0 = 0/0. ✓

  First application:

    numerator'   = eˣ − 1,
    denominator' = 2x.

    Form at x = 0: (1 − 1)/0 = 0/0. ✓

  Second application:

    numerator'   = eˣ,
    denominator' = 2.

    Form at x = 0: 1/2. ✓

  Answer: 1/2.

WORKED EXAMPLE 10.2

  lim_{x→0} (sin x − x)/x³.

  Form: 0/0. ✓

  First: (cos x − 1)/(3x²). Form at 0: 0/0. ✓
  Second: (−sin x)/(6x). Form at 0: 0/0. ✓
  Third: (−cos x)/6. At 0: −1/6. ✓

  Answer: −1/6.

WORKED EXAMPLE 10.3

  lim_{x→0} (1 − cos x)/x².

  Form: 0/0. ✓

  First: (sin x)/(2x). Form: 0/0. ✓
  Second: (cos x)/2. At 0: 1/2. ✓

  Answer: 1/2. ✓ (Matches the trigonometric-identity calculation.)

WORKED EXAMPLE 10.4 (WHEN NOT TO REPEAT)

  lim_{x→0} (x² sin(1/x))/x.

  Form: 0/0. ✓

  L'Hôpital would require differentiating x² sin(1/x), which gives
  2x sin(1/x) − cos(1/x), and the cos(1/x) term has no limit at 0. So L'Hôpital
  fails.

  But the original limit is easy by direct simplification:

    x² sin(1/x)/x = x sin(1/x).

  Since |sin(1/x)| ≤ 1, we have |x sin(1/x)| ≤ |x| → 0, so by the Squeeze
  Theorem the limit is 0.

  Answer: 0.

  The lesson: L'Hôpital is not always the right tool. If algebraic
  simplification works directly, use it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. METHOD 6: SERIES EXPANSION (THE HARD-CASE TOOL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For the hardest 0/0 limits, expand the functions in Taylor (or Maclaurin)
series around the point and read off the leading order. This often settles the
limit in one line.

THE STANDARD MACLAURIN EXPANSIONS (near x = 0)

  sin x     = x − x³/6 + x⁵/120 − …
  cos x     = 1 − x²/2 + x⁴/24 − …
  eˣ        = 1 + x + x²/2 + x³/6 + …
  ln(1 + x) = x − x²/2 + x³/3 − …
  (1 + x)^α = 1 + αx + α(α − 1)x²/2 + …
  tan x     = x + x³/3 + …

THE PROCEDURE

  1. Substitute the series for each non-polynomial factor.
  2. Keep enough terms to expose the first non-cancelling power in both
     numerator and denominator.
  3. Divide and take the limit (all higher-order terms vanish as x → 0).

WORKED EXAMPLE 11.1

  lim_{x→0} (sin x − x)/x³.

  sin x − x = (x − x³/6 + x⁵/120 − …) − x = −x³/6 + x⁵/120 − …

  Divide by x³:

    −1/6 + x²/120 − … → −1/6 as x → 0.

  Answer: −1/6. ✓ (Faster than L'Hôpital three times.)

WORKED EXAMPLE 11.2

  lim_{x→0} (eˣ − 1 − x)/x².

  eˣ − 1 − x = (1 + x + x²/2 + x³/6 + …) − 1 − x = x²/2 + x³/6 + …

  Divide by x²:

    1/2 + x/6 + … → 1/2.

  Answer: 1/2. ✓

WORKED EXAMPLE 11.3

  lim_{x→0} (tan x − sin x)/x³.

  tan x = x + x³/3 + …,   sin x = x − x³/6 + …

  tan x − sin x = (x + x³/3) − (x − x³/6) + … = x³/3 + x³/6 + … = x³/2 + …

  Divide by x³:

    1/2 + … → 1/2.

  Answer: 1/2.

  (Without series, this requires either two L'Hôpital steps or the clever
  identity tan x − sin x = sin x (1 − cos x)/cos x, followed by the
  fundamental limits.)

THE PRINCIPLE

  The leading non-cancelling term in the numerator, divided by the leading
  non-cancelling term in the denominator, gives the limit. Series expansion is
  the systematic way to find those leading terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. METHOD 7: SUBSTITUTION TO TRANSFORM THE FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sometimes a substitution converts an awkward 0/0 limit into a standard one.

WORKED EXAMPLE 12.1 (RECIPROCAL SUBSTITUTION FOR x → ∞)

  lim_{x→∞} x sin(1/x).

  As x → ∞, 1/x → 0, so the form is ∞ · 0, not 0/0. Rewrite as a 0/0:

    x sin(1/x) = sin(1/x)/(1/x).

  Let u = 1/x. As x → ∞, u → 0⁺. The limit becomes:

    lim_{u→0⁺} sin u / u = 1.

  Answer: 1.

WORKED EXAMPLE 12.2

  lim_{x→0} (√(1 + x) − 1)/(∛(1 + x) − 1).

  Form: 0/0.

  Substitute u = (1 + x)^(1/6), so 1 + x = u⁶ and x = u⁶ − 1. As x → 0,
  u → 1. Then:

    √(1 + x) = u³,     ∛(1 + x) = u².

  The limit becomes:

    lim_{u→1} (u³ − 1)/(u² − 1) = lim_{u→1} (u − 1)(u² + u + 1)/[(u − 1)(u + 1)]
    = lim_{u→1} (u² + u + 1)/(u + 1) = 3/2.

  Answer: 3/2.

WORKED EXAMPLE 12.3 (TRIG SUBSTITUTION)

  lim_{x→0} (1 − cos x)/x².

  Let u = x/2, so x = 2u and u → 0. Then:

    (1 − cos 2u)/(2u)² = (2 sin² u)/(4u²) = (1/2)(sin u/u)² → 1/2.

  Answer: 1/2. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE DEEP CONNECTION: 0/0 LIMITS ARE DERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every 0/0 limit of the form:

  lim_{x→a} (f(x) − f(a))/(x − a)

IS, by definition, the derivative f'(a). This is the conceptual root of the
whole topic.

THE DERIVATIVE AS A 0/0 LIMIT

  f'(a) = lim_{x→a} (f(x) − f(a))/(x − a).

  Direct substitution gives (f(a) − f(a))/(a − a) = 0/0. So the derivative
  itself is a 0/0 limit.

RECOGNIZING DERIVATIVE-FORM LIMITS

  Many 0/0 limits are derivatives in disguise. Identify f and a, then read off
  f'(a).

  EXAMPLES:

    lim_{x→a} (xⁿ − aⁿ)/(x − a) = n a^(n−1).     (f(x) = xⁿ, f'(a) = n a^(n−1).)

    lim_{x→0} sin x / x = 1.                       (f(x) = sin x, f'(0) = cos 0 = 1.)

    lim_{x→0} (eˣ − 1)/x = 1.                      (f(x) = eˣ, f'(0) = 1.)

    lim_{x→0} ln(1 + x)/x = 1.                     (f(x) = ln(1 + x), f'(0) = 1.)

    lim_{x→0} (1 + x)^(1/n) − 1)/x = 1/n.          (f(x) = (1 + x)^(1/n), f'(0) = 1/n.)

    lim_{x→a} (√x − √a)/(x − a) = 1/(2√a).         (f(x) = √x, f'(a) = 1/(2√a).)

  The list goes on. Recognizing the derivative form turns a 0/0 computation
  into a single derivative evaluation.

L'HÔPITAL'S RULE AS THE GENERALIZED DERIVATIVE FORM

  L'Hôpital's Rule says: for 0/0, lim f/g = lim f'/g'. In the special case
  g(x) = x − a, this becomes lim f(x)/(x − a) = lim f'(x), which is the
  definition of f'(a) when f(a) = 0. So L'Hôpital is a generalization of the
  derivative definition.

THE PRACTICAL PAYOFF

  Before grinding through algebra, ask: "Is this a derivative in disguise?"
  If the numerator is f(x) − f(a) and the denominator is x − a (or a constant
  multiple of it), the limit is a derivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. ONE-SIDED LIMITS AND THE 0/0 FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sometimes the two-sided limit fails to exist even after the 0/0 is resolved,
because the one-sided limits differ. Always check both sides when the form is
0/0 and the simplification involves an absolute value, a fractional power, or
a square root.

EXAMPLE 14.1

  lim_{x→0} |x|/x.

  Form: 0/0 at x = 0.

  For x > 0: |x|/x = 1.
  For x < 0: |x|/x = −1.

  The one-sided limits are 1 and −1, so the two-sided limit does not exist.

EXAMPLE 14.2

  lim_{x→0} √(x²)/x.

  Since √(x²) = |x|, this is the same as Example 14.1: the two-sided limit
  does not exist.

EXAMPLE 14.3

  lim_{x→0⁺} (√x)/x.

  Form: 0/0. Simplify: √x/x = 1/√x. As x → 0⁺, 1/√x → +∞.

  The one-sided limit is +∞ (does not exist as a finite number). The two-sided
  limit is also undefined, since the function is not real for x < 0.

THE RULE

  Whenever a 0/0 limit is simplified by cancelling a factor that changes sign
  (like |x| or √(x²)), check both sides. If the simplified expression gives
  different values from the left and right, the two-sided limit does not exist.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. TABLE OF COMMON 0/0 LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quick-reference table of standard 0/0 limits and their values.

  LIMIT                                    VALUE
  ───────────────────────────────────────  ────────────
  lim_{x→0} sin x / x                      1
  lim_{x→0} tan x / x                      1
  lim_{x→0} sin(kx)/x                      k
  lim_{x→0} sin(kx)/sin(mx)                k/m
  lim_{x→0} (1 − cos x)/x²                 1/2
  lim_{x→0} (1 − cos x)/x                  0
  lim_{x→0} (sin x − x)/x³                 −1/6
  lim_{x→0} (tan x − x)/x³                 1/3
  lim_{x→0} (x − sin x)/x³                 1/6
  lim_{x→0} (1 + x)^α − 1)/x               α
  lim_{x→0} (eˣ − 1)/x                     1
  lim_{x→0} (eˣ − 1 − x)/x²                1/2
  lim_{x→0} ln(1 + x)/x                    1
  lim_{x→0} (aˣ − 1)/x                     ln a
  lim_{x→0} (√(1 + x) − 1)/x               1/2
  lim_{x→0} (∛(1 + x) − 1)/x               1/3
  lim_{x→0} (√(1 + x) − √(1 − x))/x        1
  lim_{x→0} (x − a)/(x² − a²)              1/(2a)   (a ≠ 0)
  lim_{x→a} (xⁿ − aⁿ)/(x − a)              n a^(n−1)
  lim_{x→a} (√x − √a)/(x − a)              1/(2√a)  (a > 0)
  lim_{x→a} (1/x − 1/a)/(x − a)            −1/a²    (a ≠ 0)
  lim_{x→0} (x sin(1/x))/x                 0
  lim_{x→∞} x sin(1/x)                     1
  lim_{x→∞} x(√(x² + 1) − x)               1/2

THE PATTERN

  Almost every 0/0 limit reduces to:

    (i)  a cancellation of a common factor (x − a), or
    (ii) a fundamental limit such as sin u/u → 1 or (eᵘ − 1)/u → 1, or
    (iii) a derivative evaluation (Section 13).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE GENERAL STRATEGY (STEP BY STEP)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 1: SUBSTITUTE

  Evaluate the numerator and denominator separately at x = a:

    f(a) = ?,   g(a) = ?

STEP 2: CONFIRM THE FORM

  If both are zero, the form is 0/0. If not, the limit is determinate (or is
  another indeterminate form such as ∞/∞), and this guide's techniques do not
  directly apply.

STEP 3: LOOK FOR A COMMON FACTOR

  Since both numerator and denominator vanish at a, both contain (x − a).
  Factor it out:

    f(x) = (x − a) F(x),   g(x) = (x − a) G(x).

  Then f(x)/g(x) = F(x)/G(x) for x ≠ a.

STEP 4: CANCEL AND SUBSTITUTE

  Evaluate F(a)/G(a). If G(a) ≠ 0, this is the limit.

STEP 5: IF G(a) = 0 TOO, GO DEEPER

  Use standard identities:
    - difference of squares,
    - difference of cubes,
    - rationalization (conjugates),
    - trigonometric identities,
    - the fundamental trig limits.

STEP 6: IF ALGEBRAIC METHODS FAIL, TRY L'HÔPITAL

  Verify the hypotheses (0/0 form, differentiability, nonzero denominator
  derivative, existence of the derivative ratio). Differentiate numerator and
  denominator, and take the limit. Repeat if the form is still 0/0.

STEP 7: IF L'HÔPITAL LOOPS OR FAILS, TRY SERIES

  Expand each non-polynomial factor in a Taylor/Maclaurin series around a and
  read off the leading non-cancelling terms.

STEP 8: CHECK FOR ONE-SIDED ISSUES

  If the simplification involves |x|, √(x²), or a fractional power, check
  whether the one-sided limits agree. If they do not, the two-sided limit does
  not exist.

STEP 9: SANITY-CHECK

  - Is the answer a finite number, ±∞, or DNE?
  - Does the answer match the leading-order behavior near x = a?
  - If you used L'Hôpital, did the derivative ratio actually have a limit?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 17.1 (FACTORING)

  Evaluate lim_{x→1} (x² − 1)/(x − 1).

  Substitution: 0/0.
  Factor: x² − 1 = (x − 1)(x + 1).
  Cancel: x + 1.
  Limit: lim_{x→1} (x + 1) = 2.

  Answer: 2.

EXAMPLE 17.2 (RATIONALIZATION)

  Evaluate lim_{x→0} (√(x + 1) − 1)/x.

  Substitution: 0/0.
  Multiply by conjugate: [x]/[x(√(x + 1) + 1)] = 1/(√(x + 1) + 1).
  Limit: 1/(1 + 1) = 1/2.

  Answer: 1/2.

EXAMPLE 17.3 (DIFFERENCE OF CUBES)

  Evaluate lim_{x→2} (x³ − 8)/(x − 2).

  Substitution: 0/0.
  Factor: x³ − 8 = (x − 2)(x² + 2x + 4).
  Cancel: x² + 2x + 4.
  Limit: 4 + 4 + 4 = 12.

  Answer: 12.

EXAMPLE 17.4 (FUNDAMENTAL TRIG LIMIT)

  Evaluate lim_{x→0} sin(3x)/x.

  Rewrite: 3 · sin(3x)/(3x).
  Limit: 3 · 1 = 3.

  Answer: 3.

EXAMPLE 17.5 (TRIG IDENTITY)

  Evaluate lim_{x→0} (1 − cos x)/x².

  Identity: 1 − cos x = 2 sin²(x/2).
  Rewrite: (1/2)[sin(x/2)/(x/2)]² → 1/2.

  Answer: 1/2.

EXAMPLE 17.6 (L'HÔPITAL ONCE)

  Evaluate lim_{x→0} (eˣ − 1)/x.

  Form: 0/0.
  Differentiate: eˣ/1 → 1.

  Answer: 1.

EXAMPLE 17.7 (L'HÔPITAL TWICE)

  Evaluate lim_{x→0} (eˣ − 1 − x)/x².

  Form: 0/0.
  First: (eˣ − 1)/(2x) → 0/0.
  Second: eˣ/2 → 1/2.

  Answer: 1/2.

EXAMPLE 17.8 (L'HÔPITAL THREE TIMES)

  Evaluate lim_{x→0} (sin x − x)/x³.

  Form: 0/0.
  First: (cos x − 1)/(3x²) → 0/0.
  Second: (−sin x)/(6x) → 0/0.
  Third: (−cos x)/6 → −1/6.

  Answer: −1/6.

EXAMPLE 17.9 (DERIVATIVE IN DISGUISE)

  Evaluate lim_{x→4} (√x − 2)/(x − 4).

  Recognize f(x) = √x, a = 4, f'(a) = 1/(2√4) = 1/4.
  Alternatively, rationalize: multiply by (√x + 2)/(√x + 2), getting
  (x − 4)/[(x − 4)(√x + 2)] = 1/(√x + 2) → 1/4.

  Answer: 1/4.

EXAMPLE 17.10 (ONE-SIDED ISSUE)

  Evaluate lim_{x→0} |x|/x.

  Form: 0/0.
  Right: x/x = 1. Left: −x/x = −1.
  One-sided limits differ, so the two-sided limit DOES NOT EXIST.

EXAMPLE 17.11 (SQEUEZE THEOREM / ABSOLUTE BOUND)

  Evaluate lim_{x→0} x² sin(1/x).

  Form: 0 · bounded, which is 0 (determinate!).
  Since |sin(1/x)| ≤ 1, |x² sin(1/x)| ≤ x² → 0, so the limit is 0.

  Answer: 0.

  (Note: this is not actually 0/0; it is 0 · bounded, which is immediately 0.)

EXAMPLE 17.12 (SERIES)

  Evaluate lim_{x→0} (tan x − sin x)/x³.

  Series: tan x = x + x³/3 + …, sin x = x − x³/6 + ….
  Difference: x³/2 + ….
  Divide by x³: 1/2 + … → 1/2.

  Answer: 1/2.

EXAMPLE 17.13 (SUBSTITUTION FOR x → ∞)

  Evaluate lim_{x→∞} x(√(x² + 1) − x).

  Rewrite: x(√(x² + 1) − x) = x[(√(x² + 1) − x)(√(x² + 1) + x)]/(√(x² + 1) + x)
    = x[(x² + 1) − x²]/(√(x² + 1) + x)
    = x/(√(x² + 1) + x).

  Divide numerator and denominator by x:

    1/(√(1 + 1/x²) + 1) → 1/(1 + 1) = 1/2.

  Answer: 1/2.

EXAMPLE 17.14 (RECIPROCAL SUBSTITUTION)

  Evaluate lim_{x→0} (x sin x)/(1 − cos x).

  Form: 0/0.

  Use 1 − cos x = 2 sin²(x/2):

    x sin x/(1 − cos x) = x sin x/(2 sin²(x/2))
      = (x/2) · (sin x / sin²(x/2)).

  Rewrite sin x = 2 sin(x/2) cos(x/2):

    = (x/2) · [2 sin(x/2) cos(x/2)]/sin²(x/2)
      = (x/2) · [2 cos(x/2)]/sin(x/2)
      = x · cos(x/2)/sin(x/2)
      = [x/sin(x/2)] · cos(x/2).

  As x → 0: x/sin(x/2) = 2 · (x/2)/sin(x/2) → 2 · 1 = 2, and cos(x/2) → 1.

  Limit: 2 · 1 = 2.

  Answer: 2.

EXAMPLE 17.15 (LOGARITHMIC FORM)

  Evaluate lim_{x→0} ln(1 + 2x)/sin(3x).

  Form: 0/0.

  Rewrite:

    ln(1 + 2x)/sin(3x) = [ln(1 + 2x)/(2x)] · [(3x)/sin(3x)] · (2/3).

  Each bracket tends to 1. So the limit is 2/3.

  Answer: 2/3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMPARISON TABLE OF TECHNIQUES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  SITUATION                          USEFUL TECHNIQUE
  ─────────────────────────────────  ────────────────────────────────────────
  Polynomial numerator/denominator   Factor out (x − a)
  Difference of squares               a² − b² = (a − b)(a + b)
  Difference of cubes                 a³ − b³ = (a − b)(a² + ab + b²)
  Sum of cubes                        a³ + b³ = (a + b)(a² − ab + b²)
  Square root                         Multiply by conjugate
  Two square roots                    Multiply by sum of conjugates
  Cube root                           Use the cube-root identity
  Trig functions                      Fundamental limit sin x / x = 1
  1 − cos x                           Half-angle identity 2 sin²(x/2)
  sin(kx)/x                           Multiply and divide by k
  sin(kx)/sin(mx)                     Split into two fundamental limits
  Exponential eˣ                      (eˣ − 1)/x → 1
  Logarithm ln(1 + x)                 ln(1 + x)/x → 1
  Complicated or mixed                L'Hôpital's Rule
  Repeated 0/0                        Apply L'Hôpital again (if hypotheses hold)
  L'Hôpital loops or fails            Taylor/Maclaurin series expansion
  x → ∞ with 0 · ∞ form               Rewrite as 0/0 and use reciprocal
  Absolute value or √(x²)             Check one-sided limits separately
  Derivative in disguise              Identify f and a, read off f'(a)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. 0/0 VS. OTHER INDETERMINATE FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There are seven classical indeterminate forms. 0/0 is the most fundamental, and
many of the others can be reduced to it.

  THE SEVEN INDETERMINATE FORMS

    0/0,  ∞/∞,  0·∞,  ∞ − ∞,  0⁰,  1^∞,  ∞⁰.

  REDUCTION TO 0/0 (OR ∞/∞)

    - 0·∞: rewrite as 0/(1/∞) = 0/0, or as ∞/(1/0) = ∞/∞.
    - ∞ − ∞: combine over a common denominator, or rationalize, to get 0/0.
    - 0⁰: take ln, getting 0 · ln 0 = 0 · (−∞), then treat as 0·∞.
    - 1^∞: take ln, getting ∞ · ln 1 = ∞ · 0, then treat as 0·∞.
    - ∞⁰: take ln, getting 0 · ln ∞ = 0 · ∞, then treat as 0·∞.

  So the techniques for 0/0 (factoring, rationalizing, L'Hôpital) are the
  foundation on which ALL the other indeterminate forms are resolved.

THE RELATIONSHIP TO ∞/∞

  L'Hôpital's Rule applies to both 0/0 and ∞/∞. The 0/0 case is the
  prototypical one, and the derivative-based proof is cleanest there.

THIS GUIDE'S SCOPE

  This guide treats 0/0 directly. The other six forms are reduced to 0/0 (or
  ∞/∞) by the rewrites listed above, after which the methods of this guide
  apply.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WHY 0/0 DOES NOT EQUAL ZERO OR ONE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two frequent misconceptions need explicit correction.

MISCONCEPTION 1: "0/0 = 0"

  Wrong. Some 0/0 limits equal 0 (for example, lim_{x→0} x²/x = 0), but others
  equal 1 (lim_{x→0} x/x = 1), others equal 1/2 (lim_{x→0} (1 − cos x)/x² = 1/2),
  and others do not exist. There is no single value for 0/0.

  The correct statement: 0/0 is an indeterminate form. The value of the LIMIT
  must be determined case by case.

MISCONCEPTION 2: "0/0 = 1"

  Wrong. Sometimes 0/0 simplifies to 1 (x/x), but usually not (x²/x = 0,
  x/x² diverges). Again, no single value.

THE CORRECT STATEMENT

  In isolation, the symbol 0/0 has no value. It is an indeterminate form.

  In a limit, 0/0 tells you: "the numerator and denominator both vanish here;
  find the residual ratio by simplification, rationalization, series, or
  L'Hôpital."

  The value of the limit is then the value of that residual ratio. It could be
  any real number, +∞, −∞, or DNE, depending on the specific functions involved.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. CONCLUDING THE LIMIT IS ZERO BECAUSE THE FORM IS 0/0.
     The form 0/0 gives no numerical information. The limit must be found.

  2. FORGETTING TO CHECK WHETHER THE FORM IS ACTUALLY 0/0.
     A limit that "looks like" 0/0 may actually be 0/(nonzero) = 0 (determinate)
     or (nonzero)/0 = undefined. Always substitute into numerator and
     denominator separately to confirm.

  3. FACTORING INCORRECTLY.
     Check the factorization by multiplying back out. For example,
     x² − 5x + 6 = (x − 2)(x − 3), not (x − 1)(x − 6).

  4. CANCELLING TERMS THAT ARE NOT FACTORS.
     You may cancel (x − 1) because it is a FACTOR of both numerator and
     denominator. You may NOT cancel x from (x + 1)/(x + 2) that is a term,
     not a factor.

  5. FORGETTING TO CANCEL THE COMMON FACTOR FROM BOTH NUMERATOR AND
     DENOMINATOR.
     If (x − a) appears in the numerator, it must also appear in the denominator
     for the cancellation to be valid. Otherwise the factor remains.

  6. USING L'HÔPITAL WHEN THE FORM IS NOT 0/0 OR ∞/∞.
     Applying L'Hôpital to a finite-over-finite or nonzero-over-zero form
     produces a wrong answer. Verify the form first.

  7. DIFFERENTIATING ONLY ONE PART OF A PRODUCT OR QUOTIENT.
     If the numerator is a product, say x sin x, its derivative is
     sin x + x cos x (product rule), not just sin x.

  8. FORGETTING THE CHAIN RULE IN L'HÔPITAL.
     d/dx sin(3x) = 3 cos(3x), not cos(3x). d/dx e^(2x) = 2e^(2x), not e^(2x).

  9. STOPPING AFTER ONE L'HÔPITAL APPLICATION WHEN THE FORM IS STILL 0/0.
     If the new ratio is still 0/0, apply L'Hôpital again. Do not assume the
     answer is the value of the first derivative ratio.

  10. APPLYING L'HÔPITAL REPEATEDLY WITHOUT CHECKING EXISTENCE.
      If the derivative ratio has no limit (oscillates, for example), L'Hôpital
      gives no conclusion. The original limit may still exist by other methods.

  11. FORGETTING THE CONJUGATE ON BOTH NUMERATOR AND DENOMINATOR.
      When rationalizing, multiply both numerator and denominator by the
      conjugate. Multiplying only the numerator changes the value of the
      expression.

  12. MISCALCULATING THE CONJUGATE PRODUCT.
      (√(x + 1) − 1)(√(x + 1) + 1) = (x + 1) − 1 = x, not x + 1.

  13. FORGETTING THAT lim_{x→0} sin x / x = 1 REQUIRES THE SAME ARGUMENT IN
      NUMERATOR AND DENOMINATOR.
      sin(3x)/x is NOT 1; it is 3. The arguments must match: sin(3x)/(3x) → 1.

  14. MIS-APPLYING THE HALF-ANGLE IDENTITY.
      1 − cos x = 2 sin²(x/2), not sin²(x/2) alone. The factor 2 matters.

  15. FORGETTING TO CHECK ONE-SIDED LIMITS WHEN |x| OR √(x²) APPEARS.
      |x|/x has different one-sided limits (1 and −1), so the two-sided limit
      does not exist. Missing this leads to a wrong finite answer.

  16. ASSUMING THE LIMIT EXISTS WHEN IT DOES NOT.
      Some 0/0 limits genuinely fail to exist (|x|/x at 0, for example). The
      correct answer is "does not exist," not a number.

  17. CONFUSING 0/0 WITH UNDEFINED.
      0/0 is a form that arises in a limit; the function is undefined at the
      point, but the limit may exist. "Undefined" describes the expression,
      "indeterminate" describes the form.

  18. WRITING "= 0/0" AS A FINAL ANSWER.
      0/0 is a work-in-progress signal, not an answer. The final answer must
      be a number, ±∞, or DNE.

  19. FORGETTING TO SIMPLIFY BEFORE SUBSTITUTING.
      Substituting into the original expression before simplifying reproduces
      the 0/0 form. Simplification is the whole point.

  20. USING SERIES WITH TOO FEW TERMS.
      If the leading terms cancel, you must include enough terms to expose the
      first non-cancelling power. For (sin x − x)/x³, the x term cancels and
      the x³ term is the first non-cancelling one; you must include the x³
      term in the expansion.

  21. FORGETTING THE CONSTANT MULTIPLIER IN FUNDAMENTAL LIMITS.
      lim_{x→0} sin(5x)/(2x) = 5/2, not 1. The ratio of the arguments' slopes
      gives the constant.

  22. ASSUMING L'HÔPITAL IS ALWAYS FASTER.
      For (x² − 1)/(x − 1), factoring gives the answer in one step; L'Hôpital
      requires differentiation and gives the same answer. Factoring is
      usually faster when it applies.

  23. TREATING A LIMIT AS A VALUE OF THE FUNCTION.
      lim_{x→1} (x² − 1)/(x − 1) = 2 even though the function is undefined at
      x = 1. The limit is about behavior NEAR the point, not AT the point.

  24. FORGETTING THE DOMAIN WHEN A RADICAL IS PRESENT.
      √(x + 1) is only real for x ≥ −1, so a limit as x → 0 is fine, but a
      limit as x → −2 is not real-valued. Check that the limit point is in the
      domain (or is a boundary point approached from inside).

  25. MIXING UP THE LIMIT VARIABLE.
      In lim_{x→a}, the variable is x and the target is a. Do not confuse a
      with x, and do not substitute a into the wrong variable if the expression
      has several.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. lim_{x→1} (x² − 1)/(x − 1).
     Solution: factor x² − 1 = (x − 1)(x + 1), cancel, limit x + 1 → 2. ✓

  2. lim_{x→2} (x² − 4)/(x − 2).
     Solution: factor (x − 2)(x + 2), cancel, limit x + 2 → 4. ✓

  3. lim_{x→3} (x² − 9)/(x − 3).
     Solution: factor (x − 3)(x + 3), cancel, limit x + 3 → 6. ✓

  4. lim_{x→0} (x² + x)/x.
     Solution: factor x(x + 1)/x, cancel, limit x + 1 → 1. ✓

  5. lim_{x→0} (x³ − x)/x.
     Solution: factor x(x² − 1)/x, cancel, limit x² − 1 → −1. ✓

  6. lim_{x→1} (x³ − 1)/(x − 1).
     Solution: factor (x − 1)(x² + x + 1), cancel, limit x² + x + 1 → 3. ✓

  7. lim_{x→2} (x³ − 8)/(x − 2).
     Solution: factor (x − 2)(x² + 2x + 4), cancel, limit → 4 + 4 + 4 = 12. ✓

  8. lim_{x→−2} (x³ + 8)/(x + 2).
     Solution: factor (x + 2)(x² − 2x + 4), cancel, limit → 4 + 4 + 4 = 12. ✓

  9. lim_{x→1} (x⁴ − 1)/(x − 1).
     Solution: factor (x − 1)(x + 1)(x² + 1), cancel, limit → 2 · 2 = 4. ✓

  10. lim_{x→0} (√(x + 1) − 1)/x.
      Solution: conjugate; numerator becomes x; cancel x; 1/(√(x + 1) + 1)
      → 1/2. ✓

  11. lim_{x→0} (√(4 + x) − 2)/x.
      Solution: conjugate; numerator becomes x; cancel; 1/(√(4 + x) + 2)
      → 1/4. ✓

  12. lim_{x→0} (√(1 + x) − √(1 − x))/x.
      Solution: conjugate √(1 + x) + √(1 − x); numerator becomes 2x; cancel
      x; 2/(√(1 + x) + √(1 − x)) → 2/2 = 1. ✓

  13. lim_{x→4} (√x − 2)/(x − 4).
      Solution: conjugate √x + 2; numerator x − 4; cancel; 1/(√x + 2) → 1/4. ✓

  14. lim_{x→0} (∛(1 + x) − 1)/x.
      Solution: cube-root identity; 1/(a² + ab + b²) → 1/3. ✓

  15. lim_{x→0} sin(3x)/x.
      Solution: 3 sin(3x)/(3x) → 3. ✓

  16. lim_{x→0} sin(5x)/sin(2x).
      Solution: [sin(5x)/(5x)] · [2x/sin(2x)] · (5/2) → 5/2. ✓

  17. lim_{x→0} tan x / x.
      Solution: (sin x/x) · (1/cos x) → 1 · 1 = 1. ✓

  18. lim_{x→0} (1 − cos x)/x².
      Solution: 1 − cos x = 2 sin²(x/2); rewrite as (1/2)(sin(x/2)/(x/2))²
      → 1/2. ✓

  19. lim_{x→0} (1 − cos x)/x.
      Solution: multiply by (1 + cos x)/(1 + cos x): numerator becomes
      sin²x; expression sin²x/[x(1 + cos x)] = (sin x/x) · sin x/(1 + cos x)
      → 1 · 0/2 = 0. ✓

  20. lim_{x→0} sin x / (5x).
      Solution: (1/5)(sin x/x) → 1/5. ✓

  21. lim_{x→0} sin²x/x².
      Solution: (sin x/x)² → 1. ✓

  22. lim_{x→0} (eˣ − 1)/x.
      Solution: L'Hôpital: eˣ/1 → 1. ✓

  23. lim_{x→0} (e^(2x) − 1)/x.
      Solution: rewrite as 2(e^(2x) − 1)/(2x) → 2 · 1 = 2. ✓

  24. lim_{x→0} ln(1 + x)/x.
      Solution: L'Hôpital: 1/(1 + x) → 1. ✓

  25. lim_{x→0} ln(1 + 3x)/x.
      Solution: 3 ln(1 + 3x)/(3x) → 3 · 1 = 3. ✓

  26. lim_{x→0} (eˣ − 1 − x)/x².
      Solution: L'Hôpital twice: (eˣ − 1)/(2x) → eˣ/2 → 1/2. ✓

  27. lim_{x→0} (sin x − x)/x³.
      Solution: L'Hôpital three times: (cos x − 1)/(3x²) → (−sin x)/(6x) →
      (−cos x)/6 → −1/6. ✓

  28. lim_{x→0} (tan x − x)/x³.
      Solution: L'Hôpital: (sec²x − 1)/(3x²) = tan²x/(3x²) = (1/3)(tan x/x)²
      → 1/3. ✓

  29. lim_{x→0} (1 + x)^(1/2) − 1)/x.
      Solution: derivative of (1 + x)^(1/2) at 0 is 1/2. ✓

  30. lim_{x→0} (1 + x)^(1/3) − 1)/x.
      Solution: derivative of (1 + x)^(1/3) at 0 is 1/3. ✓

  31. lim_{x→0} (aˣ − 1)/x for a > 0.
      Solution: L'Hôpital: aˣ ln a / 1 → ln a. ✓

  32. lim_{x→4} (√x − 2)/(x − 4) (again, via derivative).
      Solution: f(x) = √x, f'(4) = 1/(2√4) = 1/4. ✓

  33. lim_{x→1} (1/x − 1)/(x − 1).
      Solution: combine: (1 − x)/[x(x − 1)] = −(x − 1)/[x(x − 1)] = −1/x
      → −1. ✓

  34. lim_{x→0} (1/(x + 1) − 1)/x.
      Solution: combine: (1 − (x + 1))/[(x + 1)x] = −x/[(x + 1)x] = −1/(x + 1)
      → −1. ✓

  35. lim_{x→0} |x|/x.
      Solution: right limit 1, left limit −1. DOES NOT EXIST. ✓

  36. lim_{x→0} x/|x|.
      Solution: same as #35: right 1, left −1. DOES NOT EXIST. ✓

  37. lim_{x→0⁺} √x/x.
      Solution: 1/√x → +∞. (One-sided limit is +∞.) ✓

  38. lim_{x→0} x² sin(1/x).
      Solution: 0 · bounded = 0 (Squeeze Theorem). ✓

  39. lim_{x→0} x sin(1/x).
      Solution: 0 · bounded = 0. ✓

  40. lim_{x→∞} x sin(1/x).
      Solution: substitute u = 1/x; sin u/u → 1. ✓

  41. lim_{x→∞} x(√(x² + 1) − x).
      Solution: rationalize: x/(√(x² + 1) + x) → 1/(1 + 1) = 1/2. ✓

  42. lim_{x→0} (x sin x)/(1 − cos x).
      Solution: use 1 − cos x = 2 sin²(x/2); rewrite; limit → 2. ✓

  43. lim_{x→0} (sin x − sin 2x)/x.
      Solution: rewrite: sin x/x − 2 sin(2x)/(2x) → 1 − 2 = −1. ✓

  44. lim_{x→0} (cos x − 1)/x.
      Solution: rewrite as −(1 − cos x)/x → 0. ✓

  45. lim_{x→0} sin(2x)/(3x).
      Solution: (2/3) · sin(2x)/(2x) → 2/3. ✓

  46. lim_{x→0} (eˣ + e^(−x) − 2)/x².
      Solution: L'Hôpital twice: (eˣ − e^(−x))/(2x) → (eˣ + e^(−x))/2
      → 2/2 = 1. ✓

  47. lim_{x→0} (sin x)/x².
      Solution: sin x/x² = (sin x/x) · (1/x) → 1 · ∞. The limit is +∞ from
      the right and −∞ from the left. DOES NOT EXIST. ✓

  48. lim_{x→π/2} (1 − sin x)/cos²x.
      Solution: factor cos²x = (1 − sin x)(1 + sin x); cancel 1 − sin x;
      limit 1/(1 + sin x) → 1/(1 + 1) = 1/2. ✓

  49. lim_{x→0} (√(x² + 1) − 1)/x².
      Solution: conjugate: numerator x²; cancel x²; 1/(√(x² + 1) + 1) → 1/2. ✓

  50. lim_{x→0} sin(x²)/x².
      Solution: substitute u = x²; sin u/u → 1. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FACTORIZATION IDENTITIES

    Difference of squares:   a² − b² = (a − b)(a + b)
    Difference of cubes:     a³ − b³ = (a − b)(a² + ab + b²)
    Sum of cubes:            a³ + b³ = (a + b)(a² − ab + b²)
    Factor Theorem:          if P(a) = 0, then (x − a) divides P(x)

  CONJUGATE IDENTITIES

    (√A − √B)(√A + √B) = A − B
    (a − b)(a² + ab + b²) = a³ − b³      (for cube roots)

  FUNDAMENTAL TRIGONOMETRIC LIMITS

    lim_{x→0} sin x / x = 1
    lim_{x→0} tan x / x = 1
    lim_{x→0} sin(kx)/x = k
    lim_{x→0} sin(kx)/sin(mx) = k/m
    lim_{x→0} (1 − cos x)/x² = 1/2
    lim_{x→0} (1 − cos x)/x = 0

  TRIGONOMETRIC IDENTITIES USED IN 0/0 LIMITS

    1 − cos x = 2 sin²(x/2)
    sin²x + cos²x = 1
    sin 2x = 2 sin x cos x
    tan x = sin x / cos x

  EXPONENTIAL AND LOGARITHMIC LIMITS

    lim_{x→0} (eˣ − 1)/x = 1
    lim_{x→0} (aˣ − 1)/x = ln a      (a > 0)
    lim_{x→0} ln(1 + x)/x = 1
    lim_{x→0} (1 + x)^α − 1)/x = α

  ROOT LIMITS

    lim_{x→0} (√(1 + x) − 1)/x = 1/2
    lim_{x→0} (∛(1 + x) − 1)/x = 1/3
    lim_{x→0} (ⁿ√(1 + x) − 1)/x = 1/n

  DERIVATIVE-FORM LIMITS

    lim_{x→a} (f(x) − f(a))/(x − a) = f'(a)
    lim_{x→a} (xⁿ − aⁿ)/(x − a) = n a^(n−1)
    lim_{x→a} (√x − √a)/(x − a) = 1/(2√a)
    lim_{x→a} (1/x − 1/a)/(x − a) = −1/a²

  L'HÔPITAL'S RULE

    If lim f = lim g = 0 (or both ±∞), and hypotheses hold:
      lim_{x→a} f(x)/g(x) = lim_{x→a} f'(x)/g'(x).

  HIGHER-ORDER LIMITS (VIA L'HÔPITAL OR SERIES)

    lim_{x→0} (sin x − x)/x³ = −1/6
    lim_{x→0} (tan x − x)/x³ = 1/3
    lim_{x→0} (eˣ − 1 − x)/x² = 1/2
    lim_{x→0} (tan x − sin x)/x³ = 1/2

  STANDARD SERIES (FOR HARD CASES)

    sin x     = x − x³/6 + x⁵/120 − …
    cos x     = 1 − x²/2 + x⁴/24 − …
    tan x     = x + x³/3 + …
    eˣ        = 1 + x + x²/2 + x³/6 + …
    ln(1 + x) = x − x²/2 + x³/3 − …
    (1 + x)^α = 1 + αx + α(α − 1)x²/2 + …

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most important thing to remember is:

  0/0 does not give the answer. It tells you that further work is required.

When you see:

  0/0

during a limit, think:

  "I cannot substitute directly. Both numerator and denominator vanish here,
   so their common factor (x − a) must be removed before the limit can be read
   off."

THE GOAL

  The goal is to discover what the function approaches as x gets arbitrarily
  close to the specified value NOT necessarily what the function equals
  exactly at that value.

EASY WAY TO REMEMBER

  0/0 is a warning sign, not an answer.

THE FOUR MAIN TOOLS

  1. FACTOR: pull out (x − a) from both numerator and denominator, cancel.
  2. RATIONALIZE: multiply by the conjugate to remove square roots.
  3. TRIG IDENTITIES + sin x / x → 1: reduce trig quotients to the
     fundamental limit.
  4. L'HÔPITAL'S RULE: differentiate numerator and denominator (when the
     form is 0/0 and the hypotheses hold).

THE BIG IDEA

  A 0/0 limit is a CANCELLATION problem. Both f and g vanish at x = a, so
  both contain (x − a) as a factor. The limit is the ratio of the remaining
  factors evaluated at a:

    lim_{x→a} f(x)/g(x) = F(a)/G(a),

  where f(x) = (x − a)F(x) and g(x) = (x − a)G(x).

  Factoring, rationalizing, and trig identities are all ways of exposing that
  common factor. L'Hôpital's Rule is the calculus shortcut: it replaces
  F(a)/G(a) with f'(a)/g'(a), which is the same number expressed through
  derivatives. Series expansion exposes the leading non-cancelling terms when
  the factor is hidden more deeply.

  In every case, the 0/0 form is a message: "Look more closely. The
  interesting behavior is hidden in the cancellation."
`,
  examples: [
    "lim_{x→1} (x² − 1)/(x − 1) = 2 (factoring)",
    "lim_{x→2} (x² − 4)/(x − 2) = 4 (factoring)",
    "lim_{x→3} (x² − 5x + 6)/(x − 3) = 1 (factoring)",
    "lim_{x→2} (x³ − 8)/(x − 2) = 12 (difference of cubes)",
    "lim_{x→−2} (x³ + 8)/(x + 2) = 12 (sum of cubes)",
    "lim_{x→1} (x⁴ − 1)/(x − 1) = 4 (difference of squares twice)",
    "lim_{x→0} (√(x + 1) − 1)/x = 1/2 (rationalizing)",
    "lim_{x→0} (√(4 + x) − 2)/x = 1/4 (rationalizing)",
    "lim_{x→0} (√(1 + x) − √(1 − x))/x = 1 (two roots)",
    "lim_{x→0} (∛(1 + x) − 1)/x = 1/3 (cube-root identity)",
    "lim_{x→0} sin x / x = 1 (fundamental trig limit)",
    "lim_{x→0} sin(3x)/x = 3 (fundamental trig limit)",
    "lim_{x→0} sin(5x)/sin(2x) = 5/2 (ratio of arguments)",
    "lim_{x→0} tan x / x = 1 (trig identity)",
    "lim_{x→0} (1 − cos x)/x² = 1/2 (half-angle identity)",
    "lim_{x→0} (1 − cos x)/x = 0 (companion limit)",
    "lim_{x→0} (eˣ − 1)/x = 1 (L'Hôpital)",
    "lim_{x→0} (eˣ − 1 − x)/x² = 1/2 (L'Hôpital twice)",
    "lim_{x→0} (sin x − x)/x³ = −1/6 (L'Hôpital three times or series)",
    "lim_{x→0} (tan x − x)/x³ = 1/3 (L'Hôpital or series)",
    "lim_{x→0} ln(1 + x)/x = 1 (L'Hôpital)",
    "lim_{x→0} (aˣ − 1)/x = ln a (L'Hôpital)",
    "lim_{x→a} (xⁿ − aⁿ)/(x − a) = n a^(n−1) (derivative form)",
    "lim_{x→4} (√x − 2)/(x − 4) = 1/4 (derivative form)",
    "lim_{x→0} |x|/x DNE (one-sided limits differ)",
    "lim_{x→0} x² sin(1/x) = 0 (Squeeze Theorem)",
    "lim_{x→∞} x sin(1/x) = 1 (reciprocal substitution)",
    "lim_{x→∞} x(√(x² + 1) − x) = 1/2 (rationalization)",
    "0/5 = 0 (definite zero), 0/0 = indeterminate (needs work)",
    "lim_{x→0} x/x = 1, lim_{x→0} x²/x = 0, lim_{x→0} x/x² DNE (why 0/0 is indeterminate)",
    "L'Hôpital hypotheses: 0/0 form, differentiability, nonzero denominator derivative, derivative ratio exists",
    "0/0 is a cancellation problem: f(x) = (x − a)F(x), g(x) = (x − a)G(x), limit = F(a)/G(a)",
  ],
};

export default topic;