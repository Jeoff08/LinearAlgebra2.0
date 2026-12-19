// filename: properties-of-the-definite-integral-calculus.ts

const topic = {
  id: "properties-of-the-definite-integral-calculus",
  title: "Properties of the Definite Integral A Calculus Perspective",
  summary:
    "The definite integral satisfies a collection of structural properties zero width, reversal, additivity, linearity, constant rule, comparison, positivity, boundedness, absolute-value inequality, and even/odd symmetry. In calculus, these properties are the algebraic rules that make integrals computable and interpretable: linearity is the integral-level statement of the sum and constant multiple rules; additivity makes splitting at discontinuities, zeros, and intersections rigorous; the comparison and boundedness properties are the foundation of the Mean Value Theorem for Integrals and of all integral estimates; the absolute-value inequality is the integral analogue of the triangle inequality; and the even/odd symmetry properties turn many definite integrals into a single half-integral or zero. This treatment develops each property, its proof from the Riemann-sum definition or from the Fundamental Theorem, its interaction with the other properties, its role in estimation and inequality, and the standard applications.",
  details: `
The definite integral satisfies a small collection of structural properties. In introductory calculus these properties are introduced as computational shortcuts; in a calculus course they are the algebraic rules that make the integral a well-behaved operator. Every property follows from the Riemann-sum definition (or, equivalently, from the Fundamental Theorem of Calculus), and every property has a calculus use: linearity drives term-by-term integration, additivity drives splitting at breaks and crossings, comparison drives estimation and the Mean Value Theorem for Integrals, the absolute-value inequality drives error bounds, and symmetry drives shortcuts for even and odd functions.

  • Zero width:       ∫ from a to a f = 0.
  • Reversal:        ∫ from b to a f = −∫ from a to b f.
  • Additivity:      ∫ from a to b f = ∫ from a to c f + ∫ from c to b f.
  • Linearity:       ∫ from a to b (αf + βg) = α∫ from a to b f + β∫ from a to b g.
  • Constant:        ∫ from a to b c dx = c(b − a).
  • Comparison:      f ≥ g on [a, b]  ⇒  ∫ f ≥ ∫ g.
  • Positivity:      f ≥ 0 on [a, b]  ⇒  ∫ f ≥ 0.
  • Negativity:      f ≤ 0 on [a, b]  ⇒  ∫ f ≤ 0.
  • Boundedness:     m ≤ f ≤ M  ⇒  m(b − a) ≤ ∫ f ≤ M(b − a).
  • Absolute value:  |∫ f| ≤ ∫ |f|.
  • Even symmetry:   ∫ from −a to a f = 2∫ from 0 to a f  (f even).
  • Odd symmetry:    ∫ from −a to a f = 0               (f odd).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE RIEMANN-SUM ORIGIN OF ALL THE PROPERTIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every property of the definite integral is a statement about the limit of Riemann sums. The Riemann sum for a partition of [a, b] into n subintervals of width Δx = (b − a)/n is

  Sₙ = Σ from i=1 to n f(xᵢ*) Δx.

Each property follows from the corresponding property of finite sums, taken to the limit:

  • Linearity of sums:     Σ(αf + βg) Δx = α Σf Δx + β Σg Δx.
  • Additivity of sums:    splitting the partition at c gives Σ over [a, c] + Σ over [c, b].
  • Comparison of sums:    if f ≥ g, each term f(xᵢ*) Δx ≥ g(xᵢ*) Δx, so the sums are ordered.
  • Positivity:            if f ≥ 0, every term is non-negative, so the sum is non-negative.
  • Boundedness:           if m ≤ f ≤ M, each term is between m Δx and M Δx, so the sum is
                           between m(b − a) and M(b − a).
  • Absolute value:        |Σ f Δx| ≤ Σ |f| Δx by the triangle inequality for finite sums.
  • Even/odd symmetry:     the partition of [−a, a] pairs x with −x, and the symmetry of f
                           determines whether the paired terms add or cancel.

The limit of each side as n → ∞ (or max Δx → 0) gives the corresponding integral property. This is why the properties are "structural": they are inherited from the algebra of finite sums through the limiting process.

The alternative viewpoint, via the Fundamental Theorem, gives the same properties from the endpoint-difference formula:

  ∫ from a to b f = F(b) − F(a)   (F' = f).

  • Reversal:    F(a) − F(b) = −(F(b) − F(a)).
  • Additivity:  F(c) − F(a) + F(b) − F(c) = F(b) − F(a).
  • Linearity:   if F' = f and G' = g, then (αF + βG)' = αf + βg, so the
                 antiderivative of αf + βg is αF + βG, and the endpoint
                 difference is α(F(b) − F(a)) + β(G(b) − G(a)).
  • Constant:    ∫ c dx = [cx] from a to b = c(b − a).

Both viewpoints (Riemann sums and FTC) give the same properties. The Riemann-sum viewpoint explains why the properties hold for any integrable function; the FTC viewpoint explains why they hold for continuous functions and shows how each property is reflected in the antiderivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. ZERO WIDTH AND REVERSAL THE ORIENTATION PROPERTIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ZERO WIDTH:

  ∫ from a to a f(x) dx = 0.

The interval has length zero, so there is nothing to accumulate. In the Riemann-sum definition, every partition of [a, a] is the trivial partition with one point a and Δx = 0, so every term is zero. In the FTC definition, the endpoint difference is F(a) − F(a) = 0.

REVERSAL:

  ∫ from b to a f(x) dx = −∫ from a to b f(x) dx.

Reversing the limits reverses the orientation of the interval. In the Riemann sum, the width Δx = (a − b)/n is negative when b > a, and the sum changes sign. In the FTC definition, the endpoint difference becomes F(a) − F(b) = −(F(b) − F(a)).

Consequences:

  • Combining zero width and reversal:
      ∫ from a to a f = −∫ from a to a f  ⇒  ∫ from a to a f = 0.
    (Consistency check.)

  • Antisymmetry of the integral as a function of the interval:
      I(a, b) = ∫ from a to b f satisfies I(a, b) = −I(b, a).

  • The reversal property is what makes the FTC formula F(b) − F(a) valid for
    either sign of (b − a). It also allows a definite integral to be evaluated
    with limits in either order, with the sign adjusted.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ADDITIVITY SPLITTING THE INTERVAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ADDITIVITY:

  For any c between a and b,
    ∫ from a to b f(x) dx = ∫ from a to c f(x) dx + ∫ from c to b f(x) dx.

In fact, the identity holds for any real a, b, c, provided f is integrable on the
intervals involved. (This is an extension of the basic statement, and it follows
from the reversal and zero-width properties.)

The additivity property is the formal justification for:

  • Splitting a definite integral at a point where the integrand changes
    formula (piecewise functions).
  • Splitting at a zero of f when computing geometric area (the total area is
    the sum of the absolute values of the signed areas of the pieces).
  • Splitting at a crossing point of two curves when computing the area
    between them.
  • Splitting at a discontinuity or singularity of the integrand, when the
    integral exists only on each piece separately (improper integrals).
  • Deriving the FTC from the Riemann-sum definition (the accumulation function
    A(x) satisfies A(b) − A(a) = (A(b) − A(c)) + (A(c) − A(a)) for any c).

Worked example piecewise integrand:

  f(x) = { x,     0 ≤ x ≤ 1
         { 2 − x, 1 ≤ x ≤ 2

  ∫ from 0 to 2 f dx = ∫ from 0 to 1 x dx + ∫ from 1 to 2 (2 − x) dx
                    = 1/2 + 1/2 = 1.

Worked example geometric area:

  f(x) = x on [−1, 1].
  Signed:  ∫ from −1 to 1 x dx = 0.
  Geometric: |∫ from −1 to 0 x dx| + |∫ from 0 to 1 x dx| = 1/2 + 1/2 = 1.

The additivity property is what makes "split at the zero" a rigorous step, not
just an informal one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. LINEARITY CONSTANT MULTIPLE, SUM, DIFFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three linearity properties:

  CONSTANT MULTIPLE:
    ∫ from a to b c·f(x) dx = c · ∫ from a to b f(x) dx.

  SUM:
    ∫ from a to b [f(x) + g(x)] dx = ∫ from a to b f(x) dx + ∫ from a to b g(x) dx.

  DIFFERENCE:
    ∫ from a to b [f(x) − g(x)] dx = ∫ from a to b f(x) dx − ∫ from a to b g(x) dx.

Combined (the general linearity statement):

  ∫ from a to b [αf(x) + βg(x)] dx = α∫ from a to b f(x) dx + β∫ from a to b g(x) dx,
  for any constants α, β.

Linearity says that the definite integral is a linear operator: it commutes with
finite linear combinations of integrands.

Calculus consequences:

  • Term-by-term integration of polynomials and any finite linear combination
    of integrable functions.
  • Linearity of the antiderivative: if F' = f and G' = g, then
    (αF + βG)' = αf + βg, so ∫ (αf + βg) = α∫ f + β∫ g.
  • Linearity of the accumulation function:
    A(x) = ∫ from a to x (αf + βg) = αA_f(x) + βA_g(x), and differentiating
    gives A'(x) = αf(x) + βg(x), confirming the linearity of the derivative.
  • Linearity of the Riemann sum: each rectangle's contribution is linear in
    the integrand, so the limit is linear in the integrand.

Worked example linearity:

  ∫ from 0 to 2 (3x² + 4x − 5) dx
    = 3∫ from 0 to 2 x² dx + 4∫ from 0 to 2 x dx − 5∫ from 0 to 2 1 dx
    = 3(8/3) + 4(2) − 5(2)
    = 8 + 8 − 10
    = 6.

Worked example constant multiple:

  ∫ from 0 to 3 5x² dx = 5∫ from 0 to 3 x² dx = 5 · 9 = 45.

Linearity is the property that makes the definite integral computable for any
linear combination of elementary functions. It is used in virtually every
definite-integral computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE CONSTANT RULE INTEGRAL OF A CONSTANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONSTANT RULE:

  ∫ from a to b c dx = c(b − a).

Geometrically, the graph of y = c is a horizontal line, and the region under it
from a to b is a rectangle of height c and width b − a, so the area is c(b − a).

Algebraically, this is a special case of the constant multiple rule with f = 1,
since ∫ from a to b 1 dx = b − a (the width of the interval).

Worked examples:

  ∫ from 2 to 6 4 dx = 4(6 − 2) = 16.
  ∫ from −1 to 3 7 dx = 7(3 − (−1)) = 7 · 4 = 28.
  ∫ from 0 to 1 (−3) dx = −3(1 − 0) = −3.

The constant rule is the simplest definite integral, and it is the baseline
against which the other rules are checked. It is also the formula that appears
in every Riemann-sum derivation of a constant integrand.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMPARISON, POSITIVITY, AND NEGATIVITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

COMPARISON:

  If f(x) ≥ g(x) for all x in [a, b], then ∫ from a to b f(x) dx ≥ ∫ from a to b g(x) dx.

POSITIVITY:

  If f(x) ≥ 0 for all x in [a, b], then ∫ from a to b f(x) dx ≥ 0.
  (This is the comparison property with g = 0.)

NEGATIVITY:

  If f(x) ≤ 0 for all x in [a, b], then ∫ from a to b f(x) dx ≤ 0.
  (This is the comparison property with f = 0, or the positivity property
  applied to −f.)

Why they hold: each rectangle of the Riemann sum inherits the inequality of the
integrand, so the sums are ordered, and the limit preserves the order.

Worked examples:

  Since x² + 2 ≥ x² for all x, ∫ from 0 to 3 (x² + 2) dx ≥ ∫ from 0 to 3 x² dx.
  (Directly: 15 + 6 = 21 ≥ 9. ✔)

  Since x² ≥ 0 on ℝ, ∫ from −2 to 2 x² dx = 16/3 ≥ 0. ✔

  Since −x² ≤ 0 on ℝ, ∫ from 0 to 3 (−x²) dx = −9 ≤ 0. ✔

Calculus use:

  • Establishing inequalities between integrals without evaluating them.
  • Bounding an integral whose exact value is unknown by comparing it to a
    simpler integral with a known value.
  • Proving that a quantity defined by an integral is non-negative (e.g., area,
    probability, energy), when the integrand is non-negative.
  • The comparison property is used in the proof of the Mean Value Theorem for
    Integrals (the average value lies between the min and max integrals).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. BOUNDEDNESS RECTANGLE BOUNDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

BOUNDEDNESS:

  If m ≤ f(x) ≤ M for all x in [a, b], then
    m(b − a) ≤ ∫ from a to b f(x) dx ≤ M(b − a).

This is the integral analogue of the comparison property applied to the constant
functions m and M. It says that the integral is bounded between the areas of two
rectangles: one of height m and one of height M, both of width b − a.

Geometric picture:

  • The graph of f lies between the horizontal lines y = m and y = M.
  • The integral lies between the rectangles of heights m and M.
  • The exact area is somewhere in between.

Worked example bounding:

  Suppose 2 ≤ f(x) ≤ 5 on [1, 4].
  Then 2(4 − 1) ≤ ∫ from 1 to 4 f(x) dx ≤ 5(4 − 1),
  i.e., 6 ≤ ∫ from 1 to 4 f(x) dx ≤ 15.

Worked example estimating an integral:

  Estimate ∫ from 0 to 1 e^(−x²) dx using the bounds of e^(−x²) on [0, 1].
  The minimum is e^(−1) ≈ 0.368 (at x = 1), the maximum is 1 (at x = 0).
  So 0.368 · 1 ≤ ∫ from 0 to 1 e^(−x²) dx ≤ 1 · 1,
  i.e., 0.368 ≤ ∫ ≤ 1. (The actual value is ≈ 0.747.)

Calculus use:

  • Bounding integrals that cannot be evaluated exactly.
  • Proving the Mean Value Theorem for Integrals: the average value lies
    between m and M, and the IVT then guarantees that f attains it.
  • Estimating integrals numerically: the bounds provide a guaranteed range.
  • Proving convergence of improper integrals: comparison and boundedness
    together establish whether an integral has a finite limit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE ABSOLUTE-VALUE INEQUALITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ABSOLUTE-VALUE INEQUALITY:

  |∫ from a to b f(x) dx| ≤ ∫ from a to b |f(x)| dx.

The inequality says that the magnitude of the net signed area is at most the total
geometric area. Positive and negative contributions can cancel in the signed
integral, but they add in the integral of the absolute value.

The proof (from the Riemann sum):

  For each subinterval, |f(xᵢ*) Δx| = |f(xᵢ*)| Δx. By the triangle inequality
  for finite sums,
    |Σ f(xᵢ*) Δx| ≤ Σ |f(xᵢ*) Δx| = Σ |f(xᵢ*)| Δx.
  Taking the limit gives the integral inequality.

The inequality is the integral analogue of the triangle inequality |a + b| ≤ |a| + |b|.
It is used throughout analysis, in error bounds, and in proofs of convergence of
series and integrals.

Worked example cancellation:

  f(x) = x on [−1, 1].
  Signed:    ∫ from −1 to 1 x dx = 0.
  Absolute:  ∫ from −1 to 1 |x| dx = 1.
  So |0| ≤ 1, as the inequality states.

Worked example error bound:

  For f(x) = sin x on [0, 2π]:
    Signed:    ∫ from 0 to 2π sin x dx = 0.
    Absolute:  ∫ from 0 to 2π |sin x| dx = 4.
    So |0| = 0 ≤ 4.

Calculus use:

  • Bounding the error in numerical integration: |∫ f − approximation| ≤ ...
  • Proving absolute convergence of improper integrals: if ∫|f| converges,
    then ∫f converges, by the absolute-value inequality.
  • Establishing that two integrals are close when their integrands are close:
    |∫ f − ∫ g| = |∫ (f − g)| ≤ ∫ |f − g|.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. SYMMETRY EVEN FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EVEN FUNCTION:

  A function is even if f(−x) = f(x) for all x in the domain.
  Graphically, even functions are symmetric about the y-axis.

  For an even function on a symmetric interval [−a, a]:
    ∫ from −a to a f(x) dx = 2 ∫ from 0 to a f(x) dx.

Why: the partition of [−a, a] can be paired symmetrically. For each x in [0, a],
the point −x is also in [−a, a], and the values of f at x and at −x are equal.
The Riemann sum over the negative half equals the Riemann sum over the positive
half, so the total is twice the integral on [0, a].

Worked examples:

  f(x) = x² (even):  ∫ from −3 to 3 x² dx = 2∫ from 0 to 3 x² dx = 2(9) = 18.
  f(x) = cos x (even):  ∫ from −π to π cos x dx = 2∫ from 0 to π cos x dx = 2(0) = 0.
  f(x) = |x| (even):  ∫ from −1 to 1 |x| dx = 2∫ from 0 to 1 x dx = 2(1/2) = 1.

Calculus use:

  • The half-interval formula saves half the work.
  • It is the geometric content of the even symmetry of the graph.
  • It is used in Fourier analysis (even functions have cosine series).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. SYMMETRY ODD FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ODD FUNCTION:

  A function is odd if f(−x) = −f(x) for all x in the domain.
  Graphically, odd functions are symmetric about the origin.

  For an odd function on a symmetric interval [−a, a]:
    ∫ from −a to a f(x) dx = 0.

Why: the partition of [−a, a] can be paired symmetrically. The values of f at −x
and at x are opposites, so the Riemann sum over [−a, 0] is the negative of the
Riemann sum over [0, a]. They cancel, so the total integral is zero.

Worked examples:

  f(x) = x³ (odd):    ∫ from −2 to 2 x³ dx = 0.
  f(x) = sin x (odd):  ∫ from −π to π sin x dx = 0.
  f(x) = tan x (odd):  ∫ from −π/4 to π/4 tan x dx = 0.

Calculus use:

  • The odd symmetry property instantly gives the integral as zero.
  • It is the geometric content of the odd symmetry of the graph.
  • It is used in Fourier analysis (odd functions have sine series).
  • It is used in quantum mechanics (expectation values of odd operators in
    symmetric states vanish).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. HOW THE PROPERTIES INTERACT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The properties are not independent they combine to give powerful shortcuts.
Some standard combinations:

  • Additivity + reversal:
      ∫ from b to a f = −∫ from a to b f = −(∫ from a to c f + ∫ from c to b f).
      This extends additivity to intervals that overlap or are out of order.

  • Additivity + symmetry:
      For an even f on [−a, a], ∫ from −a to a f = 2∫ from 0 to a f. For an odd
      f, ∫ from −a to a f = 0. These follow from additivity combined with the
      even/odd properties.

  • Linearity + comparison:
      If f ≥ g on [a, b], then ∫ (f − g) ≥ 0, so ∫ f ≥ ∫ g. The combination
      turns comparison into a statement about the integral of a non-negative
      function.

  • Linearity + boundedness:
      The bounds m(b − a) ≤ ∫ f ≤ M(b − a) are the comparison of f to the
      constant functions m and M, combined with the constant rule.

  • Absolute value + additivity:
      |∫ from a to b f| ≤ ∫ from a to b |f|, and if f changes sign at c, the
      signed integral is ∫ from a to c f + ∫ from c to b f, while the
      absolute-value integral is the sum of the two absolute values on each side.

  • Even/odd + substitution:
      The even/odd rules are often combined with the substitution x → −x to
      simplify integrals on symmetric intervals, and with trigonometric
      identities to compute integrals of products of even and odd functions.

These combinations are the standard toolkit of definite-integral computation.
They are used together in almost every nontrivial definite-integral problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. PROPERTIES AND THE FUNDAMENTAL THEOREM OF CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The properties of the definite integral are compatible with the Fundamental Theorem
of Calculus and are often used in its proof:

  • Part 1: the accumulation function A(x) = ∫ from a to x f(t) dt satisfies
    A(x + h) − A(x) = ∫ from x to x+h f(t) dt (additivity), and the Mean Value
    Theorem for Integrals then gives A(x + h) − A(x) = f(cₕ) h, so
    A'(x) = lim(h→0) f(cₕ) = f(x).

  • Part 2: from Part 1, A is an antiderivative of f. For any other
    antiderivative F, F = A + K (by the kernel of differentiation), and
    F(b) − F(a) = A(b) − A(a) = ∫ from a to b f − 0 = ∫ from a to b f
    (using zero width and additivity).

The properties are therefore not only computational conveniences they are the
structural facts that make the FTC provable. The mean value theorem for integrals,
which itself relies on comparison and boundedness, is the key step in proving
that the accumulation function is an antiderivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Zero width:

  ∫ from 3 to 3 (x² + 1) dx = 0.  (Zero-width property.)

Problem 2 Reversal:

  Suppose ∫ from 1 to 4 x dx = 15/2. Then ∫ from 4 to 1 x dx = −15/2.
  (Reversal property.)

Problem 3 Additivity:

  ∫ from 0 to 5 x² dx = ∫ from 0 to 2 x² dx + ∫ from 2 to 5 x² dx.

  Direct: [x³/3] from 0 to 5 = 125/3.
  Split: 8/3 + [x³/3] from 2 to 5 = 8/3 + (125/3 − 8/3) = 8/3 + 117/3 = 125/3. ✔

Problem 4 Linearity:

  ∫ from 0 to 2 (3x² + 4x − 5) dx
    = 3∫ from 0 to 2 x² dx + 4∫ from 0 to 2 x dx − 5∫ from 0 to 2 1 dx
    = 3(8/3) + 4(2) − 5(2) = 8 + 8 − 10 = 6.

Problem 5 Constant:

  ∫ from 2 to 6 4 dx = 4(6 − 2) = 16.

Problem 6 Comparison:

  Since x² + 2 ≥ x² on [0, 3],
    ∫ from 0 to 3 (x² + 2) dx ≥ ∫ from 0 to 3 x² dx.
  Check: 9 + 6 = 15 ≥ 9. ✔

Problem 7 Boundedness:

  Suppose 2 ≤ f(x) ≤ 5 on [1, 4].
  Then 2(3) ≤ ∫ from 1 to 4 f dx ≤ 5(3), i.e., 6 ≤ ∫ ≤ 15.

Problem 8 Absolute value:

  |∫ from 0 to 2π sin x dx| ≤ ∫ from 0 to 2π |sin x| dx.
  Left: |0| = 0. Right: 4. So 0 ≤ 4. ✔

Problem 9 Even symmetry:

  ∫ from −3 to 3 x² dx = 2∫ from 0 to 3 x² dx = 2(9) = 18.

Problem 10 Odd symmetry:

  ∫ from −2 to 2 x³ dx = 0.  (x³ is odd.)

Problem 11 Combination:

  ∫ from −1 to 1 (x³ + x²) dx
    = ∫ from −1 to 1 x³ dx + ∫ from −1 to 1 x² dx   (linearity)
    = 0 + 2∫ from 0 to 1 x² dx                       (odd + even)
    = 2(1/3) = 2/3.

Problem 12 Geometric area:

  ∫ from −2 to 2 |x| dx = 2∫ from 0 to 2 x dx = 2(2) = 4.
  (|x| is even, so use the even rule.)

Problem 13 Geometric area with sign change:

  f(x) = x² − 1 on [−2, 2].
  Zeros at x = ±1.
  Signed integral: ∫ from −2 to 2 (x² − 1) dx = [x³/3 − x] from −2 to 2 = 4/3.
  Geometric area:
    |∫ from −2 to −1 (x² − 1) dx| + |∫ from −1 to 1 (x² − 1) dx| + |∫ from 1 to 2 (x² − 1) dx|
    = |2/3| + |−4/3| + |2/3| = 8/3.
  Note: the signed integral (4/3) is not the geometric area (8/3) because f
  is negative on (−1, 1). The additivity property is used to split at the zeros,
  and the absolute-value property is used to sum the absolute values of the
  pieces.

These examples cover every property and several combinations. The last example
shows why the properties must be used together: additivity to split, positivity/
negativity to determine sign, absolute value to get geometric area.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Reversing the limits without changing the sign.
    ∫ from b to a f = −∫ from a to b f. Forgetting the minus sign gives the
    negative of the correct answer.

  Mistake 2: Forgetting the constant rule's interval length.
    ∫ from a to b c dx = c(b − a), not c·b − a or c·b.

  Mistake 3: Applying the comparison property with the wrong direction.
    f ≥ g ⇒ ∫ f ≥ ∫ g. Reversing the inequality is a sign error.

  Mistake 4: Using the absolute-value inequality as an equality.
    |∫ f| ≤ ∫ |f| is an inequality. Equality holds only when f has constant sign
    on [a, b] (or when the integrand is a.e. non-negative or a.e. non-positive).
    Treating it as an equality gives wrong bounds.

  Mistake 5: Applying the even/odd rules on a non-symmetric interval.
    ∫ from −a to a f = 2∫ from 0 to a f requires the interval to be symmetric.
    For a general interval [a, b], the symmetry rules do not apply directly.

  Mistake 6: Forgetting that the even/odd rules require the function to be
  even or odd.
    Not every symmetric-looking function is even or odd. Check f(−x) = f(x)
    (even) or f(−x) = −f(x) (odd) explicitly.

  Mistake 7: Splitting an integral at a point outside the interval.
    Additivity requires the split point c to be in [a, b]. Splitting at a point
    outside gives ∫ from a to b f = ∫ from a to c f + ∫ from c to b f only if
    c is between a and b; for c outside, use reversal to bring it back into the
    interval.

  Mistake 8: Misusing linearity with products or quotients.
    ∫ (f · g) ≠ ∫ f · ∫ g. Linearity applies to sums and constant multiples,
    not to products or quotients.

  Mistake 9: Forgetting the sign of the integral for a function below the axis.
    ∫ from a to b f < 0 when f < 0 on [a, b]. The integral is signed, not
    geometric.

  Mistake 10: Using the boundedness property without continuity.
    The bounds m(b − a) ≤ ∫ f ≤ M(b − a) require m and M to be the actual
    minimum and maximum of f on [a, b]. For discontinuous f, m and M may not
    exist (use inf and sup instead, with the appropriate care).

  Mistake 11: Forgetting that additivity extends to any c.
    The identity ∫ from a to b f = ∫ from a to c f + ∫ from c to b f holds for
    any c, not just c between a and b. But the interpretation as "first part +
    second part" is clearest when c is between a and b.

  Mistake 12: Forgetting the sign of f when computing geometric area.
    The geometric area is ∫ |f|, not ∫ f. If f changes sign, split at the zeros
    and take absolute values of each piece.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ORIENTATION
    Zero width:        ∫ from a to a f = 0.
    Reversal:          ∫ from b to a f = −∫ from a to b f.

  ADDITIVITY
    ∫ from a to b f = ∫ from a to c f + ∫ from c to b f.
    (Holds for any real a, b, c.)

  LINEARITY
    Constant multiple: ∫ from a to b c f = c ∫ from a to b f.
    Sum:               ∫ from a to b (f + g) = ∫ from a to b f + ∫ from a to b g.
    Difference:        ∫ from a to b (f − g) = ∫ from a to b f − ∫ from a to b g.
    General:           ∫ from a to b (αf + βg) = α∫ from a to b f + β∫ from a to b g.

  CONSTANT
    ∫ from a to b c dx = c(b − a).

  COMPARISON AND BOUNDS
    Comparison:        f ≥ g on [a, b] ⇒ ∫ from a to b f ≥ ∫ from a to b g.
    Positivity:        f ≥ 0 on [a, b] ⇒ ∫ from a to b f ≥ 0.
    Negativity:        f ≤ 0 on [a, b] ⇒ ∫ from a to b f ≤ 0.
    Boundedness:       m ≤ f ≤ M on [a, b] ⇒ m(b − a) ≤ ∫ from a to b f ≤ M(b − a).

  ABSOLUTE VALUE
    |∫ from a to b f| ≤ ∫ from a to b |f|.

  SYMMETRY
    Even:              f(−x) = f(x) ⇒ ∫ from −a to a f = 2∫ from 0 to a f.
    Odd:               f(−x) = −f(x) ⇒ ∫ from −a to a f = 0.

  COMBINED SHORTCUTS
    Piecewise integrand: split at the break point (additivity).
    Sign-changing integrand: split at the zeros and sum |pieces| for geometric
      area, or sum pieces with signs for signed area.
    Between curves: split at the intersection points (additivity), use
      "top minus bottom" on each piece.
    Symmetric interval: use the even/odd rules to reduce or eliminate the integral.
    Estimating: use comparison and boundedness to bracket the integral.

  RELATION TO THE FUNDAMENTAL THEOREM
    Additivity + MVTI are the key steps in proving FTC Part 1:
      A(x + h) − A(x) = ∫ from x to x+h f = f(cₕ) h, so A'(x) = f(x).
    Reversal + zero width + additivity give the endpoint formula:
      ∫ from a to b f = F(b) − F(a).

  COMMON MISTAKES
    Reversing the limits without flipping the sign.
    Forgetting the interval length in the constant rule.
    Reversing the direction of the comparison inequality.
    Treating |∫ f| ≤ ∫ |f| as an equality.
    Applying even/odd rules on non-symmetric intervals.
    Forgetting to check whether a function is actually even or odd.
    Splitting outside the interval without using reversal.
    Using linearity with products or quotients.
    Forgetting the sign of the integral for a function below the axis.
    Using the boundedness property without checking the bounds.
    Forgetting the sign of f when computing geometric area.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The definite integral is a linear, additive, order-preserving operator on
  intervals. Its properties are the algebraic and order rules that make it
  computable and interpretable.

The five operational truths:

  1. The integral respects orientation and additivity.
       Reversing the limits flips the sign; splitting the interval adds the
       pieces. These two rules make the integral a well-defined signed
       accumulation with the right algebraic behaviour under changes of
       interval.

  2. The integral is linear.
       ∫(αf + βg) = α∫f + β∫g. Linearity is the integral-level statement of
       the linearity of the Riemann sum and of the linearity of the
       antiderivative. It is what makes term-by-term integration valid for
       every linear combination of integrable functions.

  3. The integral respects order.
       f ≥ g ⇒ ∫f ≥ ∫g; f ≥ 0 ⇒ ∫f ≥ 0; f ≤ 0 ⇒ ∫f ≤ 0; m ≤ f ≤ M ⇒
       m(b − a) ≤ ∫f ≤ M(b − a). These order properties are the basis of
       every integral estimate and of the Mean Value Theorem for Integrals.

  4. The absolute-value inequality bounds the signed integral by the geometric
     integral.
       |∫f| ≤ ∫|f|. The signed integral can cancel; the absolute-value integral
       cannot. This inequality is the integral analogue of the triangle inequality
       and is the standard tool for error bounds and absolute convergence.

  5. Symmetry gives instant shortcuts on symmetric intervals.
       Even f: ∫ from −a to a f = 2∫ from 0 to a f.
       Odd f:  ∫ from −a to a f = 0.
     The even/odd rules turn many integrals into a single half-integral or zero,
     saving work and exposing the symmetry of the integrand.

The properties of the definite integral are not a list to memorise. They are the
structural facts that make the integral a well-behaved mathematical object:
linear, additive, order-preserving, and symmetric under the natural symmetries
of the integrand. Once these are understood, every definite-integral problem
becomes a systematic application of the right property split at the breaks,
apply linearity to the terms, use the comparison or boundedness to estimate,
use the absolute-value inequality to bound, and use the even/odd rules to
exploit symmetry. The properties are the grammar of the definite integral.
  `,
  examples: [
    "Zero width: ∫ from 3 to 3 (x² + 1) dx = 0",
    "Reversal: if ∫ from 1 to 4 x dx = 15/2, then ∫ from 4 to 1 x dx = −15/2",
    "Additivity: ∫ from 0 to 5 x² dx = ∫ from 0 to 2 x² dx + ∫ from 2 to 5 x² dx = 125/3",
    "Constant multiple: ∫ from 0 to 3 5x² dx = 5∫ from 0 to 3 x² dx = 5 · 9 = 45",
    "Sum: ∫ from 0 to 2 (x² + 3x) dx = ∫ from 0 to 2 x² dx + ∫ from 0 to 2 3x dx = 8/3 + 6 = 26/3",
    "Difference: ∫ from 0 to 2 (x² − x) dx = 8/3 − 2 = 2/3",
    "Linearity: ∫ from 0 to 2 (3x² + 4x − 5) dx = 3(8/3) + 4(2) − 5(2) = 6",
    "Constant rule: ∫ from 2 to 6 4 dx = 4(6 − 2) = 16",
    "Constant rule: ∫ from −1 to 3 7 dx = 7(3 − (−1)) = 28",
    "Comparison: x² + 2 ≥ x² on [0, 3] ⇒ ∫ from 0 to 3 (x² + 2) dx ≥ ∫ from 0 to 3 x² dx (15 ≥ 9)",
    "Positivity: x² ≥ 0 on ℝ ⇒ ∫ from −2 to 2 x² dx = 16/3 ≥ 0",
    "Negativity: −x² ≤ 0 on ℝ ⇒ ∫ from 0 to 3 (−x²) dx = −9 ≤ 0",
    "Boundedness: 2 ≤ f(x) ≤ 5 on [1, 4] ⇒ 6 ≤ ∫ from 1 to 4 f dx ≤ 15",
    "Boundedness estimate: e^(−1) ≤ ∫ from 0 to 1 e^(−x²) dx ≤ 1",
    "Absolute value: |∫ from 0 to 2π sin x dx| = 0 ≤ ∫ from 0 to 2π |sin x| dx = 4",
    "Absolute value: |∫ from −1 to 1 x dx| = 0 ≤ ∫ from −1 to 1 |x| dx = 1",
    "Even: ∫ from −3 to 3 x² dx = 2∫ from 0 to 3 x² dx = 18",
    "Even: ∫ from −π to π cos x dx = 2∫ from 0 to π cos x dx = 0 (still 0 because cos integrates to 0 on [0, π]... actually 2(sin π − sin 0) = 0)",
    "Even: ∫ from −1 to 1 |x| dx = 2∫ from 0 to 1 x dx = 1",
    "Odd: ∫ from −2 to 2 x³ dx = 0",
    "Odd: ∫ from −π to π sin x dx = 0",
    "Combination: ∫ from −1 to 1 (x³ + x²) dx = 0 + 2∫ from 0 to 1 x² dx = 2/3",
    "Geometric area of x² − 1 on [−2, 2]: split at x = ±1, sum |pieces| = 2/3 + 4/3 + 2/3 = 8/3",
    "Geometric area vs signed: ∫ from −2 to 2 (x² − 1) dx = 4/3 (signed), ∫ from −2 to 2 |x² − 1| dx = 8/3 (geometric)",
    "FTC proof connection: A(x + h) − A(x) = ∫ from x to x+h f = f(cₕ)h (additivity + MVTI), so A'(x) = f(x)",
    "FTC endpoint formula: ∫ from a to b f = F(b) − F(a) follows from additivity, zero width, and the kernel of differentiation",
    "Common error: reversing limits without flipping sign ∫ from b to a f = −∫ from a to b f, not +∫",
    "Common error: treating |∫f| ≤ ∫|f| as equality the inequality can be strict when f changes sign",
    "Common error: applying even/odd rules on non-symmetric intervals symmetry requires [−a, a]",
    "Common error: using linearity with products ∫(f·g) ≠ ∫f · ∫g",
    "Common error: forgetting the interval length in the constant rule ∫ c dx = c(b − a), not c·b",
  ],
};

export default topic;