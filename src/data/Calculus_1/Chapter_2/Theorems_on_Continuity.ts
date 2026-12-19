// filename: theorems-on-continuity-calculus.ts

const topic = {
  id: "theorems-on-continuity-calculus",
  title: "Theorems on Continuity A Calculus Perspective",
  summary:
    "Theorems showing that continuity is preserved under addition, subtraction, constant multiples, multiplication, division (denominator nonzero), powers, roots (where defined), and composition. In calculus, these are the limit laws restated for continuity: they let us build continuous functions without checking the three conditions each time, establish that polynomials are continuous everywhere and rationals on their domains, drive the continuity of elementary functions, support the Intermediate Value Theorem and Extreme Value Theorem, and are the continuity counterpart of the differentiation rules (sum, product, quotient, chain) and the prerequisite for integrability.",
  details: `
After continuity is defined pointwise (f continuous at a ⇔ lim(x→a) f(x) = f(a)), the theorems on continuity answer the practical question: *how do we know a complicated function is continuous without checking every point?* In Algebra, these theorems are presented as construction rules. In Calculus, they are the **limit laws restated in the language of continuity** and they are what make the continuity of polynomials, rationals, and elementary functions a theorem rather than a verification exercise. This expanded treatment traces each theorem to its limit-law origin, develops the major corollaries (polynomials, rationals), connects composition to the chain rule, and shows how these theorems feed the Intermediate Value Theorem, the Extreme Value Theorem, differentiability, and integrability.

  • Core principle:  continuity is preserved by the basic operations and by composition,
                    provided the resulting expression is defined.
  • Limit-law origin: each continuity theorem is a limit law applied to lim = f(a).
  • Payoff:          polynomials continuous on ℝ; rationals continuous on their domains;
                     elementary functions continuous on their domains; IVT and EVT applicable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE LOGIC CONTINUITY THEOREMS ARE LIMIT LAWS IN DISGUISE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every continuity theorem has the same proof structure:

  Suppose f and g are continuous at a, so lim(x→a) f(x) = f(a) and lim(x→a) g(x) = g(a).
  Apply the relevant limit law:
    lim(x→a) [f(x) ⋆ g(x)] = lim f ⋆ lim g = f(a) ⋆ g(a).
  But f(a) ⋆ g(a) is the value of the combined function at a.
  So lim(x→a) [f ⋆ g](x) = [f ⋆ g](a), which is continuity at a.

So the continuity theorems are not new results they are the limit laws (§4 of the Limit topic) specialised to the continuity condition. The table:

  LIMIT LAW                              CONTINUITY THEOREM
  ─────────────────────────────────────  ─────────────────────────────────────────
  lim(f + g) = lim f + lim g             Sum of continuous functions is continuous.
  lim(f - g) = lim f - lim g             Difference of continuous functions is continuous.
  lim(cf) = c·lim f                      Constant multiple of a continuous function is continuous.
  lim(f·g) = lim f · lim g               Product of continuous functions is continuous.
  lim(f/g) = lim f / lim g (lim g ≠ 0)   Quotient is continuous where denominator ≠ 0.
  lim(fⁿ) = (lim f)ⁿ                     Power of a continuous function is continuous.
  lim(ⁿ√f) = ⁿ√(lim f)                   Root is continuous where the root is defined.
  lim(f(g(x))) = f(lim g(x))             Composition is continuous when f is continuous at g(a).

The table is the complete "algebra of continuity." It is the calculus counterpart of the algebra of limits, and it is what makes continuity a *structural* property rather than a point-by-point verification.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE TWO BASE CASES CONSTANT AND IDENTITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every construction begins with two functions whose continuity is established directly from the definition:

  CONSTANT FUNCTION:  f(x) = c
    lim(x→a) c = c = f(a) for every a.
    So f is continuous everywhere on ℝ.

  IDENTITY FUNCTION:  f(x) = x
    lim(x→a) x = a = f(a) for every a.
    So f is continuous everywhere on ℝ.

These two base cases are the atoms. Every other theorem composes them into more complex functions. The identity function is particularly important because:

  • xⁿ is continuous by the Power Theorem applied to the identity function.
  • Linear functions mx + b are continuous by the Constant Multiple and Sum Theorems.
  • Every polynomial is built from these.

The base cases are established by direct ε–δ verification (or by the obvious observation that lim(x→a) c = c and lim(x→a) x = a). Once they are established, the construction theorems do all the work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SUM, DIFFERENCE, AND CONSTANT MULTIPLE LINEARITY OF CONTINUITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  SUM THEOREM:              If f, g continuous at a, then f + g continuous at a.
  DIFFERENCE THEOREM:       If f, g continuous at a, then f - g continuous at a.
  CONSTANT MULTIPLE THEOREM: If f continuous at a and c ∈ ℝ, then cf continuous at a.

  Combined consequence LINEAR COMBINATIONS:
    If f₁, f₂, …, fₙ are continuous at a and c₁, c₂, …, cₙ are constants, then
    c₁f₁ + c₂f₂ + … + cₙfₙ is continuous at a.

Calculus significance:

  • **Linearity of continuity mirrors linearity of differentiation and integration.**
    Differentiation and integration are linear operations, and their linearity is
    inherited from the linearity of the limit which is exactly what the sum,
    difference, and constant multiple theorems express.

  • **Polynomials are linear combinations of powers.** The Sum, Difference, and
    Constant Multiple Theorems, together with the Power Theorem (§6), give the
    continuity of every polynomial. This is the first major corollary.

  • **Differentiation rules mirror the continuity rules.**
      (f + g)' = f' + g'            ← Sum Theorem counterpart
      (f - g)' = f' - g'            ← Difference Theorem counterpart
      (cf)' = c·f'                  ← Constant Multiple counterpart
    The structure is identical; the only difference is that continuity uses limits
    of values, while differentiation uses limits of difference quotients.

Worked example:  f(x) = 3x⁴ - 2x³ + 5x - 7 is continuous everywhere, because:
  x⁴ and x³ and x are continuous (Power Theorem), constants are continuous,
  each term is continuous (Constant Multiple), and the sum is continuous (Sum Theorem).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PRODUCT THEOREM MULTIPLICATION PRESERVES CONTINUITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  PRODUCT THEOREM:  If f and g are continuous at a, then f·g is continuous at a.

  Proof:  lim(x→a) [f(x)g(x)] = lim f(x) · lim g(x) = f(a)g(a).  ∎

Calculus significance:

  • **Polynomials are products of x's and constants.** The Product Theorem
    (combined with §3) is what lets us conclude that any monomial axⁿ is
    continuous, and then any polynomial by the Sum Theorem.

  • **The Product Rule for derivatives is the differentiation counterpart.**
      (fg)' = f'g + fg'
    The continuity theorem is the "value-level" version: the product of continuous
    functions is continuous. The derivative rule is the "slope-level" version:
    the product of differentiable functions is differentiable, with the stated
    slope formula.

  • **Trigonometric powers are continuous.** (sin x)² is continuous because sin x
    is continuous and the Product Theorem applies (or the Power Theorem, §6).

Worked example:  f(x) = x(x + 2) = x² + 2x is continuous everywhere, because x
and x + 2 are continuous (Identity + Constant, Sum Theorem), and their product is
continuous (Product Theorem).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. QUOTIENT THEOREM CONTINUITY EXCEPT AT ZEROS OF THE DENOMINATOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  QUOTIENT THEOREM:  If f and g are continuous at a and g(a) ≠ 0, then f/g
                     is continuous at a.

  Proof:  lim(x→a) [f(x)/g(x)] = lim f(x) / lim g(x) = f(a)/g(a), provided g(a) ≠ 0.  ∎

The condition g(a) ≠ 0 is essential: it is exactly the condition under which the quotient is defined. Where g(a) = 0, the function is undefined, so continuity cannot hold there.

Calculus significance:

  • **Rational functions are continuous on their domains.**
    A rational function P(x)/Q(x) is continuous wherever Q(x) ≠ 0 i.e., at every
    point of its domain. The zeros of Q are exactly the candidates for vertical
    asymptotes (if P does not vanish there) or holes (if P does vanish there).
    The Quotient Theorem gives the continuity on the domain; the classification of
    discontinuities at the zeros of Q is a separate analysis.

  • **The Quotient Rule for derivatives is the differentiation counterpart.**
      (f/g)' = (f'g - fg')/g²
    Again, the value-level theorem says "continuity is preserved where g(a) ≠ 0,"
    and the derivative-level rule says "differentiability is preserved where
    g(a) ≠ 0, with the stated slope formula."

  • **Discontinuities of rational functions are located by solving Q(x) = 0.**
    This is the practical method: the Quotient Theorem gives continuity everywhere
    else; the zeros of Q are where the analysis concentrates.

Worked example:  f(x) = (x² + 1)/(x - 3) is continuous on (-∞, 3) ∪ (3, ∞),
because x² + 1 and x - 3 are continuous (polynomials), and x - 3 ≠ 0 for x ≠ 3
(Quotient Theorem).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. POWER THEOREM POSITIVE INTEGER POWERS PRESERVE CONTINUITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POWER THEOREM:  If f is continuous at a and n is a positive integer, then
                  [f(x)]ⁿ is continuous at a.

  Proof:  Repeated application of the Product Theorem (or the limit law for powers).
  ∎

Calculus significance:

  • **xⁿ is continuous for every positive integer n.** Apply the Power Theorem to
    the identity function. This is the key step in establishing polynomial continuity.

  • **Compositions with powers are continuous.** (x² + 1)³ is continuous because
    x² + 1 is continuous and the Power Theorem applies. (sin x)² is continuous
    because sin x is continuous and the Power Theorem applies.

  • **The Power Rule for derivatives is the differentiation counterpart.**
      d/dx (xⁿ) = nxⁿ⁻¹
    The continuity theorem says "fⁿ is continuous if f is." The derivative rule
    says "fⁿ is differentiable if f is, with the stated derivative." Both are
    consequences of the product structure.

  • **Polynomials (again).** Combined with the Sum and Constant Multiple Theorems,
    the Power Theorem gives that every polynomial is continuous on ℝ.

Note: the Power Theorem does NOT cover negative integer powers or fractional powers.
  • Negative powers (like x⁻¹ = 1/x) are handled by the Quotient Theorem (§5).
  • Fractional powers (like x^(1/2) = √x) are handled by the Root Theorem (§7).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. ROOT THEOREM CONTINUITY ON THE DOMAIN OF THE ROOT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ROOT THEOREM:  If f is continuous and defined near a, then ⁿ√(f(x)) is
                 continuous at a, provided the root is defined:
                   • For even n:  require f(x) ≥ 0 (in a neighborhood of a).
                   • For odd n:   defined for all real f(x).

  Equivalently:  ⁿ√(f(x)) is continuous at every point where the expression is defined.

Calculus significance:

  • **Square roots require non-negative arguments.**
    √(g(x)) is continuous on the set where g(x) ≥ 0. The domain is the solution
    set of an inequality, and the continuity is automatic on that set.

  • **Endpoint continuity of root functions.**
    √(x + 4) is continuous on [-4, ∞). At the endpoint x = -4, it is right-continuous
    (one-sided continuity, as in the Continuity topic). This is the standard example
    of endpoint continuity: the Root Theorem gives continuity everywhere the
    expression is defined, including the one-sided continuity at the endpoint.

  • **Roots compose with other functions.**
    √(x² + 1) is continuous everywhere because x² + 1 > 0 for all x, so the square
    root is defined and continuous everywhere.

  • **The derivative of √x uses the Root Theorem implicitly.**
    f(x) = √x is continuous on [0, ∞) (Root Theorem), and differentiable on (0, ∞)
    with f'(x) = 1/(2√x). At x = 0, the function is continuous (one-sidedly) but
    not differentiable the derivative has an infinite right-hand limit (vertical
    tangent). The Root Theorem gives continuity; differentiability is a separate,
    stronger condition.

  • **Roots in integration and differentiation.**
    ∫ √x dx = (2/3)x^(3/2) + C the integrability of √x rests on its continuity,
    which rests on the Root Theorem.

Worked example:  f(x) = √(x² + 4)/(x² + 1).
  x² + 4 > 0 for all x ⇒ √(x² + 4) is continuous everywhere (Root Theorem).
  x² + 1 > 0 for all x ⇒ denominator never zero.
  Quotient of continuous functions with nonzero denominator ⇒ f is continuous on ℝ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. COMPOSITION THEOREM THE CHAIN RULE'S CONTINUITY COUNTERPART
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  COMPOSITION THEOREM:  If f is continuous at a and g is continuous at f(a),
                        then g ∘ f is continuous at a:

                          lim(x→a) g(f(x)) = g(lim(x→a) f(x)) = g(f(a)).

  In words:  you can pass a continuous function through a limit, provided the
             outer function is continuous at the inner limit.

Calculus significance:

  • **Composition preserves continuity with the right hypotheses.**
    The theorem requires f continuous at a AND g continuous at f(a). Both conditions
    matter: if g is discontinuous at f(a), the composition may fail to be continuous
    even if f is continuous.

  • **The chain rule is the differentiation counterpart.**
      (g ∘ f)'(a) = g'(f(a)) · f'(a)
    The Composition Theorem says "g(f(x)) is continuous at a if g and f are
    continuous at the right points." The chain rule says "g(f(x)) is differentiable
    at a if g and f are differentiable at the right points, with the stated slope."
    The structure is the same: composition of well-behaved functions is well-behaved.

  • **Passing limits through continuous functions.**
    The identity lim(x→a) g(f(x)) = g(lim(x→a) f(x)) is the "composition law for
    limits." It is used constantly: lim(x→0) sin(x²) = sin(lim(x→0) x²) = sin(0) = 0,
    because sine is continuous everywhere.

  • **Building continuous functions by composition.**
    Every function expressible as a composition of continuous functions is continuous
    on its domain. For example, sin(e^x), ln(x² + 1), e^(-x²), √(1 + x²) are all
    continuous on their domains by repeated application of the Composition Theorem.

  • **The key warning.**
    The Composition Theorem does NOT say "composition of continuous functions is
    always continuous." It says "composition is continuous provided the outer
    function is continuous at the value the inner function produces." If the inner
    function's output lands at a point where the outer function is discontinuous,
    the composition may be discontinuous there.

Worked example:  g(f(x)) = √(x²).
  f(x) = x² is continuous everywhere.
  g(u) = √u is continuous for u ≥ 0.
  Since f(x) = x² ≥ 0 for all x, the outer function is applied at points where it
  is continuous.
  Therefore √(x²) = |x| is continuous everywhere (Composition Theorem).

Worked example:  g(f(x)) = √(x - 1).
  f(x) = x - 1 is continuous everywhere.
  g(u) = √u is continuous for u ≥ 0.
  So √(x - 1) is continuous wherever x - 1 ≥ 0, i.e., on [1, ∞).
  This is the Root Theorem applied to the composition: √(x - 1) is continuous on
  its domain [1, ∞).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE MAJOR COROLLARIES POLYNOMIALS AND RATIONAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two big results that follow from the construction theorems:

  THEOREM (Polynomial Continuity):
    Every polynomial P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀ is continuous on ℝ.

    Proof:
      x is continuous (Identity Theorem).
      xᵏ is continuous for every k (Power Theorem).
      aₖxᵏ is continuous (Constant Multiple Theorem).
      The sum of all terms is continuous (Sum Theorem).  ∎

  THEOREM (Rational Continuity):
    Every rational function R(x) = P(x)/Q(x) is continuous on its domain
    that is, at every x where Q(x) ≠ 0.

    Proof:
      P and Q are continuous (Polynomial Theorem).
      The quotient P/Q is continuous wherever Q(x) ≠ 0 (Quotient Theorem).  ∎

These are the two most important applications of the continuity theorems, because polynomials and rational functions are the most common functions in calculus. The theorems reduce the continuity question for these functions to "find the domain":

  • For a polynomial: continuity everywhere.
  • For a rational function: continuity except at the zeros of the denominator.

The "domain analysis" then becomes the full continuity analysis for these function classes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. CONTINUITY OF ELEMENTARY FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard list of elementary continuous functions, obtained by direct ε–δ proofs (for the base cases) and the construction theorems (for everything else):

  • Polynomials:                 continuous on ℝ (Power + Sum + Constant Multiple).
  • Rational functions:          continuous on their domains (Polynomial + Quotient).
  • Exponential functions (aˣ, eˣ): continuous on ℝ.
  • Logarithmic functions:       continuous on (0, ∞) (inverse of exponential).
  • Sine and cosine:             continuous on ℝ.
  • Tangent:                     continuous except where cos x = 0 (Quotient Theorem).
  • Square root (√x):            continuous on [0, ∞) (Root Theorem).
  • Absolute value (|x|):        continuous on ℝ (composition of √ and x²).
  • Inverse trigonometric:       continuous on their domains.
  • Power functions xᵖ (p ∈ ℝ):  continuous on (0, ∞) (via e^(p ln x)).

Every function built from these by addition, subtraction, multiplication, division (where denominator ≠ 0), powers, roots (where defined), and composition is continuous on its domain. This is the "closure" statement of the elementary functions under the construction operations.

  Closure statement:
    The class of functions continuous on their domains is closed under
    +, -, ×, ÷ (where defined), positive integer powers, roots (where defined),
    and composition.
    Every elementary function is continuous on its domain.

This closure statement is the main practical result. It means that continuity is not something you check point-by-point for elementary functions it is automatic on the domain, and the domain analysis is the only work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE INTERMEDIATE VALUE THEOREM THE PAYOFF
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The continuity theorems are important mainly because they let us *use* the Intermediate Value Theorem and the Extreme Value Theorem on a wide class of functions.

  INTERMEDIATE VALUE THEOREM (IVT):
    If f is continuous on [a, b] and N is between f(a) and f(b), then there exists
    c ∈ (a, b) such that f(c) = N.

  Why continuity theorems matter for IVT:
    The IVT requires f to be continuous on [a, b]. The continuity theorems are what
    allow us to conclude that a given function IS continuous on [a, b] without
    checking every point. For example:

      f(x) = x³ + 2x - 1 is continuous on [0, 1] because it is a polynomial
      (Polynomial Continuity Theorem).
      f(0) = -1 < 0 and f(1) = 2 > 0, so by IVT there is c ∈ (0, 1) with f(c) = 0.
      That is, the equation x³ + 2x - 1 = 0 has a root in (0, 1).

  Applications of IVT:
    • Proving existence of roots (the example above).
    • The Bisection Method (numerical root-finding) relies on IVT at every step.
    • Proving that a continuous function takes every intermediate value (range is
      an interval).
    • Fixed-point theorems (f(c) = c) applied to continuous functions.

  Without the continuity theorems, establishing the IVT hypothesis on a given
  function would require point-by-point verification infeasible for anything
  but the simplest functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE EXTREME VALUE THEOREM THE SECOND PAYOFF
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  EXTREME VALUE THEOREM (EVT):
    If f is continuous on a closed interval [a, b], then f attains both a
    maximum M and a minimum m on [a, b].

  Why continuity theorems matter for EVT:
    As with IVT, the EVT requires continuity on a closed interval. The continuity
    theorems let us establish that hypothesis efficiently:

      f(x) = (x² + 1)/(x + 2) on [-1, 1] is continuous on [-1, 1] because it is
      a rational function with denominator nonzero on [-1, 1] (x + 2 ≥ 1 > 0).
      By EVT, f attains its maximum and minimum on [-1, 1].

  Applications of EVT:
    • Optimization on a closed interval: the algorithm "evaluate at critical points
      and endpoints" is justified only when EVT applies.
    • The Mean Value Theorem requires continuity on [a, b] and differentiability on
      (a, b) the continuity part is again established by the continuity theorems.
    • Bounding functions, establishing bounds on integrals, proving inequalities.

Together, IVT and EVT are the reason continuity is so important in calculus: they guarantee that continuous functions have roots, intermediate values, and extrema three of the central existence results on which the subject is built. The continuity theorems are the bridge from the definition of continuity to the applicability of these theorems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. CONTINUITY THEOREMS AND DIFFERENTIABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The differentiation rules mirror the continuity theorems:

  CONTINUITY THEOREM              DIFFERENTIATION RULE
  ──────────────────────────────  ──────────────────────────────────────────────
  Sum is continuous.              (f + g)' = f' + g'
  Difference is continuous.       (f - g)' = f' - g'
  Constant multiple is continuous. (cf)' = c·f'
  Product is continuous.          (fg)' = f'g + fg'
  Quotient is continuous          (f/g)' = (f'g - fg')/g²
    (where denominator ≠ 0).         (where denominator ≠ 0)
  Power is continuous.            (xⁿ)' = nxⁿ⁻¹
  Composition is continuous.      (g ∘ f)' = g'(f(a))·f'(a)

The structure is identical: the continuity theorems are the "value-level" versions, and the differentiation rules are the "slope-level" versions. Both are consequences of the corresponding limit laws, applied to different limits (limits of values vs. limits of difference quotients).

  The hierarchy:
    Differentiability ⇒ Continuity ⇒ existence of limit.
    Each differentiation rule (product, quotient, chain) implies the
    corresponding continuity theorem (product, quotient, composition),
    because a differentiable function is continuous.

  The asymmetry:
    Continuity theorems do NOT imply differentiability. For example, |x| is
    continuous everywhere (Root Theorem applied to x²) but not differentiable at 0.
    The continuity theorems tell you the function is continuous; they do not tell
    you it is differentiable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. CONTINUITY THEOREMS AND INTEGRABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Riemann's integrability theorem:

  If f is continuous on [a, b], then f is Riemann integrable on [a, b].

The continuity theorems are what make this theorem applicable to the standard functions:

  • Polynomials are continuous on [a, b] (Polynomial Continuity Theorem)
    ⇒ they are integrable.
  • Rational functions are continuous on [a, b] provided the denominator has no
    zeros in [a, b] (Rational Continuity Theorem) ⇒ they are integrable on such
    intervals.
  • √(x) is continuous on [0, b] (Root Theorem) ⇒ integrable.
  • sin x, cos x, eˣ, ln x are continuous on their domains ⇒ integrable on any
    closed interval inside the domain.
  • Compositions of these are continuous on their domains (Composition Theorem)
    ⇒ integrable on any closed interval inside the domain.

The Fundamental Theorem of Calculus also requires continuity:

  If f is continuous on [a, b] and F(x) = ∫ from a to x f(t) dt, then F is
  differentiable on (a, b) with F'(x) = f(x).

The continuity of f is the key hypothesis. The continuity theorems are what let us verify it.

  The chain of implications:
    Continuity theorems ⇒ f is continuous on [a, b] ⇒ f is Riemann integrable on [a, b]
    and FTC applies to f.
    Without the continuity theorems, we would be unable to establish the hypotheses
    of the integrability results for concrete functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. FULL WORKED EXAMPLE CONTINUITY VIA THE THEOREMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem:  Determine the domain and intervals of continuity of

  f(x) = √(x² + 4) / (x² - 1).

  Step 1 Numerator continuity:
    x² is continuous (Power Theorem, from Identity).
    x² + 4 is continuous (Sum Theorem, since 4 is a constant).
    x² + 4 ≥ 4 > 0 for all x, so √(x² + 4) is defined for all x and is continuous
    everywhere (Root Theorem).

  Step 2 Denominator continuity:
    x² - 1 is a polynomial, so continuous everywhere (Polynomial Theorem).

  Step 3 Denominator zeros:
    x² - 1 = 0 ⇒ x = ±1.
    So the denominator is zero at x = 1 and x = -1.
    The quotient is undefined at these points.

  Step 4 Quotient theorem:
    Quotient of continuous functions (numerator and denominator both continuous)
    with denominator nonzero is continuous.
    So f is continuous on ℝ \ {-1, 1}.

  Step 5 Domain:
    Domain of f is (-∞, -1) ∪ (-1, 1) ∪ (1, ∞).

  Step 6 Continuity statement:
    f is continuous at every point of its domain, because:
      • √(x² + 4) is continuous on ℝ (Root Theorem).
      • x² - 1 is continuous on ℝ (Polynomial Theorem).
      • The quotient is continuous where the denominator is nonzero (Quotient Theorem).

  Step 7 Behaviour at x = ±1 (domain boundary):
    At x = 1:
      Numerator → √5 ≠ 0.
      Denominator → 0.
      So f has a vertical asymptote at x = 1 (infinite discontinuity).
    At x = -1:
      Numerator → √5 ≠ 0.
      Denominator → 0.
      So f has a vertical asymptote at x = -1.

  Conclusion:
    f is continuous on (-∞, -1) ∪ (-1, 1) ∪ (1, ∞).
    It has vertical asymptotes at x = ±1.
    It has no other discontinuities.

This example uses every construction theorem: Power, Sum, Root, Polynomial, Quotient and demonstrates the standard workflow: build the function from known continuous pieces, identify the domain restrictions, and conclude continuity on the domain.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WHY THEOREMS ON CONTINUITY ARE IMPORTANT THE PRACTICAL SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  • **Economy of verification.** Instead of checking three conditions at every
    point, we verify continuity of base functions once and use the theorems to
    build everything else.

  • **Structural understanding.** The theorems identify *where* continuity can
    fail: at zeros of denominators (Quotient), at points where roots are undefined
    (Root), at points where a component's domain ends (domain restriction), at
    points where a composition's outer function is discontinuous (Composition).
    This is the complete taxonomy of how continuous functions can fail to be
    continuous on a larger domain.

  • **Prerequisite for the big theorems.** IVT, EVT, Riemann integrability, and
    the FTC all require continuity as a hypothesis. The continuity theorems are
    the only practical way to establish that hypothesis for concrete functions.

  • **Foundation for differentiability and integrability.** The differentiation
    rules mirror the continuity theorems, and the integrability theorem requires
    continuity. The structure of calculus is built on the algebra of continuity.

  • **Practical domain analysis.** Every continuity question about an elementary
    function reduces to a domain question find where the expression is defined,
    and continuity holds automatically on that domain. This is the main operational
    consequence of the theorems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  BASE CASES
    Constant f(x) = c:        continuous on ℝ.
    Identity f(x) = x:        continuous on ℝ.

  CONSTRUCTION THEOREMS (f, g continuous at a)
    Sum:                      f + g continuous at a.
    Difference:               f - g continuous at a.
    Constant multiple:        cf continuous at a.
    Product:                  f·g continuous at a.
    Quotient:                 f/g continuous at a, provided g(a) ≠ 0.
    Power (n positive integer): fⁿ continuous at a.
    Root:                     ⁿ√f continuous at a, provided the root is defined
                              (even n requires f ≥ 0 near a).
    Composition:              g(f(x)) continuous at a, provided g is continuous
                              at f(a).

  MAJOR COROLLARIES
    Polynomials:              continuous on ℝ.
    Rational functions:       continuous on their domains (zeros of denominator
                              excluded).
    Elementary functions:     continuous on their domains.
    Closure:                  any combination of elementary functions by the above
                              operations is continuous on its domain.

  CONTINUITY OF ELEMENTARY FUNCTIONS ON DOMAINS
    Polynomials:              ℝ
    Rational P/Q:             ℝ \ {zeros of Q}
    Exponential aˣ, eˣ:       ℝ
    Logarithmic ln x:         (0, ∞)
    Sine, cosine:             ℝ
    Tangent:                  ℝ \ {π/2 + nπ}
    Square root √x:           [0, ∞)
    Absolute value |x|:       ℝ

  PAYOFFS IN CALCULUS
    IVT:    f continuous on [a, b] ⇒ f takes every value between f(a) and f(b).
    EVT:    f continuous on [a, b] ⇒ f attains max and min on [a, b].
    Integrability:  f continuous on [a, b] ⇒ f is Riemann integrable on [a, b].
    FTC:    f continuous ⇒ F(x) = ∫ from a to x f(t) dt is differentiable with F' = f.

  DIFFERENTIATION COUNTERPARTS
    Sum Theorem          ← (f + g)' = f' + g'
    Difference Theorem   ← (f - g)' = f' - g'
    Constant Multiple    ← (cf)' = c·f'
    Product Theorem      ← (fg)' = f'g + fg'
    Quotient Theorem     ← (f/g)' = (f'g - fg')/g²
    Power Theorem        ← (xⁿ)' = nxⁿ⁻¹
    Composition Theorem  ← (g ∘ f)'(a) = g'(f(a))·f'(a)

  DOMAIN-FIRST CONTINUITY WORKFLOW
    1. Identify each component's domain.
    2. Identify where denominators vanish (Quotient Theorem failure).
    3. Identify where roots are undefined (Root Theorem failure).
    4. Identify where logarithms are undefined (log of non-positive).
    5. Intersect all domains.
    6. On the resulting domain, the function is continuous (by construction).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Continuity is preserved when continuous functions are combined by the basic
  operations and by composition, provided the resulting expression is defined.

The five operational truths:

  1. The continuity theorems are limit laws applied to the continuity condition.
       Sum, difference, constant multiple, product, quotient, power, root, and
       composition all preserve continuity for the same reason: the corresponding
       limit law preserves limits, and continuity is just "limit equals value."

  2. Polynomials are continuous everywhere; rationals are continuous on their domains.
       These two corollaries cover the most common functions in calculus. Together
       with the root and composition theorems, they cover every elementary function
       on its domain.

  3. The construction theorems identify where continuity can fail.
       Continuity of a combination can fail only at:
         • Zeros of a denominator (Quotient Theorem).
         • Points where a root's argument is negative (Root Theorem).
         • Points where a logarithm's argument is non-positive (domain restriction).
         • Points where a component's domain ends (domain restriction).
         • Points where the outer function of a composition is discontinuous.
       This is the complete taxonomy for elementary functions.

  4. The differentiation rules mirror the continuity theorems.
       Sum → Sum Rule.  Product → Product Rule.  Quotient → Quotient Rule.
       Composition → Chain Rule.  The structure is identical, applied to
       difference quotients instead of values. Differentiability implies
       continuity, so every differentiation rule implies its continuity
       counterpart, but the converse fails (|x| at 0).

  5. The continuity theorems are the gateway to IVT, EVT, integrability, and the FTC.
       These theorems require continuity as a hypothesis. The continuity theorems
       are the only practical way to establish that hypothesis for concrete
       functions. Without them, IVT and EVT would apply only to functions verified
       point-by-point which is to say, almost nothing in practice.

The theorems on continuity are not a list of formulas to memorise. They are the
structural result that makes continuity tractable: the class of continuous functions
is closed under the operations that build every elementary function, and continuity
can fail only at the points where those operations break down. Once that is
understood, every continuity question in calculus becomes a domain question find
where the expression is defined, and continuity follows by construction.
  `,
  examples: [
    "Constant f(x) = 7 is continuous on ℝ (base case)",
    "Identity f(x) = x is continuous on ℝ (base case)",
    "Sum: f(x) = x² + 3x is continuous on ℝ (Sum Theorem from Power and Constant Multiple)",
    "Difference: f(x) = x² - 2x is continuous on ℝ (Difference Theorem)",
    "Constant multiple: 5x² is continuous on ℝ (Constant Multiple Theorem)",
    "Product: f(x) = x(x + 2) = x² + 2x is continuous on ℝ (Product Theorem)",
    "Quotient: f(x) = (x² + 1)/(x - 3) is continuous on (-∞, 3) ∪ (3, ∞) (denominator ≠ 0)",
    "Quotient failure: f(x) = (x + 1)/(x - 2) is not continuous at x = 2 (denominator zero)",
    "Power: (x + 1)³ is continuous on ℝ (Power Theorem)",
    "Power: (sin x)² is continuous on ℝ (Power Theorem applied to continuous sine)",
    "Root: √(x + 4) is continuous on [-4, ∞) (Root Theorem; right-continuous at -4)",
    "Root: √(x² + 4) is continuous on ℝ (Root Theorem; argument always positive)",
    "Composition: √(x²) = |x| is continuous on ℝ (Composition Theorem)",
    "Composition: sin(x²) is continuous on ℝ (Composition Theorem; sin continuous everywhere)",
    "Composition: √(x - 1) is continuous on [1, ∞) (Composition of x - 1 with √ on its domain)",
    "Polynomial continuity: 3x⁴ - 2x³ + 5x - 7 is continuous on ℝ (Power + Sum + Constant Multiple)",
    "Rational continuity: (x² + 1)/(x - 3) is continuous on its domain (Polynomial + Quotient)",
    "Domain analysis: f(x) = √(x² + 4)/(x² - 1) is continuous on (-∞, -1) ∪ (-1, 1) ∪ (1, ∞) numerator continuous everywhere, denominator zero at ±1",
    "IVT application: x³ + 2x - 1 is continuous on [0, 1] (polynomial), f(0) = -1 < 0 and f(1) = 2 > 0 ⇒ root in (0, 1) by IVT",
    "EVT application: (x² + 1)/(x + 2) is continuous on [-1, 1] (denominator x + 2 ≥ 1) ⇒ attains max and min by EVT",
    "Differentiation counterpart: Sum Theorem ↔ (f + g)' = f' + g'; Product Theorem ↔ (fg)' = f'g + fg'; Composition Theorem ↔ Chain Rule",
    "Integrability: continuous functions on [a, b] are Riemann integrable; the continuity theorems establish continuity for concrete functions",
    "Closure statement: any combination of elementary functions by +, −, ×, ÷, powers, roots, and composition is continuous on its domain",
    "Elementary function continuity: polynomials on ℝ; rationals on domain; exponential on ℝ; log on (0, ∞); sin/cos on ℝ; tan except π/2 + nπ; √x on [0, ∞)",
    "Composition warning: g(f(x)) may fail to be continuous if the outer function g is discontinuous at the value f(a) both continuity conditions matter",
  ],
};

export default topic;