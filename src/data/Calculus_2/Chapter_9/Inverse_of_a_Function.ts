// filename: inverse-of-a-function.ts

const topic = {
  id: "inverse-of-a-function",
  title: "Inverse of a Function A Calculus Perspective",
  summary:
    "A function f⁻¹ that reverses the action of f: f⁻¹(f(x)) = x and f(f⁻¹(x)) = x. This treatment develops the formal definition via composition, the one-to-one requirement and the Horizontal Line Test, the four-step procedure for finding an inverse, the geometric reflection across y = x, the domain–range swap, the domain-restriction technique for non-injective functions (√x from x², arcsin from sin), the important examples (eˣ ↔ ln x, aˣ ↔ log_a x, trig ↔ inverse trig), the derivative formula (f⁻¹)′(x) = 1 / f′(f⁻¹(x)), worked examples for linear, rational, radical, exponential, and trigonometric inverses, the verification-by-composition procedure, and the common-mistake catalogue.",
  details: `
An inverse function is a function that reverses or undoes the action of another function. If f takes an input to an output, then f⁻¹ takes that output back to the original input a "round trip" returns you to where you started.

The one-sentence idea:

  f⁻¹ is the function that undoes f, so composing f and f⁻¹ in either
  order gives the identity: f⁻¹(f(x)) = x and f(f⁻¹(x)) = x.

The one-formula summary:

  DEFINITION:        f⁻¹(f(x)) = x    and    f(f⁻¹(x)) = x.
  NOTATION:          f⁻¹(x)    NOT 1/f(x).
  GRAPH:             Reflection of y = f(x) across the line y = x.
  DOMAIN / RANGE:    domain(f⁻¹) = range(f),  range(f⁻¹) = domain(f).
  INVERTIBILITY:     f must be one-to-one (Horizontal Line Test).
  DERIVATIVE:        (f⁻¹)′(x) = 1 / f′(f⁻¹(x)).

  STANDARD PAIRS:
    f(x) = eˣ       ↔  f⁻¹(x) = ln x.
    f(x) = aˣ       ↔  f⁻¹(x) = log_a x.
    f(x) = x², x ≥ 0 ↔  f⁻¹(x) = √x.
    f(x) = sin x, x ∈ [−π/2, π/2]  ↔  f⁻¹(x) = arcsin x.
    f(x) = cos x, x ∈ [0, π]       ↔  f⁻¹(x) = arccos x.
    f(x) = tan x, x ∈ (−π/2, π/2)  ↔  f⁻¹(x) = arctan x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE BASIC IDEA UNDOING A FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A function is a rule that assigns each input to exactly one output. An inverse function is a rule that takes an output and returns the input that produced it.

  THE MACHINE PICTURE:

    Forward (f):
        input  x   →  [ f ]  →  output  f(x).

    Reverse (f⁻¹):
        output f(x) →  [ f⁻¹ ] →  original input x.

  A SIMPLE EXAMPLE f(x) = x + 3:

    Forward: f(2) = 2 + 3 = 5.    "The function adds 3."
    Inverse: 5 → 2.                "The inverse must subtract 3."

    So f⁻¹(x) = x − 3.

    Check:
      f⁻¹(f(2)) = f⁻¹(5) = 5 − 3 = 2.  ✓
      f(f⁻¹(7)) = f(7 − 3) = f(4) = 4 + 3 = 7.  ✓

  THE KEY IDEA:

    Every reversible step in the forward function is undone by the reverse
    function. "Add 3" is undone by "subtract 3." "Multiply by 2" is undone
    by "divide by 2." "Square (with x ≥ 0)" is undone by "square root."
    "Exponentiate (eˣ)" is undone by "logarithm (ln x)."

  WHEN UNDOING ISN'T POSSIBLE:

    Not every function can be undone unambiguously. If two different inputs
    produce the same output, then given that output you can't tell which
    input was used the inverse would not be well-defined as a function.
    This is the one-to-one requirement (§4).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL DEFINITION COMPOSITION PROPERTIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two functions f and f⁻¹ are inverses if composing them in either order gives the identity function:

  f⁻¹(f(x)) = x      for every x in the domain of f.
  f(f⁻¹(x)) = x      for every x in the domain of f⁻¹.

  WHAT THESE SAY:

    f⁻¹(f(x)) = x:
      Start at x, apply f, then apply f⁻¹ you land back at x.
      "f⁻¹ undoes f."

    f(f⁻¹(x)) = x:
      Start at x (in the range of f), apply f⁻¹, then apply f you land
      back at x.
      "f undoes f⁻¹."

  WHY BOTH ARE NEEDED:

    Each equation covers a different composition order. The first says
    f⁻¹ is a left-inverse of f; the second says f is a left-inverse of f⁻¹.
    Together they establish that f and f⁻¹ are mutually inverse.

  THE IDEALISED "IDENTITY" FUNCTION:

    The identity function is id(x) = x the do-nothing function.
    The composition properties say:  f⁻¹ ∘ f = id  and  f ∘ f⁻¹ = id.
    In the language of function composition, f⁻¹ is the inverse of f.

  STRUCTURAL CONSEQUENCE:

    If f and f⁻¹ are inverses, then f must be injective (one-to-one, §4)
    and f⁻¹ is uniquely determined. Conversely, every injective function
    has a unique inverse (on its range).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE NOTATION f⁻¹ AND THE CRUCIAL WARNING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse of f is written f⁻¹ (read "f inverse"). The superscript −1 is an *operator* symbol meaning "inverse of," not an arithmetic exponent.

  THE WARNING:

    f⁻¹(x)  DOES NOT MEAN  1 / f(x).

    f⁻¹(x) is the value of the inverse function at x.
    1/f(x) = (f(x))⁻¹ is the reciprocal of f(x).

  CONCRETE COMPARISON f(x) = x + 3:

    f⁻¹(5) = 5 − 3 = 2.           (inverse function evaluated at 5)
    1/f(5) = 1/(5 + 3) = 1/8.     (reciprocal of f(5))

    These are completely different 2 vs. 1/8.

  THE SAME WARNING FOR TRIGONOMETRIC FUNCTIONS:

    sin⁻¹(x) means arcsin(x) the inverse sine function.
    sin⁻¹(x) ≠ 1/sin(x) = csc(x).

    The reciprocal csc(x) = 1/sin(x) is written csc, not sin⁻¹.
    The inverse arcsin(x) is a different function entirely.

  WHY THE NOTATION IS AMBIGUOUS:

    The exponent "−1" is used both for "reciprocal" (in arithmetic, a⁻¹ = 1/a)
    and for "inverse function" (in function theory, f⁻¹). Context distinguishes
    them, but the notation is a hazard. The safest practice is:
      • Write f⁻¹ for the inverse function.
      • Write 1/f or [f(x)]⁻¹ for the reciprocal.
      • For trigonometry, use arcsin / arccos / arctan (which are unambiguous)
        rather than sin⁻¹ / cos⁻¹ / tan⁻¹.

  HIGHER POWERS OF INVERSES:

    f⁻¹ is the inverse function. What is (f⁻¹)² or f⁻²?
      (f⁻¹)²(x) = f⁻¹(f⁻¹(x))  the second iterate of f⁻¹.
      f⁻²(x) = same the second iterate of f⁻¹.

    This is different from (f²)⁻¹ = (f⁻¹)² the inverse of the composition
    f∘f, which equals f⁻¹∘f⁻¹. The "(f⁻¹)²" notation is rarely used and
    prone to confusion; prefer writing out the composition or using
    (f⁻¹∘f⁻¹).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ONE-TO-ONE FUNCTIONS THE REQUIREMENT FOR INVERTIBILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A function f is one-to-one (or *injective*) if different inputs always produce different outputs:

  f(x₁) = f(x₂)   implies   x₁ = x₂.

Equivalently: no two distinct inputs map to the same output.

  WHY THIS IS REQUIRED FOR AN INVERSE FUNCTION:

    An inverse must be a *function*: each output of the inverse corresponds
    to exactly one input of the inverse. But the "input of the inverse" is
    the "output of f." So f must produce each output at most once otherwise
    given the output, you could not tell which input to return.

  NON-EXAMPLE f(x) = x²:

    f(2) = 4  and  f(−2) = 4.

    Two different inputs (2 and −2) produce the same output (4). So f is
    not one-to-one. Its "inverse" would have to be {4 → 2, 4 → −2} not
    a function, because 4 is sent to two different values.

    Indeed, the inverse relation is y = ±√x, which is *not* a function
    (the ± means two outputs for a single input).

  POSITIVE EXAMPLE f(x) = x³:

    Different inputs always give different cubes: x₁³ = x₂³ implies
    x₁ = x₂ (because x ↦ x³ is strictly increasing).

    So f(x) = x³ is one-to-one, and its inverse is f⁻¹(x) = ∛x = x^(1/3).

  POSITIVE EXAMPLE f(x) = eˣ:

    eˣ is strictly increasing (its derivative eˣ > 0 everywhere), so it is
    one-to-one. Its inverse is ln x.

  POSITIVE EXAMPLE f(x) = 2x + 5:

    The derivative is 2 > 0, so the function is strictly increasing, hence
    one-to-one. Its inverse is f⁻¹(x) = (x − 5)/2.

  SUFFICIENT CONDITION:

    If f is strictly increasing on its domain (f′ > 0 everywhere on an
    interval), then f is one-to-one. Same for strictly decreasing
    (f′ < 0 everywhere). Most textbook functions are monotone differentiable
    with derivative never zero on the interval and hence invertible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE HORIZONTAL LINE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graphical test for one-to-one is the Horizontal Line Test:

  HORIZONTAL LINE TEST:

    A function is one-to-one if and only if every horizontal line intersects
    its graph at most once.

  WHY THIS IS THE RIGHT TEST:

    A horizontal line y = c represents a single output value. Intersections
    of the graph with y = c are the inputs that produce output c. "At most
    one intersection" means "at most one input per output" which is
    exactly one-to-one.

  CONTRAST WITH THE VERTICAL LINE TEST:

    • Vertical Line Test: graph is a function ⇔ every vertical line hits
      the graph at most once.
    • Horizontal Line Test: function is one-to-one ⇔ every horizontal line
      hits the graph at most once.

    Together: a graph is a *bijection* (one-to-one onto) if both tests pass.

  EXAMPLE f(x) = 2x + 1:

    A straight line, always increasing. Every horizontal line crosses it
    at most once. One-to-one. Inverse exists.

  EXAMPLE f(x) = x² (full parabola):

    The horizontal line y = 4 crosses at x = −2 and x = 2. Two intersections
    → not one-to-one → no inverse *function*.

  EXAMPLE f(x) = x³ (cubic):

    Strictly increasing every horizontal line crosses exactly once.
    One-to-one. Inverse exists (= ∛x).

  EXAMPLE f(x) = sin x (full periodic):

    Horizontal line y = 0.5 crosses infinitely often. Not one-to-one → no
    inverse function. (Requires restriction to [−π/2, π/2] see §10.)

  EXAMPLE f(x) = eˣ:

    Strictly increasing, range (0, ∞). Every horizontal line y = c with c > 0
    crosses exactly once; horizontal lines y ≤ 0 miss entirely. One-to-one
    → inverse exists (= ln x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE PROCEDURE FOR FINDING AN INVERSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given a one-to-one function f(x), there is a standard four-step procedure for finding f⁻¹(x).

  STEP 1 Write the function as y.

    y = f(x).

  STEP 2 Swap x and y.

    x = f(y)   (i.e., replace every "x" with "y" and every "y" with "x" in
    the equation).

    Why this works: we are looking for a new function whose *input* is the
    old *output*. Calling the new input x and the new output y, the equation
    becomes the old equation with the roles of x and y swapped.

  STEP 3 Solve for y.

    Algebraically rearrange x = f(y) to isolate y. The resulting y is the
    inverse function y = f⁻¹(x).

  STEP 4 Replace y with f⁻¹(x).

    f⁻¹(x) = (the expression from Step 3).

  OPTIONAL STEP 5 Verify.

    Compose f and f⁻¹ both ways to confirm:
      f(f⁻¹(x)) = x  and  f⁻¹(f(x)) = x  for all x in their domains.

  WORKED EXAMPLE f(x) = 2x + 5:

    Step 1: y = 2x + 5.
    Step 2: x = 2y + 5.
    Step 3: x − 5 = 2y  →  y = (x − 5)/2.
    Step 4: f⁻¹(x) = (x − 5)/2.
    Step 5 (verify):
      f(f⁻¹(x)) = 2 · (x − 5)/2 + 5 = (x − 5) + 5 = x.  ✓
      f⁻¹(f(x)) = [(2x + 5) − 5]/2 = 2x/2 = x.  ✓

  WORKED EXAMPLE f(x) = x³:

    Step 1: y = x³.
    Step 2: x = y³.
    Step 3: y = ∛x = x^(1/3).
    Step 4: f⁻¹(x) = ∛x = x^(1/3).
    Step 5: f(f⁻¹(x)) = (∛x)³ = x. ✓

  WORKED EXAMPLE f(x) = (2x − 3)/(x + 1) (a fractional linear function):

    Step 1: y = (2x − 3)/(x + 1).
    Step 2: x = (2y − 3)/(y + 1).
    Step 3: x(y + 1) = 2y − 3  →  xy + x = 2y − 3  →  xy − 2y = −x − 3
            →  y(x − 2) = −(x + 3)  →  y = −(x + 3)/(x − 2) = (x + 3)/(2 − x).
    Step 4: f⁻¹(x) = (x + 3)/(2 − x).

    Note: f⁻¹ is again a fractional linear function inversion preserves
    the fractional-linear class.

  WORKED EXAMPLE f(x) = √(x − 4) for x ≥ 4:

    Step 1: y = √(x − 4).
    Step 2: x = √(y − 4).
    Step 3: x² = y − 4  →  y = x² + 4.   (with x ≥ 0, since √ output ≥ 0)
    Step 4: f⁻¹(x) = x² + 4,  domain x ≥ 0.

    CHECK: the inverse's domain is [0, ∞), which is the range of f. ✓

  THE GENERAL PRACTICE:

    The four steps work for any algebraically invertible function. For
    non-algebraic inverses (like ln x from eˣ, or arcsin x from sin x),
    the inverse is *named* rather than solved for the equation is the
    definition of the inverse function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WHY WE SWITCH x AND y THE REFLECTION PRINCIPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The reason for swapping x and y in the inverse-finding procedure is the geometric content of inversion.

  THE POINT-LEVEL VIEW:

    If f maps a to b:
      f(a) = b  →  the point (a, b) is on the graph of f.

    Then f⁻¹ maps b to a:
      f⁻¹(b) = a  →  the point (b, a) is on the graph of f⁻¹.

    So every point (a, b) on f's graph corresponds to the point (b, a) on
    f⁻¹'s graph the coordinates swapped.

  THE GRAPH-LEVEL VIEW:

    The transformation (a, b) → (b, a) is the reflection across the line
    y = x. So:

      The graph of f⁻¹ is the reflection of the graph of f across y = x.

  WHY THIS REFLECTION IS WHAT SWAPPING x AND y DOES:

    In the equation y = f(x), swapping the variable names gives x = f(y).
    The pair (x, y) on the new graph satisfies x = f(y), i.e., f maps y to x.
    Calling the original variable a = y and the output b = x, we have b = f(a)
    (so (a, b) is on the graph of f) and (b, a) is on the new graph. That is
    exactly the reflected point.

  WORKED EXAMPLE f(x) = 2x + 5, f⁻¹(x) = (x − 5)/2:

    On f:  (1, 7) is a point  (since 2·1 + 5 = 7).
    On f⁻¹: (7, 1) is a point  (since (7 − 5)/2 = 1).

    (1, 7) reflects across y = x to (7, 1). ✓

    On f:  (2, 9).  On f⁻¹:  (9, 2).
    On f:  (−1, 3).  On f⁻¹:  (3, −1).

    In every case, the coordinates are swapped the reflection.

  THE CONSEQUENCE FOR GRAPHING:

    Given the graph of f, you can obtain the graph of f⁻¹ by simply
    reflecting across y = x, without computing f⁻¹ algebraically. This
    is often enough for sketching and qualitative analysis.

  SYMMETRIC POINTS ON THE LINE y = x:

    Any point on y = x is its own reflection (a, a) reflects to (a, a).
    Such a point lies on both f's graph and f⁻¹'s graph (if f(a) = a,
    a is a "fixed point" of f and also of f⁻¹). Graphically, f and f⁻¹
    intersect at such points.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE GRAPH OF AN INVERSE FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Graphically, the inverse function's graph is the reflection of the original graph across the line y = x.

  WORKED EXAMPLE f(x) = 2x + 5 and f⁻¹(x) = (x − 5)/2:

    The graph of f is a straight line with slope 2, y-intercept (0, 5),
    and x-intercept (−5/2, 0).

    The graph of f⁻¹ is a straight line with slope 1/2, y-intercept (0, −5/2),
    and x-intercept (5, 0).

    They are reflections of each other across y = x.

    Check: the slope 2 reflects to 1/2 (reciprocal slope see §13).

  WORKED EXAMPLE f(x) = eˣ and f⁻¹(x) = ln x:

    The graph of eˣ is an upward-exponential curve passing through (0, 1),
    horizontal asymptote y = 0 (as x → −∞), concave up.

    The graph of ln x is the reflection passing through (1, 0), vertical
    asymptote x = 0 (as y → −∞), concave down.

    Every feature of eˣ's graph has a mirror image in ln x's graph.

  WORKED EXAMPLE f(x) = x² (x ≥ 0) and f⁻¹(x) = √x:

    The right half of the parabola (from the origin rightward).

    The inverse is the top half of the sideways parabola (from the origin
    up-right) which is precisely y = √x.

    They are reflections across y = x.

  THE GENERAL PICTURE:

    Whatever the original graph's shape line, parabola, exponential,
    trig curve, spiral the inverse's graph is the same shape reflected
    across y = x. Features transform as:

      • Points:         (a, b) → (b, a).
      • Slopes:         m → 1/m.
      • Horizontal asymptotes:  y = c → x = c (vertical).
      • Vertical asymptotes:    x = c → y = c (horizontal).
      • Concavity:      flips (concave up ↔ concave down) for increasing
                        functions; stays for decreasing functions.
      • Domain → range, range → domain.
      • x-intercepts ↔ y-intercepts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. DOMAIN AND RANGE SWAP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The domain and range of f and f⁻¹ are exchanged:

  Domain(f⁻¹) = Range(f).
  Range(f⁻¹) = Domain(f).

  WHY THIS MUST BE:

    f⁻¹ takes the outputs of f as inputs. So the *inputs* available to f⁻¹
    are exactly the *outputs* of f that is, the range of f. Hence
    Domain(f⁻¹) = Range(f).

    Similarly, f⁻¹ outputs exactly the inputs of f (since f⁻¹ undoes f),
    so Range(f⁻¹) = Domain(f).

  WORKED EXAMPLE f(x) = eˣ, f⁻¹(x) = ln x:

    f(x) = eˣ:  domain ℝ = (−∞, ∞),  range (0, ∞).
    f⁻¹(x) = ln x:  domain (0, ∞),  range ℝ = (−∞, ∞).

    Domain and range swap between the pair. ✓

  WORKED EXAMPLE f(x) = √(x − 4), f⁻¹(x) = x² + 4:

    f(x) = √(x − 4):  domain [4, ∞),  range [0, ∞).
    f⁻¹(x) = x² + 4:  domain [0, ∞),  range [4, ∞).

    The swap is exact the inverse's domain is the original's range, and
    vice versa. ✓

    Note: the "x² + 4" formula, if applied on all of ℝ, has range [4, ∞),
    matching the original's domain. But if we didn't restrict to [0, ∞),
    the inverse would not be one-to-one (f⁻¹ would fail its own horizontal
    line test). The domain restriction to [0, ∞) is essential to keep the
    inverse a function.

  THE DOMAIN-RANGE SWAP AS A GRAPHICAL FACT:

    Under the reflection across y = x, the x-axis (y = 0) becomes the
    y-axis (x = 0), and vice versa. A horizontal range like "y > 0" becomes
    a vertical domain "x > 0," which matches the graphical picture.

  THE DOMAIN OF THE INVERSE IS OFTEN SMALLER THAN ℝ:

    Because f's range is often a proper subset of ℝ (all positive numbers
    for eˣ, non-negative for x², etc.), f⁻¹'s domain is correspondingly
    restricted. The formula for f⁻¹ may look like it applies for all x,
    but the actual function only accepts x in the range of f.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. RESTRICTING THE DOMAIN TO MAKE A FUNCTION INVERTIBLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Many functions of interest are *not* one-to-one on their full natural domain. But restricting the domain can make them one-to-one, allowing an inverse function to be defined.

  THE IDEA:

    Any function can be made invertible by choosing a "nice" subinterval
    on which it is monotone. The chosen subinterval becomes the domain of
    the restricted function; its image becomes the domain of the inverse.

  EXAMPLE f(x) = x²:

    On ℝ, x² is not one-to-one (f(2) = f(−2) = 4). No inverse function.

    Restrict to x ≥ 0:  x² is strictly increasing on [0, ∞). One-to-one.
    Inverse:  f⁻¹(x) = √x,   domain [0, ∞), range [0, ∞).

    Restrict to x ≤ 0:  x² is strictly decreasing on (−∞, 0]. One-to-one.
    Inverse:  f⁻¹(x) = −√x,  domain [0, ∞), range (−∞, 0].

    Both restrictions give valid inverses but the formulas differ
    (√x vs −√x). The choice depends on which branch is intended.

  EXAMPLE f(x) = sin x:

    On ℝ, sin x is periodic (period 2π) and oscillates not one-to-one.
    No inverse function.

    Restrict to [−π/2, π/2]:  sin x is strictly increasing from −1 to 1.
    One-to-one. Inverse:  f⁻¹(x) = arcsin x,  domain [−1, 1], range [−π/2, π/2].

    This is the standard convention: sin⁻¹ = arcsin uses the [−π/2, π/2]
    branch.

  EXAMPLE f(x) = cos x:

    Restrict to [0, π]:  cos x is strictly decreasing from 1 to −1.
    One-to-one. Inverse:  f⁻¹(x) = arccos x,  domain [−1, 1], range [0, π].

  EXAMPLE f(x) = tan x:

    Restrict to (−π/2, π/2):  tan x is strictly increasing from −∞ to ∞.
    One-to-one. Inverse:  f⁻¹(x) = arctan x,  domain ℝ, range (−π/2, π/2).

  THE GENERAL PRINCIPLE:

    For any periodic or symmetric function, choose the "principal branch"
   the smallest symmetric interval on which the function is monotone.
    The inverse is then defined on the range of that branch.

  STANDARD PRINCIPAL-BRANCH CHOICES:

    Function    Domain of f        Range of f     Inverse     Domain of f⁻¹
    ─────────────────────────────────────────────────────────────────────────
    sin x       [−π/2, π/2]        [−1, 1]        arcsin x    [−1, 1]
    cos x       [0, π]             [−1, 1]        arccos x    [−1, 1]
    tan x       (−π/2, π/2)        ℝ              arctan x    ℝ
    cot x       (0, π)             ℝ              arccot x    ℝ
    sec x       [0, π], x ≠ π/2    |x| ≥ 1        arcsec x    |x| ≥ 1
    csc x       [−π/2, π/2],       |x| ≥ 1        arccsc x    |x| ≥ 1
                x ≠ 0

  These are the standard conventions used in calculus. The branch choice
  is a convention, not a unique mathematical fact but the conventions
  above are universal in textbooks and most software.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE LINEAR FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the inverse of f(x) = 2x + 5.

  Step 1: y = 2x + 5.
  Step 2: x = 2y + 5.
  Step 3: 2y = x − 5  →  y = (x − 5)/2.
  Step 4: f⁻¹(x) = (x − 5)/2.

  VERIFICATION:

    f(f⁻¹(x)) = 2 · [(x − 5)/2] + 5 = (x − 5) + 5 = x. ✓
    f⁻¹(f(x)) = [(2x + 5) − 5]/2 = 2x/2 = x. ✓

  STRUCTURAL OBSERVATIONS:

    • f is a line of slope 2, y-intercept 5.
    • f⁻¹ is a line of slope 1/2, y-intercept −5/2.
    • The slopes are reciprocals: 2 × 1/2 = 1.
    • The composition f⁻¹ ∘ f is the identity, and f ∘ f⁻¹ is the identity.

  THE SLOPE RELATION IN GENERAL:

    For a linear function f(x) = mx + b, the inverse is:

      f⁻¹(x) = (x − b)/m = (1/m)x − b/m.

    The slope of f⁻¹ is 1/m the reciprocal of the slope of f. This is
    the reflection-across-y=x effect on slopes (§13 for the general
    derivative version).

  SPECIAL CASE f(x) = x (the identity):

    y = x swaps to x = y, solves to y = x. f⁻¹(x) = x. The identity is
    its own inverse.

  SPECIAL CASE f(x) = x + c (translation):

    f⁻¹(x) = x − c (translation back). Each translation is undone by its
    opposite translation.

  SPECIAL CASE f(x) = cx (scaling, c ≠ 0):

    f⁻¹(x) = x/c (scaling by the reciprocal). Scaling is undone by inverse
    scaling.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE EXPONENTIAL AND LOGARITHMIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the inverse of f(x) = eˣ.

  Step 1: y = eˣ.
  Step 2: x = eʸ.
  Step 3: Solve for y take ln of both sides:  y = ln x.

    (This step cannot be done by "isolating y algebraically" in the usual
    sense the exponential is not algebraically invertible. We *define*
    the inverse by this step: ln x is by definition the y such that eʸ = x.)

  Step 4: f⁻¹(x) = ln x.

  VERIFICATION:

    f⁻¹(f(x)) = ln(eˣ) = x  (for all real x). ✓
    f(f⁻¹(x)) = e^(ln x) = x  (for all x > 0). ✓

  DOMAIN-RANGE SWAP:

    eˣ:  domain ℝ,  range (0, ∞).
    ln x:  domain (0, ∞),  range ℝ.  ✓

  THE PAIR IS CANONICAL:

    The exponential/logarithm pair is the most important inverse pair in
    calculus. Every other base-a exponential and log_a pair is just a
    rescaling:

      aˣ = e^(x ln a),  log_a x = ln x / ln a.

    So aˣ and log_a x are inverses as well (with the appropriate domains
    and ranges), but the "natural" pair (eˣ, ln x) is the cleanest the
    one whose derivatives are self-similar (eˣ) and reciprocal (1/x).

  HIGHER EXAMPLES OTHER EXPONENT-LOG PAIRS:

    f(x) = 2ˣ:   f⁻¹(x) = log₂ x = ln x / ln 2.
    f(x) = 10ˣ:  f⁻¹(x) = log₁₀ x = log x = ln x / ln 10.
    f(x) = e^(2x):  f⁻¹(x) = (1/2) ln x.
    f(x) = e^(x²) (x ≥ 0):  f⁻¹(x) = √(ln x), domain [1, ∞).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE DERIVATIVE OF AN INVERSE FUNCTION THE CALCULUS CONNECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most important calculus application of inverse functions is the derivative formula:

  (f⁻¹)′(x) = 1 / f′(f⁻¹(x)).

  IN WORDS:

    The derivative of the inverse function at x equals 1 divided by the
    derivative of the original function evaluated at the inverse value
    f⁻¹(x).

  INTERPRETATION:

    The derivative of f at a point a is the slope of f's graph at (a, f(a)).
    Under the reflection across y = x, this slope becomes the reciprocal
    of the original slope at the reflected point.

    If f has slope m at (a, b), then f⁻¹ has slope 1/m at (b, a).

  DERIVATION (informal):

    Start from the composition identity:
      f(f⁻¹(x)) = x.

    Differentiate both sides with respect to x, using the Chain Rule on
    the left:

      f′(f⁻¹(x)) · (f⁻¹)′(x) = 1.

    Solve:

      (f⁻¹)′(x) = 1 / f′(f⁻¹(x)).

  THE GEOMETRIC DERIVATION:

    Let b = f⁻¹(x), so x = f(b). The point (x, b) is on f⁻¹, the reflected
    point (b, x) is on f. The slope of f at (b, x) is f′(b). The slope of
    f⁻¹ at (x, b) is (f⁻¹)′(x) and reflecting across y = x turns slope m
    into 1/m. Hence (f⁻¹)′(x) = 1/f′(b) = 1/f′(f⁻¹(x)).

  WORKED EXAMPLE f(x) = x³, f⁻¹(x) = ∛x:

    f′(x) = 3x².  f′(f⁻¹(x)) = 3(∛x)² = 3x^(2/3).

    (f⁻¹)′(x) = 1 / (3x^(2/3)).

    DIRECT CHECK: d/dx (x^(1/3)) = (1/3)x^(−2/3) = 1 / (3x^(2/3)).  ✓

  WORKED EXAMPLE f(x) = eˣ, f⁻¹(x) = ln x:

    f′(x) = eˣ.  f′(f⁻¹(x)) = e^(ln x) = x.

    (f⁻¹)′(x) = 1/x.

    DIRECT CHECK: d/dx(ln x) = 1/x.  ✓

  WORKED EXAMPLE f(x) = sin x on [−π/2, π/2], f⁻¹(x) = arcsin x:

    f′(x) = cos x.  f′(arcsin x) = cos(arcsin x) = √(1 − x²).

    (f⁻¹)′(x) = 1 / √(1 − x²).

    DIRECT CHECK: d/dx(arcsin x) = 1/√(1 − x²).  ✓

  WORKED EXAMPLE f(x) = tan x on (−π/2, π/2), f⁻¹(x) = arctan x:

    f′(x) = sec² x.  f′(arctan x) = sec²(arctan x) = 1 + tan²(arctan x)
                                     = 1 + x².

    (f⁻¹)′(x) = 1 / (1 + x²).

    DIRECT CHECK: d/dx(arctan x) = 1/(1 + x²).  ✓

  THE GENERAL PRINCIPLE:

    The derivative formula for inverse functions explains *why* the derivative
    of ln x is 1/x, *why* the derivative of arcsin x is 1/√(1−x²), and *why*
    the derivative of arctan x is 1/(1+x²) all of these can be derived from
    the derivative of the corresponding forward function (eˣ, sin x, tan x)
    by the inverse-derivative rule. This is the systematic way to obtain the
    derivatives of inverse functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. TRIGONOMETRIC INVERSES A CLOSER LOOK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The trigonometric functions require domain restriction to be invertible, but once restricted, the inverse trigonometric functions are standard tools.

  ARCSIN:

    Forward: f(x) = sin x, domain [−π/2, π/2], range [−1, 1].
    Inverse: f⁻¹(x) = arcsin x, domain [−1, 1], range [−π/2, π/2].
    Derivative: d/dx(arcsin x) = 1/√(1 − x²).
    Useful identity: arcsin x + arccos x = π/2.

  ARCCOS:

    Forward: f(x) = cos x, domain [0, π], range [−1, 1].
    Inverse: f⁻¹(x) = arccos x, domain [−1, 1], range [0, π].
    Derivative: d/dx(arccos x) = −1/√(1 − x²).

  ARCTAN:

    Forward: f(x) = tan x, domain (−π/2, π/2), range ℝ.
    Inverse: f⁻¹(x) = arctan x, domain ℝ, range (−π/2, π/2).
    Derivative: d/dx(arctan x) = 1/(1 + x²).
    Useful identity: arctan x + arccot x = π/2.

  THE DERIVATIVE FORMULAS (via the inverse-derivative rule):

    d/dx(arcsin x)  = 1 / cos(arcsin x) = 1 / √(1 − sin²(arcsin x))
                    = 1 / √(1 − x²).
    d/dx(arccos x)  = 1 / (−sin(arccos x)) = −1 / √(1 − x²).
    d/dx(arctan x)  = 1 / sec²(arctan x) = 1 / (1 + tan²(arctan x))
                    = 1 / (1 + x²).
    d/dx(arccot x)  = −1 / (1 + x²).
    d/dx(arcsec x)  = 1 / (|x| √(x² − 1)).
    d/dx(arccsc x)  = −1 / (|x| √(x² − 1)).

  THE SIGN CHECK:

    For arcsin and arccos, the domain is [−1, 1], and 1 − x² ≥ 0 on that
    domain. The square root √(1 − x²) is real. ✓

    For arcsec and arccsc, the domain is |x| ≥ 1, and x² − 1 ≥ 0. The
    square root √(x² − 1) is real. ✓

    The absolute value |x| in the arcsec/arccsc formulas is essential
    without it, the derivative would be negative for x < 0, which is wrong.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. VERIFYING AN INVERSE THE COMPOSITION CHECK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given a candidate inverse g of f, verify that g = f⁻¹ by checking both compositions.

  THE PROCEDURE:

    Compute f(g(x)) should equal x.
    Compute g(f(x)) should equal x.

  If both equal x, then g is genuinely the inverse of f.

  WORKED EXAMPLE f(x) = 3x + 4, candidate g(x) = (x − 4)/3:

    Compute f(g(x)):
      f((x − 4)/3) = 3 · (x − 4)/3 + 4 = (x − 4) + 4 = x.  ✓

    Compute g(f(x)):
      g(3x + 4) = [(3x + 4) − 4]/3 = 3x/3 = x.  ✓

    Both checks pass g = f⁻¹.

  WORKED EXAMPLE f(x) = eˣ, candidate g(x) = ln x:

    f(g(x)) = e^(ln x) = x  (for x > 0 the domain of g). ✓
    g(f(x)) = ln(eˣ) = x  (for x ∈ ℝ). ✓

    Both checks pass.

  WORKED EXAMPLE f(x) = x³, candidate g(x) = ∛x:

    f(g(x)) = (∛x)³ = x.  ✓
    g(f(x)) = ∛(x³) = x.  ✓

  WHEN THE CHECK FAILS:

    If one composition fails but the other passes, or if neither passes,
    the candidate is not the inverse. Common causes:

      • Algebra error in solving for y.
      • Domain restriction needed (the candidate might work on a subset
        of the domain but not everywhere).
      • Confusion between inverse and reciprocal (e.g., guessing g(x) =
        1/f(x) instead of solving properly).

  THE CHECK IS NECESSARY AND SUFFICIENT:

    If f(g(x)) = x on domain(g) and g(f(x)) = x on domain(f), then g = f⁻¹
    on the appropriate domains. Conversely, if g = f⁻¹, both compositions
    equal x. So the check is both necessary and sufficient no further
    verification needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE INVERSE FUNCTION'S DOMAIN AND RANGE A FINAL CHECK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A common source of errors is forgetting that the inverse function's domain is the *range* of the original not its full formula domain.

  EXAMPLE f(x) = x² with domain [0, ∞):

    Range of f: [0, ∞).
    So domain of f⁻¹: [0, ∞).

    f⁻¹(x) = √x  the formula √x is defined for x ≥ 0 (which matches).
    Range of f⁻¹: [0, ∞), matching the domain of f.

  EXAMPLE f(x) = e^(x²) with domain ℝ:

    Range of f: [1, ∞) (since e^(x²) ≥ e⁰ = 1, with equality at x = 0).
    So domain of f⁻¹: [1, ∞).

    Formula: f⁻¹(x) = √(ln x) but this only makes sense for x ≥ 1 (since
    ln x must be ≥ 0 for √(ln x) to be real). The domain restriction is
    automatically enforced by the formula's radicand.

  EXAMPLE f(x) = sin x on [−π/2, π/2]:

    Range of f: [−1, 1].
    So domain of f⁻¹ = arcsin: [−1, 1].

    arcsin x is undefined for |x| > 1. The domain restriction is essential.

  THE GENERAL PRINCIPLE:

    When computing f⁻¹(x), the formula may look like it applies to a wider
    domain than it actually does. Always check:
      • The expression inside any logarithm must be > 0.
      • The expression inside any even root must be ≥ 0.
      • The argument of an inverse trig function must be in its range.

    These domain restrictions are the "residue" of the original function's
    range limitations they cannot be escaped.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. APPLICATIONS OF INVERSE FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inverse functions appear throughout calculus and applied mathematics.

  SOLVING EQUATIONS:

    If 2ˣ = 7, applying the inverse log₂ to both sides gives x = log₂ 7 = ln 7/ln 2.
    Inverse functions are the tool for "undoing" equations.

  CHANGE OF VARIABLES (SUBSTITUTION):

    In integration, substitution u = g(x) requires inverting to x = g⁻¹(u)
    if you want to work in the u-variable throughout. The inverse must
    exist for substitution to be valid.

  DIFFERENTIATION:

    Inverse function derivative formula (f⁻¹)′ = 1 / f′(f⁻¹(x)) used to
    derive the derivatives of ln, arcsin, arctan, and every inverse function.

  L'HÔPITAL'S RULE:

    Many indeterminate forms reduce via L'Hôpital's rule, whose proof uses
    the Mean Value Theorem and Cauchy's version neither directly involves
    inverses, but the limit calculations often involve exponential and
    logarithmic inverses.

  DIFFERENTIAL EQUATIONS:

    The solution to y′ = ky is y = Ce^(kt) the inverse of ln. Recognizing
    that the logarithm appears as the inverse of the exponential in the
    general solution of linear first-order ODEs.

  INVERSE TRIGONOMETRIC INTEGRALS:

    ∫ 1/√(1 − x²) dx = arcsin x + C,
    ∫ 1/(1 + x²) dx = arctan x + C,
    ∫ 1/(x√(x² − 1)) dx = arcsec x + C.

    The inverse trig functions appear as the antiderivatives of algebraic
    expressions a beautiful connection between algebra and trigonometry
    via inverse functions.

  COMPUTER SCIENCE BITWISE OPERATIONS:

    In logic gates and cryptography, bitwise NOT is its own inverse.
    Encryption/decryption pairs are inverses (a cipher is an invertible
    map). Modular inverses are the number-theoretic analogue.

  STATISTICS CDF INVERSION:

    The quantile function is the inverse of the cumulative distribution
    function. Inverting normal CDFs is how critical values are found
    a direct application of inverse functions.

  GEOMETRY:

    Symmetric transformations (reflections, rotations, inversions) are
    self-inverse or have straightforward inverses. The inverse of a
    geometric transformation is the "undoing" transformation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing f⁻¹(x) with 1/f(x).
    f⁻¹(x) is the inverse function. 1/f(x) is the reciprocal.
    For f(x) = x + 3: f⁻¹(5) = 2, but 1/f(5) = 1/8. Different values.

  Mistake 2: Forgetting the one-to-one requirement.
    Not every function has an inverse function. y = x² on ℝ is not
    one-to-one (f(2) = f(−2) = 4), so its "inverse" is not a function.
    Restrict the domain (x ≥ 0 or x ≤ 0) to fix this.

  Mistake 3: Ignoring the domain and range swap.
    The inverse's domain is the original's *range*, not its full formula
    domain. For f(x) = eˣ, range is (0, ∞), so domain of f⁻¹ = ln is (0, ∞).
    Applying ln x for x ≤ 0 is invalid.

  Mistake 4: Forgetting the reflection property.
    The graph of f⁻¹ is not the same as the graph of f. It is the graph
    of f reflected across y = x. Sketching both incorrectly (as the same
    shape) gives wrong intuition.

  Mistake 5: Not checking composition.
    After computing a candidate inverse, verify that f(f⁻¹(x)) = x and
    f⁻¹(f(x)) = x. Skipping the check lets algebraic errors slip through.

  Mistake 6: Writing sin⁻¹ x for 1/sin x.
    sin⁻¹ is arcsin (the inverse function). 1/sin x is csc x (the reciprocal).
    The notation is a hazard; prefer arcsin, arccos, arctan.

  Mistake 7: Forgetting the branch convention for trigonometric inverses.
    arcsin x is defined on [−1, 1] with range [−π/2, π/2], not all of ℝ
    and not the full range of sin x. arccos has range [0, π]. arctan has
    range (−π/2, π/2). The branch matters.

  Mistake 8: Swapping x and y *after* solving rather than *before*.
    The procedure is: swap x and y first, then solve for y. If you solve
    for y first (getting y = something(x)) and then swap x and y, you get
    the same result but only if done carefully. Swapping first is less
    error-prone because it forces you to think of the new variable as the
    input immediately.

  Mistake 9: Forgetting the derivative of f⁻¹ uses f′ evaluated at f⁻¹(x).
    (f⁻¹)′(x) = 1/f′(f⁻¹(x)) the derivative of f at the *inverse value*,
    not at x itself. Writing 1/f′(x) is a common error.

  Mistake 10: Assuming f⁻¹ = f.
    Only self-inverse functions (like f(x) = x, f(x) = 1/x, f(x) = −x,
    and a few others) satisfy f⁻¹ = f. Most functions have f⁻¹ ≠ f.

  Mistake 11: Forgetting that the inverse must be a function.
    The inverse *relation* of a non-one-to-one function may exist but not
    be a function (e.g., y = ±√x is a relation, not a function). A proper
    inverse function requires the original to be one-to-one.

  Mistake 12: Confusing inverse with reciprocal in the trigonometric notation.
    sin⁻¹ x = arcsin x ≠ 1/sin x = csc x.
    cos⁻¹ x = arccos x ≠ 1/cos x = sec x.
    tan⁻¹ x = arctan x ≠ 1/tan x = cot x.

  Mistake 13: Forgetting that arcsine's domain is [−1, 1].
    arcsin x is undefined for |x| > 1. Same for arccos. arctan's domain
    is all of ℝ, but its range is limited to (−π/2, π/2).

  Mistake 14: Writing f⁻¹(x) = 1/f(x) when f is a linear function.
    For f(x) = 2x + 5: f⁻¹(x) = (x − 5)/2, not 1/(2x + 5).
    The reciprocal of a linear function is a rational function, not the
    inverse function.

  Mistake 15: Not verifying the inverse's domain through the original's range.
    If f(x) = x² on [0, ∞), the range is [0, ∞), so f⁻¹'s domain is [0, ∞).
    The formula f⁻¹(x) = √x is only valid for x ≥ 0 the formula can be
    written for any x, but the *function* only accepts non-negative inputs.

  Mistake 16: Applying the inverse of a function without checking that its
              argument is in the range.
    For ln(negative) or arcsin(2), the function is undefined. These are not
    "errors in computation" they are domain violations. The inverse
    function simply does not accept those inputs.

  Mistake 17: Assuming (f⁻¹)⁻¹ ≠ f.
    Actually (f⁻¹)⁻¹ = f the inverse of the inverse is the original. This
    is a useful consistency check: if you invert twice, you get back to
    the original function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION:
    f⁻¹ is the inverse of f if:
      f⁻¹(f(x)) = x  for all x in domain(f).
      f(f⁻¹(x)) = x  for all x in domain(f⁻¹).

  NOTATION:
    f⁻¹(x)   = inverse of f.    (NOT 1/f(x).)
    1/f(x)   = reciprocal of f.
    arcsin, arccos, arctan  = inverse trig (unambiguous).
    sin⁻¹, cos⁻¹, tan⁻¹     = same as arcsin, arccos, arctan (but notation
                              overlaps with reciprocal).

  GEOMETRIC PROPERTY:
    Graph of f⁻¹ is the reflection of f's graph across y = x.
    Point (a, b) on f  ↔  point (b, a) on f⁻¹.

  DOMAIN / RANGE SWAP:
    Domain(f⁻¹) = Range(f).
    Range(f⁻¹) = Domain(f).

  INVERTIBILITY REQUIREMENT:
    f must be one-to-one (Horizontal Line Test).
    Strictly increasing or strictly decreasing ⇒ one-to-one.

  FINDING THE INVERSE FOUR STEPS:
    1. Write y = f(x).
    2. Swap x and y: x = f(y).
    3. Solve for y.
    4. Replace y with f⁻¹(x).

  VERIFICATION:
    f(f⁻¹(x)) = x  and  f⁻¹(f(x)) = x.

  INVERSE FUNCTION DERIVATIVE:
    (f⁻¹)′(x) = 1 / f′(f⁻¹(x)).

  STANDARD INVERSE PAIRS:
    eˣ       ↔  ln x.
    aˣ       ↔  log_a x.
    x², x≥0  ↔  √x.
    sin x, [−π/2, π/2]  ↔  arcsin x,  domain [−1, 1], range [−π/2, π/2].
    cos x, [0, π]       ↔  arccos x,  domain [−1, 1], range [0, π].
    tan x, (−π/2, π/2)  ↔  arctan x,  domain ℝ, range (−π/2, π/2).

  DERIVATIVES OF INVERSE FUNCTIONS:
    d/dx(ln x)       = 1/x.
    d/dx(arcsin x)   = 1/√(1 − x²).
    d/dx(arccos x)   = −1/√(1 − x²).
    d/dx(arctan x)   = 1/(1 + x²).
    d/dx(arccot x)   = −1/(1 + x²).
    d/dx(arcsec x)   = 1/(|x| √(x² − 1)).
    d/dx(arccsc x)   = −1/(|x| √(x² − 1)).

  INTEGRALS INVOLVING INVERSE FUNCTIONS:
    ∫ 1/√(1 − x²) dx    = arcsin x + C.
    ∫ 1/(1 + x²) dx     = arctan x + C.
    ∫ 1/(x √(x² − 1)) dx = arcsec x + C.
    ∫ (1/x) dx          = ln|x| + C.

  WORKED EXAMPLES:
    f(x) = x + 3       →  f⁻¹(x) = x − 3.
    f(x) = 2x + 5      →  f⁻¹(x) = (x − 5)/2.
    f(x) = x³          →  f⁻¹(x) = ∛x.
    f(x) = eˣ          →  f⁻¹(x) = ln x.
    f(x) = √(x − 4), x ≥ 4 →  f⁻¹(x) = x² + 4, x ≥ 0.
    f(x) = (2x − 3)/(x + 1) →  f⁻¹(x) = (x + 3)/(2 − x).
    f(x) = sin x, [−π/2, π/2] →  f⁻¹(x) = arcsin x.

  SPECIAL SELF-INVERSE FUNCTIONS:
    f(x) = x         (identity).
    f(x) = 1/x       (on x ≠ 0).
    f(x) = −x        (negation).
    f(x) = c − x     (reflection about y = c/2).

  USEFUL IDENTITIES:
    arcsin x + arccos x = π/2.
    arctan x + arccot x = π/2.
    arctan x + arctan(1/x) = π/2  (for x > 0).
    (f⁻¹)⁻¹ = f.
    ln(eˣ) = x;  e^(ln x) = x.

  CONNECTIONS:
    • One-to-one functions ↔ invertibility.
    • Reflection across y = x.
    • Chain Rule (in derivative of inverse).
    • Differential equations (solutions involve exponentials/logs).
    • Integration by substitution (inverting functions for change of variable).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  An inverse function f⁻¹ undoes the action of f. Composing f and f⁻¹ in
  either order returns the identity: f⁻¹(f(x)) = x and f(f⁻¹(x)) = x. The
  graph of f⁻¹ is the reflection of f's graph across y = x; the domain and
  range swap; the slopes are reciprocals; and the derivative satisfies
  (f⁻¹)′(x) = 1/f′(f⁻¹(x)).

The five operational truths:

  1. Inversion is a composition identity.
       f⁻¹ is the unique function that satisfies f⁻¹ ∘ f = id and
       f ∘ f⁻¹ = id. This is the *definition*, and it is what makes the
       inverse "the undoer." Every other property (reflection, slope
       reciprocal, derivative formula) is a consequence of this
       composition identity.

  2. Invertibility requires one-to-one.
       Only functions with distinct inputs giving distinct outputs have
       inverse functions. The Horizontal Line Test is the graphical check.
       For periodic or symmetric functions, restrict the domain to a
       principal branch on which the function is monotone (sin → arcsin,
       cos → arccos, tan → arctan; x² → √x).

  3. The graph is the reflection across y = x.
       Every point (a, b) on f reflects to (b, a) on f⁻¹. This geometric
       fact is why the procedure swaps x and y before solving the swap
       is the reflection expressed algebraically. The reflection also
       tells us the domain-range swap, the asymptote swap (horizontal ↔
       vertical), and the concavity change (for increasing functions).

  4. The notation f⁻¹ is not 1/f.
       f⁻¹(x) is the inverse function; 1/f(x) is the reciprocal. The
       "⁻¹" is an operator symbol, not an arithmetic exponent. For
       trigonometric functions, the notation sin⁻¹ x (arcsin) is
       especially prone to confusion with 1/sin x (csc); use arcsin,
       arccos, arctan for clarity.

  5. The derivative formula closes the loop with calculus.
       (f⁻¹)′(x) = 1/f′(f⁻¹(x)) the derivative of the inverse is the
       reciprocal of the original's derivative, evaluated at the inverse
       value. This formula produces the derivatives of ln, arcsin,
       arctan, and every other inverse function from the derivatives of
       their forward counterparts. It is the bridge between the algebra
       of inversion and the calculus of derivatives.

The connection to the rest of calculus:

  Inverse functions are one of the fundamental themes of calculus:

    • Inversion connects exponential and logarithm (eˣ ↔ ln x).
      Every calculus rule for logarithms is a reflection of a rule for
      exponentials, mediated by the inverse relationship.

    • Inversion connects the trigonometric and inverse-trigonometric
      functions. arcsin, arccos, arctan and their derivative and
      integral formulas arise directly from inverting sin, cos, tan
      on their principal branches.

    • The derivative-of-inverse formula (f⁻¹)′ = 1/f′(f⁻¹) is one of
      the most elegant results in calculus it explains *why* the
      derivative of ln is 1/x and *why* the derivative of arcsin is
      1/√(1−x²). The formulas for these derivatives are not arbitrary;
      they are forced by the inverse relationship.

    • Integration by substitution relies on the invertibility of the
      inner function: to substitute u = g(x), you often need x = g⁻¹(u).
      The substitution is valid only when g is invertible (at least
      locally).

    • Differential equations: the general solution of y′ = ky is
      y = Ce^(kt). The logarithm appears as the inverse whenever one
      integrates dy/y = k dt to get ln y = kt + C. Inversion converts
      the log equation to an exponential one a standard step in
      solving separable ODEs.

    • Mathematical modelling: many "real-world" functions are defined
      as inverses of other functions the natural log as the inverse
      of the exponential (in modelling decay), the inverse of the
      normal CDF (in statistics), the inverse of the logistic function
      (in logit regression).

  The single most important formula:
    f⁻¹(f(x)) = x   and   f(f⁻¹(x)) = x.
    Equivalently: f⁻¹ ∘ f = id and f ∘ f⁻¹ = id.

  The single most important idea:
    An inverse function is the "undo" of a function it reverses the
    action. Its existence requires the original to be one-to-one; its
    geometry is the reflection across y = x; its derivative is the
    reciprocal of the original's derivative; and its role in calculus
    is to formalise the notion of "undoing" an operation from
    exponentiating to logarithming, from squaring to square-rooting,
    from sine to arcsine. Every inverse pair in calculus is a
    reflection, and every derivative and integral formula involving an
    inverse function is a consequence of that reflection.
  `,
  examples: [
    "f(x) = x + 3 → f⁻¹(x) = x − 3 (subtract 3 undoes add 3)",
    "f(x) = 2x + 5 → f⁻¹(x) = (x − 5)/2",
    "f(x) = x³ → f⁻¹(x) = ∛x = x^(1/3)",
    "f(x) = eˣ → f⁻¹(x) = ln x (domain swap: ℝ ↔ (0, ∞))",
    "f(x) = x², x ≥ 0 → f⁻¹(x) = √x, domain [0, ∞) (restriction gives branch)",
    "f(x) = x², x ≤ 0 → f⁻¹(x) = −√x, domain [0, ∞) (other branch)",
    "f(x) = √(x − 4), x ≥ 4 → f⁻¹(x) = x² + 4, x ≥ 0",
    "f(x) = (2x − 3)/(x + 1) → f⁻¹(x) = (x + 3)/(2 − x)",
    "f(x) = sin x on [−π/2, π/2] → f⁻¹(x) = arcsin x, domain [−1, 1], range [−π/2, π/2]",
    "f(x) = cos x on [0, π] → f⁻¹(x) = arccos x, domain [−1, 1], range [0, π]",
    "f(x) = tan x on (−π/2, π/2) → f⁻¹(x) = arctan x, domain ℝ, range (−π/2, π/2)",
    "f(x) = e^(x²), x ≥ 0 → f⁻¹(x) = √(ln x), domain [1, ∞)",
    "f(x) = aˣ → f⁻¹(x) = log_a x = ln x / ln a",
    "Composition identity: f⁻¹(f(x)) = x and f(f⁻¹(x)) = x",
    "Check for f(x) = 3x + 4, f⁻¹(x) = (x − 4)/3: f(f⁻¹(x)) = 3·(x−4)/3 + 4 = x ✓; f⁻¹(f(x)) = (3x+4−4)/3 = x ✓",
    "Graph: f⁻¹ is f reflected across y = x",
    "Point (1, 7) on f(x) = 2x + 5 reflects to (7, 1) on f⁻¹",
    "Domain-range swap: domain(f⁻¹) = range(f), range(f⁻¹) = domain(f)",
    "For eˣ: domain ℝ, range (0, ∞) → for ln x: domain (0, ∞), range ℝ",
    "Horizontal Line Test: a function is one-to-one iff every horizontal line intersects its graph at most once",
    "y = x² is not one-to-one (f(2) = f(−2) = 4); y = x³ is one-to-one; y = eˣ is one-to-one; y = sin x is not (periodic)",
    "One-to-one sufficient condition: strictly increasing or strictly decreasing on its domain",
    "Slope reflection: slope m of f becomes 1/m for f⁻¹",
    "Derivative formula: (f⁻¹)′(x) = 1 / f′(f⁻¹(x))",
    "d/dx(ln x) = 1/x derived from inverse: f = eˣ, f′(x) = eˣ, (ln)′(x) = 1/e^(ln x) = 1/x",
    "d/dx(arcsin x) = 1/√(1 − x²) derived from inverse: f = sin x, f′(arcsin x) = cos(arcsin x) = √(1 − x²)",
    "d/dx(arctan x) = 1/(1 + x²) derived from inverse: f = tan x, f′(arctan x) = sec²(arctan x) = 1 + x²",
    "NOT f⁻¹(x) = 1/f(x): for f(x) = x + 3, f⁻¹(5) = 2 but 1/f(5) = 1/8",
    "NOT sin⁻¹ x = 1/sin x: arcsin x ≠ csc x",
    "Self-inverse functions: f(x) = x, f(x) = 1/x, f(x) = −x, f(x) = c − x",
    "Useful identity: arcsin x + arccos x = π/2",
    "Useful identity: arctan x + arccot x = π/2",
    "Useful identity: (f⁻¹)⁻¹ = f (inverting twice returns original)",
    "Common error: confusing f⁻¹ with 1/f",
    "Common error: assuming every function has an inverse (requires one-to-one)",
    "Common error: forgetting domain-range swap applying ln x for x ≤ 0 is invalid",
    "Common error: forgetting the domain restriction for trig inverses (arcsin x only for |x| ≤ 1)",
    "Common error: writing sin⁻¹ x for csc x different functions",
    "Common error: misapplying the derivative formula uses f′(f⁻¹(x)), not f′(x)",
    "Procedure: write y = f(x) → swap x and y → solve for y → replace y with f⁻¹(x) → verify by composition",
  ],
};

export default topic;