// filename: sets-real-numbers-inequalities-calculus.ts

const topic = {
  id: "sets-real-numbers-inequalities-calculus",
  title: "Sets, Real Numbers, and Inequalities A Calculus Perspective",
  summary:
    "Sets, the real number system, and inequalities as the foundational language of calculus: domains and solution sets as sets, the completeness of ℝ as the reason limits and the Intermediate and Extreme Value Theorems work, interval notation distinguishing open intervals (differentiability) from closed intervals (continuity, EVT, FTC), and inequalities as the form of ε–δ definitions, sign charts, monotonicity intervals, and convergence bounds.",
  details: `
Sets, real numbers, and inequalities are introduced in Algebra as the basic language for describing numbers and relationships. In Calculus, they are not background material they are the *substance* of the definitions. A limit is a statement about inequalities. A derivative is defined on an open interval. The Intermediate Value Theorem and the Extreme Value Theorem are theorems about the completeness of the real numbers. This expanded treatment traces each foundational concept into the calculus machinery it makes possible.

  • Sets:            domains, ranges, solution sets, neighborhoods.
  • Real numbers:    the complete ordered field no gaps, so limits can exist.
  • Inequalities:    the form of ε–δ definitions, sign analysis, and interval descriptions.
  • Interval notation: open intervals for differentiability, closed intervals for EVT/FTC.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. SETS AS THE LANGUAGE OF CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A set is a well-defined collection of distinct objects. In calculus, almost every object of study is a set:

  • Domain of f:         the set of all valid inputs.
  • Range of f:          the set of all outputs.
  • Solution set:        {x ∈ ℝ | f(x) = 0}, {x ∈ ℝ | f(x) > 0}, etc.
  • Interval of increase: {x | f'(x) > 0}.
  • Neighborhood of a:   {x | |x - a| < δ} the set in which limits are taken.
  • Set of discontinuities, set of critical points, set of inflection points.

Notation recap:
  ∈   belongs to           3 ∈ {1, 2, 3}
  ∉   does not belong      7 ∉ {1, 2, 3}
  ⊆   subset               {1, 2} ⊆ {1, 2, 3}
  ∅   empty set            {x | x > 5 and x < 2} = ∅
  ∪   union                A ∪ B elements in A or B
  ∩   intersection         A ∩ B elements in both A and B

Calculus relevance:
  • The domain of a combination (f + g, fg, f/g, f ∘ g) is an intersection of sets see the Operations on Functions topic.
  • The solution set of f'(x) > 0 is the interval of increase; f'(x) < 0 is the interval of decrease.
  • The ε–δ definition of a limit is a statement about sets: for every ε > 0, there exists δ > 0 such that x ∈ (a - δ, a + δ) \ {a} implies f(x) ∈ (L - ε, L + ε).

Sets are not decorative notation they are how calculus states *where* things happen.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE REAL NUMBER SYSTEM AND WHY CALCULUS NEEDS ℝ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The real numbers ℝ are the numbers representable on a number line. The hierarchy:

  ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ
  ℕ = {1, 2, 3, ...}          natural numbers
  ℤ = {..., -2, -1, 0, 1, 2, ...}   integers
  ℚ = {a/b | a, b ∈ ℤ, b ≠ 0}       rationals
  ℝ = ℚ ∪ (irrationals)             reals

In Algebra, this is a classification exercise. In Calculus, ℝ is essential because of a property ℚ does **not** have: **completeness**.

  Completeness axiom:
    Every nonempty subset of ℝ that is bounded above has a least upper bound (supremum) in ℝ.

Why this matters three foundational calculus theorems *require* completeness:

  1. Intermediate Value Theorem (IVT):
       If f is continuous on [a, b] and k is between f(a) and f(b),
       then there exists c ∈ (a, b) with f(c) = k.
     Proof depends on the completeness of ℝ the set {x ∈ [a, b] | f(x) ≤ k}
     has a supremum c, and continuity forces f(c) = k.

  2. Extreme Value Theorem (EVT):
       If f is continuous on a closed interval [a, b], then f attains a
       maximum and a minimum on [a, b].
     Again, completeness guarantees the supremum of the range is attained.

  3. Monotone Convergence Theorem:
       Every bounded monotone sequence of real numbers converges.
     In ℚ, this fails: the sequence 1, 1.4, 1.41, 1.414, ... (approximating √2)
     is bounded and increasing but has no limit in ℚ, because √2 ∉ ℚ.

The gaps in ℚ are *exactly* the irrational numbers. Calculus needs those gaps filled, because limits must exist. Without completeness, the derivative could fail to exist even for "nice" functions, and the integral could fail to converge for no visible reason.

  Irrational numbers in calculus:
    π  appears in trigonometric limits (lim (x→0) sin x / x = 1 uses the geometry of the circle)
    e  the base of the natural exponential, defined as lim (n→∞) (1 + 1/n)ⁿ
    √2 the classic counterexample to rationality, and a working example of a limit
          that exists in ℝ but not in ℚ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DENSITY AND THE CONTINUUM LIMITS APPROACH THROUGH GAPS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two properties of ℝ that matter for limits:

  Density of ℚ:
    Between any two distinct real numbers, there is a rational number.
    (And also an irrational number.)

  Consequence for limits:
    You can approach any real number a from either side through rationals
    *and* through irrationals. This is why the definition of a limit must
    use "0 < |x - a| < δ" it must include *all* points near a, not just
    the rational ones.

  Example a function discontinuous everywhere:
    f(x) = { 1, if x ∈ ℚ ; 0, if x ∉ ℚ }
    This function has no limit anywhere. Its existence shows why continuity and
    differentiability require care: they are not automatic consequences of being
    "defined everywhere."

The number line is a *continuum*: no gaps, infinitely many points between any two. Every limit in calculus is taken in this continuum. In ℚ, some limits would not exist; in ℝ, they do.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. INEQUALITIES THE FORM OF CALCULUS DEFINITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An inequality compares two quantities and describes a *range* of values rather than a single value. In Algebra, inequalities are solved as exercises. In Calculus, they are the *form* of the definitions.

  Inequality symbols:
    >   greater than           x > 3
    <   less than              x < 3
    ≥   greater than or equal  x ≥ 3
    ≤   less than or equal     x ≤ 3

The three calculus definitions that are literally inequalities:

  1. Limit (ε–δ form):
       lim (x→a) f(x) = L  means:
       for every ε > 0, there exists δ > 0 such that
         0 < |x - a| < δ  ⇒  |f(x) - L| < ε.
       The conclusion |f(x) - L| < ε is an inequality. The hypothesis
       0 < |x - a| < δ is a compound inequality (with absolute value).

  2. Continuity:
       f is continuous at a  ⇔  for every ε > 0, there exists δ > 0 such that
         |x - a| < δ  ⇒  |f(x) - f(a)| < ε.
       Same structure, without the punctured neighborhood (0 < ...).

  3. Derivative:
       f'(a) = lim (h→0) [f(a + h) - f(a)] / h
       The "for every ε > 0 ..." structure sits underneath.

Solving inequalities is therefore not optional it is the algebra you need to do calculus. Sign analysis (§5) and compound inequalities (§6) are the skills that turn an inequality into an interval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. SOLVING INEQUALITIES SIGN CHARTS AND THE NEGATIVE RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Basic rules (the same as equations, with one exception):

  Add/subtract a number:       inequality direction unchanged.
  Multiply/divide by positive: inequality direction unchanged.
  Multiply/divide by negative: inequality direction REVERSED.

  Example:
    -2x > 6   ⇒   x < -3     (divide by -2, flip the symbol)

For polynomial and rational inequalities, use a **sign chart** a calculus-level skill:

  Example:   solve x² - 4 > 0.
    Step 1 Find zeros:  x² - 4 = 0  ⇒  x = ±2.
    Step 2 Mark critical points on a number line: -2, 2.
    Step 3 Test one point in each interval:
       x < -2:     test x = -3: (-3)² - 4 = 5 > 0    ✔
       -2 < x < 2: test x = 0:   0² - 4 = -4 < 0    ✘
       x > 2:      test x = 3:   3² - 4 = 5 > 0     ✔
    Step 4 Solution set:  (-∞, -2) ∪ (2, ∞).

  Example:  solve (x - 1)/(x + 3) > 0.
    Critical points: x = 1 (zero of numerator), x = -3 (zero of denominator excluded).
    Sign chart on (-∞, -3) ∪ (-3, 1) ∪ (1, ∞):
       x < -3:  numerator negative, denominator negative ⇒ quotient positive ✔
       -3 < x < 1: numerator negative, denominator positive ⇒ quotient negative ✘
       x > 1:  numerator positive, denominator positive ⇒ quotient positive ✔
    Solution:  (-∞, -3) ∪ (1, ∞).

Sign charts are the basic technique for:

  • Solving f(x) > 0 to find where f is positive.
  • Solving f'(x) > 0 to find intervals of increase.
  • Solving f''(x) > 0 to find intervals of concavity up.
  • Solving f(x) - g(x) > 0 to find where one curve is above another.
  • Solving rational inequalities that arise in domain questions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMPOUND INEQUALITIES AS INTERSECTIONS AND UNIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A compound inequality combines two inequalities. The two connectives correspond to the two set operations:

  "AND"  →  intersection (∩)  values satisfying both conditions
  "OR"   →  union (∪)          values satisfying at least one

  Example AND (bounded interval):
    2 < x < 7   means   x > 2  AND  x < 7
    Solution set:  (2, 7)
    In calculus: bounded intervals arise in EVT (closed and bounded), in
    the Mean Value Theorem (open interval for the derivative, closed for
    continuity), and in defining where a piecewise function is one formula.

  Example OR (unbounded union):
    x < -2  OR  x > 2
    Solution set:  (-∞, -2) ∪ (2, ∞)
    In calculus: union solutions arise in sign charts (§5), in the domain of
    functions like √(x² - 4), and in the solution of absolute value inequalities
    |x| > 4 (see §7).

The pattern "AND gives an interval, OR gives a union" is the same pattern that governs absolute-value inequalities, and it is why the two solution types in sign-chart problems are always either a bounded interval or a union of two unbounded intervals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. INTERVAL NOTATION OPEN VS. CLOSED IN CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Interval notation is a compact way to write a set of real numbers:

  (a, b)      open         a < x < b        endpoints excluded
  [a, b]      closed       a ≤ x ≤ b        endpoints included
  [a, b)      half-open    a ≤ x < b
  (a, b]      half-open    a < x ≤ b
  (a, ∞)      unbounded    x > a
  (-∞, b]     unbounded    x ≤ b
  (-∞, ∞)     all reals

The open/closed distinction is not cosmetic it is *analytically meaningful*:

  • **Differentiability requires an open interval.**
       The derivative f'(x) is defined at points *inside* an interval, because
       it needs a two-sided limit. On [a, b], f'(a) and f'(b) are not defined
       in the standard sense (only one-sided derivatives exist there).
       Newton's method, linearization, and the tangent line all presuppose an
       open interval around the point of tangency.

  • **Continuity on a closed interval is stronger.**
       "f is continuous on [a, b]" means continuity at every interior point
       plus one-sided continuity at the endpoints. This is the hypothesis of
       the Extreme Value Theorem (f attains max and min on [a, b]) and of the
       Mean Value Theorem (continuous on [a, b], differentiable on (a, b)).

  • **The Fundamental Theorem of Calculus** integrates over a closed interval:
       ∫ from a to b f(x) dx,  with F continuous on [a, b] and F' = f on (a, b).

  • **Absolute value inequalities** map directly to intervals:
       |x - a| < r   ⇔   (a - r, a + r)         open interval
       |x - a| ≤ r   ⇔   [a - r, a + r]         closed interval
       |x - a| > r   ⇔   (-∞, a - r) ∪ (a + r, ∞)   union of unbounded intervals
       |x - a| ≥ r   ⇔   (-∞, a - r] ∪ [a + r, ∞)

The distinction between "f is differentiable at a" (needs a neighborhood) and "f is continuous on [a, b]" (needs endpoints) is encoded entirely in whether the interval is open or closed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. NEIGHBORHOODS AND THE ε–δ DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The ε–δ definition of a limit is a statement about intervals neighborhoods and therefore about inequalities.

  Neighborhood of a of radius δ:
    (a - δ, a + δ)  =  {x | |x - a| < δ}
  Punctured neighborhood:
    (a - δ, a + δ) \ {a}  =  {x | 0 < |x - a| < δ}

  Limit definition:
    lim (x→a) f(x) = L  means:
    for every ε > 0 there exists δ > 0 such that
      0 < |x - a| < δ  ⇒  |f(x) - L| < ε.

Reading the definition as a statement about sets:
  • The premise "x is in the punctured δ-neighborhood of a" is a compound
    inequality (0 < distance < δ).
  • The conclusion "f(x) is in the ε-neighborhood of L" is an absolute-value
    inequality (distance < ε).
  • The limit exists when, for every target neighborhood of L (every ε), there
    is a source neighborhood of a (some δ) that maps into it.

This is the single most important place where inequalities appear in calculus. Every "prove the limit" problem is an exercise in solving an inequality for δ as a function of ε literally applying the solving techniques from §5 to the expression |f(x) - L| < ε.

  Worked example:  prove lim (x→3) (2x + 1) = 7.
    Need: for every ε > 0, find δ > 0 such that 0 < |x - 3| < δ ⇒ |(2x + 1) - 7| < ε.
    Simplify:  |(2x + 1) - 7| = |2x - 6| = 2|x - 3|.
    Want:      2|x - 3| < ε  ⇔  |x - 3| < ε/2.
    Choose:    δ = ε/2.
    Then 0 < |x - 3| < δ = ε/2 ⇒ 2|x - 3| < ε ⇒ |f(x) - 7| < ε.  ∎

The entire proof is one inequality solved for δ. Mastering inequality manipulation is therefore the entry point to rigorous calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. INEQUALITIES IN MONOTONICITY, CONCAVITY, AND OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Once derivatives are available, inequalities classify a function's behaviour:

  Increasing on I:      f'(x) > 0 for all x in I.
  Decreasing on I:      f'(x) < 0 for all x in I.
  Concave up on I:      f''(x) > 0 for all x in I.
  Concave down on I:    f''(x) < 0 for all x in I.
  Local maximum at c:   f'(c) = 0 and f'(x) > 0 for x < c, f'(x) < 0 for x > c.
  Local minimum at c:   f'(c) = 0 and f'(x) < 0 for x < c, f'(x) > 0 for x > c.

Solving these requires exactly the sign-chart technique from §5.

  Worked example f(x) = x³ - 3x:
    f'(x) = 3x² - 3 = 3(x - 1)(x + 1).
    Critical points: x = ±1.
    Sign chart for f':
       x < -1:  (x - 1) < 0, (x + 1) < 0 ⇒ f'(x) > 0  ⇒  increasing on (-∞, -1)
       -1 < x < 1: (x - 1) < 0, (x + 1) > 0 ⇒ f'(x) < 0  ⇒  decreasing on (-1, 1)
       x > 1:   (x - 1) > 0, (x + 1) > 0 ⇒ f'(x) > 0  ⇒  increasing on (1, ∞)
    Therefore: local max at x = -1, local min at x = 1.

  Optimization (EVT):
    On a closed interval [a, b], the maximum and minimum of a continuous f
    are found by comparing f at critical points and endpoints. The closedness
    of [a, b] is what guarantees the extrema exist a direct use of the
    completeness of ℝ (§2).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. INEQUALITIES AND CONVERGENCE (SEQUENCES AND SERIES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sequences and series are analysed with inequalities of the form "for all n ≥ N, ...":

  Convergence of a sequence (aₙ → L):
    for every ε > 0, there exists N such that for all n ≥ N,
       |aₙ - L| < ε.

  Comparison test for series:
    If 0 ≤ aₙ ≤ bₙ and Σbₙ converges, then Σaₙ converges.

  Squeeze theorem:
    If g(x) ≤ f(x) ≤ h(x) near a and lim g(x) = lim h(x) = L,
    then lim f(x) = L.

These are all inequality arguments. The squeeze theorem, in particular, is the standard tool for proving lim (x→0) sin x / x = 1, where the inequality cos x ≤ sin x / x ≤ 1 (for x near 0) does the work.

  Example bounded monotone sequence:
    aₙ = 1 - 1/n  is increasing and bounded above by 1.
    By the Monotone Convergence Theorem (which relies on the completeness
    of ℝ, §2), aₙ converges; its limit is 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE TRIANGLE INEQUALITY THE WORKHORSE ESTIMATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The triangle inequality is the most-used inequality in analysis:

  |a + b| ≤ |a| + |b|

and its companion, the reverse triangle inequality:

  ||a| - |b|| ≤ |a - b|.

Uses in calculus:

  • Bounding |f(x) - L| in ε–δ proofs by splitting it into manageable pieces:
       |f(x) - L| = |(f(x) - M) + (M - L)| ≤ |f(x) - M| + |M - L|.

  • Proving continuity of sums: if f and g are continuous, then
       |(f + g)(x) - (f + g)(a)| ≤ |f(x) - f(a)| + |g(x) - g(a)|,
    and each term can be made < ε/2.

  • Bounding error in linearization:
       |f(x) - L(x)| is estimated with a second-order Taylor bound,
       which itself uses the triangle inequality.

  • Convergence of series: |Σ aₙ| ≤ Σ |aₙ|, giving absolute convergence.

The triangle inequality is where the "distance" interpretation of absolute value (from the Absolute Value topic) becomes a computational tool.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. DOMAINS AS INEQUALITY SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Most domain questions in calculus are inequality problems:

  Square root:            f(x) = √(g(x))     requires g(x) ≥ 0.
  Logarithm:              f(x) = ln(g(x))    requires g(x) > 0.
  Rational:               f(x) = 1/g(x)      requires g(x) ≠ 0.
  Arcsin/arccos:          f(x) = arcsin(g(x)) requires -1 ≤ g(x) ≤ 1.
  Even root of a power:   f(x) = (g(x))^(1/2k) requires g(x) ≥ 0.

  Example:  f(x) = √(x - 2)
    Need x - 2 ≥ 0  ⇒  x ≥ 2.  Domain: [2, ∞).

  Example:  f(x) = √(x² - 4)
    Need x² - 4 ≥ 0  ⇒  (x - 2)(x + 2) ≥ 0.
    Sign chart gives x ≤ -2 or x ≥ 2.  Domain: (-∞, -2] ∪ [2, ∞).

  Example:  f(x) = ln(x² - 1)
    Need x² - 1 > 0  ⇒  x < -1 or x > 1.  Domain: (-∞, -1) ∪ (1, ∞).
    Note the strict inequality: ln is undefined at 0, so the endpoints are excluded.

In each case, the calculus question "where is this function defined?" reduces to "solve an inequality." The set of solutions is the domain a set expressed in interval notation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  SETS
  ∈, ∉, ⊆, ∅, ∪, ∩
  Domain:         set of valid inputs
  Range:          set of outputs
  Solution set:   {x ∈ ℝ | condition on x}

  REAL NUMBERS
  ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ
  ℝ = ℚ ∪ (irrationals)
  Completeness:   every nonempty bounded-above subset of ℝ has a supremum
  Consequence:    IVT, EVT, Monotone Convergence Theorem all rely on it
  Irrationals:    π, e, √2 real numbers that are not rational

  INEQUALITIES BASIC RULES
  Add/subtract:          direction unchanged
  Multiply/divide by +:  direction unchanged
  Multiply/divide by −:  direction reversed

  ABSOLUTE VALUE INEQUALITIES
  |x - a| < r   ⇔   (a - r, a + r)
  |x - a| ≤ r   ⇔   [a - r, a + r]
  |x - a| > r   ⇔   (-∞, a - r) ∪ (a + r, ∞)
  |x - a| ≥ r   ⇔   (-∞, a - r] ∪ [a + r, ∞)

  INTERVAL NOTATION
  (a, b)  open      a < x < b
  [a, b]  closed    a ≤ x ≤ b
  [a, b)  half-open a ≤ x < b
  (a, b]  half-open a < x ≤ b
  (a, ∞)  unbounded x > a
  (-∞, b] unbounded x ≤ b
  (-∞, ∞) all reals

  CALCULUS USES OF INTERVALS
  Differentiability:   requires an open interval around the point
  Continuity on [a,b]: interior points plus one-sided at endpoints
  EVT:                 continuous on closed [a, b] ⇒ max and min exist
  MVT:                 continuous on [a, b], differentiable on (a, b)
  FTC:                 ∫ from a to b, with F' = f on (a, b)

  MONOTONICITY AND CONCAVITY
  f'(x) > 0 on I   ⇒   increasing on I
  f'(x) < 0 on I   ⇒   decreasing on I
  f''(x) > 0 on I  ⇒   concave up on I
  f''(x) < 0 on I  ⇒   concave down on I

  ε–δ DEFINITION
  lim (x→a) f(x) = L  ⇔  ∀ε > 0 ∃δ > 0:  0 < |x - a| < δ ⇒ |f(x) - L| < ε

  TRIANGLE INEQUALITY
  |a + b| ≤ |a| + |b|
  ||a| - |b|| ≤ |a - b|

  COMMON DOMAIN CONDITIONS
  √(g(x)):          g(x) ≥ 0
  ln(g(x)):         g(x) > 0
  1/g(x):           g(x) ≠ 0
  arcsin(g(x)):     -1 ≤ g(x) ≤ 1

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Sets organise the objects; ℝ supplies the continuum; inequalities describe
  the ranges. Together they form the language in which calculus is written.

The four operational truths:

  1. Sets are the domains and solution sets of calculus.
       Every "where" question where f is defined, where f' > 0, where f is
       concave up, where a limit exists has a set as its answer, expressed
       in interval notation.

  2. ℝ is complete, and that is why limits work.
       The Intermediate Value Theorem, the Extreme Value Theorem, and the
       Monotone Convergence Theorem all depend on the absence of gaps in ℝ.
       In ℚ, limits would sometimes fail to exist; in ℝ, they do not.

  3. Inequalities are the form of the definitions.
       ε–δ is an inequality statement. Continuity is an inequality statement.
       Sign charts solve f' > 0 and f'' > 0. Optimization is a comparison of
       values. Convergence is a bound for all sufficiently large n.

  4. Interval notation encodes analytic distinctions.
       Open interval for differentiability (two-sided limit needed).
       Closed interval for EVT, MVT, and FTC (extrema and integrals need
       endpoints included).
       Unions of intervals for sign-chart solutions and absolute-value
       "greater than" inequalities.

Master sets, real numbers, and inequalities, and the calculus definitions become
readable: a limit is a neighborhood statement, a derivative is an open-interval
construction, and an integral is an accumulation over a closed interval. The
foundations are not preliminaries they are the grammar of the subject.
  `,
  examples: [
    "Domain of f(x) = √(x - 2): solve x - 2 ≥ 0 ⇒ [2, ∞)",
    "Domain of f(x) = √(x² - 4): solve (x-2)(x+2) ≥ 0 ⇒ (-∞, -2] ∪ [2, ∞)",
    "Domain of f(x) = ln(x² - 1): solve x² - 1 > 0 ⇒ (-∞, -1) ∪ (1, ∞)",
    "Sign chart for x² - 4 > 0: zeros at ±2 ⇒ solution (-∞, -2) ∪ (2, ∞)",
    "Sign chart for (x-1)/(x+3) > 0: critical points 1 and -3 ⇒ solution (-∞, -3) ∪ (1, ∞)",
    "Negative rule: -2x > 6 ⇒ x < -3 (divide by -2 and reverse the symbol)",
    "Absolute value inequality: |x - 3| < 2 ⇔ (1, 5); |x - 3| > 2 ⇔ (-∞, 1) ∪ (5, ∞)",
    "|x - a| ≤ r ⇔ [a - r, a + r]; |x - a| ≥ r ⇔ (-∞, a - r] ∪ [a + r, ∞)",
    "ε–δ limit: lim(x→3)(2x+1) = 7 via δ = ε/2, from |2x - 6| < ε ⇔ |x - 3| < ε/2",
    "ε–δ structure: ∀ε > 0 ∃δ > 0, 0 < |x - a| < δ ⇒ |f(x) - L| < ε",
    "Completeness of ℝ ⇒ IVT: continuous f on [a,b] attains every value between f(a) and f(b)",
    "Completeness of ℝ ⇒ EVT: continuous f on closed [a,b] attains max and min",
    "In ℚ the sequence 1, 1.4, 1.41, 1.414, ... is bounded and increasing but has no limit √2 ∉ ℚ",
    "Differentiability requires an open interval; EVT, MVT, FTC use closed intervals [a, b]",
    "Monotonicity via sign chart: f(x) = x³ - 3x ⇒ f'(x) = 3(x-1)(x+1) ⇒ increasing on (-∞,-1) ∪ (1,∞), decreasing on (-1,1); local max at x = -1, local min at x = 1",
    "Concavity: f''(x) > 0 on I ⇒ concave up; f''(x) < 0 on I ⇒ concave down",
    "Triangle inequality: |f(x) + g(x) - L| ≤ |f(x) - L₁| + |g(x) - L₂| for continuity of sums",
    "Squeeze theorem via inequality: cos x ≤ sin x / x ≤ 1 for x near 0 ⇒ limit is 1",
    "Absolute convergence: |Σ aₙ| ≤ Σ |aₙ| (triangle inequality)",
    "Monotone convergence: aₙ = 1 - 1/n is increasing and bounded above by 1 ⇒ converges to 1",
    "Density of ℚ and irrationals: between any two reals there are rationals and irrationals why limits use neighborhoods, not just rationals",
    "Set notation: {x ∈ ℝ | x ≥ 2} = [2, ∞) inequality, set-builder, and interval are three languages for the same set",
    "Union for OR, intersection for AND: 2 < x < 7 is (2, 7); x < -2 or x > 2 is (-∞, -2) ∪ (2, ∞)",
  ],
};

export default topic;