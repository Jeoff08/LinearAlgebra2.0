// filename: antiderivatives-calculus.ts

const topic = {
  id: "antiderivatives-calculus",
  title: "Antiderivatives A Calculus Perspective",
  summary:
    "An antiderivative of f is a function F with F' = f. The indefinite integral ∫f(x)dx = F(x) + C represents the entire family of antiderivatives. In calculus, antiderivatives are the reverse of differentiation, the content of the Fundamental Theorem of Calculus (Part 2), the solution method for initial value problems and differential equations, the source of the motion hierarchy (acceleration → velocity → position), the basis for computing definite integrals, and the foundation of every integration technique (substitution, parts, partial fractions). This treatment develops the reverse power rule, the constant-of-integration family, the standard antiderivative table, initial value problems, and the connection to the definite integral.",
  details: `
An antiderivative of a function f is a function F whose derivative is f:

  F'(x) = f(x).

The indefinite integral notation

  ∫ f(x) dx = F(x) + C

denotes the entire family of antiderivatives, where C is an arbitrary constant. In calculus, antiderivatives are not merely the reverse of differentiation they are the objects that make the Fundamental Theorem of Calculus work, that solve initial value problems and differential equations, that recover position from velocity and velocity from acceleration, and that provide the antiderivative needed to evaluate every definite integral. This expanded treatment traces the concept from the reverse power rule to its role in the FTC and its applications.

  • Core definition:  F'(x) = f(x)  ⇔  ∫ f(x) dx = F(x) + C.
  • Reverse power:    ∫ x^n dx = x^(n+1)/(n+1) + C,   n ≠ −1.
  • Special case:     ∫ (1/x) dx = ln|x| + C.
  • FTC Part 2:       ∫ from a to b f(x) dx = F(b) − F(a),  where F' = f.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DEFINITION AND THE INVERSE RELATIONSHIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Differentiation maps a function to its rate of change. Antidifferentiation reverses this map:

  Differentiation:       F  →  F'
  Antidifferentiation:   f  →  F   such that  F' = f.

The two operations are inverses in the following precise sense:

  d/dx [ ∫ f(x) dx ] = f(x)                (differentiating an antiderivative recovers f)
  ∫ [ d/dx F(x) ] dx = F(x) + C            (integrating a derivative recovers F, up to a constant)

The second identity is where the constant C enters: differentiation destroys additive constants, so antidifferentiation can only recover the original function up to an unknown additive constant. This is not a defect it is the structure of the inverse relationship, and it is exactly what makes initial value problems solvable (the constant is determined by an extra condition).

In calculus, the inverse relationship is the content of the Fundamental Theorem of Calculus:

  Part 1:  If F(x) = ∫ from a to x f(t) dt, then F'(x) = f(x).
  Part 2:  If F' = f, then ∫ from a to b f(x) dx = F(b) − F(a).

Part 1 says that the accumulation function is an antiderivative. Part 2 says that every antiderivative can be used to compute a definite integral. Both parts rest on the definition of the antiderivative as the inverse of differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY THE CONSTANT OF INTEGRATION IS ESSENTIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Since the derivative of any constant is zero, every antiderivative comes in an infinite family:

  If F'(x) = f(x), then (F(x) + C)' = F'(x) + 0 = f(x), for every constant C.

So all functions of the form F(x) + C are antiderivatives of f. The indefinite integral denotes this entire family:

  ∫ f(x) dx = F(x) + C,   C ∈ ℝ.

Geometrically, the family consists of vertical translations of one another. Every member has the same derivative at every x the same slope, the same tangent lines but different y-intercepts. The constant C selects one specific member of the family.

Example the antiderivatives of 2x:

  F(x) = x²       gives F'(x) = 2x
  F(x) = x² + 5   gives F'(x) = 2x
  F(x) = x² − 10  gives F'(x) = 2x
  F(x) = x² + C   gives F'(x) = 2x   for every C

  So ∫ 2x dx = x² + C.

Why the constant matters in calculus:

  • Definite integrals cancel it out: ∫ from a to b f(x) dx = [F(b) + C] − [F(a) + C] = F(b) − F(a). The C disappears, which is why any antiderivative can be used for a definite integral.

  • Initial value problems determine it: if we know F(x₀) = y₀, we can solve for C. This is how position is recovered from velocity when the initial position is known.

  • Differential equations produce a family of solutions: y' = f(x) has the general solution y = F(x) + C, and the particular solution is selected by an initial condition.

Omitting the +C on an indefinite integral is not a minor slip it is the difference between one antiderivative and the general family, and it makes initial value problems unsolvable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE REVERSE POWER RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The reverse of the differentiation power rule:

  d/dx (x^(n+1)/(n+1)) = x^n     for n ≠ −1.

Therefore:

  ∫ x^n dx = x^(n+1)/(n+1) + C,   n ≠ −1.

The procedure: add 1 to the exponent, divide by the new exponent, add C. This is the exact reverse of the differentiation rule (multiply by the exponent, subtract 1 from the exponent).

Examples:

  ∫ x^4 dx  = x^5/5 + C
  ∫ x^7 dx  = x^8/8 + C
  ∫ x^1 dx  = x^2/2 + C
  ∫ x^0 dx  = x^1/1 + C = x + C         (the antiderivative of the constant 1)
  ∫ x^(−2) dx = x^(−1)/(−1) + C = −1/x + C
  ∫ x^(−3) dx = x^(−2)/(−2) + C = −1/(2x²) + C
  ∫ x^(1/2) dx = x^(3/2)/(3/2) + C = (2/3)x^(3/2) + C
  ∫ x^(−1/2) dx = x^(1/2)/(1/2) + C = 2√x + C
  ∫ x^(2/3) dx = x^(5/3)/(5/3) + C = (3/5)x^(5/3) + C

The rule works for every real exponent except n = −1. The reason n = −1 is excluded is that the formula would give x^0/0, which is undefined the exponent after adding 1 becomes 0, and division by zero is not allowed. The n = −1 case requires a separate antiderivative formula (§4).

Verification by differentiation always check:

  d/dx [ x^5/5 + C ] = 5x^4/5 = x^4.    ✔
  d/dx [ (2/3)x^(3/2) + C ] = (2/3)(3/2)x^(1/2) = x^(1/2) = √x.    ✔

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE EXCEPTIONAL CASE 1/x AND ln|x|
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The power rule fails for n = −1 because the formula would divide by zero. The antiderivative of 1/x is the natural logarithm:

  ∫ (1/x) dx = ln|x| + C.

Why the absolute value is essential:

  For x > 0:  ln|x| = ln x, and d/dx(ln x) = 1/x. ✔
  For x < 0:  ln|x| = ln(−x), and by the chain rule,
              d/dx(ln(−x)) = (1/(−x))·(−1) = 1/x. ✔

So ln|x| is the antiderivative of 1/x on both sides of 0, wherever the integrand is defined (x ≠ 0). Without the absolute value, ln x would only be an antiderivative for x > 0.

The significance of ln|x| in calculus:

  • It is the boundary case of the power rule the unique exponent that produces a logarithm instead of a power.

  • It is the first antiderivative that is not an elementary algebraic function, showing that the antiderivative of a rational function can require a transcendental function.

  • It is the foundation of integration of rational functions by partial fractions: every linear factor (x − a) in the denominator contributes a ln|x − a| term.

  • It is the standard example in the integration of 1/(ax + b): ∫ dx/(ax+b) = (1/a) ln|ax + b| + C.

Worked example ∫ from 1 to e of (1/x) dx:
  Antiderivative: ln|x|.
  Evaluate: [ln|x|] from 1 to e = ln(e) − ln(1) = 1 − 0 = 1.
  So the area under 1/x from 1 to e is exactly 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. LINEARITY CONSTANT MULTIPLE, SUM, AND DIFFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The indefinite integral is linear, inherited from the linearity of the derivative:

  Constant multiple:  ∫ c·f(x) dx = c·∫ f(x) dx
  Sum:                ∫ [f(x) + g(x)] dx = ∫ f(x) dx + ∫ g(x) dx
  Difference:         ∫ [f(x) − g(x)] dx = ∫ f(x) dx − ∫ g(x) dx

The combined linearity statement:

  ∫ [α f(x) + β g(x)] dx = α ∫ f(x) dx + β ∫ g(x) dx,   for any constants α, β.

This linearity is the exact reverse of the linearity of differentiation:

  (αF + βG)' = αF' + βG'.

So the two operations differentiation and antidifferentiation are linear in the same sense, and they are inverse to each other on the level of linear combinations.

Examples:

  ∫ 5x^3 dx = 5 ∫ x^3 dx = 5(x^4/4) + C = (5/4)x^4 + C.

  ∫ (3x^2 + 4x − 5) dx = 3∫x^2 dx + 4∫x dx − 5∫1 dx
                        = 3(x^3/3) + 4(x^2/2) − 5x + C
                        = x^3 + 2x^2 − 5x + C.

  ∫ (6x^5 − 4x^3 + 7x − 2) dx = 6(x^6/6) − 4(x^4/4) + 7(x^2/2) − 2x + C
                                = x^6 − x^4 + (7/2)x^2 − 2x + C.

  ∫ (4x^3 + 2x) dx = 4(x^4/4) + 2(x^2/2) + C = x^4 + x^2 + C.

The constant C is added once at the end not once per term. When integrating a sum of several terms, a single C suffices, because the sum of several arbitrary constants is itself an arbitrary constant.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE ANTIDERIVATIVE OF A CONSTANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For any constant k:

  ∫ k dx = kx + C.

This follows from d/dx(kx) = k. It is also the special case of the power rule with n = 0:

  ∫ x^0 dx = x^1/1 + C = x + C   (when k = 1).

So the rule for constants is consistent with the power rule.

Examples:

  ∫ 8 dx = 8x + C
  ∫ 5 dx = 5x + C
  ∫ (−3) dx = −3x + C
  ∫ π dx = πx + C

Constants appear in every polynomial integration, and this rule is used in every term of the form "constant."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. EXPONENTIAL ANTIDERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The exponential e^x is the unique function (up to scalar multiples) whose derivative is itself. Therefore its antiderivative is also e^x:

  ∫ e^x dx = e^x + C.

For a general base a > 0, a ≠ 1:

  d/dx (a^x) = a^x ln a    ⇒    ∫ a^x dx = a^x / ln a + C.

For the scaled exponential e^(kx):

  d/dx (e^(kx)) = k e^(kx)    ⇒    ∫ e^(kx) dx = (1/k) e^(kx) + C.

Examples:

  ∫ 5e^x dx = 5e^x + C
  ∫ 2^x dx = 2^x / ln 2 + C
  ∫ 3^x dx = 3^x / ln 3 + C
  ∫ e^(2x) dx = (1/2)e^(2x) + C
  ∫ e^(−x) dx = −e^(−x) + C

The appearance of ln a in the denominator for a^x is the reciprocal of the factor ln a that appears in the derivative. This is the general pattern: the antiderivative of a^x is a^x divided by the constant that appears in its derivative.

Exponentials are the standard models of growth and decay. Antidifferentiating an exponential rate recovers the accumulated quantity for example, integrating a population growth rate gives the population.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. TRIGONOMETRIC ANTIDERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The basic trigonometric antiderivatives are obtained by reversing the standard derivatives:

  ∫ sin x dx = −cos x + C           (because d/dx(−cos x) = sin x)
  ∫ cos x dx =  sin x + C           (because d/dx(sin x) = cos x)
  ∫ sec² x dx = tan x + C           (because d/dx(tan x) = sec² x)
  ∫ csc² x dx = −cot x + C          (because d/dx(−cot x) = csc² x)
  ∫ sec x tan x dx = sec x + C      (because d/dx(sec x) = sec x tan x)
  ∫ csc x cot x dx = −csc x + C     (because d/dx(−csc x) = csc x cot x)

The logarithmic trigonometric antiderivatives:

  ∫ tan x dx = −ln|cos x| + C = ln|sec x| + C
  ∫ cot x dx = ln|sin x| + C
  ∫ sec x dx = ln|sec x + tan x| + C
  ∫ csc x dx = −ln|csc x + cot x| + C = ln|csc x − cot x| + C

The negative sign in ∫ sin x dx = −cos x + C is the most commonly forgotten sign in the entire antiderivative table. It is easy to remember by differentiating: d/dx(−cos x) = sin x (the two negatives cancel), whereas d/dx(cos x) = −sin x would give the wrong sign.

The tan, cot, sec, csc antiderivatives are non-obvious and should be memorised. They are derived by substitution:

  ∫ tan x dx = ∫ (sin x / cos x) dx.  Let u = cos x, du = −sin x dx.
             = −∫ du/u = −ln|u| + C = −ln|cos x| + C.

  ∫ sec x dx = ∫ [sec x(sec x + tan x)/(sec x + tan x)] dx.  Let u = sec x + tan x.
             = ∫ du/u = ln|u| + C = ln|sec x + tan x| + C.

These derivations are standard exercises in integration by substitution (a later topic), but the resulting formulas should be memorised.

For scaled arguments sin(kx), cos(kx) the antiderivatives pick up a factor of 1/k:

  ∫ sin(kx) dx = −(1/k) cos(kx) + C
  ∫ cos(kx) dx =  (1/k) sin(kx) + C

The factor is the reciprocal of the inner coefficient, exactly as in the derivative case (chain rule).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE STANDARD ANTIDERIVATIVE TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  f(x)                  ∫ f(x) dx
  ────────────────────  ─────────────────────────────────────
  x^n  (n ≠ −1)         x^(n+1)/(n+1) + C
  1/x                   ln|x| + C
  e^x                   e^x + C
  e^(kx)                (1/k) e^(kx) + C
  a^x                   a^x / ln a + C
  sin x                 −cos x + C
  cos x                 sin x + C
  sec² x                tan x + C
  csc² x                −cot x + C
  sec x tan x           sec x + C
  csc x cot x           −csc x + C
  tan x                 −ln|cos x| + C = ln|sec x| + C
  cot x                 ln|sin x| + C
  sec x                 ln|sec x + tan x| + C
  csc x                 −ln|csc x + cot x| + C
  k  (constant)         kx + C

This table is the complete toolkit for the antiderivatives of elementary functions. Every more advanced integration technique substitution, integration by parts, partial fractions, trigonometric substitution reduces a complicated integral to one or more entries from this table.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. ANTIDERIVATIVES OF POLYNOMIALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a polynomial, apply the linearity rules and the reverse power rule term by term:

  P(x) = a_n x^n + a_(n−1) x^(n−1) + ... + a_1 x + a_0
  ∫ P(x) dx = a_n x^(n+1)/(n+1) + a_(n−1) x^n/n + ... + a_1 x^2/2 + a_0 x + C

Each term's antiderivative is computed independently, and a single C is added at the end.

Worked example:

  ∫ (6x^5 − 4x^3 + 7x − 2) dx
    = 6·x^6/6 − 4·x^4/4 + 7·x^2/2 − 2x + C
    = x^6 − x^4 + (7/2)x^2 − 2x + C.

Worked example:

  ∫ (5x^3 + 3x^2 − 4x + 7) dx
    = 5·x^4/4 + 3·x^3/3 − 4·x^2/2 + 7x + C
    = (5/4)x^4 + x^3 − 2x^2 + 7x + C.

The degree of the antiderivative is always one higher than the degree of the integrand. A polynomial of degree n has an antiderivative of degree n + 1.

This is why antiderivatives are the key to solving differential equations of the form dy/dx = P(x), where P is a polynomial: the solution is the antiderivative of P, plus an arbitrary constant determined by the initial condition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. VERIFYING AN ANTIDERIVATIVE BY DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every antiderivative should be verified by differentiating the result. If d/dx[F(x) + C] = f(x), the antiderivative is correct. This is the single most reliable check in all of integration.

Examples of verification:

  ∫ 2x dx = x^2 + C
    Check: d/dx(x^2 + C) = 2x. ✔

  ∫ x^3 dx = x^4/4 + C
    Check: d/dx(x^4/4 + C) = x^3. ✔

  ∫ sin x dx = −cos x + C
    Check: d/dx(−cos x + C) = sin x. ✔

  ∫ (1/x) dx = ln|x| + C
    Check: d/dx(ln|x| + C) = 1/x. ✔

  ∫ e^(2x) dx = (1/2)e^(2x) + C
    Check: d/dx((1/2)e^(2x) + C) = (1/2)·2e^(2x) = e^(2x). ✔

  ∫ (4x^3 + 2x) dx = x^4 + x^2 + C
    Check: d/dx(x^4 + x^2 + C) = 4x^3 + 2x. ✔

Verification is not optional it is the standard habit that catches sign errors, missing constants, and incorrect factors before they propagate into a solution. The derivative of every antiderivative must equal the original integrand.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. INITIAL VALUE PROBLEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An initial value problem is a differential equation together with a condition that determines the constant C. The general procedure:

  Step 1 Solve the differential equation by antidifferentiation, obtaining
            the general solution F(x) + C.
  Step 2 Substitute the initial condition x = x₀, y = y₀ into the general
            solution to solve for C.
  Step 3 Write the particular solution with the determined C.

Worked example f'(x) = 6x, f(2) = 10:

  Step 1: f(x) = ∫ 6x dx = 3x^2 + C.
  Step 2: f(2) = 10  ⇒  3(2)^2 + C = 10  ⇒  12 + C = 10  ⇒  C = −2.
  Step 3: f(x) = 3x^2 − 2.

Worked example dy/dx = x^2 + 1, y(0) = 3:

  Step 1: y = ∫ (x^2 + 1) dx = x^3/3 + x + C.
  Step 2: y(0) = 3  ⇒  0 + 0 + C = 3  ⇒  C = 3.
  Step 3: y = x^3/3 + x + 3.

Worked example dy/dx = e^x + cos x, y(0) = 2:

  Step 1: y = e^x + sin x + C.
  Step 2: 1 + 0 + C = 2  ⇒  C = 1.
  Step 3: y = e^x + sin x + 1.

Initial value problems are the standard form in which antiderivatives appear in physics and engineering: the differential equation gives the rate law, and the initial condition fixes the starting point. A first-order differential equation requires one initial condition, a second-order equation requires two, and so on.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. ANTIDERIVATIVES IN MOTION ACCELERATION, VELOCITY, POSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In kinematics, the relationships between acceleration a(t), velocity v(t), and position s(t) are:

  v(t) = s'(t)
  a(t) = v'(t) = s''(t)

Reversing these with antiderivatives:

  v(t) = ∫ a(t) dt + C₁
  s(t) = ∫ v(t) dt + C₂

The constants C₁ and C₂ are determined by initial conditions the initial velocity v(0) = v₀ and the initial position s(0) = s₀.

Worked example constant acceleration:

  a(t) = −g (gravity)
  v(t) = ∫ (−g) dt = −gt + v₀
  s(t) = ∫ (−gt + v₀) dt = −(g/2)t^2 + v₀ t + s₀

This is the standard kinematic equation for an object under constant acceleration, derived entirely by antidifferentiation.

Worked example velocity given as v(t) = 6t^2, initial position s(0) = 5:

  s(t) = ∫ 6t^2 dt = 2t^3 + C.
  s(0) = 5  ⇒  0 + C = 5  ⇒  C = 5.
  s(t) = 2t^3 + 5.

Worked example acceleration a(t) = 6t, initial velocity v(0) = 2, initial position s(0) = 0:

  v(t) = ∫ 6t dt = 3t^2 + C₁.   v(0) = 2  ⇒  C₁ = 2.  v(t) = 3t^2 + 2.
  s(t) = ∫ (3t^2 + 2) dt = t^3 + 2t + C₂.   s(0) = 0  ⇒  C₂ = 0.  s(t) = t^3 + 2t.

The hierarchy is: acceleration → velocity → position, each step an antiderivative. Each antiderivative introduces one constant, and each constant is determined by one initial condition. A second-order problem (acceleration given, position sought) requires two initial conditions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. ANTIDERIVATIVES AND THE FUNDAMENTAL THEOREM OF CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Fundamental Theorem of Calculus connects antiderivatives to definite integrals:

  FTC Part 1:  If f is continuous on [a, b] and F(x) = ∫ from a to x f(t) dt, then F'(x) = f(x).
  FTC Part 2:  If f is continuous on [a, b] and F is any antiderivative of f, then
                 ∫ from a to b f(x) dx = F(b) − F(a).

Part 1 says that the accumulation function is itself an antiderivative that is, every continuous function has an antiderivative, given explicitly by the definite integral with variable upper limit.

Part 2 is the computational engine of integral calculus: to evaluate a definite integral, find any antiderivative and subtract its endpoint values. The constant C cancels in the subtraction:

  [F(b) + C] − [F(a) + C] = F(b) − F(a).

This is why we can use any antiderivative the constant is irrelevant for a definite integral. The FTC is what makes antiderivatives the central tool of integral calculus: the whole point of computing antiderivatives is to evaluate definite integrals via Part 2.

Worked example evaluate ∫ from 1 to 3 of x^2 dx:

  Antiderivative: F(x) = x^3/3.
  F(3) − F(1) = 27/3 − 1/3 = 26/3.

Worked example evaluate ∫ from 0 to π/2 of cos x dx:

  Antiderivative: sin x.
  sin(π/2) − sin(0) = 1 − 0 = 1.

Worked example evaluate ∫ from 1 to e of (1/x) dx:

  Antiderivative: ln|x|.
  ln(e) − ln(1) = 1 − 0 = 1.

Every definite integral evaluation reduces to finding an antiderivative and applying FTC Part 2. This is the fundamental reason antiderivatives are central to calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. ANTIDERIVATIVES AND DIFFERENTIAL EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest differential equations are solved directly by antidifferentiation:

  dy/dx = f(x)   ⇒   y = ∫ f(x) dx = F(x) + C.

This is the general solution of the first-order equation. The constant C represents the one-parameter family of solutions, and an initial condition selects the particular solution.

Examples:

  dy/dx = 2x        ⇒  y = x^2 + C
  dy/dx = cos x     ⇒  y = sin x + C
  dy/dx = e^x       ⇒  y = e^x + C
  dy/dx = 1/x       ⇒  y = ln|x| + C
  dy/dx = x^2 + 1   ⇒  y = x^3/3 + x + C

More complex differential equations separable equations, linear equations, second-order equations require additional techniques, but the antiderivative is always the final step. Every solution of a differential equation ultimately involves an antiderivative, and the order of the equation determines the number of constants (and therefore the number of initial conditions needed).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting +C.
    The indefinite integral is a family of functions, not a single function.
    ∫ 2x dx = x^2 + C, not x^2.

  Mistake 2: Applying the power rule to n = −1.
    The formula x^(n+1)/(n+1) fails at n = −1 (division by zero).
    The correct antiderivative of 1/x is ln|x| + C, not x^0/0.

  Mistake 3: Wrong sign for ∫ sin x dx.
    ∫ sin x dx = −cos x + C, not +cos x + C.
    Check by differentiating: d/dx(−cos x) = sin x. ✔

  Mistake 4: Forgetting to increase the exponent.
    For ∫ x^5 dx, the exponent becomes 6, not stays at 5.
    The answer is x^6/6 + C, not x^5/5 + C.

  Mistake 5: Forgetting the reciprocal in the exponential.
    ∫ e^(2x) dx = (1/2)e^(2x) + C, not e^(2x) + C.
    Check by differentiating: d/dx((1/2)e^(2x)) = e^(2x). ✔

  Mistake 6: Adding C to each term of a sum.
    ∫ (x^2 + x) dx = x^3/3 + x^2/2 + C, not x^3/3 + C₁ + x^2/2 + C₂.
    A single arbitrary constant suffices for the whole family.

  Mistake 7: Using ln x instead of ln|x|.
    ∫ (1/x) dx = ln|x| + C is valid for all x ≠ 0.
    ln x + C is only valid for x > 0.

  Mistake 8: Differentiating instead of antidifferentiating.
    Antidifferentiation increases the exponent; differentiation decreases it.
    The two are opposite, not the same.

  Mistake 9: Forgetting to verify by differentiation.
    Always check the antiderivative by differentiating the result.
    This catches sign errors, missing factors, and exponent mistakes.

  Mistake 10: Misinterpreting the indefinite integral's constant in a definite integral.
    The +C cancels in F(b) − F(a), so any antiderivative gives the correct
    definite integral. Do not add C to a definite integral result.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. FULL WORKED EXAMPLE FROM RATE TO QUANTITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem:  The marginal cost of producing x units is C'(x) = 3x^2 − 12x + 10 dollars per unit, and the fixed cost is C(0) = 500 dollars. Find the total cost function C(x).

  Step 1 Antidifferentiate the marginal cost:
    C(x) = ∫ (3x^2 − 12x + 10) dx
         = x^3 − 6x^2 + 10x + K.

  Step 2 Apply the initial condition:
    C(0) = 500  ⇒  0 − 0 + 0 + K = 500  ⇒  K = 500.

  Step 3 Write the total cost function:
    C(x) = x^3 − 6x^2 + 10x + 500.

  Interpretation:
    The fixed cost (500 dollars) is the constant of integration.
    The variable cost is the part that depends on x.
    The marginal cost is the derivative of the total cost, so the total cost is
    the antiderivative of the marginal cost.

This example shows the economic interpretation of the constant: it is the fixed cost, the amount incurred even when no units are produced. Every application of antiderivatives has a similar interpretation the constant is the initial or background value of the accumulated quantity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    F'(x) = f(x)  ⇔  ∫ f(x) dx = F(x) + C.

  INVERSE RELATIONSHIP
    d/dx [ ∫ f(x) dx ] = f(x)
    ∫ [ d/dx F(x) ] dx = F(x) + C

  LINEARITY
    ∫ [α f(x) + β g(x)] dx = α ∫ f(x) dx + β ∫ g(x) dx

  POWER RULE (REVERSE)
    ∫ x^n dx = x^(n+1)/(n+1) + C,   n ≠ −1

  SPECIAL CASE
    ∫ (1/x) dx = ln|x| + C

  CONSTANT
    ∫ k dx = kx + C

  EXPONENTIALS
    ∫ e^x dx = e^x + C
    ∫ e^(kx) dx = (1/k) e^(kx) + C
    ∫ a^x dx = a^x / ln a + C

  TRIGONOMETRIC
    ∫ sin x dx = −cos x + C
    ∫ cos x dx = sin x + C
    ∫ sec² x dx = tan x + C
    ∫ csc² x dx = −cot x + C
    ∫ sec x tan x dx = sec x + C
    ∫ csc x cot x dx = −csc x + C
    ∫ tan x dx = −ln|cos x| + C = ln|sec x| + C
    ∫ cot x dx = ln|sin x| + C
    ∫ sec x dx = ln|sec x + tan x| + C
    ∫ csc x dx = −ln|csc x + cot x| + C

  SCALED ARGUMENTS
    ∫ sin(kx) dx = −(1/k) cos(kx) + C
    ∫ cos(kx) dx = (1/k) sin(kx) + C

  POLYNOMIAL
    ∫ (a_n x^n + ... + a_0) dx = a_n x^(n+1)/(n+1) + ... + a_0 x + C

  INITIAL VALUE PROBLEM
    Step 1: general solution y = F(x) + C.
    Step 2: substitute (x₀, y₀) to find C.
    Step 3: write particular solution.

  MOTION
    v(t) = ∫ a(t) dt + C₁
    s(t) = ∫ v(t) dt + C₂

  FUNDAMENTAL THEOREM OF CALCULUS
    Part 1: F(x) = ∫ from a to x f(t) dt  ⇒  F'(x) = f(x).
    Part 2: ∫ from a to b f(x) dx = F(b) − F(a),   F' = f.

  VERIFICATION
    Always check by differentiating the antiderivative.
    d/dx [ F(x) + C ] should equal f(x).

  COMMON ERRORS
    Missing +C; wrong sign for sin; forgetting 1/k in e^(kx);
    using ln x instead of ln|x|; applying power rule at n = −1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  An antiderivative reverses differentiation. The indefinite integral
  ∫ f(x) dx = F(x) + C is the entire family of functions whose derivative is f.

The five operational truths:

  1. The constant C represents the family of all antiderivatives.
       Differentiation destroys constants, so antidifferentiation can only
       recover a function up to an additive constant. The +C is not optional
       it is the mathematical content of the inverse relationship.

  2. The reverse power rule handles every exponent except n = −1.
       ∫ x^n dx = x^(n+1)/(n+1) + C. The exceptional case n = −1 produces the
       logarithm: ∫ (1/x) dx = ln|x| + C. The absolute value extends the
       antiderivative to both positive and negative x.

  3. Antiderivatives are the computational engine of the Fundamental Theorem
     of Calculus.
       FTC Part 2 says that every definite integral is F(b) − F(a) for any
       antiderivative F. The entire purpose of computing antiderivatives in
       single-variable calculus is to evaluate definite integrals.

  4. Initial conditions select the particular antiderivative.
       The general solution of dy/dx = f(x) is y = F(x) + C. The initial
       condition y(x₀) = y₀ determines C. Every applied problem position
       from velocity, total cost from marginal cost, accumulated quantity from
       rate has this structure.

  5. Antiderivatives are verified by differentiation.
       If d/dx[F(x) + C] = f(x), the antiderivative is correct. This check
       catches every sign error, missing factor, and exponent mistake. It is
       the single most reliable habit in all of integration.

The antiderivative is the inverse of the derivative, the source of the constant
of integration, the bridge to the definite integral, and the solution method for
every elementary differential equation. It is the first object of integral calculus,
and everything that follows substitution, integration by parts, partial fractions,
trigonometric substitution is built on the reverse power rule and the standard
antiderivative table developed here.
  `,
  examples: [
    "∫ 2x dx = x^2 + C (reverse power rule)",
    "∫ x^4 dx = x^5/5 + C",
    "∫ x^7 dx = x^8/8 + C",
    "∫ x^(1/2) dx = (2/3)x^(3/2) + C",
    "∫ x^(2/3) dx = (3/5)x^(5/3) + C",
    "∫ x^(−2) dx = −1/x + C",
    "∫ (1/x) dx = ln|x| + C (special case; absolute value extends to both sides of 0)",
    "∫ 5x^3 dx = (5/4)x^4 + C (constant multiple rule)",
    "∫ (3x^2 + 4x − 5) dx = x^3 + 2x^2 − 5x + C (sum and difference rules)",
    "∫ (6x^5 − 4x^3 + 7x − 2) dx = x^6 − x^4 + (7/2)x^2 − 2x + C (polynomial)",
    "∫ (4x^3 + 2x) dx = x^4 + x^2 + C; verified by d/dx(x^4 + x^2) = 4x^3 + 2x",
    "∫ k dx = kx + C (antiderivative of a constant)",
    "∫ e^x dx = e^x + C",
    "∫ 5e^x dx = 5e^x + C",
    "∫ e^(2x) dx = (1/2)e^(2x) + C",
    "∫ a^x dx = a^x / ln a + C; ∫ 2^x dx = 2^x / ln 2 + C",
    "∫ sin x dx = −cos x + C (the negative sign is essential)",
    "∫ cos x dx = sin x + C",
    "∫ tan x dx = −ln|cos x| + C = ln|sec x| + C",
    "∫ cot x dx = ln|sin x| + C",
    "∫ sec x dx = ln|sec x + tan x| + C",
    "∫ csc x dx = −ln|csc x + cot x| + C",
    "Verification: d/dx(−cos x) = sin x confirms ∫ sin x dx = −cos x + C",
    "Initial value problem: f'(x) = 6x, f(2) = 10 ⇒ f(x) = 3x^2 + C; 12 + C = 10 ⇒ C = −2 ⇒ f(x) = 3x^2 − 2",
    "Initial value problem: dy/dx = x^2 + 1, y(0) = 3 ⇒ y = x^3/3 + x + 3",
    "Initial value problem: dy/dx = e^x + cos x, y(0) = 2 ⇒ y = e^x + sin x + 1",
    "Motion: v(t) = 6t^2, s(0) = 5 ⇒ s(t) = 2t^3 + 5",
    "Motion: a(t) = 6t, v(0) = 2, s(0) = 0 ⇒ v(t) = 3t^2 + 2, s(t) = t^3 + 2t",
    "Constant acceleration: a(t) = −g ⇒ v(t) = −gt + v₀, s(t) = −(g/2)t^2 + v₀t + s₀",
    "Marginal cost: C'(x) = 3x^2 − 12x + 10, C(0) = 500 ⇒ C(x) = x^3 − 6x^2 + 10x + 500",
    "FTC Part 2: ∫ from 1 to 3 x^2 dx = [x^3/3] from 1 to 3 = 27/3 − 1/3 = 26/3",
    "FTC Part 2: ∫ from 0 to π/2 cos x dx = [sin x] from 0 to π/2 = 1 − 0 = 1",
    "FTC Part 2: ∫ from 1 to e (1/x) dx = [ln|x|] from 1 to e = 1 − 0 = 1",
    "Differential equation: dy/dx = 2x ⇒ y = x^2 + C; dy/dx = cos x ⇒ y = sin x + C",
    "Common error: ∫ sin x dx ≠ cos x + C; the correct antiderivative is −cos x + C",
    "Common error: ∫ x^5 dx = x^6/6 + C (not x^5/5 + C); add 1 to the exponent before dividing",
    "Common error: ∫ (1/x) dx cannot use the power rule (n = −1 gives division by zero); the antiderivative is ln|x| + C",
  ],
};

export default topic;