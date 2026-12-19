// filename: absolute-value-calculus.ts

const topic = {
  id: "absolute-value-calculus",
  title: "Absolute Value A Calculus Perspective",
  summary:
    "Absolute value as distance from zero, examined through the calculus lens: piecewise structure, one-sided limits, continuity versus differentiability at the corner x = 0, integration, the triangle inequality, and applications in optimization and error analysis.",
  details: `
Absolute value is defined as the distance of a number from zero on the real number line. In a calculus course, however, absolute value is far more than a notational convenience it is a source of piecewise behavior, corners, non-differentiability, and subtle limit phenomena. This treatment expands the basic idea into the calculus concepts that depend on it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DEFINITION AS A PIECEWISE FUNCTION (CALCULUS VIEWPOINT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The algebraic definition

  |x| = { x,   if x ≥ 0
        { -x,  if x < 0

is the calculus-relevant form. Every calculus operation limits, derivatives, integrals is applied piece by piece on each branch. The absolute value is not a single smooth formula; it is a piecewise-defined function whose pieces meet at a corner.

Immediate consequences:
  • Domain: all real numbers.
  • Range: [0, ∞).
  • No single differentiable expression describes |x| on any interval containing 0.

This piecewise structure is the root cause of every interesting calculus property that follows.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. LIMITS INVOLVING ABSOLUTE VALUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because |x| changes formula at 0, limits at 0 must be handled with one-sided limits.

  2.1 One-sided limits at zero

    lim (x→0⁺) |x| = lim (x→0⁺) x  = 0
    lim (x→0⁻) |x| = lim (x→0⁻) (-x) = 0

  Since both one-sided limits agree:
    lim (x→0) |x| = 0

  The limit exists but the slopes on either side do not agree (see Section 4).

  2.2 A classic "limit does not exist" example

    lim (x→0) |x| / x

  From the right:
    |x| / x = x / x = 1

  From the left:
    |x| / x = (-x) / x = -1

  The one-sided limits differ, so the limit does not exist.
  This is the standard illustration of why one-sided limits matter.

  2.3 Limits of expressions like |x - a|

  Because |x - a| → 0 if and only if x → a, we get the useful equivalence:

    lim (x→a) f(x) = L   ⇔   lim (x→a) |f(x) - L| = 0

  This is the rigorous "distance" formulation of a limit: f(x) approaches L exactly when the distance |f(x) - L| shrinks to zero. The absolute value encodes the ε–δ idea directly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONTINUITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The function f(x) = |x| is continuous everywhere, including at 0, because

  lim (x→0) |x| = 0 = |0|

More generally, |g(x)| is continuous wherever g is continuous, since the absolute value is continuous and the composition of continuous functions is continuous.

  Theorem.
    If g is continuous at a, then |g| is continuous at a.

Absolute value never introduces a discontinuity it only introduces corners. That distinction is central to Section 4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DIFFERENTIABILITY AND THE CORNER AT x = 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  4.1 The derivative away from zero

  For x > 0:  |x| = x,   so d/dx |x| = 1
  For x < 0:  |x| = -x,  so d/dx |x| = -1

  Thus:
    d/dx |x| = sgn(x) = { 1,  if x > 0
                        { -1, if x < 0

  where sgn is the sign function.

  4.2 Why the derivative fails at 0

  Using the limit definition at x = 0:

    f'(0) = lim (h→0) ( |0 + h| - |0| ) / h
          = lim (h→0) |h| / h

  But this limit was computed in Section 2.2: the right-hand limit is 1 and the left-hand limit is -1. Since they differ, f'(0) does not exist.

    Left-hand derivative:   f'_-(0) = -1
    Right-hand derivative:  f'_+(0) = +1

  The graph has a sharp corner at the origin. This is the canonical example of a function that is continuous but not differentiable at a point a fact used to justify why differentiability is a stronger condition than continuity.

  4.3 Differentiability of |g(x)|

  For a differentiable g, the chain rule gives:

    d/dx |g(x)| = sgn(g(x)) · g'(x),   provided g(x) ≠ 0

  This formula breaks down wherever g(x) = 0 and g'(x) ≠ 0, because at such points |g| has a corner. If g(x₀) = 0 and also g'(x₀) = 0, the situation is more delicate and may still be differentiable (e.g., g(x) = x² gives |x²| = x², differentiable everywhere). This subtlety matters in optimization, where |g| appears in penalty terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. ABSOLUTE VALUE IN INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  5.1 Integrating |x|

  Because |x| is piecewise, integrals must be split at 0:

    ∫ from -a to a |x| dx
      = ∫ from -a to 0 (-x) dx + ∫ from 0 to a x dx
      = a²/2 + a²/2
      = a²

  More generally:
    ∫ |x| dx = (x|x|)/2 + C

  which can be verified by differentiating (product rule + sign function).

  5.2 Integrals that define absolute value

  A calculus fact: absolute value can be defined via an integral,

    |x| = ∫ from 0 to x sgn(t) dt

  This makes explicit that |x| is the "accumulated signed slope" flat in sign, positive in result. It connects absolute value to the Fundamental Theorem of Calculus.

  5.3 Integrals producing absolute value

  Integrals of the form:

    ∫ g'(x)/g(x) dx = ln|g(x)| + C

  The absolute value is essential because ln is only defined for positive arguments, but the antiderivative must be valid on intervals where g may be negative. This is one of the most common places absolute value appears in a calculus course.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE TRIANGLE INEQUALITY (ANALYSIS PREVIEW)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The triangle inequality:

  |a + b| ≤ |a| + |b|

is the cornerstone of estimates in calculus and analysis. It lets you bound |f(x) - L| by splitting into manageable pieces.

The reverse triangle inequality:

  ||a| - |b|| ≤ |a - b|

These inequalities are used constantly in ε–δ proofs, in convergence arguments, and in vector norms. The absolute value is the one-dimensional prototype of a norm.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY ALGEBRAIC PROPERTIES (WITH CALCULUS RELEVANCE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Property              Statement                          Calculus use
  ─────────────────────────────────────────────────────────────────────────────
  Non-negativity        |x| ≥ 0                            Range, distance bounds
  Definiteness          |x| = 0  ⇔  x = 0                  Limit definition
  Symmetry              |-x| = |x|                         Even function, graph symmetry
  Multiplicativity      |xy| = |x||y|                      Scaling in derivatives/integrals
  Quotient              |x/y| = |x|/|y|                    Simplifying limits
  Triangle inequality   |x + y| ≤ |x| + |y|                ε–δ estimates
  Reverse triangle      ||x| - |y|| ≤ |x - y|              Bounding differences

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. ABSOLUTE VALUE IN OPTIMIZATION AND MODELING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In calculus-based optimization, absolute value often appears in penalty functions and error measures:

  • Least absolute deviations: minimize Σ |xᵢ - μ|. The solution is the median; the objective is non-differentiable at the data points, requiring subgradient methods.

  • L1 regularization: λ Σ |wᵢ| in machine learning. The non-differentiability at 0 promotes sparsity.

  • Distance/error terms: |f(x) - T| measures deviation from a target T.

The non-differentiability at the kink is not a nuisance it is the feature that makes these methods behave differently from squared-error methods.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. ABSOLUTE VALUE OF COMPLEX NUMBERS (PREVIEW)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For z = a + bi:

  |z| = √(a² + b²)

the distance from the origin in the complex plane. This is differentiable in a real sense away from 0, but not complex-differentiable anywhere a striking contrast with the real case, and a preview of why complex analysis is so different.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Absolute value = distance = magnitude without direction.

In calculus this translates into three operational truths:

  1. Limits:
       |f(x) - L| → 0  is the rigorous meaning of  f(x) → L.

  2. Differentiability:
       |x| is continuous everywhere but has a corner at 0,
       so it is not differentiable there the classic counterexample
       separating continuity from differentiability.

  3. Integration:
       Piecewise behavior forces splitting integrals at zeros of the argument,
       and ln|g(x)| arises naturally as an antiderivative.

Mastering absolute value at this level is essential: it is the simplest function that exhibits a corner, and corners are precisely what calculus must handle with one-sided limits, piecewise derivatives, and split integrals. Everything more advanced norms, subgradients, penalty methods, ε–δ proofs builds on this one humble V-shaped graph.
  `,
  examples: [
    "lim (x→0⁺) |x| = 0 and lim (x→0⁻) |x| = 0, so lim (x→0) |x| = 0",
    "lim (x→0) |x|/x does not exist (right limit = 1, left limit = -1)",
    "d/dx |x| = sgn(x) = 1 for x > 0, -1 for x < 0",
    "f'(0) does not exist for f(x) = |x| (left derivative -1, right derivative +1)",
    "f(x) = |x| is continuous everywhere but not differentiable at x = 0",
    "d/dx |g(x)| = sgn(g(x)) · g'(x) for g(x) ≠ 0",
    "∫ from -a to a |x| dx = a²",
    "∫ |x| dx = (x|x|)/2 + C",
    "|x| = ∫ from 0 to x sgn(t) dt",
    "∫ g'(x)/g(x) dx = ln|g(x)| + C",
    "Triangle inequality: |a + b| ≤ |a| + |b|",
    "Reverse triangle inequality: ||a| - |b|| ≤ |a - b|",
    "Least absolute deviations minimize Σ|xᵢ - μ| → median (non-differentiable at data points)",
    "L1 regularization λΣ|wᵢ| promotes sparsity via non-differentiability at 0",
  ],
};

export default topic;