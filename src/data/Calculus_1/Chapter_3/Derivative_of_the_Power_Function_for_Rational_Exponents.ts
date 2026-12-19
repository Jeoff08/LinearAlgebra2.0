// filename: derivative-of-power-function-rational-exponents-calculus.ts

const topic = {
  id: "derivative-of-power-function-rational-exponents-calculus",
  title: "Derivative of the Power Function for Rational Exponents A Calculus Perspective",
  summary:
    "Extending the Power Rule d/dx (xⁿ) = nxⁿ⁻¹ from integers to rational exponents r = m/n. In calculus this extension is what makes radicals differentiable by a single unified rule, connects to the Chain Rule for composite powers [g(x)]^r, requires careful domain analysis because x^(m/n) may be defined where x^r is not differentiable, explains the vertical tangent of √x at 0 and the cusp of x^(2/3) at 0, and underlies the derivatives of every algebraic function, the integrability of roots, and the binomial-series/Taylor expansions of (1 + x)^r.",
  details: `
The Power Rule is introduced with integer exponents in early calculus: d/dx (xⁿ) = nxⁿ⁻¹. Extending it to rational exponents r = m/n is not a mere convenience it is the step that makes every radical differentiable by a single formula, exposes the domain subtleties where continuity holds but differentiability fails, and connects to the Chain Rule for composite powers. This expanded treatment traces the rational Power Rule from its derivation to its full calculus context: the proof from the limit definition, the domain and differentiability analysis, the Chain Rule version, the connection to implicit differentiation, and the integration counterpart.

  • Core rule:     d/dx (x^r) = r·x^(r−1)     for rational r = m/n.
  • Chain version: d/dx [g(x)]^r = r·[g(x)]^(r−1)·g'(x).
  • Domain:        x^(m/n) requires the n-th root to be defined; differentiability may fail at endpoints and at x = 0.
  • Integration:   ∫ x^(m/n) dx = x^(m/n + 1)/(m/n + 1) + C,   m/n ≠ −1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. FROM INTEGER EXPONENTS TO RATIONAL EXPONENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Power Rule for integer exponents is proved by induction using the Product Rule, or directly by the binomial theorem applied to (x + h)ⁿ:

  d/dx (xⁿ) = lim(h→0) [(x + h)ⁿ − xⁿ]/h
            = lim(h→0) [nxⁿ⁻¹h + (n choose 2)xⁿ⁻²h² + … + hⁿ]/h
            = nxⁿ⁻¹.

The binomial expansion is what makes the proof work, and it requires n to be a nonnegative integer. Extending the rule to rational exponents therefore requires a different technique one that connects x^(m/n) back to integer powers.

The bridge is the identity:

  x^(m/n) = ⁿ√(x^m).

Squaring (or n-th-powering) both sides gives:

  (x^(m/n))ⁿ = x^m.

This is the identity used in the proof of the rational Power Rule (§2). It reduces a rational-power derivative to an integer-power derivative via **implicit differentiation** the first place in calculus where implicit differentiation does essential work.

Rational-exponent identities used throughout:

  x^(1/2) = √x
  x^(1/3) = ∛x
  x^(m/n) = ⁿ√(x^m) = (ⁿ√x)^m
  x^(−r)  = 1/x^r

The conversion between radical form and rational-exponent form is the standard preprocessing step before differentiation: radicals are rewritten as powers, the Power Rule is applied, and the result is optionally rewritten back into radical form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROOF OF THE RATIONAL POWER RULE VIA IMPLICIT DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To prove d/dx (x^(m/n)) = (m/n)x^(m/n − 1), set y = x^(m/n) and raise to the n-th power:

  yⁿ = x^m.

Differentiate both sides with respect to x (implicit differentiation the Chain Rule on the left, the integer Power Rule on the right):

  n·y^(n−1) · y' = m·x^(m−1).

Solve for y':

  y' = m·x^(m−1) / [n·y^(n−1)].

Substitute y = x^(m/n):

  y' = m·x^(m−1) / [n·(x^(m/n))^(n−1)]
     = m·x^(m−1) / [n·x^(m(n−1)/n)]
     = (m/n)·x^(m−1 − m(n−1)/n)
     = (m/n)·x^(m−1 − m + m/n)
     = (m/n)·x^(m/n − 1).

So:

  d/dx (x^(m/n)) = (m/n)·x^(m/n − 1).  ∎

Key observations about the proof:

  • It uses implicit differentiation the only technique that handles yⁿ = x^m without solving for y explicitly.
  • It uses the integer Power Rule on both sides: n·y^(n−1)·y' (integer power on y) and m·x^(m−1) (integer power on x).
  • The result is a rational-power derivative expressed entirely in terms of integer-power derivatives.
  • The formula holds wherever y = x^(m/n) is differentiable see §3 for the domain caveats.

Alternative proof via the Chain Rule: write x^(m/n) = (x^(1/n))^m = (x^m)^(1/n) and apply the Chain Rule to whichever decomposition is more convenient. Both proofs ultimately rest on the inverse-function theorem applied to x = yⁿ (the derivative of the n-th root is the reciprocal of the derivative of the n-th power).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DOMAIN AND DIFFERENTIABILITY WHERE THE RULE BREAKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Power Rule gives a formula for the derivative, but the formula is only valid where the original function is differentiable. For rational exponents, three domain issues arise:

  (i) Domain of x^(m/n):
      • If n is odd, x^(m/n) is defined for all real x (the odd root is defined for all reals).
      • If n is even, x^(m/n) requires x^m ≥ 0, so:
          – m even: x^m ≥ 0 always ⇒ defined for all x.
          – m odd:  x^m ≥ 0 requires x ≥ 0 ⇒ domain [0, ∞).
      Example: x^(1/2) = √x has domain [0, ∞);  x^(2/3) = ∛(x²) has domain ℝ;  x^(1/3) = ∛x has domain ℝ.

  (ii) Derivative formula requires the original function to be defined in a neighborhood:
       If the original function is only defined on one side of a point (e.g., √x at 0),
       the two-sided derivative may not exist there. At x = 0 for √x, the right-hand
       derivative exists (as an infinite limit), but the two-sided derivative does not.

  (iii) Differentiability at x = 0:
       Even if x^(m/n) is defined and continuous at x = 0, its derivative may not
       exist there. Analysis:

         • x^(1/2) = √x:          derivative 1/(2√x) → +∞ as x → 0⁺. Vertical tangent at 0.
         • x^(1/3) = ∛x:          derivative (1/3)x^(−2/3) → +∞ as x → 0.  Vertical tangent at 0.
         • x^(2/3) = ∛(x²):       derivative (2/3)x^(−1/3) → ±∞ as x → 0.  Cusp at 0.
         • x^(3/2) = x·√x:        derivative (3/2)√x → 0 as x → 0⁺.  Finite, continuous derivative at 0 from the right.
         • x^(3/1) = x³:          derivative 3x² → 0 as x → 0.  Smooth at 0.

       General pattern: if r < 1, the derivative has an infinite limit at x = 0 (or does not exist); if r = 1, derivative is constant; if r > 1, derivative → 0 as x → 0. The transition at r = 1 is the transition from the √x-type singularity to the x²-type smoothness.

  (iv) Differentiability at domain endpoints:
       For even-n roots, the domain often begins at 0. At that endpoint, only the
       right-hand derivative exists. The formal two-sided derivative does not exist,
       even though the right-hand derivative may be finite (if m/n > 1) or infinite
       (if m/n ≤ 1).

These domain and differentiability issues are not technicalities they are the reason the absolute value and the square root appear as the standard counterexamples to "continuous ⇒ differentiable" in the continuity chapter. They are the first examples in calculus of the difference between the domain of f and the domain of f'.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. BASIC EXAMPLES THE POWER RULE IN ACTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The mechanical procedure: multiply by the exponent, then subtract 1 from the exponent.

  f(x) = x^(1/2):
    f'(x) = (1/2)·x^(1/2 − 1) = (1/2)·x^(−1/2) = 1/(2√x).   Domain of f': (0, ∞).

  f(x) = x^(3/2):
    f'(x) = (3/2)·x^(3/2 − 1) = (3/2)·x^(1/2) = (3/2)√x.   Domain of f': [0, ∞).

  f(x) = x^(2/3):
    f'(x) = (2/3)·x^(2/3 − 1) = (2/3)·x^(−1/3) = 2/(3∛x).  Domain of f': ℝ \ {0}.

  f(x) = x^(5/3):
    f'(x) = (5/3)·x^(5/3 − 1) = (5/3)·x^(2/3).             Domain of f': ℝ.

  f(x) = x^(7/4):
    f'(x) = (7/4)·x^(7/4 − 1) = (7/4)·x^(3/4).             Domain of f': (0, ∞).

  f(x) = x^(−3/2):
    f'(x) = (−3/2)·x^(−3/2 − 1) = (−3/2)·x^(−5/2) = −3/(2·x^(5/2)).  Domain: (0, ∞).

  f(x) = x^(−1/3):
    f'(x) = (−1/3)·x^(−1/3 − 1) = (−1/3)·x^(−4/3) = −1/(3·x^(4/3)).  Domain: ℝ \ {0}.

The arithmetic of exponent subtraction is the sole source of errors:
  5/3 − 1 = 5/3 − 3/3 = 2/3   (not 4/5, not 5/2).
  2/3 − 1 = 2/3 − 3/3 = −1/3  (not −1/2).
  7/4 − 1 = 7/4 − 4/4 = 3/4   (not 7/3).

Every fraction subtraction must be done by finding a common denominator with 1 = n/n.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE CHAIN RULE VERSION COMPOSITE POWERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the base is a function g(x) rather than x, the Power Rule combines with the Chain Rule:

  d/dx [g(x)]^r = r·[g(x)]^(r−1)·g'(x).

The outer derivative is r·[g(x)]^(r−1) (rational Power Rule applied to the outer function u^r), and the inner derivative is g'(x) (Chain Rule). The multiplication is essential omitting g'(x) is the single most common error in rational-power differentiation.

Worked examples:

  f(x) = (x² + 1)^(3/2):
    Outer: (3/2)(x² + 1)^(1/2).
    Inner: 2x.
    f'(x) = (3/2)(x² + 1)^(1/2)·2x = 3x√(x² + 1).

  f(x) = √(3x² + 2) = (3x² + 2)^(1/2):
    f'(x) = (1/2)(3x² + 2)^(−1/2)·6x = 3x/√(3x² + 2).

  f(x) = ∛(2x² + 5) = (2x² + 5)^(1/3):
    f'(x) = (1/3)(2x² + 5)^(−2/3)·4x = 4x/[3(2x² + 5)^(2/3)].

  f(x) = (2x + 1)^(3/2):
    f'(x) = (3/2)(2x + 1)^(1/2)·2 = 3(2x + 1)^(1/2) = 3√(2x + 1).

  f(x) = (x³ + x)^(−2/3):
    f'(x) = (−2/3)(x³ + x)^(−5/3)·(3x² + 1) = −2(3x² + 1)/[3(x³ + x)^(5/3)].

  f(x) = √(sin x) = (sin x)^(1/2):
    f'(x) = (1/2)(sin x)^(−1/2)·cos x = cos x/(2√(sin x)).

  f(x) = (e^x + 1)^(1/2):
    f'(x) = (1/2)(e^x + 1)^(−1/2)·e^x = e^x/(2√(e^x + 1)).

The Chain Rule version is the practical form of the rational Power Rule nearly every real problem involves a composite base, not bare x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. NEGATIVE AND FRACTIONAL EXPONENTS UNIFORMITY OF THE RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The rational Power Rule handles negative exponents (integer or fractional) without modification:

  d/dx (x^(−1)) = −x^(−2) = −1/x².
  d/dx (x^(−1/2)) = (−1/2)x^(−3/2) = −1/(2x^(3/2)).
  d/dx (x^(−3/2)) = (−3/2)x^(−5/2) = −3/(2x^(5/2)).
  d/dx (x^(−2/3)) = (−2/3)x^(−5/3) = −2/(3x^(5/3)).

The uniformity has three calculus consequences:

  • **Reciprocals of radicals are power functions.** 1/√x = x^(−1/2), 1/∛(x²) = x^(−2/3). Differentiating them requires no quotient rule just the power rule with a negative rational exponent.

  • **The derivative of 1/x is a special case.** d/dx (1/x) = −1/x² is d/dx (x^(−1)) = −1·x^(−2). The rational Power Rule reduces this to the integer Power Rule, which is why the negative-integer Power Rule is sometimes stated as an extension.

  • **Rational-function derivatives reduce to power-rule derivatives on each term.** P(x)/x^n = P(x)·x^(−n), so the quotient rule is replaced by the product rule with a negative power.

The rule is also uniform across positive, zero, and negative rationals the same mechanical operation (multiply by exponent, subtract 1) applies regardless of sign. The only differences are in the domain and differentiability analysis (§3).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. DIFFERENTIATING SUMS OF RATIONAL POWERS LINEARITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Sum and Constant Multiple Rules apply to rational-power terms exactly as they apply to integer-power terms:

  f(x) = 4x^(5/2) − 3x^(3/2) + 7x^(1/2):

    d/dx (4x^(5/2))  = 4·(5/2)·x^(3/2)    = 10x^(3/2)
    d/dx (−3x^(3/2)) = −3·(3/2)·x^(1/2)   = −(9/2)x^(1/2)
    d/dx (7x^(1/2))  = 7·(1/2)·x^(−1/2)   = (7/2)x^(−1/2)

    f'(x) = 10x^(3/2) − (9/2)x^(1/2) + (7/2)x^(−1/2)

  f(x) = 3x^(7/3) − 4x^(5/2) + 6x^(1/2):

    f'(x) = 7x^(4/3) − 10x^(3/2) + 3x^(−1/2)

  f(x) = 5x^(3/2):

    f'(x) = (15/2)x^(1/2)

The linearity is the same as for polynomials the Power Rule is applied term by term, with coefficients handled by the Constant Multiple Rule. The only new work is the fraction arithmetic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. RADICALS CONVERTED TO RATIONAL EXPONENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard preprocessing step: convert every radical to a rational exponent before differentiating.

  √x       = x^(1/2)
  ∛x       = x^(1/3)
  ∜x       = x^(1/4)
  ∛(x²)    = x^(2/3)
  ∜(x³)    = x^(3/4)
  √(x³)    = x^(3/2)
  1/√x     = x^(−1/2)
  1/∛(x²)  = x^(−2/3)

After conversion, the Power Rule and (if needed) the Chain Rule apply.

  f(x) = ∛(x²) = x^(2/3)  ⇒  f'(x) = (2/3)x^(−1/3) = 2/(3∛x).

  f(x) = ∜(x³) = x^(3/4)  ⇒  f'(x) = (3/4)x^(−1/4) = 3/(4∜x).

  f(x) = √(x³) = x^(3/2)  ⇒  f'(x) = (3/2)x^(1/2) = (3/2)√x.

  f(x) = 1/√x  = x^(−1/2) ⇒  f'(x) = (−1/2)x^(−3/2) = −1/(2x^(3/2)).

  f(x) = √(x² + 1) = (x² + 1)^(1/2)  ⇒  f'(x) = (1/2)(x² + 1)^(−1/2)·2x = x/√(x² + 1).

The conversion is not optional differentiating radicals directly via the limit definition is far more laborious, and every standard calculus course treats radical differentiation as "convert to power, then apply the rule." The resulting derivative is often left in rational-exponent form (x^(−1/3)) or converted back to radical form (1/(3∛x)) depending on which is clearer in context.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. CONTINUITY VS. DIFFERENTIABILITY AT x = 0 THE CANONICAL EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The rational Power Rule produces the textbook examples of continuous-but-not-differentiable functions:

  f(x) = √x = x^(1/2):
    Domain: [0, ∞).
    Continuous on [0, ∞).
    f'(x) = 1/(2√x), defined for x > 0.
    At x = 0: f'(0⁺) = lim(x→0⁺) 1/(2√x) = +∞.
    The graph has a vertical tangent at (0, 0). f is continuous at 0, not differentiable at 0.

  f(x) = x^(2/3):
    Domain: ℝ.
    Continuous on ℝ.
    f'(x) = (2/3)x^(−1/3) = 2/(3∛x), defined for x ≠ 0.
    At x = 0: f'(0⁺) = +∞, f'(0⁻) = −∞.
    The graph has a cusp at (0, 0) the left and right derivatives are opposite infinities.
    f is continuous at 0, not differentiable at 0.

  f(x) = x^(1/3):
    Domain: ℝ.
    Continuous on ℝ.
    f'(x) = (1/3)x^(−2/3) = 1/(3∛(x²)), defined for x ≠ 0.
    At x = 0: f'(0⁺) = f'(0⁻) = +∞.
    The graph has a vertical tangent at (0, 0). f is continuous at 0, not differentiable at 0.

  f(x) = x^(3/2):
    Domain: [0, ∞).
    Continuous on [0, ∞).
    f'(x) = (3/2)√x, defined for x ≥ 0.
    At x = 0: f'(0⁺) = 0. The derivative exists (as a one-sided derivative) and is finite.
    f is differentiable at 0 (from the right).

The classification:
  • r < 1 with even denominator: vertical tangent or cusp at 0.
  • r < 1 with odd denominator: vertical tangent at 0.
  • r = 1: smooth.
  • r > 1: derivative → 0 at 0, so the function is differentiable at 0 (one-sidedly if the domain starts at 0).

These examples are the reason "differentiable ⇒ continuous, but continuous ⇏ differentiable" is the first big theorem of differential calculus. The square root and x^(2/3) are always cited as the counterexamples.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. IMPLICIT DIFFERENTIATION AND RATIONAL POWERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The proof of the rational Power Rule used implicit differentiation on yⁿ = x^m. This technique reappears whenever rational powers are involved implicitly:

  Example find dy/dx for x^(2/3) + y^(2/3) = 1 (the astroid, a curve with four cusps):
    Differentiate both sides:
      (2/3)x^(−1/3) + (2/3)y^(−1/3)·y' = 0
      y' = −x^(−1/3)/y^(−1/3) = −(y/x)^(1/3) = −∛(y/x).
    The slope is undefined at the cusps (x = 0 or y = 0), where one of the fractional powers has an infinite derivative.

  Example find dy/dx for x√y + y√x = 1:
    Rewrite as x·y^(1/2) + y·x^(1/2) = 1.
    Differentiate:
      y^(1/2) + x·(1/2)y^(−1/2)·y' + y'·x^(1/2) + y·(1/2)x^(−1/2) = 0
      y'·[x/(2√y) + √x] = −√y − y/(2√x)
    Solve for y'.

The rational Power Rule is the workhorse of implicit differentiation whenever the equation involves radicals or fractional powers. This is the second essential role of the rule, alongside direct differentiation of explicit functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. INTEGRATION THE RATIONAL POWER RULE IN REVERSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The rational Power Rule for integration is the same rule in reverse:

  ∫ x^r dx = x^(r+1)/(r+1) + C,   provided r ≠ −1.

  ∫ x^(1/2) dx = x^(3/2)/(3/2) + C = (2/3)x^(3/2) + C.
  ∫ x^(3/2) dx = x^(5/2)/(5/2) + C = (2/5)x^(5/2) + C.
  ∫ x^(2/3) dx = x^(5/3)/(5/3) + C = (3/5)x^(5/3) + C.
  ∫ x^(−1/2) dx = x^(1/2)/(1/2) + C = 2√x + C.
  ∫ x^(−3/2) dx = x^(−1/2)/(−1/2) + C = −2/√x + C.
  ∫ √x dx = (2/3)x^(3/2) + C.
  ∫ 1/√x dx = 2√x + C.
  ∫ x^(1/3) dx = (3/4)x^(4/3) + C.

The exceptional case r = −1 is the logarithm:

  ∫ x^(−1) dx = ∫ (1/x) dx = ln|x| + C.

So the rational Power Rule for integration covers all rational exponents except r = −1, which is exactly the exponent that produces the logarithm. The structure of the integration rule mirrors the differentiation rule multiply by the reciprocal of (r + 1), and add 1 to the exponent with the r = −1 exception corresponding to the fact that the derivative of ln|x| is 1/x = x^(−1).

This integration rule is the first nontrivial antiderivative formula in calculus, and it is the reason every algebraic function (sum of rational powers) can be integrated by term-by-term application. It is also the foundation for trigonometric substitution and for integration by parts when radicals appear in integrals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. BINOMIAL SERIES AND TAYLOR EXPANSIONS OF (1 + x)^r
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The rational Power Rule is the entry point to the binomial series the Taylor expansion of (1 + x)^r for rational r:

  (1 + x)^r = 1 + r·x + r(r−1)/2! · x² + r(r−1)(r−2)/3! · x³ + …

For |x| < 1, this series converges for any real r, and it generalises the binomial theorem to fractional exponents.

The Taylor coefficients are exactly the derivatives of (1 + x)^r at x = 0, computed by the rational Power Rule:

  f(x) = (1 + x)^r  ⇒  f(0) = 1.
  f'(x) = r(1 + x)^(r−1)  ⇒  f'(0) = r.
  f''(x) = r(r−1)(1 + x)^(r−2)  ⇒  f''(0) = r(r−1).
  f⁽ⁿ⁾(x) = r(r−1)(r−2)…(r−n+1)(1 + x)^(r−n)  ⇒  f⁽ⁿ⁾(0) = r(r−1)…(r−n+1).

So the Taylor series is:

  (1 + x)^r = Σ from n=0 to ∞ [ r(r−1)…(r−n+1)/n! ] xⁿ.

This is how the rational Power Rule extends to a generating function for binomial coefficients, and it is the tool used to expand (1 + x)^(1/2) = √(1+x), (1 + x)^(−1) = 1/(1+x), (1 + x)^(−1/2) = 1/√(1+x), and any other rational power. These expansions are used in numerical analysis, in the derivation of the derivatives of inverse trigonometric functions, and in the integration of integrals involving radicals.

Example expansion of √(1 + x):

  (1 + x)^(1/2) = 1 + (1/2)x − (1/8)x² + (1/16)x³ − …

This is the series used to compute √(1.1) ≈ 1 + 0.05 − 0.00125 + … ≈ 1.04875, which converges rapidly for small x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE GENERALISED POWER RULE FOR REAL EXPONENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The rational Power Rule extends to all real exponents via the exponential-logarithm representation:

  x^r = e^(r·ln x),   for x > 0.

Differentiate using the Chain Rule:

  d/dx (x^r) = d/dx (e^(r·ln x)) = e^(r·ln x) · r · (1/x) = x^r · r/x = r·x^(r−1).

This derivation works for any real exponent r, not just rational ones. It is the fully general proof of the Power Rule:

  d/dx (x^r) = r·x^(r−1),   for any real r, x > 0.

The rational-exponent proof (§2) was via implicit differentiation on yⁿ = x^m; the real-exponent proof is via the exponential-logarithm representation. Both proofs reduce the Power Rule to the Chain Rule and known derivatives the rational proof uses the integer Power Rule, and the real proof uses (e^u)' = e^u·u' and (ln x)' = 1/x.

The domain restriction x > 0 is essential for the real-exponent version: x^r is only defined for negative x when r is rational with odd denominator (and then the derivative requires separate treatment). The rational-exponent version of the Power Rule is therefore more general in domain, but the real-exponent version is more general in exponent. The two versions together cover every case.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLES FULL DIFFERENTIATION PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1:  Differentiate f(x) = 3x^(7/3) − 4x^(5/2) + 6x^(1/2) + 2.

  Term by term:
    d/dx (3x^(7/3))  = 3·(7/3)·x^(4/3)   = 7x^(4/3).
    d/dx (−4x^(5/2)) = −4·(5/2)·x^(3/2)  = −10x^(3/2).
    d/dx (6x^(1/2))  = 6·(1/2)·x^(−1/2)  = 3x^(−1/2).
    d/dx (2)          = 0.

  f'(x) = 7x^(4/3) − 10x^(3/2) + 3x^(−1/2).

Problem 2:  Differentiate g(x) = √(3x² + 2).

  Rewrite: g(x) = (3x² + 2)^(1/2).
  Outer derivative: (1/2)(3x² + 2)^(−1/2).
  Inner derivative: 6x.
  g'(x) = (1/2)(3x² + 2)^(−1/2)·6x = 3x/√(3x² + 2).

Problem 3:  Differentiate h(x) = ∛(2x² + 5).

  Rewrite: h(x) = (2x² + 5)^(1/3).
  Outer derivative: (1/3)(2x² + 5)^(−2/3).
  Inner derivative: 4x.
  h'(x) = (1/3)(2x² + 5)^(−2/3)·4x = 4x/[3(2x² + 5)^(2/3)].

Problem 4:  Find the equation of the tangent line to f(x) = x^(3/2) at x = 4.

  Step 1 Point: f(4) = 4^(3/2) = (√4)³ = 2³ = 8.  Point (4, 8).
  Step 2 Slope: f'(x) = (3/2)x^(1/2), so f'(4) = (3/2)·2 = 3.
  Step 3 Tangent line: y − 8 = 3(x − 4), i.e., y = 3x − 4.

Problem 5:  Differentiate f(x) = x^(−2/3)·(x² + 1)^(1/2).

  This requires the Product Rule plus the Chain Rule on the second factor:
    u = x^(−2/3),  u' = (−2/3)x^(−5/3).
    v = (x² + 1)^(1/2),  v' = (1/2)(x² + 1)^(−1/2)·2x = x/(x² + 1)^(1/2).
  f'(x) = u'v + uv'
        = (−2/3)x^(−5/3)·(x² + 1)^(1/2) + x^(−2/3)·x/(x² + 1)^(1/2)
        = (−2/3)x^(−5/3)√(x² + 1) + x^(1/3)/(x² + 1)^(1/2).

Problem 6:  Differentiate f(x) = ∜(x³ + 1).

  Rewrite: f(x) = (x³ + 1)^(1/4).
  f'(x) = (1/4)(x³ + 1)^(−3/4)·3x² = 3x²/[4(x³ + 1)^(3/4)].

These examples cover every skill in the rational Power Rule: term-by-term differentiation, the Chain Rule version, tangent lines, and the Product Rule combined with rational powers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the exponent multiplier.
    Wrong:   d/dx (x^(3/2)) = x^(1/2).
    Right:   d/dx (x^(3/2)) = (3/2)x^(1/2).

  Mistake 2: Incorrect exponent subtraction.
    Wrong:   5/3 − 1 = 4/5  (subtracting numerators and denominators).
    Right:   5/3 − 1 = 5/3 − 3/3 = 2/3.
    Always find a common denominator with 1 = n/n.

  Mistake 3: Forgetting the Chain Rule.
    Wrong:   d/dx ((2x + 1)^(3/2)) = (3/2)(2x + 1)^(1/2).
    Right:   d/dx ((2x + 1)^(3/2)) = (3/2)(2x + 1)^(1/2)·2 = 3√(2x + 1).

  Mistake 4: Signs in negative-exponent derivatives.
    Wrong:   d/dx (x^(−1/2)) = (1/2)x^(−3/2)  (dropped the negative).
    Right:   d/dx (x^(−1/2)) = (−1/2)x^(−3/2) = −1/(2x^(3/2)).

  Mistake 5: Forgetting that the derivative's domain is smaller.
    f(x) = √x has domain [0, ∞).
    f'(x) = 1/(2√x) has domain (0, ∞) not [0, ∞).
    The point x = 0 is in the function's domain but not the derivative's domain.

  Mistake 6: Treating the derivative as if it were defined wherever the function is.
    f(x) = x^(2/3) is defined on ℝ, but f'(x) = 2/(3∛x) is undefined at x = 0.
    The function is continuous at 0 but not differentiable at 0.

  Mistake 7: Misidentifying the outer and inner functions in a composition.
    For f(x) = sin(√x), the outer function is sin(u), the inner function is u = √x.
    The derivative is cos(√x)·1/(2√x), not (1/2)(sin x)^(−1/2)·cos x.

The single best defence against all seven mistakes is the mechanical procedure of §16, applied with careful fraction arithmetic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To differentiate a rational power:

  Step 1 Identify the exponent r (convert radicals to rational exponents first).
  Step 2 If the base is x alone: apply d/dx (x^r) = r·x^(r−1).
  Step 3 If the base is g(x): apply d/dx ([g(x)]^r) = r·[g(x)]^(r−1)·g'(x).
  Step 4 Multiply out the constants and simplify.
  Step 5 State the domain of the derivative (it may be smaller than the domain of the function).
  Step 6 Rewrite in radical form if requested, or leave in rational-exponent form if simpler.

Examples:

  f(x) = x^(5/3):  r = 5/3, base = x.  f'(x) = (5/3)x^(2/3).
  f(x) = √(x² + 1):  r = 1/2, base = x² + 1.  f'(x) = (1/2)(x² + 1)^(−1/2)·2x = x/√(x² + 1).
  f(x) = ∛(2x − 1):  r = 1/3, base = 2x − 1.  f'(x) = (1/3)(2x − 1)^(−2/3)·2 = 2/[3(2x − 1)^(2/3)].

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  RATIONAL POWER RULE
    d/dx (x^(m/n)) = (m/n)·x^(m/n − 1).
    d/dx ([g(x)]^(m/n)) = (m/n)·[g(x)]^(m/n − 1)·g'(x).

  RADICAL-EXPONENT CONVERSIONS
    √x       = x^(1/2)
    ∛x       = x^(1/3)
    ∜x       = x^(1/4)
    ∛(x²)    = x^(2/3)
    ∜(x³)    = x^(3/4)
    √(x³)    = x^(3/2)
    1/√x     = x^(−1/2)
    1/∛(x²)  = x^(−2/3)

  BASIC DERIVATIVES
    d/dx (x^(1/2))  = (1/2)x^(−1/2) = 1/(2√x)
    d/dx (x^(1/3))  = (1/3)x^(−2/3) = 1/(3∛(x²))
    d/dx (x^(2/3))  = (2/3)x^(−1/3) = 2/(3∛x)
    d/dx (x^(3/2))  = (3/2)x^(1/2)  = (3/2)√x
    d/dx (x^(5/3))  = (5/3)x^(2/3)
    d/dx (x^(7/4))  = (7/4)x^(3/4)
    d/dx (x^(−1/2)) = (−1/2)x^(−3/2) = −1/(2x^(3/2))
    d/dx (x^(−2/3)) = (−2/3)x^(−5/3) = −2/(3x^(5/3))

  CHAIN RULE VERSION EXAMPLES
    d/dx ((x² + 1)^(3/2))  = (3/2)(x² + 1)^(1/2)·2x = 3x√(x² + 1)
    d/dx (√(3x² + 2))      = (1/2)(3x² + 2)^(−1/2)·6x = 3x/√(3x² + 2)
    d/dx (∛(2x² + 5))      = (1/3)(2x² + 5)^(−2/3)·4x = 4x/[3(2x² + 5)^(2/3)]
    d/dx ((2x + 1)^(3/2))  = (3/2)(2x + 1)^(1/2)·2 = 3√(2x + 1)

  DOMAIN AND DIFFERENTIABILITY
    x^(1/2) = √x:      domain [0, ∞), continuous at 0, vertical tangent at 0, not diff. at 0.
    x^(1/3) = ∛x:      domain ℝ, continuous at 0, vertical tangent at 0, not diff. at 0.
    x^(2/3) = ∛(x²):   domain ℝ, continuous at 0, cusp at 0, not diff. at 0.
    x^(3/2):           domain [0, ∞), diff. at 0 from the right (finite derivative 0).
    x^r for r > 1:     diff. at 0 (one-sidedly if the domain starts at 0), f'(0) = 0.
    x^r for r < 1:     not diff. at 0 (vertical tangent or cusp).
    x^r for r = 1:     f(x) = x, f'(x) = 1, diff. everywhere.

  INTEGRATION (REVERSE POWER RULE)
    ∫ x^r dx = x^(r+1)/(r+1) + C,  r ≠ −1.
    ∫ x^(1/2) dx = (2/3)x^(3/2) + C.
    ∫ x^(−1/2) dx = 2√x + C.
    ∫ x^(2/3) dx = (3/5)x^(5/3) + C.
    ∫ x^(−1) dx = ln|x| + C  (the exceptional case r = −1).

  REAL-EXPONENT VERSION
    d/dx (x^r) = r·x^(r−1)  for any real r, x > 0.
    Proof: x^r = e^(r ln x)  ⇒  d/dx = e^(r ln x)·r/x = r·x^(r−1).

  BINOMIAL SERIES (Taylor expansion of (1 + x)^r)
    (1 + x)^r = 1 + rx + r(r−1)/2!·x² + r(r−1)(r−2)/3!·x³ + …  (|x| < 1)

  THE BIG IDEA
    The rational Power Rule extends d/dx (xⁿ) = nxⁿ⁻¹ from integers to all rationals,
    making radicals differentiable by a single unified formula and exposing the
    domain subtleties that make √x and x^(2/3) the canonical continuous-but-not-
    differentiable examples of calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The rational Power Rule extends the integer Power Rule to every rational exponent,
  making radicals differentiable by the same unified formula as polynomials and
  exposing the domain subtleties at x = 0 that make √x and x^(2/3) the standard
  counterexamples to "continuous implies differentiable."

The five operational truths:

  1. The rule is uniform across integer and rational exponents.
       d/dx (x^r) = r·x^(r−1) for every rational r. The proof reduces the rational
       case to the integer case via implicit differentiation on yⁿ = x^m, or to
       the exponential-logarithm representation x^r = e^(r ln x).

  2. The Chain Rule version is the practical form.
       d/dx ([g(x)]^r) = r·[g(x)]^(r−1)·g'(x). Every composite power (x² + 1)^(3/2),
       √(3x² + 2), ∛(2x² + 5) is differentiated by this formula. Forgetting g'(x)
       is the single most common error.

  3. The derivative's domain is smaller than the function's domain.
       f(x) = √x has domain [0, ∞); f'(x) = 1/(2√x) has domain (0, ∞).
       f(x) = x^(2/3) has domain ℝ; f'(x) = 2/(3∛x) is undefined at 0.
       The points where the derivative's domain is smaller are exactly where
       the graph has a vertical tangent or a cusp.

  4. Continuity does not imply differentiability.
       √x, ∛x, and x^(2/3) are continuous everywhere they are defined, but not
       differentiable at x = 0. The rational Power Rule's derivative formula makes
       this visible: the derivative involves x^(r−1), which has a singularity at 0
       whenever r < 1.

  5. The rule governs both differentiation and integration.
       Differentiation:  d/dx (x^r) = r·x^(r−1).
       Integration:      ∫ x^r dx = x^(r+1)/(r+1) + C,   r ≠ −1.
       The r = −1 exception is the logarithm: ∫ x^(−1) dx = ln|x| + C.
       Together, the two rules handle every algebraic function every polynomial,
       every rational function, every radical, and every sum thereof.

The rational Power Rule is not a peripheral extension it is the formula that
turns radicals into differentiable objects, that makes every algebraic function
amenable to calculus, that produces the canonical counterexamples to the continuity-
differentiability implication, and that underlies the binomial series. Master it,
and the entire class of algebraic functions becomes differentiable by a single
mechanical procedure.
  `,
  examples: [
    "d/dx (x^(1/2)) = (1/2)x^(−1/2) = 1/(2√x); domain of f': (0, ∞)",
    "d/dx (x^(3/2)) = (3/2)x^(1/2) = (3/2)√x; domain of f': [0, ∞)",
    "d/dx (x^(2/3)) = (2/3)x^(−1/3) = 2/(3∛x); undefined at 0",
    "d/dx (x^(5/3)) = (5/3)x^(2/3)",
    "d/dx (x^(7/4)) = (7/4)x^(3/4)",
    "d/dx (x^(−1/2)) = (−1/2)x^(−3/2) = −1/(2x^(3/2))",
    "d/dx (x^(−3/2)) = (−3/2)x^(−5/2) = −3/(2x^(5/2))",
    "d/dx (√(3x² + 2)) = (1/2)(3x² + 2)^(−1/2)·6x = 3x/√(3x² + 2) (Chain Rule)",
    "d/dx ((x² + 1)^(3/2)) = (3/2)(x² + 1)^(1/2)·2x = 3x√(x² + 1) (Chain Rule)",
    "d/dx (∛(2x² + 5)) = (1/3)(2x² + 5)^(−2/3)·4x = 4x/[3(2x² + 5)^(2/3)] (Chain Rule)",
    "d/dx ((2x + 1)^(3/2)) = (3/2)(2x + 1)^(1/2)·2 = 3√(2x + 1) (Chain Rule)",
    "d/dx (x^(−2/3)·(x² + 1)^(1/2)) requires Product Rule + Chain Rule see §14 Problem 5",
    "Rational Power Rule proof via implicit differentiation on yⁿ = x^m gives (m/n)x^(m/n − 1)",
    "Continuity vs. differentiability: √x is continuous at 0, f'(0⁺) = +∞ (vertical tangent)",
    "x^(2/3) has cusp at 0: f'(0⁺) = +∞, f'(0⁻) = −∞, so not differentiable at 0",
    "x^(1/3) has vertical tangent at 0: f'(0⁺) = f'(0⁻) = +∞",
    "x^(3/2) is differentiable at 0 from the right: f'(0⁺) = 0 (finite one-sided derivative)",
    "Tangent line to f(x) = x^(3/2) at x = 4: slope (3/2)(2) = 3, point (4, 8), line y = 3x − 4",
    "Implicit differentiation with rational powers: x^(2/3) + y^(2/3) = 1 ⇒ y' = −∛(y/x)",
    "Integration of rational powers: ∫ x^(1/2) dx = (2/3)x^(3/2) + C; ∫ x^(−1/2) dx = 2√x + C",
    "∫ x^(2/3) dx = (3/5)x^(5/3) + C; ∫ x^(−3/2) dx = −2/√x + C",
    "Exceptional integration case: ∫ x^(−1) dx = ln|x| + C (the exponent r = −1 produces the logarithm)",
    "Binomial series: (1 + x)^(1/2) = 1 + (1/2)x − (1/8)x² + (1/16)x³ − … for |x| < 1",
    "Real-exponent Power Rule via exponential-logarithm: x^r = e^(r ln x) ⇒ d/dx = r·x^(r−1), x > 0",
    "Common error: d/dx (x^(3/2)) = x^(1/2) (forgot the 3/2 multiplier)",
    "Common error: 5/3 − 1 = 4/5 (wrong fraction subtraction); correct is 5/3 − 3/3 = 2/3",
    "Common error: d/dx ((2x + 1)^(3/2)) = (3/2)(2x + 1)^(1/2) (forgot the inner derivative 2)",
    "Domain of f vs. domain of f': √x has domain [0, ∞), but f'(x) = 1/(2√x) has domain (0, ∞)",
    "Term-by-term differentiation: f(x) = 3x^(7/3) − 4x^(5/2) + 6x^(1/2) ⇒ f'(x) = 7x^(4/3) − 10x^(3/2) + 3x^(−1/2)",
    "f(x) = 4x^(5/2) − 3x^(3/2) + 7x^(1/2) ⇒ f'(x) = 10x^(3/2) − (9/2)x^(1/2) + (7/2)x^(−1/2)",
  ],
};

export default topic;