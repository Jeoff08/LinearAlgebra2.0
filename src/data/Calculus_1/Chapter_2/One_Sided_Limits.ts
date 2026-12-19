// filename: one-sided-limits-calculus.ts

const topic = {
  id: "one-sided-limits-calculus",
  title: "One-Sided Limits A Calculus Perspective",
  summary:
    "A one-sided limit examines f(x) as x approaches a from only one direction. In calculus, one-sided limits are the definitions of left/right continuity, the tool for testing two-sided limit existence, the language of jump discontinuities and vertical asymptotes, the foundation of one-sided derivatives (hence differentiability at corners), the condition at domain endpoints, and the analytic backbone of piecewise functions, absolute value, step functions, and improper integrals. This treatment develops the formal ε–δ definitions, the two-sided limit theorem, one-sided continuity and differentiability, infinite one-sided limits, and the sequential characterization.",
  details: `
A one-sided limit examines what happens to a function as x approaches a particular value from only one direction. In Algebra, this is introduced informally as "approach from the left" or "approach from the right." In Calculus, one-sided limits are precise analytic objects: they are the definitions of one-sided continuity, the components of the two-sided limit test, the key to differentiability at corners, the analysis of jump discontinuities, and the language of the derivative at domain endpoints. This expanded treatment traces one-sided limits from the intuitive picture into the formal definitions and the calculus machinery they make possible.

  • Left-hand limit:   lim(x→a⁻) f(x)   x approaches a with x < a.
  • Right-hand limit:  lim(x→a⁺) f(x)   x approaches a with x > a.
  • Two-sided limit:   lim(x→a) f(x) = L  ⇔  both one-sided limits equal L.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. FORMAL DEFINITIONS OF ONE-SIDED LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The intuitive "x approaches a from the left" is made rigorous with ε–δ definitions:

  LEFT-HAND LIMIT
    lim(x→a⁻) f(x) = L  ⇔  for every ε > 0 there exists δ > 0 such that
                            a - δ < x < a  ⇒  |f(x) - L| < ε.

  RIGHT-HAND LIMIT
    lim(x→a⁺) f(x) = L  ⇔  for every ε > 0 there exists δ > 0 such that
                            a < x < a + δ  ⇒  |f(x) - L| < ε.

Compare with the two-sided limit:

  lim(x→a) f(x) = L  ⇔  ∀ε > 0 ∃δ > 0: 0 < |x - a| < δ ⇒ |f(x) - L| < ε.

The difference is the hypothesis:
  • Two-sided:  0 < |x - a| < δ   a punctured neighborhood on both sides.
  • Left-hand:  a - δ < x < a     a punctured neighborhood on the left only.
  • Right-hand: a < x < a + δ     a punctured neighborhood on the right only.

The left-hand definition says: no matter how tight the vertical tolerance ε, there is a horizontal tolerance δ on the left side such that all inputs within δ of a (and less than a) produce outputs within ε of L. The right-hand definition is symmetric.

Worked example prove lim(x→3⁻) (2x + 1) = 7 using ε–δ:

  Need: for every ε > 0, find δ > 0 such that 3 - δ < x < 3 ⇒ |(2x + 1) - 7| < ε.
  Simplify:  |(2x + 1) - 7| = |2x - 6| = 2|x - 3| = 2(3 - x)  (since x < 3, |x - 3| = 3 - x).
  Want:      2(3 - x) < ε  ⇔  3 - x < ε/2  ⇔  x > 3 - ε/2.
  Choose:    δ = ε/2.
  Then 3 - δ < x < 3 ⇒ 3 - x < δ = ε/2 ⇒ 2(3 - x) < ε ⇒ |f(x) - 7| < ε.  ∎

Notice the subtlety: in the left-hand case, |x - 3| = 3 - x because x < 3. The absolute value resolves to the positive expression based on which side we are on. This is exactly why left-hand and right-hand limits can differ the algebraic simplification of |x - a| depends on the side.

Worked example prove lim(x→a⁺) √x = √a for a > 0:

  Need: for every ε > 0, find δ > 0 such that a < x < a + δ ⇒ |√x - √a| < ε.
  Use the identity:  |√x - √a| = |x - a| / (√x + √a).
  Since x > a, √x + √a > √a, so |√x - √a| < |x - a| / √a = (x - a)/√a.
  Want:  (x - a)/√a < ε  ⇔  x - a < ε√a.
  Choose: δ = ε√a.
  Then a < x < a + δ ⇒ x - a < δ = ε√a ⇒ |√x - √a| < ε.  ∎

These proofs follow the same pattern as two-sided ε–δ proofs, with the input bound adjusted to a single side.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE TWO-SIDED LIMIT THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The relationship between one-sided and two-sided limits is the central theorem of this topic:

  lim(x→a) f(x) = L  ⇔  lim(x→a⁻) f(x) = L  AND  lim(x→a⁺) f(x) = L.

  Equivalently:  the two-sided limit exists if and only if both one-sided limits exist and are equal.

  Conversely:  if the one-sided limits disagree, the two-sided limit does not exist.

This is not merely a convenience; it is the operational content of the two-sided limit. The proof is straightforward:

  (⇒) If the two-sided limit exists, then every punctured neighborhood of a
      contains points where f is close to L. In particular, the left half and
      the right half of the neighborhood each contain such points, so the
      left- and right-hand limits both equal L.

  (⇐) If both one-sided limits equal L, then for any ε > 0, take δ = min(δ⁻, δ⁺)
      where δ⁻ is the left-hand tolerance and δ⁺ is the right-hand tolerance.
      Then 0 < |x - a| < δ ⇒ either x is in the left range or the right range
      ⇒ f(x) is within ε of L.

The theorem is the reason we compute one-sided limits: they are not a separate subject, they are the *test* for the two-sided limit. Whenever a function has a piecewise definition, a corner, or an asymptote, the two-sided limit must be analysed through its one-sided components.

Failure modes:

  • Both one-sided limits exist but differ (jump).
      Example:  f(x) = { 1, x < 0 ; 3, x ≥ 0 } at 0.
      lim(x→0⁻) = 1, lim(x→0⁺) = 3.  Two-sided limit does not exist.

  • One one-sided limit does not exist (oscillation, infinite, etc.).
      Example:  f(x) = 1/x at 0.
      lim(x→0⁻) = -∞, lim(x→0⁺) = +∞.  Two-sided limit does not exist.

  • Both one-sided limits are infinite with the same sign (two-sided infinite limit).
      Example:  f(x) = 1/x² at 0.
      lim(x→0⁻) = +∞, lim(x→0⁺) = +∞.  Two-sided extended limit is +∞.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ONE-SIDED LIMITS OF PIECEWISE FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Piecewise functions are defined by different expressions on different intervals. At a boundary point a, the left-hand limit uses the rule for x < a, and the right-hand limit uses the rule for x > a. The two-sided limit exists exactly when these agree.

Standard procedure at a boundary a:

  Step 1 Identify the left piece (the rule valid for x < a) and the right piece
           (the rule valid for x > a).

  Step 2 Compute lim(x→a⁻) f(x) using the left piece.

  Step 3 Compute lim(x→a⁺) f(x) using the right piece.

  Step 4 Compare. If equal, the two-sided limit is that common value.
           If not, the two-sided limit does not exist (jump or opposite
           infinities).

Worked example f(x) = { x + 1, x < 2 ; x², x ≥ 2 } at x = 2:

  Left piece (x < 2):  x + 1.
    lim(x→2⁻) (x + 1) = 2 + 1 = 3.

  Right piece (x ≥ 2):  x².
    lim(x→2⁺) x² = 2² = 4.

  Since 3 ≠ 4, the two-sided limit does not exist at x = 2 a jump
  discontinuity.

Worked example f(x) = { x², x < 1 ; 2x - 1, x ≥ 1 } at x = 1:

  Left piece:  x².
    lim(x→1⁻) x² = 1.

  Right piece:  2x - 1.
    lim(x→1⁺) (2x - 1) = 1.

  Both equal 1. The two-sided limit exists and equals 1 the function is
  continuous at x = 1.

Worked example f(x) = { sin(x)/x, x ≠ 0 ; 1, x = 0 } at x = 0:

  Both one-sided limits exist and equal 1 (the standard sinc limit).
  So the two-sided limit exists and equals 1.
  The function is continuous at 0 (f(0) = 1 = lim).

The last example shows that piecewise functions can be continuous the two one-sided limits just have to agree, and the function value must match.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ONE-SIDED LIMITS AND CONTINUITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three-condition definition of continuity at a point can be restated entirely in terms of one-sided limits:

  f is continuous at a  ⇔  lim(x→a⁻) f(x) = f(a) = lim(x→a⁺) f(x).

  Equivalently:  f is left-continuous at a AND right-continuous at a AND both
  limits equal f(a).

Definitions:

  Left-continuous at a:   lim(x→a⁻) f(x) = f(a).
  Right-continuous at a:  lim(x→a⁺) f(x) = f(a).
  Continuous at a:        both, and both equal f(a).

Why one-sided continuity matters:

  • Piecewise functions at their joins may be continuous from one side only.
      Example:  f(x) = { x, x ≥ 0 ; x + 1, x < 0 } at 0.
        Right-continuous:  lim(x→0⁺) x = 0 = f(0).  ✔
        Left-continuous:   lim(x→0⁻) (x + 1) = 1 ≠ 0.  ✘
        So f is right-continuous but not left-continuous at 0.

  • ENDPOINT CONTINUITY on a closed interval [a, b]:
      Continuity on [a, b] means:
        • Continuous on (a, b) (both sides at each interior point).
        • Right-continuous at a:  lim(x→a⁺) f(a) = f(a).
        • Left-continuous at b:   lim(x→b⁻) f(b) = f(b).
      The one-sided nature at the endpoints is what makes the Extreme Value
      Theorem and the Fundamental Theorem of Calculus work on closed intervals.

  • The Intermediate Value Theorem requires continuity on the closed interval;
    at the endpoints, only one-sided continuity is needed.

One-sided continuity is not a technicality it is exactly what makes continuity on a closed interval meaningful and what supports the big theorems of calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. ONE-SIDED LIMITS AT DOMAIN ENDPOINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

At an endpoint of a function's domain, only one side is available, and only the corresponding one-sided limit is meaningful.

  Example:  f(x) = √x, defined for x ≥ 0.
    At x = 0, the left-hand limit does not exist in the real numbers because the
    function is not defined for x < 0.
    The right-hand limit is:
      lim(x→0⁺) √x = 0.
    Since f(0) = 0, f is right-continuous at 0 (continuous relative to its domain).

  Example:  f(x) = √(4 - x²), defined for -2 ≤ x ≤ 2.
    At x = -2, only the right-hand limit is meaningful: lim(x→-2⁺) √(4 - x²) = 0.
    At x = 2, only the left-hand limit is meaningful: lim(x→2⁻) √(4 - x²) = 0.
    Both equal f at the endpoints, so the function is continuous on its closed
    domain [-2, 2].

The convention: continuity at a domain endpoint is defined by the one-sided limit that exists inside the domain. This is why "continuous on [a, b]" is stated with one-sided continuity at a and b.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. JUMP DISCONTINUITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A jump discontinuity is the quintessential one-sided limit phenomenon: both one-sided limits exist and are finite, but they differ.

  f has a jump discontinuity at a  ⇔  lim(x→a⁻) f(x) ≠ lim(x→a⁺) f(x),
                                        both finite.

  The size of the jump is |lim(x→a⁺) f(x) - lim(x→a⁻) f(x)|.

Examples:

  • Step function:
      f(x) = { 0, x < 0 ; 1, x ≥ 0 }
      lim(x→0⁻) f(x) = 0,  lim(x→0⁺) f(x) = 1.  Jump of size 1 at x = 0.

  • Heaviside function:
      H(x) = { 0, x < 0 ; 1, x ≥ 0 }  the same function, named and used in
      signal processing and differential equations.

  • Sign function:
      sgn(x) = { -1, x < 0 ; 0, x = 0 ; 1, x > 0 }
      lim(x→0⁻) = -1,  lim(x→0⁺) = 1.  Jump of size 2 at x = 0.

  • Tax bracket (piecewise):
      f(x) = { 0.10x, x ≤ 10000 ; 1000 + 0.20(x - 10000), x > 10000 }
      At x = 10000:
        lim(x→10000⁻) = 1000.
        lim(x→10000⁺) = 1000 + 0 = 1000.
      Continuous at 10000! (The tax function is usually designed to be continuous.)
      But if the rule were { 0.10x, x ≤ 10000 ; 0.20x, x > 10000 }, there would
      be a jump.

  • Floor function (greatest integer):
      f(x) = ⌊x⌋.
      At every integer n,  lim(x→n⁻) ⌊x⌋ = n - 1,  lim(x→n⁺) ⌊x⌋ = n.
      Jump of size 1 at every integer.

The jumps are always non-removable: no single value f(a) can make both one-sided limits equal, since they are already different.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. INFINITE ONE-SIDED LIMITS AND VERTICAL ASYMPTOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a one-sided limit is infinite, the function grows without bound on that side. This is the geometric signal of a vertical asymptote.

  lim(x→a⁻) f(x) = ∞    (left-hand grows without bound)
  lim(x→a⁺) f(x) = -∞   (right-hand falls without bound)

The combination of one-sided signs determines the asymptote type:

  • Both +∞:  graph rises to +∞ on both sides (like 1/x² near 0).
  • Both -∞:  graph falls to -∞ on both sides (like -1/x² near 0).
  • Opposite signs:  graph rises one side and falls the other (like 1/x near 0).

Examples:

  • f(x) = 1/x at 0:
      lim(x→0⁻) = -∞,  lim(x→0⁺) = +∞.
      Vertical asymptote at x = 0, opposite signs.

  • f(x) = 1/x² at 0:
      lim(x→0⁻) = +∞,  lim(x→0⁺) = +∞.
      Vertical asymptote at x = 0, both sides +∞.

  • f(x) = ln x at 0⁺:
      lim(x→0⁺) ln x = -∞.
      The left-hand limit does not exist (ln is undefined for x ≤ 0).
      Vertical asymptote at x = 0 (from the right only).

  • f(x) = tan x at x = π/2:
      lim(x→π/2⁻) tan x = +∞,  lim(x→π/2⁺) tan x = -∞.
      Vertical asymptote at x = π/2, opposite signs.

The one-sided nature is what allows the *precise* description: not just "there's an asymptote," but "the graph goes up on this side and down on that side."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. ONE-SIDED DERIVATIVES AND DIFFERENTIABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative of f at a is a two-sided limit:

  f'(a) = lim(h→0) [f(a + h) - f(a)] / h.

When the two-sided limit does not exist, we can still consider the one-sided derivatives:

  LEFT-HAND DERIVATIVE:
    f'_-(a) = lim(h→0⁻) [f(a + h) - f(a)] / h
            = lim(x→a⁻) [f(x) - f(a)] / (x - a).

  RIGHT-HAND DERIVATIVE:
    f'_+(a) = lim(h→0⁺) [f(a + h) - f(a)] / h
            = lim(x→a⁺) [f(x) - f(a)] / (x - a).

The derivative exists iff both one-sided derivatives exist and are equal:

  f'(a) exists  ⇔  f'_-(a) = f'_+(a)  (both finite).

This is the one-sided-limit definition of differentiability. It is why the absolute value function fails to be differentiable at 0:

  f(x) = |x|,  a = 0:
    f'_-(0) = lim(x→0⁻) (|x| - |0|)/(x - 0) = lim(x→0⁻) (-x)/x = -1.
    f'_+(0) = lim(x→0⁺) (|x| - |0|)/(x - 0) = lim(x→0⁺) x/x = +1.
  Since -1 ≠ +1, f'(0) does not exist.

More examples:

  • f(x) = x² at 0:
    f'_-(0) = lim(x→0⁻) x²/x = lim(x→0⁻) x = 0.
    f'_+(0) = lim(x→0⁺) x²/x = lim(x→0⁺) x = 0.
    Both equal 0, so f'(0) = 0 exists.  ✔

  • f(x) = x^(2/3) at 0 (a cusp):
    f'_-(0) = lim(x→0⁻) x^(2/3)/x = lim(x→0⁻) x^(-1/3) = -∞.
    f'_+(0) = lim(x→0⁺) x^(2/3)/x = lim(x→0⁺) x^(-1/3) = +∞.
    Opposite infinities a cusp, not differentiable.

  • f(x) = √x at 0 (vertical tangent):
    f'_+(0) = lim(x→0⁺) √x/x = lim(x→0⁺) 1/√x = +∞.
    f'_-(0) does not exist (function undefined for x < 0).
    So f'(0) does not exist as a finite number vertical tangent at the origin.

  • f(x) = { x², x < 1 ; 2x - 1, x ≥ 1 } at x = 1:
    f'_-(1) = lim(x→1⁻) (x² - 1)/(x - 1) = lim(x→1⁻) (x + 1) = 2.
    f'_+(1) = lim(x→1⁺) ((2x - 1) - 1)/(x - 1) = lim(x→1⁺) 2(x - 1)/(x - 1) = 2.
    Both equal 2, so f'(1) = 2 exists.  (This is the piecewise-matched derivative example from the Continuity topic.)

One-sided derivatives are the calculus face of one-sided limits. Every "is this function differentiable at the join?" question is a one-sided derivative problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. ONE-SIDED LIMITS IN THE SEQUENTIAL CHARACTERIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sequential characterization of one-sided limits connects to sequences:

  lim(x→a⁻) f(x) = L  ⇔  for every sequence {xₙ} with xₙ < a and xₙ → a,
                          the sequence {f(xₙ)} → L.

  lim(x→a⁺) f(x) = L  ⇔  for every sequence {xₙ} with xₙ > a and xₙ → a,
                          the sequence {f(xₙ)} → L.

This is useful for proving that a one-sided limit does not exist: find two sequences approaching a from the same side with different limit behaviours.

  Example f(x) = sin(1/x) at 0:
    Take xₙ = 1/(nπ) → 0⁺.  Then f(xₙ) = sin(nπ) = 0 for all n, so f(xₙ) → 0.
    Take yₙ = 1/(π/2 + 2nπ) → 0⁺.  Then f(yₙ) = sin(π/2 + 2nπ) = 1, so f(yₙ) → 1.
    Two sequences from the right with different limits ⇒ lim(x→0⁺) sin(1/x)
    does not exist.

  Similarly for the left: take zₙ = -1/(nπ) → 0⁻, f(zₙ) = 0, so the
  left-hand limit also fails to exist.

The sequential characterization is also used in proofs of limit laws (sum, product, quotient) for one-sided limits, and in the equivalence of continuity with sequential continuity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. ONE-SIDED LIMITS AND IMPROPER INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Improper integrals of the second kind occur when the integrand has an infinite one-sided limit at a finite endpoint. The integral is defined as a limit of proper integrals:

  ∫ from a to b f(x) dx,   where  lim(x→a⁺) f(x) = ±∞:
    ∫ from a to b f(x) dx  =  lim(t→a⁺) ∫ from t to b f(x) dx.

  ∫ from a to b f(x) dx,   where  lim(x→b⁻) f(x) = ±∞:
    ∫ from a to b f(x) dx  =  lim(t→b⁻) ∫ from a to t f(x) dx.

The convergence/divergence depends on the rate of blow-up:

  p-test for ∫ from 0 to a 1/x^p dx:
    converges  ⇔  p < 1  (blow-up slow enough that the area is finite)
    diverges   ⇔  p ≥ 1  (blow-up too fast)

Examples:

  ∫ from 0 to 1 1/√x dx:
    lim(x→0⁺) 1/√x = +∞.  p = 1/2 < 1 ⇒ convergent.
    Value:  lim(t→0⁺) ∫ from t to 1 x^(-1/2) dx = lim(t→0⁺) [2√x]_t^1 = 2.

  ∫ from 0 to 1 1/x dx:
    lim(x→0⁺) 1/x = +∞.  p = 1 ⇒ divergent.
    lim(t→0⁺) [-ln t] = +∞.

One-sided limits are therefore the starting point of improper integral analysis: they characterise the singularity at the endpoint.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. ABSOLUTE VALUE, SIGNUM, AND STEP FUNCTIONS ONE-SIDED ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Three elementary functions are the standard examples for one-sided limit behaviour:

  ABSOLUTE VALUE:  |x| = { x, x ≥ 0 ; -x, x < 0 }.
    lim(x→0⁻) |x| = lim(x→0⁻) (-x) = 0.
    lim(x→0⁺) |x| = lim(x→0⁺) x = 0.
    Both equal 0 ⇒ lim(x→0) |x| = 0 (continuous).
    But f'_-(0) = -1, f'_+(0) = +1 ⇒ f'(0) does not exist.
    Absolute value is the canonical example of continuity without differentiability.

  SIGN FUNCTION:  sgn(x) = { -1, x < 0 ; 0, x = 0 ; 1, x > 0 }.
    lim(x→0⁻) sgn(x) = -1,  lim(x→0⁺) sgn(x) = +1.
    Jump discontinuity at 0 (jump of size 2).
    sgn is the derivative (in a distributional sense) of |x|, and its jump
    is exactly what makes |x| non-differentiable at 0.

  HEAVISIDE STEP FUNCTION:  H(x) = { 0, x < 0 ; 1, x ≥ 0 }.
    lim(x→0⁻) H(x) = 0,  lim(x→0⁺) H(x) = 1.
    Jump discontinuity at 0 (jump of size 1).
    H'(x) = 0 for x ≠ 0 (distributionally, H' = δ, the Dirac delta).

These three functions are the standard test cases for one-sided limits, continuity, and differentiability. Each exhibits a distinct behaviour: |x| is continuous but has a corner; sgn is a jump; H is a jump. All three are analysed entirely through one-sided limits.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. ONE-SIDED LIMITS AND THE DERIVATIVE DEFINITION AT ENDPOINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

At a domain endpoint, only the one-sided derivative exists:

  f is defined on [a, b]. At the left endpoint a:
    f'_+(a) = lim(x→a⁺) [f(x) - f(a)]/(x - a).
    (Only the right-hand derivative is meaningful.)

  At the right endpoint b:
    f'_-(b) = lim(x→b⁻) [f(x) - f(b)]/(x - b).
    (Only the left-hand derivative is meaningful.)

  Example f(x) = √x on [0, ∞):
    f'_+(0) = lim(x→0⁺) √x/x = lim(x→0⁺) 1/√x = +∞.
    The derivative is infinite at the endpoint the graph has a vertical tangent.

  Example f(x) = x² on [0, 1]:
    f'_+(0) = lim(x→0⁺) x²/x = lim(x→0⁺) x = 0.
    f'_-(1) = lim(x→1⁻) (x² - 1)/(x - 1) = lim(x→1⁻) (x + 1) = 2.
    The derivative exists at both endpoints as one-sided derivatives.

In the Mean Value Theorem and the Fundamental Theorem of Calculus, derivatives are taken on the *open* interval (a, b), precisely because one-sided derivatives at the endpoints require separate treatment.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. FULL WORKED EXAMPLE FROM PIECEWISE TO DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem:  Analyze the function

  f(x) = { x²,            if x < 1
         { ax + b,        if 1 ≤ x ≤ 3
         { 9/x,           if x > 3

for continuity and differentiability everywhere. Find a and b.

  Part 1 Continuity at x = 1:
    lim(x→1⁻) x² = 1.
    lim(x→1⁺) (ax + b) = a + b.
    For continuity: a + b = 1.  (Equation 1)

  Part 2 Continuity at x = 3:
    lim(x→3⁻) (ax + b) = 3a + b.
    lim(x→3⁺) 9/x = 3.
    For continuity: 3a + b = 3.  (Equation 2)

  Part 3 Solve the system:
    (1) a + b = 1
    (2) 3a + b = 3
    Subtract (1) from (2): 2a = 2 ⇒ a = 1.
    Then b = 1 - a = 0.
    So f(x) = { x², x < 1 ; x, 1 ≤ x ≤ 3 ; 9/x, x > 3 } is continuous.

  Part 4 Differentiability at x = 1:
    f'_-(1) = lim(x→1⁻) (x² - 1)/(x - 1) = lim(x→1⁻) (x + 1) = 2.
    f'_+(1) = lim(x→1⁺) (x - 1)/(x - 1) = 1.
    Since 2 ≠ 1, f is NOT differentiable at x = 1.  (Corner.)

  Part 5 Differentiability at x = 3:
    f'_-(3) = lim(x→3⁻) (x - 3)/(x - 3) = 1.
    f'_+(3) = lim(x→3⁺) (9/x - 3)/(x - 3).
      Simplify: (9/x - 3) = (9 - 3x)/x = -3(x - 3)/x.
      So (9/x - 3)/(x - 3) = -3/x.
      lim(x→3⁺) (-3/x) = -1.
    Since 1 ≠ -1, f is NOT differentiable at x = 3.  (Corner.)

  Conclusion:  a = 1, b = 0 gives continuity everywhere. Differentiability fails
              at x = 1 and x = 3 one-sided derivatives exist at each point but
              do not agree. To make the function differentiable everywhere, the
              pieces would need matched slopes, which would over-constrain the
              two parameters a and b.

This example is the standard "find the parameters for continuity/differentiability" problem and the entire method is one-sided limit analysis at the joins.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  NOTATION
    Left-hand:   lim(x→a⁻) f(x)   x < a
    Right-hand:  lim(x→a⁺) f(x)   x > a
    Two-sided:   lim(x→a) f(x)    both

  FORMAL DEFINITIONS
    lim(x→a⁻) f(x) = L  ⇔  ∀ε > 0 ∃δ > 0: a - δ < x < a ⇒ |f(x) - L| < ε.
    lim(x→a⁺) f(x) = L  ⇔  ∀ε > 0 ∃δ > 0: a < x < a + δ ⇒ |f(x) - L| < ε.

  TWO-SIDED LIMIT THEOREM
    lim(x→a) f(x) = L  ⇔  lim(x→a⁻) f(x) = L = lim(x→a⁺) f(x).

  ONE-SIDED CONTINUITY
    Left-continuous:   lim(x→a⁻) f(x) = f(a)
    Right-continuous:  lim(x→a⁺) f(x) = f(a)
    Continuous:        both, and both equal f(a)

  CONTINUITY ON CLOSED INTERVAL [a, b]
    Continuous on (a, b) AND right-continuous at a AND left-continuous at b.

  ONE-SIDED DERIVATIVES
    f'_-(a) = lim(x→a⁻) [f(x) - f(a)]/(x - a)
    f'_+(a) = lim(x→a⁺) [f(x) - f(a)]/(x - a)
    f'(a) exists  ⇔  f'_-(a) = f'_+(a)  (both finite).

  JUMP DISCONTINUITY
    lim(x→a⁻) f(x) ≠ lim(x→a⁺) f(x)  (both finite).
    Jump size = |right limit - left limit|.

  INFINITE ONE-SIDED LIMITS
    lim(x→a⁻) f(x) = ±∞  or  lim(x→a⁺) f(x) = ±∞  ⇒  vertical asymptote at x = a.
    Both sides same sign ⇒ both sides go to same infinite sign.
    Opposite signs ⇒ graph rises one side, falls the other.

  STANDARD EXAMPLES
    |x| at 0:  lim⁻ = 0 = lim⁺ (continuous), f'_-(0) = -1, f'_+(0) = +1 (not diff.).
    sgn(x) at 0:  lim⁻ = -1, lim⁺ = +1 (jump of size 2).
    H(x) at 0:  lim⁻ = 0, lim⁺ = 1 (jump of size 1).
    1/x at 0:  lim⁻ = -∞, lim⁺ = +∞ (vertical asymptote, opposite signs).
    1/x² at 0:  lim⁻ = +∞, lim⁺ = +∞ (vertical asymptote, both +∞).
    √x at 0:  lim⁺ = 0, lim⁻ DNE (right-continuous at domain endpoint).
    sin(1/x) at 0:  lim⁻ and lim⁺ both DNE (oscillation).

  IMPROPER INTEGRALS
    Singularity at a:  ∫ from a to b f = lim(t→a⁺) ∫ from t to b f.
    Singularity at b:  ∫ from a to b f = lim(t→b⁻) ∫ from a to t f.
    p-test:  ∫ from 0 to a 1/x^p converges iff p < 1.

  SEQUENTIAL CHARACTERIZATION
    lim(x→a⁻) f(x) = L  ⇔  every sequence xₙ < a, xₙ → a has f(xₙ) → L.
    lim(x→a⁺) f(x) = L  ⇔  every sequence xₙ > a, xₙ → a has f(xₙ) → L.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  A one-sided limit describes the approach to a from a single direction.
  It is the fundamental tool for every place where a function has "two sides."

The five operational truths:

  1. The two-sided limit exists exactly when both one-sided limits exist and agree.
       This is not a convention it is the definition of the two-sided limit
       made operational. Every two-sided limit problem is a comparison of two
       one-sided limits.

  2. One-sided limits are the language of piecewise functions.
       At a join point, use the left rule for the left-hand limit and the right
       rule for the right-hand limit. Continuity is agreement; jump is disagreement;
       differentiability is agreement of one-sided derivatives.

  3. One-sided limits define one-sided continuity and differentiability.
       Left-continuous:  lim⁻ f = f(a).  Right-continuous:  lim⁺ f = f(a).
       Differentiability requires f'_-(a) = f'_+(a). This is why |x| fails at 0
       (f'_-(0) = -1 ≠ f'_+(0) = +1) and why matched piecewise derivatives
       give differentiability at a join.

  4. One-sided limits at endpoints are the only ones that exist.
       At x = 0 for √x, only lim⁺ is meaningful. At a closed interval [a, b],
       continuity means right-continuity at a and left-continuity at b.
       Derivatives at endpoints are one-sided derivatives.

  5. One-sided limits classify singularities.
       Infinite one-sided limits (with sign) describe vertical asymptotes.
       Opposite signs = graph rises one side, falls the other (1/x).
       Same sign = graph rises (or falls) on both sides (1/x²).
       Oscillating one-sided limits (sin(1/x)) describe essential
       discontinuities with no asymptote.
       Jump one-sided limits (step, sign, floor) describe step-like behaviour.

One-sided limits are not a special topic they are the grammar of every place where a function has two sides. Continuity, differentiability, piecewise analysis, asymptotes, improper integrals, and the derivative at endpoints all speak in the language of "left" and "right." Master that language, and the rest of the calculus on such functions becomes precise and mechanical.
  `,
  examples: [
    "Formal ε–δ proof: lim(x→3⁻) (2x+1) = 7 via δ = ε/2",
    "Formal ε–δ proof: lim(x→a⁺) √x = √a via |√x - √a| = |x - a|/(√x + √a) and δ = ε√a",
    "Two-sided limit theorem: lim(x→a) f(x) = L ⇔ both one-sided limits equal L",
    "Piecewise continuity test: f(x) = {x², x<1; 2x-1, x≥1} at x=1 both one-sided limits = 1, so continuous",
    "Jump discontinuity: f(x) = {1, x<0; 3, x≥0} at 0 lim⁻ = 1 ≠ lim⁺ = 3",
    "Left/right continuity: f(x) = {x, x≥0; x+1, x<0} at 0 is right-continuous but not left-continuous",
    "Endpoint continuity: √x on [0,∞) only lim⁺ exists at 0, continuous relative to domain",
    "Endpoint continuity on closed interval: √(4-x²) on [-2,2] right-continuous at -2, left-continuous at 2",
    "One-sided derivative definition: f'_-(a) = lim(x→a⁻) [f(x) - f(a)]/(x - a); same for f'_+",
    "Differentiability via one-sided derivatives: f'(a) exists ⇔ f'_-(a) = f'_+(a)",
    "|x| at 0: f'_-(0) = -1, f'_+(0) = +1, so f'(0) does not exist (corner)",
    "x^(2/3) at 0: f'_-(0) = -∞, f'_+(0) = +∞ (cusp, opposite infinities)",
    "√x at 0: f'_+(0) = +∞ (vertical tangent), f'_-(0) undefined",
    "Matched piecewise derivative: f(x) = {x², x<1; 2x-1, x≥1} at x=1 f'_-(1) = f'_+(1) = 2, so f'(1) = 2",
    "Infinite one-sided limits: 1/x at 0 lim⁻ = -∞, lim⁺ = +∞ (opposite signs)",
    "Infinite one-sided limits: 1/x² at 0 lim⁻ = lim⁺ = +∞ (same sign)",
    "Oscillating one-sided limit: sin(1/x) at 0 both lim⁻ and lim⁺ do not exist (sequence characterization: xₙ = 1/(nπ) → 0, yₙ = 1/(π/2 + 2nπ) → 1)",
    "sgn(x) at 0: lim⁻ = -1, lim⁺ = +1 (jump of size 2); sgn is the distributional derivative of |x|",
    "Heaviside H(x) at 0: lim⁻ = 0, lim⁺ = 1 (jump of size 1)",
    "Floor function ⌊x⌋ at integer n: lim⁻ = n-1, lim⁺ = n (jump of size 1 at every integer)",
    "Improper integral convergence: ∫ from 0 to 1 1/√x dx = 2 (p = 1/2 < 1)",
    "Improper integral divergence: ∫ from 0 to 1 1/x dx diverges (p = 1)",
    "Full worked example: f(x) = {x², x<1; ax+b, 1≤x≤3; 9/x, x>3} continuity requires a+b=1 and 3a+b=3 ⇒ a=1, b=0; differentiability fails at both joins",
    "Sequential characterization: lim(x→a⁻) f(x) = L ⇔ every sequence xₙ < a, xₙ → a has f(xₙ) → L",
    "One-sided limit of √x at 0: lim⁺ = 0 (right-continuous at domain endpoint, no left-hand limit exists)",
    "π/2 pole of tan x: lim(x→π/2⁻) = +∞, lim(x→π/2⁺) = -∞ (vertical asymptote, opposite signs)",
    "Difference quotient one-sided forms: f'_-(a) = lim(h→0⁻) [f(a+h) - f(a)]/h; same as lim(x→a⁻) [f(x)-f(a)]/(x-a)",
  ],
};

export default topic;