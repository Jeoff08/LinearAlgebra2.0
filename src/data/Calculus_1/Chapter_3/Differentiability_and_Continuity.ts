// filename: differentiability-and-continuity.ts

const topic = {
  id: "differentiability-and-continuity",
  title: "Differentiability and Continuity A Calculus Perspective",
  summary:
    "Two closely related concepts. Differentiability implies continuity, but continuity does not imply differentiability. This treatment develops the definitions, the logical hierarchy, the proof that differentiability ⇒ continuity, the counterexamples (|x|, cusps, vertical tangents, oscillations), the one-sided derivative test for piecewise functions, the classification of discontinuities, the smoothness classes C^0, C^1, C^n, C^∞, and the role of these concepts in the theorems of calculus (Intermediate Value Theorem, Extreme Value Theorem, Mean Value Theorem, Taylor's theorem, L'Hôpital's rule).",
  details: `
Differentiability and continuity are two of the foundational concepts of calculus. Both describe how a function behaves near a point, but they answer different questions:

  • Continuity asks:     Does the graph have a break, hole, or jump at the point?
  • Differentiability asks: Does the graph have a well-defined tangent slope at the point?

The central relationship one of the most important theorems in calculus is:

  Differentiability ⇒ Continuity

That is, every differentiable function is continuous. However, the converse fails:

  Continuity ≠ Differentiability

A function can be continuous at a point and still fail to be differentiable there. The classic counterexample is f(x) = |x| at x = 0: continuous, but with a sharp corner where the derivative does not exist.

  • Continuity:      lim(x→a) f(x) = f(a)
  • Differentiability: f'(a) = lim(h→0) [f(a+h) - f(a)] / h exists
  • Hierarchy:       Differentiable ⇒ Continuous ⇒ Limit exists
  • Counterexample:  |x| is continuous at 0 but not differentiable at 0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DEFINITIONS AND THE NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Continuity at a point:

  f is continuous at x = a if   lim(x→a) f(x) = f(a).

This single equation encodes three requirements:

  (1) f(a) exists.                       the function is defined at a.
  (2) lim(x→a) f(x) exists.              the two-sided limit exists.
  (3) The limit equals the function value.

If any one fails, f is discontinuous at a.

Differentiability at a point:

  f is differentiable at x = a if   f'(a) = lim(h→0) [f(a+h) - f(a)] / h

exists as a finite number. Equivalently, in the x → a form:

  f'(a) = lim(x→a) [f(x) - f(a)] / (x - a).

The limit must exist, be finite, and be the same from both sides. The geometric interpretation: the graph has a unique, well-defined tangent line at (a, f(a)) with slope f'(a).

Notation summary:

  Continuity:        f is continuous at a  ⇔  lim(x→a) f(x) = f(a)
  Differentiability: f is differentiable at a  ⇔  f'(a) exists (finite)
  Differentiability ⇒ Continuity  (the theorem)
  Continuity ⇏ Differentiability  (the counterexample)

Continuity on an interval:

  f is continuous on an open interval (a, b) if it is continuous at every point of (a, b).
  f is continuous on a closed interval [a, b] if it is continuous on (a, b) and also
  one-sided continuous at the endpoints:
    lim(x→a⁺) f(x) = f(a)   and   lim(x→b⁻) f(x) = f(b).

Differentiability on an interval:

  f is differentiable on (a, b) if it is differentiable at every point of (a, b).
  On a closed interval [a, b], differentiability means differentiable on (a, b)
  with appropriate one-sided derivatives at the endpoints.

The distinction: "differentiable at a point" is a local property; "differentiable on an interval" is a global property. Every theorem about differentiability on an interval is proved by applying the pointwise definition at each point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE CONCEPTUAL HIERARCHY WHAT EACH CONCEPT ASKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The logical dependency of the concepts of calculus:

  Function → Limit → Continuity → Differentiability

At each level, the question becomes more demanding:

  Function:           Is f defined at a?                (existence)
  Limit:              Does f approach a single value?   (approach)
  Continuity:         Does the limit equal f(a)?        (no break)
  Differentiability:  Does the difference quotient have a limit? (well-defined slope)

More precisely:

  • A limit can exist without continuity:
      f(x) = (x² - 1)/(x - 1) has lim(x→1) f(x) = 2, but f(1) is undefined.
      So the limit exists but f is not continuous at 1.

  • Continuity can hold without differentiability:
      f(x) = |x| is continuous at 0, but f'(0) does not exist.

  • Differentiability cannot hold without continuity:
      f(x) = 1/x is discontinuous at 0, so it cannot be differentiable there.

The hierarchy is strict: each concept is strictly stronger than the one before.

  Differentiable ⇒ Continuous ⇒ Limit exists
  (The reverse implications all fail.)

This is the foundational logical structure that underlies the entire subject. Understanding this hierarchy is the first step toward understanding the theorems of calculus the Intermediate Value Theorem (needs continuity), the Extreme Value Theorem (needs continuity on a closed interval), the Mean Value Theorem (needs continuity on [a,b] and differentiability on (a,b)), Taylor's theorem (needs n-times differentiability), and L'Hôpital's rule (needs differentiability near a).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONTINUITY IN DEPTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Continuity means the graph can be drawn without lifting the pencil at the point. More precisely:

  f is continuous at a  ⇔  lim(x→a) f(x) = f(a).

Worked example: f(x) = x² at x = 2.

  f(2) = 4
  lim(x→2) x² = 4

  Therefore lim(x→2) f(x) = f(2), so f is continuous at x = 2.

  In fact, x² is continuous everywhere on ℝ the same argument works at every point.

Classification of discontinuities (when continuity fails):

  Type 1 Removable discontinuity:
    The limit exists, but either f(a) is undefined or f(a) ≠ lim(x→a) f(x).
    The graph has a "hole" at a that could be filled by redefining f(a).

    Example: f(x) = (x² - 1)/(x - 1).
    lim(x→1) f(x) = 2, but f(1) is undefined. Removable.

  Type 2 Jump discontinuity:
    The left-hand and right-hand limits both exist but are unequal.
    The graph has a vertical jump at a.

    Example: f(x) = { 0 if x < 0; 1 if x ≥ 0 } at x = 0.
    lim(x→0⁻) f(x) = 0, lim(x→0⁺) f(x) = 1. Jump.

  Type 3 Infinite discontinuity:
    At least one of the one-sided limits is ±∞.
    The graph has a vertical asymptote at a.

    Example: f(x) = 1/x at x = 0.
    lim(x→0⁻) f(x) = -∞, lim(x→0⁺) f(x) = +∞. Infinite.

  Type 4 Oscillatory discontinuity:
    The limit does not exist because the function oscillates infinitely often near a.

    Example: f(x) = sin(1/x) at x = 0.
    As x → 0, 1/x → ±∞, so sin(1/x) oscillates between -1 and +1 without settling.
    The limit does not exist. (But note: f is continuous at every point x ≠ 0.)

Continuity of standard families:

  • Polynomials:            continuous everywhere.
  • Rational functions:     continuous wherever the denominator is nonzero.
  • Exponential functions:  continuous everywhere.
  • Sine and cosine:        continuous everywhere.
  • Logarithmic functions:  continuous on their domains (x > 0 for ln x).
  • Square root:            continuous on [0, ∞) (one-sided at 0).

The continuity of these families is the foundation of limit computation: for a continuous function, the limit is just the function value, so the theorems of calculus apply.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DIFFERENTIABILITY IN DEPTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Differentiability means the graph has a well-defined tangent slope at the point:

  f'(a) = lim(h→0) [f(a+h) - f(a)] / h

exists as a finite number. Equivalently:

  f'(a) = lim(x→a) [f(x) - f(a)] / (x - a).

Geometrically: the difference quotient

  [f(x) - f(a)] / (x - a)

is the slope of the secant line through (a, f(a)) and (x, f(x)). As x → a, the secant line approaches a limiting line the tangent line provided this limit exists. The slope of the tangent line is f'(a).

Worked example: f(x) = x² at x = 2.

  f'(2) = lim(h→0) [(2 + h)² - 2²] / h
        = lim(h→0) [4 + 4h + h² - 4] / h
        = lim(h→0) (4h + h²) / h
        = lim(h→0) (4 + h)
        = 4.

So f'(2) = 4. The tangent line at (2, 4) has slope 4:
  y - 4 = 4(x - 2).

Worked example: f(x) = x³ at x = 1.

  f'(1) = lim(h→0) [(1 + h)³ - 1³] / h
        = lim(h→0) [1 + 3h + 3h² + h³ - 1] / h
        = lim(h→0) (3h + 3h² + h³) / h
        = lim(h→0) (3 + 3h + h²)
        = 3.

So f'(1) = 3. Compare with the power rule: f'(x) = 3x², so f'(1) = 3. ✓

Note on the importance of the limit being finite:

  If the limit is +∞ or -∞, then the derivative does not exist in the finite sense.
  The function has a "vertical tangent" see §8.

  If the left- and right-hand limits differ, the derivative does not exist.
  The function has a "corner" see §6.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE RELATIONSHIP BETWEEN THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The fundamental theorem:

  If f is differentiable at a, then f is continuous at a.

In symbolic form:

  Differentiable(a) ⇒ Continuous(a).

The converse is NOT a theorem:

  Continuous(a) ⇏ Differentiable(a).

That is, continuity is a necessary condition for differentiability, but not a sufficient condition.

  Continuity is necessary for differentiability.
  Continuity is not sufficient for differentiability.

Every differentiable function is continuous, but not every continuous function is differentiable.

The classic counterexample: f(x) = |x| is continuous at x = 0 but not differentiable at x = 0.

  At x = 0:
    f(0) = 0 ✓
    lim(x→0) |x| = 0 ✓
    lim(x→0) f(x) = f(0) ✓
    So f is continuous at 0.
  But:
    f'_-(0) = -1 ≠ +1 = f'_+(0)
    So f'(0) does not exist.

This single example is the standard illustration of the insufficiency of continuity, and it appears in every calculus textbook as the canonical counterexample.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WHY DIFFERENTIABILITY IMPLIES CONTINUITY (THE PROOF)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The proof is a clean application of limit laws. It is worth knowing in detail because it shows exactly where the assumption of differentiability is used.

Suppose f is differentiable at x = a. Then:

  f'(a) = lim(x→a) [f(x) - f(a)] / (x - a)

exists as a finite number.

We want to show: lim(x→a) f(x) = f(a).

Step 1 Rewrite the difference:

  f(x) - f(a) = [ (f(x) - f(a)) / (x - a) ] · (x - a)

for x ≠ a. This is an algebraic identity (multiply and divide by the same nonzero quantity).

Step 2 Take the limit as x → a:

  lim(x→a) [f(x) - f(a)] = lim(x→a) { [ (f(x) - f(a)) / (x - a) ] · (x - a) }

Step 3 Apply the product law for limits (both factors have limits):

  = [ lim(x→a) (f(x) - f(a))/(x - a) ] · [ lim(x→a) (x - a) ]
  = f'(a) · 0
  = 0.

Step 4 Conclude:

  lim(x→a) [f(x) - f(a)] = 0
  ⇒  lim(x→a) f(x) = f(a).

This is exactly the definition of continuity at a. Therefore f is continuous at a.

Where differentiability is used:

  The first factor's limit is f'(a) this is the differentiability assumption. Without differentiability, the first limit might not exist, and the product law would not apply.

Where continuity of f is used:

  Nowhere is it assumed. The proof shows that differentiability forces continuity it is a one-way implication.

The contrapositive:

  If f is not continuous at a, then f is not differentiable at a.
  (Not continuous ⇒ Not differentiable.)

This is the form used in practice: to check differentiability, first check continuity. If continuity fails, differentiability automatically fails, and no derivative computation is needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE CLASSIC COUNTEREXAMPLE: f(x) = |x| AT x = 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The absolute value function:

  |x| = -x, if x < 0
  |x| =  x, if x ≥ 0

Step 1 Continuity at x = 0:

  f(0) = |0| = 0
  lim(x→0⁻) |x| = lim(x→0⁻) (-x) = 0
  lim(x→0⁺) |x| = lim(x→0⁺) (x)  = 0
  Therefore lim(x→0) |x| = 0 = f(0).

  So f is continuous at x = 0.

Step 2 Differentiability at x = 0:

  Left-hand derivative:
    f'_-(0) = lim(h→0⁻) [|0 + h| - |0|] / h
            = lim(h→0⁻) |h| / h
            = lim(h→0⁻) (-h) / h     (since h < 0, |h| = -h)
            = lim(h→0⁻) (-1)
            = -1.

  Right-hand derivative:
    f'_+(0) = lim(h→0⁺) [|0 + h| - |0|] / h
            = lim(h→0⁺) |h| / h
            = lim(h→0⁺) h / h        (since h > 0, |h| = h)
            = lim(h→0⁺) 1
            = 1.

  Since f'_-(0) = -1 ≠ +1 = f'_+(0), the two-sided derivative does not exist.

  So f is NOT differentiable at x = 0.

Step 3 Interpretation:

  The graph of |x| is a V-shape with a sharp corner at the origin.
  Approaching the origin from the left, the slope is -1.
  Approaching the origin from the right, the slope is +1.
  There is no single tangent line that "fits" the corner.
  The function is continuous (no break) but not differentiable (no unique slope).

This is the standard example: continuous everywhere, not differentiable at x = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WHY |x| FAILS AT 0 ONE-SIDED DERIVATIVES AND CORNERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The failure at x = 0 is not an accident it is the signature of a corner. To formalize:

  Left-hand derivative at a:
    f'_-(a) = lim(h→0⁻) [f(a + h) - f(a)] / h
            = lim(x→a⁻) [f(x) - f(a)] / (x - a)

  Right-hand derivative at a:
    f'_+(a) = lim(h→0⁺) [f(a + h) - f(a)] / h
            = lim(x→a⁺) [f(x) - f(a)] / (x - a)

  Two-sided derivative exists ⇔ f'_-(a) = f'_+(a) and both are finite.

For f(x) = |x| at a = 0:

  f'_-(0) = -1
  f'_+(0) = +1

  Since -1 ≠ +1, the derivative does not exist.

The corner is the geometric picture: the two one-sided slopes are the slopes of the two branches of the V, and they disagree.

More generally, any function of the form f(x) = |g(x)| where g(a) = 0 and g'(a) ≠ 0 has a corner at a (if g crosses zero) and is not differentiable at a.

  Example: f(x) = |x - 2| has a corner at x = 2, with f'_-(2) = -1, f'_+(2) = +1.
  Example: f(x) = |x² - 1| has corners at x = ±1 (where x² - 1 = 0), because the sign of x² - 1 flips there.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. CONTINUITY IS NECESSARY FOR DIFFERENTIABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because differentiability ⇒ continuity, the contrapositive gives a practical shortcut:

  If f is not continuous at a, then f is not differentiable at a.

This is used as a first check. If a function has any discontinuity at a removable, jump, infinite, or oscillatory then the derivative does not exist at a, and no difference-quotient computation is needed.

Example 1: f(x) = 1/x at x = 0.

  f is undefined at x = 0, and lim(x→0) 1/x does not exist (it diverges to ±∞).
  Therefore f is not continuous at x = 0.
  Therefore f is not differentiable at x = 0. (No need to compute f'(0).)

Example 2: f(x) = { 0 if x < 0; 1 if x ≥ 0 } at x = 0.

  lim(x→0⁻) f(x) = 0 ≠ 1 = lim(x→0⁺) f(x). Jump discontinuity.
  Therefore f is not continuous at x = 0.
  Therefore f is not differentiable at x = 0.

Example 3: f(x) = sin(1/x) at x = 0.

  Define f(0) = 0 (any value).
  As x → 0, 1/x → ±∞, and sin(1/x) oscillates between -1 and +1.
  lim(x→0) f(x) does not exist.
  Therefore f is not continuous at x = 0.
  Therefore f is not differentiable at x = 0.

  Note: f IS continuous at every point x ≠ 0. The discontinuity is isolated at 0.

The three-step procedure:

  Step 1: Check continuity. If not continuous, not differentiable. STOP.
  Step 2: Compute one-sided derivatives.
  Step 3: Compare them. Equal ⇒ differentiable. Unequal ⇒ not differentiable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. TYPES OF NON-DIFFERENTIABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A continuous function can fail to be differentiable at a point for several reasons:

  (1) Sharp corner:
      The one-sided derivatives exist but are unequal.
      Example: f(x) = |x| at x = 0.   f'_-(0) = -1, f'_+(0) = +1.

  (2) Cusp:
      The one-sided derivatives are infinite, often of opposite signs.
      The graph has a sharp point with "vertical" tangents from both sides.
      Example: f(x) = x^(2/3) at x = 0.
        f(x) = x^(2/3) is continuous at 0.
        f'(x) = (2/3) x^(-1/3), which → +∞ as x → 0⁺ and → -∞ as x → 0⁻.
        No finite derivative exists. The graph has a cusp at the origin.

  (3) Vertical tangent:
      The derivative becomes infinite at the point, with the same sign from both sides.
      Example: f(x) = x^(1/3) at x = 0.
        f(x) = x^(1/3) is continuous at 0.
        f'(x) = (1/3) x^(-2/3) → +∞ as x → 0 (from both sides).
        The graph has a vertical tangent at the origin.

  (4) Discontinuity:
      The function fails to be continuous at the point.
      Subtypes: removable hole, jump, infinite asymptote, oscillatory.

  (5) Oscillation:
      A special case where the function oscillates infinitely often near the point.
      Example: f(x) = x sin(1/x), with f(0) = 0.
        f is continuous at 0 (since |x sin(1/x)| ≤ |x| → 0).
        But the derivative at 0 does not exist:
          [f(h) - f(0)] / h = [h sin(1/h)] / h = sin(1/h),
          which oscillates between -1 and +1 as h → 0, with no limit.
        So f'(0) does not exist, even though f is continuous at 0.

  The first three are "geometric" failures the graph is continuous but has the wrong local shape. The fourth is a "topological" failure the graph itself is broken.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLES CORNER, CUSP, VERTICAL TANGENT, OSCILLATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Example 1 Corner: f(x) = |x - 2| at x = 2.

  Continuity:  lim(x→2) |x - 2| = 0 = f(2). Continuous.

  Left-hand derivative:
    For h < 0:  f(2 + h) = |h| = -h.
    f'_-(2) = lim(h→0⁻) (-h) / h = -1.

  Right-hand derivative:
    For h > 0:  f(2 + h) = |h| = h.
    f'_+(2) = lim(h→0⁺) h / h = +1.

  Since -1 ≠ +1, f'(2) does not exist. Corner at (2, 0).

Example 2 Cusp: f(x) = x^(2/3) at x = 0.

  Continuity:  lim(x→0) x^(2/3) = 0 = f(0). Continuous.

  Derivative:
    f'(x) = (2/3) x^(-1/3).
    As x → 0⁺:  f'(x) → +∞.
    As x → 0⁻:  f'(x) → -∞.

  The one-sided derivatives are infinite with opposite signs.
  f'(0) does not exist. Cusp at the origin.

Example 3 Vertical tangent: f(x) = x^(1/3) at x = 0.

  Continuity:  lim(x→0) x^(1/3) = 0 = f(0). Continuous.

  Derivative:
    f'(x) = (1/3) x^(-2/3).
    As x → 0 (from both sides):  f'(x) → +∞.

  The one-sided derivatives are both infinite with the same sign.
  f'(0) does not exist (in the finite sense). Vertical tangent at the origin.

Example 4 Oscillation: f(x) = x sin(1/x) for x ≠ 0, f(0) = 0.

  Continuity:
    |x sin(1/x)| ≤ |x| → 0 as x → 0.
    So lim(x→0) f(x) = 0 = f(0). Continuous at 0.

  Derivative at 0:
    [f(h) - f(0)] / h = [h sin(1/h)] / h = sin(1/h) for h ≠ 0.
    As h → 0, sin(1/h) oscillates between -1 and +1; no limit.
    So f'(0) does not exist.

  This example is notable because the function is continuous at 0, the difference
  quotient exists at every h ≠ 0, but the limit of the difference quotient does
  not exist. There is no corner, no cusp, no vertical tangent just oscillation.

These four examples exhaust the standard continuous-but-not-differentiable cases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. ONE-SIDED DERIVATIVES AND PIECEWISE FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For piecewise functions, the rule changes at a boundary point a. To test differentiability at a, compare the one-sided derivatives.

  f'_-(a) = lim(h→0⁻) [f(a + h) - f(a)] / h
  f'_+(a) = lim(h→0⁺) [f(a + h) - f(a)] / h

  f'(a) exists ⇔ f'_-(a) = f'_+(a) and both are finite.

Worked example a piecewise function that IS differentiable at the join:

  f(x) = { x²,     if x < 1
           2x - 1, if x ≥ 1 }

  Step 1 Continuity at x = 1:
    lim(x→1⁻) x² = 1
    lim(x→1⁺) (2x - 1) = 2(1) - 1 = 1
    f(1) = 2(1) - 1 = 1
    All three equal ⇒ continuous at x = 1.

  Step 2 One-sided derivatives at x = 1:
    Left:  f(x) = x², so f'(x) = 2x, so f'_-(1) = 2(1) = 2.
    Right: f(x) = 2x - 1, so f'(x) = 2, so f'_+(1) = 2.

  Step 3 Compare:
    f'_-(1) = 2 = f'_+(1) ⇒ f'(1) exists and equals 2.

  Conclusion: continuous and differentiable at x = 1.

Worked example a piecewise function that is continuous but NOT differentiable at the join:

  f(x) = { x,   if x < 1
           1,   if x ≥ 1 }

  Step 1 Continuity at x = 1:
    lim(x→1⁻) x = 1
    lim(x→1⁺) 1 = 1
    f(1) = 1
    Continuous at x = 1.

  Step 2 One-sided derivatives:
    Left:  f(x) = x, so f'(x) = 1, so f'_-(1) = 1.
    Right: f(x) = 1, so f'(x) = 0, so f'_+(1) = 0.

  Step 3 Compare:
    1 ≠ 0 ⇒ f'(1) does not exist.

  Conclusion: continuous but not differentiable at x = 1 (corner there).

Worked example another piecewise function:

  f(x) = { x², if x ≤ 1
           2x, if x > 1 }

  Step 1 Continuity at x = 1:
    lim(x→1⁻) x² = 1
    lim(x→1⁺) 2x = 2
    Not equal ⇒ discontinuous at x = 1.
    Therefore not differentiable at x = 1. (No need to check the derivative.)

  Conclusion: not continuous, hence not differentiable. The jump discontinuity
  at x = 1 is the obstruction.

The pattern: for piecewise functions, check continuity first. If continuous, then compare one-sided derivatives. The derivative exists exactly when the pieces meet smoothly same value AND same slope at the join.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. DIFFERENTIABILITY AND THE TANGENT LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If f is differentiable at x = a, the graph has a well-defined tangent line at (a, f(a)) with slope f'(a). The equation:

  y - f(a) = f'(a)(x - a).

This tangent line is the best linear approximation to f near a:

  f(x) ≈ f(a) + f'(a)(x - a)    for x near a.

The tangent line is unique: differentiability guarantees that there is exactly one line that "kisses" the graph at (a, f(a)) with the same local slope.

  • Smooth curve (e.g. x², x³, e^x, sin x): a unique tangent line exists at every point.
  • Corner (e.g. |x| at 0): no unique tangent line exists the graph has two different slopes approaching the point.
  • Cusp (e.g. x^(2/3) at 0): no finite tangent slope exists the graph is infinitely steep at the point.
  • Vertical tangent (e.g. x^(1/3) at 0): the tangent line is vertical the slope is infinite, so the derivative does not exist.

Tangent line and linearisation:

  The function L(x) = f(a) + f'(a)(x - a) is the linearisation of f at a.
  Near a, f(x) ≈ L(x), and the error is controlled by the second derivative
  (via Taylor's theorem, §17).

This is the geometric content of differentiability: it guarantees that the graph looks like a straight line at small scale, and that this line can be computed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. SMOOTHNESS AND SMOOTHNESS CLASSES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When we say a graph is "smooth," we mean it has no corners, cusps, vertical tangents, or discontinuities. Smoothness is graded by the smoothness classes:

  C^0:    f is continuous.
  C^1:    f is differentiable and f' is continuous (f' exists at every point and is itself continuous).
  C^2:    f'' exists and is continuous.
  C^n:    all derivatives up to order n exist and are continuous.
  C^∞:    all derivatives exist and are continuous (smooth in the strongest sense).

Every elementary function is C^∞ on its domain:

  • Polynomials:       C^∞ on ℝ.
  • e^x, sin x, cos x: C^∞ on ℝ.
  • ln x:              C^∞ on (0, ∞).
  • 1/x:               C^∞ on ℝ \\ {0}.

The failure of differentiability at a point is a failure to be C^1 there.

  Example: |x| is C^0 on ℝ but not C^1 at 0.
  Example: x sin(1/x) (with f(0) = 0) is C^0 on ℝ but not C^1 at 0.
  Example: x² sin(1/x) (with f(0) = 0) is C^0 and differentiable at 0, but f' is not continuous at 0 so f is C^1 only on ℝ \\ {0}, not at 0.

The smoothness class governs which theorems apply:

  • Intermediate Value Theorem:  f continuous on [a,b]       → needs C^0.
  • Extreme Value Theorem:       f continuous on [a,b]       → needs C^0.
  • Mean Value Theorem:          f continuous on [a,b] and
                                  differentiable on (a,b)     → needs C^0 ∩ differentiable.
  • Taylor's theorem:            f n-times differentiable     → needs C^n (or n-times differentiable).
  • L'Hôpital's rule:            f, g differentiable near a   → needs C^1 locally.
  • Picard-Lindelöf (ODE):       f continuous in t, Lipschitz in y.

The smoothness classes are the language in which calculus theorems are stated.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE ROLE OF CONTINUITY AND DIFFERENTIABILITY IN CALCULUS THEOREMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The concepts of continuity and differentiability are the hypotheses of the central theorems of calculus. Understanding exactly which hypothesis each theorem requires is essential.

  Intermediate Value Theorem (IVT):
    If f is continuous on [a, b] and k is between f(a) and f(b), then there exists
    c ∈ (a, b) with f(c) = k.
    Requires: continuity (C^0).

  Extreme Value Theorem (EVT):
    If f is continuous on a closed interval [a, b], then f attains both a maximum
    and a minimum on [a, b].
    Requires: continuity on a closed, bounded interval.

  Rolle's Theorem:
    If f is continuous on [a, b], differentiable on (a, b), and f(a) = f(b),
    then there exists c ∈ (a, b) with f'(c) = 0.
    Requires: continuity on [a, b] and differentiability on (a, b).

  Mean Value Theorem (MVT):
    If f is continuous on [a, b] and differentiable on (a, b), then there exists
    c ∈ (a, b) with f'(c) = [f(b) - f(a)] / (b - a).
    Requires: continuity on [a, b] and differentiability on (a, b).

  Taylor's Theorem:
    If f is n-times differentiable on an interval containing a, then
    f(x) = P_n(x) + R_n(x), where P_n is the Taylor polynomial of degree n
    and R_n is the remainder.
    Requires: n-times differentiability.

  L'Hôpital's Rule:
    If f(a) = g(a) = 0 (or both ±∞), and f, g are differentiable near a
    with g'(x) ≠ 0 near a, and lim(x→a) f'(x)/g'(x) exists, then
    lim(x→a) f(x)/g(x) = lim(x→a) f'(x)/g'(x).
    Requires: differentiability near a.

Each theorem uses a specific level of smoothness. Weakening the hypotheses weakens the conclusion. The hierarchy C^0 ⊂ C^1 ⊂ C^2 ⊂ ... is exactly the ladder of hypotheses of these theorems.

The MVT is the bridge theorem: it connects continuity on [a, b] with differentiability on (a, b). It is the theorem behind "derivative positive ⇒ function increasing" and the Second Derivative Test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. HOW TO DETERMINE DIFFERENTIABILITY THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given a function f and a point a, follow this procedure:

  Step 1 Check continuity at a.
    Compute f(a).
    Compute lim(x→a) f(x), or compute the two one-sided limits.
    If lim(x→a) f(x) ≠ f(a) or if either limit does not exist, f is discontinuous
    at a. In that case f is not differentiable at a. STOP.

  Step 2 Identify potential obstructions.
    Look at the graph or the formula near a. Check for:
      • Sharp corners: |g(x)| with g(a) = 0 and g'(a) ≠ 0.
      • Cusps: |x - a|^p with 0 < p < 1.
      • Vertical tangents: (x - a)^p with 0 < p < 1.
      • Oscillations: sin(1/(x - a)), x sin(1/(x - a)), etc.
      • Piecewise definitions: check the join point.

  Step 3 Compute one-sided derivatives.
    f'_-(a) = lim(h→0⁻) [f(a + h) - f(a)] / h.
    f'_+(a) = lim(h→0⁺) [f(a + h) - f(a)] / h.
    If the pieces are polynomial or elementary, use the derivative rules on each piece.

  Step 4 Compare.
    If f'_-(a) = f'_+(a) = L (finite), then f'(a) = L exists and f is differentiable.
    If f'_-(a) ≠ f'_+(a), or if either is infinite, then f'(a) does not exist.

  Step 5 If differentiable, state f'(a).
    The derivative value f'(a) = L is the slope of the tangent line at a.

Worked example apply the procedure:

  f(x) = { x³,     if x < 1
           2x - 1, if x ≥ 1 }
  Determine differentiability at x = 1.

  Step 1 Continuity:
    lim(x→1⁻) x³ = 1
    lim(x→1⁺) (2x - 1) = 2(1) - 1 = 1
    f(1) = 1
    Continuous at x = 1. ✓

  Step 2 No obvious obstruction; the pieces are both polynomial.

  Step 3 One-sided derivatives:
    Left:  f'(x) = 3x², so f'_-(1) = 3(1)² = 3.
    Right: f'(x) = 2,   so f'_+(1) = 2.

  Step 4 Compare: 3 ≠ 2.

  Step 5 Conclusion: f'(1) does not exist. The function is continuous at x = 1
            (a value-match), but not differentiable at x = 1 (the slopes mismatch).

This example is the "corner at a join" case exactly the piecewise analogue of |x| at 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. DIFFERENTIABILITY AND TAYLOR'S THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Differentiability at a single point is the first rung on a ladder of local smoothness:

  • f is continuous at a:       f(x) → f(a).                (C^0 at a)
  • f is differentiable at a:   f(x) = f(a) + f'(a)(x - a) + o(x - a).   (C^1 at a)
  • f is twice differentiable:  f(x) = f(a) + f'(a)(x - a) + f''(a)/2 (x - a)² + o((x - a)²).   (C^2 at a)
  • f is n-times differentiable: f(x) = P_n(x) + o((x - a)^n), where P_n is the
    degree-n Taylor polynomial.

The linearisation f(x) ≈ f(a) + f'(a)(x - a) is the first-order approximation, and it is exactly what differentiability guarantees: the difference between f and the linearisation is o(x - a) that is,

  [f(x) - f(a) - f'(a)(x - a)] / (x - a) → 0 as x → a.

This is the analytical content of differentiability: it says the function is locally linear up to first order. Higher-order differentiability extends the approximation to higher-order polynomials but the first-order case is the foundation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Assuming continuity implies differentiability.
    The counterexample |x| at 0 refutes this. Continuity is necessary, not sufficient.

  Mistake 2: Forgetting to check continuity before computing the derivative.
    If the function is discontinuous at a, the derivative does not exist no
    amount of algebra on the difference quotient will produce a derivative.
    Always check continuity first.

  Mistake 3: Computing a derivative formula and plugging in a without checking
    whether the formula is valid at a.
    Example: f(x) = |x| has f'(x) = -1 for x < 0 and f'(x) = +1 for x > 0,
    but neither formula applies at x = 0. Plugging x = 0 into "f'(x) = 1 for x > 0"
    gives the right-hand derivative, not the two-sided derivative.

  Mistake 4: Confusing "derivative exists" with "derivative is continuous."
    Differentiability at a means f'(a) exists (a pointwise condition).
    C^1 at a means f' exists at a and is continuous there. These are different.

  Mistake 5: Believing that if the left-hand and right-hand derivatives are both
    finite, then the derivative exists. They must also be equal. |x| at 0 is the
    counterexample: both are finite, but they are unequal.

  Mistake 6: Believing that a cusp or vertical tangent implies differentiability.
    Both are cases where the derivative does not exist:
      • Cusp: one-sided derivatives are infinite with opposite signs.
      • Vertical tangent: one-sided derivatives are infinite with the same sign.

  Mistake 7: Assuming that a piecewise function is not differentiable at a join
    point without checking.
    A piecewise function can be both continuous and differentiable at a join if
    the pieces match in both value and slope (see §12, first worked example).

  Mistake 8: Confusing "the graph has a sharp corner" with "the function is not
    continuous." A corner is a differentiability failure, not a continuity failure.
    |x| at 0 is both continuous and non-differentiable.

  Mistake 9: Misreading f'(a) as "the derivative of f at x = a in the formula
    f'(x)." The derivative at a point is a limit of a difference quotient; it is
    not simply "substituting x = a" into a generic derivative formula unless the
    formula is valid at a.

  Mistake 10: Forgetting that differentiability is a local property.
    f can be differentiable at a, continuous at a, but have wild behaviour elsewhere.
    The definitions are pointwise.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS
    Continuity at a:        lim(x→a) f(x) = f(a)
    Differentiability at a: f'(a) = lim(h→0) [f(a+h) - f(a)] / h exists (finite)

  THE CENTRAL THEOREM
    Differentiable at a  ⇒  Continuous at a
    Continuous at a  ⇏  Differentiable at a

  THE PROOF SKELETON
    Suppose f'(a) exists.
    f(x) - f(a) = [(f(x) - f(a))/(x - a)] · (x - a)
    → f'(a) · 0 = 0 as x → a.
    So lim(x→a) f(x) = f(a). So f is continuous.

  ONE-SIDED DERIVATIVES
    f'_-(a) = lim(h→0⁻) [f(a+h) - f(a)] / h
    f'_+(a) = lim(h→0⁺) [f(a+h) - f(a)] / h
    f'(a) exists  ⇔  f'_-(a) = f'_+(a) (both finite)

  TYPES OF NON-DIFFERENTIABILITY
    Corner:           One-sided derivatives finite but unequal.     Example: |x| at 0.
    Cusp:             One-sided derivatives infinite, opposite signs. Example: x^(2/3) at 0.
    Vertical tangent: One-sided derivatives infinite, same sign.     Example: x^(1/3) at 0.
    Discontinuity:    Removable, jump, infinite, or oscillatory.
    Oscillation:      Difference quotient does not converge.         Example: x sin(1/x) at 0.

  THE CLASSIC COUNTEREXAMPLE
    f(x) = |x| at x = 0:
      Continuous:  yes  (lim(x→0) |x| = 0 = f(0))
      Differentiable: no
        f'_-(0) = -1
        f'_+(0) = +1
        -1 ≠ +1

  CONTINUITY IS NECESSARY FOR DIFFERENTIABILITY
    Not continuous at a  ⇒  Not differentiable at a
    (Use as a quick check.)

  SMOOTHNESS CLASSES
    C^0:    continuous
    C^1:    continuous derivative
    C^2:    continuous second derivative
    C^n:    continuous n-th derivative
    C^∞:    smooth (all derivatives exist and are continuous)

  THEOREMS AND THEIR HYPOTHESES
    IVT:        continuity on [a, b]
    EVT:        continuity on a closed, bounded interval
    Rolle:      continuity on [a, b], differentiability on (a, b), f(a) = f(b)
    MVT:        continuity on [a, b], differentiability on (a, b)
    Taylor:     n-times differentiability
    L'Hôpital:  differentiability near the point

  STANDARD CONTINUOUS FUNCTIONS
    Polynomials:          continuous everywhere
    Rational:             continuous where denominator ≠ 0
    e^x, sin x, cos x:    continuous everywhere
    ln x:                 continuous on (0, ∞)
    √x:                   continuous on [0, ∞)

  STANDARD DIFFERENTIABLE FUNCTIONS
    Polynomials:          differentiable everywhere
    Rational:             differentiable where denominator ≠ 0
    e^x, sin x, cos x:    differentiable everywhere
    ln x:                 differentiable on (0, ∞)
    √x:                   differentiable on (0, ∞) not at 0 (vertical tangent)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Continuity asks whether the function has a break at the point.
  Differentiability asks whether the function has a well-defined slope at the point.

  Continuity is the weaker condition. It requires only that the limit equal the
  value that the graph have no hole, jump, or asymptote at the point.

  Differentiability is the stronger condition. It requires that the difference
  quotient have a limit that the graph have a unique tangent slope at the point.
  Differentiability implies continuity, because the existence of a finite limit of
  a quotient forces the function itself to approach a finite value (the proof in §6).

  But continuity does not imply differentiability: the absolute value function |x|
  is continuous at 0 and yet has no derivative there. The graph has a corner
  the two one-sided slopes disagree. The same phenomenon occurs at cusps, vertical
  tangents, and oscillations, but not at smooth points.

The five operational truths:

  1. Continuity is the first rung of the ladder.
       Limit exists and equals f(a). No break. This is the minimal condition
       under which a function can be "nice" at a point, and it is the
       hypothesis of the IVT and EVT.

  2. Differentiability is the second rung.
       The difference quotient has a finite limit. The graph has a unique
       tangent slope. This is the condition under which linearisation,
       Taylor expansion, the MVT, and L'Hôpital's rule apply.

  3. Differentiability is strictly stronger than continuity.
       Differentiable ⇒ Continuous.
       Continuous ⇏ Differentiable.
       The counterexample |x| at 0 shows the implication is one-way.

  4. Continuity is necessary but not sufficient for differentiability.
       To check differentiability, check continuity first. If continuity fails,
       differentiability fails immediately. If continuity holds, compare the
       one-sided derivatives.

  5. The hierarchy is the language of calculus.
       C^0 ⊂ C^1 ⊂ C^2 ⊂ ... ⊂ C^∞.
       Each calculus theorem is stated at a particular level of the hierarchy.
       Differentiability and continuity are the first two rungs and the
       distinction between them is the foundation of everything that follows.

Continuity means no break. Differentiability means a well-defined slope.
Differentiability implies continuity, but continuity does not imply differentiability.
This one-way relationship differentiable ⇒ continuous, continuous ⇏ differentiable
is the first and most important structural fact of calculus. Master it, and the
theorems of calculus IVT, EVT, MVT, Rolle, Taylor, L'Hôpital become readable
as statements about levels of smoothness.
  `,
  examples: [
    "f(x) = x² is continuous and differentiable everywhere; at x = 2, f(2) = 4 and f'(2) = 4",
    "f(x) = |x| is continuous at x = 0 (lim(x→0) |x| = 0 = f(0)) but not differentiable at x = 0 (f'_-(0) = -1, f'_+(0) = +1, unequal)",
    "f(x) = |x - 2| is continuous at x = 2 but not differentiable at x = 2 the corner is shifted to x = 2",
    "f(x) = x³ is continuous and differentiable everywhere; f'(x) = 3x², so f'(1) = 3 and f'(2) = 12",
    "f(x) = 1/x is discontinuous at x = 0 (undefined, divergent limits), so it is automatically not differentiable at x = 0",
    "Piecewise f(x) = {x², x<1; 2x−1, x≥1}: continuous at 1 (limits and value all equal 1); f'_-(1) = 2, f'_+(1) = 2, so differentiable at 1 with f'(1) = 2",
    "Piecewise f(x) = {x, x<1; 1, x≥1}: continuous at 1 (limits and value all equal 1); f'_-(1) = 1, f'_+(1) = 0, unequal, so not differentiable at 1 (corner at the join)",
    "Piecewise f(x) = {x², x≤1; 2x, x>1}: discontinuous at 1 (lim left = 1, lim right = 2), so automatically not differentiable at 1",
    "Cusp: f(x) = x^(2/3) is continuous at 0 but not differentiable at 0 (f'(x) = (2/3) x^(-1/3) → ±∞ on opposite sides)",
    "Vertical tangent: f(x) = x^(1/3) is continuous at 0 but not differentiable at 0 (f'(x) = (1/3) x^(-2/3) → +∞ on both sides)",
    "Oscillation: f(x) = x sin(1/x) with f(0) = 0 is continuous at 0 but not differentiable at 0 (difference quotient = sin(1/h), no limit)",
    "Proof that differentiability ⇒ continuity: f(x) − f(a) = [(f(x) − f(a))/(x − a)] · (x − a) → f'(a) · 0 = 0, so lim f(x) = f(a)",
    "Contrapositive: if f is not continuous at a, then f is not differentiable at a used as a first check before computing the derivative",
    "Intermediate Value Theorem requires only continuity on [a, b]",
    "Extreme Value Theorem requires continuity on a closed, bounded interval",
    "Mean Value Theorem requires continuity on [a, b] and differentiability on (a, b)",
    "Taylor's theorem requires n-times differentiability",
    "L'Hôpital's rule requires differentiability of numerator and denominator near the point",
    "Smoothness classes: C^0 (continuous), C^1 (continuous first derivative), C^n (continuous n-th derivative), C^∞ (all derivatives continuous)",
    "Every polynomial is C^∞ on ℝ; e^x, sin x, cos x are C^∞ on ℝ; ln x is C^∞ on (0, ∞); 1/x is C^∞ on ℝ\\{0}",
    "|x| is C^0 on ℝ but not C^1 at 0 continuity without differentiability at one point",
    "x sin(1/x) with f(0) = 0 is continuous on ℝ but not differentiable at 0 a non-geometric failure of differentiability",
    "Common error: assuming continuity implies differentiability refuted by |x| at 0",
    "Common error: plugging x = a into a one-sided derivative formula the two-sided derivative requires f'_-(a) = f'_+(a)",
    "Common error: forgetting that a corner is a differentiability failure, not a continuity failure |x| is continuous at 0",
    "To determine differentiability: (1) check continuity, (2) identify potential obstructions, (3) compute one-sided derivatives, (4) compare them",
  ],
};

export default topic;