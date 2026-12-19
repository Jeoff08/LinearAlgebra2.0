// filename: function-notation-calculus.ts

const topic = {
  id: "function-notation-calculus",
  title: "Function Notation A Calculus Perspective",
  summary:
    "The notation f(x) as a precise way to name a function and its input, developed into its calculus roles: the difference quotient, prime and Leibniz derivative notation, composition and the chain rule, inverse functions, limits expressed via function notation, higher derivatives, and the substitution skills needed for derivatives and integrals.",
  details: `
Function notation is a way of writing and representing functions using symbols. In Algebra, f(x) is introduced as "the output of f when the input is x." In Calculus, function notation is not just a convenience it is the language in which derivatives, limits, compositions, and integrals are defined. Without a firm grip on f(x), the definition of the derivative, the chain rule, and substitution in integrals are all but impossible to state. This expanded treatment traces the notation from its basic meaning into the calculus machinery it makes possible.

  • General form:  f(x)  the output of function f at input x.
  • Not multiplication:  f(x) ≠ f · x.
  • Substitution:  f(expression) replaces every x with that expression.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. f(x) AS A PRECISE OBJECT (WHY CALCULUS NEEDS IT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In algebra, f(x) = 2x + 3 is a rule. In calculus, f is treated as an object in its own right something you can differentiate, integrate, compose, and invert. The notation f(x) makes three separate things explicit at once:

  • The name of the function:   f
  • The input variable:         x
  • The rule mapping input to output.

This separation of "name" from "value" is what allows calculus to write:

  f'(x),  f''(x),  f'(a),  (f ∘ g)(x),  f⁻¹(x),  ∫ f(x) dx,  lim (x→a) f(x)

without ambiguity. If f and g are different functions, f(x) and g(x) are different objects even when x is the same. This naming precision is what makes statements like "the derivative of f at a" meaningful.

Common function names in calculus:
  f, g, h      generic functions
  s(t)          position as a function of time
  v(t)          velocity as a function of time
  a(t)          acceleration as a function of time
  C(q)          cost as a function of quantity
  P(t)          population as a function of time
  T(t)          temperature as a function of time

Each name tells you which rule to apply and which quantity is the independent variable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FUNCTION NOTATION IS NOT MULTIPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A frequent beginner error is to read f(x) as f times x. This is wrong, and the error becomes costly in calculus.

  f(x) is a single entity: the value of f at x.
  f(x + h) is the value of f at x + h NOT f times (x + h).

For f(x) = x² + 1:
  f(3)     = 3² + 1 = 10         (evaluate at 3)
  f(x + h) = (x + h)² + 1        (evaluate at x + h)
  f · x    = (x² + 1) · x        (multiplication a different object entirely)

Recognising that f(x + h) means "substitute x + h into the rule" is the single most important skill for writing the difference quotient correctly (see §3).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE DIFFERENCE QUOTIENT FUNCTION NOTATION IN ACTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative is defined as a limit of a difference quotient:

  f'(x) = lim (h→0) [ f(x + h) - f(x) ] / h

Every symbol here depends on function notation:
  • f(x + h) means: substitute x + h into the rule for f.
  • f(x) is the value at x.
  • The numerator is the change in output; the denominator is the change in input.

This is where the substitution skill from algebra becomes indispensable. If you cannot correctly compute f(x + h), you cannot compute a derivative from first principles.

Worked example f(x) = x²:

  Step 1 Compute f(x + h):
    f(x + h) = (x + h)² = x² + 2xh + h²

  Step 2 Subtract f(x):
    f(x + h) - f(x) = x² + 2xh + h² - x² = 2xh + h²

  Step 3 Divide by h:
    [f(x + h) - f(x)] / h = (2xh + h²) / h = 2x + h

  Step 4 Take the limit as h → 0:
    f'(x) = lim (h→0) (2x + h) = 2x

So f'(x) = 2x. Every step used function notation precisely; any misreading of f(x + h) as f · (x + h) would break the computation at Step 1.

Worked example f(x) = 3x - 4:

  f(x + h) = 3(x + h) - 4 = 3x + 3h - 4
  f(x + h) - f(x) = (3x + 3h - 4) - (3x - 4) = 3h
  [f(x + h) - f(x)] / h = 3
  f'(x) = lim (h→0) 3 = 3

Again, the derivative is extracted directly from the difference quotient.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PRIME NOTATION AND LEIBNIZ NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Function notation gives calculus two parallel derivative notations:

  Prime (Lagrange) notation:    f'(x), f''(x), f'''(x), f⁽ⁿ⁾(x)
  Leibniz notation:             dy/dx, d²y/dx², d/dx[f(x)]

Prime notation is compact and focuses on the function:
  f(x) = x³   ⇒   f'(x) = 3x²   ⇒   f''(x) = 6x   ⇒   f'''(x) = 6   ⇒   f⁽⁴⁾(x) = 0

Leibniz notation focuses on the operation and the variables:
  d/dx [x³] = 3x²
  If y = x³, then dy/dx = 3x².

The two notations are interchangeable but serve different purposes:
  • Prime notation is preferred when discussing a function and its derivatives as objects (f', f'', f⁽ⁿ⁾).
  • Leibniz notation is preferred in applications involving related rates, implicit differentiation, and integration by substitution, where tracking the variable matters.

Evaluating a derivative at a point:
  f'(3)  means: compute f'(x), then substitute x = 3.
  For f(x) = x², f'(x) = 2x, so f'(3) = 6.

The distinction between f'(x) (a function) and f'(a) (a number) is a constant source of exam errors function notation makes the difference visible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMPOSITION AND THE CHAIN RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Composition is written with function notation:

  (f ∘ g)(x) = f(g(x))

Read: "f of g of x" apply g first, then apply f to the result. The order matters: in general f(g(x)) ≠ g(f(x)).

  Example:  f(x) = x², g(x) = x + 1
    f(g(x)) = f(x + 1) = (x + 1)²
    g(f(x)) = g(x²)   = x² + 1
  These are different functions.

The chain rule is stated in composition notation:

  (f ∘ g)'(x) = f'(g(x)) · g'(x)

Or, in Leibniz form, if y = f(u) and u = g(x):

  dy/dx = (dy/du) · (du/dx)

Both forms rely on function notation to keep track of which derivative is evaluated where. Note especially f'(g(x)): the derivative of f is evaluated at the inner function's output, not at x.

Worked example:  h(x) = (x² + 1)³. Let g(x) = x² + 1 and f(u) = u³.
  f'(u) = 3u², g'(x) = 2x.
  h'(x) = f'(g(x)) · g'(x) = 3(x² + 1)² · 2x = 6x(x² + 1)².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. INVERSE FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Function notation gives inverses a clean definition:

  f⁻¹(x) is the function such that f(f⁻¹(x)) = x and f⁻¹(f(x)) = x.

Important: f⁻¹(x) is NOT 1/f(x). The superscript -1 in function notation means "inverse function," not reciprocal.

The derivative of an inverse (a calculus result) is stated as:

  (f⁻¹)'(x) = 1 / f'( f⁻¹(x) )

Again, the notation is essential: the derivative of f is evaluated at f⁻¹(x), not at x.

Worked example:  f(x) = x³, so f⁻¹(x) = ∛x. Since f'(x) = 3x²,
  (f⁻¹)'(x) = 1 / [3(∛x)²] = 1 / (3 x^(2/3)).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. LIMITS WRITTEN WITH FUNCTION NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Limits are statements about functions, and function notation lets us state them precisely:

  lim (x→a) f(x) = L

This means: as the input x approaches a, the output f(x) approaches L. Function notation distinguishes the input variable (x) from the output value (f(x)) a distinction that is blurred by writing "y approaches L" without naming the function.

  Continuity:   lim (x→a) f(x) = f(a)
  Derivative:   f'(a) = lim (h→0) [ f(a + h) - f(a) ] / h
  One-sided:    lim (x→a⁺) f(x)   and   lim (x→a⁻) f(x)

In every case, the notation says unambiguously *which function's* limit is being taken and *at which input*.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. TRANSFORMATIONS AND EVALUATING AT EXPRESSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Graph transformations are statements about substituting expressions into f:

  f(x) + k       vertical shift up by k
  f(x - h)       horizontal shift right by h
  a·f(x)         vertical stretch/compression by factor a
  f(-x)          reflection across the y-axis
  -f(x)          reflection across the x-axis
  f(ax)          horizontal stretch/compression

Being fluent at substituting expressions into f is what allows you to compute these. For example, for f(x) = x² + 1:

  f(x + 1)  = (x + 1)² + 1 = x² + 2x + 2
  f(-x)     = (-x)² + 1    = x² + 1  (f is even)
  f(x - 3)  = (x - 3)² + 1 = x² - 6x + 10

A more complex substitution:  g(x) = x² + 4x - 1, find g(a + 2):

  g(a + 2) = (a + 2)² + 4(a + 2) - 1
           = a² + 4a + 4 + 4a + 8 - 1
           = a² + 8a + 11

Parentheses are essential: the whole substituted expression must be treated as a single unit. Without them, expansion errors are almost guaranteed. This skill is exactly what the difference quotient demands in §3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. HIGHER DERIVATIVES AND THE NOTATION f⁽ⁿ⁾(x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Repeated differentiation is expressed compactly in function notation:

  f⁽⁰⁾(x) = f(x)
  f⁽¹⁾(x) = f'(x)
  f⁽²⁾(x) = f''(x)
  ...
  f⁽ⁿ⁾(x) = derivative of f⁽ⁿ⁻¹⁾(x)

The nth derivative is written f⁽ⁿ⁾(x) (parenthesised n, not a power). Leibniz notation carries the variable tracking:

  dⁿy/dxⁿ  or  dⁿ/dxⁿ [ f(x) ]

Higher derivatives matter in calculus for:
  • Concavity (sign of f''(x))
  • Acceleration (second derivative of position)
  • Taylor series (all derivatives at a point)
  • L'Hôpital's rule (when f(a) = g(a) = 0, compare f'(a)/g'(a))

Worked example:  f(x) = x⁴ - 2x² + 1
  f'(x)    = 4x³ - 4x
  f''(x)   = 12x² - 4
  f'''(x)  = 24x
  f⁽⁴⁾(x) = 24
  f⁽⁵⁾(x) = 0

The pattern f⁽ⁿ⁾(x) = 0 for n > degree is exactly why polynomials have finitely many nonzero derivatives.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. FUNCTION NOTATION IN INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Indefinite integrals are written with function notation:

  ∫ f(x) dx

This is a function of x. The dx indicates the variable of integration, which is essential when f has more than one variable.

Definite integrals:

  ∫ from a to b f(x) dx

This is a number the net area under the graph of f from a to b.

The Fundamental Theorem of Calculus links the two:

  If F(x) = ∫ from a to x f(t) dt,  then  F'(x) = f(x).

Here the dummy variable t is used inside the integral so it does not clash with the upper limit x. This is function-notation hygiene: reusing x for both the limit and the integration variable would be ambiguous.

Substitution in integrals is essentially the chain rule run backwards, expressed in function notation:

  ∫ f(g(x)) · g'(x) dx = ∫ f(u) du,   with u = g(x), du = g'(x) dx.

Recognising f(g(x))·g'(x) as a composition times the inner derivative is a direct application of composition notation from §5.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. FINDING THE INPUT FROM THE OUTPUT (INVERSE PROBLEMS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given an output value, function notation makes finding the input an equation:

  If f(x) = 11 and f(x) = 2x + 3, then 2x + 3 = 11  ⇒  x = 4.

This is the basis for:
  • Solving equations:       f(x) = c
  • Finding x-intercepts:    f(x) = 0
  • Finding inverse values:  f⁻¹(c) = x  ⇔  f(x) = c
  • Critical points:         f'(x) = 0
  • Newton's method:         solve f(xₙ) + f'(xₙ)(x - xₙ) = 0 for xₙ₊₁

In each case, the equation is a function-notation statement, and the algebraic steps follow.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. REAL-LIFE FUNCTION NOTATION IN CALCULUS CONTEXTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Position and motion:
    s(t)   position at time t
    v(t) = s'(t)  velocity
    a(t) = v'(t) = s''(t)  acceleration

  These are functions of time, and their prime notation is read as "velocity of position" and "acceleration of velocity."

  Cost and marginal cost:
    C(q)    total cost of producing q units
    C'(q)   marginal cost (the derivative of cost)
    Average cost:  A(q) = C(q)/q  a function formed by division.

  Population and growth rate:
    P(t)    population at time t
    P'(t)   instantaneous growth rate
    Relative growth rate:  P'(t)/P(t)

  Area and rate:
    A(r) = π r²  area of a circle as a function of radius
    A'(r) = 2π r rate of change of area with respect to radius

  In every case, function notation keeps the independent and dependent quantities distinct and makes the derivative interpretable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Function notation:          f(x) output of f at input x
  Not multiplication:         f(x) ≠ f · x
  Evaluate at a value:        f(a) substitute a for x
  Evaluate at an expression:  f(x + h) substitute x + h for x
  Composition:                (f ∘ g)(x) = f(g(x))
  Difference quotient:        [ f(x + h) - f(x) ] / h
  Derivative:                 f'(x) = lim (h→0) [ f(x + h) - f(x) ] / h
  Derivative at a point:      f'(a) differentiate, then substitute x = a
  Higher derivatives:         f''(x), f'''(x), f⁽ⁿ⁾(x)
  Leibniz notation:           dy/dx = d/dx [ f(x) ]
  Chain rule:                 (f ∘ g)'(x) = f'(g(x)) · g'(x)
  Inverse function:           f⁻¹(x), with f(f⁻¹(x)) = x
  Inverse derivative:         (f⁻¹)'(x) = 1 / f'( f⁻¹(x) )
  Limit:                      lim (x→a) f(x) = L
  Continuity:                 lim (x→a) f(x) = f(a)
  Indefinite integral:        ∫ f(x) dx
  Definite integral:          ∫ from a to b f(x) dx
  FTC:                        d/dx ∫ from a to x f(t) dt = f(x)
  Substitution:               ∫ f(g(x)) g'(x) dx = ∫ f(u) du,  u = g(x)
  Transformations:            f(x - h), a·f(x), f(-x), -f(x), f(ax)
  Motion:                     s(t), v(t) = s'(t), a(t) = v'(t)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Function notation is the grammar of calculus. It names functions, inputs, and outputs
  so precisely that operations on them limits, derivatives, compositions, integrals
  can be written unambiguously.

The four operational truths:

  1. f(x + h) means "substitute x + h," not "f times (x + h)."
       This distinction is the entry point to the difference quotient and therefore
       to the derivative itself.

  2. Prime notation names derivatives as functions:
       f'(x), f''(x), f⁽ⁿ⁾(x). Evaluating at a point gives f'(a) a number,
       not a function. Confusing the two is the most common notation error.

  3. Composition notation drives the chain rule:
       (f ∘ g)'(x) = f'(g(x)) · g'(x).
       The inner function's derivative and the outer function evaluated at the
       inner output are both essential, and function notation keeps them apart.

  4. Function notation is the language of substitution:
       In derivatives (difference quotients) and in integrals (u-substitution),
       correct substitution treating the entire input expression as a unit
       is what makes the computation valid.

Master function notation and the machinery of calculus becomes writable. Misread it, and every formula from f'(x) to ∫ f(x) dx becomes error-prone. The notation is not decoration: it is the precision that makes calculus possible.
  `,
  examples: [
    "f(x) = x + 5 ⇒ f(2) = 7 (evaluate by substitution, not multiplication)",
    "f(x + h) means substitute x + h for x; e.g., f(x) = x² ⇒ f(x + h) = x² + 2xh + h²",
    "Difference quotient for f(x) = x²: [f(x+h) - f(x)]/h = (2xh + h²)/h = 2x + h",
    "Derivative from definition: f'(x) = lim(h→0) (2x + h) = 2x",
    "Derivative from definition for f(x) = 3x - 4: [f(x+h) - f(x)]/h = 3 ⇒ f'(x) = 3",
    "f'(x) is a function; f'(a) is a number (e.g., f(x) = x², f'(x) = 2x, f'(3) = 6)",
    "Higher derivatives: f(x) = x⁴ - 2x² + 1 ⇒ f'(x) = 4x³ - 4x, f''(x) = 12x² - 4, f⁽⁴⁾(x) = 24",
    "Composition: (f ∘ g)(x) = f(g(x)); if f(x) = x² and g(x) = x + 1, f(g(x)) = (x+1)² ≠ g(f(x)) = x² + 1",
    "Chain rule: (f ∘ g)'(x) = f'(g(x)) · g'(x); e.g., h(x) = (x²+1)³ ⇒ h'(x) = 3(x²+1)²·2x = 6x(x²+1)²",
    "Inverse function: f⁻¹(x) is not 1/f(x); if f(x) = x³, f⁻¹(x) = ∛x",
    "Inverse derivative: (f⁻¹)'(x) = 1 / f'(f⁻¹(x)); for f(x) = x³, (f⁻¹)'(x) = 1/(3x^(2/3))",
    "Limit notation: lim(x→a) f(x) = L; continuity requires lim(x→a) f(x) = f(a)",
    "Transformations: f(x) = x² + 1 ⇒ f(x+1) = x² + 2x + 2, f(-x) = x² + 1, f(x-3) = x² - 6x + 10",
    "Complex substitution: g(x) = x² + 4x - 1 ⇒ g(a+2) = (a+2)² + 4(a+2) - 1 = a² + 8a + 11",
    "Solve f(x) = 11 with f(x) = 2x + 3: 2x + 3 = 11 ⇒ x = 4; this is the basis for inverse problems",
    "Indefinite integral: ∫ f(x) dx; definite integral: ∫ from a to b f(x) dx",
    "FTC with function notation: d/dx ∫ from a to x f(t) dt = f(x) (dummy variable t avoids clash with x)",
    "u-substitution: ∫ f(g(x)) g'(x) dx = ∫ f(u) du with u = g(x), du = g'(x) dx",
    "Motion notation: s(t) position, v(t) = s'(t) velocity, a(t) = v'(t) = s''(t) acceleration",
    "Marginal cost: C(q) total cost, C'(q) marginal cost, A(q) = C(q)/q average cost",
    "Newton's method uses function notation: xₙ₊₁ = xₙ - f(xₙ)/f'(xₙ)",
  ],
};

export default topic;