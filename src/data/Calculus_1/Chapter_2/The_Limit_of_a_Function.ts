// filename: the-limit-of-a-function-calculus.ts

const topic = {
  id: "the-limit-of-a-function-calculus",
  title: "The Limit of a Function A Calculus Perspective",
  summary:
    "A limit describes the value f(x) approaches as x approaches a. In calculus, the limit is the foundational object: the formal ε–δ definition makes 'approaches' rigorous, the limit laws make computation algebraic, one-sided limits test existence, indeterminate forms require algebraic and trigonometric techniques, the squeeze theorem handles oscillation, and the limit is the definition of both the derivative (limit of a difference quotient) and the integral (limit of Riemann sums). This treatment develops the formal definition, the limit laws, the technique toolkit, the sequential characterization, and the role of limits as the foundation of all of calculus.",
  details: `
The limit of a function is the foundational concept of calculus. In Algebra, it is introduced informally as "what f(x) approaches as x approaches a." In Calculus, it is the precise object that defines continuity, the derivative, and the integral. This expanded treatment traces the limit from its intuitive meaning into the formal ε–δ definition, the algebra of limit laws, the technique toolkit for indeterminate forms, the squeeze theorem, the sequential characterization, and the central role of limits as the definitions of both differentiation and integration.

  • Notation:     lim(x→a) f(x) = L
  • Meaning:      as x approaches a, f(x) approaches L.
  • Formal form:  ∀ε > 0 ∃δ > 0: 0 < |x - a| < δ ⇒ |f(x) - L| < ε.
  • Key facts:    the limit is independent of f(a); one-sided limits must agree.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE FORMAL ε–δ DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The informal statement "f(x) approaches L as x approaches a" is made rigorous by the ε–δ definition:

  lim(x→a) f(x) = L  ⇔  for every ε > 0 there exists δ > 0 such that
                          0 < |x - a| < δ  ⇒  |f(x) - L| < ε.

Reading the definition piece by piece:

  • "for every ε > 0"        no matter how small a vertical tolerance we demand,
  • "there exists δ > 0"     we can find a horizontal tolerance,
  • "such that 0 < |x - a| < δ"  for every x in the punctured δ-neighborhood of a,
  • "|f(x) - L| < ε"         the output is within ε of L.

The two absolute values are the key:
  • |x - a| is the distance from x to a (in the input space).
  • |f(x) - L| is the distance from f(x) to L (in the output space).

The limit statement says: *every* target neighborhood of L (radius ε) can be achieved by restricting x to some source neighborhood of a (radius δ). This is a *quantified* statement the order of quantifiers matters:

  Correct:  ∀ε > 0 ∃δ > 0: 0 < |x - a| < δ ⇒ |f(x) - L| < ε.
  Wrong:    ∃δ > 0 ∀ε > 0: 0 < |x - a| < δ ⇒ |f(x) - L| < ε.

The correct order says δ may depend on ε. The wrong order would require a single δ to work for every ε impossible for any nontrivial function.

The punctured neighborhood (0 < |x - a|) is essential: the definition deliberately excludes x = a. The limit is a statement about behaviour *near* a, not *at* a. This is why the limit can exist even when f(a) is undefined (holes) or equals a different value (removable discontinuities).

Worked example prove lim(x→3) (2x + 1) = 7:

  Need: for every ε > 0, find δ > 0 such that 0 < |x - 3| < δ ⇒ |(2x + 1) - 7| < ε.
  Simplify:  |(2x + 1) - 7| = |2x - 6| = 2|x - 3|.
  Want:      2|x - 3| < ε  ⇔  |x - 3| < ε/2.
  Choose:    δ = ε/2.
  Then 0 < |x - 3| < δ = ε/2 ⇒ 2|x - 3| < ε ⇒ |f(x) - 7| < ε.  ∎

Worked example prove lim(x→2) x² = 4:

  Need: for every ε > 0, find δ > 0 such that 0 < |x - 2| < δ ⇒ |x² - 4| < ε.
  Factor:   |x² - 4| = |x - 2||x + 2|.
  The factor |x + 2| is not constant, so we bound it first.
  If |x - 2| < 1, then |x + 2| = |x - 2 + 4| ≤ |x - 2| + 4 < 5.
  So for such x, |x² - 4| < 5|x - 2|.
  Want:     5|x - 2| < ε  ⇔  |x - 2| < ε/5.
  Choose:   δ = min(1, ε/5).
  Then 0 < |x - 2| < δ ⇒ |x - 2| < 1 (so |x + 2| < 5) and |x - 2| < ε/5
                       ⇒ |x² - 4| < 5 · ε/5 = ε.  ∎

The "bound the extra factor" technique is standard: when the expression factors into |x - a| times something, bound the something on a preliminary neighborhood, then choose δ as the minimum of that neighborhood size and the resulting ε-expression.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE LIMIT IS INDEPENDENT OF f(a)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The punctured neighborhood in the definition means the value f(a) plays no role in the limit:

  lim(x→a) f(x) depends only on f on a punctured neighborhood of a.

Three cases illustrate the independence:

  • f(a) is undefined (hole):
      f(x) = (x² - 4)/(x - 2) at x = 2.
      f(2) = 0/0 undefined.
      But lim(x→2) f(x) = 4 (via factoring).
      The limit exists even though f(2) does not.

  • f(a) is defined but differs from the limit (removable discontinuity):
      f(x) = { 3, x ≠ 2 ; 7, x = 2 } at x = 2.
      f(2) = 7, but lim(x→2) f(x) = 3.
      The limit exists and differs from the function value.

  • f(a) equals the limit (continuous):
      f(x) = x² at x = 2.
      f(2) = 4 = lim(x→2) x².
      The limit equals the function value this is continuity.

This independence is why the limit is the correct tool for defining the derivative: the derivative at a involves the difference quotient [f(a + h) - f(a)]/h, which is undefined at h = 0. The limit as h → 0 analyses the behaviour near h = 0 without requiring evaluation at h = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ONE-SIDED LIMITS AND THE EXISTENCE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One-sided limits are defined with one-sided ε–δ conditions:

  lim(x→a⁻) f(x) = L  ⇔  ∀ε > 0 ∃δ > 0: a - δ < x < a ⇒ |f(x) - L| < ε.
  lim(x→a⁺) f(x) = L  ⇔  ∀ε > 0 ∃δ > 0: a < x < a + δ ⇒ |f(x) - L| < ε.

The two-sided limit existence theorem:

  lim(x→a) f(x) = L  ⇔  lim(x→a⁻) f(x) = L  AND  lim(x→a⁺) f(x) = L.

  Equivalently: the two-sided limit exists iff both one-sided limits exist and agree.

This theorem is the *operational test* for limit existence. Every piecewise function, every corner, every absolute value, and every function with a domain restriction is analysed through it.

Failure modes:

  • Left and right limits differ (jump):
      f(x) = { 1, x < 0 ; 3, x ≥ 0 } at 0.
      lim⁻ = 1, lim⁺ = 3 ⇒ two-sided limit does not exist.

  • One side is infinite (vertical asymptote):
      f(x) = 1/x at 0.
      lim⁻ = -∞, lim⁺ = +∞ ⇒ two-sided limit does not exist as a finite number.

  • Oscillation (no one-sided limit):
      f(x) = sin(1/x) at 0.
      Neither one-sided limit exists (see §8) ⇒ two-sided limit does not exist.

  • One side undefined (domain restriction):
      f(x) = √x at 0.
      lim⁻ does not exist in ℝ; lim⁺ = 0. The two-sided limit does not exist in
      the strict sense, but f is continuous at 0 relative to its domain [0, ∞).

The theorem reduces all limit-existence questions to a comparison of two one-sided computations. It is the first structural fact of calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. LIMIT LAWS THE ALGEBRA OF LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If lim(x→a) f(x) = L and lim(x→a) g(x) = M, both finite, then:

  Sum:              lim [f(x) + g(x)] = L + M
  Difference:       lim [f(x) - g(x)] = L - M
  Constant multiple: lim [c·f(x)] = c·L
  Product:          lim [f(x)·g(x)] = L·M
  Quotient:         lim f(x)/g(x) = L/M,   provided M ≠ 0
  Power:            lim [f(x)]ⁿ = Lⁿ,       for positive integer n
  Root:             lim ⁿ√f(x) = ⁿ√L,       provided the root is defined
  Constant:         lim c = c
  Identity:         lim x = a

These laws are the *algebraic engine* of limit computation. They allow every limit of a polynomial, rational function, or composition of elementary functions to be computed by direct substitution provided the denominator is nonzero and no root of a negative occurs.

  Polynomial limits:   lim(x→a) P(x) = P(a)   (apply sum, product, power repeatedly).
  Rational limits:     lim(x→a) P(x)/Q(x) = P(a)/Q(a),   provided Q(a) ≠ 0.
  Composition:         if f is continuous at L and lim(x→a) g(x) = L, then
                         lim(x→a) f(g(x)) = f(L).
  This last law is the *composition law for limits* it is what makes
  lim(x→a) sin(g(x)) = sin(lim(x→a) g(x)) valid when sine is continuous.

The laws are proved from the ε–δ definition, but in practice they are used axiomatically: each law is a licence to split a complicated limit into simpler pieces. The quotient law's condition M ≠ 0 is the first hint that division by zero requires special treatment (indeterminate forms, §6).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. DIRECT SUBSTITUTION AND THE CONTINUITY CONNECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a function continuous at a, the limit equals the function value:

  f continuous at a  ⇒  lim(x→a) f(x) = f(a).

This is why direct substitution works. The elementary functions are continuous on their domains:

  • Polynomials:                    continuous on ℝ.
  • Rational functions:             continuous on their domain (denominator ≠ 0).
  • Exponential and logarithmic:    continuous on their domains.
  • Sine and cosine:                continuous on ℝ.
  • Tangent:                        continuous except at π/2 + nπ.
  • Square root:                    continuous on [0, ∞).
  • Absolute value:                 continuous on ℝ.
  • Inverse trigonometric:          continuous on their domains.

So the procedure for a limit of an elementary function is:

  Step 1 Substitute x = a.
  Step 2 If the result is a finite number and the expression is defined, that
           is the limit.
  Step 3 If the result is undefined (0/0, ∞/∞, etc.), the function is not
           continuous at a apply a technique from §6–§8.

Examples:

  lim(x→4) (x² + 3x) = 16 + 12 = 28.        (Polynomial direct substitution.)
  lim(x→2) (x + 1)/(x - 1) = 3/1 = 3.        (Rational denominator nonzero.)
  lim(x→0) sin(x) = 0.                        (Continuous function.)
  lim(x→0) eˣ = 1.                            (Continuous function.)

Direct substitution is the default method. Every other technique exists to handle the cases where substitution fails.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. INDETERMINATE FORMS AND ALGEBRAIC TECHNIQUES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When direct substitution produces an indeterminate form, the limit requires algebraic manipulation. The main indeterminate forms:

  0/0,  ∞/∞,  0·∞,  ∞ - ∞,  0⁰,  ∞⁰,  1^∞.

The most common in elementary calculus are 0/0 and ∞/∞. The techniques:

  FACTORING AND CANCELLING (0/0 with rational expressions):
    lim(x→2) (x² - 4)/(x - 2)
      = lim(x→2) (x - 2)(x + 2)/(x - 2)
      = lim(x→2) (x + 2)        [valid for x ≠ 2]
      = 4.

    lim(x→3) (x² - 9)/(x - 3)
      = lim(x→3) (x - 3)(x + 3)/(x - 3)
      = lim(x→3) (x + 3)
      = 6.

  RATIONALISING (0/0 with radicals):
    lim(x→0) (√(x + 1) - 1)/x
      Multiply by conjugate:  (√(x + 1) - 1)(√(x + 1) + 1) / [x(√(x + 1) + 1)]
      = [(x + 1) - 1] / [x(√(x + 1) + 1)]
      = x / [x(√(x + 1) + 1)]
      = 1 / (√(x + 1) + 1)          [valid for x ≠ 0]
      → 1/2  as x → 0.

  COMPLEX FRACTIONS (0/0 with nested fractions):
    lim(x→0) [1/(x + 1) - 1]/x
      = lim(x→0) [(1 - (x + 1))/(x + 1)]/x
      = lim(x→0) [-x/(x + 1)]/x
      = lim(x→0) -1/(x + 1)
      = -1.

  COMMON DENOMINATORS (∞ - ∞ or 0/0 with fractions):
    lim(x→0) [1/x - 1/(x² + x)]
      = lim(x→0) [(x² + x) - x]/[x(x² + x)]
      = lim(x→0) x²/[x²(x + 1)]
      = lim(x→0) 1/(x + 1)
      = 1.

  TRIGONOMETRIC IDENTITIES:
    lim(x→0) sin(x)/x = 1   (standard limit proved by squeeze theorem, §7).
    lim(x→0) (1 - cos x)/x = 0   (from the half-angle identity).
    lim(x→0) tan(x)/x = 1   (from tan = sin/cos and the standard limit).

  FACTORING HIGHER DEGREE (0/0):
    lim(x→1) (x³ - 1)/(x - 1)
      = lim(x→1) (x - 1)(x² + x + 1)/(x - 1)
      = lim(x→1) (x² + x + 1)
      = 3.

The pattern in all cases: eliminate the source of the indeterminacy (the common factor that vanishes), then substitute.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE SQUEEZE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The squeeze theorem (also called the sandwich theorem or pinching theorem) handles limits where the function is trapped between two simpler bounds:

  If g(x) ≤ f(x) ≤ h(x) near a (except possibly at a), and
     lim(x→a) g(x) = lim(x→a) h(x) = L,
  then lim(x→a) f(x) = L.

The theorem is the standard tool for:

  • Oscillating functions with bounded amplitude.
  • Limits that cannot be computed algebraically.
  • Proving the standard trigonometric limit.

Worked example lim(x→0) x² sin(1/x):

  Since -1 ≤ sin(1/x) ≤ 1 for all x ≠ 0, multiplying by x² ≥ 0 gives:
    -x² ≤ x² sin(1/x) ≤ x².
  Now lim(x→0) (-x²) = 0 and lim(x→0) x² = 0.
  By the squeeze theorem,  lim(x→0) x² sin(1/x) = 0.

  This example shows why the squeeze theorem matters: the function oscillates
  infinitely often near 0, but the amplitude is pinched to 0, so the limit exists.

Worked example lim(x→0) sin(x)/x = 1 (the standard trigonometric limit):

  For 0 < |x| < π/2, the geometric inequality is:
    cos x < sin x / x < 1.
  (This comes from comparing areas of the triangle, sector, and tangent triangle
  in the unit circle.)
  Since lim(x→0) cos x = 1 and lim(x→0) 1 = 1, the squeeze theorem gives:
    lim(x→0) sin(x)/x = 1.

  This limit is the foundation of the derivatives of sine and cosine every
  trigonometric derivative depends on it.

Worked example lim(x→0) (1 - cos x)/x = 0:

  Use the identity 1 - cos x = 2 sin²(x/2):
    (1 - cos x)/x = 2 sin²(x/2)/x = sin(x/2) · [sin(x/2)/(x/2)].
  As x → 0:
    sin(x/2) → 0,
    sin(x/2)/(x/2) → 1 (standard limit).
  Product → 0 · 1 = 0.
  So lim(x→0) (1 - cos x)/x = 0.

The squeeze theorem, together with the standard trigonometric limits, is the bridge from geometry to the derivatives of sine and cosine.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. LIMITS THAT DO NOT EXIST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A limit fails to exist in three standard ways:

  1. One-sided limits disagree (jump):
       f(x) = { 1, x < 0 ; 3, x ≥ 0 } at 0.
       lim⁻ = 1, lim⁺ = 3 ⇒ limit does not exist.

  2. Unbounded behaviour (infinite limit):
       f(x) = 1/x² at 0.
       lim(x→0) 1/x² = +∞ (in the extended sense). The limit does not exist as
       a finite real number; the function grows without bound.

  3. Oscillation (no limiting value):
       f(x) = sin(1/x) at 0.
       As x → 0, sin(1/x) oscillates between -1 and +1 infinitely often.
       No single value is approached, so the limit does not exist.

The oscillation case is the subtlest. The sequential characterization (§9) is the cleanest way to prove non-existence:

  lim(x→a) f(x) does not exist  ⇔  there exist two sequences xₙ → a and yₙ → a
                                   with f(xₙ) → L₁ and f(yₙ) → L₂, L₁ ≠ L₂.

  For f(x) = sin(1/x) at 0:
    Take xₙ = 1/(nπ) → 0.  Then f(xₙ) = sin(nπ) = 0 → 0.
    Take yₙ = 1/(π/2 + 2nπ) → 0.  Then f(yₙ) = sin(π/2 + 2nπ) = 1 → 1.
    Two sequences with different limits ⇒ lim(x→0) sin(1/x) does not exist.

The oscillation can be bounded (like sin(1/x)) or unbounded (like (1/x) sin(1/x), which oscillates with growing amplitude). In both cases, no limit exists.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE SEQUENTIAL CHARACTERIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sequential characterization connects limits to sequences:

  lim(x→a) f(x) = L  ⇔  for every sequence {xₙ} with xₙ → a and xₙ ≠ a,
                          the sequence {f(xₙ)} → L.

This characterization is equivalent to the ε–δ definition, but it is often easier to apply:

  • To prove a limit exists: show that every sequence approaching a produces
    f(xₙ) → L. (Often done via the limit laws, which are easier to apply to
    sequences.)

  • To prove a limit does not exist: find two sequences xₙ and yₙ approaching a
    with f(xₙ) and f(yₙ) approaching different values (or one of them diverging).

Examples:

  • lim(x→0) sin(1/x) does not exist (two sequences with limits 0 and 1).

  • lim(x→0) x sin(1/x) = 0:
    For any sequence xₙ → 0, |xₙ sin(1/xₙ)| ≤ |xₙ| → 0, so f(xₙ) → 0.

  • lim(x→0) (1/x) sin(1/x) does not exist:
    Take xₙ = 1/(nπ) → 0: f(xₙ) = 0 → 0.
    Take yₙ = 1/(π/2 + 2nπ) → 0: f(yₙ) = π/2 + 2nπ → ∞.
    One sequence gives 0, another diverges ⇒ no limit.

The sequential characterization is the main tool for proving limit non-existence. It also forms the bridge to continuity: f is continuous at a iff for every sequence xₙ → a, f(xₙ) → f(a).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. LIMITS AT INFINITY (PREVIEW)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Limits at infinity describe the behaviour of f as x grows without bound:

  lim(x→∞) f(x) = L  ⇔  for every ε > 0 there exists M > 0 such that
                          x > M ⇒ |f(x) - L| < ε.

  This is *not* an infinite limit the input grows, but the output approaches L.

Standard results:

  lim(x→∞) 1/x = 0,   lim(x→∞) 1/x² = 0,   lim(x→∞) c = c.

  For a rational function P(x)/Q(x):
    deg P < deg Q  ⇒  limit = 0.
    deg P = deg Q  ⇒  limit = ratio of leading coefficients.
    deg P > deg Q  ⇒  limit = ±∞ (or does not exist).

  Example:  lim(x→∞) (3x² + 2x - 1)/(x² - 5) = 3  (same degree ratio of
  leading coefficients).

  Example:  lim(x→∞) (2x + 1)/(x² + 1) = 0  (numerator degree lower).

The distinction between limits at infinity (x → ±∞, f → L) and infinite limits (x → a, f → ±∞) is fundamental: the first identifies horizontal asymptotes, the second vertical asymptotes. Both are limits, but they answer different questions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. LIMITS AND CONTINUITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Continuity is defined by limits:

  f is continuous at a  ⇔  lim(x→a) f(x) = f(a).

This requires three things:
  (i)  f(a) exists.
  (ii) lim(x→a) f(x) exists.
  (iii) The two are equal.

Equivalently, using one-sided limits:

  f is continuous at a  ⇔  lim(x→a⁻) f(x) = lim(x→a⁺) f(x) = f(a).

The classification of discontinuities follows directly from which part of the limit condition fails:

  • Removable:  lim(x→a) f(x) exists, but f(a) is undefined or differs from the limit.
  • Jump:       lim⁻ ≠ lim⁺, both finite.
  • Infinite:   lim⁻ = ±∞ or lim⁺ = ±∞.
  • Oscillating: limit fails to exist for other reasons (e.g., sin(1/x)).

Limits are therefore the analytic backbone of continuity theory every discontinuity is a failure of the limit condition in a specific way.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. LIMITS AND THE DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative is defined as a limit:

  f'(a) = lim(h→0) [f(a + h) - f(a)] / h.

Equivalently:

  f'(a) = lim(x→a) [f(x) - f(a)] / (x - a).

This is the *limit of a difference quotient*. The derivative exists exactly when this limit exists (as a finite number).

Interpretation:
  • The difference quotient is the slope of the secant line through (a, f(a))
    and (x, f(x)).
  • As x → a, the secant line approaches the tangent line.
  • The limit of the secant slopes is the slope of the tangent line the
    derivative.

The entire differentiation theory power rule, product rule, quotient rule, chain rule is built from this limit definition and from the limit laws. Every derivative is a limit, and every differentiation rule is a limit computation packaged into a usable formula.

Example f(x) = x²:
  f'(a) = lim(h→0) [(a + h)² - a²]/h
        = lim(h→0) [a² + 2ah + h² - a²]/h
        = lim(h→0) [2ah + h²]/h
        = lim(h→0) (2a + h)
        = 2a.
  So f'(x) = 2x for all x.

The computation is the standard 0/0 technique: expand, cancel the common factor h, then substitute.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. LIMITS AND THE INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral is also defined as a limit:

  ∫ from a to b f(x) dx  =  lim(n→∞) Σ from i=1 to n f(xᵢ*) Δx,

where:
  • Δx = (b - a)/n is the width of each subinterval.
  • xᵢ* is a sample point in the i-th subinterval.
  • The limit is taken as the number of subintervals n → ∞ (equivalently, as
    the maximum subinterval width → 0).

The limit of Riemann sums is the definition of the definite integral. The Fundamental Theorem of Calculus connects this limit definition to antiderivatives:

  ∫ from a to b f(x) dx = F(b) - F(a),   where F' = f.

Limits therefore define both of the two central operations of calculus:
  • Differentiation:  limit of a difference quotient.
  • Integration:      limit of a Riemann sum.

The entire subject is built on the limit concept.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. FULL WORKED EXAMPLE FROM LIMIT COMPUTATION TO DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem:  Compute lim(x→0) [√(1 + x) - 1]/x.

  Step 1 Substitute:  [√1 - 1]/0 = 0/0.  Indeterminate.

  Step 2 Rationalize: multiply numerator and denominator by the conjugate
           √(1 + x) + 1.

    [√(1 + x) - 1]/x · [√(1 + x) + 1]/[√(1 + x) + 1]
    = [(1 + x) - 1] / [x(√(1 + x) + 1)]
    = x / [x(√(1 + x) + 1)]
    = 1 / [√(1 + x) + 1]        (valid for x ≠ 0).

  Step 3 Substitute:  1/[√1 + 1] = 1/2.

  Result:  lim(x→0) [√(1 + x) - 1]/x = 1/2.

Interpretation:  The expression is the difference quotient for f(x) = √x at
x = 1:  [f(1 + x) - f(1)]/x.  The limit is f'(1) = 1/(2√1) = 1/2. The rationalization
computation is exactly the limit definition of the derivative in action.

This example connects all the themes of the topic: direct substitution fails (0/0), an algebraic technique (rationalizing) resolves the indeterminacy, and the result is a derivative in disguise.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FORMAL DEFINITION
    lim(x→a) f(x) = L  ⇔  ∀ε > 0 ∃δ > 0: 0 < |x - a| < δ ⇒ |f(x) - L| < ε.

  ONE-SIDED DEFINITIONS
    lim(x→a⁻) f(x) = L  ⇔  ∀ε > 0 ∃δ > 0: a - δ < x < a ⇒ |f(x) - L| < ε.
    lim(x→a⁺) f(x) = L  ⇔  ∀ε > 0 ∃δ > 0: a < x < a + δ ⇒ |f(x) - L| < ε.

  EXISTENCE THEOREM
    lim(x→a) f(x) = L  ⇔  lim(x→a⁻) f(x) = lim(x→a⁺) f(x) = L.

  LIMIT LAWS
    Sum:              lim(f + g) = L + M
    Difference:       lim(f - g) = L - M
    Constant multiple: lim(cf) = cL
    Product:          lim(fg) = LM
    Quotient:         lim(f/g) = L/M,   M ≠ 0
    Power:            lim(fⁿ) = Lⁿ
    Root:             lim(ⁿ√f) = ⁿ√L
    Constant:         lim c = c
    Identity:         lim x = a
    Composition:      if f continuous at L and lim g = L, then lim f(g) = f(L).

  INDETERMINATE FORMS
    0/0,  ∞/∞,  0·∞,  ∞ - ∞,  0⁰,  ∞⁰,  1^∞.

  TECHNIQUES
    Direct substitution:     continuous function at a.
    Factoring and cancelling:  0/0 with polynomials.
    Rationalizing:          0/0 with radicals.
    Common denominators:    0/0 or ∞ - ∞ with fractions.
    Trigonometric identities:   sin, cos, tan limits.
    Squeeze theorem:        bounded oscillation.
    L'Hôpital's rule:       0/0 or ∞/∞ (uses derivatives later topic).

  STANDARD LIMITS
    lim(x→0) sin(x)/x = 1
    lim(x→0) (1 - cos x)/x = 0
    lim(x→0) tan(x)/x = 1
    lim(x→0) (eˣ - 1)/x = 1
    lim(x→0) ln(1 + x)/x = 1
    lim(x→0) (1 + x)^(1/x) = e
    lim(x→±∞) 1/x = 0
    lim(x→±∞) (1 + 1/x)^x = e

  SQUEEZE THEOREM
    If g(x) ≤ f(x) ≤ h(x) near a and lim g = lim h = L, then lim f = L.

  LIMIT DOES NOT EXIST
    • One-sided limits disagree (jump).
    • Unbounded growth (infinite limit).
    • Oscillation without a limiting value (sin(1/x)).

  SEQUENTIAL CHARACTERIZATION
    lim(x→a) f(x) = L  ⇔  every sequence xₙ → a (xₙ ≠ a) has f(xₙ) → L.
    Non-existence: find two sequences xₙ, yₙ → a with f(xₙ) → L₁, f(yₙ) → L₂, L₁ ≠ L₂.

  LIMITS AT INFINITY
    lim(x→∞) f(x) = L  ⇔  ∀ε > 0 ∃M > 0: x > M ⇒ |f(x) - L| < ε.
    Rational P/Q:  deg P < deg Q ⇒ 0;  deg P = deg Q ⇒ ratio of leading coeffs;
                   deg P > deg Q ⇒ ±∞.

  LIMITS AND CALCULUS
    Continuity:     lim(x→a) f(x) = f(a).
    Derivative:     f'(a) = lim(h→0) [f(a + h) - f(a)]/h.
    Integral:       ∫ from a to b f = lim(n→∞) Σ f(xᵢ*) Δx.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  A limit describes the value f(x) approaches as x approaches a. It is the
  foundational concept of calculus: both the derivative and the integral are
  defined as limits.

The five operational truths:

  1. The limit is independent of f(a).
       The punctured neighborhood 0 < |x - a| < δ deliberately excludes a.
       The limit can exist even when f(a) is undefined (holes) or differs from
       the limit (removable discontinuities). This independence is what makes
       the derivative definition work: the difference quotient is undefined at
       h = 0, but its limit can exist.

  2. The two-sided limit exists exactly when the one-sided limits agree.
       lim(x→a) f(x) = L  ⇔  lim⁻ = lim⁺ = L. This is the operational test for
       limit existence, and it is the basis for analysing piecewise functions,
       corners, and absolute values.

  3. Direct substitution works exactly for continuous functions.
       For polynomials, rationals (denominator ≠ 0), exponentials, logarithms,
       sines, cosines, and their compositions, lim = f(a). When substitution
       produces an indeterminate form (0/0, ∞/∞, etc.), the function is not
       continuous at a, and an algebraic technique (factoring, rationalizing,
       common denominators, trigonometric identities, squeeze theorem) is
       required.

  4. The squeeze theorem handles what algebra cannot.
       Bounded oscillation (like sin(1/x)) can have a limit when squeezed between
       two functions with the same limit. The standard trigonometric limits
       (lim sin x/x = 1, lim (1 - cos x)/x = 0) are proved this way and are the
       foundation of every trigonometric derivative.

  5. The limit is the definition of the derivative and the integral.
       Derivative:     f'(a) = lim(h→0) [f(a + h) - f(a)]/h.
       Integral:       ∫ from a to b f = lim(n→∞) Σ f(xᵢ*) Δx.
     Every derivative is a limit computation, and every definite integral is a
     limit of sums. The entire subject of calculus is built on the limit
     concept, and every advanced result (continuity, differentiability,
     integrability) is a statement about limits.

The limit is not just a preliminary it is the object that makes calculus
possible. Master the formal definition, the limit laws, the technique toolkit,
and the connection to continuity, derivatives, and integrals, and the rest of
the calculus follows. The limit is the grammar of the entire subject.
  `,
  examples: [
    "lim(x→3) (2x + 1) = 7 (direct substitution for a continuous function)",
    "ε–δ proof: lim(x→3)(2x+1) = 7 via δ = ε/2, from |2x - 6| = 2|x - 3| < ε",
    "ε–δ proof: lim(x→2) x² = 4 via δ = min(1, ε/5), from |x² - 4| = |x - 2||x + 2| and |x + 2| < 5",
    "lim(x→4) (x² + 3x) = 28 (polynomial direct substitution)",
    "lim(x→2) (x² - 4)/(x - 2) = 4 (0/0 form factoring and cancelling)",
    "lim(x→3) (x² - 9)/(x - 3) = 6 (factoring)",
    "lim(x→1) (x³ - 1)/(x - 1) = 3 (factor x³ - 1 = (x-1)(x²+x+1))",
    "lim(x→0) (√(x+1) - 1)/x = 1/2 (0/0 form rationalizing with conjugate)",
    "lim(x→0) [1/(x+1) - 1]/x = -1 (complex fraction common denominator)",
    "lim(x→0) [1/x - 1/(x²+x)] = 1 (∞ - ∞ form common denominator)",
    "lim(x→0) sin(x)/x = 1 (standard limit squeeze theorem or geometry)",
    "lim(x→0) (1 - cos x)/x = 0 (half-angle identity and standard limit)",
    "lim(x→0) tan(x)/x = 1 (tan = sin/cos and standard limit)",
    "lim(x→0) x² sin(1/x) = 0 (squeeze theorem: -x² ≤ x² sin(1/x) ≤ x²)",
    "lim(x→0) x sin(1/x) = 0 (squeeze theorem: |x sin(1/x)| ≤ |x|)",
    "lim(x→0) sin(1/x) does not exist (oscillation between -1 and 1 infinitely often)",
    "lim(x→0) 1/x² = +∞ (infinite limit unbounded growth)",
    "lim(x→0⁻) 1/x = -∞, lim(x→0⁺) 1/x = +∞ (opposite infinities two-sided limit does not exist)",
    "Jump discontinuity: f(x) = {1, x<0; 3, x≥0} at 0 lim⁻ = 1 ≠ lim⁺ = 3",
    "Sequential non-existence proof: sin(1/x) xₙ = 1/(nπ) gives 0, yₙ = 1/(π/2 + 2nπ) gives 1",
    "Sequential characterization: lim(x→a) f(x) = L ⇔ every xₙ → a (xₙ ≠ a) has f(xₙ) → L",
    "Limit laws: lim(f + g) = L + M; lim(fg) = LM; lim(f/g) = L/M (M ≠ 0)",
    "Composition law: lim(x→a) sin(g(x)) = sin(lim(x→a) g(x)) = sin(L)",
    "Limit at infinity: lim(x→∞) (3x² + 2x - 1)/(x² - 5) = 3 (ratio of leading coefficients)",
    "Limit at infinity: lim(x→∞) (2x + 1)/(x² + 1) = 0 (numerator degree lower)",
    "Continuity: lim(x→a) f(x) = f(a) ⇔ f is continuous at a",
    "Derivative as limit: f'(a) = lim(h→0) [f(a+h) - f(a)]/h; for f(x) = x², f'(a) = 2a",
    "Integral as limit: ∫ from a to b f = lim(n→∞) Σ f(xᵢ*) Δx (Riemann sum)",
    "Standard limits: lim(x→0) (eˣ - 1)/x = 1; lim(x→0) ln(1+x)/x = 1; lim(x→∞) (1 + 1/x)^x = e",
    "Full worked example: lim(x→0) [√(1+x) - 1]/x = 1/2 (rationalizing; also f'(1) for f(x) = √x)",
    "One-sided limit theorem: lim(x→a) f(x) = L ⇔ lim(x→a⁻) = lim(x→a⁺) = L",
  ],
};

export default topic;