// filename: sigma-notation-calculus.ts

const topic = {
  id: "sigma-notation-calculus",
  title: "Sigma Notation (Summation Notation) A Calculus Perspective",
  summary:
    "Sigma notation is the compact language for sums of many terms. In calculus, it is the notation that makes Riemann sums writable, that turns the definite integral into a limit of sums, that drives the derivation of the integral formulas for x^n from the sum formulas for i, i², i³, that underlies every convergence test for series, and that connects the discrete world of finite sums to the continuous world of integration. This treatment develops the parts of the notation, the index as a dummy variable, the expansion and evaluation of sums, the algebraic properties (linearity, splitting, telescoping), the standard power-sum formulas, the closed forms for ∑i, ∑i², ∑i³, the role of sigma in the Riemann-sum definition of the integral, the evaluation of ∑ from i=1 to n f(x_i) Δx as n → ∞, and the standard pitfalls.",
  details: `
Sigma notation (∑) is a compact notation for the sum of a sequence of terms. In calculus it is far more than a shorthand: it is the notation that makes the Riemann sum writable, that makes the definite integral definable as a limit, and that connects the algebra of finite sums to the analysis of integrals. Every integral formula for a power of x is derived by evaluating a sigma sum in closed form and taking the limit. Every convergence test for series is expressed in sigma notation. Every Riemann-sum approximation of an integral is a sigma expression. This expanded treatment develops the notation, its algebra, the standard closed forms, and its central role in the definition and computation of definite integrals.

  • General form:   ∑ from i=a to b f(i) = f(a) + f(a+1) + … + f(b).
  • Dummy index:    the letter i is a placeholder; any letter can be used.
  • Linearity:      ∑ (αf + βg) = α∑f + β∑g.
  • Splitting:      ∑ from a to b + ∑ from b+1 to c = ∑ from a to c.
  • Power sums:     ∑i = n(n+1)/2,  ∑i² = n(n+1)(2n+1)/6,  ∑i³ = [n(n+1)/2]².
  • Calculus use:   Riemann sums, definite integral definition, series tests.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE PARTS OF SIGMA NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general form is

  ∑ from i=a to b f(i),

where:

  • ∑ is the summation symbol (Greek capital sigma, for "sum").
  • i is the index of summation (a dummy variable).
  • a is the lower limit (where the sum starts).
  • b is the upper limit (where the sum ends).
  • f(i) is the summand (the expression being added).

The sum is defined as

  ∑ from i=a to b f(i) = f(a) + f(a+1) + … + f(b).

Key facts:

  • The index runs through all integers from a to b, inclusive.
  • The index is a dummy variable: the value of the sum does not depend on the letter used. ∑ from i=1 to n i = ∑ from k=1 to n k = ∑ from j=1 to n j.
  • The number of terms is b − a + 1.
  • The summation requires a + 1 = a + 1 (consecutive integers). For a general set of indices, different notation is used.

The dummy-variable property is analogous to the dummy variable in a definite integral:

  ∫ from a to b f(x) dx = ∫ from a to b f(t) dt = ∫ from a to b f(u) du.

In both cases, the letter is a placeholder, and the value depends only on the function, the limits, and the summation/integration operation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EXPANDING AND EVALUATING SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To expand a sigma expression, substitute each integer from the lower limit to the upper limit into the summand, and add the results.

Examples:

  ∑ from i=1 to 4 i = 1 + 2 + 3 + 4 = 10.

  ∑ from i=1 to 4 i² = 1² + 2² + 3² + 4² = 1 + 4 + 9 + 16 = 30.

  ∑ from i=1 to 3 (2i + 1) = (2·1+1) + (2·2+1) + (2·3+1) = 3 + 5 + 7 = 15.

  ∑ from i=3 to 6 i = 3 + 4 + 5 + 6 = 18.

  ∑ from i=1 to 5 3 = 3 + 3 + 3 + 3 + 3 = 15.

  ∑ from i=1 to 3 (i² + 2) = (1+2) + (4+2) + (9+2) = 3 + 6 + 11 = 20.

  ∑ from i=0 to 3 2^i = 2^0 + 2^1 + 2^2 + 2^3 = 1 + 2 + 4 + 8 = 15.

The expansion is exact for finite sums. For a sum with a symbolic upper limit (like ∑ from i=1 to n), the expansion is not possible term by term, and closed forms are used instead (see §4).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE ALGEBRA OF SIGMA NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The summation operator satisfies the following algebraic rules, all of which follow from the associativity and distributivity of ordinary addition and multiplication:

  CONSTANT MULTIPLE:
    ∑ from i=a to b c·f(i) = c · ∑ from i=a to b f(i).

  SUM:
    ∑ from i=a to b [f(i) + g(i)] = ∑ from i=a to b f(i) + ∑ from i=a to b g(i).

  DIFFERENCE:
    ∑ from i=a to b [f(i) − g(i)] = ∑ from i=a to b f(i) − ∑ from i=a to b g(i).

  CONSTANT:
    ∑ from i=a to b c = c(b − a + 1).
    (The number of terms is b − a + 1.)

  SPLITTING:
    ∑ from i=a to c f(i) + ∑ from i=c+1 to b f(i) = ∑ from i=a to b f(i),
    for any c between a and b.

  SHIFTING (re-indexing):
    ∑ from i=a to b f(i) = ∑ from j=a+k to b+k f(j − k).
    The value of the sum is unchanged when the index is shifted, provided the
    summand is adjusted accordingly.

  COMBINED LINEARITY:
    ∑ from i=a to b [αf(i) + βg(i)] = α∑ from i=a to b f(i) + β∑ from i=a to b g(i),
    for any constants α, β.

Worked examples:

  ∑ from i=1 to 4 3i = 3∑ from i=1 to 4 i = 3(10) = 30.

  ∑ from i=1 to 3 (i + 2) = ∑ from i=1 to 3 i + ∑ from i=1 to 3 2 = 6 + 6 = 12.

  ∑ from i=1 to 3 (i − 1) = (0) + (1) + (2) = 3, or ∑ from i=1 to 3 i − ∑ from i=1 to 3 1 = 6 − 3 = 3.

  ∑ from i=1 to n (2i + 3) = 2∑ from i=1 to n i + 3n = n(n+1) + 3n = n² + 4n.

  ∑ from i=1 to n (3i² − 2i + 1) = 3∑ i² − 2∑ i + n
                                 = 3 · n(n+1)(2n+1)/6 − 2 · n(n+1)/2 + n.

These rules are the discrete analogues of the linearity of the integral, and they are what make Riemann sums computable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE STANDARD POWER-SUM FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three fundamental closed forms:

  SUM OF FIRST n INTEGERS:
    ∑ from i=1 to n i = n(n + 1)/2.

  SUM OF SQUARES:
    ∑ from i=1 to n i² = n(n + 1)(2n + 1)/6.

  SUM OF CUBES:
    ∑ from i=1 to n i³ = [n(n + 1)/2]² = n²(n + 1)²/4.

The sum of cubes is the square of the sum of the first n integers a striking identity.

Examples:

  ∑ from i=1 to 10 i = 10 · 11 / 2 = 55.
  ∑ from i=1 to 100 i = 100 · 101 / 2 = 5050.
  ∑ from i=1 to 3 i² = 3 · 4 · 7 / 6 = 14.
  ∑ from i=1 to 10 i² = 10 · 11 · 21 / 6 = 385.
  ∑ from i=1 to 3 i³ = [3 · 4 / 2]² = 36.
  ∑ from i=1 to 10 i³ = [10 · 11 / 2]² = 3025.

Derivation of the first formula (a standard "pairing" argument):

  S = 1 + 2 + … + n.
  S = n + (n−1) + … + 1.
  Adding the two expressions:
    2S = (1 + n) + (2 + (n−1)) + … + (n + 1) = n(n + 1).
  So S = n(n + 1)/2.

The second and third formulas are proved by mathematical induction. In calculus, these three formulas are the standard tools for evaluating Riemann sums and for deriving the integral formulas for x, x², and x³ from the limit definition. They are also used in the convergence of series (e.g., ∑1/n² via comparison with ∑i²).

Higher power sums (∑i⁴, ∑i⁵, …) have analogous but more complicated closed forms. They are rarely needed in elementary calculus because the integral of x⁴ can be obtained by the FTC once the integral formula for x⁴ is known from the power rule. The three standard power sums are the ones that matter for the derivation of the integral formulas for x, x², and x³ from the Riemann-sum definition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. SIGMA NOTATION AND RIEMANN SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Riemann sum is written in sigma notation:

  Sₙ = ∑ from i=1 to n f(xᵢ*) Δx,

where:

  • Δx = (b − a)/n is the width of each subinterval.
  • xᵢ* is a sample point in the i-th subinterval [xᵢ₋₁, xᵢ].
  • f(xᵢ*) is the height of the i-th rectangle.

The three standard choices of sample points:

  Left Riemann sum:
    Lₙ = ∑ from i=1 to n f(xᵢ₋₁) Δx = ∑ from i=0 to n−1 f(xᵢ) Δx.

  Right Riemann sum:
    Rₙ = ∑ from i=1 to n f(xᵢ) Δx.

  Midpoint Riemann sum:
    Mₙ = ∑ from i=1 to n f((xᵢ₋₁ + xᵢ)/2) Δx.

In all three, the sigma notation is what makes the sum writable for arbitrary n, and the sigma algebra (§3) is what makes it computable in closed form.

For an equal partition of [a, b], the sample points are explicit:

  xᵢ = a + i Δx = a + i(b − a)/n.

  So the right Riemann sum is

    Rₙ = ∑ from i=1 to n f(a + i(b − a)/n) · (b − a)/n.

This is a sum of n terms, each depending on i. Using the sigma algebra and the power-sum formulas, it can be reduced to a closed-form expression in n, and then the limit as n → ∞ gives the definite integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. EVALUATING A RIEMANN SUM IN CLOSED FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard procedure for evaluating a Riemann sum in closed form:

  Step 1 Write the sum in sigma notation with explicit xᵢ and Δx.
  Step 2 Expand the summand algebraically.
  Step 3 Apply the sigma algebra to separate into sums of powers of i.
  Step 4 Apply the power-sum formulas.
  Step 5 Simplify to a closed-form expression in n.
  Step 6 Take the limit as n → ∞ to get the definite integral.

Worked example f(x) = x² on [0, 1]:

  Step 1: Δx = 1/n, xᵢ = i/n.
    Rₙ = ∑ from i=1 to n (i/n)² · (1/n) = (1/n³) ∑ from i=1 to n i².

  Step 2–4: ∑ i² = n(n+1)(2n+1)/6, so
    Rₙ = (1/n³) · n(n+1)(2n+1)/6 = (n+1)(2n+1)/(6n²).

  Step 5: Rₙ = (2n² + 3n + 1)/(6n²) = 1/3 + 1/(2n) + 1/(6n²).

  Step 6: lim(n→∞) Rₙ = 1/3.

  So ∫ from 0 to 1 x² dx = 1/3. (Confirmed by FTC: [x³/3] from 0 to 1 = 1/3.)

Worked example f(x) = x on [0, b]:

  Δx = b/n, xᵢ = i b/n.
  Rₙ = ∑ from i=1 to n (i b/n) · (b/n) = (b²/n²) ∑ from i=1 to n i
     = (b²/n²) · n(n+1)/2 = b²(n+1)/(2n) = b²/2 + b²/(2n).
  lim(n→∞) Rₙ = b²/2.
  So ∫ from 0 to b x dx = b²/2. ✔

Worked example f(x) = x³ on [0, 1]:

  Δx = 1/n, xᵢ = i/n.
  Rₙ = ∑ from i=1 to n (i/n)³ · (1/n) = (1/n⁴) ∑ from i=1 to n i³
     = (1/n⁴) · [n(n+1)/2]²
     = n²(n+1)²/(4n⁴)
     = (n+1)²/(4n²)
     = (1 + 1/n)²/4.
  lim(n→∞) Rₙ = 1/4.
  So ∫ from 0 to 1 x³ dx = 1/4. ✔

Worked example f(x) = x² on [0, 2]:

  Δx = 2/n, xᵢ = 2i/n.
  Rₙ = ∑ from i=1 to n (2i/n)² · (2/n) = (8/n³) ∑ from i=1 to n i²
     = (8/n³) · n(n+1)(2n+1)/6
     = 4(n+1)(2n+1)/(3n²)
     = (8n² + 12n + 4)/(3n²)
     = 8/3 + 4/n + 4/(3n²).
  lim(n→∞) Rₙ = 8/3.
  So ∫ from 0 to 2 x² dx = 8/3. ✔

These computations are the canonical examples of evaluating an integral from the Riemann-sum definition. The sigma notation and the power-sum formulas are the two tools that make them possible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. SIGMA NOTATION AND THE DEFINITION OF THE DEFINITE INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral is defined as the limit of Riemann sums:

  ∫ from a to b f(x) dx = lim(n→∞) ∑ from i=1 to n f(xᵢ*) Δx,

where the limit is taken over all partitions whose maximum subinterval width goes to zero.

The sigma notation is what makes this definition writable. Without it, the sum for arbitrary n would be impractical to express, and the limit would be impossible to state precisely.

The definition has three parts:

  • The sigma sum ∑ from i=1 to n f(xᵢ*) Δx is the approximation.
  • The limit lim(n→∞) is the exact value.
  • The integral ∫ from a to b f(x) dx is the limit, provided it exists.

For a continuous function f, the limit exists and is independent of the sample-point choice. For a general Riemann-integrable function, the limit exists as long as the set of discontinuities has measure zero. The definition via sigma notation is the rigorous foundation on which the Fundamental Theorem of Calculus is built.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. SIGMA NOTATION IN SERIES AND CONVERGENCE TESTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In infinite series, sigma notation is the standard notation:

  ∑ from n=1 to ∞ aₙ = a₁ + a₂ + a₃ + ….

The partial sums are

  S_N = ∑ from n=1 to N aₙ,

and the series converges to L if lim(N→∞) S_N = L.

The convergence tests are expressed in sigma notation:

  • COMPARISON TEST:
      If 0 ≤ aₙ ≤ bₙ for all n and ∑ bₙ converges, then ∑ aₙ converges.
  • RATIO TEST:
      If lim(n→∞) |aₙ₊₁/aₙ| = L < 1, then ∑ aₙ converges absolutely.
  • ROOT TEST:
      If lim(n→∞) |aₙ|^(1/n) = L < 1, then ∑ aₙ converges absolutely.
  • INTEGRAL TEST:
      If f is positive, continuous, and decreasing on [1, ∞), then ∑ from n=1 to ∞ f(n) converges if and only if ∫ from 1 to ∞ f(x) dx converges.
  • p-SERIES:
      ∑ from n=1 to ∞ 1/n^p converges if p > 1 and diverges if p ≤ 1.

The integral test is the direct link between sigma notation and integration: it compares the discrete sum ∑f(n) with the continuous integral ∫f(x)dx. The comparison uses the Riemann-sum construction: the sum ∑ from n=1 to ∞ f(n) is bounded above by f(1) + ∫ from 1 to ∞ f(x) dx, and bounded below by ∫ from 1 to ∞ f(x) dx. The integral test is the rigorous statement that the discrete and continuous accumulations converge or diverge together.

The relationship between the discrete sum and the continuous integral is one of the deepest in calculus:

  • The discrete sum ∑ from n=1 to ∞ f(n) is the "sampled" version.
  • The continuous integral ∫ from 1 to ∞ f(x) dx is the "integrated" version.
  • The integral test says they have the same convergence behaviour.
  • For convergent sums, the sum is approximately the integral plus a correction
    (Euler–Maclaurin formula).

Sigma notation is therefore not just a notational convenience for series it is the language that connects the discrete and continuous accumulation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. SPECIAL SUMS TELESCOPING AND GEOMETRIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two special sum patterns appear frequently in calculus:

  TELESCOPING SUM:
    ∑ from i=1 to n [f(i) − f(i−1)] = f(n) − f(0).
    More generally:
    ∑ from i=1 to n [f(i) − f(i+1)] = f(1) − f(n+1).

    All intermediate terms cancel, leaving only the endpoints. Telescoping sums
    are the discrete analogue of the Fundamental Theorem of Calculus (which
    says ∫ from a to b f'(x) dx = f(b) − f(a): the integral of a derivative
    telescopes to the endpoint difference).

    Example:
      ∑ from i=1 to n [1/i − 1/(i+1)] = 1 − 1/(n+1).
      As n → ∞, this converges to 1.

  GEOMETRIC SUM:
    ∑ from i=0 to n r^i = (1 − r^(n+1))/(1 − r)   for r ≠ 1.
    ∑ from i=1 to n r^i = r(1 − r^n)/(1 − r)   for r ≠ 1.

    For |r| < 1, the infinite geometric series converges:
      ∑ from i=0 to ∞ r^i = 1/(1 − r).

    Example:
      ∑ from i=0 to 3 2^i = (1 − 2^4)/(1 − 2) = (1 − 16)/(−1) = 15.
      ∑ from i=0 to ∞ (1/2)^i = 1/(1 − 1/2) = 2.

Telescoping and geometric sums are used in:

  • Integration by parts (the telescoping nature of the discrete counterpart).
  • Convergence of series (geometric series is the reference for comparison).
  • Probability (geometric distribution).
  • The proof of the Fundamental Theorem of Calculus (the telescoping sum is
    the discrete analogue of the endpoint difference).
  • Numerical integration error analysis (the error terms telescope).

The telescoping sum is particularly important because it is the exact discrete analogue of the FTC: the discrete sum of a difference f(i) − f(i−1) collapses to the endpoint difference f(n) − f(0), just as the continuous integral of a derivative f'(x) collapses to the endpoint difference f(b) − f(a). The pattern is the same; the discrete-to-continuous transition is the passage from ∑ to ∫.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. SIGMA NOTATION IN NUMERICAL INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The numerical integration rules are all written in sigma notation:

  TRAPEZOIDAL RULE:
    Tₙ = (Δx/2) [f(x₀) + 2f(x₁) + 2f(x₂) + … + 2f(xₙ₋₁) + f(xₙ)]
       = (Δx/2) [f(x₀) + f(xₙ) + 2∑ from i=1 to n−1 f(xᵢ)].

  SIMPSON'S RULE (n even):
    Sₙ = (Δx/3) [f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + f(xₙ)]
       = (Δx/3) [f(x₀) + f(xₙ) + 4∑ from i odd, 1≤i≤n−1 f(xᵢ) + 2∑ from i even, 2≤i≤n−2 f(xᵢ)].

  MIDPOINT RULE:
    Mₙ = Δx ∑ from i=1 to n f((xᵢ₋₁ + xᵢ)/2).

  LEFT AND RIGHT RIEMANN SUMS:
    Lₙ = Δx ∑ from i=0 to n−1 f(xᵢ),
    Rₙ = Δx ∑ from i=1 to n f(xᵢ).

The sigma notation is what makes these rules writable for arbitrary n, and the error analysis of each rule is expressed in terms of the sigma sum. The standard error bounds:

  |E_T| ≤ (b − a) max|f''| (Δx)² / 12.
  |E_M| ≤ (b − a) max|f''| (Δx)² / 24.
  |E_S| ≤ (b − a) max|f⁽⁴⁾| (Δx)⁴ / 180.

These bounds are derived by analysing the sigma-sum error. The higher-order accuracy of Simpson's rule is a consequence of the cancellation of the leading error terms between adjacent subintervals a cancellation that is visible in the sigma notation as the alternating weights 1, 4, 2, 4, 2, …, 4, 1.

The numerical integration methods are therefore direct applications of sigma notation: each rule is a weighted sum of function values, and the weights are determined by the local polynomial approximation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Expand and evaluate:

  ∑ from i=1 to 5 (3i − 2) = (3·1−2) + (3·2−2) + (3·3−2) + (3·4−2) + (3·5−2)
                         = 1 + 4 + 7 + 10 + 13 = 35.

Problem 2 Apply the power-sum formula:

  ∑ from i=1 to 20 i² = 20 · 21 · 41 / 6 = 17220 / 6 = 2870.

Problem 3 Apply the algebra of sigma:

  ∑ from i=1 to n (4i² − 3i + 2)
    = 4∑ i² − 3∑ i + 2∑ 1
    = 4 · n(n+1)(2n+1)/6 − 3 · n(n+1)/2 + 2n
    = (2/3)n(n+1)(2n+1) − (3/2)n(n+1) + 2n.

Problem 4 Telescoping sum:

  ∑ from i=1 to n [1/i − 1/(i+1)]
    = (1 − 1/2) + (1/2 − 1/3) + … + (1/n − 1/(n+1))
    = 1 − 1/(n+1).

Problem 5 Geometric sum:

  ∑ from i=0 to 5 3^i = (1 − 3^6)/(1 − 3) = (1 − 729)/(−2) = 364.

Problem 6 Riemann sum evaluation:

  Evaluate ∫ from 0 to 1 x³ dx from the definition.
  Δx = 1/n, xᵢ = i/n.
  Rₙ = ∑ from i=1 to n (i/n)³ · (1/n) = (1/n⁴) ∑ i³ = (1/n⁴) [n(n+1)/2]²
     = (n+1)²/(4n²) = (1 + 1/n)²/4.
  lim(n→∞) Rₙ = 1/4.  So ∫ from 0 to 1 x³ dx = 1/4.

Problem 7 Riemann sum evaluation:

  Evaluate ∫ from 0 to 2 (x² + 1) dx from the definition.
  Δx = 2/n, xᵢ = 2i/n.
  Rₙ = ∑ from i=1 to n [(2i/n)² + 1] · (2/n)
     = (2/n) [∑ (4i²/n²) + ∑ 1]
     = (8/n³) ∑ i² + (2/n) · n
     = (8/n³) · n(n+1)(2n+1)/6 + 2
     = (4/3) · (n+1)(2n+1)/n² + 2
     = (4/3) · (2n² + 3n + 1)/n² + 2
     = (8/3) + (4/n) + (4/(3n²)) + 2
     = (14/3) + (4/n) + (4/(3n²)).
  lim(n→∞) Rₙ = 14/3.
  Check by FTC: ∫ from 0 to 2 (x² + 1) dx = [x³/3 + x] from 0 to 2 = 8/3 + 2 = 14/3. ✔

Problem 8 Integral test comparison:

  The p-series ∑ from n=1 to ∞ 1/n² converges because
    ∫ from 1 to ∞ 1/x² dx = [−1/x] from 1 to ∞ = 1, which is finite.
  The comparison is the integral test: the series is bounded above by
    1 + ∫ from 1 to ∞ 1/x² dx = 2, and bounded below by ∫ from 1 to ∞ 1/x² dx = 1.
  So the series converges to a value between 1 and 2 (actual value π²/6 ≈ 1.6449).

Problem 9 Error bound from a numerical rule:

  Estimate ∫ from 0 to 1 e^(−x²) dx using the trapezoidal rule with n = 4,
  and bound the error.
  Δx = 0.25.
  T₄ = (0.25/2)[1 + 2(0.9394) + 2(0.7788) + 2(0.5698) + 0.3679]
     = 0.125[1 + 1.8788 + 1.5576 + 1.1396 + 0.3679]
     = 0.125[5.9439] ≈ 0.7430.
  Error bound: |E_T| ≤ (1)(max|f''|)(0.25)²/12.
  f''(x) = (4x² − 2)e^(−x²), whose maximum on [0, 1] is about 2 (at x = 0).
  So |E_T| ≤ (1)(2)(0.0625)/12 ≈ 0.0104.
  The actual error is about 0.0038, well within the bound.

These examples demonstrate the full range of sigma notation in calculus: expansion and evaluation, power-sum formulas, algebra of sums, telescoping and geometric sums, Riemann-sum evaluation of definite integrals, the integral test for series, and error bounds for numerical integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the starting value.
    ∑ from i=3 to 5 i = 3 + 4 + 5 = 12, not 1 + 2 + 3 + 4 + 5 = 15.

  Mistake 2: Failing to substitute into the entire summand.
    ∑ from i=1 to 3 (i² + 2) = (1+2) + (4+2) + (9+2) = 20, not
    1² + 2² + 3² + 2 = 16.

  Mistake 3: Thinking ∑ means multiplication.
    ∑ is addition. The product symbol is ∏.
    ∑ from i=1 to 4 i = 10; ∏ from i=1 to 4 i = 24.

  Mistake 4: Using the wrong power-sum formula.
    ∑ i = n(n+1)/2, not n(n+1)(2n+1)/6. The latter is ∑ i².

  Mistake 5: Forgetting the number of terms in a constant sum.
    ∑ from i=1 to n c = c·n, not c.
    ∑ from i=3 to 7 c = 5c, not 7c (the number of terms is 7 − 3 + 1 = 5).

  Mistake 6: Mis-shifting the index.
    ∑ from i=1 to n i² = ∑ from j=0 to n−1 (j+1)², not ∑ from j=0 to n−1 j².
    The summand must be adjusted when the index is shifted.

  Mistake 7: Confusing a Riemann sum with an integral.
    The Riemann sum is a finite approximation; the integral is the limit.
    For finite n, ∑ f(xᵢ) Δx ≠ ∫ f(x) dx in general.

  Mistake 8: Forgetting Δx in the Riemann sum.
    ∑ f(xᵢ) Δx, not ∑ f(xᵢ). The Δx factor is essential.

  Mistake 9: Using the wrong sample points.
    Left: xᵢ₋₁ = a + (i−1)Δx.  Right: xᵢ = a + iΔx.
    Midpoint: xᵢ* = a + (i−1/2)Δx.

  Mistake 10: Forgetting to take the limit.
    The Riemann sum alone is an approximation; the integral is the limit
    as n → ∞. Without the limit, the answer is approximate, not exact.

  Mistake 11: Using the wrong power-sum formula in a limit computation.
    In the derivation of ∫x² dx = 1/3, the correct formula is ∑i² = n(n+1)(2n+1)/6.
    Using the ∑i formula gives the wrong answer.

  Mistake 12: Forgetting the geometric sum condition |r| < 1.
    The infinite geometric series ∑ r^i converges only for |r| < 1.
    For |r| ≥ 1, the series diverges.

  Mistake 13: Misapplying the telescoping sum.
    ∑ from i=1 to n [f(i) − f(i−1)] = f(n) − f(0), not f(n).
    The telescoping leaves the endpoint difference, not just the final term.

  Mistake 14: Confusing sigma notation with the integral sign.
    ∑ is summation (discrete); ∫ is integration (continuous). The definite
    integral is the limit of Riemann sums, but the two symbols are not
    interchangeable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  NOTATION
    ∑ from i=a to b f(i) = f(a) + f(a+1) + … + f(b).
    Index i is a dummy variable.
    Number of terms: b − a + 1.

  BASIC EXAMPLES
    ∑ from i=1 to 4 i = 10.
    ∑ from i=1 to 4 i² = 30.
    ∑ from i=1 to 3 (2i + 1) = 15.
    ∑ from i=3 to 6 i = 18.
    ∑ from i=1 to 5 3 = 15.

  ALGEBRA OF SIGMA
    Constant multiple:  ∑ c·f(i) = c·∑ f(i).
    Sum:                ∑ [f(i) + g(i)] = ∑ f(i) + ∑ g(i).
    Difference:         ∑ [f(i) − g(i)] = ∑ f(i) − ∑ g(i).
    Constant:           ∑ from i=a to b c = c(b − a + 1).
    Splitting:          ∑ from a to c f + ∑ from c+1 to b f = ∑ from a to b f.
    Shifting:           ∑ from i=a to b f(i) = ∑ from j=a+k to b+k f(j − k).

  POWER-SUM FORMULAS
    ∑ from i=1 to n i = n(n + 1)/2.
    ∑ from i=1 to n i² = n(n + 1)(2n + 1)/6.
    ∑ from i=1 to n i³ = [n(n + 1)/2]² = n²(n + 1)²/4.

  SPECIAL SUMS
    Telescoping:  ∑ from i=1 to n [f(i) − f(i−1)] = f(n) − f(0).
    Geometric:    ∑ from i=0 to n r^i = (1 − r^(n+1))/(1 − r)  (r ≠ 1).
    Infinite geometric: ∑ from i=0 to ∞ r^i = 1/(1 − r)  (|r| < 1).

  RIEMANN SUMS
    Sₙ = ∑ from i=1 to n f(xᵢ*) Δx.
    Δx = (b − a)/n.
    Left: xᵢ₋₁ = a + (i−1)Δx.  Right: xᵢ = a + iΔx.
    Midpoint: xᵢ* = a + (i−1/2)Δx.

  DEFINITE INTEGRAL AS A LIMIT
    ∫ from a to b f(x) dx = lim(n→∞) ∑ from i=1 to n f(xᵢ*) Δx.

  WORKED RIEMANN-SUM EVALUATIONS
    f(x) = x on [0, b]:    Rₙ = b²(n+1)/(2n) → b²/2.
    f(x) = x² on [0, 1]:   Rₙ = (n+1)(2n+1)/(6n²) → 1/3.
    f(x) = x³ on [0, 1]:   Rₙ = (n+1)²/(4n²) → 1/4.
    f(x) = x² on [0, 2]:   Rₙ = 4(n+1)(2n+1)/(3n²) → 8/3.

  NUMERICAL INTEGRATION (in sigma form)
    Trapezoidal: Tₙ = (Δx/2)[f(x₀) + f(xₙ) + 2∑ from i=1 to n−1 f(xᵢ)].
    Simpson's:   Sₙ = (Δx/3)[f(x₀) + f(xₙ) + 4∑ odd f(xᵢ) + 2∑ even f(xᵢ)].
    Midpoint:    Mₙ = Δx ∑ from i=1 to n f(midpoint).

  SERIES AND CONVERGENCE
    p-series: ∑ 1/n^p converges iff p > 1.
    Geometric: ∑ r^n converges iff |r| < 1.
    Integral test: ∑ f(n) converges iff ∫ from 1 to ∞ f(x) dx converges.

  COMMON MISTAKES
    Forgetting the lower limit; failing to substitute into the entire summand;
    confusing ∑ with ∏; using the wrong power-sum formula; forgetting to count
    the number of terms in a constant sum; mis-shifting the index; confusing
    Riemann sums with integrals; forgetting Δx; using the wrong sample points;
    forgetting the limit; misapplying the telescoping sum; confusing ∑ with ∫.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Sigma notation is the compact language of discrete summation. In calculus,
  it is the notation that makes Riemann sums writable, that turns the definite
  integral into a limit, that drives the derivation of the integral formulas for
  powers of x, that expresses every numerical integration rule, and that
  connects the discrete world of sums to the continuous world of integrals.

The five operational truths:

  1. Sigma notation is a compact notation for finite sums.
       ∑ from i=a to b f(i) = f(a) + f(a+1) + … + f(b). The index is a dummy
       variable, the number of terms is b − a + 1, and the summand can be any
       function of the index. The notation is the discrete analogue of the
       integral, with ∑ replacing ∫ and the finite index range replacing the
       interval of integration.

  2. Sigma notation satisfies linearity and splitting rules.
       ∑ (αf + βg) = α∑f + β∑g, ∑ from a to b = ∑ from a to c + ∑ from c+1 to b.
       These rules are the discrete analogues of the linearity and additivity of
       the integral, and they are what make sums computable by term-by-term
       reduction to standard forms.

  3. The power-sum formulas are the standard closed forms.
       ∑ i = n(n+1)/2, ∑ i² = n(n+1)(2n+1)/6, ∑ i³ = [n(n+1)/2]².
       These three formulas are the tools that make Riemann sums computable in
       closed form, and they are the ones used in the derivation of the integral
       formulas for x, x², and x³ from the limit definition.

  4. The definite integral is the limit of Riemann sums.
       ∫ from a to b f(x) dx = lim(n→∞) ∑ from i=1 to n f(xᵢ*) Δx.
       The sigma notation is what makes the Riemann sum writable for arbitrary
       n, and the limit is what makes the approximation exact. The entire
       structure of integral calculus is built on this definition.

  5. Sigma notation connects discrete sums to continuous integrals.
       The telescoping sum is the discrete analogue of the FTC (∑[f(i) − f(i−1)]
       = f(n) − f(0) vs ∫f'(x) dx = f(b) − f(a)). The integral test compares
       ∑f(n) with ∫f(x) dx. The geometric series is the discrete analogue of
       the exponential integral. The numerical integration rules are weighted
       sigma sums approximating the integral. Sigma notation is therefore not
       just a notation for sums it is the bridge between the discrete and the
       continuous worlds.

Sigma notation is the alphabet of integral calculus. Every Riemann sum is a
sigma expression, every integral is a limit of sigma expressions, every
power-sum formula is a closed form that makes the limit computable, and every
numerical integration rule is a weighted sigma sum. Master the notation, the
algebra, the three power-sum formulas, and the Riemann-sum evaluation procedure,
and the path from finite approximation to exact integral becomes visible:
sigma sum → closed form → limit → integral → FTC → antiderivative evaluation.
  `,
  examples: [
    "∑ from i=1 to 4 i = 1 + 2 + 3 + 4 = 10",
    "∑ from i=1 to 4 i² = 1 + 4 + 9 + 16 = 30",
    "∑ from i=1 to 3 (2i + 1) = 3 + 5 + 7 = 15",
    "∑ from i=3 to 6 i = 3 + 4 + 5 + 6 = 18",
    "∑ from i=1 to 5 3 = 15 (constant sum: 5 terms)",
    "∑ from i=1 to 10 i = 10 · 11 / 2 = 55",
    "∑ from i=1 to 100 i = 100 · 101 / 2 = 5050",
    "∑ from i=1 to 3 i² = 3 · 4 · 7 / 6 = 14",
    "∑ from i=1 to 10 i² = 10 · 11 · 21 / 6 = 385",
    "∑ from i=1 to 3 i³ = [3 · 4 / 2]² = 36",
    "∑ from i=1 to 10 i³ = [10 · 11 / 2]² = 3025",
    "∑ from i=1 to 4 3i = 3 · 10 = 30 (constant multiple rule)",
    "∑ from i=1 to 3 (i + 2) = 6 + 6 = 12 (sum rule)",
    "∑ from i=1 to 3 (i − 1) = 0 + 1 + 2 = 3 (difference rule)",
    "∑ from i=1 to n (2i + 3) = n(n+1) + 3n = n² + 4n",
    "∑ from i=1 to n (3i² − 2i + 1) = 3 · n(n+1)(2n+1)/6 − 2 · n(n+1)/2 + n",
    "Telescoping: ∑ from i=1 to n [1/i − 1/(i+1)] = 1 − 1/(n+1)",
    "Telescoping: ∑ from i=1 to n [f(i) − f(i−1)] = f(n) − f(0)",
    "Geometric: ∑ from i=0 to 5 3^i = (1 − 3^6)/(1 − 3) = 364",
    "Geometric: ∑ from i=0 to ∞ (1/2)^i = 1/(1 − 1/2) = 2",
    "Riemann sum for x on [0, b]: Rₙ = b²(n+1)/(2n) → b²/2",
    "Riemann sum for x² on [0, 1]: Rₙ = (n+1)(2n+1)/(6n²) → 1/3",
    "Riemann sum for x³ on [0, 1]: Rₙ = (n+1)²/(4n²) → 1/4",
    "Riemann sum for x² on [0, 2]: Rₙ = 4(n+1)(2n+1)/(3n²) → 8/3",
    "Riemann sum for x² + 1 on [0, 2]: Rₙ = 14/3 + 4/n + 4/(3n²) → 14/3",
    "Definite integral definition: ∫ from a to b f(x) dx = lim(n→∞) ∑ from i=1 to n f(xᵢ*) Δx",
    "Trapezoidal rule: Tₙ = (Δx/2)[f(x₀) + f(xₙ) + 2∑ from i=1 to n−1 f(xᵢ)]",
    "Simpson's rule: Sₙ = (Δx/3)[f(x₀) + f(xₙ) + 4∑ odd f(xᵢ) + 2∑ even f(xᵢ)] (n even)",
    "Midpoint rule: Mₙ = Δx ∑ from i=1 to n f((xᵢ₋₁ + xᵢ)/2)",
    "Integral test: ∑ 1/n² converges because ∫ from 1 to ∞ 1/x² dx = 1 (finite)",
    "Integral test comparison: 1 ≤ ∑ 1/n² ≤ 1 + ∫ from 1 to ∞ 1/x² dx = 2",
    "p-series: ∑ from n=1 to ∞ 1/n^p converges iff p > 1",
    "Geometric series: ∑ from n=0 to ∞ r^n converges iff |r| < 1",
    "Numerical error bound: |E_T| ≤ (b − a) max|f''| (Δx)²/12 for trapezoidal rule",
    "Numerical error bound: |E_S| ≤ (b − a) max|f⁽⁴⁾| (Δx)⁴/180 for Simpson's rule",
    "Common error: ∑ from i=3 to 5 i = 3 + 4 + 5 = 12, not 1 + 2 + 3 + 4 + 5",
    "Common error: ∑ from i=1 to 3 (i² + 2) = 20, not 1² + 2² + 3² + 2",
    "Common error: ∑ means addition, not multiplication (∏ is the product symbol)",
    "Common error: ∑ i = n(n+1)/2, not n(n+1)(2n+1)/6 (which is ∑ i²)",
    "Common error: ∑ from i=1 to n c = c·n, not c",
    "Common error: forgetting Δx in the Riemann sum ∑ f(xᵢ) Δx",
    "Common error: forgetting to take the limit the Riemann sum is an approximation, not the integral",
    "Common error: telescoping leaves the endpoint difference f(n) − f(0), not just f(n)",
  ],
};

export default topic;