// filename: the-inverse-of-differentiation-calculus.ts

const topic = {
  id: "the-inverse-of-differentiation-calculus",
  title: "The Inverse of Differentiation A Calculus Perspective",
  summary:
    "Antidifferentiation is the inverse operation of differentiation: it recovers a function F from its derivative f, up to an additive constant. In calculus, this inverse relationship is the content of the Fundamental Theorem of Calculus (both parts), the reason indefinite integrals form a one-parameter family, the structure of every initial value problem and differential equation, the geometric picture of a family of curves with common slope, and the computational foundation of every integral. This treatment develops the inverse-operator viewpoint, the kernel of differentiation (the constants), the reverse power rule and its exceptions, the linearity of the inverse, the fundamental theorem as the precise inverse statement, verification by differentiation, and the transition to definite integrals.",
  details: `
Differentiation is an operator D that sends a differentiable function F to its derivative f = F'. Antidifferentiation is the reverse search: given f, find all F with F' = f. The result is written

  ∫ f(x) dx = F(x) + C,

where C is an arbitrary constant. The inverse relationship is not exact as a function-level inverse it is exact up to the kernel of D, which is the set of constant functions. This is the structural fact that governs everything in integral calculus. The expanded treatment below develops the inverse-operator viewpoint, the reverse power rule and its exceptions, the linearity of the inverse, the Fundamental Theorem as the precise inverse statement, verification by differentiation, initial value problems, and the transition to definite integrals.

  • Inverse statement:   D(F) = f  ⇔  F ∈ ∫ f(x) dx = F(x) + C.
  • Kernel of D:        the constant functions (derivative zero).
  • Reverse power rule: ∫ x^n dx = x^(n+1)/(n+1) + C,   n ≠ −1.
  • Exception:          ∫ (1/x) dx = ln|x| + C.
  • Linearity:          ∫ (αf + βg) = α∫f + β∫g.
  • Fundamental Theorem: d/dx ∫ from a to x f(t) dt = f(x); ∫ from a to b f = F(b) − F(a).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DIFFERENTIATION AS AN OPERATOR, ANTIDIFFERENTIATION AS ITS INVERSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Differentiation is a linear operator:

  D: F ↦ F'.

It takes a differentiable function and returns its derivative. Antidifferentiation is the reverse problem:

  Given f, find all F such that D(F) = f.

The solution set is written ∫ f(x) dx. It is not a single function but a family:

  ∫ f(x) dx = { F + C : C ∈ ℝ }.

The family structure is not a defect it is the exact structure of the inverse of a non-injective operator. Differentiation is not one-to-one: many functions share the same derivative. The constant functions are precisely the functions that differentiate to zero, and adding any of them to one antiderivative produces another antiderivative.

  In linear-algebra language: D is a linear map, the kernel of D is the space of
  constant functions, and the antiderivative of f is a coset of that kernel:
    ∫ f = F + ker(D) = F + ℝ.

This is the precise sense in which antidifferentiation inverts differentiation "up to a constant." The constant C is not a fudge factor; it is the one-dimensional kernel of the differentiation operator.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE KERNEL OF DIFFERENTIATION WHY +C IS UNAVOIDABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The kernel of D is the set of all functions whose derivative is zero:

  ker(D) = { F : F' = 0 }.

By the Mean Value Theorem, any function with zero derivative on an interval is constant on that interval:

  F'(x) = 0 for all x in an interval  ⇒  F(x) = C on that interval.

So the kernel of D on any interval is the one-dimensional space of constant functions. Every antiderivative of f on that interval is of the form F + C, and every function of that form is an antiderivative.

  Example f(x) = 2x:
    An antiderivative is F(x) = x².
    The kernel adds constants, so the general antiderivative is x² + C.
    Every function of the form x² + C has derivative 2x, and every function
    with derivative 2x is of the form x² + C.

  The one-directional implications:
    F' = f  ⇒  (F + C)' = f  for every constant C.  (The family is contained.)
    G' = f  ⇒  (G − F)' = 0  ⇒  G − F = C  ⇒  G = F + C.  (The family exhausts.)

The second implication that every antiderivative is of the form F + C is where the Mean Value Theorem enters. It is what makes "F + C" the complete general solution rather than just one particular family.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE REVERSE POWER RULE DERIVATION AND STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The reverse power rule is the inverse of the differentiation power rule:

  D(x^(n+1)/(n+1)) = x^n     for n ≠ −1,
  ⇒  ∫ x^n dx = x^(n+1)/(n+1) + C,   n ≠ −1.

The derivation is a single differentiation:

  d/dx [ x^(n+1)/(n+1) ] = (n+1)/(n+1) · x^n = x^n.

The exclusion n = −1 is structural: the formula would divide by zero. The exceptional case is handled by the logarithm (§4).

The structure of the rule:

  • Exponentiation is raised by one.
  • The result is divided by the new exponent.
  • A constant C is added.

This mirrors the structure of the differentiation rule (exponent multiplied out, exponent reduced by one), but the operations are reversed. The rule is exact for all real exponents except −1 integer, rational, and irrational as long as the expression is defined.

Examples:

  ∫ x^4 dx = x^5/5 + C
  ∫ x^7 dx = x^8/8 + C
  ∫ x dx = x^2/2 + C
  ∫ 1 dx = x + C                   (n = 0)
  ∫ x^(−2) dx = x^(−1)/(−1) + C = −1/x + C
  ∫ x^(−3) dx = −1/(2x²) + C
  ∫ x^(1/2) dx = (2/3)x^(3/2) + C
  ∫ x^(−1/2) dx = 2√x + C
  ∫ x^(2/3) dx = (3/5)x^(5/3) + C

Verification of each example is a one-line differentiation check. This is the standard verification habit (§9).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE EXCEPTION n = −1 AND THE ROLE OF THE LOGARITHM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The reverse power rule fails at n = −1 because the formula would divide by zero. The antiderivative of 1/x is the natural logarithm:

  ∫ (1/x) dx = ln|x| + C.

Why the logarithm appears: it is the unique function whose derivative is 1/x. The formula for the derivative of ln|x| is

  d/dx [ ln|x| ] = 1/x      for x ≠ 0.

The absolute value is essential it makes the antiderivative valid on both intervals x > 0 and x < 0:

  For x > 0:  ln|x| = ln x,  d/dx(ln x) = 1/x.
  For x < 0:  ln|x| = ln(−x),  d/dx(ln(−x)) = (1/(−x))·(−1) = 1/x.

The n = −1 case is the boundary of the power rule the exponent that produces a transcendental antiderivative rather than a power. It is the source of:

  • The partial-fraction decomposition of rational functions: every linear factor
    (x − a) in the denominator contributes a ln|x − a| term.
  • The integral ∫ dx/(ax + b) = (1/a) ln|ax + b| + C.
  • The appearance of logarithms in every solution of dy/dx = 1/x.
  • The logarithmic connection to exponential growth: ln is the inverse of exp.

  Worked example ∫ from 1 to e of (1/x) dx:
    Antiderivative: ln|x|.
    ln(e) − ln(1) = 1 − 0 = 1.
    The area under 1/x from 1 to e is exactly 1 a famous result.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. LINEARITY OF THE INVERSE OPERATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Differentiation is linear: D(αF + βG) = αD(F) + βD(G). The inverse operation inherits the same linearity:

  ∫ (α f(x) + β g(x)) dx = α ∫ f(x) dx + β ∫ g(x) dx.

The linearity is what makes term-by-term antidifferentiation valid. Combined with the reverse power rule, it covers every polynomial.

Examples:

  ∫ (x^3 + 4x^2 + 5x) dx = x^4/4 + 4x^3/3 + 5x^2/2 + C.

  ∫ (5x^4 − 3x^2) dx = x^5 − x^3 + C.

  ∫ (3x^2 + 4x − 5) dx = x^3 + 2x^2 − 5x + C.

  ∫ (6x^5 − 4x^3 + 7x − 2) dx = x^6 − x^4 + (7/2)x^2 − 2x + C.

  ∫ 7x^4 dx = (7/5)x^5 + C.

A single C is added at the end of the entire sum, not one per term. This is because the sum of several arbitrary constants is itself an arbitrary constant the kernel is one-dimensional, regardless of how many terms are integrated.

Linearity also extends to the integral of a difference and to constant multiples:

  ∫ (f − g) dx = ∫ f dx − ∫ g dx,
  ∫ (c·f) dx = c·∫ f dx.

These are the exact reverses of the differentiation rules (f − g)' = f' − g' and (cf)' = c·f'. The linearity of the inverse is the linearity of the forward operator, inherited through the inversion (on the level of the cosets F + ker D).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE FUNDAMENTAL THEOREM OF CALCULUS THE PRECISE INVERSE STATEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse relationship is made precise by the Fundamental Theorem of Calculus, in two parts:

  FTC Part 1:  If f is continuous on [a, b] and F(x) = ∫ from a to x f(t) dt,
               then F'(x) = f(x) on (a, b).

  FTC Part 2:  If f is continuous on [a, b] and F is any antiderivative of f,
               then ∫ from a to b f(x) dx = F(b) − F(a).

Part 1 says that the accumulation function is an antiderivative. It is the precise statement that "every continuous function has an antiderivative" and it is constructive: the antiderivative is the definite integral with variable upper limit.

Part 2 says that any antiderivative evaluates the definite integral. It is the precise statement that the integral of f from a to b is the net change in an antiderivative. The constant C cancels in the subtraction:

  [F(b) + C] − [F(a) + C] = F(b) − F(a).

Together, the two parts say:

  • The derivative of the accumulation of f is f.
  • The accumulation of f over [a, b] is the net change in any antiderivative.

These are the two halves of the inverse relationship, made precise at the level of functions, limits, and definite integrals. FTC Part 1 and Part 2 together constitute the most important theorem in calculus, and they are the reason antidifferentiation is central to the subject.

Worked example Part 2 in action:

  ∫ from 1 to 3 x^2 dx = [x^3/3] from 1 to 3 = 27/3 − 1/3 = 26/3.

  ∫ from 0 to π/2 cos x dx = [sin x] from 0 to π/2 = 1 − 0 = 1.

  ∫ from 1 to e (1/x) dx = [ln|x|] from 1 to e = 1 − 0 = 1.

  ∫ from 0 to 1 e^x dx = [e^x] from 0 to 1 = e − 1.

Each is an antiderivative evaluated at the endpoints. The constant C is not written because it cancels.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE STANDARD ANTIDERIVATIVE TABLE THE INVERSE OF THE DERIVATIVE TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The antiderivative table is the derivative table read backwards, with a constant added:

  f(x)              F(x) = ∫ f(x) dx
  ───────────────   ─────────────────────────────
  x^n (n ≠ −1)      x^(n+1)/(n+1) + C
  1/x               ln|x| + C
  e^x               e^x + C
  e^(kx)            (1/k)e^(kx) + C
  a^x               a^x/ln a + C
  sin x             −cos x + C
  cos x             sin x + C
  sec² x            tan x + C
  csc² x            −cot x + C
  sec x tan x       sec x + C
  csc x cot x       −csc x + C
  tan x             −ln|cos x| + C = ln|sec x| + C
  cot x             ln|sin x| + C
  sec x             ln|sec x + tan x| + C
  csc x             −ln|csc x + cot x| + C

Every entry is verified by differentiating the right-hand side. The derivative of each right-hand side is the corresponding left-hand side this is the inverse relationship, entry by entry.

  Example verifications:
    d/dx (x^(n+1)/(n+1)) = x^n.  ✔
    d/dx (ln|x|) = 1/x.  ✔
    d/dx (e^x) = e^x.  ✔
    d/dx ((1/k)e^(kx)) = e^(kx).  ✔
    d/dx (−cos x) = sin x.  ✔
    d/dx (sin x) = cos x.  ✔
    d/dx (tan x) = sec² x.  ✔
    d/dx (−ln|cos x|) = tan x.  ✔

This table is the complete toolkit for elementary antidifferentiation. Every advanced technique substitution, integration by parts, partial fractions, trigonometric substitution reduces a complicated integral to one or more entries from this table.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. INITIAL VALUE PROBLEMS FIXING THE CONSTANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general antiderivative contains an arbitrary constant C. To obtain a unique solution, an initial condition is required:

  y(x₀) = y₀.

The workflow:

  Step 1 Find the general antiderivative: F(x) + C.
  Step 2 Substitute (x₀, y₀) to form an equation in C.
  Step 3 Solve for C.
  Step 4 Write the particular solution.
  Step 5 Verify: differentiate the result and check the initial condition.

Worked examples:

  f'(x) = 6x,  f(2) = 10:
    f(x) = 3x^2 + C.
    10 = 3(4) + C = 12 + C  ⇒  C = −2.
    f(x) = 3x^2 − 2.
    Verify: f'(x) = 6x.  ✔  f(2) = 12 − 2 = 10.  ✔

  f'(x) = 6x + 4,  f(1) = 8:
    f(x) = 3x^2 + 4x + C.
    8 = 3 + 4 + C = 7 + C  ⇒  C = 1.
    f(x) = 3x^2 + 4x + 1.

  dy/dx = x^2 + 1,  y(0) = 3:
    y = x^3/3 + x + C.
    3 = 0 + 0 + C  ⇒  C = 3.
    y = x^3/3 + x + 3.

  dy/dx = e^x + cos x,  y(0) = 2:
    y = e^x + sin x + C.
    2 = 1 + 0 + C  ⇒  C = 1.
    y = e^x + sin x + 1.

Every initial value problem has this structure. The constant C is not arbitrary once the initial condition is given; it is the value determined by the initial state. The general solution is a one-parameter family; the initial condition selects one member.

In physical applications, the initial condition is the state at time t = 0 (initial position, initial velocity, initial population, initial cost). In geometric applications, the initial condition is a point through which the curve passes. In either case, the initial condition fixes C and makes the solution unique.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. VERIFICATION BY DIFFERENTIATION THE INVERSE RELATIONSHIP IN ACTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every antiderivative should be verified by differentiating the result. If

  d/dx [F(x) + C] = f(x),

then the antiderivative is correct. The verification is the *use* of the inverse relationship: it is the forward operation checking the backward operation.

Examples:

  ∫ 2x dx = x^2 + C
    d/dx(x^2) = 2x.  ✔

  ∫ x^3 dx = x^4/4 + C
    d/dx(x^4/4) = x^3.  ✔

  ∫ (1/x) dx = ln|x| + C
    d/dx(ln|x|) = 1/x.  ✔

  ∫ e^(2x) dx = (1/2)e^(2x) + C
    d/dx((1/2)e^(2x)) = e^(2x).  ✔

  ∫ sin x dx = −cos x + C
    d/dx(−cos x) = sin x.  ✔

  ∫ (4x^3 + 2x) dx = x^4 + x^2 + C
    d/dx(x^4 + x^2) = 4x^3 + 2x.  ✔

Verification catches every common error: missing sign, wrong factor, wrong exponent, missing reciprocal in exponential, the n = −1 exception, and forgotten C. It is the single most reliable habit in antidifferentiation, and it is the operational form of the inverse relationship.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. GEOMETRIC INTERPRETATION THE FAMILY OF CURVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The family of antiderivatives F(x) + C has a geometric meaning: it is the family of curves obtained by translating the graph of F vertically. All members of the family have the same slope at every x, because their derivatives are the same:

  For every x,  (F(x) + C)' = F'(x) = f(x).

  The constant C shifts the graph vertically, not horizontally. The slope at each x
  is unchanged.

Examples:

  f(x) = 2x:
    The antiderivatives are F(x) = x^2 + C a family of parabolas opening
    upward, all with the same slope 2x at corresponding x-values.

  f(x) = sin x:
    The antiderivatives are F(x) = −cos x + C a family of vertically shifted
    cosine-like curves, all with slope sin x.

  f(x) = e^x:
    The antiderivatives are F(x) = e^x + C a family of vertically shifted
    exponentials, all with slope e^x.

The geometric picture has a differential-equation interpretation: the equation dy/dx = f(x) defines a *slope field* at each point (x, y), the slope is f(x) (independent of y). The antiderivatives are the solution curves of this slope field, and they are all vertical translates of one another. Choosing an initial condition y(x₀) = y₀ selects one solution curve through the point (x₀, y₀).

  Example dy/dx = x²:
    Slope field: at each x, the slope is x², the same at every y.
    Solution curves: y = x³/3 + C a one-parameter family of cubics, each
    a vertical translate of the others.

This is the geometric content of the +C: the derivative f determines the *shape* of the family, and the initial condition determines the *position* of one member within the family.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. INDEFINITE VERSUS DEFINITE INTEGRALS THE FAMILY VERSUS THE NUMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse of differentiation produces an indefinite integral a family of functions:

  ∫ f(x) dx = F(x) + C   (indefinite integral).

The definite integral the accumulation of f over an interval produces a number:

  ∫ from a to b f(x) dx = F(b) − F(a)   (definite integral).

The connection:

  • The indefinite integral is the general antiderivative, a family.
  • The definite integral is the net change in any member of that family between
    a and b. The constant C cancels in the subtraction, so the definite integral
    is independent of which antiderivative is used.
  • The Fundamental Theorem of Calculus Part 2 is the precise statement of this
    connection.

  Example indefinite: ∫ 2x dx = x² + C.
  Example definite: ∫ from 1 to 3 2x dx = [x²] from 1 to 3 = 9 − 1 = 8.
  The constant C is not written in the definite case because it cancels.

The indefinite integral is the building block; the definite integral is the application. Together they constitute the content of integral calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. ANTIDIFFERENTIATION AND DIFFERENTIAL EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest first-order differential equation is solved directly by antidifferentiation:

  dy/dx = f(x)   ⇒   y = ∫ f(x) dx = F(x) + C.

This is the general solution of the differential equation. The one-parameter family of solutions is exactly the family of antiderivatives.

Examples:

  dy/dx = 2x        ⇒  y = x² + C
  dy/dx = cos x     ⇒  y = sin x + C
  dy/dx = e^x       ⇒  y = e^x + C
  dy/dx = 1/x       ⇒  y = ln|x| + C
  dy/dx = x² + 1    ⇒  y = x³/3 + x + C

More complex differential equations separable, linear, second-order require additional techniques, but the final step of any solution is an antidifferentiation. The general solution of an n-th order linear differential equation contains n arbitrary constants (one per antidifferentiation), and n initial conditions are required to determine them.

  Example second-order equation y'' = 6x:
    y' = ∫ 6x dx = 3x² + C₁.
    y = ∫ (3x² + C₁) dx = x³ + C₁ x + C₂.
    Two constants, two initial conditions required.

The number of integration constants equals the order of the equation. This is the structural reason initial value problems for higher-order equations require more initial data.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. ANTIDIFFERENTIATION IN MOTION AND APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Antidifferentiation is the standard tool for recovering a quantity from its rate of change:

  Velocity from acceleration:   v(t) = ∫ a(t) dt + C₁
  Position from velocity:       s(t) = ∫ v(t) dt + C₂
  Total cost from marginal:     C(x) = ∫ MC(x) dx + C
  Total revenue from marginal:  R(x) = ∫ MR(x) dx + C
  Population from growth rate:  P(t) = ∫ r(t) dt + C
  Quantity from rate:           Q(t) = ∫ r(t) dt + C

Each application is an antidifferentiation with an initial condition that determines the constant.

  Example motion under constant acceleration:
    a(t) = −g.
    v(t) = −gt + v₀.
    s(t) = −(g/2)t² + v₀ t + s₀.
    The constants v₀ and s₀ are the initial velocity and initial position.

  Example motion under linear acceleration:
    a(t) = 6t.
    v(t) = 3t² + C₁,  v(0) = 2 ⇒ C₁ = 2 ⇒ v(t) = 3t² + 2.
    s(t) = t³ + 2t + C₂,  s(0) = 0 ⇒ C₂ = 0 ⇒ s(t) = t³ + 2t.

  Example marginal cost:
    C'(x) = 3x² − 12x + 10,  C(0) = 500.
    C(x) = x³ − 6x² + 10x + 500.
    The constant 500 is the fixed cost the economic interpretation of C.

The pattern is uniform: every application is an antiderivative plus an initial condition. The initial condition has a physical, economic, or geometric meaning, and that meaning is the value of the constant.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. HOW THE INVERSE RELATIONSHIP STRUCTURES THE NEXT TOPICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse of differentiation is the entry point to all of integral calculus:

  • Indefinite integrals: the family of antiderivatives. This topic.
  • Integration by substitution: the reverse of the chain rule
    (∫ f(g(x))g'(x) dx = ∫ f(u) du).
  • Integration by parts: the reverse of the product rule
    (∫ u dv = uv − ∫ v du).
  • Partial fractions: the reverse of combining rational functions.
  • Trigonometric integrals: the reverse of trigonometric differentiation.
  • Definite integrals: the net change in an antiderivative.
  • The Fundamental Theorem of Calculus: the precise inverse statement.
  • Applications: areas, volumes, arc length, work, averages, and every
    "accumulated quantity" problem.

Every one of these topics is an elaboration of the same inverse relationship. The derivative rules (power, product, quotient, chain) become the integration techniques (reverse power, parts, partial fractions, substitution). The fundamental theorem becomes the computational tool. The applications become the interpretations of the antiderivative in physical, geometric, and economic contexts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting +C.
    ∫ 2x dx = x² + C, not x². The constant is the kernel of differentiation;
    omitting it gives only one member of the family.

  Mistake 2: Applying the power rule at n = −1.
    ∫ (1/x) dx = ln|x| + C, not x^0/0. The formula x^(n+1)/(n+1) is undefined
    at n = −1.

  Mistake 3: Forgetting to add 1 to the exponent.
    ∫ x^4 dx = x^5/5 + C, not x^4/4 + C.

  Mistake 4: Forgetting to divide by the new exponent.
    ∫ x^5 dx = x^6/6 + C, not x^6 + C.

  Mistake 5: Wrong sign for ∫ sin x dx.
    ∫ sin x dx = −cos x + C, not +cos x + C. Verify: d/dx(−cos x) = sin x.

  Mistake 6: Forgetting the 1/k factor for e^(kx) and sin(kx).
    ∫ e^(2x) dx = (1/2)e^(2x) + C, not e^(2x) + C.
    ∫ sin(3x) dx = −(1/3)cos(3x) + C.

  Mistake 7: Adding C to each term of a sum.
    ∫ (x^2 + x) dx = x^3/3 + x^2/2 + C (one C at the end).

  Mistake 8: Using ln x instead of ln|x|.
    ∫ (1/x) dx = ln|x| + C is valid for all x ≠ 0; ln x + C is only valid for
    x > 0.

  Mistake 9: Skipping verification.
    Always differentiate the result. This is the operational form of the
    inverse relationship.

  Mistake 10: Adding C to a definite integral.
    ∫ from a to b f(x) dx = F(b) − F(a) is a number; C cancels in the
    subtraction and should not appear in the answer.

  Mistake 11: Treating a product or quotient as separable.
    ∫ [f(x)·g(x)] dx ≠ ∫ f dx · ∫ g dx. Only linearity (sum/difference)
    allows splitting.

  Mistake 12: Confusing indefinite and definite integrals.
    Indefinite: a family of functions, includes +C.
    Definite: a number, does not include +C.

  Mistake 13: Forgetting the initial condition in an IVP.
    Without y(x₀) = y₀, the constant C remains undetermined.

  Mistake 14: Misinterpreting the constant in an applied problem.
    In motion, C is initial position or velocity. In cost, C is fixed cost.
    In growth, C is initial population. The constant has a meaning.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  INVERSE RELATIONSHIP
    D(F) = f  ⇔  F ∈ ∫ f(x) dx = F(x) + C.
    d/dx ∫ f(x) dx = f(x).
    ∫ [F'(x)] dx = F(x) + C.

  KERNEL
    ker(D) = { constant functions }.
    ∫ f = F + ker(D) = F + C.

  REVERSE POWER RULE
    ∫ x^n dx = x^(n+1)/(n+1) + C,   n ≠ −1.

  EXCEPTION
    ∫ (1/x) dx = ln|x| + C.

  LINEARITY
    ∫ (αf + βg) dx = α∫f dx + β∫g dx.
    ∫ (f + g) dx = ∫f dx + ∫g dx.
    ∫ (f − g) dx = ∫f dx − ∫g dx.
    ∫ (c·f) dx = c·∫f dx.

  STANDARD ANTIDERIVATIVES
    ∫ x^n dx        = x^(n+1)/(n+1) + C,   n ≠ −1
    ∫ 1/x dx        = ln|x| + C
    ∫ e^x dx        = e^x + C
    ∫ e^(kx) dx     = (1/k)e^(kx) + C
    ∫ a^x dx        = a^x/ln a + C
    ∫ sin x dx      = −cos x + C
    ∫ cos x dx      = sin x + C
    ∫ sec² x dx     = tan x + C
    ∫ csc² x dx     = −cot x + C
    ∫ tan x dx      = −ln|cos x| + C
    ∫ cot x dx      = ln|sin x| + C
    ∫ sec x dx      = ln|sec x + tan x| + C
    ∫ csc x dx      = −ln|csc x + cot x| + C

  INITIAL VALUE PROBLEM
    Step 1: general solution F(x) + C.
    Step 2: substitute (x₀, y₀) to find C.
    Step 3: write the particular solution.
    Step 4: verify by differentiation.

  FUNDAMENTAL THEOREM OF CALCULUS
    Part 1: F(x) = ∫ from a to x f(t) dt  ⇒  F'(x) = f(x).
    Part 2: ∫ from a to b f(x) dx = F(b) − F(a),   F' = f.

  INDEFINITE VS. DEFINITE
    Indefinite: a family of functions (with C).
    Definite: a number (F(b) − F(a), C cancels).

  GEOMETRIC INTERPRETATION
    Antiderivatives are vertical translates of one another.
    All members of the family have the same slope at every x.
    The constant shifts the graph vertically, not horizontally.

  APPLICATIONS
    Velocity from acceleration, position from velocity.
    Total cost from marginal cost, revenue from marginal revenue.
    Population from growth rate, quantity from rate.
    Every "accumulated quantity" problem.

  COMMON MISTAKES
    Missing +C, wrong sign, wrong exponent, n = −1 case, forgetting 1/k,
    using ln x instead of ln|x|, skipping verification, adding C to a
    definite integral, splitting products/quotients, confusing indefinite
    and definite integrals, forgetting initial conditions, misinterpreting C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Antidifferentiation is the inverse of differentiation, defined up to the
  one-dimensional kernel of the differentiation operator. The result is a
  one-parameter family F + C, and an initial condition selects the particular
  solution. This inverse relationship is the content of the Fundamental Theorem
  of Calculus and the computational foundation of every integral.

The five operational truths:

  1. The inverse is exact up to a constant.
       Differentiation destroys the constant information; antidifferentiation
       recovers the function up to that lost information. The kernel of D is
       the constants, and the antiderivative family F + C is the coset of that
       kernel. The +C is not a fudge factor it is the exact structure of
       the inverse.

  2. The reverse power rule is the inverse of the differentiation power rule.
       ∫ x^n dx = x^(n+1)/(n+1) + C for n ≠ −1. The exception n = −1 produces
       the logarithm, and the logarithm is the boundary of the power rule and
       the gateway to integration of rational functions.

  3. The inverse operation is linear.
       ∫ (αf + βg) = α∫f + β∫g. Linearity makes term-by-term antidifferentiation
       valid, covers every polynomial, and mirrors the linearity of the
       differentiation operator.

  4. The Fundamental Theorem of Calculus makes the inverse precise.
       Part 1: the accumulation function is an antiderivative.
       Part 2: the definite integral is the net change in any antiderivative.
       Together they are the inverse relationship at the level of functions,
       limits, and definite integrals.

  5. Initial conditions fix the constant.
       The general solution F + C is a one-parameter family; an initial
       condition y(x₀) = y₀ selects the particular solution. Every applied
       problem motion, cost, growth, differential equations is an
       initial value problem, and every initial condition has a physical,
       economic, or geometric meaning.

The inverse of differentiation is the entry point to integral calculus. Every
integration technique (substitution, parts, partial fractions, trigonometric
substitution) is a reverse of a differentiation rule; every definite integral is
an antiderivative evaluated at the endpoints; every differential equation is an
antiderivative plus initial conditions. Master the inverse relationship, and the
rest of integral calculus becomes a systematic elaboration of the same idea:
differentiation destroys information (the constant), and antidifferentiation
recovers everything except that information, which must be supplied separately
by an initial condition.
  `,
  examples: [
    "Differentiation: x^3 → 3x^2; antidifferentiation: 3x^2 → x^3 + C",
    "∫ 3x^2 dx = x^3 + C",
    "∫ x^4 dx = x^5/5 + C (reverse power rule)",
    "∫ x^7 dx = x^8/8 + C",
    "∫ x^(-2) dx = -1/x + C",
    "∫ x^(1/2) dx = (2/3)x^(3/2) + C",
    "∫ x^(-1/2) dx = 2√x + C",
    "∫ (1/x) dx = ln|x| + C (n = -1 exception; absolute value extends to x < 0)",
    "∫ 5x^3 dx = (5/4)x^4 + C (constant multiple rule)",
    "∫ (x^3 + x^2 + 2x) dx = x^4/4 + x^3/3 + x^2 + C (sum rule)",
    "∫ (6x^2 - 4x) dx = 2x^3 - 2x^2 + C (difference rule)",
    "∫ (6x^5 - 4x^3 + 7x - 2) dx = x^6 - x^4 + (7/2)x^2 - 2x + C (polynomial)",
    "∫ e^x dx = e^x + C",
    "∫ e^(2x) dx = (1/2)e^(2x) + C",
    "∫ sin x dx = -cos x + C",
    "∫ cos x dx = sin x + C",
    "∫ sec^2 x dx = tan x + C",
    "∫ tan x dx = -ln|cos x| + C = ln|sec x| + C",
    "∫ sec x dx = ln|sec x + tan x| + C",
    "Verification: d/dx(x^4/4) = x^3 confirms ∫ x^3 dx = x^4/4 + C",
    "Verification: d/dx(-cos x) = sin x confirms ∫ sin x dx = -cos x + C",
    "Verification: d/dx((1/2)e^(2x)) = e^(2x) confirms ∫ e^(2x) dx = (1/2)e^(2x) + C",
    "Verification: d/dx(ln|x|) = 1/x confirms ∫ (1/x) dx = ln|x| + C",
    "Kernel of differentiation: d/dx(x^2) = d/dx(x^2 + 5) = d/dx(x^2 - 100) = 2x, so the family is x^2 + C",
    "Initial value problem: f'(x) = 6x, f(2) = 10 ⇒ f(x) = 3x^2 + C; 10 = 12 + C ⇒ C = -2 ⇒ f(x) = 3x^2 - 2",
    "Initial value problem: f'(x) = 6x + 4, f(1) = 8 ⇒ f(x) = 3x^2 + 4x + 1",
    "Initial value problem: dy/dx = x^2 + 1, y(0) = 3 ⇒ y = x^3/3 + x + 3",
    "Initial value problem: dy/dx = e^x + cos x, y(0) = 2 ⇒ y = e^x + sin x + 1",
    "Second-order: y'' = 6x ⇒ y' = 3x^2 + C1, y = x^3 + C1*x + C2 (two constants, two initial conditions)",
    "Motion: a(t) = -g ⇒ v(t) = -gt + v0, s(t) = -(g/2)t^2 + v0*t + s0",
    "Motion: a(t) = 6t, v(0) = 2, s(0) = 0 ⇒ v(t) = 3t^2 + 2, s(t) = t^3 + 2t",
    "Marginal cost: C'(x) = 3x^2 - 12x + 10, C(0) = 500 ⇒ C(x) = x^3 - 6x^2 + 10x + 500 (fixed cost = constant)",
    "FTC Part 2: ∫ from 1 to 3 x^2 dx = [x^3/3] from 1 to 3 = 27/3 - 1/3 = 26/3",
    "FTC Part 2: ∫ from 0 to π/2 cos x dx = [sin x] from 0 to π/2 = 1",
    "FTC Part 2: ∫ from 1 to e (1/x) dx = [ln|x|] from 1 to e = 1",
    "FTC Part 2: ∫ from 0 to 1 e^x dx = [e^x] from 0 to 1 = e - 1",
    "Indefinite vs definite: ∫ 2x dx = x^2 + C (family) vs ∫ from 1 to 3 2x dx = 8 (number)",
    "Geometric interpretation: antiderivatives of 2x are x^2 + C a family of parabolas with the same slope 2x at every x",
    "Slope field: dy/dx = x^2 defines a slope field; solution curves are y = x^3/3 + C, all vertical translates of one another",
    "Common error: ∫ sin x dx ≠ cos x + C; correct is -cos x + C",
    "Common error: ∫ (1/x) dx cannot use power rule; correct is ln|x| + C",
    "Common error: ∫ x^4 dx ≠ x^4/4 + C; correct is x^5/5 + C (must add 1 to the exponent)",
    "Common error: ∫ e^(2x) dx ≠ e^(2x) + C; correct is (1/2)e^(2x) + C",
    "Common error: adding C to a definite integral; the constant cancels in F(b) - F(a)",
    "Common error: ∫ [f(x)·g(x)] dx ≠ ∫ f dx · ∫ g dx; products cannot be split by linearity",
    "Common error: forgetting the second constant in a second-order equation; y'' = 6x requires two initial conditions",
  ],
};

export default topic;