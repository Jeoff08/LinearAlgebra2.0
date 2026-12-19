// filename: theorems-on-limits-calculus.ts

const topic = {
  id: "theorems-on-limits-calculus",
  title: "Theorems on Limits of Functions A Calculus Perspective",
  summary:
    "The limit laws constant, identity, constant multiple, sum, difference, product, quotient, power, root, composition, polynomial, rational, direct substitution, and the squeeze theorem. In calculus these are the algebraic structure of the limit: the source of every continuity theorem, the engine of every differentiation rule (Sum, Product, Quotient, Chain), the justification for direct substitution and L'Hôpital's rule, the proof of the standard trigonometric limits that found the derivatives of sine and cosine, and the framework in which the derivative and integral are defined as limits.",
  details: `
The limit laws are introduced in Algebra and Precalculus as rules for computing limits quickly. In Calculus they are something deeper: they are the **algebraic structure of the limit operation**, and they are the reason calculus can be built on limits at all. Every continuity theorem is a limit law restated for continuous functions. Every differentiation rule (Sum, Product, Quotient, Chain) is a limit law applied to difference quotients. The squeeze theorem is the proof technique behind the standard trigonometric limits that found the derivatives of sine and cosine. This expanded treatment traces each theorem from its statement to its calculus role.

  • Core insight:   the limit laws are the algebra that makes calculus computable.
  • Limit → continuity:   each law has a continuity counterpart.
  • Limit → derivative:   each law has a differentiation counterpart.
  • Limit → integral:     linearity of the integral is a limit law.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE STRUCTURE OF THE LIMIT LAWS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose lim(x→a) f(x) = L and lim(x→a) g(x) = M, both finite. The limit laws:

  Constant:           lim(x→a) c = c
  Identity:           lim(x→a) x = a
  Constant Multiple:  lim(x→a) c·f(x) = c·L
  Sum:                lim(x→a) [f(x) + g(x)] = L + M
  Difference:         lim(x→a) [f(x) - g(x)] = L - M
  Product:            lim(x→a) [f(x)·g(x)] = L·M
  Quotient:           lim(x→a) f(x)/g(x) = L/M,   provided M ≠ 0
  Power:              lim(x→a) [f(x)]ⁿ = Lⁿ,        n positive integer
  Root:               lim(x→a) ⁿ√(f(x)) = ⁿ√L,      provided the root is defined
  Composition:        lim(x→a) g(f(x)) = g(L),      provided g is continuous at L
  Squeeze:            if g(x) ≤ f(x) ≤ h(x) near a and lim g = lim h = L, then lim f = L.

What the laws say, structurally:

  • The first nine laws say the limit operation is a **homomorphism** from the
    algebra of functions (with +, −, ×, ÷, powers, roots) to the algebra of real
    numbers. Limits respect all the algebraic operations.

  • The composition law says the limit operation commutes with **continuous
    functions**: you can pass a continuous function through a limit.

  • The squeeze theorem says the limit respects **order**: if a function is
    trapped, its limit is trapped too.

These three structural facts homomorphism, composition with continuous functions,
order preservation are the entire content of the limit laws. Everything else is
a special case.

Calculus significance:

  • Because the limit is a homomorphism, all polynomial and rational functions
    have limits computable by substitution (Polynomial and Rational Limit Theorems).

  • Because the limit commutes with continuous functions, direct substitution works
    for every continuous function (Direct Substitution Theorem).

  • Because the limit respects order, oscillating functions can be squeezed to a
    limit (Squeeze Theorem) which is how the trigonometric limits are proved.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONSTANT AND IDENTITY THE BASE CASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  CONSTANT:   lim(x→a) c = c
    A constant function does not change, so its limit is its value.

  IDENTITY:   lim(x→a) x = a
    As x approaches a, the value of x approaches a.

These two are the atoms from which every other limit is built:

  • Base cases for the continuity theorems: constant and identity functions are
    continuous everywhere, established directly from lim = value.

  • Base cases for polynomial limits: the identity function and constants generate
    every polynomial through the algebraic operations, so their limits (via the
    sum, product, and constant multiple laws) generate every polynomial limit.

  • Foundation for the power rule: (xⁿ)' = nxⁿ⁻¹ is proved using the binomial
    expansion of (x + h)ⁿ, whose limit computation ultimately rests on the identity
    and constant limits.

  • Foundation for direct substitution: every elementary function is built from
    constants, x, and the transcendental functions, and the continuity of each
    is established by starting from these base cases.

The identity law lim(x→a) x = a is essentially the ε–δ definition for the simplest possible function but it is the seed from which all limit computation grows.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. LINEARITY SUM, DIFFERENCE, CONSTANT MULTIPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  SUM:               lim [f(x) + g(x)] = L + M
  DIFFERENCE:        lim [f(x) - g(x)] = L - M
  CONSTANT MULTIPLE: lim [c·f(x)] = c·L

Combined statement (linearity):

  lim(x→a) [α f(x) + β g(x)] = α L + β M,   for any constants α, β.

The limit operation is **linear**. This single statement is the source of three
separate linearity properties in calculus:

  • Linearity of continuity:
      f, g continuous at a  ⇒  αf + βg continuous at a.
    (The Sum, Difference, and Constant Multiple continuity theorems.)

  • Linearity of the derivative:
      (αf + βg)' = αf' + βg'.
    This is the Sum Rule and Constant Multiple Rule literally the limit-law
    linearity applied to difference quotients.

  • Linearity of the integral:
      ∫(αf + βg) = α∫f + β∫g.
    The Riemann sum Σ(αf(xᵢ) + βg(xᵢ))Δx = αΣf(xᵢ)Δx + βΣg(xᵢ)Δx, and the
    limit of the sum is the sum of the limits by the Sum Law. Linearity of the
    integral is a direct consequence of the Sum and Constant Multiple limit laws.

The linearity of the limit is the single most important structural fact of
calculus: differentiation, integration, and continuity all inherit it. Without
the sum and constant multiple laws, none of these could be proved from the limit
definition.

Examples:
  lim(x→2) (x² + 3x) = lim x² + lim 3x = 4 + 6 = 10.       (Sum + Constant Multiple)
  lim(x→3) (x² - 2x) = lim x² - lim 2x = 9 - 6 = 3.         (Difference)
  lim(x→2) 5x² = 5·lim x² = 5·4 = 20.                        (Constant Multiple)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PRODUCT THEOREM AND THE PRODUCT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  PRODUCT:  lim(x→a) [f(x)·g(x)] = L·M.

The Product Theorem extends to any finite number of factors by repeated application:

  lim [f₁ f₂ … fₙ] = lim f₁ · lim f₂ · … · lim fₙ.

Calculus significance:

  • Polynomial limits: xⁿ = x·x·…·x (n factors), so lim xⁿ = aⁿ (Product Theorem
    applied n times). Combined with linearity, this gives the Polynomial Limit
    Theorem: lim P(x) = P(a) for every polynomial P.

  • Product continuity theorem: the product of continuous functions is
    continuous. This is the Product Theorem applied to lim = f(a), lim = g(a).

  • Product Rule for derivatives:
      (fg)' = f'g + fg'.
    The proof expands the difference quotient of fg:
      [f(x+h)g(x+h) − f(x)g(x)] / h
        = f(x+h)[g(x+h) − g(x)]/h + g(x)[f(x+h) − f(x)]/h
        → f(x)g'(x) + g(x)f'(x).
    The limit of each term is computed using the Product Theorem and the Sum
    Theorem on the difference quotients. The Product Rule is the Product Theorem
    applied to a decomposition of the difference quotient structurally the same
    law, at the "slope level" instead of the "value level."

  • Power functions: lim (f(x))ⁿ = (lim f(x))ⁿ by the Product Theorem applied
    n times. This is also the Power Theorem.

Example:
  lim(x→2) (x)(x + 3) = (lim x)·(lim (x + 3)) = 2 · 5 = 10.   (Product Theorem)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. QUOTIENT THEOREM AND THE QUOTIENT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  QUOTIENT:  lim(x→a) f(x)/g(x) = L/M,   provided M ≠ 0.

The condition M ≠ 0 is essential: if the denominator approaches zero, the Quotient
Theorem cannot be applied, and the limit must be analysed by other means
(indeterminate forms, infinite limits, or L'Hôpital's rule).

Calculus significance:

  • Rational function limits: for P/Q with Q(a) ≠ 0, lim P/Q = P(a)/Q(a) by
    the Rational Function Limit Theorem (Quotient + Polynomial laws).

  • Quotient continuity theorem: the quotient of continuous functions is
    continuous wherever the denominator is nonzero. This is the source of the
    rational function continuity theorem.

  • Quotient Rule for derivatives:
      (f/g)' = (f'g − fg')/g².
    The proof writes the difference quotient of f/g as a single fraction:
      [f(x+h)/g(x+h) − f(x)/g(x)]/h
        = [f(x+h)g(x) − f(x)g(x+h)] / [h · g(x+h)g(x)]
        = ([f(x+h) − f(x)]g(x) − f(x)[g(x+h) − g(x)]) / [h · g(x+h)g(x)]
        → (f'(x)g(x) − f(x)g'(x)) / g(x)².
    Each step uses the Sum, Product, and Quotient laws and the fact that g(x) ≠ 0
    implies g(x+h) ≠ 0 for h near 0.

  • L'Hôpital's rule the limiting case: when M = 0 and L = 0 (the 0/0 form),
    the Quotient Theorem fails, and L'Hôpital's rule replaces it:
      lim f/g = lim f'/g'   (under differentiability hypotheses).
    L'Hôpital's rule is essentially a "second-order" replacement for the Quotient
    Theorem when the direct quotient is indeterminate. It is the Quotient Theorem's
    derivative-level analogue.

Example:
  lim(x→2) (x² + 1)/(x + 3) = (4 + 1)/(2 + 3) = 5/5 = 1.   (Quotient Theorem)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. POWER AND ROOT THEOREMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POWER:  lim(x→a) [f(x)]ⁿ = Lⁿ,   n positive integer.
  ROOT:   lim(x→a) ⁿ√(f(x)) = ⁿ√L,   provided the root is defined.

Both follow from the Product Theorem (power) and the continuity of the root
function (root). Their calculus significance:

  • Power Theorem → Power Rule for differentiation:
      (xⁿ)' = nxⁿ⁻¹.
    The proof expands (x+h)ⁿ by the binomial theorem, and the limit of the
    difference quotient computes to nxⁿ⁻¹ using the identity and constant laws.
    The continuity version of the Power Theorem gives continuity of fⁿ; the
    differentiation version (Power Rule) gives the derivative.

  • Power Theorem → polynomial continuity and differentiation:
    Polynomials are continuous (Power + Sum + Constant Multiple) and have
    derivatives computable by the Power Rule term by term.

  • Root Theorem → differentiability of √x:
    √x is continuous on [0, ∞) (Root Theorem) but not differentiable at 0:
    the derivative 1/(2√x) has an infinite right-hand limit. Continuity from the
    Root Theorem, non-differentiability from the derivative's behaviour the
    canonical example of the distinction.

  • Root Theorem → fractional powers:
    x^(p/q) = q-th root of xᵖ is continuous where defined. Its derivative uses the
    chain rule: (x^(p/q))' = (p/q)x^(p/q − 1).

  • Root Theorem → integrability: continuity of √x on [0, 1] makes it
    Riemann integrable there, and ∫√x dx = (2/3)x^(3/2) + C.

Examples:
  lim(x→2) (x + 1)³ = (lim(x→2)(x + 1))³ = 3³ = 27.        (Power Theorem)
  lim(x→4) √(x + 5) = √(lim(x→4)(x + 5)) = √9 = 3.          (Root Theorem)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. COMPOSITION THEOREM AND THE CHAIN RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  COMPOSITION:  lim(x→a) g(f(x)) = g(lim(x→a) f(x)) = g(L),
                provided g is continuous at L.

The composition law is the statement that **continuous functions commute with
limits**:

  For continuous g:   lim(x→a) g(f(x)) = g(lim(x→a) f(x)).

This is the "passing limits through continuous functions" identity, and it is the
most useful limit law in practice.

Calculus significance:

  • Direct Substitution Theorem: if f is continuous at a, then
    lim(x→a) f(x) = f(a). The Direct Substitution Theorem is the composition law
    applied to the trivial decomposition f = f ∘ id.

  • Trigonometric limits: lim(x→a) sin(x) = sin(a), lim(x→a) cos(x) = cos(a)
    because sine and cosine are continuous. This is the Composition Theorem
    applied to g = sin and f = id.

  • Chain Rule for derivatives the differentiation counterpart:
      (g ∘ f)'(a) = g'(f(a)) · f'(a).
    The chain rule's proof uses the Composition Theorem in the form
      lim(h→0) [g(f(a+h)) − g(f(a))] / h
        = lim [g(f(a+h)) − g(f(a))]/[f(a+h) − f(a)] · [f(a+h) − f(a)]/h.
    The limit of the first factor is g'(f(a)) (via the definition of the derivative
    at the point f(a)), and the limit of the second factor is f'(a). The
    composition law justifies passing the derivative limit through the inner
    function.

  • L'Hôpital's rule depends on the composition law for continuity of g'
    evaluated at L, when the limit is of the form f(x)/g(x) with f and g continuous.

  • Standard limits via composition:
      lim(x→0) sin(x²)/x² = 1, because the inner function x² → 0 and the outer
      function sin(u)/u → 1 as u → 0. The composition law replaces the inner limit.

Example:
  lim(x→3) sin(πx) = sin(lim(x→3) πx) = sin(3π) = 0.  (Composition with continuous sin)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. POLYNOMIAL AND RATIONAL LIMIT THEOREMS THE MAJOR COROLLARIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two big corollaries that make limit computation practical:

  POLYNOMIAL LIMIT THEOREM:
    For any polynomial P(x) = aₙxⁿ + … + a₁x + a₀,
      lim(x→a) P(x) = P(a).
    Proof: identity → xⁿ (Power Theorem) → aₖxᵏ (Constant Multiple) →
    sum of terms (Sum Theorem). Each term's limit is computable by the construction
    laws, and the polynomial's limit is their sum.

  RATIONAL FUNCTION LIMIT THEOREM:
    For any rational function R(x) = P(x)/Q(x) with Q(a) ≠ 0,
      lim(x→a) R(x) = P(a)/Q(a).
    Proof: Polynomial Limit Theorem applied to P and Q, plus Quotient Theorem
    applied to the ratio (valid because Q(a) ≠ 0).

Calculus significance:

  • Direct substitution works for polynomials and rationals the two most
    common function classes in calculus wherever the function is defined.

  • Continuity of polynomials follows from the same construction:
    polynomials are continuous everywhere, rationals continuous on their domains.
    These are the two main continuity theorems from the continuity topic.

  • Every limit of a polynomial or rational function is computational except
    at the zeros of the denominator where the Quotient Theorem fails and other
    techniques are needed.

Examples:
  lim(x→2) (3x³ − 2x + 5) = 3(8) − 4 + 5 = 25.        (Polynomial Limit Theorem)
  lim(x→2) (x² + 1)/(x + 4) = (4 + 1)/(2 + 4) = 5/6.  (Rational Limit Theorem)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. DIRECT SUBSTITUTION THEOREM THE OPERATIONAL FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DIRECT SUBSTITUTION:  If f is continuous at a, then lim(x→a) f(x) = f(a).

This is the most-used limit law in practice, because most functions encountered in
calculus are continuous on their domains.

Calculus significance:

  • Every derivative computation starts with direct substitution of a value into
    f(x), f'(x), or f''(x). The Direct Substitution Theorem is what makes
    "evaluate f'(3)" a legitimate operation: f' is often continuous at 3, so
    lim(x→3) f'(x) = f'(3).

  • Every evaluation of a definite integral at a point (F(b), F(a)) is direct
    substitution, justified by the continuity of the antiderivative F.

  • Every optimization step in calculus uses direct substitution to compute
    f(a) at critical points a and at endpoints.

  • When direct substitution fails (0/0, ∞/∞, etc.), the function is *not*
    continuous at a the failure tells you exactly where the singularity is,
    and the techniques of Section 10 take over.

Example:
  lim(x→3) (x² + 2x − 1) = 9 + 6 − 1 = 14.  (Direct Substitution polynomial)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WHEN THE LIMIT LAWS FAIL INDETERMINATE FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The limit laws require their hypotheses:
  • Sum, Difference, Product: both individual limits must exist and be finite.
  • Quotient: denominator limit must be nonzero.
  • Composition: outer function must be continuous at the inner limit.
  • Squeeze: bounds must exist and match.

When these hypotheses fail, the limit may still exist but the laws cannot be
applied directly. The common failure modes:

  • 0/0 (Quotient Theorem fails): factor, rationalize, or use L'Hôpital.
      lim(x→2) (x² − 4)/(x − 2): factor → lim(x→2) (x + 2) = 4.
      lim(x→0) (√(x+1) − 1)/x: rationalize → lim(x→0) 1/(√(x+1) + 1) = 1/2.
      lim(x→0) sin(x)/x: squeeze → 1.

  • ∞/∞ (Quotient Theorem fails): divide by the dominant term, or use L'Hôpital.
      lim(x→∞) (3x² + 2x − 1)/(x² − 5) = 3  (ratio of leading coefficients).

  • 0·∞ (Product Theorem fails): rewrite as 0/0 or ∞/∞ and apply L'Hôpital.
      lim(x→0⁺) x ln x = lim ln(x)/(1/x) = 0.

  • ∞ − ∞ (Difference Theorem fails): combine into a single fraction, or use
    the conjugate.
      lim(x→0) [1/x − 1/(x² + x)] = lim 1/(x + 1) = 1.

  • Composition failure: if g is discontinuous at L = lim f(x), the composition
    law fails.
      lim(x→0) sgn(x²) inner function x² → 0 from the right, and sgn is
      discontinuous at 0, but sgn(x²) = 1 for x ≠ 0, so the limit is 1.
      The composition law does not apply at the discontinuity, but the limit
      still exists because the inner function never crosses the discontinuity.

The failure of a limit law is not the failure of the limit it is the signal that
the limit computation requires techniques beyond the algebra of the laws.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE SQUEEZE THEOREM AND THE TRIGONOMETRIC LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  SQUEEZE THEOREM:  If g(x) ≤ f(x) ≤ h(x) near a (except possibly at a) and
                    lim(x→a) g(x) = lim(x→a) h(x) = L,
                    then lim(x→a) f(x) = L.

The squeeze theorem is the only limit theorem that exploits inequalities. It is
the tool for functions whose limit cannot be computed algebraically or by
substitution the classic case being oscillating functions.

Calculus significance:

  • The standard trigonometric limit lim(x→0) sin(x)/x = 1 is proved by
    the squeeze theorem using the geometric inequality
      cos x < sin x / x < 1   for 0 < |x| < π/2.
    Since lim(x→0) cos x = 1 and lim(x→0) 1 = 1, the squeeze gives the limit.

  • The second trigonometric limit lim(x→0) (1 − cos x)/x = 0 follows
    from the half-angle identity and the standard limit, or directly by squeeze.

  • These two limits are the derivatives of sin and cos at 0:
      sin'(0) = lim(h→0) [sin(h) − sin(0)]/h = lim(h→0) sin(h)/h = 1.
      cos'(0) = lim(h→0) [cos(h) − cos(0)]/h = lim(h→0) (cos(h) − 1)/h = 0.
    So the entire differentiation theory of sine and cosine rests on the
    squeeze theorem through the standard limits.

  • The sum formulas for sin and cos convert the derivative limits at general
    x to the standard limits at 0:
      sin'(x) = lim [sin(x+h) − sin(x)]/h
              = lim [sin(x)cos(h) + cos(x)sin(h) − sin(x)]/h
              = sin(x)·lim[(cos(h) − 1)/h] + cos(x)·lim[sin(h)/h]
              = sin(x)·0 + cos(x)·1 = cos(x).

  • Squeeze for oscillating limits:
      lim(x→0) x² sin(1/x) = 0 squeeze via −x² ≤ x² sin(1/x) ≤ x².
      lim(x→0) x sin(1/x) = 0 squeeze via |x sin(1/x)| ≤ |x|.
      lim(x→0) x² cos(1/x) = 0 squeeze via −x² ≤ x² cos(1/x) ≤ x².

  • Squeeze for limits at infinity:
      lim(x→∞) sin(x)/x = 0 squeeze via −1/x ≤ sin(x)/x ≤ 1/x.

  • Proof of the derivatives of sin and cos the entire trigonometric
    differentiation theory depends on the squeeze theorem.

Example:
  −x² ≤ x² sin(1/x) ≤ x², lim(x→0) ±x² = 0 ⇒ lim(x→0) x² sin(1/x) = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. DICTIONARY LIMIT LAWS TO CONTINUITY THEOREMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every limit law has a continuity counterpart, obtained by substituting lim f = f(a)
and lim g = g(a):

  LIMIT LAW                          CONTINUITY THEOREM
  ──────────────────────────────     ──────────────────────────────────────────
  lim(f + g) = L + M                 f + g continuous at a if f, g are.
  lim(f − g) = L − M                 f − g continuous at a if f, g are.
  lim(cf) = cL                       cf continuous at a if f is.
  lim(fg) = LM                       fg continuous at a if f, g are.
  lim(f/g) = L/M (M ≠ 0)             f/g continuous at a if f, g are and g(a) ≠ 0.
  lim(fⁿ) = Lⁿ                       fⁿ continuous at a if f is.
  lim(ⁿ√f) = ⁿ√L                     ⁿ√f continuous at a if f is and root is defined.
  lim g(f(x)) = g(L)                 g ∘ f continuous at a if f is at a and g at f(a).
  lim c = c                          Constant function continuous everywhere.
  lim x = a                          Identity function continuous everywhere.

The continuity theorems are not separate facts they are the limit laws written
in the language of continuity. The dictionary between the two is exact.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. DICTIONARY LIMIT LAWS TO DIFFERENTIATION RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The differentiation rules are the limit laws applied to difference quotients:

  LIMIT LAW                          DIFFERENTIATION RULE
  ──────────────────────────────     ──────────────────────────────────────────
  lim(f + g) = L + M                 (f + g)' = f' + g'
  lim(f − g) = L − M                 (f − g)' = f' − g'
  lim(cf) = cL                       (cf)' = c·f'
  lim(fg) = LM                       (fg)' = f'g + fg'
  lim(f/g) = L/M (M ≠ 0)             (f/g)' = (f'g − fg')/g²
  lim(fⁿ) = Lⁿ                       (xⁿ)' = nxⁿ⁻¹
  lim g(f(x)) = g(L)                 (g ∘ f)' = g'(f(a))·f'(a)

Every differentiation rule is the corresponding limit law applied to the difference
quotient. The dictionary is exact: the limit laws give the differentiation rules.

  Differentiability ⇒ Continuity ⇒ Limit exists.

Every differentiation rule implies the corresponding continuity theorem, because
differentiable functions are continuous. But continuity does not imply
differentiability the absolute value is continuous everywhere but not
differentiable at 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. LIMIT LAWS AND INTEGRATION LINEARITY OF THE INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Riemann integral is a limit of Riemann sums:

  ∫ from a to b f(x) dx = lim(n→∞) Σᵢ f(xᵢ*) Δx.

Linearity of the integral is a direct consequence of the limit laws:

  ∫ from a to b [αf(x) + βg(x)] dx
    = lim Σ [αf(xᵢ*) + βg(xᵢ*)] Δx
    = lim [α Σ f(xᵢ*)Δx + β Σ g(xᵢ*)Δx]
    = α lim Σ f(xᵢ*)Δx + β lim Σ g(xᵢ*)Δx     (Sum and Constant Multiple limit laws)
    = α∫f(x) dx + β∫g(x) dx.

The linearity of the integral one of its most-used properties is nothing but
the Sum and Constant Multiple limit laws applied to Riemann sums. Every time we
write ∫(f + g) = ∫f + ∫g, we are using the limit laws.

Similarly:

  • Linearity of the definite integral over intervals: ∫ from a to b f + ∫ from b to c f = ∫ from a to c f is a limit-law statement about the sum of Riemann sums.

  • FTC: the proof uses the squeeze theorem (in the form of the Extreme Value Theorem) and the limit laws.

  • u-substitution: the chain rule run backwards, which is the composition limit law run backwards.

Every integration technique ultimately rests on the limit laws.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. LIMIT LAWS AND L'HÔPITAL'S RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Quotient Theorem requires the denominator limit to be nonzero. When it is zero
and the numerator is also zero (0/0), or both are infinite (∞/∞), L'Hôpital's rule
provides a replacement:

  If lim f(x) = 0 = lim g(x),   or   lim f(x) = ±∞ = lim g(x),
  and f, g are differentiable near a, and g'(x) ≠ 0 near a, and lim f'/g' exists,
  then lim f/g = lim f'/g'.

The proof of L'Hôpital's rule uses the limit laws heavily:

  • The Sum and Product laws structure the difference quotients of f and g.
  • The Composition law passes the limit through the continuous function g'/f'.
  • The Squeeze theorem is used to bound the error term in the rigorous proof.

L'Hôpital's rule is not a new law it is the Quotient Theorem extended to the
case where the direct quotient is undefined, with the derivative taking over the
role of the original function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. FULL WORKED EXAMPLES LIMIT LAWS IN ACTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1:  Evaluate lim(x→4) [√(x² + 9) + 2x − 1] / (x + 1).

  Step 1 Direct substitution attempt:
    At x = 4:
      √(16 + 9) + 8 − 1 = √25 + 7 = 5 + 7 = 12.
      Denominator: 4 + 1 = 5.
      Result: 12/5.

  Since the denominator is nonzero, the Quotient Theorem applies, and the limit is
  12/5.

  Step 2 Justify via the limit laws:
    lim(x→4) x² = 16                          (Identity + Power)
    lim(x→4) (x² + 9) = 25                    (Sum + Constant)
    lim(x→4) √(x² + 9) = √25 = 5              (Root Theorem)
    lim(x→4) 2x = 8                            (Constant Multiple + Identity)
    lim(x→4) [√(x² + 9) + 2x − 1] = 5 + 8 − 1 = 12  (Sum, Difference)
    lim(x→4) (x + 1) = 5                       (Sum, Identity, Constant)
    lim(x→4) [numerator/denominator] = 12/5    (Quotient, since 5 ≠ 0)

  Conclusion:  lim(x→4) [√(x² + 9) + 2x − 1] / (x + 1) = 12/5.

Problem 2:  Evaluate lim(x→0) [sin(3x) / x].

  Direct substitution gives 0/0 indeterminate. The Quotient Theorem fails.

  Rewrite:  sin(3x)/x = 3 · sin(3x)/(3x).

  Let u = 3x. As x → 0, u → 0. Then sin(3x)/(3x) = sin(u)/u → 1 (standard limit).
  So the original limit is:
    lim(x→0) 3 · sin(3x)/(3x) = 3 · 1 = 3.

  Justification:  The standard limit lim(u→0) sin(u)/u = 1 is proved by the
  squeeze theorem. The Composition law then transfers the standard limit
  through u = 3x: as x → 0, u → 0, and sin(u)/u → 1.

  Conclusion:  lim(x→0) sin(3x)/x = 3.

Problem 3:  Evaluate lim(x→0) [√(1 + x) − 1] / x.

  Direct substitution gives 0/0 indeterminate.

  Rationalize:
    [√(1 + x) − 1]/x · [√(1 + x) + 1]/[√(1 + x) + 1]
    = [(1 + x) − 1] / [x(√(1 + x) + 1)]
    = x / [x(√(1 + x) + 1)]
    = 1 / [√(1 + x) + 1].

  Now direct substitution:
    lim(x→0) 1 / [√(1 + x) + 1] = 1 / [√1 + 1] = 1/2.

  Justification:  The limit of the simplified expression uses the Root, Sum, and
  Quotient laws (denominator limit = 2 ≠ 0).

  Interpretation:  This limit is f'(0) for f(x) = √(1 + x). The rationalization
  computation is the limit definition of the derivative in action.

  Conclusion:  lim(x→0) [√(1 + x) − 1]/x = 1/2.

These three problems show the full range of the limit laws:
  • Problem 1 is a direct application of the polynomial/root/quotient laws.
  • Problem 2 uses the standard trigonometric limit (squeeze theorem) with
    composition and constant multiple.
  • Problem 3 uses algebraic manipulation to eliminate an indeterminate form,
    then the elementary limit laws on the simplified expression.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  LIMIT LAWS (assuming lim f = L, lim g = M, both finite)
    Constant:           lim(x→a) c = c
    Identity:           lim(x→a) x = a
    Constant multiple:  lim(x→a) cf(x) = cL
    Sum:                lim(x→a) [f(x) + g(x)] = L + M
    Difference:         lim(x→a) [f(x) − g(x)] = L − M
    Product:            lim(x→a) [f(x)g(x)] = LM
    Quotient:           lim(x→a) f(x)/g(x) = L/M,   M ≠ 0
    Power:              lim(x→a) [f(x)]ⁿ = Lⁿ
    Root:               lim(x→a) ⁿ√(f(x)) = ⁿ√L,     provided the root is defined
    Composition:        lim(x→a) g(f(x)) = g(L),     g continuous at L
    Squeeze:            g ≤ f ≤ h and lim g = lim h = L ⇒ lim f = L

  MAJOR COROLLARIES
    Polynomial:         lim P(x) = P(a) for every polynomial P.
    Rational:           lim P/Q = P(a)/Q(a) if Q(a) ≠ 0.
    Direct substitution: lim(x→a) f(x) = f(a) if f is continuous at a.

  INDETERMINATE FORMS (limit laws fail; techniques required)
    0/0,  ∞/∞,  0·∞,  ∞ − ∞,  0⁰,  ∞⁰,  1^∞.

  TECHNIQUES FOR INDETERMINATE FORMS
    0/0:        factoring, rationalizing, L'Hôpital, trig identities, squeeze.
    ∞/∞:        divide by dominant term, L'Hôpital.
    0·∞:        rewrite as 0/0 or ∞/∞, then L'Hôpital.
    ∞ − ∞:      common denominator, conjugate, factor.
    Powers:      take ln, then L'Hôpital.

  STANDARD LIMITS (squeeze theorem proofs)
    lim(x→0) sin(x)/x = 1
    lim(x→0) (1 − cos x)/x = 0
    lim(x→0) tan(x)/x = 1
    lim(x→0) (eˣ − 1)/x = 1
    lim(x→0) ln(1 + x)/x = 1
    lim(x→0) (1 + x)^(1/x) = e
    lim(x→∞) (1 + 1/x)^x = e

  DICTIONARY TO CONTINUITY
    Each limit law ⇒ corresponding continuity theorem (lim ↔ f(a)).
    Sum → sum continuous.  Product → product continuous.  Quotient → quotient
    continuous where denominator ≠ 0.  Composition → composition continuous.
    Constant and Identity → constant and identity continuous.

  DICTIONARY TO DIFFERENTIATION
    Sum Law → (f + g)' = f' + g'.
    Difference Law → (f − g)' = f' − g'.
    Constant Multiple → (cf)' = cf'.
    Product Law → (fg)' = f'g + fg'.
    Quotient Law → (f/g)' = (f'g − fg')/g².
    Power Law → (xⁿ)' = nxⁿ⁻¹.
    Composition Law → (g ∘ f)' = g'(f(a))·f'(a).

  DICTIONARY TO INTEGRATION
    Linearity: ∫(αf + βg) = α∫f + β∫g   (Sum + Constant Multiple limit laws
                                          applied to Riemann sums).

  SQUEEZE THEOREM KEY USES
    Standard trig limits (sin x / x, (1 − cos x)/x).
    Oscillating products (x² sin(1/x) → 0, x sin(1/x) → 0).
    Limits at infinity with bounded oscillation (sin(x)/x → 0 as x → ∞).
    Derivative of sin and cos (through the standard limits).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The limit laws say that the limit operation is a homomorphism (respects the
  algebra of functions), commutes with continuous functions, and respects order.
  In calculus, these structural facts are what make the derivative and integral
  computable.

The five operational truths:

  1. The limit laws are the algebra of the limit operation.
       Constant, identity, sum, difference, constant multiple, product, quotient,
       power, root, composition all say that the limit of a combination is the
       combination of the limits. The limit is a well-behaved algebraic object.

  2. Each limit law generates a continuity theorem.
       Substituting lim = f(a) into each limit law gives the corresponding
       continuity theorem. The continuity theorems are not separate facts; they
       are the limit laws written in the language of continuity.

  3. Each limit law generates a differentiation rule.
       Applying each limit law to the difference quotient gives the corresponding
       differentiation rule: Sum → Sum Rule, Product → Product Rule, Quotient →
       Quotient Rule, Composition → Chain Rule. The entire differentiation theory
       is the limit laws applied to slopes.

  4. The squeeze theorem is the proof technique for the trigonometric limits.
       The standard limits sin(x)/x → 1 and (1 − cos x)/x → 0 are proved by
       squeezing. These limits are exactly the derivatives of sin and cos at 0,
       so the entire trigonometric differentiation theory depends on the squeeze
       theorem.

  5. The limit laws are linear (sum, difference, constant multiple) and the
     linearity propagates to continuity, differentiation, and integration.
       Linearity of the limit is the source of linearity of continuity, of the
       derivative, and of the integral. Every time we write "derivative of a sum
       is the sum of derivatives" or "integral of a sum is the sum of integrals,"
       we are using the Sum and Constant Multiple limit laws.

The limit laws are not just computational shortcuts they are the algebraic
infrastructure of calculus. Every continuity theorem, every differentiation rule,
every standard limit, every integral linearity, and L'Hôpital's rule all stand on
the foundation of these laws. Master them, and the rest of calculus becomes
structurally readable: the "rules of calculus" are the limit laws, written in
different languages for different operations.
  `,
  examples: [
    "lim(x→3) 5 = 5 (Constant Theorem)",
    "lim(x→5) x = 5 (Identity Theorem)",
    "lim(x→2) 5x² = 5·4 = 20 (Constant Multiple Theorem)",
    "lim(x→2) (x² + 3x) = 4 + 6 = 10 (Sum Theorem)",
    "lim(x→3) (x² − 2x) = 9 − 6 = 3 (Difference Theorem)",
    "lim(x→2) (x)(x+3) = (2)(5) = 10 (Product Theorem)",
    "lim(x→2) (x²+1)/(x+3) = 5/5 = 1 (Quotient Theorem; denominator nonzero)",
    "lim(x→2) (x+1)³ = 3³ = 27 (Power Theorem)",
    "lim(x→4) √(x+5) = √9 = 3 (Root Theorem)",
    "lim(x→2) (3x³ − 2x + 5) = 25 (Polynomial Limit Theorem direct substitution)",
    "lim(x→2) (x² + 1)/(x + 4) = 5/6 (Rational Limit Theorem Q(2) ≠ 0)",
    "lim(x→3) (x² + 2x − 1) = 14 (Direct Substitution Theorem)",
    "lim(x→3) sin(πx) = sin(3π) = 0 (Composition Theorem with continuous sine)",
    "lim(x→0) sin(3x)/x = 3 (standard limit + composition u = 3x)",
    "lim(x→0) x² sin(1/x) = 0 (Squeeze Theorem: −x² ≤ x² sin(1/x) ≤ x²)",
    "lim(x→0) sin(x)/x = 1 (Squeeze Theorem standard limit; foundation of sin' = cos)",
    "lim(x→0) (1 − cos x)/x = 0 (Squeeze Theorem standard limit; foundation of cos' = −sin)",
    "lim(x→0) [√(1 + x) − 1]/x = 1/2 (rationalizing; also f'(0) for f(x) = √(1 + x))",
    "lim(x→4) [√(x² + 9) + 2x − 1]/(x + 1) = 12/5 (full limit-law justification)",
    "Linearity of limit: lim(αf + βg) = αL + βM source of Sum/Difference/Constant Multiple rules",
    "Linearity of continuity: sum, difference, constant multiple of continuous functions are continuous",
    "Linearity of derivative: (f + g)' = f' + g'; (cf)' = cf' Sum and Constant Multiple limit laws on difference quotients",
    "Linearity of integral: ∫(αf + βg) = α∫f + β∫g Sum and Constant Multiple limit laws on Riemann sums",
    "Product Rule correspondence: lim(fg) = LM ⇒ (fg)' = f'g + fg' (Product Law on difference quotient)",
    "Quotient Rule correspondence: lim(f/g) = L/M ⇒ (f/g)' = (f'g − fg')/g² (Quotient Law on difference quotient)",
    "Chain Rule correspondence: lim g(f(x)) = g(L) ⇒ (g ∘ f)' = g'(f(a))·f'(a) (Composition Law on difference quotient)",
    "L'Hôpital's rule: when 0/0 or ∞/∞, lim f/g = lim f'/g' the Quotient Theorem's derivative-level extension",
    "Indeterminate forms requiring techniques beyond the limit laws: 0/0, ∞/∞, 0·∞, ∞−∞, 0⁰, ∞⁰, 1^∞",
    "Composition failure: lim(x→0) sgn(x²) = 1 even though sgn is discontinuous at 0 the inner function never crosses the discontinuity",
    "Squeeze for limits at infinity: lim(x→∞) sin(x)/x = 0 via −1/x ≤ sin(x)/x ≤ 1/x",
    "Dictionary: Constant Law ↔ constant continuity; Sum Law ↔ sum continuity; Product Law ↔ product continuity; Quotient Law ↔ quotient continuity; Composition Law ↔ composition continuity",
    "Dictionary: Sum Law ↔ Sum Rule; Product Law ↔ Product Rule; Quotient Law ↔ Quotient Rule; Composition Law ↔ Chain Rule",
  ],
};

export default topic;