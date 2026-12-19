// filename: continuity-of-a-function-calculus.ts

const topic = {
  id: "continuity-of-a-function-calculus",
  title: "Continuity of a Function at a Number A Calculus Perspective",
  summary:
    "A function is continuous at a if f(a) exists, lim(x→a) f(x) exists, and lim(x→a) f(x) = f(a). In calculus, continuity is the hypothesis of the Intermediate Value Theorem and the Extreme Value Theorem, a necessary condition for differentiability (though not sufficient |x| at 0), the condition under which limits can be passed through functions, and the property that makes Riemann integration well-behaved. This treatment develops the ε–δ definition, the algebra of continuous functions, the classification of discontinuities, one-sided and endpoint continuity, and the role of continuity in every major theorem of calculus.",
  details: `
Continuity is introduced in Algebra as "the graph has no break, hole, or jump." In Calculus, continuity is the precise condition that makes the subject work: limits can be passed through continuous functions, the Intermediate Value Theorem and Extreme Value Theorem apply only to continuous functions, differentiability requires continuity, and Riemann integrals are defined for functions that are continuous (or nearly so). This expanded treatment traces continuity from its three-condition definition into the ε–δ formalism and the theorems it supports.

  • Three-condition definition:  f(a) exists; lim(x→a) f(x) exists; lim(x→a) f(x) = f(a).
  • ε–δ form:                   ∀ε > 0 ∃δ > 0: |x - a| < δ ⇒ |f(x) - f(a)| < ε.
  • Key theorems:               IVT, EVT.
  • Key relationship:           Differentiable ⇒ Continuous (but NOT conversely).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE THREE-CONDITION DEFINITION (AND WHAT FAILS WHEN EACH FAILS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A function f is continuous at x = a if and only if all three conditions hold:

  Condition 1:  f(a) is defined.
  Condition 2:  lim(x→a) f(x) exists (finite).
  Condition 3:  lim(x→a) f(x) = f(a).

What each failure produces:

  • If Condition 1 fails (f(a) undefined) but Condition 2 holds,
    the discontinuity is REMOVABLE. The limit exists; the value does not.
    Example:  f(x) = (x² - 4)/(x - 2) at x = 2.
      lim(x→2) f(x) = 4, but f(2) is undefined.
      Redefine f(2) = 4 and the function becomes continuous.

  • If Condition 2 fails because one-sided limits disagree,
    the discontinuity is a JUMP.
    Example:  f(x) = { 1, x < 0 ; 3, x ≥ 0 } at x = 0.
      lim(x→0⁻) = 1, lim(x→0⁺) = 3. No two-sided limit.

  • If Condition 2 fails because the limit is infinite,
    the discontinuity is INFINITE (vertical asymptote).
    Example:  f(x) = 1/(x - 2) at x = 2.
      lim(x→2⁻) = -∞, lim(x→2⁺) = +∞.

  • If Condition 3 fails (limit exists, f(a) exists, but they differ),
    the discontinuity is also REMOVABLE redefine f(a) to equal the limit.
    Example:  f(x) = { 3, x ≠ 2 ; 7, x = 2 } at x = 2.
      lim(x→2) f(x) = 3, but f(2) = 7.
      Redefine f(2) = 3 to remove the discontinuity.

The classification of discontinuities is therefore a direct consequence of which condition fails, and in what way.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE ε–δ DEFINITION OF CONTINUITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three-condition definition is the *operational* version. The rigorous definition is ε–δ:

  f is continuous at a  ⇔  for every ε > 0 there exists δ > 0 such that
                            |x - a| < δ  ⇒  |f(x) - f(a)| < ε.

Compare with the ε–δ definition of a limit:

  lim(x→a) f(x) = L  ⇔  for every ε > 0 there exists δ > 0 such that
                         0 < |x - a| < δ  ⇒  |f(x) - L| < ε.

The two definitions differ in exactly two places:
  (i)  Continuity does NOT require 0 < |x - a| (the point a itself is allowed).
  (ii) Continuity requires the target value to be f(a), not an arbitrary L.

The equivalence is exactly the statement "lim(x→a) f(x) = f(a)."

Reading the ε–δ definition geometrically:
  • For every vertical band of half-width ε around f(a), there is a horizontal
    band of half-width δ around a such that the graph over that band stays
    inside the vertical band.
  • Continuity at a means: no matter how tight the vertical tolerance, we can
    find a horizontal tolerance that keeps the output within it.

Worked example prove f(x) = 3x + 2 is continuous at x = 1 using ε–δ:

  Need: for every ε > 0, find δ > 0 such that |x - 1| < δ ⇒ |(3x + 2) - 5| < ε.
  Simplify:  |(3x + 2) - 5| = |3x - 3| = 3|x - 1|.
  Want:      3|x - 1| < ε  ⇔  |x - 1| < ε/3.
  Choose:    δ = ε/3.
  Then |x - 1| < δ = ε/3 ⇒ 3|x - 1| < ε ⇒ |f(x) - f(1)| < ε.  ∎

Every "prove continuity" exercise in a rigorous course is an ε–δ problem of this form solving |f(x) - f(a)| < ε for |x - a| < δ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ONE-SIDED CONTINUITY AND ENDPOINT CONTINUITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Left-continuity at a:   lim(x→a⁻) f(x) = f(a).
Right-continuity at a:  lim(x→a⁺) f(x) = f(a).

Full continuity at a  ⇔  both left- and right-continuous at a.

Why one-sided continuity matters:

  • Piecewise functions at a join point may be continuous from one side but
    not the other.
    Example:  f(x) = { x, x ≥ 0 ; x + 1, x < 0 } at x = 0.
      Right-continuous: lim(x→0⁺) x = 0 = f(0). ✔
      Left-continuous:  lim(x→0⁻) (x + 1) = 1 ≠ 0. ✘
      So f is right-continuous but not continuous at 0.

  • ENDPOINT CONTINUITY:  at a domain endpoint, only one-sided continuity is
    meaningful.
    Example:  f(x) = √x on [0, ∞).
      At x = 0, only the right-hand limit exists: lim(x→0⁺) √x = 0 = f(0).
      So f is continuous at 0 *relative to its domain*.

  • EVT requires continuity on a CLOSED interval [a, b]. "Continuous on [a, b]"
    means continuous on (a, b) plus one-sided continuity at a from the right
    and at b from the left.
    Without the endpoint condition, EVT fails: f(x) = x on (0, 1) is continuous
    but attains neither max nor min.

One-sided continuity is not a technicality it is exactly what makes the Extreme Value Theorem and the Fundamental Theorem of Calculus work on closed intervals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ALGEBRA OF CONTINUOUS FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Continuity is preserved by the basic operations and by composition:

  If f and g are continuous at a, then the following are also continuous at a:

    • f + g
    • f - g
    • f · g
    • f / g,   provided g(a) ≠ 0
    • |f|
    • c · f,   for any constant c
    • fⁿ,      for any positive integer n
    • f(g(x))  (composition), provided f is continuous at g(a)

  If g is continuous at a and f is continuous at g(a), then f ∘ g is
  continuous at a.

This algebra is what allows us to conclude immediately that polynomials, rational functions (on their domains), exponentials, logarithms, and trigonometric functions are continuous everywhere on their domains.

  Example:  h(x) = (x² + 1)/(x - 3)
    Numerator x² + 1 is a polynomial continuous everywhere.
    Denominator x - 3 is a polynomial continuous everywhere, nonzero for x ≠ 3.
    So h is continuous on (-∞, 3) ∪ (3, ∞) its entire domain.

  Example:  h(x) = sin(x²)
    x² is continuous; sin is continuous everywhere; composition is continuous
    everywhere.

The algebra of continuity is why, in practice, almost every function encountered in calculus is continuous on its domain the discontinuity exceptions are isolated and can be identified by finding where the operations break down (denominator zero, square root of negative, log of non-positive, etc.).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CONTINUITY OF ELEMENTARY FUNCTIONS THE STANDARD LIST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every elementary function is continuous on its domain:

  Polynomials:              continuous on ℝ.
  Rational functions:       continuous on their domain (exclude zeros of denominator).
  Exponential (aˣ, eˣ):     continuous on ℝ.
  Logarithmic (logₐ x, ln x): continuous on (0, ∞).
  Sine and cosine:          continuous on ℝ.
  Tangent:                  continuous on ℝ \ {π/2 + nπ}.
  Square root (√x):         continuous on [0, ∞).
  Absolute value (|x|):     continuous on ℝ.
  Inverse trig (arcsin, arctan): continuous on their domains.

The key exception family: RATIONAL FUNCTIONS AT THEIR POLES. These are exactly the points where continuity fails infinite discontinuities at vertical asymptotes, or removable discontinuities at holes (where numerator and denominator vanish simultaneously).

The standard list is the practical foundation of continuity checking: for any combination of elementary functions, identify the breakdown points of each operation, and the function is continuous everywhere else.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. CONTINUITY AND DIFFERENTIABILITY THE ONE-WAY IMPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The relationship between continuity and differentiability is directional:

  Theorem.  If f is differentiable at a, then f is continuous at a.

  Proof sketch:  If f'(a) exists, then
    lim(h→0) [f(a + h) - f(a)] = lim(h→0) [ (f(a + h) - f(a))/h · h ]
    = f'(a) · 0 = 0.
    So lim(h→0) f(a + h) = f(a), which is continuity at a.  ∎

  The converse is FALSE: continuity does not imply differentiability.

  The canonical counterexample:
    f(x) = |x| is continuous at 0 but not differentiable at 0.
    f'(0⁺) = 1, f'(0⁻) = -1 the one-sided derivatives exist but differ,
    so the two-sided derivative does not exist.

  Other continuous-but-not-differentiable examples:
    • f(x) = √x at x = 0  (vertical tangent; f'(0⁺) = +∞)
    • f(x) = x^(2/3) at x = 0  (cusp)
    • Weierstrass function continuous everywhere, differentiable nowhere
      (a pathological example showing the gap can be as wide as possible)

This one-way implication is one of the first theorems of differential calculus, and it establishes the hierarchy:

  Differentiable at a  ⇒  Continuous at a  ⇒  lim(x→a) f(x) exists.

  The reverse implications are all false:
    Continuous ⇏ Differentiable
    Limit exists ⇏ Continuous (if f(a) is undefined or wrong)

Continuity is the weaker, more prevalent condition. Most functions encountered in calculus are continuous on their domains; far fewer are differentiable at every point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. CLASSIFYING DISCONTINUITIES FOUR TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Discontinuities are classified by which condition fails and how:

  REMOVABLE (hole):
    lim(x→a) f(x) exists, but either f(a) is undefined or f(a) ≠ lim(x→a) f(x).
    The discontinuity can be "removed" by redefining f(a) = lim(x→a) f(x).
    Example:  f(x) = (x² - 4)/(x - 2) at x = 2.

  JUMP (gap):
    lim(x→a⁻) f(x) ≠ lim(x→a⁺) f(x), both finite.
    The graph jumps from one value to another.
    Example:  f(x) = { 1, x < 0 ; 3, x ≥ 0 } at x = 0.

  INFINITE (vertical asymptote):
    At least one one-sided limit is ±∞.
    Example:  f(x) = 1/(x - 2) at x = 2; f(x) = tan x at x = π/2.

  OSCILLATING (essential):
    The function oscillates infinitely often near a, with no limit.
    Example:  f(x) = sin(1/x) at x = 0 as x → 0, sin(1/x) oscillates
              between -1 and 1 infinitely often; lim does not exist.

The four types exhaust all discontinuities of real functions and are precisely the four ways the limit conditions can fail.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. CONTINUITY AND THE INTERMEDIATE VALUE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Intermediate Value Theorem (IVT):

  If f is continuous on [a, b] and k is any number between f(a) and f(b),
  then there exists at least one c ∈ (a, b) with f(c) = k.

Continuity is essential the theorem is FALSE without it:

  Counterexample:  f(x) = { -1, x < 0 ; 1, x ≥ 0 } on [-1, 1].
    f(-1) = -1, f(1) = 1, so k = 0 is "between" the endpoint values.
    But there is no c with f(c) = 0 the function jumps over zero.
    Continuity fails at x = 0, and the IVT conclusion fails.

IVT is used to prove the existence of roots:
  If f is continuous on [a, b] and f(a) and f(b) have opposite signs,
  then there is a root in (a, b). This is the foundation of the bisection
  method for numerical root-finding and of many existence proofs in analysis.

IVT also guarantees that a continuous function defined on an interval takes
every value between its extreme values i.e., its range is an interval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. CONTINUITY AND THE EXTREME VALUE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Extreme Value Theorem (EVT):

  If f is continuous on a CLOSED interval [a, b], then f attains both a
  maximum value M and a minimum value m on [a, b].

Both hypotheses are essential:

  • Closed interval is essential:
    f(x) = x on (0, 1) continuous but open interval has no maximum or
    minimum on (0, 1).

  • Continuity is essential:
    f(x) = { 1/x, x ≠ 0 ; 0, x = 0 } on [-1, 1] discontinuous at 0 is
    unbounded and has no maximum.

EVT is the theoretical basis of optimization:

  To find the absolute maximum and minimum of a continuous function on
  [a, b], evaluate f at all critical points in (a, b) and at the endpoints.
  The largest and smallest values are the absolute extrema.

Without EVT, there is no guarantee that a maximum or minimum exists the optimization problem could have no solution. The theorem is what makes the closed-interval optimization algorithm valid.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. CONTINUITY AND INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The relationship between continuity and Riemann integration is:

  Theorem.  If f is continuous on [a, b], then f is Riemann integrable on [a, b].

More generally:

  • A bounded function with finitely many discontinuities on [a, b] is
    Riemann integrable.
  • A function continuous on [a, b] except at finitely many points (or even
    countably many points of measure zero) is Riemann integrable.

Continuity ensures that the upper and lower Riemann sums converge to the same value, which is the definition of integrability. Discontinuities make the sums potentially disagree; the theorem says that finitely many discontinuities do not break integrability, only infinitely dense ones (like the Dirichlet function on [0, 1]: 1 on rationals, 0 on irrationals) do.

The Fundamental Theorem of Calculus also uses continuity:

  If f is continuous on [a, b] and F(x) = ∫ from a to x f(t) dt,
  then F'(x) = f(x) on (a, b).

Continuity of f is what makes F differentiable with F' = f.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. UNIFORM CONTINUITY (PREVIEW)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Ordinary continuity is LOCAL it is a property of f at a point a. The δ may depend on both ε and a:

  f is continuous on I  ⇔  for every a ∈ I and ε > 0, there exists δ(a, ε) > 0
                           such that |x - a| < δ ⇒ |f(x) - f(a)| < ε.

Uniform continuity is GLOBAL δ depends only on ε, not on a:

  f is uniformly continuous on I  ⇔  for every ε > 0, there exists δ(ε) > 0
                                     such that |x - y| < δ ⇒ |f(x) - f(y)| < ε,
                                     for all x, y ∈ I.

  Theorem.  If f is continuous on a closed interval [a, b], then f is uniformly
            continuous on [a, b].

Uniform continuity is the property needed for rigorous proofs of integrability and for the interchange of limits. It is the strongest form of continuity that can be guaranteed on a closed interval, and it connects continuity to the completeness of ℝ.

  Example a function continuous but NOT uniformly continuous:
    f(x) = 1/x on (0, 1) is continuous, but not uniformly continuous.
    As x → 0⁺, the graph gets arbitrarily steep; for any fixed δ, we can find
    two points within δ of each other whose f-values differ by more than 1.
    On [1, ∞) the same function is uniformly continuous the domain matters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE CHECKING PROCEDURE (CALCULUS-LEVEL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given f and a point a, check continuity as follows:

  Step 1 Compute f(a). If it is undefined, the function is not continuous
           at a. (Classify: removable if the limit exists; otherwise, jump/
           infinite/oscillating depending on the limit behaviour.)

  Step 2 Compute lim(x→a⁻) f(x), using the appropriate piece of the function.
           If it is ±∞, the discontinuity is infinite.

  Step 3 Compute lim(x→a⁺) f(x).

  Step 4 Compare the two one-sided limits. If unequal (and both finite), the
           discontinuity is a jump. If equal, set L = that common value.

  Step 5 Compare L with f(a). If L = f(a), the function is continuous at a.
           If L ≠ f(a), the discontinuity is removable.

  Step 6 Confirm: f(a) exists, lim(x→a) f(x) exists, lim(x→a) f(x) = f(a).
           All three must hold.

For a continuous function defined by an expression on an interval, continuity is automatic by the algebra of continuous functions (§4). The procedure is needed only at piecewise boundaries, at domain endpoints, and at points where the expression's operations break down.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. FULL WORKED EXAMPLE PIECEWISE CONTINUITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem:  Determine whether f is continuous at x = 2, where

  f(x) = { x² - 1,    if x < 2
         { 3,         if x = 2
         { 2x - 1,   if x > 2

  Step 1 f(2):
    By the definition, f(2) = 3.

  Step 2 Left-hand limit:
    For x < 2, f(x) = x² - 1.
    lim(x→2⁻) (x² - 1) = 4 - 1 = 3.

  Step 3 Right-hand limit:
    For x > 2, f(x) = 2x - 1.
    lim(x→2⁺) (2x - 1) = 4 - 1 = 3.

  Step 4 Compare one-sided limits:
    Both are 3. So lim(x→2) f(x) = 3 exists.

  Step 5 Compare limit with function value:
    lim(x→2) f(x) = 3 = f(2).

  Conclusion: f is continuous at x = 2.

Now modify the function to create a removable discontinuity:

  f(x) = { x² - 1,    if x < 2
         { 5,         if x = 2
         { 2x - 1,   if x > 2

  Same left-hand limit 3, same right-hand limit 3, same limit 3.
  But f(2) = 5 ≠ 3.

  Conclusion: f is discontinuous at x = 2, and the discontinuity is
  REMOVABLE (redefine f(2) = 3 to repair).

Now create a jump discontinuity:

  f(x) = { x² - 1,    if x < 2
         { 5,         if x ≥ 2

  Left-hand limit:  3.  Right-hand limit:  f(2) = 5.
  The one-sided limits disagree, so the discontinuity is a JUMP.

Now create an infinite discontinuity:

  f(x) = { 1/(x - 2),    if x ≠ 2
         { 0,           if x = 2

  Left-hand limit: -∞.  Right-hand limit: +∞.
  The discontinuity is INFINITE (vertical asymptote at x = 2).

This single family of examples exhibits the entire classification.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. CONTINUITY IN MULTIVARIABLE CALCULUS (PREVIEW)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definition extends naturally to functions of several variables:

  f(x, y) is continuous at (a, b)  ⇔  lim((x, y)→(a, b)) f(x, y) = f(a, b).

The ε–δ form uses the Euclidean distance:

  ∀ε > 0 ∃δ > 0:  √((x - a)² + (y - b)²) < δ ⇒ |f(x, y) - f(a, b)| < ε.

The complications of multivariable limits make multivariable continuity subtler:
  • The limit must exist and be the same along every path approaching (a, b).
  • Path-dependent limits (e.g., f(x, y) = xy/(x² + y²) at the origin limit
    is 0 along axes but 1/2 along y = x) are the source of discontinuities.
  • The algebra of continuity (sums, products, quotients, compositions) carries
    over verbatim.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THREE-CONDITION DEFINITION
    f continuous at a  ⇔  f(a) exists  AND  lim(x→a) f(x) exists
                          AND  lim(x→a) f(x) = f(a).

  ε–δ DEFINITION
    f continuous at a  ⇔  ∀ε > 0 ∃δ > 0: |x - a| < δ ⇒ |f(x) - f(a)| < ε.

  ONE-SIDED CONTINUITY
    Left-continuous:   lim(x→a⁻) f(x) = f(a)
    Right-continuous:  lim(x→a⁺) f(x) = f(a)
    Full continuity:   both.

  DISCONTINUITY TYPES
    Removable:    limit exists but f(a) undefined or f(a) ≠ limit.
    Jump:         one-sided limits exist and are unequal.
    Infinite:     at least one one-sided limit is ±∞.
    Oscillating:  the limit does not exist for any other reason.

  CONTINUOUS ELEMENTARY FUNCTIONS
    Polynomials:             continuous on ℝ.
    Rational:                continuous on domain (exclude zeros of denominator).
    Exponential, sine, cosine: continuous on ℝ.
    Logarithmic:             continuous on (0, ∞).
    Square root:             continuous on [0, ∞).
    Tangent:                 continuous on ℝ \ {π/2 + nπ}.
    Absolute value:          continuous on ℝ.

  ALGEBRA OF CONTINUITY
    Sum, difference, product, quotient (denominator ≠ 0), absolute value,
    constant multiple, positive integer power, and composition of continuous
    functions are continuous.

  CONTINUITY AND DIFFERENTIABILITY
    Differentiable at a  ⇒  Continuous at a.   (Converse false: |x| at 0.)

  KEY THEOREMS (all require continuity)
    IVT:  f continuous on [a, b]  ⇒  f takes every value between f(a) and f(b).
    EVT:  f continuous on [a, b]  ⇒  f attains a max and a min on [a, b].
    Integrability:  f continuous on [a, b]  ⇒  f is Riemann integrable on [a, b].
    FTC:  f continuous  ⇒  F(x) = ∫ from a to x f(t) dt is differentiable with F' = f.

  UNIFORM CONTINUITY
    Continuous on a closed [a, b]  ⇒  uniformly continuous on [a, b].

  CONTINUITY IN HIGHER DIMENSIONS
    f(x, y) continuous at (a, b)  ⇔  limit exists and equals f(a, b),
    regardless of the path of approach.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  A function is continuous at a point when the limit and the function value agree.
  Continuity is the condition that makes limits well-behaved and the hypothesis
  of the central theorems of calculus.

The five operational truths:

  1. Continuity is "lim f = f(a)."
       The three-condition definition (f(a) exists, lim exists, lim = f(a))
       and the ε–δ definition are two faces of the same statement.
       Continuity means: as x approaches a, f(x) approaches f(a).

  2. Discontinuities are classified by which condition fails.
       Removable (limit exists, value doesn't match).
       Jump (one-sided limits disagree).
       Infinite (limit is ±∞).
       Oscillating (limit does not exist).
     Each type is a specific failure of the limit conditions.

  3. Differentiable ⇒ Continuous, but NOT conversely.
       Continuity is the necessary but insufficient condition for differentiability.
       The absolute value at 0 is the canonical counterexample.
       The hierarchy is:  differentiable  ⇒  continuous  ⇒  limit exists.

  4. Continuity is the hypothesis of the big theorems.
       IVT (every intermediate value is attained).
       EVT (max and min exist on closed intervals).
       Riemann integrability (continuous functions are integrable).
       FTC (the antiderivative is differentiable with F' = f).
     Every theorem that guarantees the existence of something uses continuity
     as its hypothesis.

  5. The algebra of continuity makes almost everything continuous.
       Polynomials, rationals, exponentials, logarithms, sines, cosines, and
       compositions thereof are continuous on their domains. Discontinuities
       appear only where operations break down denominators, radicals,
       logarithms, piecewise boundaries, and domain endpoints.

Continuity is not a technical condition to be checked and forgotten. It is the
property that guarantees that limits pass through functions, that equations have
solutions, that extrema exist, and that integrals are defined. It is the first
major concept of calculus because almost everything else depends on it.
  `,
  examples: [
    "f(x) = x² + 3x + 1 is continuous at x = 2: f(2) = 11, lim(x→2) f(x) = 11 (all three conditions hold)",
    "ε–δ proof that f(x) = 3x + 2 is continuous at x = 1: choose δ = ε/3, from |3x - 3| < ε ⇔ |x - 1| < ε/3",
    "Piecewise continuity: f(x) = {x + 1, x < 2; x² - 1, x ≥ 2} is continuous at x = 2 (both sides = 3, f(2) = 3)",
    "One-sided continuity: f(x) = {x, x ≥ 0; x + 1, x < 0} is right-continuous at 0 but not left-continuous",
    "Endpoint continuity: f(x) = √x is continuous at 0 relative to its domain [0, ∞)",
    "Algebra of continuity: h(x) = (x² + 1)/(x - 3) is continuous on (-∞, 3) ∪ (3, ∞)",
    "Algebra of continuity: h(x) = sin(x²) is continuous everywhere (composition of continuous functions)",
    "Removable discontinuity: f(x) = (x² - 4)/(x - 2) at x = 2 limit = 4, f(2) undefined; repair by defining f(2) = 4",
    "Removable discontinuity (value mismatch): f(x) = {3, x ≠ 2; 7, x = 2} at x = 2 limit = 3 ≠ f(2) = 7",
    "Jump discontinuity: f(x) = {1, x < 0; 3, x ≥ 0} at x = 0 lim(x→0⁻) = 1 ≠ lim(x→0⁺) = 3",
    "Infinite discontinuity: f(x) = 1/(x - 2) at x = 2 lim(x→2⁻) = -∞, lim(x→2⁺) = +∞ (vertical asymptote)",
    "Infinite discontinuity: tan x at x = π/2 vertical asymptote; undefined at the pole",
    "Oscillating discontinuity: f(x) = sin(1/x) at x = 0 oscillates between -1 and 1, no limit",
    "Differentiable ⇒ continuous: if f'(a) exists, then lim(h→0) [f(a+h) - f(a)] = f'(a)·0 = 0",
    "Continuous ⇏ differentiable: f(x) = |x| is continuous at 0 but f'(0⁺) = 1 ≠ f'(0⁻) = -1",
    "Continuous but not differentiable: f(x) = √x at 0 (vertical tangent); f(x) = x^(2/3) at 0 (cusp)",
    "IVT: if f is continuous on [a,b] and f(a) < 0 < f(b), there is c with f(c) = 0",
    "IVT fails without continuity: f(x) = {-1, x<0; 1, x≥0} on [-1,1] jumps over 0, no root of f(c) = 0",
    "EVT: f continuous on closed [a,b] ⇒ attains max and min; f(x) = x on (0,1) has no extrema because the interval is open",
    "Riemann integrability: f continuous on [a,b] ⇒ f is Riemann integrable on [a,b]",
    "FTC: if f is continuous on [a,b], then F(x) = ∫ from a to x f(t) dt is differentiable with F'(x) = f(x)",
    "Uniform continuity: f continuous on closed [a,b] ⇒ uniformly continuous on [a,b]; f(x) = 1/x on (0,1) is not uniformly continuous",
    "Piecewise discontinuity modification: f(x) = {x²-1, x<2; 5, x=2; 2x-1, x>2} has removable discontinuity at x=2 (limit = 3, f(2) = 5)",
    "Jump modification: f(x) = {x²-1, x<2; 5, x≥2} has jump discontinuity at x=2 (lim from left = 3, lim from right = 5)",
    "Multivariable continuity: f(x,y) = xy/(x²+y²) at origin limit 0 along axes, 1/2 along y=x ⇒ not continuous",
    "Continuity and sign preservation: if f is continuous at a and f(a) > 0, then f > 0 on some neighborhood of a",
    "Continuity of inverse: if f is continuous and strictly monotone on an interval, its inverse is continuous",
  ],
};

export default topic;