// filename: the-derivative-of-a-composite-function.ts

const topic = {
  id: "the-derivative-of-a-composite-function",
  title: "The Derivative of a Composite Function A Calculus Perspective",
  summary:
    "The Chain Rule: d/dx [f(g(x))] = f'(g(x)) · g'(x), or in Leibniz form dy/dx = (dy/du)(du/dx). This treatment develops the composition of functions, the intuition behind the extra 'inner derivative' factor, the outside×inside method, the systematic five-step procedure, worked examples (polynomial inside power, radical, negative exponent, multiple layers), the composition of Chain Rule with Product and Quotient Rules, chain rule in implicit differentiation and related rates, the multivariable generalisation, the proof of the Chain Rule, and a taxonomy of composite-function types.",
  details: `
The derivative of a composite function is found using the Chain Rule, one of the most important rules in all of calculus. A composite function is one function nested inside another: f(x) = (3x + 2)⁵, f(x) = √(x² + 1), f(x) = sin(x²), f(x) = e^(3x). Differentiating these requires differentiating the outer function, keeping the inner unchanged, and multiplying by the derivative of the inner function.

The main formula:

  d/dx [f(g(x))] = f'(g(x)) · g'(x)

In Leibniz notation, with u = g(x):

  dy/dx = (dy/du) · (du/dx)

In words:

  Differentiate the outside, keep the inside, multiply by the derivative of the inside.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. COMPOSITE FUNCTIONS THE DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A composite function is formed by applying one function to the output of another. If f and g are functions, their composition is:

  (f ∘ g)(x) = f(g(x)).

The notation f ∘ g is read "f composed with g" or "f circle g." The action:

  • First apply g to x.       →  inner value u = g(x)
  • Then apply f to u.        →  outer value f(u) = f(g(x))

Example: f(x) = x², g(x) = x + 3.

  (f ∘ g)(x) = f(g(x)) = f(x + 3) = (x + 3)².

  This is different from (g ∘ f)(x) = g(f(x)) = g(x²) = x² + 3.

  Composition is not commutative: f ∘ g ≠ g ∘ f in general.

Decomposition is the reverse process. Given a composite function, identify the inner function u = g(x) and the outer function f(u). This decomposition is the entire setup for the Chain Rule.

  Examples of decomposition:

    h(x) = (3x + 2)⁵          →  u = 3x + 2,         f(u) = u⁵
    h(x) = √(x² + 1)           →  u = x² + 1,         f(u) = √u = u^(1/2)
    h(x) = sin(x²)             →  u = x²,             f(u) = sin u
    h(x) = e^(3x)              →  u = 3x,             f(u) = e^u
    h(x) = ln(x² + 1)          →  u = x² + 1,         f(u) = ln u
    h(x) = (x² + 1)³ + 4       →  u = x² + 1, but then there's a further outer
                                   structure (u³ then +4) a multi-layer case.

  Once the decomposition is clear, the derivative is:

    h'(x) = f'(u) · u'.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY THE CHAIN RULE IS NEEDED THE INTUITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider f(x) = (3x + 1)⁵. A naive application of the Power Rule gives:

  INCORRECT:  f'(x) = 5(3x + 1)⁴.

This is wrong because it ignores the fact that the inner expression 3x + 1 is itself changing with x. The Power Rule d/dx [x⁵] = 5x⁴ applies when the base is x the free variable. When the base is a function u(x), the derivative must account for how fast u itself is changing.

  CORRECT:   f'(x) = 5(3x + 1)⁴ · 3 = 15(3x + 1)⁴.

The factor of 3 is the derivative of the inner function.

The intuitive reasoning, by rate composition:

  • The outer function cubes (or takes the fifth power, etc.). Its rate of
    change with respect to u is 5u⁴ the change in output per unit change
    in u.

  • The inner function u = 3x + 1 changes at rate 3 with respect to x the
    change in u per unit change in x.

  • The overall rate of change of the composition is the product:
    5u⁴ (per unit u) × 3 (units u per unit x) = 15u⁴ (per unit x).

This is the essence of the Chain Rule: rates multiply.

  If y changes 5× as fast as u, and u changes 3× as fast as x, then y changes
  15× as fast as x. The "intermediate variable" u carries the rate.

Physically: suppose a car uses 2 gallons of fuel per mile (rate of fuel per
distance), and you drive 60 miles per hour (rate of distance per time). Then
you consume 2 × 60 = 120 gallons per hour (rate of fuel per time). The two
rates multiply. The Chain Rule is the same multiplication, applied to any
nested relationship.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE CHAIN RULE TWO FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Chain Rule has two standard forms, both saying the same thing.

  PRIME NOTATION (function form):

    d/dx [f(g(x))] = f'(g(x)) · g'(x).

  Read: the derivative of the composition is the derivative of the outer
  function *evaluated at the inner function*, times the derivative of the
  inner function.

  LEIBNIZ NOTATION (variable form):

    Let y = f(u) and u = g(x). Then y = f(g(x)) and:

      dy/dx = (dy/du) · (du/dx).

  Read: the derivative of y with respect to x is the derivative of y with
  respect to u, times the derivative of u with respect to x.

Both forms contain the same content: the derivative of a composition is the *product* of the derivative of the outer function and the derivative of the inner function. The Leibniz form makes the "intermediate variable" u explicit and is often more intuitive, since it visually shows the rates multiplying.

  When to use each form:

    • Prime notation is compact and is the standard in most textbooks.
      Use it when the functions are named.

    • Leibniz notation is explicit about the intermediate variable and is
      indispensable in related-rates, implicit differentiation, and
      multivariable settings. Use it when tracking a chain of dependencies.

  Substitution view: introduce u = g(x), compute dy/du and du/dx
  separately, then multiply. This is often the safest way to apply the
  rule, especially for beginners, because it forces explicit
  identification of the inner and outer functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE OUTSIDE × INSIDE METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Chain Rule has a memorable operational description:

  Derivative  =  (derivative of outside, evaluated at inside)  ×  (derivative of inside).

Worked example: y = (2x + 5)⁴.

  Outside function:   u⁴         Derivative: 4u³
  Inside function:    u = 2x + 5 Derivative: 2

  Multiply:

    y' = 4(2x + 5)³ · 2 = 8(2x + 5)³.

The steps:

  1. Identify the outside function (the "outermost" operation applied).
  2. Differentiate it, keeping the inside function unchanged.
  3. Multiply by the derivative of the inside function.

This is why the rule is often called "outside × inside." The result is a product, and the order does not matter for the final value but the standard writing lists the outer derivative first.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For any composite function, follow these steps:

  Step 1 Identify the inner function.
    Let u = g(x) be the expression being substituted into the outer function.
    For h(x) = (3x² + 1)⁵, the inner is u = 3x² + 1.

  Step 2 Identify the outer function.
    Express h(x) as f(u) with u as the input. For the same example,
    f(u) = u⁵.

  Step 3 Differentiate the outer function with respect to u.
    f'(u) = 5u⁴.

  Step 4 Differentiate the inner function with respect to x.
    u' = 6x.

  Step 5 Multiply, and substitute u back.
    h'(x) = f'(u) · u' = 5u⁴ · 6x = 30x(3x² + 1)⁴.

The whole process is:

  Identify inner  →  identify outer  →  differentiate outer (keeping inner)  →  differentiate inner  →  multiply.

For multiple layers, repeat the pattern: at each layer, differentiate the outer, keep the inner, and multiply by the derivative of the next layer in.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WORKED EXAMPLE POLYNOMIAL INSIDE A POWER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: differentiate f(x) = (x² + 4x + 1)³.

  Step 1: Inner = x² + 4x + 1.
  Step 2: Outer = u³.
  Step 3: Outer derivative = 3u² = 3(x² + 4x + 1)².
  Step 4: Inner derivative = 2x + 4.
  Step 5: Multiply:

    f'(x) = 3(x² + 4x + 1)² · (2x + 4).

The answer is complete and is conventionally left in factored form expanding it would produce a high-degree polynomial with no benefit. Leaving the derivative in factored form is standard practice because:

  • It reveals the structure of the derivative (zeros of f' are easy to see).
  • It is more compact.
  • It is often what subsequent analysis (optimisation, curve sketching) needs.

Structural points worth noting:

  • The outer derivative contributes the "3 · (...)²" part the "shape" of the
    derivative is determined by the outer function.

  • The inner derivative contributes the "(2x + 4)" factor the "rate multiplier"
    of the inner function.

  • Together they multiply, giving the derivative of the composition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE SQUARE ROOT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: differentiate f(x) = √(x² + 3).

  Step 1 Rewrite the radical as a fractional power:

    f(x) = (x² + 3)^(1/2).

  Step 2 Decompose:

    Inner: u = x² + 3.
    Outer: u^(1/2).

  Step 3 Differentiate the outer:

    d/du [u^(1/2)] = (1/2) u^(−1/2).

  Step 4 Differentiate the inner:

    u' = 2x.

  Step 5 Multiply:

    f'(x) = (1/2)(x² + 3)^(−1/2) · 2x
          = x (x² + 3)^(−1/2)
          = x / √(x² + 3).

The result is a clean rational expression. This is the general pattern for the derivative of a square root of a function:

  d/dx [√(g(x))] = g'(x) / (2√(g(x))).

So the derivative of the square root of a function is the derivative of the inside, divided by twice the square root of the inside. This pattern is worth memorising because radicals are common.

More generally, for any fractional power:

  d/dx [(g(x))^(p/q)] = (p/q) (g(x))^(p/q − 1) · g'(x).

The rule extends the Power Rule to any rational exponent by combining it with the Chain Rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE NEGATIVE EXPONENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: differentiate f(x) = (2x − 1)⁻³.

  Step 1 Decompose:

    Inner: u = 2x − 1.
    Outer: u⁻³.

  Step 2 Differentiate the outer:

    d/du [u⁻³] = −3 u⁻⁴.

  Step 3 Differentiate the inner:

    u' = 2.

  Step 4 Multiply:

    f'(x) = −3(2x − 1)⁻⁴ · 2 = −6(2x − 1)⁻⁴ = −6 / (2x − 1)⁴.

The result is a rational expression. Negative powers are common in rational functions, and the Chain Rule handles them without special treatment the Power Rule applies uniformly to any real exponent, and the Chain Rule supplies the inner derivative factor.

The same technique handles rational functions written as reciprocal:

  d/dx [1 / (g(x))^n] = −n · g'(x) / (g(x))^(n+1).

This is a useful shortcut in its own right, but it is just the Chain Rule applied to the negative power.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE MULTIPLE LAYERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: differentiate f(x) = [(x² + 1)³ + 4]⁵.

This function has four nested layers:

  Layer 4 (innermost): x² + 1
  Layer 3:             (x² + 1)³
  Layer 2:             (x² + 1)³ + 4
  Layer 1 (outermost): [(x² + 1)³ + 4]⁵

The Chain Rule applies at every layer. Working from the outside in:

  Layer 1 outer: u⁵ where u = (x² + 1)³ + 4.
    Derivative: 5 · [(x² + 1)³ + 4]⁴.

  Layer 2 next: v³ where v = x² + 1.
    Derivative: 3 · (x² + 1)².

  Layer 3 next: x² + 1.
    Derivative: 2x.

  Layer 4 innermost: x.
    Derivative: 1 (no further factor).

Multiply all the factors together:

  f'(x) = 5 · [(x² + 1)³ + 4]⁴ · 3 · (x² + 1)² · 2x
        = 30x (x² + 1)² [(x² + 1)³ + 4]⁴.

The structural rule for multiple layers:

  At each layer, differentiate the outer, keep the inner unchanged, and
  multiply by the derivative of the next layer in.

This is the Chain Rule applied recursively. It generalises to any number of layers. For an n-layer composition:

  d/dx [f_n(f_{n−1}(...f_1(x)...))] = f_n'(...) · f_{n−1}'(...) · ... · f_1'(x).

The derivative is the product of n factors, one for each layer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE CHAIN RULE WITH OTHER RULES PRODUCT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Composite functions often appear inside products, quotients, or sums, requiring the Chain Rule to combine with other differentiation rules.

Worked example: f(x) = x²(3x + 1)⁴.

This is a *product* of two functions:

  u(x) = x²,          v(x) = (3x + 1)⁴.

  Product Rule:  f' = u'v + uv'.

  Differentiate each factor:

    u'(x) = 2x.

    For v(x), apply the Chain Rule:
      v'(x) = 4(3x + 1)³ · 3 = 12(3x + 1)³.

  Substitute into the Product Rule:

    f'(x) = 2x(3x + 1)⁴ + x² · 12(3x + 1)³
          = 2x(3x + 1)⁴ + 12x²(3x + 1)³.

  Factor out the common (2x(3x + 1)³):

    f'(x) = 2x(3x + 1)³ · [(3x + 1) + 6x]
          = 2x(3x + 1)³ · (9x + 1).

Both forms are valid; the factored form is cleaner. The key point is that the Chain Rule was used to differentiate the v(x) part, while the Product Rule handled the product as a whole.

The general pattern: when a composite function sits inside a product, differentiate it with the Chain Rule, then feed the result into the Product Rule. The two rules are independent tools that compose cleanly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE CHAIN RULE WITH OTHER RULES QUOTIENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Composite functions also appear in quotients. Often the simplest approach is to rewrite the quotient as a product with a negative exponent, then apply the Chain Rule directly.

Worked example: f(x) = 1 / (x² + 1)².

  Rewrite: f(x) = (x² + 1)⁻².

  Now it is a simple composition.

  Inner: u = x² + 1, u' = 2x.
  Outer: u⁻², outer derivative = −2u⁻³ = −2(x² + 1)⁻³.

  Multiply:

    f'(x) = −2(x² + 1)⁻³ · 2x = −4x / (x² + 1)³.

Compare with the Quotient Rule approach:

  f(x) = 1 / (x² + 1)²  as u/v with u = 1, v = (x² + 1)².

  u' = 0, v' = 2(x² + 1) · 2x = 4x(x² + 1).

  Quotient Rule: f' = (u'v − uv')/v² = (0 − 1 · 4x(x² + 1)) / (x² + 1)⁴
                  = −4x(x² + 1) / (x² + 1)⁴
                  = −4x / (x² + 1)³.

Same result, more steps. The negative-exponent + Chain Rule approach is faster.

The general advice: when the numerator is a constant (or a constant times something simple), rewriting the quotient as a negative power often yields a cleaner path than the Quotient Rule. When both numerator and denominator are non-trivial functions, the Quotient Rule is usually simpler.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE CHAIN RULE WITH STANDARD FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Chain Rule is the key that unlocks differentiation of every composite built from standard functions. The pattern for each family:

  d/dx [sin(u)]   = cos(u) · u'
  d/dx [cos(u)]   = −sin(u) · u'
  d/dx [tan(u)]   = sec²(u) · u'
  d/dx [e^u]      = e^u · u'
  d/dx [a^u]      = (ln a) a^u · u'
  d/dx [ln u]     = (1/u) · u'
  d/dx [log_a u]  = 1 / (u ln a) · u'
  d/dx [√u]       = u' / (2√u)
  d/dx [u^n]      = n u^(n−1) · u'
  d/dx [arcsin u] = u' / √(1 − u²)
  d/dx [arctan u] = u' / (1 + u²)

Every "u'" factor is the Chain Rule's contribution. The rule is the same in every case: differentiate the outer, multiply by the derivative of the inner.

Worked examples:

  f(x) = sin(3x)        → f'(x) = cos(3x) · 3 = 3 cos(3x).
  f(x) = cos(x²)        → f'(x) = −sin(x²) · 2x = −2x sin(x²).
  f(x) = e^(2x)         → f'(x) = e^(2x) · 2 = 2 e^(2x).
  f(x) = e^(−x²)        → f'(x) = e^(−x²) · (−2x) = −2x e^(−x²).
  f(x) = ln(5x + 2)     → f'(x) = (1/(5x + 2)) · 5 = 5 / (5x + 2).
  f(x) = ln(sin x)      → f'(x) = (1/sin x) · cos x = cot x.
  f(x) = 2^(3x)         → f'(x) = (ln 2) 2^(3x) · 3 = 3(ln 2) 2^(3x).
  f(x) = tan(√x)        → f'(x) = sec²(√x) · (1/(2√x)) = sec²(√x) / (2√x).

Each example is a straightforward application: differentiate the outer function (sin, cos, e^, ln, tan, etc.), keep the inner unchanged, multiply by the inner derivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE CHAIN RULE IN IMPLICIT DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Implicit differentiation is the Chain Rule in disguise. If y is defined implicitly as a function of x by an equation F(x, y) = 0, then differentiating any term involving y requires the Chain Rule.

  Suppose y is a function of x, y = y(x). Then:

    d/dx [y]      = y'
    d/dx [y²]     = 2y · y'
    d/dx [y³]     = 3y² · y'
    d/dx [y^n]    = n y^(n−1) · y'
    d/dx [sin y]  = cos y · y'
    d/dx [e^y]    = e^y · y'
    d/dx [ln y]   = (1/y) · y'

  Each appearance of y' is the Chain Rule factor: y depends on x, so
  differentiating y with respect to x produces y' as a multiplier.

Worked example: differentiate y² + x² = 25 implicitly.

  Differentiate both sides:

    d/dx [y²] + d/dx [x²] = d/dx [25]
    2y · y' + 2x = 0.

  Solve:

    2y · y' = −2x
    y' = −x / y.

Why did y² become 2y · y'? Because y is a function of x, so y² is the
composite function [y(x)]². The Chain Rule gives 2y(x) · y'(x) = 2y · y'.

Every appearance of y in an implicit equation is a place where the Chain Rule applies. This is the foundation of implicit differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE CHAIN RULE IN RELATED RATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Related rates problems are the time-parametrised version of the Chain Rule. When two quantities are related and both depend on time, differentiating the relationship with respect to time produces the Chain Rule.

Worked example: circle of area A = πr². If r = r(t) changes with time, then:

  dA/dt = d/dr [πr²] · dr/dt = 2πr · dr/dt.

The Chain Rule produces the extra dr/dt factor: the derivative of A with respect to time is the derivative of A with respect to radius, times the derivative of radius with respect to time.

The structure: the intermediate variable is time t, and the chain is:

  A depends on r, r depends on t → A depends on t.

  dA/dt = (dA/dr)(dr/dt).

Every related-rates equation has this structure. The Chain Rule is what connects the rate of the composite quantity (A) to the rate of the inner variable (r).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE MULTIVARIABLE CHAIN RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Chain Rule generalises to functions of several variables. If z = f(x, y) where x = x(t) and y = y(t), then z = f(x(t), y(t)) depends on t through both x and y, and:

  dz/dt = (∂f/∂x) · (dx/dt) + (∂f/∂y) · (dy/dt).

Each variable contributes its own Chain-Rule term. The partial derivative ∂f/∂x measures how sensitive f is to x (holding y constant), and dx/dt is how fast x is changing their product is x's contribution to the rate of z. The y-contribution is analogous. The two contributions add.

Worked example: z = x²y with x = 2t and y = t².

  ∂z/∂x = 2xy,  ∂z/∂y = x².
  dx/dt = 2,    dy/dt = 2t.

  dz/dt = (2xy)(2) + (x²)(2t) = 4xy + 2tx².

  Substitute x = 2t, y = t²:
  dz/dt = 4(2t)(t²) + 2t(4t²) = 8t³ + 8t³ = 16t³.

  Check: z = x²y = (2t)²(t²) = 4t² · t² = 4t⁴; dz/dt = 16t³. ✓

The multivariable Chain Rule is the general case: every intermediate variable contributes its own term, and the total rate is the sum of these contributions. The single-variable Chain Rule is the special case where there is only one intermediate variable.

The vector form:

  dz/dt = ∇f · v,

where ∇f = (∂f/∂x, ∂f/∂y) is the gradient of f and v = (dx/dt, dy/dt) is the velocity vector. This is the dot product of gradient and velocity the directional derivative of f along the trajectory.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. PROOF OF THE CHAIN RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Chain Rule has a careful proof. The sketch (for differentiable f and g):

  Want: (f ∘ g)'(a) = f'(g(a)) · g'(a).

  Difference quotient:

    [(f ∘ g)(a + h) − (f ∘ g)(a)] / h
      = [f(g(a + h)) − f(g(a))] / h.

  Let k = g(a + h) − g(a), so g(a + h) = g(a) + k. Then:

    f(g(a + h)) − f(g(a)) = f(g(a) + k) − f(g(a)).

  Divide both numerator and denominator by k (where k ≠ 0):

    [f(g(a) + k) − f(g(a))] / h
      = {[f(g(a) + k) − f(g(a))] / k} · (k / h).

  Now k / h = [g(a + h) − g(a)] / h.

  As h → 0:

    • k → 0 (since g is continuous at a differentiability implies continuity).
    • The first factor → f'(g(a)) (by definition of the derivative at g(a)).
    • The second factor → g'(a).

  Therefore the product → f'(g(a)) · g'(a). This is the Chain Rule.

The key steps in the proof: use differentiability of f (for the first factor), continuity of g (to ensure k → 0), and differentiability of g (for the second factor). The proof shows why the result is a product: the derivative measures the local linearisation, and the composition of two linearisations is the product of the two slopes.

  Linearisation view: near a, g(x) ≈ g(a) + g'(a)(x − a). Near g(a),
  f(u) ≈ f(g(a)) + f'(g(a))(u − g(a)). Substituting:

    f(g(x)) ≈ f(g(a)) + f'(g(a))·[g(x) − g(a)]
             ≈ f(g(a)) + f'(g(a)) · g'(a) · (x − a).

  The coefficient of (x − a) is f'(g(a)) · g'(a) the derivative of the
  composition. The Chain Rule is the statement that slopes of compositions
  are products of slopes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. RECOGNIZING COMPOSITE FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The first step in applying the Chain Rule is recognising that the function is composite. Ask: is there a function inside another function?

  YES composite need the Chain Rule:

    (3x + 2)⁵                  inside: 3x + 2;          outside: u⁵
    √(x² + 1)                  inside: x² + 1;          outside: u^(1/2)
    1/(2x − 3)⁴                inside: 2x − 3;          outside: u⁻⁴
    sin(3x)                    inside: 3x;              outside: sin u
    cos(x²)                    inside: x²;              outside: cos u
    e^(2x)                     inside: 2x;              outside: e^u
    ln(x² + 1)                 inside: x² + 1;          outside: ln u
    2^(x³)                     inside: x³;              outside: 2^u
    tan(√x)                    inside: √x;              outside: tan u
    arcsin(x²)                 inside: x²;              outside: arcsin u

  NO not composite no Chain Rule needed:

    x⁵                         (pure power of x)
    x² + 3x + 1                (polynomial use Sum and Power rules)
    sin x + cos x              (sum of two functions of x)
    x · e^x                    (product of two functions of x)
    3x + 2                     (linear)

  The diagnostic: can you write the function as f(g(x)) with g(x) not equal to x?
  If yes, it is composite.

Subtle cases:

  • √x = x^(1/2) is not composite (it is a pure power of x). Its derivative
    is (1/2)x^(−1/2) by the Power Rule alone no Chain Rule factor.

  • √(x) · something is a product; the √x part is not composite.

  • sin x is not composite. sin(2x) is.

  • e^x is not composite. e^(x²) is.

The Chain Rule is only needed when there is an inner function to differentiate. For functions of x alone (pure powers, standard functions applied directly to x), the base rules suffice.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. WORKED EXAMPLE COMBINING RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: differentiate f(x) = (5x² − 3x + 2)⁴.

  Step 1 Identify:

    Inner: u = 5x² − 3x + 2.
    Outer: u⁴.

  Step 2 Differentiate outer:

    d/du [u⁴] = 4u³ = 4(5x² − 3x + 2)³.

  Step 3 Differentiate inner:

    u' = 10x − 3.

  Step 4 Multiply:

    f'(x) = 4(5x² − 3x + 2)³ · (10x − 3).

The derivative is a product of the outer-derivative function and the inner-derivative function, both evaluated at x. In factored form it is clean and ready for further use (finding zeros, evaluating at points, etc.).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WORKED EXAMPLE TANGENT LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the equation of the tangent line to y = (2x + 1)³ at x = 1.

  Step 1 Differentiate using the Chain Rule:

    y' = 3(2x + 1)² · 2 = 6(2x + 1)².

  Step 2 Evaluate at x = 1:

    At x = 1:   slope = y'(1) = 6(2(1) + 1)² = 6(3)² = 6 · 9 = 54.

    Point:      y(1) = (2(1) + 1)³ = 3³ = 27.

    Point of tangency: (1, 27).

  Step 3 Point-slope form:

    y − 27 = 54(x − 1)
    y = 54x − 54 + 27
    y = 54x − 27.

This illustrates that the Chain Rule is not just a formal algebraic tool it produces the slopes needed for every geometric application (tangent lines, critical points, linearisation). The extra inner factor 2 that appears in the derivative becomes part of the slope at every point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE CHAIN RULE WITH TRIGONOMETRIC AND TRANSCENDENTAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A brief catalogue of composite trigonometric and transcendental derivatives each is the Chain Rule applied to a standard function:

  d/dx [sin(ax + b)]     = a cos(ax + b)
  d/dx [cos(ax + b)]     = −a sin(ax + b)
  d/dx [tan(ax + b)]     = a sec²(ax + b)
  d/dx [sin(x²)]         = 2x cos(x²)
  d/dx [cos(x²)]         = −2x sin(x²)
  d/dx [sin(e^x)]        = e^x cos(e^x)
  d/dx [e^(sin x)]       = e^(sin x) · cos x
  d/dx [e^(x²)]          = 2x e^(x²)
  d/dx [e^(−x²)]         = −2x e^(−x²)
  d/dx [a^(f(x))]        = (ln a) a^(f(x)) · f'(x)
  d/dx [ln(f(x))]        = f'(x) / f(x)
  d/dx [ln(ln x)]        = 1 / (x ln x)
  d/dx [√(sin x)]        = cos x / (2√(sin x))
  d/dx [sin(√x)]         = cos(√x) · 1/(2√x) = cos(√x) / (2√x)
  d/dx [arctan(x²)]      = 2x / (1 + x⁴)
  d/dx [arcsin(e^x)]     = e^x / √(1 − e^(2x))

Each entry is: derivative of outer (at inner) × derivative of inner. The pattern is uniform. Once the Chain Rule is internalised, any composite involving any of these outer functions can be differentiated without further thought.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE RATE-OF-CHANGE INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Chain Rule is often stated as a statement about rates:

  If y = f(u) and u = g(x), then dy/dx = (dy/du) · (du/dx).

This says: the rate at which y changes with respect to x equals the rate at which y changes with respect to u, times the rate at which u changes with respect to x.

This is the reason the rule works. The rate at which y responds to x is the product of two intermediate rates:

  • How much y changes per unit change in u (dy/du).
  • How much u changes per unit change in x (du/dx).

Their product is how much y changes per unit change in x.

  Physical example: a car's fuel efficiency is 2 gallons per mile. The
  car's velocity is 60 miles per hour. Then fuel consumption is
  2 gal/mile × 60 mile/hour = 120 gal/hour.

  The two rates (fuel-per-mile and miles-per-hour) multiply to give
  fuel-per-hour. The "mile" in the numerator of one and the denominator
  of the other cancel this is the Leibniz notation's power: dimensions
  compose correctly.

This interpretation is the bridge to:

  • Related rates: dA/dt = (dA/dr)(dr/dt).
  • Implicit differentiation: d/dx [y²] = (d/dy[y²])(dy/dx) = 2y·y'.
  • Economic applications: dR/dt = (dR/dQ)(dQ/dt).
  • Thermodynamics: total derivative along a path.

In every case, the Chain Rule is a statement about how rates compose through intermediate variables.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the inner derivative.
    INCORRECT:  d/dx [(4x + 1)⁶] = 6(4x + 1)⁵.
    CORRECT:    d/dx [(4x + 1)⁶] = 6(4x + 1)⁵ · 4 = 24(4x + 1)⁵.
    The most common Chain Rule error. Always multiply by the derivative of
    the inside.

  Mistake 2: Differentiating the inside incorrectly.
    INCORRECT:  d/dx [(x³ + 1)²] = 2(x³ + 1) · 3x.
    CORRECT:    d/dx [(x³ + 1)²] = 2(x³ + 1) · 3x².
    The derivative of x³ is 3x², not 3x. Get the inner derivative right.

  Mistake 3: Applying the Chain Rule when it's not needed.
    INCORRECT:  d/dx [x⁵] = 5x⁴ · 1 (adding a chain factor of 1 for x).
    CORRECT:    d/dx [x⁵] = 5x⁴.
    If the inner function is just x, its derivative is 1, so the Chain Rule
    contributes nothing. Don't over-apply.

  Mistake 4: Differentiating the outside wrongly when it contains the inside.
    INCORRECT:  d/dx [sin²(x)] = 2 sin(x) · cos(x) but written as 2x · cos(x).
    CORRECT:    d/dx [sin²(x)] = 2 sin(x) · cos(x).
    When the outer function is sin², the outer derivative is 2 sin, not 2x.

  Mistake 5: Forgetting to substitute u back.
    When using u-substitution, it is easy to write the derivative in terms
    of u and forget to substitute the original expression. The final answer
    must be in terms of x.

  Mistake 6: Chain Rule + Product Rule order errors.
    For x²(3x + 1)⁴, do the Product Rule first, but within the Product Rule,
    the derivative of (3x + 1)⁴ needs the Chain Rule. Both rules must be
    applied to the correct parts Product to the outer product, Chain to the
    composite factor.

  Mistake 7: Multilayer forgetting skipping a layer.
    For [(x² + 1)³ + 4]⁵, some forget one of the inner derivatives (e.g.,
    leave out the 3(x² + 1)² or the 2x). Every layer's derivative must
    appear as a factor. Count the layers; count the factors.

  Mistake 8: Confusing d/dx [f(g(x))] with f'(g(x)) · g'(x) as f'(g'(x)).
    The rule is the product of two derivatives, not the composition of two
    derivatives. It is f'(g(x)) · g'(x), not f'(g'(x)).

  Mistake 9: Not rewriting radicals and reciprocals as powers before differentiating.
    √(g(x)) and 1/(g(x))^n are composite functions, but they can be easier
    to differentiate after rewriting as g(x)^(1/2) and g(x)^(−n). This is
    not an error it's a simplification that reduces mistakes.

  Mistake 10: Forgetting the Chain Rule in implicit differentiation.
    In y² + x² = 25, differentiating y² gives 2y · y' not 2y. The y'
    is the Chain Rule contribution. Missing it makes the implicit
    differentiation wrong.

  Mistake 11: Dropping the negative sign for derivatives of cos or e^(−x).
    d/dx [cos(3x)] = −3 sin(3x), not 3 sin(3x). d/dx [e^(−x)] = −e^(−x),
    not e^(−x). Sign errors from forgetting the outer derivative's sign or
    the inner derivative's sign are common.

  Mistake 12: Writing u' or g'(x) in terms of the wrong variable.
    In Chain Rule computations, u' = du/dx is a function of x, not of u.
    For u = 2x + 5, u' = 2 (a constant), not 2·(2x + 5) or anything involving u.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE RULE
    Prime notation:   d/dx [f(g(x))] = f'(g(x)) · g'(x)
    Leibniz:          dy/dx = (dy/du) · (du/dx), where u = g(x)

  IN WORDS
    Differentiate the outside, keep the inside unchanged, multiply by the
    derivative of the inside.

  THE PROCEDURE
    1. Identify inner u = g(x).
    2. Identify outer f(u).
    3. Differentiate outer: f'(u).
    4. Differentiate inner: u'.
    5. Multiply: f'(u) · u'.
    6. Substitute u back.

  MULTIPLE LAYERS
    At each layer: differentiate the outer, keep the inner, multiply by
    the derivative of the next layer.
    Derivative = product of all layer derivatives.

  STANDARD COMPOSITE DERIVATIVES
    d/dx [u^n]       = n u^(n−1) · u'
    d/dx [√u]        = u' / (2√u)
    d/dx [1/u]       = −u' / u²
    d/dx [e^u]       = e^u · u'
    d/dx [a^u]       = (ln a) a^u · u'
    d/dx [ln u]      = u' / u
    d/dx [sin u]     = cos u · u'
    d/dx [cos u]     = −sin u · u'
    d/dx [tan u]     = sec²u · u'
    d/dx [arcsin u]  = u' / √(1 − u²)
    d/dx [arctan u]  = u' / (1 + u²)

  COMBINING WITH OTHER RULES
    Product Rule:   (uv)' = u'v + uv'   inside this, apply Chain Rule to u or v.
    Quotient Rule:  (u/v)' = (u'v − uv')/v²   same.
    Reciprocal:     rewrite 1/u^n = u^(−n) and use Chain Rule directly.

  CHAIN RULE IN IMPLICIT DIFFERENTIATION
    d/dx [y^n] = n y^(n−1) · y'
    d/dx [sin y] = cos y · y'
    d/dx [e^y] = e^y · y'

  CHAIN RULE IN RELATED RATES
    dA/dt = (dA/dr) · (dr/dt)
    dy/dt = (dy/dx) · (dx/dt)
    Rate of composite = product of intermediate rates.

  MULTIVARIABLE CHAIN RULE
    z = f(x, y), x = x(t), y = y(t)  ⇒
      dz/dt = (∂f/∂x)(dx/dt) + (∂f/∂y)(dy/dt)
    Vector form: dz/dt = ∇f · v.

  PROOF SKETCH
    Difference quotient of composition → split into
      [f(g(a+h)) − f(g(a))]/[g(a+h) − g(a)] · [g(a+h) − g(a)]/h
    → f'(g(a)) · g'(a) as h → 0.

  RECOGNITION
    Ask: is there a function inside another function?
      Yes → composite → apply Chain Rule.
      No  → apply basic rules only.

  COMMON NOTATIONS
    (f ∘ g)(x) = f(g(x))
    f'(g(x)) · g'(x) = f'(u) · u'   where u = g(x)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The derivative of a composite function is the product of the derivative
  of the outer function (evaluated at the inner function) and the derivative
  of the inner function: d/dx [f(g(x))] = f'(g(x)) · g'(x).

The five operational truths:

  1. The Chain Rule is a product of rates.
       When a quantity depends on an intermediate variable which itself depends
       on the original variable, the overall rate is the product of the
       intermediate rates. The composition of two differentiables is
       differentiable, and the slope of the composition is the product of
       the slopes. This is what makes the rule work and it is why the Leibniz
       notation dy/dx = (dy/du)(du/dx) is so intuitive: the "du" appears once
       in each factor, and the units of rate-checking confirm the composition.

  2. The rule is recursive.
       For a composition with n nested layers, the derivative is the product
       of n factors. Each layer contributes exactly one derivative factor. The
       count of factors equals the count of layers. This is why differentiating
       a deeply nested expression produces an answer that looks like a chain
       of factors the "chain" in Chain Rule.

  3. Recognition is the first skill.
       A composite function is one with a function nested inside another. If
       the inner function is just x, the Chain Rule contributes nothing; the
       basic rules suffice. If the inner function is anything else, the Chain
       Rule is required, and the inner derivative must be computed and multiplied.

  4. It composes with every other differentiation rule.
       The Product Rule, Quotient Rule, and other differentiation rules handle
       the outer structure of an expression. The Chain Rule handles the inner
       structure the composites within. Every combination of outer and inner
       structure requires both the appropriate outer rule and the Chain Rule
       applied to the inner parts. Mastering composite differentiation means
       mastering how to layer the rules.

  5. It underlies everything that follows.
       Implicit differentiation, related rates, higher-order derivatives,
       Taylor series, differential equations, the multivariable Chain Rule
       all of these depend on the Chain Rule. It is not merely one rule among
       many; it is the rule that makes the differentiation of composite
       expressions possible, and therefore the rule that makes the whole
       calculus of scientific and applied functions practical. Every function
       of the form f(g(x)) from sin(2x) to e^(−x²) to √(1 + tan²(x))
       requires it.

The connection to the rest of calculus:

  The Chain Rule is the last of the basic differentiation rules to be
  introduced, and it completes the machinery. With Power, Product, Quotient,
  and Chain together, every elementary function is differentiable every
  combination of arithmetic, composition, and standard functions becomes a
  problem the rules can solve.

  Its reach extends far beyond elementary differentiation:

    • Implicit differentiation: every appearance of y in an equation
      differentiated with respect to x produces a Chain Rule factor y'.

    • Related rates: every composite relationship differentiated with respect
      to time produces the Chain Rule factor of the intermediate variable's rate.

    • Multivariable calculus: the multivariable Chain Rule dz/dt = ∇f · v
      is the composition of the gradient with a trajectory.

    • Neural networks: the "backpropagation" algorithm is the Chain Rule
      applied layer by layer to compute gradients through a deeply composed
      function. Modern machine learning rests on this very rule.

    • Physics: every formula involving one quantity as a function of another
      (pressure as a function of volume, energy as a function of position)
      requires the Chain Rule to relate its derivatives.

  The single most important formula:
    d/dx [f(g(x))] = f'(g(x)) · g'(x).
  In Leibniz form: dy/dx = (dy/du)(du/dx).

  The single most important discipline:
    Identify the inner function, differentiate the outer (keeping the inner
    unchanged), and multiply by the derivative of the inner. Count the layers,
    count the factors. Do not forget the inside.
  `,
  examples: [
    "f(x) = (3x + 2)⁵ → f'(x) = 5(3x + 2)⁴ · 3 = 15(3x + 2)⁴",
    "f(x) = (x² + 4x + 1)³ → f'(x) = 3(x² + 4x + 1)² · (2x + 4)",
    "f(x) = √(x² + 3) → f'(x) = (1/2)(x² + 3)^(−1/2) · 2x = x/√(x² + 3)",
    "f(x) = (2x − 1)⁻³ → f'(x) = −3(2x − 1)⁻⁴ · 2 = −6/(2x − 1)⁴",
    "f(x) = [(x² + 1)³ + 4]⁵ → f'(x) = 30x(x² + 1)²[(x² + 1)³ + 4]⁴ (four layers → four factors)",
    "f(x) = x²(3x + 1)⁴ → f'(x) = 2x(3x + 1)⁴ + 12x²(3x + 1)³ (Product Rule + Chain Rule)",
    "f(x) = (5x² − 3x + 2)⁴ → f'(x) = 4(5x² − 3x + 2)³ · (10x − 3)",
    "f(x) = 1/(x² + 1)² = (x² + 1)⁻² → f'(x) = −4x/(x² + 1)³ (rewrite as negative power)",
    "f(x) = sin(3x) → f'(x) = 3 cos(3x)",
    "f(x) = cos(x²) → f'(x) = −2x sin(x²)",
    "f(x) = e^(2x) → f'(x) = 2 e^(2x)",
    "f(x) = e^(−x²) → f'(x) = −2x e^(−x²)",
    "f(x) = ln(5x + 2) → f'(x) = 5/(5x + 2)",
    "f(x) = ln(sin x) → f'(x) = cot x",
    "f(x) = 2^(3x) → f'(x) = 3(ln 2) 2^(3x)",
    "f(x) = tan(√x) → f'(x) = sec²(√x) / (2√x)",
    "f(x) = (2x + 1)³ at x = 1: f'(1) = 54; tangent line y = 54x − 27",
    "Implicit differentiation: y² + x² = 25 → 2y·y' + 2x = 0 → y' = −x/y (the y' is the Chain Rule factor)",
    "Related rates: A = πr² with r = r(t) → dA/dt = 2πr · dr/dt (the dr/dt is the Chain Rule factor)",
    "Multivariable: z = x²y with x = 2t, y = t² → dz/dt = (∂z/∂x)(dx/dt) + (∂z/∂y)(dy/dt) = 16t³",
    "Proof sketch: difference quotient → [(f(g(a+h))−f(g(a)))/(g(a+h)−g(a))] · [(g(a+h)−g(a))/h] → f'(g(a))·g'(a)",
    "Recognizing composites: (3x+2)⁵ yes (inner 3x+2); sin(2x) yes (inner 2x); x⁵ no (pure power); sin x no (function of x alone)",
    "Rate interpretation: dR/dt = (dR/dQ)(dQ/dt) revenue rate = marginal revenue × production rate",
    "Rate dimension check: dy/dx = (dy/du)(du/dx) the 'du' units cancel across the product",
    "Common error: d/dx [(4x + 1)⁶] ≠ 6(4x + 1)⁵; must multiply by 4 → 24(4x + 1)⁵",
    "Common error: d/dx [(x³ + 1)²] must use 3x² (not 3x) as the inner derivative",
    "Common error: d/dx [x⁵] does NOT need a chain factor the inner is x, derivative 1",
    "Common error: d/dx [f(g(x))] = f'(g(x))·g'(x), not f'(g'(x)) it's a product of two derivatives, not a composition of them",
  ],
};

export default topic;