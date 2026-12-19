// filename: theorems-on-differentiation-of-algebraic-functions.ts

const topic = {
  id: "theorems-on-differentiation-of-algebraic-functions",
  title: "Theorems on Differentiation of Algebraic Functions A Calculus Perspective",
  summary:
    "The differentiation rules for algebraic functions: Constant, Power, Constant Multiple, Sum, Difference, Product, Quotient, and the General Power Rule (which includes the Chain Rule for composite powers). This treatment develops each rule from the limit definition, explains why differentiation does and does not distribute over the arithmetic operations, provides a complete worked example for each, treats the extension of the Power Rule to negative and fractional exponents, handles polynomial and rational functions systematically, and closes with the recognition strategy that makes algebraic differentiation automatic.",
  details: `
The theorems on differentiation of algebraic functions are the rules that turn the derivative from a limit computation into an algebraic operation. They are the working vocabulary of differential calculus the rules you will use more than any others, on nearly every problem you will encounter. Each rule is proved from the limit definition, but once proved, the limit is never needed again for an algebraic function.

The one-sentence idea:

  The differentiation theorems factor the limit definition into reusable rules
  that make differentiating algebraic functions fast, accurate, and mechanical.

  • Constant:          d/dx (c)              = 0
  • Power:             d/dx (xⁿ)             = n xⁿ⁻¹
  • Constant multiple: d/dx (c f(x))         = c f'(x)
  • Sum:               d/dx (f + g)          = f' + g'
  • Difference:        d/dx (f − g)          = f' − g'
  • Product:           d/dx (f g)            = f'g + f g'
  • Quotient:          d/dx (f/g)            = (f'g − f g')/g²
  • General power:     d/dx [g(x)ⁿ]          = n g(x)ⁿ⁻¹ · g'(x)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHY THESE THEOREMS EXIST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative is defined by a limit:

  f'(x) = lim(h→0) [f(x + h) − f(x)] / h.

Computing derivatives directly from this definition works, but it is slow and error-prone for anything beyond a simple function. Differentiating f(x) = 3x⁵ − 4x³ + 7x² − 6x + 10 by the limit definition requires expanding (x + h)⁵, (x + h)³, and (x + h)², subtracting, cancelling h, and taking the limit a substantial exercise in algebra for a derivative that is essentially trivial with the rules:

  f'(x) = 15x⁴ − 12x² + 14x − 6.

The differentiation theorems encapsulate the result of doing this limit computation once and for all. Each rule is a theorem a proven statement that says "when the function has this form, the derivative has that form." Once the theorems are established, we never need to do the limit again.

The structural principle: differentiation is a linear operation that distributes over sums and scalar multiples, but does not distribute over products, quotients, or compositions. The four "linear" rules (Constant, Constant Multiple, Sum, Difference) reflect that differentiation is linear. The three "nonlinear" rules (Product, Quotient, General Power) handle the cases where linearity fails, and they are more involved because the derivative of a product is not the product of derivatives.

This is why the toolkit has eight rules and not fewer: the linear rules handle addition and scaling; the nonlinear rules handle multiplication, division, and composition. Together they cover all algebraic expressions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE CONSTANT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    d/dx (c) = 0     for any constant c.

  In words: the derivative of a constant is zero.

  Proof (from the limit definition):

    f(x) = c, so f(x + h) = c.

    [f(x + h) − f(x)] / h = (c − c) / h = 0 / h = 0     for every h ≠ 0.

    lim(h→0) 0 = 0. Therefore f'(x) = 0.

  Why it makes sense:

    A constant function's graph is a horizontal line. Its slope is zero
    everywhere. The derivative, which measures the slope of the tangent line,
    is therefore zero.

    Physically: if a quantity is constant (a car parked, a temperature held
    fixed), its rate of change is zero.

  Examples:

    d/dx (8)        = 0.
    d/dx (−15)      = 0.
    d/dx (π)        = 0.
    d/dx (e)        = 0.
    d/dx (√2)       = 0.
    d/dx (c)        = 0 for any constant symbol c.

  Common variant: d/dx (c · f(x)) is not zero it is c · f'(x). The constant
  rule applies only when the *entire* expression is constant. A coefficient is
  not a constant function.

  Role in polynomials: constant terms vanish under differentiation. This is why
  the derivative of a degree-n polynomial is a degree-(n−1) polynomial: the
  constant term (degree 0) drops out.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE POWER RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    d/dx (xⁿ) = n xⁿ⁻¹     for any real number n (on the domain where xⁿ is defined).

  In words: bring the exponent down as a coefficient, then reduce the exponent by 1.

  Proof for positive integers (via the binomial theorem):

    f(x) = xⁿ, so f(x + h) = (x + h)ⁿ.

    By the binomial theorem:

      (x + h)ⁿ = xⁿ + n xⁿ⁻¹ h + [n(n−1)/2] xⁿ⁻² h² + ... + hⁿ.

    Subtract xⁿ:

      (x + h)ⁿ − xⁿ = n xⁿ⁻¹ h + [n(n−1)/2] xⁿ⁻² h² + ... + hⁿ.

    Divide by h:

      [n xⁿ⁻¹ h + [n(n−1)/2] xⁿ⁻² h² + ... + hⁿ] / h
        = n xⁿ⁻¹ + [n(n−1)/2] xⁿ⁻² h + ... + hⁿ⁻¹.

    Every term after the first contains a positive power of h. As h → 0,
    every such term vanishes, leaving:

      lim(h→0) [...] = n xⁿ⁻¹.

    So f'(x) = n xⁿ⁻¹.

  Extension to all real exponents: the proof for positive integers uses the
  binomial theorem, which is available only for integer exponents. For
  arbitrary real n, the Power Rule is proved by writing xⁿ = e^(n ln x) and
  applying the Chain Rule or by a direct limit argument using the identity
  (x + h)ⁿ = xⁿ (1 + h/x)ⁿ and the limit (1 + u)ⁿ − 1 → nu as u → 0. The result
  is the same formula for all real n, and it is the extension that makes the
  Power Rule so powerful.

  Examples:

    d/dx (x⁵)        = 5x⁴         (n = 5)
    d/dx (x⁷)        = 7x⁶         (n = 7)
    d/dx (x¹)        = 1x⁰ = 1     (n = 1)
    d/dx (x)         = 1           (the identity function)
    d/dx (x^(1/2))   = (1/2)x^(−1/2) = 1/(2√x)    (n = 1/2)
    d/dx (x^(3/2))   = (3/2)x^(1/2)  = (3/2)√x    (n = 3/2)
    d/dx (x^(−1))    = −x^(−2)       = −1/x²      (n = −1)
    d/dx (x^(−3))    = −3x^(−4)      = −3/x⁴      (n = −3)
    d/dx (x^(−2/3))  = (−2/3)x^(−5/3)               (n = −2/3)
    d/dx (x^(π))     = π x^(π−1)                    (n = π)

  Why it matters: the Power Rule transforms the differentiation of every
  monomial into an immediate computation. Every polynomial, every rational
  function written in power form, and every radical expression rewritten as
  a fractional power becomes differentiable in a single step per term.

  Domain caveats for real exponents:

    • x^(1/2) = √x is defined only for x ≥ 0, and differentiable only for
      x > 0 (the derivative 1/(2√x) blows up at x = 0).
    • x^(−1) = 1/x is defined and differentiable for x ≠ 0.
    • x^(π) is defined for x > 0 (the domain of the real power function with
      irrational exponent).

  The Power Rule holds on the domain where the power function is differentiable.
  Its formula is uniform; its domain depends on n.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE CONSTANT MULTIPLE RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    d/dx [c f(x)] = c f'(x)     for any constant c.

  In words: constants factor out of the derivative.

  Proof:

    Let g(x) = c f(x). Then:

      [g(x + h) − g(x)] / h = [c f(x + h) − c f(x)] / h
                            = c · [f(x + h) − f(x)] / h.

    Take the limit as h → 0:

      g'(x) = c · lim(h→0) [f(x + h) − f(x)] / h = c f'(x).

  Why it makes sense:

    If you double a function, every rate of change is doubled. If a car is
    twice as fast at every moment, its acceleration (rate of change of
    velocity) is twice as large. Scaling a function scales its derivative by
    the same factor.

  Examples:

    d/dx (6x⁴)    = 6 · d/dx(x⁴) = 6 · 4x³ = 24x³.
    d/dx (5x²)    = 5 · 2x = 10x.
    d/dx (−3x⁵)   = −3 · 5x⁴ = −15x⁴.
    d/dx (π x³)   = π · 3x² = 3π x².
    d/dx ((1/2)x²) = (1/2) · 2x = x.

  The rule is the algebraic expression of linearity: differentiation is
  homogeneous of degree 1 (scaling the input scales the output).

  Combination with Power Rule: this is the workhorse combination. For a term
  c xⁿ, apply Constant Multiple + Power:

    d/dx (c xⁿ) = c · n xⁿ⁻¹ = cn xⁿ⁻¹.

  For example, d/dx (7x⁴) = 7 · 4x³ = 28x³, and d/dx (−4x³) = −4 · 3x² = −12x².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE SUM RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    d/dx [f(x) + g(x)] = f'(x) + g'(x).

  In words: the derivative of a sum is the sum of the derivatives.

  Proof:

    Let h(x) = f(x) + g(x). Then:

      [h(x + Δ) − h(x)] / Δ
        = {[f(x + Δ) + g(x + Δ)] − [f(x) + g(x)]} / Δ
        = [f(x + Δ) − f(x)] / Δ + [g(x + Δ) − g(x)] / Δ.

    Take the limit as Δ → 0 (using the sum law for limits):

      h'(x) = f'(x) + g'(x).

  Why it makes sense:

    If the total is the sum of two contributions, and each contribution
    changes at its own rate, the total changes at the sum of the rates. If
    you have two bank accounts growing at 3%/year and 5%/year, the total
    grows at 8%/year (in the additive sense).

  Examples:

    d/dx (x³ + x²)      = 3x² + 2x.
    d/dx (x⁵ + 2x⁴)     = 5x⁴ + 8x³.
    d/dx (3x² + 5x)     = 6x + 5.
    d/dx (x + 1)        = 1 + 0 = 1.
    d/dx (sin x + x²)   = cos x + 2x     (mixing algebraic and transcendental).

  The rule extends to any finite number of terms:

    d/dx [f₁ + f₂ + ... + fₙ] = f₁' + f₂' + ... + fₙ'.

  Combined with the Constant Multiple Rule, this gives the polynomial rule:

    d/dx [a_n xⁿ + ... + a₁ x + a₀] = n a_n xⁿ⁻¹ + ... + a₁.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE DIFFERENCE RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    d/dx [f(x) − g(x)] = f'(x) − g'(x).

  In words: the derivative of a difference is the difference of the derivatives.

  Proof: identical to the Sum Rule (replace + with −), or view f − g as
  f + (−1)g and apply Sum + Constant Multiple.

  Examples:

    d/dx (x⁵ − 3x²)     = 5x⁴ − 6x.
    d/dx (x³ − x)       = 3x² − 1.
    d/dx (4x⁴ − 2x² + 5) = 16x³ − 4x + 0 = 16x³ − 4x.

  The Sum and Difference Rules together constitute the linearity of
  differentiation: d/dx [α f + β g] = α f' + β g' for any constants α, β.

  For polynomials: treat each term independently, keeping track of the sign.
  A polynomial is a sum of signed monomials, and its derivative is the sum
  of the derivatives of the monomials.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE PRODUCT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    d/dx [f(x) g(x)] = f'(x) g(x) + f(x) g'(x).

  In words: the derivative of a product is the derivative of the first times
  the second, plus the first times the derivative of the second.

  Memory: "first prime times second, plus first times second prime."

  Proof (from the limit definition):

    Let p(x) = f(x) g(x). Then:

      [p(x + h) − p(x)] / h
        = [f(x + h) g(x + h) − f(x) g(x)] / h.

    Add and subtract f(x + h) g(x) in the numerator (the standard "add zero"
    trick):

        = [f(x + h) g(x + h) − f(x + h) g(x) + f(x + h) g(x) − f(x) g(x)] / h
        = f(x + h) · [g(x + h) − g(x)] / h + g(x) · [f(x + h) − f(x)] / h.

    Take the limit as h → 0. By continuity of f (differentiable implies
    continuous), f(x + h) → f(x). So:

      p'(x) = f(x) · g'(x) + g(x) · f'(x).

    This is the Product Rule (with the terms reordered for the standard form).

  Why it matters: differentiation does NOT distribute over multiplication.
  The naive guess d/dx [f g] = f' g' is wrong. Example:

    f = x, g = x: d/dx [x · x] = d/dx [x²] = 2x, but f' g' = 1 · 1 = 1. Wrong.

    The Product Rule gives f' g + f g' = 1 · x + x · 1 = 2x, which is correct.

  This is the crucial structural point: linearity fails for products, and the
  Product Rule is the correction.

  Worked example: f(x) = x² (x + 3).

    Let u = x², v = x + 3. Then u' = 2x, v' = 1.

    f'(x) = u' v + u v' = 2x(x + 3) + x²(1) = 2x² + 6x + x² = 3x² + 6x.

    Check by expanding first: f(x) = x³ + 3x², so f'(x) = 3x² + 6x. Same answer.

  In cases where expansion is easy, expanding and differentiating gives the
  same result as the Product Rule. The Product Rule matters when expansion is
  difficult or impossible for example, when the factors are high-degree,
  transcendental, or involve radicals. In those cases, applying the Product
  Rule directly is the only practical approach.

  Example where expansion is impractical: f(x) = x² e^x sin x.

    f'(x) = (2x)(e^x sin x) + (x²)(e^x sin x) + (x² e^x)(cos x)
          = 2x e^x sin x + x² e^x sin x + x² e^x cos x.

    Expanding the product first would be impossible (e^x sin x is not a
    polynomial). The Product Rule (applied twice) gives the answer directly.

  Multi-factor version: for a product of three functions, apply the rule
  recursively:

    d/dx [f g h] = f' g h + f g' h + f g h'.

  Each factor is differentiated in turn, and the results are summed. For n
  factors, there are n terms each with exactly one factor differentiated.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE QUOTIENT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    d/dx [f(x) / g(x)] = [f'(x) g(x) − f(x) g'(x)] / [g(x)]²,   g(x) ≠ 0.

  In words: (derivative of numerator times denominator − numerator times
  derivative of denominator) / (denominator)².

  Memory: "low d-high minus high d-low, over low squared" where "high" is
  the numerator and "low" is the denominator. The order matters: the
  numerator derivative comes first.

  Proof (from the Product Rule, or from the limit definition):

    Write f/g = f · g⁻¹ and apply the Product Rule:

      (f/g)' = f' · g⁻¹ + f · (g⁻¹)'.

    Now g⁻¹ = 1/g, and its derivative is (using the Chain Rule with the outer
    function u⁻¹):

      (g⁻¹)' = −g⁻² · g' = −g'/g².

    So:

      (f/g)' = f'/g − f g'/g² = (f' g − f g') / g².

    This is the Quotient Rule.

  Alternative proof (from the limit definition, more direct but messier):

    Let q = f/g. Then q(x + h) g(x + h) = f(x + h). Differentiating both sides
    and solving for q'(x) g + q g' = f' gives q' = (f' − q g')/g = (f' g − f g')/g².

  Why the numerator has a minus sign: the quotient f/g decreases when g
  increases (with f held fixed), but increases when f increases (with g held
  fixed). The minus sign captures the inverse dependence on g.

  Worked example: f(x) = x² / (x + 1).

    Let u = x², v = x + 1. Then u' = 2x, v' = 1.

    f'(x) = [u' v − u v'] / v² = [2x(x + 1) − x²(1)] / (x + 1)²
          = (2x² + 2x − x²) / (x + 1)²
          = (x² + 2x) / (x + 1)².

  Check at x = 1: numerator = 1 + 2 = 3; denominator = 4. So f'(1) = 3/4.

    Direct check: f(x) = x²/(x+1). Near x = 1, f(1) = 1/2. A small change
    h: f(1+h) = (1+h)²/(2+h) ≈ (1 + 2h + h²)/(2+h). To first order in h:
    (1 + 2h)/(2 + h) ≈ (1/2)(1 + 2h)/(1 + h/2) ≈ (1/2)(1 + 2h)(1 − h/2)
    = (1/2)(1 + 2h − h/2) = (1/2)(1 + 3h/2) = 1/2 + 3h/4.

    So f(1 + h) − f(1) ≈ 3h/4, meaning f'(1) = 3/4. ✓ Matches the Quotient Rule.

  When to use Quotient Rule vs. rewriting as a negative power:

    • If numerator is a constant (like 1/g), rewrite as g⁻ⁿ and use the Chain
      Rule simpler.
    • If both numerator and denominator are polynomials of degree ≥ 1, the
      Quotient Rule is usually the most efficient path.
    • If you can simplify the quotient first (cancel common factors), do so.

  Example where Quotient Rule is essential: f(x) = (x² + 1)/(x² − 1).

    u = x² + 1, v = x² − 1, u' = 2x, v' = 2x.

    f'(x) = [2x(x² − 1) − (x² + 1)(2x)] / (x² − 1)²
          = [2x³ − 2x − 2x³ − 2x] / (x² − 1)²
          = (−4x) / (x² − 1)².

    The answer is clean the high-degree terms cancel. This cancellation is
    common when numerator and denominator have similar degrees.

  Example where rewriting is easier: f(x) = 1/(x² + 1)².

    By negative power: f(x) = (x² + 1)⁻², f'(x) = −2(x² + 1)⁻³ · 2x
    = −4x/(x² + 1)³.

    By Quotient Rule: u = 1, v = (x² + 1)², u' = 0, v' = 2(x² + 1) · 2x.

    f'(x) = [0 · v − 1 · v'] / v² = −v' / v² = −4x(x² + 1) / (x² + 1)⁴
          = −4x / (x² + 1)³. Same answer, more steps.

    So the negative-power approach is often cleaner when the numerator is 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE GENERAL POWER RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Statement:

    d/dx [g(x)ⁿ] = n [g(x)]ⁿ⁻¹ · g'(x),   for any real n.

  In words: differentiate the power (bring the exponent down, reduce by one),
  then multiply by the derivative of the base.

  This is the Power Rule combined with the Chain Rule. It handles any composite
  function in which the outer operation is a power.

  Proof: apply the Chain Rule to the composition f(u) = uⁿ, u = g(x):

    d/dx [f(g(x))] = f'(g(x)) · g'(x) = n[g(x)]ⁿ⁻¹ · g'(x).

  Examples:

    d/dx [(2x + 3)⁵]     = 5(2x + 3)⁴ · 2 = 10(2x + 3)⁴.
    d/dx [(x² + 1)³]     = 3(x² + 1)² · 2x = 6x(x² + 1)².
    d/dx [(3x − 1)⁴]     = 4(3x − 1)³ · 3 = 12(3x − 1)³.
    d/dx [(5x² − 2x)³]   = 3(5x² − 2x)² · (10x − 2).
    d/dx [(x³ + 1)^(1/2)] = (1/2)(x³ + 1)^(−1/2) · 3x² = 3x² / (2√(x³ + 1)).
    d/dx [(x² + 1)^(−2)] = −2(x² + 1)⁻³ · 2x = −4x/(x² + 1)³.

  This is the single most important composite-algebraic rule: whenever a
  polynomial, rational, or radical expression is raised to a power (whether
  integer, fractional, or negative), the General Power Rule applies.

  Special cases:

    • n = 2 (squaring): d/dx [g²] = 2g · g'.
    • n = 1/2 (square root): d/dx [√g] = g' / (2√g).
    • n = 1 (identity in power): d/dx [g] = g' (trivial).
    • n = 0 (constant): d/dx [g⁰] = d/dx [1] = 0 (matches Constant Rule).
    • n = −1 (reciprocal): d/dx [1/g] = −g'/g².

  Relationship to Quotient Rule: the negative-power form of the General Power
  Rule gives an alternative to the Quotient Rule when the numerator is a
  constant:

    d/dx [1/g(x)] = d/dx [g(x)⁻¹] = −g(x)⁻² · g'(x) = −g'(x) / [g(x)]².

  This is sometimes faster than the Quotient Rule. For general quotients
  f/g, either rewrite as f · g⁻¹ and apply Product + General Power (usually
  slower) or apply the Quotient Rule directly (usually faster).

  Full composite example: d/dx [(3x² + 1)⁴ · (x − 1)²].

    This is a product of two composite functions. Apply Product Rule + Chain
    Rule (General Power Rule) to each factor:

    d/dx [first] = 4(3x² + 1)³ · 6x = 24x(3x² + 1)³.
    d/dx [second] = 2(x − 1)¹ · 1 = 2(x − 1).

    Then:

    f'(x) = 24x(3x² + 1)³ · (x − 1)² + (3x² + 1)⁴ · 2(x − 1).

    Factoring common terms: 2(x − 1)(3x² + 1)³ [12x(x − 1) + (3x² + 1)]
    = 2(x − 1)(3x² + 1)³ (15x² − 12x + 1).

  This illustrates the standard combined workflow: General Power Rule for each
  composite factor, Product Rule for the product, algebraic simplification
  at the end.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. COMBINING THE RULES POLYNOMIALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Polynomials are sums of terms of the form a xⁿ. Differentiating a polynomial
requires only three rules: Constant Multiple, Power, and Sum/Difference.

  Procedure:

    Step 1 For each term a xⁿ, apply Constant Multiple + Power:
               d/dx [a xⁿ] = a · n xⁿ⁻¹ = an xⁿ⁻¹.

    Step 2 The constant term a₀ becomes 0 (Constant Rule).

    Step 3 Combine the term derivatives with the same signs (Sum/Difference).

  Worked example: f(x) = 4x⁵ − 7x³ + 2x² − 8x + 10.

    Term by term:

      4x⁵ → 4 · 5x⁴ = 20x⁴
      −7x³ → −7 · 3x² = −21x²
      2x² → 2 · 2x = 4x
      −8x → −8 · 1 = −8
      10 → 0

    Combine:

      f'(x) = 20x⁴ − 21x² + 4x − 8.

  Structural checks:

    • Degree: the original is degree 5, the derivative is degree 4 one
      degree lower, as expected.

    • Number of nonzero terms: the constant term disappears, so the derivative
      has fewer nonzero terms (5 → 4 in this example).

    • Coefficients: each coefficient is multiplied by its exponent.

  Worked example: f(x) = 3x⁵ − 4x³ + 7x² − 6x + 10.

    f'(x) = 15x⁴ − 12x² + 14x − 6.

  These polynomial examples are typical of what appears in every introductory
  calculus course. The procedure is mechanical, and once mastered, takes only
  seconds per term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. COMBINING THE RULES RATIONAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rational functions are quotients of polynomials. Two approaches:

  Approach 1 Quotient Rule (direct):

    d/dx [P(x)/Q(x)] = [P'(x) Q(x) − P(x) Q'(x)] / [Q(x)]².

    Apply Power, Constant Multiple, and Sum Rules to compute P' and Q'.

  Approach 2 Negative-power + Chain Rule (for special cases):

    When the numerator is a constant: rewrite as P(x)⁻¹ and apply the General
    Power Rule.

    When the denominator is a single term: rewrite as a polynomial in negative
    powers and apply the Power Rule directly.

  Worked example (Approach 1): f(x) = (x² + 1)/(x − 3).

    P = x² + 1, P' = 2x.
    Q = x − 3, Q' = 1.

    f'(x) = [2x(x − 3) − (x² + 1)(1)] / (x − 3)²
          = (2x² − 6x − x² − 1) / (x − 3)²
          = (x² − 6x − 1) / (x − 3)².

  Worked example (Approach 2): f(x) = 1/(x² + 1)².

    Rewrite: f(x) = (x² + 1)⁻².

    Apply General Power Rule: f'(x) = −2(x² + 1)⁻³ · 2x = −4x/(x² + 1)³.

    Same answer as the Quotient Rule would produce, but fewer steps.

  Worked example (Approach 2): f(x) = (x³ + 2x)/x².

    Simplify first: f(x) = x + 2/x = x + 2x⁻¹.

    Differentiate: f'(x) = 1 − 2x⁻² = 1 − 2/x².

    This is much faster than applying the Quotient Rule to the unsimplified
    form. Whenever the quotient can be simplified by dividing term by term,
    simplify first.

  Worked example (Approach 1 with simplification): f(x) = (x² − 4)/(x − 2).

    Simplify first: f(x) = (x − 2)(x + 2)/(x − 2) = x + 2 (for x ≠ 2).

    f'(x) = 1.

    The simplification is valid because the quotient is a function on its
    domain (x ≠ 2). Differentiating gives the same result as expanding. This
    illustrates that simplification is always worth checking before applying
    the Quotient Rule.

  General guidance:

    • If the quotient simplifies algebraically, simplify first.
    • If the numerator is a constant, rewrite as a negative power.
    • If both numerator and denominator are polynomials of degree ≥ 1 and
      no simplification is possible, use the Quotient Rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. FRACTIONAL AND NEGATIVE EXPONENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Power Rule extends uniformly to negative and fractional exponents. For
radical expressions, rewriting as fractional powers is often the fastest
approach.

  Rewriting rules:

    √x       = x^(1/2)
    ∛x       = x^(1/3)
    x^(m/n)  = ⁿ√(xᵐ)
    1/x      = x⁻¹
    1/x²     = x⁻²
    1/√x     = x^(−1/2)

  Worked example: f(x) = √(x⁵).

    Rewrite: f(x) = (x⁵)^(1/2) = x^(5/2).

    Differentiate: f'(x) = (5/2) x^(3/2) = (5/2) x √x.

  Worked example: f(x) = 1/x³.

    Rewrite: f(x) = x⁻³.

    Differentiate: f'(x) = −3x⁻⁴ = −3/x⁴.

  Worked example: f(x) = ∛(x²).

    Rewrite: f(x) = x^(2/3).

    Differentiate: f'(x) = (2/3) x^(−1/3) = 2/(3∛x).

  Worked example: f(x) = x√x = x · x^(1/2) = x^(3/2).

    Differentiate: f'(x) = (3/2) x^(1/2) = (3/2)√x.

  Worked example: f(x) = √x / x² = x^(1/2)/x² = x^(−3/2).

    Differentiate: f'(x) = (−3/2) x^(−5/2) = −3/(2 x^(5/2)) = −3/(2 x² √x).

  Every one of these involves first converting to a pure power, then applying
  the Power Rule. This is the standard approach: radicals and reciprocals are
  not new functions they are power functions in disguise.

  Domain caveats: the fractional-power form is defined only where the power
  is real. √x requires x ≥ 0 (and differentiation requires x > 0). ∛x = x^(1/3)
  is defined for all real x, but x^(2/3) is defined for all real x while
  x^(1/3) is real for all real x. Differentiating at the boundary of the domain
  (like x = 0 for √x) requires care because the derivative may be infinite
  or undefined there.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. PROOFS OF THE RULES A UNIFIED VIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every rule in this topic is a theorem proved from the limit definition. The
proofs are worth knowing because they show why the rules have the form they do.

  LINEARITY RULES (Constant, Constant Multiple, Sum, Difference):

    All proved directly from the limit definition, using the limit laws.
    The structure is always:

      [combination of f(x+h) and g(x+h) − combination of f(x) and g(x)] / h
        = combination of the difference quotients of f and g
        → combination of the derivatives.

    These proofs are short and direct.

  POWER RULE (for positive integers):

    Proved by the binomial theorem. The proof exploits the fact that
    (x + h)ⁿ = xⁿ + n xⁿ⁻¹ h + (higher-order terms in h). The higher-order
    terms vanish in the limit, leaving n xⁿ⁻¹.

    The proof extends to arbitrary real n via the exponential-logarithm
    representation xⁿ = e^(n ln x) and the Chain Rule.

  PRODUCT RULE:

    Proved by the "add zero" trick: adding and subtracting f(x+h)g(x) in the
    numerator. The two resulting difference quotients each approach a
    derivative, and the continuity of f allows the transition from
    f(x+h) → f(x).

  QUOTIENT RULE:

    Proved by applying the Product Rule to f · g⁻¹ and computing (g⁻¹)' via
    the General Power Rule. Alternatively, proved directly from the limit
    definition with more algebra.

  GENERAL POWER RULE:

    Proved by the Chain Rule applied to f(u) = uⁿ and u = g(x). This rule is
    the combination of the Power Rule (for the outer function) with the Chain
    Rule (for the composite structure).

  The proofs are the reason the rules are trusted. Once the rules are proven,
  they are applied mechanically. But the proofs are also useful pedagogically:
  they reveal the structure of the derivative linear in sums and scalar
  multiples, non-linear in products, quotients, and compositions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE TYPICAL DIFFERENTIATION WORKFLOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When presented with an algebraic function to differentiate, follow this
systematic workflow:

  Step 1 Simplify, if possible.
    Combine like terms. Reduce fractions. Factor where useful. Rewrite
    radicals as fractional powers. Rewrite reciprocals as negative powers.
    Examples:
      x³/x = x² (for x ≠ 0).
      (x² − 1)/(x − 1) = x + 1 (for x ≠ 1).
      √(x⁵) = x^(5/2).
      1/x² = x⁻².

  Step 2 Identify the outermost operation.
    What is the last operation applied to produce the expression? This
    determines the primary rule.
      • A sum → Sum Rule; differentiate each term.
      • A difference → Difference Rule.
      • A product → Product Rule; factor and apply.
      • A quotient → Quotient Rule (or simplify).
      • A power of a function → General Power Rule.
      • A single monomial → Power Rule.
      • A constant → Constant Rule.

  Step 3 Apply the appropriate rule(s), decomposing as needed.
    • For Sum: differentiate each term separately.
    • For Product: apply Product Rule with u and v.
    • For Quotient: apply Quotient Rule with u (numerator) and v (denominator).
    • For General Power: identify inner and outer, apply General Power.
    • For nested compositions: recurse General Power for each layer.

  Step 4 Simplify the result.
    Factor common terms. Cancel where possible. Rewrite fractional or
    negative powers as radicals or reciprocals if the problem asks.

  Step 5 Check structurally.
    • For polynomials: degree should be one less than the original.
    • Constant terms should vanish.
    • Units (if applicable) should match (units of f) / (units of x).
    • Signs should match the analysis (increasing → positive derivative, etc.).

  Worked example applying the workflow: f(x) = (x² + 1)² / (x − 1).

    Step 1 No obvious simplification. Numerator is a squared polynomial.

    Step 2 Outermost operation: division. Quotient Rule with:
      u = (x² + 1)², v = x − 1.

    Step 3 u' by General Power Rule: u' = 2(x² + 1) · 2x = 4x(x² + 1).
    v' = 1.

    f'(x) = [u' v − u v'] / v²
          = [4x(x² + 1)(x − 1) − (x² + 1)² · 1] / (x − 1)².

    Step 4 Factor (x² + 1) from the numerator:
      Numerator = (x² + 1) [4x(x − 1) − (x² + 1)]
                = (x² + 1) [4x² − 4x − x² − 1]
                = (x² + 1) (3x² − 4x − 1).

    So:
      f'(x) = (x² + 1)(3x² − 4x − 1) / (x − 1)².

    Step 5 Check: numerator and denominator are both polynomials; the sign
    pattern is not obvious but plausible. The factored form reveals the
    structure (zeros of f' are at x where 3x² − 4x − 1 = 0, i.e.
    x = (4 ± √28)/6 ≈ 1.55 or −0.215; and f' is undefined at x = 1).

  This workflow simplify, identify, apply, simplify, check is universal for
  algebraic functions. It generalises to transcendental functions by adding the
  standard derivative rules for those families (sin, cos, exp, ln, etc.).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Applying the Power Rule when the base is not x.
    d/dx (x⁵) = 5x⁴, but d/dx [(3x + 1)⁵] ≠ 5(3x + 1)⁴. The General Power Rule
    is required: d/dx [(3x + 1)⁵] = 5(3x + 1)⁴ · 3 = 15(3x + 1)⁴.

  Mistake 2: Differentiating a product by multiplying derivatives.
    d/dx [f g] ≠ f' g'. Use the Product Rule: d/dx [f g] = f' g + f g'.
    Example: d/dx [x · x] = 1 · x + x · 1 = 2x (correct), not 1 · 1 = 1.

  Mistake 3: Getting the order wrong in the Quotient Rule.
    d/dx [f/g] = (f' g − f g')/g². The numerator derivative comes first.
    Getting the order wrong gives (f g' − f' g)/g², which is the negative of
    the correct answer.

  Mistake 4: Forgetting the minus sign in the Quotient Rule.
    The Quotient Rule has a minus sign between the two terms in the numerator.
    Dropping it produces the wrong answer. If you consistently get the wrong
    sign, check this first.

  Mistake 5: Forgetting the inner derivative in the General Power Rule.
    d/dx [(2x + 3)⁵] = 5(2x + 3)⁴ · 2 = 10(2x + 3)⁴ not 5(2x + 3)⁴. The
    factor of 2 (the inner derivative) is essential.

  Mistake 6: Differentiating a constant incorrectly.
    d/dx (c) = 0, not c. A constant function's derivative is zero, regardless
    of what the constant is. Also, d/dx (cf(x)) is not zero it is cf'(x).

  Mistake 7: Forgetting to apply Constant Multiple when the coefficient is part
    of a composite function.
    d/dx [5(x² + 1)³] = 5 · 3(x² + 1)² · 2x = 30x(x² + 1)². The constant
    multiplies the whole derivative, not just part of it.

  Mistake 8: Differentiating a sum term-by-term but forgetting to combine
    correctly when signs are involved.
    d/dx (x³ − x²) = 3x² − 2x. The minus sign goes with the second term.
    Sign errors in polynomials are common check each term.

  Mistake 9: Applying the Quotient Rule when the numerator is 1 and the
    denominator is a power.
    d/dx [1/(x² + 1)²] = d/dx [(x² + 1)⁻²] = −2(x² + 1)⁻³ · 2x =
    −4x/(x² + 1)³. The negative-power approach is faster than the Quotient
    Rule for this case.

  Mistake 10: Forgetting to simplify before differentiating.
    d/dx [(x² − 4)/(x − 2)] can be done by the Quotient Rule, but it is much
    faster to simplify first: (x² − 4)/(x − 2) = x + 2 (for x ≠ 2), so the
    derivative is 1. Always check for simplifications.

  Mistake 11: Mixing up the Power Rule with the exponential rule.
    d/dx (xⁿ) = n xⁿ⁻¹ (n is a constant exponent).
    d/dx (aˣ) = aˣ ln a (a is a constant base, x is the exponent).
    These are different functions and different rules. Do not confuse
    xⁿ (variable base, constant exponent) with aˣ (constant base, variable
    exponent).

  Mistake 12: Forgetting domain restrictions on fractional powers.
    d/dx (√x) = 1/(2√x), defined for x > 0. The derivative does not exist at
    x = 0 (vertical tangent). Similarly, d/dx (x^(2/3)) = (2/3)x^(−1/3),
    undefined at x = 0. The formula is correct on the differentiable domain;
    it does not extend to the boundary points.

  Mistake 13: Expanding unnecessarily.
    For f(x) = (x + 1)⁵, expanding to x⁵ + 5x⁴ + 10x³ + 10x² + 5x + 1 and
    differentiating gives the same answer as the General Power Rule, but at
    much more work. If the composite structure is evident, use the General
    Power Rule expand only if the problem explicitly requires the expanded
    form.

  Mistake 14: Forgetting that the derivative of a product of three functions
              needs the rule applied twice.
    d/dx [fgh] = f'gh + fg'h + fgh'. Each factor differentiated in turn,
    summed. Forgetting one factor gives an incomplete result.

  Mistake 15: Treating the Quotient Rule as "derivative of top minus derivative
              of bottom, over bottom squared."
    The correct form is (f'g − fg')/g². The derivative of the top is
    *multiplied by* the bottom, not subtracted from the bottom; and the top
    is *multiplied by* the derivative of the bottom. The structure is:

      [f' · g − f · g'] / g².

    Not [f' − g'] / g², and not [f' − f] / g².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE RULES
    Constant:          d/dx (c)              = 0
    Power:             d/dx (xⁿ)             = n xⁿ⁻¹
    Constant Multiple: d/dx (c f(x))         = c f'(x)
    Sum:               d/dx (f + g)          = f' + g'
    Difference:        d/dx (f − g)          = f' − g'
    Product:           d/dx (f g)            = f'g + f g'
    Quotient:          d/dx (f/g)            = (f'g − fg')/g²,  g ≠ 0
    General Power:     d/dx [g(x)ⁿ]          = n g(x)ⁿ⁻¹ · g'(x)

  EXTENSIONS
    Negative exponents: d/dx (x^(−n))        = −n x^(−n−1)
    Fractional exponents: d/dx (x^(p/q))     = (p/q) x^(p/q − 1)
    Radicals:           d/dx (√x)            = 1/(2√x)
                        d/dx (∛x)            = 1/(3 x^(2/3))
                        d/dx (ⁿ√x)           = 1/(n x^((n−1)/n))
    Reciprocal:         d/dx (1/x)           = −1/x²
                        d/dx (1/x²)          = −2/x³
    General reciprocal: d/dx (1/g)           = −g'/g²

  POLYNOMIALS
    d/dx [aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀]
      = n aₙ xⁿ⁻¹ + (n−1) aₙ₋₁ xⁿ⁻² + ... + a₁

  RATIONAL FUNCTIONS
    Simplest path: simplify the quotient first.
    If irreducible and numerator is constant: rewrite as negative power + General Power.
    Otherwise: use Quotient Rule.

  RADICALS
    Rewrite as fractional powers before differentiating.
    √(x⁵) = x^(5/2) → derivative (5/2)x^(3/2).
    ∛(x²) = x^(2/3) → derivative (2/3)x^(−1/3).
    √x / x² = x^(−3/2) → derivative (−3/2)x^(−5/2).

  PROCEDURE
    1. Simplify.
    2. Identify structure (sum, product, quotient, power, composition).
    3. Apply the appropriate rule(s).
    4. Simplify the result.
    5. Check structurally (degree, signs, units).

  PROOFS
    Constant, Sum, Difference, Constant Multiple: direct from limit laws.
    Power (positive integers): binomial theorem in the difference quotient.
    Power (all real): exponential-logarithm representation + Chain Rule.
    Product: "add zero" trick in the difference quotient.
    Quotient: Product Rule applied to f · g⁻¹.
    General Power: Chain Rule applied to uⁿ with u = g(x).

  KEY STRUCTURAL INSIGHT
    Differentiation is linear for sums and scalar multiples.
    It is NOT linear for products, quotients, or compositions.
    The Product, Quotient, and General Power Rules correct for this non-linearity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The theorems on differentiation of algebraic functions are the rules that
  turn the derivative from a limit computation into an algebraic operation.
  They take a function expressed as a combination of constants, powers, sums,
  products, and quotients, and produce its derivative in finitely many steps
  no limit required.

The five operational truths:

  1. Differentiation is linear in the simple cases.
       The Constant, Constant Multiple, Sum, and Difference Rules all say:
       d/dx is linear over addition and scalar multiplication. If f and g are
       differentiable, so is any linear combination αf + βg, and its derivative
       is αf' + βg'. This is the structural reason these four rules are the
       easiest.

  2. Differentiation is not linear in the compound cases.
       The Product, Quotient, and General Power Rules correct for the
       non-linearity of products, quotients, and compositions. The Product
       Rule is NOT f'g'; the Quotient Rule is NOT f'/g'; the General Power Rule
       is NOT n[g]ⁿ⁻¹ (it also needs g'). These rules exist precisely because
       the naive guesses fail.

  3. The Power Rule is universal on the domain of the power.
       d/dx(xⁿ) = n xⁿ⁻¹ holds for every real n integers, fractions,
       irrationals, positive and negative. It covers monomials, radicals
       (as fractional powers), and reciprocals (as negative powers). The one
       caveat is domain: the derivative exists only where the power function
       is differentiable.

  4. Composite powers require the Chain Rule factor.
       The General Power Rule d/dx[g(x)ⁿ] = n[g(x)]ⁿ⁻¹ · g'(x) is the most
       frequently used rule in algebraic differentiation, because most
       interesting algebraic functions involve powers of non-trivial expressions.
       The g'(x) factor is essential forgetting it is the single most common
       differentiation error.

  5. Simplify first, then differentiate.
       Many algebraic functions can be simplified before differentiation
       (combine like terms, reduce fractions, rewrite radicals as powers,
       divide term by term). Simplifying first often makes the differentiation
       shorter and less error-prone. Use the rules on the simplest form of the
       function you can find.

The connection to the rest of calculus:

  These eight rules are the foundation on which every subsequent calculus
  topic rests:

    • Tangent lines: the slope is computed by these rules.
    • Velocity and acceleration: derived by these rules from position.
    • Optimisation: critical points are found by setting derivatives (computed
      by these rules) to zero.
    • Curve sketching: signs of the derivative and second derivative (both
      computed by these rules) determine the shape.
    • Related rates: differentiating the relation requires these rules
      combined with the Chain Rule.
    • Implicit differentiation: differentiating an implicit equation requires
      these rules on every term.
    • Higher-order derivatives: repeated application of these rules.
    • Taylor series: the coefficients are computed by repeated application of
      these rules.
    • Integration: many integration techniques are the inverse of these rules
      (the Power Rule for integration, integration by parts as the inverse
      Product Rule, etc.).

  The single most important formula:
    d/dx [xⁿ] = n xⁿ⁻¹.
  Every other rule in this topic is either a structural elaboration (Product,
  Quotient) or an application of this rule in combination with the Chain Rule
  (General Power). The Power Rule is the engine; the others are the transmission.

  The single most important skill:
    Recognise the structure. Is the expression a power, a sum, a product,
    a quotient, or a composition? Each has its rule. Once the structure is
    identified, the differentiation is mechanical. The whole of introductory
    differentiation is learning to recognise structures and apply the matching
    rules fluently, accurately, and without hesitation.
  `,
  examples: [
    "Constant: d/dx (8) = 0, d/dx (−15) = 0, d/dx (π) = 0",
    "Power: d/dx (x⁵) = 5x⁴, d/dx (x⁷) = 7x⁶, d/dx (x) = 1",
    "Power (fractional): d/dx (x^(1/2)) = 1/(2√x), d/dx (x^(3/2)) = (3/2)√x",
    "Power (negative): d/dx (x⁻¹) = −1/x², d/dx (x⁻³) = −3/x⁴",
    "Constant Multiple: d/dx (6x⁴) = 24x³, d/dx (−3x⁵) = −15x⁴, d/dx (πx³) = 3πx²",
    "Sum: d/dx (x³ + x²) = 3x² + 2x, d/dx (3x² + 5x) = 6x + 5",
    "Difference: d/dx (x⁵ − 3x²) = 5x⁴ − 6x, d/dx (x³ − x) = 3x² − 1",
    "Product: d/dx [x²(x + 3)] = 3x² + 6x (apply Product Rule, then simplify)",
    "Quotient: d/dx [x²/(x + 1)] = (x² + 2x)/(x + 1)²",
    "Quotient with cancellation: d/dx [(x² + 1)/(x² − 1)] = −4x/(x² − 1)²",
    "General Power: d/dx [(2x + 3)⁵] = 10(2x + 3)⁴",
    "General Power: d/dx [(x² + 1)³] = 6x(x² + 1)²",
    "General Power: d/dx [(3x − 1)⁴] = 12(3x − 1)³",
    "General Power: d/dx [(x³ + 1)^(1/2)] = 3x²/(2√(x³ + 1))",
    "General Power: d/dx [(x² + 1)^(−2)] = −4x/(x² + 1)³",
    "Polynomial: d/dx (4x⁵ − 7x³ + 2x² − 8x + 10) = 20x⁴ − 21x² + 4x − 8",
    "Polynomial: d/dx (3x⁵ − 4x³ + 7x² − 6x + 10) = 15x⁴ − 12x² + 14x − 6",
    "Polynomial: d/dx (3x⁴ − 5x³ + 7x² − 2x + 9) = 12x³ − 15x² + 14x − 2",
    "Rational (Quotient Rule): d/dx [(x² + 1)/(x − 3)] = (x² − 6x − 1)/(x − 3)²",
    "Rational (simplify first): d/dx [(x² − 4)/(x − 2)] = d/dx [x + 2] = 1 (for x ≠ 2)",
    "Rational (negative power): d/dx [1/(x² + 1)²] = −4x/(x² + 1)³",
    "Rational (divide term-by-term): d/dx [(x³ + 2x)/x²] = d/dx [x + 2x⁻¹] = 1 − 2/x²",
    "Radicals: d/dx [√(x⁵)] = d/dx [x^(5/2)] = (5/2)x^(3/2)",
    "Radicals: d/dx [∛(x²)] = d/dx [x^(2/3)] = (2/3)x^(−1/3)",
    "Radicals: d/dx [x√x] = d/dx [x^(3/2)] = (3/2)√x",
    "Combined: d/dx [(3x² + 1)⁴ · (x − 1)²] = 2(x − 1)(3x² + 1)³(15x² − 12x + 1) (Product + General Power)",
    "Combined: d/dx [(x² + 1)²/(x − 1)] = (x² + 1)(3x² − 4x − 1)/(x − 1)² (Quotient + General Power)",
    "Proof of Power Rule: binomial theorem on (x + h)ⁿ; only the h·xⁿ⁻¹ term survives in the limit",
    "Proof of Product Rule: add and subtract f(x+h)g(x) in the numerator of the difference quotient",
    "Proof of Quotient Rule: apply Product Rule to f · g⁻¹ and compute (g⁻¹)' = −g'/g²",
    "Structural insight: differentiation is linear over sums/scalar multiples but not over products/quotients/compositions",
    "Common error: d/dx [(3x + 1)⁵] = 5(3x + 1)⁴ is WRONG needs the inner derivative 3, giving 15(3x + 1)⁴",
    "Common error: d/dx [x · x] ≠ 1 · 1; use Product Rule: 1 · x + x · 1 = 2x",
    "Common error: Quotient Rule order (f'g − fg')/g², not (fg' − f'g)/g²",
    "Common error: Quotient Rule needs the minus sign dropping it gives the wrong answer",
    "Common error: confuse xⁿ (Power Rule) with aˣ (exponential rule) different functions",
    "Common error: forget domain on fractional powers √x is differentiable only for x > 0",
    "Common error: d/dx [1/(x² + 1)²] via Quotient Rule is longer than via negative power + Chain Rule",
    "Common error: the derivative of a three-factor product is f'gh + fg'h + fgh', not just f'gh",
  ],
};

export default topic;