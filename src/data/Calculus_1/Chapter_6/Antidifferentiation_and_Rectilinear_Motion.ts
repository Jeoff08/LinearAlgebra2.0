// filename: antidifferentiation-calculus.ts

const topic = {
  id: "antidifferentiation-calculus",
  title: "Antidifferentiation A Calculus Perspective",
  summary:
    "Antidifferentiation is the process of finding a function F whose derivative is a given function f. In calculus, it is the computational engine of integral calculus: the reverse power rule and the standard antiderivative table are applied term by term, the constant of integration represents the family of solutions, initial value problems determine the particular solution, the result is verified by differentiation, and the whole procedure is what makes the Fundamental Theorem of Calculus computable. This treatment focuses on the method the five-step workflow, the reverse-thinking habit, the verification check, and the role of antidifferentiation in motion, differential equations, and the evaluation of definite integrals.",
  details: `
Antidifferentiation is the process of finding a function F whose derivative is a given function f. It is the reverse of differentiation and the computational engine of integral calculus. Where the Antiderivatives topic focuses on the objects (the family of functions F + C), this topic focuses on the method: how to find F, how to verify it, how to handle initial conditions, and why the process is the key to everything in integral calculus. This expanded treatment develops the reverse-thinking habit, the five-step procedure, the standard table, initial value problems, motion applications, and the connection to the Fundamental Theorem of Calculus.

  • Definition:  F is an antiderivative of f  ⇔  F'(x) = f(x).
  • Notation:    ∫ f(x) dx = F(x) + C.
  • Method:      reverse the derivative rules, term by term, and add C.
  • Check:       differentiate the result; it must equal f(x).
  • Payoff:      FTC Part 2, initial value problems, motion, differential equations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MEANING REVERSE DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Differentiation moves from a function to its derivative:

  F(x)  →  F'(x)

Antidifferentiation moves in the opposite direction:

  f(x)  →  F(x) + C,   where F'(x) = f(x).

The process is not a mechanical inversion it is a search. Given f, you ask:

  "What function, when differentiated, produces f?"

This reverse-thinking habit is the core skill of antidifferentiation. It is not memorisation of a formula list (though the list matters); it is the ability to look at an expression and reconstruct the function it came from.

The inverse relationship is exact:

  d/dx [ ∫ f(x) dx ] = f(x)              (differentiating an antiderivative recovers f)
  ∫ [ d/dx F(x) ] dx = F(x) + C          (antidifferentiating a derivative recovers F, up to C)

The constant C is unavoidable: differentiation destroys additive constants, so antidifferentiation cannot recover them. This is not a defect it is the structure that makes initial value problems solvable.

Example reverse thinking:

  Given f(x) = 6x, ask: what function has derivative 6x?
  We know d/dx (3x²) = 6x.
  So 3x² is an antiderivative, and ∫ 6x dx = 3x² + C.

  Given f(x) = cos x, ask: what function has derivative cos x?
  We know d/dx (sin x) = cos x.
  So ∫ cos x dx = sin x + C.

  Given f(x) = e^x, ask: what function has derivative e^x?
  We know d/dx (e^x) = e^x.
  So ∫ e^x dx = e^x + C.

  Given f(x) = 1/x, ask: what function has derivative 1/x?
  We know d/dx (ln|x|) = 1/x.
  So ∫ (1/x) dx = ln|x| + C.

Every basic antiderivative is a reverse application of a known derivative rule. The skill is recognising which derivative rule produced the given expression.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FIVE-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Antidifferentiation of an elementary function follows a systematic procedure:

  Step 1 Rewrite the integrand in a form the table can handle.
            Convert radicals to rational exponents, split fractions,
            factor out constants, expand products.

  Step 2 Separate the integrand into terms.
            Use linearity: ∫ [f + g] dx = ∫ f dx + ∫ g dx.

  Step 3 Apply the reverse power rule (or the appropriate table entry)
            to each term.

  Step 4 Simplify the resulting expression.
            Combine coefficients, rewrite negative exponents as fractions,
            convert rational exponents back to radicals if desired.

  Step 5 Add the constant of integration C.
            Verify by differentiating the result; it must equal the original
            integrand.

Worked example integrate 4x³ + 6x² − 2x + 8:

  Step 1: already in table-ready form.
  Step 2: four terms.
  Step 3:
    ∫ 4x³ dx = 4·x⁴/4 = x⁴
    ∫ 6x² dx = 6·x³/3 = 2x³
    ∫ (−2x) dx = −2·x²/2 = −x²
    ∫ 8 dx = 8x
  Step 4: combine → x⁴ + 2x³ − x² + 8x.
  Step 5: + C → x⁴ + 2x³ − x² + 8x + C.
  Verify: d/dx(x⁴ + 2x³ − x² + 8x) = 4x³ + 6x² − 2x + 8. ✔

Worked example integrate √x + 1/√x:

  Step 1: rewrite as x^(1/2) + x^(−1/2).
  Step 2: two terms.
  Step 3:
    ∫ x^(1/2) dx = (2/3)x^(3/2)
    ∫ x^(−1/2) dx = 2x^(1/2)
  Step 4: combine → (2/3)x^(3/2) + 2x^(1/2).
  Step 5: + C → (2/3)x^(3/2) + 2√x + C.
  Verify: d/dx[(2/3)x^(3/2) + 2x^(1/2)] = x^(1/2) + x^(−1/2) = √x + 1/√x. ✔

The procedure is mechanical once the integrand is in table-ready form. The two nontrivial steps are Step 1 (rewriting) and Step 5 (verification).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE CONSTANT OF INTEGRATION WHY IT IS NOT OPTIONAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because d/dx of any constant is zero, every antiderivative comes in a family:

  If F'(x) = f(x), then (F(x) + C)' = f(x) for every constant C.

So the indefinite integral denotes the entire family:

  ∫ f(x) dx = F(x) + C,   C ∈ ℝ.

What the constant means in practice:

  • It is the initial value in motion problems (initial position, initial velocity).
  • It is the fixed cost in cost functions (the cost when production is zero).
  • It is the initial population in population models.
  • It is the integration constant in the general solution of a differential equation.
  • It cancels in definite integrals: [F(b) + C] − [F(a) + C] = F(b) − F(a).

Omitting the +C on an indefinite integral is not a minor slip it makes the general solution unavailable, and it makes initial value problems unsolvable. The constant is the mechanism by which the family of solutions is represented.

Why the constant is not recovered by differentiation:

  d/dx (x²) = 2x
  d/dx (x² + 5) = 2x
  d/dx (x² − 10) = 2x
  d/dx (x² + C) = 2x    for every C

Differentiation cannot distinguish between these functions they all have the same derivative. Antidifferentiation therefore produces the entire family, and the constant records the lost information.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE REVERSE POWER RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The reverse power rule is the antidifferentiation counterpart of the differentiation power rule:

  d/dx (x^(n+1)/(n+1)) = x^n     for n ≠ −1
  ⇒  ∫ x^n dx = x^(n+1)/(n+1) + C,   n ≠ −1

The procedure: add 1 to the exponent, divide by the new exponent, add C.

Examples:

  ∫ x^4 dx  = x^5/5 + C
  ∫ x^7 dx  = x^8/8 + C
  ∫ x dx    = x^2/2 + C
  ∫ 1 dx    = x + C                    (n = 0)
  ∫ x^(−2) dx = x^(−1)/(−1) + C = −1/x + C
  ∫ x^(−3) dx = x^(−2)/(−2) + C = −1/(2x²) + C
  ∫ x^(1/2) dx  = (2/3)x^(3/2) + C
  ∫ x^(−1/2) dx = 2x^(1/2) + C = 2√x + C
  ∫ x^(2/3) dx  = (3/5)x^(5/3) + C
  ∫ x^(3/2) dx  = (2/5)x^(5/2) + C

The exclusion n = −1 is structural: the formula would divide by n + 1 = 0. The exceptional case produces the logarithm (see §6).

Verification of the rule (by differentiating the result):

  d/dx [ x^(n+1)/(n+1) ] = (n+1)/(n+1) · x^n = x^n. ✔

The reverse power rule is the most-used formula in elementary antidifferentiation. Almost every integrand that is a polynomial term or a rational power is handled by it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. LINEARITY CONSTANT MULTIPLE, SUM, DIFFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The indefinite integral is linear, inherited from the linearity of the derivative:

  Constant multiple:  ∫ c·f(x) dx = c·∫ f(x) dx
  Sum:                ∫ [f(x) + g(x)] dx = ∫ f(x) dx + ∫ g(x) dx
  Difference:         ∫ [f(x) − g(x)] dx = ∫ f(x) dx − ∫ g(x) dx

Combined:

  ∫ [α f(x) + β g(x)] dx = α ∫ f(x) dx + β ∫ g(x) dx,   for any constants α, β.

The linearity is what makes term-by-term antidifferentiation valid. It is the exact reverse of the linearity of differentiation:

  (αF + βG)' = αF' + βG'.

Worked examples:

  ∫ 7x^4 dx = 7·x^5/5 + C = (7/5)x^5 + C.

  ∫ 5x^3 dx = 5·x^4/4 + C = (5/4)x^4 + C.

  ∫ (x^3 + 4x^2 + 5x) dx = x^4/4 + 4x^3/3 + 5x^2/2 + C.

  ∫ (5x^4 − 3x^2) dx = x^5 − x^3 + C.

  ∫ (3x^2 + 4x − 5) dx = x^3 + 2x^2 − 5x + C.

  ∫ (6x^5 − 4x^3 + 7x − 2) dx = x^6 − x^4 + (7/2)x^2 − 2x + C.

A single constant C is added at the end of the entire sum not one per term. The sum of arbitrary constants is itself an arbitrary constant, so one C captures the entire family.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE EXCEPTIONAL CASE 1/x ln|x|
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The power rule fails at n = −1: x^(−1) = 1/x, and the formula x^(n+1)/(n+1) would divide by zero. The antiderivative is the natural logarithm:

  ∫ (1/x) dx = ln|x| + C.

Why the absolute value is essential:

  For x > 0:  ln|x| = ln x, and d/dx(ln x) = 1/x. ✔
  For x < 0:  ln|x| = ln(−x), and by the chain rule,
              d/dx(ln(−x)) = (1/(−x))·(−1) = 1/x. ✔

So ln|x| is an antiderivative on both sides of 0. Without the absolute value, the formula would only work for x > 0.

The significance of the 1/x case:

  • It is the boundary of the power rule the unique exponent that produces a logarithm rather than a power.

  • It is the first antiderivative that is not an algebraic function, showing that the antiderivative of a rational function can require a transcendental function.

  • It is the foundation of partial-fraction integration: every simple linear factor in a denominator contributes a ln|x − a| term.

  • It is the standard example in ∫ dx/(ax + b) = (1/a)ln|ax + b| + C.

Worked example ∫ from 1 to e of (1/x) dx:
  Antiderivative: ln|x|.  Evaluate: ln(e) − ln(1) = 1 − 0 = 1.

The 1/x exceptional case is the single most important special case in the elementary antiderivative table. It is the one that the power rule cannot handle and that requires its own formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. EXPONENTIAL AND TRIGONOMETRIC ANTIDERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each standard derivative, reversed, gives an antiderivative:

  EXPONENTIAL
    ∫ e^x dx = e^x + C                     (because d/dx(e^x) = e^x)
    ∫ e^(kx) dx = (1/k)e^(kx) + C          (because d/dx(e^(kx)) = k·e^(kx))
    ∫ a^x dx = a^x / ln a + C               (because d/dx(a^x) = a^x·ln a)

  TRIGONOMETRIC
    ∫ sin x dx = −cos x + C                 (because d/dx(−cos x) = sin x)
    ∫ cos x dx = sin x + C                  (because d/dx(sin x) = cos x)
    ∫ sec² x dx = tan x + C                 (because d/dx(tan x) = sec² x)
    ∫ csc² x dx = −cot x + C                (because d/dx(−cot x) = csc² x)
    ∫ sec x tan x dx = sec x + C            (because d/dx(sec x) = sec x tan x)
    ∫ csc x cot x dx = −csc x + C           (because d/dx(−csc x) = csc x cot x)

  LOGARITHMIC TRIGONOMETRIC
    ∫ tan x dx = −ln|cos x| + C = ln|sec x| + C
    ∫ cot x dx = ln|sin x| + C
    ∫ sec x dx = ln|sec x + tan x| + C
    ∫ csc x dx = −ln|csc x + cot x| + C

  SCALED ARGUMENTS
    ∫ sin(kx) dx = −(1/k)cos(kx) + C
    ∫ cos(kx) dx = (1/k)sin(kx) + C

The negative sign in ∫ sin x dx = −cos x + C is the most commonly forgotten sign in all of antidifferentiation. Verify it: d/dx(−cos x) = sin x. The two negatives cancel, so −cos x differentiates to +sin x. The antiderivative of sin must therefore carry the negative sign.

The reciprocal-trigonometric antiderivatives (tan, cot, sec, csc) are non-obvious and are derived by substitution. They should be memorised they are not recoverable by inspection from the derivatives alone.

Every antiderivative in this section is a direct reversal of a derivative formula. The skill is recognising which derivative produced the given expression. For scaled arguments sin(kx) and cos(kx), the factor 1/k comes from the chain rule in reverse exactly the reciprocal of the inner coefficient.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE STANDARD ANTIDIFFERENTIATION TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  f(x)                  ∫ f(x) dx
  ────────────────────  ─────────────────────────────────────
  x^n  (n ≠ −1)         x^(n+1)/(n+1) + C
  1/x                   ln|x| + C
  e^x                   e^x + C
  e^(kx)                (1/k)e^(kx) + C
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
  k (constant)          kx + C

This table is the complete toolkit for elementary antidifferentiation. Every more advanced technique substitution, integration by parts, partial fractions, trigonometric substitution reduces a complicated integral to one or more entries from this table.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. ANTIDIFFERENTIATING POLYNOMIALS THE MOST COMMON CASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Polynomials are antidifferentiated term by term:

  ∫ (a_n x^n + a_(n−1) x^(n−1) + ... + a_1 x + a_0) dx
    = a_n x^(n+1)/(n+1) + a_(n−1) x^n/n + ... + a_1 x^2/2 + a_0 x + C

The degree of the antiderivative is always one higher than the degree of the integrand.

Worked example:

  ∫ (6x^5 − 4x^3 + 7x − 2) dx
    = 6·x^6/6 − 4·x^4/4 + 7·x^2/2 − 2x + C
    = x^6 − x^4 + (7/2)x^2 − 2x + C.

Worked example:

  ∫ (5x^3 + 3x^2 − 4x + 7) dx
    = (5/4)x^4 + x^3 − 2x^2 + 7x + C.

The constant term (degree 0) antidifferentiates to a linear term (degree 1). The linear term antidifferentiates to a quadratic term. The highest-degree term acquires one more degree.

Polynomial antidifferentiation is the most common elementary antidifferentiation problem. It appears in every application where a polynomial rate is integrated to recover an accumulated quantity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. INITIAL VALUE PROBLEMS THE WORKFLOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An initial value problem is a differential equation with a condition that determines C. The workflow:

  Step 1 Antidifferentiate the differential equation to get the general
            solution F(x) + C.
  Step 2 Substitute the initial condition (x₀, y₀) to form an equation in C.
  Step 3 Solve for C.
  Step 4 Write the particular solution with the determined C.
  Step 5 Verify: differentiate the result and check the initial condition.

Worked example 1 f'(x) = 6x + 4, f(1) = 8:

  Step 1: f(x) = ∫ (6x + 4) dx = 3x^2 + 4x + C.
  Step 2: 8 = 3(1)^2 + 4(1) + C = 7 + C.
  Step 3: C = 1.
  Step 4: f(x) = 3x^2 + 4x + 1.
  Step 5: f'(x) = 6x + 4. ✔   f(1) = 3 + 4 + 1 = 8. ✔

Worked example 2 dy/dx = x^2 + 1, y(0) = 3:

  Step 1: y = x^3/3 + x + C.
  Step 2: 3 = 0 + 0 + C.
  Step 3: C = 3.
  Step 4: y = x^3/3 + x + 3.

Worked example 3 dy/dx = e^x + cos x, y(0) = 2:

  Step 1: y = e^x + sin x + C.
  Step 2: 2 = 1 + 0 + C.
  Step 3: C = 1.
  Step 4: y = e^x + sin x + 1.

Worked example 4 f'(x) = 6x, f(2) = 10:

  Step 1: f(x) = 3x^2 + C.
  Step 2: 10 = 12 + C.
  Step 3: C = −2.
  Step 4: f(x) = 3x^2 − 2.

Every initial value problem has this structure. The order of the differential equation determines how many constants need to be determined: a first-order equation needs one initial condition, a second-order equation needs two, and so on. Each antidifferentiation introduces one constant, and each initial condition fixes one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. ANTIDIFFERENTIATION AND MOTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The motion hierarchy is the most important applied setting for antidifferentiation:

  a(t) = acceleration
  v(t) = ∫ a(t) dt + C₁       (velocity one constant)
  s(t) = ∫ v(t) dt + C₂       (position two constants in total)

The constants C₁ and C₂ are determined by the initial velocity v(0) = v₀ and the initial position s(0) = s₀.

Worked example constant acceleration a(t) = −g:

  v(t) = ∫ (−g) dt = −gt + v₀
  s(t) = ∫ (−gt + v₀) dt = −(g/2)t^2 + v₀t + s₀

This is the standard kinematic equation for free fall, derived entirely by antidifferentiation and initial conditions.

Worked example velocity given as v(t) = 6t^2, initial position s(0) = 5:

  s(t) = ∫ 6t^2 dt = 2t^3 + C.
  s(0) = 5 ⇒ C = 5.
  s(t) = 2t^3 + 5.

Worked example acceleration a(t) = 6t, v(0) = 2, s(0) = 0:

  v(t) = ∫ 6t dt = 3t^2 + C₁.   v(0) = 2 ⇒ C₁ = 2.   v(t) = 3t^2 + 2.
  s(t) = ∫ (3t^2 + 2) dt = t^3 + 2t + C₂.   s(0) = 0 ⇒ C₂ = 0.   s(t) = t^3 + 2t.

Each level of the hierarchy requires one antidifferentiation and one constant. A second-order problem (acceleration given, position sought) requires two antidifferentiations and two initial conditions. This is the standard structure of all elementary motion problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE GEOMETRIC INTERPRETATION RECONSTRUCTING FROM SLOPE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Antidifferentiation can be understood geometrically: given the slope of a curve at every point, reconstruct the curve.

  F'(x) = 2x   tells us the slope at every x is 2x.
  F(x) = x^2 + C   reconstructs all curves with slope 2x.

Different values of C produce vertically shifted copies of the same curve every one has the same slope at every point, but a different height. The family is a vertical translation family: all members share the same shape and the same tangent lines at corresponding points, but different y-intercepts.

  For each x, all members of the family have the same slope F'(x) = f(x).
  The constant C records the vertical position of the curve.
  Without a condition fixing the height, the family is the only possible answer.

This is why the +C is unavoidable in the geometric interpretation: knowing the slope at every point determines the shape of the curve but not its position. To determine the position, you need a single point on the curve (an initial condition). The geometric and analytic interpretations of the constant of integration agree exactly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. VERIFICATION BY DIFFERENTIATION THE ESSENTIAL HABIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every antidifferentiation should be verified by differentiating the result. If d/dx[F(x) + C] = f(x), the antidifferentiation is correct.

Examples of verification:

  ∫ 2x dx = x^2 + C
    d/dx(x^2) = 2x ✔

  ∫ x^3 dx = x^4/4 + C
    d/dx(x^4/4) = x^3 ✔

  ∫ sin x dx = −cos x + C
    d/dx(−cos x) = sin x ✔

  ∫ e^(2x) dx = (1/2)e^(2x) + C
    d/dx((1/2)e^(2x)) = e^(2x) ✔

  ∫ (1/x) dx = ln|x| + C
    d/dx(ln|x|) = 1/x ✔

  ∫ (4x^3 + 2x) dx = x^4 + x^2 + C
    d/dx(x^4 + x^2) = 4x^3 + 2x ✔

Verification catches every common error: missing signs, wrong factors, wrong exponents, missing reciprocal coefficients, and the n = −1 exception. It is the single most reliable habit in all of antidifferentiation, and it is the operational form of the inverse relationship between differentiation and antidifferentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. ANTIDIFFERENTIATION AND THE FUNDAMENTAL THEOREM OF CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Fundamental Theorem of Calculus connects antidifferentiation to definite integrals:

  Part 1:  If F(x) = ∫ from a to x f(t) dt, then F'(x) = f(x).
  Part 2:  If F is any antiderivative of f, then ∫ from a to b f(x) dx = F(b) − F(a).

Part 1 says the accumulation function is an antiderivative that is, every continuous function has an antiderivative, given explicitly by the accumulation integral.

Part 2 is the computational engine of integral calculus: it says that evaluating a definite integral reduces to antidifferentiating and subtracting endpoint values. The constant C cancels in the subtraction:

  [F(b) + C] − [F(a) + C] = F(b) − F(a).

So any antiderivative can be used for a definite integral. The entire point of the antidifferentiation table is to make this computation possible.

Worked examples:

  ∫ from 1 to 3 of x^2 dx = [x^3/3] from 1 to 3 = 27/3 − 1/3 = 26/3.

  ∫ from 0 to π/2 of cos x dx = [sin x] from 0 to π/2 = 1 − 0 = 1.

  ∫ from 1 to e of (1/x) dx = [ln|x|] from 1 to e = 1 − 0 = 1.

  ∫ from 0 to 1 of e^x dx = [e^x] from 0 to 1 = e − 1.

Every definite integral evaluation is an antidifferentiation followed by an evaluation. The antidifferentiation table developed in this topic is the entire toolkit for that step.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. ANTIDIFFERENTIATION VS. INDEFINITE INTEGRATION TERMINOLOGY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two terms are often used interchangeably:

  • Antidifferentiation is the process the act of finding a function whose
    derivative is given.

  • Indefinite integration is the notation writing ∫ f(x) dx = F(x) + C to
    denote the family of antiderivatives.

So:

  Antidifferentiation = the procedure of finding F.
  Indefinite integral = the notation ∫ f(x) dx representing F + C.

The distinction is mostly a matter of emphasis. The process is what you do; the indefinite integral is how you write the answer. Both refer to the same mathematical content: the family of antiderivatives.

  ∫ f(x) dx = F(x) + C   means   F is an antiderivative of f, and the general
                                  antiderivative is the family F + C.

When you "compute an indefinite integral," you are performing antidifferentiation. When you "antidifferentiate," you write the answer as an indefinite integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. DIFFERENTIAL EQUATIONS THE GENERAL SETTING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest differential equations are solved by antidifferentiation:

  dy/dx = f(x)   ⇒   y = ∫ f(x) dx = F(x) + C.

This is the general solution of the first-order equation. The constant C represents the one-parameter family of solutions, and an initial condition selects the particular solution.

Examples:

  dy/dx = 2x        ⇒  y = x^2 + C
  dy/dx = cos x     ⇒  y = sin x + C
  dy/dx = e^x       ⇒  y = e^x + C
  dy/dx = 1/x       ⇒  y = ln|x| + C
  dy/dx = x^2 + 1   ⇒  y = x^3/3 + x + C

More complex differential equations (separable, linear, second-order) require additional techniques, but the antiderivative is always the final computational step. Every solution of a differential equation ultimately involves an antidifferentiation, and the order of the equation determines the number of constants (and therefore the number of initial conditions required).

Worked example marginal cost C'(x) = 3x^2 − 12x + 10, fixed cost C(0) = 500:

  C(x) = ∫ (3x^2 − 12x + 10) dx = x^3 − 6x^2 + 10x + K.
  C(0) = 500 ⇒ K = 500.
  C(x) = x^3 − 6x^2 + 10x + 500.

The constant K has an economic interpretation: it is the fixed cost, the cost incurred even when zero units are produced. Every application of antidifferentiation has a similar interpretation of the constant.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting +C.
    ∫ x^3 dx = x^4/4 + C, not x^4/4.

  Mistake 2: Using the power rule at n = −1.
    ∫ (1/x) dx = ln|x| + C, not x^0/0.

  Mistake 3: Forgetting to add 1 to the exponent.
    ∫ x^4 dx = x^5/5 + C, not x^4/4 + C.

  Mistake 4: Forgetting to divide by the new exponent.
    ∫ x^5 dx = x^6/6 + C, not x^6 + C.

  Mistake 5: Wrong sign for ∫ sin x dx.
    ∫ sin x dx = −cos x + C, not +cos x + C.

  Mistake 6: Forgetting the 1/k factor for e^(kx) and sin(kx).
    ∫ e^(2x) dx = (1/2)e^(2x) + C, not e^(2x) + C.
    ∫ sin(3x) dx = −(1/3)cos(3x) + C, not −cos(3x) + C.

  Mistake 7: Adding C to each term of a sum.
    ∫ (x^2 + x) dx = x^3/3 + x^2/2 + C (one C at the end).
    Not x^3/3 + C₁ + x^2/2 + C₂.

  Mistake 8: Using ln x instead of ln|x|.
    ∫ (1/x) dx = ln|x| + C is valid for all x ≠ 0.
    ln x + C is only valid for x > 0.

  Mistake 9: Skipping the verification.
    Always differentiate the result to check it equals the original integrand.

  Mistake 10: Adding C to a definite integral.
    ∫ from a to b f(x) dx = F(b) − F(a) is a number.
    The constant cancels in the subtraction and should not appear in the answer.

  Mistake 11: Misinterpreting the sign when integrating trig functions.
    ∫ cos x dx = sin x + C.
    ∫ sin x dx = −cos x + C.
    The sine antiderivative carries the minus sign; the cosine antiderivative does not.

  Mistake 12: Treating a product or quotient as if it can be split.
    ∫ [f(x)·g(x)] dx is NOT ∫ f dx · ∫ g dx.
    ∫ [f(x)/g(x)] dx is NOT (∫ f dx)/(∫ g dx).
    Only linearity (sum/difference) allows splitting. Products and quotients
    require other techniques (substitution, parts, partial fractions).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. FULL WORKED EXAMPLE FROM RATE TO QUANTITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem:  The marginal revenue from selling x units of a product is R'(x) = 100 − 4x dollars per unit. When x = 0, revenue is zero. Find the revenue function, and determine the quantity that maximizes revenue.

  Part 1 Antidifferentiate to find total revenue:
    R(x) = ∫ (100 − 4x) dx = 100x − 2x^2 + C.

  Part 2 Apply the initial condition:
    R(0) = 0  ⇒  0 + 0 + C = 0  ⇒  C = 0.
    R(x) = 100x − 2x^2.

  Part 3 Find the maximum:
    R'(x) = 100 − 4x.  Set 100 − 4x = 0  ⇒  x = 25.
    R''(x) = −4 < 0, so x = 25 is a maximum (concave down).
    R(25) = 100(25) − 2(625) = 2500 − 1250 = 1250.

  Conclusion:  The revenue function is R(x) = 100x − 2x^2, and revenue is
  maximized at x = 25 units, with a maximum revenue of $1250.

This example combines every skill in the topic: term-by-term antidifferentiation, the constant of integration, application of an initial condition, and a maximum problem (using the derivative of the antiderivative). It is the complete pipeline from a marginal rate to an optimized total.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    F is an antiderivative of f  ⇔  F'(x) = f(x).
    ∫ f(x) dx = F(x) + C.

  INVERSE RELATIONSHIP
    d/dx [ ∫ f(x) dx ] = f(x)
    ∫ [ d/dx F(x) ] dx = F(x) + C

  LINEARITY
    ∫ [α f(x) + β g(x)] dx = α ∫ f(x) dx + β ∫ g(x) dx
    ∫ [f(x) + g(x)] dx = ∫ f(x) dx + ∫ g(x) dx
    ∫ [f(x) − g(x)] dx = ∫ f(x) dx − ∫ g(x) dx
    ∫ c·f(x) dx = c·∫ f(x) dx

  POWER RULE (REVERSE)
    ∫ x^n dx = x^(n+1)/(n+1) + C,   n ≠ −1
    ∫ x^(−2) dx = −1/x + C
    ∫ x^(1/2) dx = (2/3)x^(3/2) + C
    ∫ x^(−1/2) dx = 2√x + C

  SPECIAL CASE
    ∫ (1/x) dx = ln|x| + C

  CONSTANT
    ∫ k dx = kx + C

  EXPONENTIAL
    ∫ e^x dx = e^x + C
    ∫ e^(kx) dx = (1/k)e^(kx) + C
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
    ∫ sin(kx) dx = −(1/k)cos(kx) + C
    ∫ cos(kx) dx = (1/k)sin(kx) + C

  FIVE-STEP PROCEDURE
    1. Rewrite the integrand in table-ready form.
    2. Separate into terms.
    3. Apply the reverse power rule (or the appropriate table entry).
    4. Simplify.
    5. Add C and verify by differentiation.

  INITIAL VALUE PROBLEM
    1. General solution: F(x) + C.
    2. Substitute (x₀, y₀).
    3. Solve for C.
    4. Write the particular solution.
    5. Verify.

  MOTION
    v(t) = ∫ a(t) dt + C₁
    s(t) = ∫ v(t) dt + C₂

  FUNDAMENTAL THEOREM OF CALCULUS
    Part 1: F(x) = ∫ from a to x f(t) dt ⇒ F'(x) = f(x).
    Part 2: ∫ from a to b f(x) dx = F(b) − F(a), where F' = f.

  TERMINOLOGY
    Antidifferentiation = the process of finding F.
    Indefinite integration = the notation ∫ f(x) dx = F(x) + C.

  COMMON MISTAKES TO AVOID
    Missing +C; using power rule at n = −1; forgetting to add 1 to the exponent;
    forgetting to divide by the new exponent; wrong sign for ∫ sin x dx;
    forgetting the 1/k factor for e^(kx) and sin(kx); adding C to each term;
    using ln x instead of ln|x|; skipping verification; adding C to a definite
    integral; splitting products or quotients.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Antidifferentiation is the reverse of differentiation. The process searches
  for a function whose derivative is the given expression; the indefinite integral
  records the entire family of solutions, each differing by a constant.

The five operational truths:

  1. Reverse thinking is the core skill.
       Given an expression, ask: "What function differentiates to this?"
       Every basic antiderivative is a known derivative read backwards.
       The skill is recognising which derivative rule produced the expression.

  2. The reverse power rule is the most-used tool.
       ∫ x^n dx = x^(n+1)/(n+1) + C for n ≠ −1. The one exception is
       ∫ (1/x) dx = ln|x| + C. Almost every polynomial or rational-power
       integrand is handled by these two formulas.

  3. Linearity allows term-by-term processing.
       Constants pull out; sums and differences split into separate integrals.
       This is the exact reverse of the linearity of differentiation, and it is
       what makes polynomials antidifferentiable term by term.

  4. The constant of integration encodes the family of solutions.
       Differentiation destroys constants, so antidifferentiation recovers only
       the family F + C. The constant is determined by an initial condition in
       every applied problem (motion, cost, differential equations) and cancels
       in every definite integral.

  5. Verification by differentiation is the essential habit.
       Differentiating the result must recover the original integrand. This
       catches every common error wrong sign, wrong exponent, missing factor,
       missing +C and it is the operational form of the inverse relationship.
       The Fundamental Theorem of Calculus (Part 2) turns every verified
       antiderivative into a definite-integral evaluator.

Antidifferentiation is not just a formula list it is a procedure, a habit, and
a reverse-thinking skill. The formula list provides the vocabulary; the procedure
provides the grammar; the verification habit provides the correction mechanism.
Together, they make the entire range of elementary functions amenable to integration,
and they form the computational foundation of integral calculus.
  `,
  examples: [
    "∫ 6x dx = 3x^2 + C (reverse thinking: what differentiates to 6x?)",
    "∫ x^5 dx = x^6/6 + C (reverse power rule)",
    "∫ x^4 dx = x^5/5 + C",
    "∫ x^(1/2) dx = (2/3)x^(3/2) + C",
    "∫ x^(−1/2) dx = 2√x + C",
    "∫ x^(−2) dx = −1/x + C",
    "∫ (1/x) dx = ln|x| + C (special case; n = −1 exception to the power rule)",
    "∫ 7x^4 dx = (7/5)x^5 + C (constant multiple rule)",
    "∫ (x^3 + 4x^2 + 5x) dx = x^4/4 + 4x^3/3 + 5x^2/2 + C (sum rule)",
    "∫ (5x^4 − 3x^2) dx = x^5 − x^3 + C (difference rule)",
    "∫ (6x^5 − 4x^3 + 7x − 2) dx = x^6 − x^4 + (7/2)x^2 − 2x + C (polynomial)",
    "∫ (4x^3 + 6x^2 − 2x + 8) dx = x^4 + 2x^3 − x^2 + 8x + C; verified by differentiation",
    "∫ 12 dx = 12x + C (antiderivative of a constant)",
    "∫ e^x dx = e^x + C (e^x is its own derivative)",
    "∫ e^(2x) dx = (1/2)e^(2x) + C (the 1/k factor)",
    "∫ a^x dx = a^x/ln a + C; ∫ 2^x dx = 2^x/ln 2 + C",
    "∫ sin x dx = −cos x + C (negative sign is essential)",
    "∫ cos x dx = sin x + C",
    "∫ sin(3x) dx = −(1/3)cos(3x) + C (scaled argument)",
    "∫ sec² x dx = tan x + C",
    "∫ csc² x dx = −cot x + C",
    "∫ tan x dx = −ln|cos x| + C = ln|sec x| + C",
    "∫ sec x dx = ln|sec x + tan x| + C",
    "Five-step procedure: rewrite integrand, split into terms, apply reverse power rule, simplify, add C and verify",
    "Worked procedure on 4x^3 + 6x^2 − 2x + 8: each term antidifferentiated, combined, C added, verified",
    "Worked procedure on √x + 1/√x: rewritten as x^(1/2) + x^(−1/2), antidifferentiated to (2/3)x^(3/2) + 2√x + C",
    "Verification: d/dx(x^4/4) = x^3 confirms ∫ x^3 dx = x^4/4 + C",
    "Verification: d/dx(−cos x) = sin x confirms ∫ sin x dx = −cos x + C",
    "Verification: d/dx((1/2)e^(2x)) = e^(2x) confirms ∫ e^(2x) dx = (1/2)e^(2x) + C",
    "Verification: d/dx(ln|x|) = 1/x confirms ∫ (1/x) dx = ln|x| + C",
    "Initial value problem: f'(x) = 6x + 4, f(1) = 8 ⇒ f(x) = 3x^2 + 4x + C; 8 = 3 + 4 + C ⇒ C = 1 ⇒ f(x) = 3x^2 + 4x + 1",
    "Initial value problem: dy/dx = x^2 + 1, y(0) = 3 ⇒ y = x^3/3 + x + 3",
    "Initial value problem: f'(x) = 6x, f(2) = 10 ⇒ f(x) = 3x^2 − 2",
    "Motion: a(t) = −g ⇒ v(t) = −gt + v₀, s(t) = −(g/2)t^2 + v₀t + s₀ (kinematic equation)",
    "Motion: a(t) = 6t, v(0) = 2, s(0) = 0 ⇒ v(t) = 3t^2 + 2, s(t) = t^3 + 2t",
    "Motion: v(t) = 6t^2, s(0) = 5 ⇒ s(t) = 2t^3 + 5",
    "Geometric interpretation: F'(x) = 2x reconstructs to F(x) = x^2 + C; different C give vertically shifted parabolas with the same slope at every x",
    "FTC Part 2: ∫ from 1 to 3 x^2 dx = [x^3/3] from 1 to 3 = 26/3",
    "FTC Part 2: ∫ from 0 to π/2 cos x dx = [sin x] from 0 to π/2 = 1",
    "FTC Part 2: ∫ from 1 to e (1/x) dx = [ln|x|] from 1 to e = 1",
    "FTC Part 2: ∫ from 0 to 1 e^x dx = [e^x] from 0 to 1 = e − 1",
    "Differential equation: dy/dx = 2x ⇒ y = x^2 + C; dy/dx = cos x ⇒ y = sin x + C; dy/dx = 1/x ⇒ y = ln|x| + C",
    "Marginal cost: C'(x) = 3x^2 − 12x + 10, C(0) = 500 ⇒ C(x) = x^3 − 6x^2 + 10x + 500 (fixed cost interpretation)",
    "Full pipeline: R'(x) = 100 − 4x, R(0) = 0 ⇒ R(x) = 100x − 2x^2; maximize: R'(x) = 100 − 4x = 0 ⇒ x = 25, R(25) = 1250",
    "Common error: ∫ sin x dx ≠ cos x + C; correct is −cos x + C",
    "Common error: ∫ (1/x) dx cannot use power rule (n = −1 gives division by zero); correct is ln|x| + C",
    "Common error: ∫ e^(2x) dx ≠ e^(2x) + C; correct is (1/2)e^(2x) + C",
    "Common error: ∫ x^4 dx ≠ x^4/4 + C; correct is x^5/5 + C (must add 1 to the exponent)",
    "Common error: ∫ [f(x)·g(x)] dx ≠ ∫ f dx · ∫ g dx; products cannot be split by linearity",
  ],
};

export default topic;