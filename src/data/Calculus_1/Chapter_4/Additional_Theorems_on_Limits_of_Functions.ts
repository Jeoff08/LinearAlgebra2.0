// filename: additional-theorems-on-limits-of-functions.ts

const topic = {
  id: "additional-theorems-on-limits-of-functions",
  title: "Additional Theorems on Limits of Functions A Calculus Perspective",
  summary:
    "The limit laws that let us evaluate limits of composite expressions by combining known limits of their parts: the Constant, Identity, Constant Multiple, Sum, Difference, Product, Quotient, Power, Root, Absolute Value, and Composition laws. This treatment develops each law from the limit definition, explains the conditions under which each applies (especially M ≠ 0 for quotients), provides the polynomial and rational-function consequences (direct substitution), catalogues the indeterminate forms and how to recognise them, and closes with the systematic strategy that makes limit evaluation automatic for elementary functions.",
  details: `
The Additional Theorems on Limits of Functions are the algebraic rules that turn limit evaluation into a mechanical process. They say: if you know the limits of the pieces, you can combine them to get the limit of any sum, difference, product, quotient, power, root, absolute value, or composition provided the individual limits exist and, for quotients, the denominator limit is nonzero. These theorems are the foundation on which continuity, differentiation, and integration are all built.

The one-sentence idea:

  Limit laws allow us to break complicated limits into simpler pieces whose
  limits are already known, and then combine those pieces using the algebraic
  structure of the expression.

  • Constant:          lim(x→a) c = c
  • Identity:          lim(x→a) x = a
  • Constant multiple: lim(x→a) [c f(x)] = c L
  • Sum:               lim(x→a) [f(x) + g(x)] = L + M
  • Difference:        lim(x→a) [f(x) − g(x)] = L − M
  • Product:           lim(x→a) [f(x) g(x)] = L M
  • Quotient:          lim(x→a) [f(x) / g(x)] = L / M,   provided M ≠ 0
  • Power:             lim(x→a) [f(x)]ⁿ = Lⁿ
  • Root:              lim(x→a) [f(x)]^(1/n) = L^(1/n),   when defined
  • Absolute value:    lim(x→a) |f(x)| = |L|
  • Composition:       lim(x→a) f(g(x)) = f(L),          when f is continuous at L

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHY WE NEED LIMIT THEOREMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The limit is defined by the epsilon-delta condition:

  lim(x→a) f(x) = L

means that for every ε > 0, there exists δ > 0 such that 0 < |x − a| < δ implies |f(x) − L| < ε.

This definition is rigorous and is the foundation of every limit theorem. But it is unusable for practical computation. Computing lim(x→a) f(x) by directly verifying the ε-δ condition would require, for each limit, constructing a δ in terms of ε an exercise in analysis, not in computation.

The limit laws encapsulate the results of doing this analysis once and for all. Each law is a theorem a proven statement about how limits interact with an algebraic operation. Once proven, the theorem allows us to compute limits algebraically, without returning to the definition.

The structural principle: limits are *compatible* with the algebraic operations. Addition, subtraction, multiplication, division, exponentiation, root extraction, absolute value, and composition are all "limit-preserving" the limit of the combined expression is the combination of the limits. This is what makes limits computable in practice and what underlies the continuity of elementary functions.

Comparison with the derivative:

  The differentiation rules (Constant, Power, Sum, Product, Quotient, Chain) are the analogue of the limit laws for derivatives. In both cases, the rules are proved from the definition, and then used mechanically thereafter. The limit laws are simpler to prove (no difference quotient is involved) and more fundamental (the derivative is defined as a limit, so the limit laws underlie the differentiation rules).

Worked preview:

  lim(x→2) (3x² + 5x − 1)

  Decompose using the laws:

    lim(x→2) 3x² = 3 · lim(x→2) x² = 3 · (lim(x→2) x)² = 3 · 2² = 12.
    lim(x→2) 5x  = 5 · lim(x→2) x = 5 · 2 = 10.
    lim(x→2) (−1) = −1  (Constant Law).

    Sum: 12 + 10 − 1 = 21.

  The entire computation is mechanical, following from four laws (Constant,
  Identity, Constant Multiple, Sum/Difference). No ε-δ analysis is needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE GENERAL SETTING TWO LIMITS GIVEN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Most of the limit laws have the same hypotheses:

  lim(x→a) f(x) = L   and   lim(x→a) g(x) = M   (both limits exist and are finite).

Under these hypotheses, the laws state how to compute limits of combinations of f and g. The conditions vary by law:

  • For Sum, Difference, Product, Constant Multiple, Power (n a positive integer), Absolute Value: no additional conditions. The combination's limit is the combination of L and M.

  • For Quotient: additional condition M ≠ 0. If M = 0, the law does not apply, and the limit of the quotient may or may not exist.

  • For Root: additional condition the root must be defined at L. For even n, this requires L ≥ 0. For odd n, any real L is allowed.

  • For Composition: additional condition the outer function f must be continuous at L. This is what allows f and the limit to commute.

These hypotheses matter. The laws are conditional: they guarantee that the combined limit equals the combined values, provided the conditions hold. When conditions fail, the laws give no information and the limit may require additional analysis (§13, §14).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE CONSTANT LAW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    lim(x→a) c = c   for any constant c and any real a.

  In words: the limit of a constant function is that constant.

  Proof (from the ε-δ definition):

    Let f(x) = c. For any ε > 0, choose δ = 1 (or any positive number).
    For 0 < |x − a| < δ, we have f(x) = c, so |f(x) − c| = |c − c| = 0 < ε.
    So the ε-δ condition holds for every ε > 0, and the limit is c.

  Why it makes sense: the function values are always c, regardless of how close
  x is to a. The limit of a sequence of c's is c.

  Examples:

    lim(x→100) 7 = 7.
    lim(x→−2) 3 = 3.
    lim(x→0) (−5) = −5.
    lim(x→a) π = π for any a.

  Role in practice: constants are the base case for the other laws. Every
  application of the Constant Multiple, Sum, or Difference laws eventually
  bottoms out in the Constant and Identity laws.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE IDENTITY LAW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    lim(x→a) x = a   for any real a.

  In words: as x approaches a, x approaches a.

  Proof (from the ε-δ definition):

    Let f(x) = x. For any ε > 0, choose δ = ε. For 0 < |x − a| < δ = ε,
    we have |f(x) − a| = |x − a| < ε. So the limit is a.

  Why it makes sense: the identity function x ↦ x is continuous its output
  is its input, and as the input approaches a, the output approaches a.

  Examples:

    lim(x→5) x = 5.
    lim(x→0) x = 0.
    lim(x→−3) x = −3.

  Role in practice: the Identity Law is the base case for polynomials. Every
  polynomial limit eventually reduces to lim(x→a) x = a via the Sum, Constant
  Multiple, and Power Laws. The Identity Law establishes that polynomial
  behaviour near a is anchored at a.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE CONSTANT MULTIPLE LAW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    If lim(x→a) f(x) = L, then lim(x→a) [c f(x)] = c L,   for any constant c.

  In words: constants factor out of the limit.

  Proof sketch:

    Consider the difference |c f(x) − c L| = |c| · |f(x) − L|.

    For any ε > 0, we want to make |c| · |f(x) − L| < ε. Since lim f(x) = L,
    there exists δ such that |f(x) − L| < ε / |c| whenever 0 < |x − a| < δ
    (this requires c ≠ 0; if c = 0, the result is trivially 0 = 0).
    Then |c f(x) − c L| = |c| · |f(x) − L| < |c| · ε/|c| = ε.

    So lim [c f(x)] = cL.

  Why it makes sense: scaling the function vertically scales the limit by the
  same factor. If f(x) approaches L, then 5 f(x) approaches 5L.

  Examples:

    lim(x→3) 5x = 5 · lim(x→3) x = 5 · 3 = 15.
    lim(x→2) (−3x²) = −3 · lim(x→2) x² = −3 · 4 = −12.
    lim(x→2) (1/2)x = (1/2) · 2 = 1.
    lim(x→a) π · f(x) = π · L.

  The constant can be any real number positive, negative, fractional,
  irrational. The law is uniform.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE SUM LAW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    If lim(x→a) f(x) = L and lim(x→a) g(x) = M, then:

      lim(x→a) [f(x) + g(x)] = L + M.

  In words: the limit of a sum is the sum of the limits.

  Proof sketch (using the triangle inequality):

    We want to make |[f(x) + g(x)] − [L + M]| < ε. Rewrite:

      |[f(x) + g(x)] − [L + M]| = |[f(x) − L] + [g(x) − M]|
                                 ≤ |f(x) − L| + |g(x) − M|.

    Given ε > 0, choose δ₁ such that |f(x) − L| < ε/2 for 0 < |x − a| < δ₁,
    and δ₂ such that |g(x) − M| < ε/2 for 0 < |x − a| < δ₂. Let δ = min(δ₁, δ₂).
    Then for 0 < |x − a| < δ, both bounds hold, and:

      |[f(x) + g(x)] − [L + M]| ≤ ε/2 + ε/2 = ε.

    So lim [f + g] = L + M.

  Why it makes sense: if f is approaching L and g is approaching M, the sum
  f + g is approaching L + M the two approaches add.

  Examples:

    lim(x→2) (x² + x) = lim(x→2) x² + lim(x→2) x = 4 + 2 = 6.
    lim(x→1) (x³ + 2x) = 1 + 2 = 3.
    lim(x→0) (x + sin x) = 0 + 0 = 0  (using lim sin x = 0).

  Extension to finitely many terms:

    lim(x→a) [f₁(x) + f₂(x) + ... + fₙ(x)] = L₁ + L₂ + ... + Lₙ.

  Proof by induction on the two-term Sum Law.

  Role in practice: the Sum Law, combined with Constant Multiple and Power,
  gives the Polynomial Limit Theorem (§10) the direct-substitution rule
  for polynomials.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE DIFFERENCE LAW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    If lim(x→a) f(x) = L and lim(x→a) g(x) = M, then:

      lim(x→a) [f(x) − g(x)] = L − M.

  In words: the limit of a difference is the difference of the limits.

  Proof: Write f − g = f + (−1)g, apply the Sum Law and Constant Multiple Law.

    lim [f − g] = lim [f + (−1)g] = lim f + lim[(−1)g] = L + (−1)M = L − M.

  Examples:

    lim(x→3) (x² − 2x) = 9 − 6 = 3.
    lim(x→1) (x³ − x²) = 1 − 1 = 0.
    lim(x→0) (cos x − 1) = 1 − 1 = 0.

  The Sum and Difference Laws together are the statement of *linearity* of the
  limit operation:

    lim(x→a) [α f(x) + β g(x)] = αL + βM

  for any constants α, β.

  This is the analogue of linearity for the derivative (which is also linear)
  and is the reason polynomials can be differentiated term by term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE PRODUCT LAW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    If lim(x→a) f(x) = L and lim(x→a) g(x) = M, then:

      lim(x→a) [f(x) g(x)] = L M.

  In words: the limit of a product is the product of the limits.

  Proof sketch (using "add and subtract" trick):

    We want to bound |f(x)g(x) − LM|. Rewrite:

      f(x)g(x) − LM = f(x)g(x) − f(x)M + f(x)M − LM
                    = f(x)[g(x) − M] + M[f(x) − L].

    So:

      |f(x)g(x) − LM| ≤ |f(x)| · |g(x) − M| + |M| · |f(x) − L|.

    Now, |f(x)| is bounded near a (since f(x) → L, and so |f(x)| ≤ |L| + 1
    for x close enough to a, by making |f(x) − L| < 1 in a neighbourhood).
    Choose δ small enough to make |g(x) − M| and |f(x) − L| both small enough
    that each term is < ε/2. Then the total is < ε.

    So lim [f g] = LM.

  Why it makes sense: if f is approximately L and g is approximately M, the
  product f g is approximately L M the two approximations multiply.

  Examples:

    lim(x→2) [x²(x + 3)] = (lim x²)(lim (x + 3)) = 4 · 5 = 20.
    lim(x→1) [(x + 1)(x − 1)] = 2 · 0 = 0.
    lim(x→0) [x · sin(1/x)]  actually the Product Law does not directly
    apply here because lim sin(1/x) does not exist. The product can still
    have a limit (lim x sin(1/x) = 0), but the Product Law is silent on it.
    This example shows the Product Law's condition: BOTH factors' limits must
    exist. If one fails, the Product Law cannot be applied.

  Extension to finitely many factors:

    lim [f₁ f₂ ... fₙ] = L₁ L₂ ... Lₙ.

  Proof by induction on the two-factor Product Law.

  Role in practice: the Product Law is the underlying justification for the
  Product Rule for derivatives. If f and g are differentiable, then:

    (fg)'(a) = lim(h→0) [f(a+h)g(a+h) − f(a)g(a)]/h

  and the Product Rule's form f'(a)g(a) + f(a)g'(a) is derived by
  rearranging the difference quotient to expose the factor-limits of f and g.
  The Product Law is what makes that rearrangement legal.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE QUOTIENT LAW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    If lim(x→a) f(x) = L and lim(x→a) g(x) = M, and if M ≠ 0, then:

      lim(x→a) [f(x) / g(x)] = L / M.

  In words: the limit of a quotient is the quotient of the limits,
  provided the denominator's limit is nonzero.

  Proof sketch (via the Product Law + reciprocal):

    First, prove that lim [1/g(x)] = 1/M when M ≠ 0:

      |1/g(x) − 1/M| = |M − g(x)| / |g(x) M| = |g(x) − M| / (|g(x)| |M|).

      Near a, |g(x)| is bounded away from 0 (since g(x) → M ≠ 0, we can
      choose δ₁ so that |g(x) − M| < |M|/2, which implies |g(x)| > |M|/2).
      Then:

        |1/g(x) − 1/M| < |g(x) − M| / (|M|²/2) = 2|g(x) − M| / |M|².

      Given ε > 0, choose δ₂ such that |g(x) − M| < ε |M|²/2, and the
      bound gives |1/g(x) − 1/M| < ε.

    Then, apply the Product Law to f(x) · (1/g(x)):

      lim [f/g] = lim f · lim [1/g] = L · (1/M) = L/M.

  The condition M ≠ 0 is essential it is what makes 1/M well-defined and
  what makes |g(x)| bounded away from zero.

  Examples:

    lim(x→2) (x + 4)/(x + 1) = (2 + 4)/(2 + 1) = 6/3 = 2.
    lim(x→3) (x² + 1)/(x + 2) = (9 + 1)/(3 + 2) = 10/5 = 2.
    lim(x→1) (x + 5)/[(2x + 3)(x² + 4)]:
      Numerator → 6. Denominator → (5)(5) = 25. Quotient → 6/25.

  What if M = 0? The Quotient Law does not apply, and the limit requires
  further analysis (§11, §14). Common cases:

    • Both numerator and denominator approach zero (0/0 form). The limit
      may exist (through cancellation) or not. Example: lim(x→3) (x²−9)/(x−3),
      where cancellation gives 6.

    • Numerator approaches a nonzero value and denominator approaches zero.
      The limit is ±∞ (or does not exist). Example: lim(x→0) 1/x.

    • Numerator approaches zero and denominator approaches a nonzero value.
      The limit is 0. (This case is actually covered by M ≠ 0 M can be
      nonzero with L = 0, giving L/M = 0/M = 0.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WHY THE DENOMINATOR LIMIT MUST BE NONZERO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The condition M ≠ 0 is not a technicality it is the mathematical requirement
that makes the Quotient Law valid. When M = 0, the law is *silent*, and the
behaviour of the quotient depends on the details of both f and g.

The reason in one sentence: dividing by a number close to zero produces a very
large result, and the limit of a quotient whose denominator goes to zero depends
on how fast the numerator also goes to zero (or not).

Three cases when M = 0:

  Case A L ≠ 0, M = 0 (nonzero over zero):

    The denominator vanishes, and the numerator doesn't. The quotient diverges
    (to ±∞ or one-sided infinities). The two-sided limit does not exist.

    Example: lim(x→0) 1/x.

      Numerator → 1, denominator → 0. Left limit: −∞. Right limit: +∞.
      No two-sided limit exists.

    Example: lim(x→0) 1/x².

      Numerator → 1, denominator → 0 (from both sides). Limit: +∞ (both sides).
      We say lim = +∞ in the extended sense, but the finite limit does not exist.

  Case B L = 0, M = 0 (zero over zero, indeterminate form):

    Both numerator and denominator vanish. The limit depends on the rates of
    approach and may be any finite value, ±∞, or undefined.

    Example: lim(x→0) x/x = 1.
    Example: lim(x→0) x²/x = 0.
    Example: lim(x→0) x/x² = ±∞ (no limit).
    Example: lim(x→0) sin(x)/x = 1  (a special limit).

    All four examples are of the form 0/0, but they have four different
    behaviours. This is the meaning of "indeterminate": the form alone does
    not determine the limit.

  Case C L = 0, M ≠ 0 (zero over nonzero):

    Covered by the Quotient Law (M ≠ 0 holds). Limit is 0/M = 0.

The practical consequence: before applying the Quotient Law, check M. If M ≠ 0,
apply directly. If M = 0, algebraic manipulation (§11) is needed to resolve
the limit or if the form is nonzero/zero, the limit is infinite (no finite
limit exists).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE POWER LAW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    If lim(x→a) f(x) = L, then for any positive integer n:

      lim(x→a) [f(x)]ⁿ = Lⁿ.

  In words: the limit of a power is the power of the limit.

  Proof by induction on n:

    Base case n = 1: trivial lim [f(x)]¹ = lim f(x) = L.

    Inductive step: suppose lim [f(x)]ⁿ⁻¹ = Lⁿ⁻¹. Then:

      lim [f(x)]ⁿ = lim [f(x)]ⁿ⁻¹ · f(x) = Lⁿ⁻¹ · L = Lⁿ

      (by the Product Law, using the inductive hypothesis and the given limit).

    So by induction, the Power Law holds for all positive integers n.

  Extension to all real powers (where defined):

    For n a positive real number (with the appropriate domain so that
    [f(x)]ⁿ is real-valued near a), the Power Law holds by expressing
    [f(x)]ⁿ = e^(n ln f(x)) and using the Composition Law with the
    exponential function. For negative integers n, the Power Law follows
    from the Quotient Law (since x⁻ⁿ = 1/xⁿ) provided L ≠ 0.

  Examples:

    lim(x→2) (x + 1)³ = (2 + 1)³ = 27.
    lim(x→2) x⁴ = 2⁴ = 16.
    lim(x→1) (x² + 3)⁵ = (1 + 3)⁵ = 4⁵ = 1024.
    lim(x→2) x⁻² = 2⁻² = 1/4  (using Quotient/Power combined).

  The Power Law is the engine behind the Polynomial Limit Theorem (§10): a
  monomial c xⁿ has limit c aⁿ, which combines the Identity Law (lim x = a),
  the Power Law (raise to n), and the Constant Multiple Law (multiply by c).

  Domain caveat for real n: for non-integer n, [f(x)]ⁿ is defined only where
  f(x) > 0 (for irrational n) or where the fractional power is real (for
  rational n). The Power Law applies only on the domain where both [f(x)]ⁿ
  and Lⁿ are defined.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE ROOT LAW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    If lim(x→a) f(x) = L, and if the n-th root is defined at L, then:

      lim(x→a) ⁿ√(f(x)) = ⁿ√L.

  In words: the limit of a root is the root of the limit, provided the root
  is defined.

  Conditions:

    • For even n (square root, fourth root, ...): need L ≥ 0.
      Also, f(x) must be non-negative near a (which follows automatically if
      f is continuous and f(x) → L > 0; if L = 0, f(x) must be ≥ 0 near a).

    • For odd n (cube root, fifth root, ...): any real L is allowed, since
      odd roots are defined for all real numbers.

  Proof sketch (via Composition Law):

    The n-th root function g(u) = u^(1/n) is continuous at u = L (provided
    L is in its domain). Then:

      lim [g(f(x))] = g(lim f(x)) = g(L) = L^(1/n).

    This is the Composition Law applied to the outer function g = ⁿ√.

  Examples:

    lim(x→4) √(x + 5) = √(4 + 5) = √9 = 3.
    lim(x→3) √(x² + 7) = √(9 + 7) = √16 = 4.
    lim(x→8) ∛(x + 19) = ∛(8 + 19) = ∛27 = 3.
    lim(x→0) √(4 − x²) = √4 = 2.

  Domain caveats:

    • If f(x) < 0 near a and n is even, the root is undefined there, and
      the limit does not exist (as a real-valued function).

    • If L = 0 and n is even: the function might be undefined for x near a
      with f(x) < 0 (approaching zero from negative side), in which case the
      limit is only one-sided. But if f(x) ≥ 0 near a, the limit is 0.

  Example of failure: lim(x→0) √(−x²)? The function is only defined at x = 0,
  not in any neighbourhood of 0 (since −x² < 0 for x ≠ 0). So no limit exists.
  (This is an extreme case, but it illustrates the domain issue.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE ABSOLUTE VALUE LAW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    If lim(x→a) f(x) = L, then:

      lim(x→a) |f(x)| = |L|.

  In words: the limit of an absolute value is the absolute value of the limit.

  Proof sketch (via Composition Law):

    The absolute value function g(u) = |u| is continuous everywhere. Then:

      lim |f(x)| = lim g(f(x)) = g(lim f(x)) = g(L) = |L|.

  Examples:

    lim(x→3) |x − 5| = |3 − 5| = |−2| = 2.
    lim(x→−2) |x| = |−2| = 2.
    lim(x→0) |x| = 0.

  Important caveat the converse fails:

    The limit of |f(x)| existing does NOT imply that the limit of f(x) exists.

    Example: f(x) = −1 for x < 0, f(x) = +1 for x ≥ 0.

      lim(x→0) |f(x)| = |±1| = 1  (exists and equals 1).

      But lim(x→0) f(x) does not exist (left limit −1, right limit +1).

      So |f(x)| can have a limit while f(x) does not.

    This is a specific instance of the general principle: |f(x)| → |L|
    captures the magnitude but not the sign. A function that oscillates
    between ±1 has |f(x)| = 1 constantly, which has a limit, while f(x)
    itself does not.

  The implication goes one way only:

    lim f(x) = L  ⇒  lim |f(x)| = |L|   (always).
    lim |f(x)| exists  ⇏  lim f(x) exists   (only if the sign stabilises).

  In practice: the Absolute Value Law is used when computing limits of
  expressions involving |·|, provided the inside limit is known. It does not
  prove the existence of the inside limit it uses it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE COMPOSITION LAW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    If lim(x→a) g(x) = L and f is continuous at L, then:

      lim(x→a) f(g(x)) = f(L).

  In words: if the inner limit exists and the outer function is continuous at
  that limit, the limit of the composition is the outer function of the inner
  limit.

  More formally: the function f is continuous at L, so lim(u→L) f(u) = f(L).
  Then:

    lim(x→a) f(g(x)) = lim(x→a) f(g(x)) but since g(x) → L as x → a, and
    f is continuous at L, we can substitute u = g(x) to get:

    = lim(u→L) f(u) = f(L).

  The key condition: f must be continuous at L. If f is not continuous at L,
  the limit of f(g(x)) may not equal f(L) it might be undefined, or it
  might differ from f(L), or it might depend on the direction of approach.

  Examples:

    lim(x→2) (x² + 1)³:
      g(x) = x² + 1 → 5.
      f(u) = u³ is continuous at 5.
      Limit = 5³ = 125.

    lim(x→3) √(x² + 7):
      g(x) = x² + 7 → 16.
      f(u) = √u is continuous at 16.
      Limit = √16 = 4.

    lim(x→0) sin(x²):
      g(x) = x² → 0.
      f(u) = sin u is continuous at 0.
      Limit = sin(0) = 0.

    lim(x→0) e^(−1/x²) (define f(0) = 0 for continuity?):
      g(x) = −1/x² → −∞.
      f(u) = e^u → 0 as u → −∞, so the limit is 0 (if we define e^(−∞) as
      the limit, which is 0).

  Example of failure of the condition:

    lim(x→0) ⌊x⌋ (floor function).
      The floor function is not continuous at integers. So the Composition
      Law does not directly apply.
      In fact, lim(x→0) ⌊x⌋ does not exist (left limit −1, right limit 0).

  Example where f is discontinuous at L:

    f(u) = { 0 if u ≠ 0; 1 if u = 0 } (modified Dirichlet function).
    g(x) = x.
    lim(x→0) f(g(x)) = lim(x→0) f(x) = 0 (since x ≠ 0 for x approaching 0).
    But f(L) = f(0) = 1.
    So lim f(g(x)) ≠ f(L), which shows the continuity of f at L is essential.

  The Composition Law's dual role:

    • It is the justification for the direct-substitution method: for a
      continuous function, the limit is the function value, which is exactly
      the Composition Law at work.

    • It is the underlying theorem behind the Chain Rule: the derivative of
      f(g(x)) is f'(g(x)) · g'(x) a limit of a composition of difference
      quotients. The Chain Rule's validity rests on the Composition Law.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE POLYNOMIAL LIMIT THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    For any polynomial P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀:

      lim(x→a) P(x) = P(a).

  In words: the limit of a polynomial at a is the polynomial evaluated at a.

  Proof (using the basic laws):

    By the Sum, Difference, and Constant Multiple Laws, it suffices to show
    that each monomial aₖ xᵏ has limit aₖ · aᵏ. By the Identity Law,
    lim x = a. By the Power Law, lim xᵏ = aᵏ. By the Constant Multiple Law,
    lim (aₖ xᵏ) = aₖ aᵏ. Summing across terms gives P(a).

  The theorem is one of the most practical results in elementary calculus.
  It says: **for polynomials, you can just substitute**.

  Examples:

    lim(x→2) (x³ − 4x² + 5x + 7) = 2³ − 4(4) + 5(2) + 7 = 8 − 16 + 10 + 7 = 9.
    lim(x→3) (2x² − 5x + 1) = 18 − 15 + 1 = 4.
    lim(x→−1) (x⁴ + x³ + x² + x + 1) = 1 − 1 + 1 − 1 + 1 = 1.

  The structural consequence: every polynomial is continuous everywhere.
  This is exactly the statement that lim(x→a) P(x) = P(a) for every a. The
  Polynomial Limit Theorem is the same as saying "polynomials are continuous."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE RATIONAL FUNCTION LIMIT THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    For a rational function f(x) = P(x)/Q(x) where P, Q are polynomials, if
    Q(a) ≠ 0 then:

      lim(x→a) P(x)/Q(x) = P(a)/Q(a).

  In words: at points where the denominator is nonzero, substitute directly.

  Proof: Apply the Polynomial Limit Theorem to both P and Q, then the
  Quotient Law (which is valid since Q(a) ≠ 0).

  Examples:

    lim(x→3) (x² + 1)/(x + 2) = (9 + 1)/(3 + 2) = 10/5 = 2.
    lim(x→2) (x³ + 4)/(x² − 1) = (8 + 4)/(4 − 1) = 12/3 = 4.
    lim(x→1) (x + 5)/[(2x + 3)(x² + 4)] = 6/[(5)(5)] = 6/25.

  When the denominator vanishes at a (Q(a) = 0), direct substitution fails
  (indeterminate form or division by zero), and algebraic manipulation is
  needed (§17, §19). Common cases:

    • If P(a) = 0 and Q(a) = 0, factor and cancel (factor theorem): x − a
      divides both P and Q, and the cancellation may resolve the limit.

    • If P(a) ≠ 0 and Q(a) = 0, the limit is infinite (no finite limit).

    • If Q(a) = 0 but Q(x) = 0 only at x = a and P(a) ≠ 0, the vertical
      asymptote gives an infinite limit.

  The theorem is a special case of a more general principle: **a rational
  function is continuous wherever it is defined**, i.e. everywhere the
  denominator is nonzero. The Quotient Law (via the Polynomial Limit Theorem)
  establishes this directly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. DIRECT SUBSTITUTION THE FIRST TOOL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Direct substitution is the practice of computing lim(x→a) f(x) by evaluating
f(a). It is justified for functions that are continuous at a. For polynomials,
rational functions (where the denominator is nonzero), exponentials, logarithms,
trigonometric functions, and roots (where defined), direct substitution
succeeds.

  When direct substitution works (yields a finite number):

    lim(x→5) (2x² + 3x − 1) = 2(25) + 15 − 1 = 64.

    lim(x→π/4) sin x = sin(π/4) = √2/2.

    lim(x→2) e^(x²) = e⁴.

    lim(x→8) ∛(x + 19) = ∛27 = 3.

  When direct substitution fails (yields an indeterminate form or division
  by zero):

    lim(x→3) (x² − 9)/(x − 3) → 0/0. Indeterminate.
    lim(x→0) sin(x)/x → 0/0. Indeterminate.
    lim(x→0) 1/x → 1/0. Division by zero.

  In these cases, the limit requires additional analysis factoring,
  rationalising, using special limits, or (in calculus) L'Hôpital's Rule.

  Direct substitution is always the first thing to try. If it gives a finite
  number, that's the answer (by continuity / the Composition Law). If it
  gives an indeterminate form, further work is needed. If it gives division
  by zero with a nonzero numerator, the limit is infinite (not a finite limit).

  The practical algorithm:

    Step 1 Substitute x = a into the expression.

    Step 2 If the result is a finite number → that is the limit.

    Step 3 If the result is of the form 0/0, ±∞/±∞, ∞ − ∞, 0 · ∞, 1^∞,
      ∞^0, or 0^0 → indeterminate form. Go to Step 4.

    Step 4 Algebraically simplify (factor, rationalise, common denominator,
      etc.) and try direct substitution again.

    Step 5 If the indeterminate form persists, use special limits or
      advanced techniques.

The following sections treat the resolution of 0/0 forms (§19) and the
recognition of indeterminate forms (§18).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON INDETERMINATE FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An indeterminate form is a form whose value cannot be determined from the form
alone it depends on the specific functions involved. The seven standard
indeterminate forms:

  1.  0 / 0
  2.  ±∞ / ±∞
  3.  0 · ∞
  4.  ∞ − ∞
  5.  1^∞
  6.  ∞^0
  7.  0^0

The first two are the most common in elementary limits. The others appear
in more advanced settings (logarithmic and exponential limits, for instance).

Examples of 0/0 (all indeterminate, but with different limits):

  lim(x→0) x/x = 1.
  lim(x→0) x²/x = 0.
  lim(x→0) x/x² = does not exist (goes to ±∞).
  lim(x→0) sin(x)/x = 1.
  lim(x→0) (1 − cos x)/x² = 1/2.
  lim(x→3) (x² − 9)/(x − 3) = 6.

The form is 0/0 in all cases, but the limits are different. This is what
"indeterminate" means: the form does not determine the limit.

Examples of ∞/∞:

  lim(x→∞) x²/x = lim(x→∞) x = ∞.
  lim(x→∞) x/x² = lim(x→∞) 1/x = 0.
  lim(x→∞) (2x + 1)/(x − 3) = 2.
  lim(x→∞) (x² + 1)/(x³ − 1) = 0.

All are ∞/∞ forms, with different limits.

The point of recognising indeterminate forms: they tell you that direct
substitution does not resolve the limit, and you need to do further work. If
you don't recognise the form, you might incorrectly conclude that "0/0 = 0"
or "∞/∞ = 1" both of which are wrong.

The common non-indeterminate forms (the limits are determined by the form):

  • finite number ≠ 0, divided by zero: ±∞ (or no finite limit).
  • 0 divided by nonzero number: 0.
  • nonzero number divided by nonzero number: the finite quotient.
  • nonzero finite raised to finite power: finite number.
  • 0 raised to positive power: 0.
  • Finite^0 = 1 (except 0^0).
  • 0^∞ = 0.
  • ∞ + finite = ∞.

Direct substitution that yields one of these determined forms gives the
answer directly. Only the seven indeterminate forms require additional work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. RESOLVING THE 0/0 FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The 0/0 form arises when both numerator and denominator vanish at a. It is
the most common indeterminate form in elementary calculus, and it usually
signals that both functions share a common factor (x − a), which cancels
out and gives a finite limit.

The resolution methods:

  (1) FACTORING

    If both numerator and denominator are polynomials, factor them and cancel
    the common factor (x − a). The remaining expression can then be evaluated
    at a.

    Example: lim(x→3) (x² − 9)/(x − 3).

      x² − 9 = (x − 3)(x + 3).
      Cancel (x − 3).
      Limit = lim(x→3) (x + 3) = 6.

  (2) RATIONALISING

    If the expression involves a difference of roots, multiply by the conjugate.

    Example: lim(x→0) (√(x + 1) − 1)/x.

      Multiply by (√(x + 1) + 1)/(√(x + 1) + 1):

        [√(x + 1) − 1]/x · [√(x + 1) + 1]/[√(x + 1) + 1]
          = [(x + 1) − 1]/[x(√(x + 1) + 1)]
          = x/[x(√(x + 1) + 1)]
          = 1/(√(x + 1) + 1).

      Limit as x → 0 = 1/(1 + 1) = 1/2.

  (3) COMMON DENOMINATOR

    If the expression is a difference of fractions, combine into a single
    fraction.

    Example: lim(x→0) [1/x − 1/(x + 1)].

      = lim(x→0) [(x + 1 − x)/(x(x + 1))]
      = lim(x→0) 1/(x(x + 1)).

      As x → 0, this is 1/0 → ±∞ (no finite limit). Different behaviour from
      the previous two examples.

  (4) SPECIAL LIMITS / TRIG IDENTITIES

    For trigonometric limits, use known identities like lim(x→0) sin(x)/x = 1.

    Example: lim(x→0) sin(3x)/x.

      = lim(x→0) [sin(3x)/(3x)] · 3 = 1 · 3 = 3.

  (5) HIGHER-ORDER TECHNIQUES

    L'Hôpital's Rule (lim f/g = lim f'/g' when both → 0) resolves 0/0 forms
    by differentiating numerator and denominator. This is the calculus
    technique for 0/0, and it requires differentiability.

The key insight: the 0/0 form indicates *hidden common structure* a factor
shared by numerator and denominator, or an identity that relates them. The
algebraic manipulations above reveal that structure, allowing the limit to
be computed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. LIMIT LAWS AND CONTINUITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The limit laws are intimately connected to continuity. In fact, continuity
can be *defined* as "the limit equals the value":

  f is continuous at a  ⇔  lim(x→a) f(x) = f(a).

The limit laws are what allow continuity to be verified for entire classes
of functions without checking each point:

  • Polynomials are continuous everywhere (Polynomial Limit Theorem).

  • Rational functions are continuous wherever the denominator is nonzero
    (Rational Function Limit Theorem).

  • Exponential, logarithmic, trigonometric functions are continuous on
    their domains (via Composition Law + continuity of the basic functions).

  • Sums, products, quotients, powers, roots, and compositions of continuous
    functions are continuous (via the corresponding limit laws).

The recursive structure: the limit laws establish continuity of the elementary
functions; the same laws then show that any combination of continuous
functions is continuous. This bootstraps the class of continuous functions
from a small set of base cases (constants, identity) to all elementary
functions.

Continuity is what justifies direct substitution: if f is continuous at a,
then lim(x→a) f(x) = f(a). Every direct-substitution success is an implicit
application of continuity via the Composition Law.

The limit laws thus play a dual role:

  • As computational rules: they let you evaluate limits of complex expressions.

  • As structural theorems: they establish the continuity of the elementary
    functions and hence the validity of direct substitution.

These two roles are two sides of the same coin. The limit laws say "limits
commute with the algebraic operations"; continuity says "the limit of a
function is its value"; and the combination says "algebraic operations
commute with evaluation for continuous functions."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. WORKED EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Example 1 Direct substitution (polynomial):

  lim(x→2) (3x² + 5x − 1).

  Direct substitution: 3(4) + 5(2) − 1 = 12 + 10 − 1 = 21.

  Or, using the laws:

    lim(x→2) 3x² = 3 · lim x² = 3 · (lim x)² = 3 · 4 = 12.
    lim(x→2) 5x = 5 · lim x = 5 · 2 = 10.
    lim(x→2) (−1) = −1.
    Sum: 12 + 10 − 1 = 21.

Example 2 Rational function (direct substitution):

  lim(x→2) (x + 4)/(x + 1).

  Direct substitution: (2 + 4)/(2 + 1) = 6/3 = 2.

  Or: Quotient Law numerator → 6, denominator → 3, both finite, denominator
  nonzero. Limit = 6/3 = 2.

Example 3 Product + power:

  lim(x→2) x²(x + 3).

  = (lim x²) · (lim (x + 3)) = 4 · 5 = 20.

Example 4 Rational function with a root:

  lim(x→4) √(x + 5).

  Inner limit: x + 5 → 9. Outer function √ is continuous at 9. So limit
  = √9 = 3.

Example 5 Square root of a polynomial:

  lim(x→3) √(x² + 7) = √(9 + 7) = √16 = 4.

Example 6 Absolute value:

  lim(x→3) |x − 5| = |3 − 5| = 2.

Example 7 0/0 (factor and cancel):

  lim(x→3) (x² − 9)/(x − 3).

  Factor: (x − 3)(x + 3)/(x − 3) = x + 3 (for x ≠ 3).
  Limit: 3 + 3 = 6.

Example 8 0/0 (rationalise):

  lim(x→0) (√(x + 1) − 1)/x.

  Multiply by conjugate: [√(x + 1) − 1][√(x + 1) + 1] / x[√(x + 1) + 1]
  = (x + 1 − 1) / [x(√(x + 1) + 1)] = x / [x(√(x + 1) + 1)]
  = 1 / (√(x + 1) + 1).
  Limit as x → 0: 1/(1 + 1) = 1/2.

Example 9 0/0 with a special limit:

  lim(x→0) sin(3x)/x = 3.

Example 10 Composition:

  lim(x→0) sin(x²).

  Inner limit x² → 0. Outer function sin is continuous at 0. Limit = sin(0) = 0.

Example 11 The "big" one combining everything:

  lim(x→2) [3x² + 5x − 1] / [x + 4].

  Numerator: 3(4) + 5(2) − 1 = 21.
  Denominator: 2 + 4 = 6.
  Quotient: 21/6 = 7/2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Concluding that 0/0 = 0 or 0/0 = 1.
    The 0/0 form is indeterminate its value depends on the specific
    functions. lim(x→0) x/x = 1, but lim(x→0) x²/x = 0, and lim(x→0) x/x²
    does not exist. Never "cancel 0/0" without doing the algebra.

  Mistake 2: Applying the Quotient Law when the denominator limit is zero.
    The Quotient Law requires M ≠ 0. If M = 0, the law is silent the limit
    may be infinite, finite, or undefined. Do not divide by zero and call
    the result "the limit."

  Mistake 3: Using the limit laws on a limit that does not exist.
    The Sum, Product, etc. laws all require that the individual limits *exist*.
    If lim f(x) does not exist, then lim [f(x) + g(x)] cannot be computed via
    the Sum Law. The limit may still exist (e.g., lim(x→0) [sin(1/x) − sin(1/x)]
    = 0, but the Sum Law does not apply because lim sin(1/x) does not exist).

  Mistake 4: Forgetting the Root Law's domain condition.
    For even roots, the radicand must be non-negative near the point. If the
    radicand is negative, the root is undefined, and the limit does not exist.
    Always check the domain before applying the Root Law.

  Mistake 5: Concluding that the limit of |f(x)| proves the limit of f(x).
    The Absolute Value Law gives |f(x)| → |L| when f(x) → L. But the
    existence of lim |f(x)| does not imply the existence of lim f(x). Example:
    f(x) = sign(x) has |f(x)| = 1 (for x ≠ 0), so lim |f(x)| = 1 exists, but
    lim f(x) does not exist (jumps from −1 to +1 at x = 0).

  Mistake 6: Applying the Composition Law when the outer function is
    discontinuous at L.
    The Composition Law requires f to be continuous at L. If f is
    discontinuous at L (e.g., a jump or a hole at L), the limit of f(g(x))
    may differ from f(L), or may not exist.

  Mistake 7: Treating an infinite limit as a limit.
    The Quotient Law requires M ≠ 0 *and* finite. If M = 0 and the numerator
    limit is nonzero, the "limit" is infinite but "infinite limit" is not a
    value; it is a way of saying the function diverges. The finite limit does
    not exist. Report this honestly.

  Mistake 8: Cancelling factors without checking the domain.
    When cancelling (x − a)/(x − a) in a limit as x → a, the cancellation is
    valid because x ≠ a (by the definition of limit, we exclude x = a). So
    the cancellation is legal in the limit, even though the expression is
    undefined at x = a. This is a key subtlety the original expression
    has a hole at a, but the limit sees the hole-removed behaviour.

  Mistake 9: Believing that limits can be computed by "plugging in" when the
    function is not continuous.
    Direct substitution works only when the function is continuous at a.
    For discontinuous functions, direct substitution may give a wrong answer.
    Example: the floor function ⌊x⌋ has ⌊0⌋ = 0, but lim(x→0) ⌊x⌋ does not
    exist (left limit −1, right limit 0).

  Mistake 10: Forgetting the difference between "limit exists" and "limit is
    finite."
    In the extended reals, a limit can be +∞ or −∞. In the strict (finite)
    sense, these are "does not exist." The Quotient Law and most elementary
    theorems concern finite limits. When the limit is infinite, the laws
    typically do not apply directly (though extended versions exist).

  Mistake 11: Mixing up the Power Law for limits with the Power Rule for
    derivatives.
    lim(x→a) [f(x)]ⁿ = Lⁿ is the limit of a *power of a function*. The Power
    Rule d/dx [xⁿ] = n xⁿ⁻¹ is about the *derivative* of a power function.
    These are different theorems about different operations do not confuse
    them.

  Mistake 12: Applying limit laws to determine the rate at which limits
    approach.
    The limit laws give the *value* of the limit, not the *rate* of approach.
    If you need to know how quickly f(x) approaches L (e.g., in error
    analysis), you need more than the limit laws you need asymptotic
    analysis or Taylor expansions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE LIMIT LAWS
    Constant:          lim(x→a) c = c
    Identity:          lim(x→a) x = a
    Constant multiple: lim(x→a) [c · f(x)] = c · L
    Sum:               lim(x→a) [f(x) + g(x)] = L + M
    Difference:        lim(x→a) [f(x) − g(x)] = L − M
    Product:           lim(x→a) [f(x) · g(x)] = L · M
    Quotient:          lim(x→a) [f(x)/g(x)] = L/M,   provided M ≠ 0
    Power:             lim(x→a) [f(x)]ⁿ = Lⁿ  (n a positive integer)
    Root:              lim(x→a) ⁿ√(f(x)) = ⁿ√L,     provided the root is defined
    Absolute value:    lim(x→a) |f(x)| = |L|
    Composition:       lim(x→a) f(g(x)) = f(L),      provided f is continuous at L

  THE DIRECT-SUBSTITUTION THEOREMS
    Polynomial:  lim(x→a) P(x) = P(a).
    Rational:    lim(x→a) P(x)/Q(x) = P(a)/Q(a),   provided Q(a) ≠ 0.

  INDETERMINATE FORMS
    0/0, ∞/∞, 0·∞, ∞ − ∞, 1^∞, ∞^0, 0^0.

  RESOLUTION TECHNIQUES FOR 0/0
    Factor and cancel.
    Rationalise (multiply by conjugate).
    Combine into a common denominator.
    Use special limits (e.g. lim(x→0) sin(x)/x = 1).
    L'Hôpital's Rule (in calculus).

  WHEN DIRECT SUBSTITUTION WORKS
    Finite number → answer is that number.
    Indeterminate form → need further work.
    Nonzero/zero → limit is infinite (no finite limit).
    Zero/nonzero → limit is 0.

  CONDITIONS
    Quotient law: M ≠ 0 (denominator limit nonzero).
    Root law: radicand ≥ 0 for even roots.
    Composition law: outer function continuous at L.

  THE PROCEDURE
    1. Try direct substitution.
    2. If finite → answer.
    3. If indeterminate → simplify algebraically.
    4. Re-try direct substitution.
    5. If still indeterminate → use advanced techniques.

  CONTINUITY CONNECTION
    f continuous at a  ⇔  lim(x→a) f(x) = f(a).
    Polynomials: continuous everywhere.
    Rational functions: continuous where denominator ≠ 0.
    Sums, products, quotients, powers, roots, compositions: continuous on
    their domains (via the limit laws).

  CONNECTION TO OTHER TOPICS
    The limit laws underlie:
      • Continuity (limit = value).
      • Derivatives (limit of difference quotient).
      • Product Rule, Quotient Rule, Chain Rule (each proved via limit laws).
      • Integrals (limits of Riemann sums).
      • Asymptotes (limits at infinity).
      • L'Hôpital's Rule (for 0/0 and ∞/∞ forms).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The limit laws say that limits commute with the algebraic operations:
  addition, subtraction, multiplication, division, exponentiation, root
  extraction, absolute value, and composition. Given the limits of the parts,
  the laws give the limit of the whole provided the parts' limits exist and,
  for quotients, the denominator's limit is nonzero.

The five operational truths:

  1. Limits compose with algebraic operations.
       The Sum, Difference, Product, Quotient, Power, Root, Absolute Value,
       and Composition Laws all say the same thing in different forms: the
       limit of a combined expression equals the combination of the limits.
       This is the structural content of all limit laws.

  2. The laws have conditions, and the conditions matter.
       The Sum, Difference, Product, Constant Multiple laws have no extra
       conditions (beyond the existence of the parts' limits). But the
       Quotient law requires M ≠ 0; the Root law requires the root defined;
       the Composition law requires the outer function continuous at L. When
       these fail, the laws are silent, and the limit may or may not exist.

  3. Direct substitution is the first and most useful tool.
       For continuous functions which includes all polynomials, rational
       functions at non-zeros of their denominators, and compositions of
       elementary functions on their domains direct substitution gives the
       limit. This is the Composition Law applied to the identity map: "the
       limit is the value."

  4. Indeterminate forms are the diagnostic signal.
       0/0, ∞/∞, 0·∞, ∞ − ∞, 1^∞, ∞^0, 0^0 these are the seven forms for
       which direct substitution is inconclusive. Recognising an indeterminate
       form tells you to stop and do algebra: factor, rationalise, simplify.
       The form alone cannot determine the limit; the specific functions can.

  5. The limit laws are the foundation of calculus.
       The derivative is defined as a limit of a difference quotient; the
       integral as a limit of Riemann sums. The limit laws are what make
       these limits computable and hence what make the derivative, the
       integral, and all of calculus possible. Without them, calculus would
       be a collection of definitions with no computational content.

The connection to the rest of calculus:

  The limit laws are the most fundamental theorems of calculus more
  fundamental than the differentiation rules because the derivative itself
  is defined as a limit. Their reach includes:

    • Continuity: f is continuous at a ⇔ lim(x→a) f(x) = f(a). Every
      continuity theorem is a limit law in disguise.

    • Derivatives: the difference quotient (f(x+h) − f(x))/h is a limit as
      h → 0. The Product, Quotient, and Chain Rules for derivatives are all
      derived by manipulating this limit using the limit laws.

    • Integrals: the definite integral is a limit of Riemann sums. The
      fundamental theorems of integration rely on limits.

    • Asymptotes: limits at infinity and infinite limits describe the
      long-term behaviour of functions. The limit laws apply here too.

    • Taylor series: the coefficients involve limits of derivatives, and
      convergence of the series is a limit statement.

    • L'Hôpital's Rule: resolves 0/0 and ∞/∞ forms by taking a limit of a
      quotient of derivatives which itself requires limit laws.

  The single most important practical rule:
    Try direct substitution first. If it gives a finite number, that's the
    answer. If it gives an indeterminate form, simplify algebraically and
    try again.

  The single most important structural fact:
    Limits commute with the algebraic operations sums, products,
    quotients, powers, roots, compositions provided the conditions hold.
    This is what makes calculus computable, and it is the reason the whole
    edifice of continuity, differentiation, and integration is possible.

  The single most important discipline:
    Check the conditions. The Quotient Law's M ≠ 0 matters. The Root Law's
    domain matters. The Composition Law's continuity of the outer function
    matters. Ignoring the conditions produces wrong answers especially in
    the 0/0 cases where the form itself is a red flag. Recognise the form,
    respect the conditions, simplify carefully, and the limit will reveal
    itself.
  `,
  examples: [
    "lim(x→2) (3x² + 5x − 1) = 3(4) + 5(2) − 1 = 21 (Sum, Constant Multiple, Power)",
    "lim(x→2) (x² + x) = 4 + 2 = 6 (Sum Law)",
    "lim(x→3) (x² − 2x) = 9 − 6 = 3 (Difference Law)",
    "lim(x→2) x²(x + 3) = 4 · 5 = 20 (Product Law)",
    "lim(x→2) (x + 4)/(x + 1) = 6/3 = 2 (Quotient Law, M = 3 ≠ 0)",
    "lim(x→2) (x + 1)³ = 3³ = 27 (Power Law)",
    "lim(x→4) √(x + 5) = √9 = 3 (Root Law, radicand → 9 > 0)",
    "lim(x→3) √(x² + 7) = √16 = 4 (Root Law + Polynomial)",
    "lim(x→3) |x − 5| = |−2| = 2 (Absolute Value Law)",
    "lim(x→2) sin(x²) = sin(4) (Composition Law, sin continuous)",
    "lim(x→5) (2x² + 3x − 1) = 50 + 15 − 1 = 64 (direct substitution on polynomial)",
    "lim(x→2) (x³ − 4x² + 5x + 7) = 8 − 16 + 10 + 7 = 9 (Polynomial Limit Theorem)",
    "lim(x→3) (x² + 1)/(x + 2) = 10/5 = 2 (Rational Function Limit Theorem)",
    "lim(x→1) (x + 5)/[(2x + 3)(x² + 4)] = 6/(5 · 5) = 6/25 (Product + Quotient Laws)",
    "lim(x→2) (3x² + 5x − 1)/(x + 4) = 21/6 = 7/2 (Quotient with M = 6 ≠ 0)",
    "0/0 form: lim(x→3) (x² − 9)/(x − 3) = lim(x→3) (x + 3) = 6 (factor and cancel)",
    "0/0 form: lim(x→0) (√(x + 1) − 1)/x = lim(x→0) 1/(√(x + 1) + 1) = 1/2 (rationalise)",
    "0/0 form: lim(x→0) sin(3x)/x = 3 (use sin(u)/u → 1)",
    "Nonzero/zero: lim(x→0) 1/x → no finite limit (one-sided: −∞ and +∞)",
    "Nonzero/zero: lim(x→0) 1/x² = +∞ (no finite limit, diverges to +∞)",
    "Indeterminate forms differ: lim(x→0) x/x = 1; lim(x→0) x²/x = 0; lim(x→0) x/x² = DNE",
    "|f(x)| has a limit but f(x) does not: f(x) = sign(x) at x = 0 (|f| = 1, but f jumps)",
    "M ≠ 0 condition: lim(x→2) (x + 4)/(x + 1) = 6/3 (valid); at x = −1 the denominator is 0 Quotient Law fails",
    "Root Law domain: lim(x→0) √x = 0 (right-hand limit; x must be ≥ 0 for √x to be defined)",
    "Composition Law fails when outer function is discontinuous: lim(x→0) floor(x) DNE (floor is discontinuous at integers)",
    "Direct substitution algorithm: substitute → if finite, done → if 0/0 or ∞/∞, simplify → substitute again",
    "EVT/continuity connection: for continuous f, lim(x→a) f(x) = f(a) direct substitution is the composition law in action",
    "Common error: treating 0/0 as 0 or 1 indeterminate means the form doesn't determine the limit",
    "Common error: applying Quotient Law when denominator limit is 0 law is silent, need further analysis",
    "Common error: using Sum Law when one part's limit doesn't exist law requires both limits to exist",
    "Common error: concluding limit of f from limit of |f| sign information is lost in |·|",
  ],
};

export default topic;