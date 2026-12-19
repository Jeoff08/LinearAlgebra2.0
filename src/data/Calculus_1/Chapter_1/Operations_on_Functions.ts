// filename: operations-on-functions-calculus.ts

const topic = {
  id: "operations-on-functions-calculus",
  title: "Operations on Functions A Calculus Perspective",
  summary:
    "Combining functions by addition, subtraction, multiplication, division, and composition. In calculus these operations become the Sum, Difference, Product, Quotient, and Chain Rules; their domains determine where derivatives exist; composition is the structure behind the chain rule and inverse functions; and linearity of the integral mirrors linearity of the derivative.",
  details: `
Operations on functions combine two or more functions into a new one. In Algebra, this means adding, subtracting, multiplying, dividing, and composing expressions. In Calculus, each operation becomes a differentiation (and integration) rule, and the domain of the combined function determines where those rules can be applied. This expanded treatment traces each operation from its algebraic definition into the calculus rule it generates.

  • Basic operations are pointwise: (f ± g)(x) = f(x) ± g(x), (fg)(x) = f(x)·g(x), (f/g)(x) = f(x)/g(x).
  • Composition is sequential: (f ∘ g)(x) = f(g(x)).
  • In calculus:  Sum Rule, Product Rule, Quotient Rule, Chain Rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. POINTWISE OPERATIONS AND WHY CALCULUS CARES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The arithmetic operations on functions are defined pointwise: for each x, combine the outputs.

  (f + g)(x) = f(x) + g(x)
  (f - g)(x) = f(x) - g(x)
  (fg)(x)   = f(x) · g(x)
  (f/g)(x)  = f(x) / g(x),   provided g(x) ≠ 0

Calculus relevance:
  • Because the operations are pointwise, the derivative of the combination depends
    only on the values and derivatives of f and g at the same x.
  • The domain of the combination is the intersection of the domains (with the
    extra restriction g(x) ≠ 0 for division). The derivative can exist only where
    the combined function is defined AND both f and g are differentiable.
  • Each operation generates a distinct differentiation rule the Sum, Difference,
    Product, and Quotient Rules which is why mastering the algebra of operations
    is a prerequisite for differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. ADDITION AND SUBTRACTION THE SUM AND DIFFERENCE RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Algebra:
  (f + g)(x) = f(x) + g(x)
  (f - g)(x) = f(x) - g(x)

  Example:  f(x) = 2x + 3,  g(x) = x² - 1
    (f + g)(x) = (2x + 3) + (x² - 1) = x² + 2x + 2
    (f - g)(x) = (2x + 3) - (x² - 1) = -x² + 2x + 4

Calculus Sum Rule and Difference Rule:
  If h(x) = f(x) + g(x),  then  h'(x) = f'(x) + g'(x)
  If h(x) = f(x) - g(x),  then  h'(x) = f'(x) - g'(x)

  Example:  f(x) = 2x + 3, g(x) = x² - 1
    h(x) = f(x) + g(x) = x² + 2x + 2
    h'(x) = 2x + 2
  Check by differentiating each piece: f'(x) = 2, g'(x) = 2x, so f' + g' = 2x + 2. ✓

The Sum Rule is the statement that differentiation is *linear*: D(f + g) = Df + Dg and D(cf) = c·Df. This linearity is inherited from the pointwise nature of addition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. MULTIPLICATION THE PRODUCT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Algebra:
  (fg)(x) = f(x) · g(x)

  Example:  f(x) = 2x + 3,  g(x) = x² - 1
    (fg)(x) = (2x + 3)(x² - 1) = 2x³ + 3x² - 2x - 3

Calculus Product Rule:
  If h(x) = f(x) · g(x),  then  h'(x) = f'(x)·g(x) + f(x)·g'(x)

  "The derivative of the first times the second, plus the first times the derivative of the second."

  Example:  f(x) = 2x + 3, g(x) = x² - 1
    f'(x) = 2,  g'(x) = 2x
    h'(x) = 2·(x² - 1) + (2x + 3)·2x
          = 2x² - 2 + 4x² + 6x
          = 6x² + 6x - 2
  Check by expanding first: h(x) = 2x³ + 3x² - 2x - 3, so h'(x) = 6x² + 6x - 2. ✓

The Product Rule is not simply "f'·g'". That would give (2)(2x) = 4x, which is wrong. The product of two changing quantities changes for *two* reasons the first changes, and the second changes and the rule adds both contributions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DIVISION THE QUOTIENT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Algebra:
  (f/g)(x) = f(x) / g(x),   provided g(x) ≠ 0

  Example:  f(x) = 2x + 3,  g(x) = x² - 1
    (f/g)(x) = (2x + 3)/(x² - 1),   x ≠ ±1

Calculus Quotient Rule:
  If h(x) = f(x)/g(x),  with g(x) ≠ 0,  then

    h'(x) = [ f'(x)·g(x) - f(x)·g'(x) ] / [g(x)]²

  "Low d-high minus high d-low, over low squared."

  Example:  f(x) = 2x + 3, g(x) = x² - 1
    f'(x) = 2,  g'(x) = 2x
    h'(x) = [2(x² - 1) - (2x + 3)(2x)] / (x² - 1)²
          = [2x² - 2 - 4x² - 6x] / (x² - 1)²
          = [-2x² - 6x - 2] / (x² - 1)²

The domain restriction g(x) ≠ 0 is now doubly important: those are the points where h is undefined, so the derivative cannot exist there. The Quotient Rule's denominator (g(x))² confirms that the derivative blows up at those excluded points vertical asymptotes typically have no finite derivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. DOMAINS AND DIFFERENTIABILITY OF COMBINATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The domain rules from algebra govern where calculus can be done:

  Operation       Domain                            Differentiable where
  ─────────────   ───────────────────────────────   ────────────────────────────────────
  f + g           dom(f) ∩ dom(g)                   both f and g are differentiable
  f - g           dom(f) ∩ dom(g)                   both f and g are differentiable
  f · g           dom(f) ∩ dom(g)                   both f and g are differentiable
  f / g           dom(f) ∩ dom(g), g(x) ≠ 0         both differentiable AND g(x) ≠ 0

Example:  f(x) = √x, g(x) = 1/x
  dom(f) = [0, ∞)     dom(g) = (-∞, 0) ∪ (0, ∞)
  dom(f + g) = (0, ∞)              (intersection, excluding 0)
  dom(f/g)   = (0, ∞)              (also need g(x) ≠ 0 already excluded)
  f is differentiable on (0, ∞); g is differentiable on (-∞, 0) ∪ (0, ∞).
  So (f + g) is differentiable on (0, ∞).

You cannot differentiate at a point where the combined function is undefined. The algebra of domains is the first gate; the differentiability of each piece is the second gate. Both must be passed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. EVALUATING COMBINED FUNCTIONS TWO METHODS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When evaluating a combined function at a point, you may either combine first and substitute, or substitute first and combine. Both are valid because the operations are pointwise.

  f(x) = x + 2,  g(x) = 3x,  find (f + g)(2).

  Method 1 Combine first:
    (f + g)(x) = (x + 2) + 3x = 4x + 2
    (f + g)(2) = 4(2) + 2 = 10

  Method 2 Substitute first:
    f(2) = 4,  g(2) = 6
    (f + g)(2) = 4 + 6 = 10

Both give 10. The same flexibility applies to derivatives: you can differentiate the combined expression directly, or apply the appropriate rule using f' and g'.

  Example derivative of h(x) = f(x)·g(x) at x = 2, where f(x) = x + 2, g(x) = 3x:
    Method 1: h(x) = 3x² + 6x  ⇒  h'(x) = 6x + 6  ⇒  h'(2) = 18
    Method 2: h'(x) = f'g + fg' = (1)(3x) + (x + 2)(3) = 3x + 3x + 6 = 6x + 6  ⇒  h'(2) = 18

The Product Rule exists precisely so that you can differentiate without first expanding the product essential when the factors are complicated.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. COMPOSITION THE CHAIN RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Algebra:
  (f ∘ g)(x) = f(g(x))   g is applied first, then f.

  Example:  f(x) = 2x + 1,  g(x) = x²
    (f ∘ g)(x) = f(x²) = 2x² + 1

Calculus Chain Rule:
  If h(x) = f(g(x)),  then  h'(x) = f'(g(x)) · g'(x)

  "Differentiate the outer function (keeping the inner unchanged), then multiply by the derivative of the inner function."

  Example:  f(x) = 2x + 1,  g(x) = x²
    h(x) = f(g(x)) = 2x² + 1
    h'(x) = f'(g(x)) · g'(x) = 2 · 2x = 4x
  Check directly: h(x) = 2x² + 1 ⇒ h'(x) = 4x. ✓

The chain rule is the *only* differentiation rule that arises from composition, and it is the most important. Every function built by nesting (x² + 1)³, √(3x − 1), sin(x²), e^(2x) requires it.

Worked example with nesting:  h(x) = (x² + 1)³
  Outer f(u) = u³, inner g(x) = x² + 1
  f'(u) = 3u², g'(x) = 2x
  h'(x) = f'(g(x))·g'(x) = 3(x² + 1)²·2x = 6x(x² + 1)²

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. COMPOSITION IS NOT COMMUTATIVE AND WHY THAT MATTERS IN CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Composition is not commutative: in general, f(g(x)) ≠ g(f(x)).

  f(x) = 2x + 1,  g(x) = x²
    (f ∘ g)(x) = 2x² + 1
    (g ∘ f)(x) = (2x + 1)² = 4x² + 4x + 1     ← different function

In calculus, this non-commutativity shows up directly in the chain rule:

  h(x) = f(g(x))  ⇒  h'(x) = f'(g(x))·g'(x)
  k(x) = g(f(x))  ⇒  k'(x) = g'(f(x))·f'(x)

These are generally different expressions. For the example above:
  h'(x) = 2·2x = 4x
  k'(x) = 2(2x + 1)·2 = 8x + 4

Same functions, same inputs different derivatives, because the order of application is different. Always identify which function is *inner* and which is *outer* before differentiating.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. COMPOSITION AS A CHAIN OF MACHINES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The machine analogy makes composition concrete:

  (f ∘ g)(x):   x → [g] → g(x) → [f] → f(g(x))

  Example:  g(x) = x + 3,  f(x) = 2x
    x → x + 3 → 2(x + 3) = 2x + 6

In calculus, the chain rule is the statement that rates multiply along the chain:

  If y depends on u, and u depends on x, then
    dy/dx = (dy/du) · (du/dx)

  In the example:  u = x + 3, y = 2u
    dy/du = 2,  du/dx = 1  ⇒  dy/dx = 2 · 1 = 2

This Leibniz form is the most intuitive statement of the chain rule: the rate of the whole chain is the product of the rates of each link. It generalises to chains of any length:

  y = f(g(h(x)))  ⇒  dy/dx = f'(g(h(x))) · g'(h(x)) · h'(x)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. BASIC OPERATIONS VS. COMPOSITION DISTINCT CALCULUS RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The arithmetic operations combine *outputs at the same input*; composition chains *output to input*. These are fundamentally different constructions, and each has its own differentiation rule.

  f(x) = x + 2,  g(x) = 3x

  Operation            Algebraic form        Derivative
  ──────────────────   ───────────────────   ──────────────────────────────────────
  (f + g)(x)           4x + 2                4        (Sum Rule)
  (f - g)(x)           -2x + 2               -2       (Difference Rule)
  (fg)(x)              3x² + 6x              6x + 6   (Product Rule)
  (f/g)(x)             (x + 2)/(3x)          Quotient Rule (x ≠ 0)
  (f ∘ g)(x)           f(3x) = 3x + 2        3        (Chain Rule)
  (g ∘ f)(x)           g(x + 2) = 3x + 6     3        (Chain Rule)

Mixing these up is a common calculus error. For instance, the derivative of f(x)·g(x) is NOT f'(x)·g'(x); the derivative of f(g(x)) is NOT f'(g(x)) alone (you must multiply by g'(x)). Each operation has its own rule, and the rules are not interchangeable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. OPERATIONS AND THE LINEARITY OF INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Just as the Sum Rule mirrors the pointwise definition of addition, the integral inherits linearity from the same pointwise structure:

  ∫ [f(x) + g(x)] dx = ∫ f(x) dx + ∫ g(x) dx
  ∫ [f(x) - g(x)] dx = ∫ f(x) dx - ∫ g(x) dx
  ∫ c·f(x) dx = c ∫ f(x) dx

There is, however, no simple "product rule" or "quotient rule" for integrals. Products and quotients require techniques integration by parts, partial fractions, trigonometric substitution that go beyond pointwise combination. Composition in integration gives the substitution method:

  ∫ f(g(x))·g'(x) dx = ∫ f(u) du,   with u = g(x), du = g'(x) dx

This is the chain rule run backwards. Recognising a composite integrand f(g(x))·g'(x) is the key skill for u-substitution, and it depends entirely on fluency with composition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMPOSITION AND INVERSE FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Composition is how inverse functions are defined:

  f(f⁻¹(x)) = x   and   f⁻¹(f(x)) = x

The inverse f⁻¹ "undoes" f it is the composition that returns the input. In calculus, the derivative of an inverse is expressed through composition:

  (f⁻¹)'(x) = 1 / f'( f⁻¹(x) )

This is a chain-rule consequence: differentiating f(f⁻¹(x)) = x gives
  f'(f⁻¹(x)) · (f⁻¹)'(x) = 1.

Worked example:  f(x) = x³,  f⁻¹(x) = ∛x
  f'(x) = 3x²
  (f⁻¹)'(x) = 1 / [3(∛x)²] = 1/(3x^(2/3))

Composition and inversion are two sides of the same coin: inverses are defined by composition, and their derivatives are computed by the chain rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. FULL WORKED EXAMPLE ALL FIVE OPERATIONS WITH DERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let f(x) = 2x + 3 and g(x) = x² - 1. Compute each combination and its derivative.

  1. Sum:  h(x) = f(x) + g(x) = x² + 2x + 2
     h'(x) = f'(x) + g'(x) = 2 + 2x = 2x + 2

  2. Difference:  h(x) = f(x) - g(x) = -x² + 2x + 4
     h'(x) = f'(x) - g'(x) = 2 - 2x = -2x + 2

  3. Product:  h(x) = f(x)·g(x) = 2x³ + 3x² - 2x - 3
     h'(x) = f'(x)g(x) + f(x)g'(x) = 2(x² - 1) + (2x + 3)(2x) = 6x² + 6x - 2

  4. Quotient:  h(x) = f(x)/g(x) = (2x + 3)/(x² - 1),   x ≠ ±1
     h'(x) = [2(x² - 1) - (2x + 3)(2x)] / (x² - 1)² = (-2x² - 6x - 2)/(x² - 1)²

  5. Composition:  h(x) = f(g(x)) = f(x² - 1) = 2(x² - 1) + 3 = 2x² + 1
     h'(x) = f'(g(x))·g'(x) = 2 · 2x = 4x

  And the reverse composition:  k(x) = g(f(x)) = (2x + 3)² - 1 = 4x² + 12x + 8
     k'(x) = g'(f(x))·f'(x) = 2(2x + 3)·2 = 8x + 12

Every step uses a different differentiation rule. Notice that the derivative computations are simpler when the rule is applied directly to the factors rather than after expansion this is exactly why the Product, Quotient, and Chain Rules exist.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ALGEBRA OPERATIONS
  (f + g)(x) = f(x) + g(x)         domain: dom(f) ∩ dom(g)
  (f - g)(x) = f(x) - g(x)         domain: dom(f) ∩ dom(g)
  (fg)(x)   = f(x)·g(x)            domain: dom(f) ∩ dom(g)
  (f/g)(x)  = f(x)/g(x)            domain: dom(f) ∩ dom(g), g(x) ≠ 0
  (f ∘ g)(x) = f(g(x))             domain: x ∈ dom(g) and g(x) ∈ dom(f)

  CALCULUS DIFFERENTIATION RULES
  Sum Rule:        (f + g)'(x) = f'(x) + g'(x)
  Difference Rule: (f - g)'(x) = f'(x) - g'(x)
  Constant Multiple: (c·f)'(x) = c·f'(x)
  Product Rule:    (fg)'(x) = f'(x)g(x) + f(x)g'(x)
  Quotient Rule:   (f/g)'(x) = [f'(x)g(x) - f(x)g'(x)] / [g(x)]²,  g(x) ≠ 0
  Chain Rule:      (f ∘ g)'(x) = f'(g(x)) · g'(x)

  LEIBNIZ FORM
  Product:     d(uv)/dx = (du/dx)v + u(dv/dx)
  Quotient:    d(u/v)/dx = [v(du/dx) - u(dv/dx)] / v²
  Chain:       dy/dx = (dy/du)·(du/dx),   with y = f(u), u = g(x)

  INTEGRATION LINEARITY
  ∫ [f(x) ± g(x)] dx = ∫ f(x) dx ± ∫ g(x) dx
  ∫ c·f(x) dx = c ∫ f(x) dx
  u-substitution:  ∫ f(g(x))·g'(x) dx = ∫ f(u) du,   u = g(x)

  COMPOSITION AND INVERSES
  (f ∘ g)(x) = f(g(x))              not commutative in general
  f(f⁻¹(x)) = x = f⁻¹(f(x))        inverse is defined by composition
  (f⁻¹)'(x) = 1 / f'( f⁻¹(x) )     chain rule consequence

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Basic operations combine outputs pointwise; composition chains output to input.
  Each operation generates its own differentiation rule.

The four operational truths:

  1. Pointwise operations ⇒ linearity of the derivative.
       Addition and subtraction give the Sum and Difference Rules:
       (f ± g)' = f' ± g'.
       Differentiation is linear because the operations are pointwise.

  2. Multiplication ⇒ Product Rule.
       (fg)' = f'g + fg'.
       A product changes for two reasons both factors change and the rule
       captures both contributions. It is not f'g'.

  3. Division ⇒ Quotient Rule.
       (f/g)' = (f'g − fg')/g².
       The domain restriction g(x) ≠ 0 is now both an algebraic and an analytic
       boundary: no finite derivative where the denominator vanishes.

  4. Composition ⇒ Chain Rule.
       (f ∘ g)' = f'(g(x))·g'(x).
       Rates multiply along the chain: dy/dx = (dy/du)(du/dx).
       Composition is not commutative, and neither is the chain rule when
       applied in different orders.

  In integration, linearity survives (∫(f ± g) = ∫f ± ∫g), while products and
  quotients require techniques beyond pointwise combination; composition, run
  backwards, becomes u-substitution.

Master the algebra of operations and their domains, and the differentiation rules
of calculus become natural consequences rather than formulas to memorise.
  `,
  examples: [
    "(f + g)(x) for f(x) = 2x + 3, g(x) = x² - 1: x² + 2x + 2; derivative 2x + 2 (Sum Rule)",
    "(f - g)(x) for the same: -x² + 2x + 4; derivative -2x + 2 (Difference Rule)",
    "(fg)(x) for the same: 2x³ + 3x² - 2x - 3; derivative 6x² + 6x - 2 (Product Rule: f'g + fg')",
    "(f/g)(x) for the same: (2x + 3)/(x² - 1), x ≠ ±1; derivative via Quotient Rule",
    "(f ∘ g)(x) for f(x) = 2x + 1, g(x) = x²: 2x² + 1; derivative 4x via Chain Rule f'(g(x))·g'(x) = 2·2x",
    "(g ∘ f)(x) for the same: 4x² + 4x + 1; derivative 8x + 4 different from (f ∘ g)', showing non-commutativity",
    "Product Rule is not f'g': for f = 2x+3, g = x²-1, f'g' = 4x, but (fg)' = 6x² + 6x - 2",
    "Chain Rule for h(x) = (x² + 1)³: outer u³, inner x² + 1 ⇒ h'(x) = 3(x² + 1)²·2x = 6x(x² + 1)²",
    "Chain rule Leibniz form: if y = 2u and u = x + 3, dy/dx = (dy/du)(du/dx) = 2·1 = 2",
    "Domain intersection: f(x) = √x (x ≥ 0), g(x) = 1/x (x ≠ 0) ⇒ (f + g) has domain x > 0",
    "Domain with division: (f/g)(x) requires g(x) ≠ 0 in addition to the intersection e.g., x ≠ ±1 for g(x) = x² - 1",
    "Differentiability requires domain membership AND differentiability of each piece: no derivative at g(x) = 0",
    "Evaluating both ways: (f + g)(2) for f = x+2, g = 3x combine first (4x+2 ⇒ 10) or substitute first (4+6=10)",
    "Derivative both ways: h = (x+2)(3x) expand to 3x²+6x ⇒ h' = 6x+6; or Product Rule f'g+fg' = 3x + 3(x+2) = 6x+6",
    "Inverse via composition: f(f⁻¹(x)) = x; for f(x) = x³, f⁻¹(x) = ∛x",
    "Inverse derivative: (f⁻¹)'(x) = 1 / f'(f⁻¹(x)); for f(x) = x³, (f⁻¹)'(x) = 1/(3x^(2/3))",
    "Integration linearity: ∫(f + g) dx = ∫f dx + ∫g dx; ∫c·f dx = c∫f dx",
    "u-substitution: ∫ f(g(x))·g'(x) dx = ∫ f(u) du with u = g(x) the chain rule run backwards",
    "All five operations with derivatives for f = 2x+3, g = x²-1 see §13 worked example",
    "Quotient Rule mnemonic: (low·d-high − high·d-low)/low² denominator (g(x))² confirms blow-up at excluded points",
  ],
};

export default topic;