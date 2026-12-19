// filename: vertical-asymptotes.ts

const topic = {
  id: "vertical-asymptotes",
  title: "Vertical Asymptotes",
  summary:
    "A vertical line x = a that a function approaches as x gets arbitrarily close to a, with the function becoming unbounded (tending to +∞ or −∞) near that value. Formally: x = a is a vertical asymptote of f if at least one of the one-sided limits lim(x→a⁻) f(x) or lim(x→a⁺) f(x) is +∞ or −∞. Vertical asymptotes represent infinite discontinuities points where the function is undefined and its values grow without bound. For rational functions, they occur at zeros of the denominator that do not cancel with the numerator; a denominator factor that cancels produces a hole (removable discontinuity) instead. This treatment develops the formal definition, the distinction between vertical and horizontal asymptotes, the cancellation rule and the hole-versus-asymptote distinction, one-sided limit analysis and sign analysis, even-versus-odd multiplicity and the resulting behaviour on either side, trigonometric and logarithmic examples, the systematic procedure for finding vertical asymptotes of rational functions, the fourteen common mistakes, and the role of vertical asymptotes in curve sketching, domain analysis, and calculus.",
  details: `
A vertical asymptote is the graphical signature of an infinite discontinuity. It is the vertical line x = a that a function's graph approaches (but never touches) as the input approaches a, with the function's values blowing up to +∞ or −∞. It is one of the two fundamental types of asymptote (the other being horizontal), and it is essential for understanding the domain, the shape, and the qualitative behaviour of rational, trigonometric, logarithmic, and many other functions.

The one-sentence idea:

  A vertical asymptote x = a is a line that the graph approaches as x → a,
  because the function becomes unbounded near a.

The one-formula summary:

  x = a is a vertical asymptote of f  ⇔  lim(x→a⁻) f(x) = ±∞
                                          OR
                                          lim(x→a⁺) f(x) = ±∞.

  For rational f(x) = P(x)/Q(x):
    After factoring and cancelling common factors:
      • Remaining zeros of Q(x)  →  vertical asymptotes.
      • Cancelled zeros of Q(x)  →  holes (removable discontinuities).

  Vertical vs. horizontal:
    Vertical:   x = a  (function → ±∞ as x → a).
    Horizontal: y = L  (function → L as x → ±∞).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A vertical asymptote is a vertical line that a function's graph approaches as the input gets close to a specific value. At the asymptote, the function's output grows without bound it becomes arbitrarily large positive or arbitrarily large negative.

  THE PICTURE:

    Imagine the graph of f near x = a. As x gets closer and closer to a
    (from one or both sides), f(x) does not approach a finite number. Instead,
    it shoots off to +∞ or −∞. The vertical line x = a is the asymptote.

  WHY IT HAPPENS:

    The most common cause is division by zero. When the denominator of a
    fraction approaches zero while the numerator does not, the fraction's
    magnitude grows without bound. The value that makes the denominator zero
    is the location of the vertical asymptote.

  WHY IT IS CALLED "VERTICAL":

    The asymptote itself is a vertical line, written x = a. The graph runs
    parallel to this line on either side, getting arbitrarily close to it
    without ever crossing it. This contrasts with a horizontal asymptote
    (y = L), which is a horizontal line that the graph approaches as x → ±∞.

  WHAT IT TELLS YOU:

    • The function is undefined at x = a (or at least not continuous there).
    • The function's values are unbounded near a.
    • The graph has a "barrier" at x = a that separates the domain into
      disjoint pieces (intervals on either side).

  EXAMPLES:

    • f(x) = 1/x has a vertical asymptote at x = 0 (division by zero).
    • f(x) = 1/(x − 3) has a vertical asymptote at x = 3.
    • f(x) = tan x has vertical asymptotes at x = π/2 + kπ (where cos x = 0).
    • f(x) = ln x has a vertical asymptote at x = 0 (log of 0 is −∞).

  THE ONE THING TO REMEMBER:

    A vertical asymptote is not just a place where the function is undefined.
    It is a place where the function becomes UNBOUNDED. A canceled factor
    (hole) is a different phenomenon: the function is undefined, but the
    limit is finite. Distinguishing holes from vertical asymptotes is one of
    the most important skills in this topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION (VERTICAL ASYMPTOTE):

    The line x = a is a vertical asymptote of the function f if at least
    one of the following holds:

      (i)  lim(x→a⁻) f(x) = +∞    (left-hand limit is +∞)
      (ii) lim(x→a⁻) f(x) = −∞    (left-hand limit is −∞)
      (iii) lim(x→a⁺) f(x) = +∞   (right-hand limit is +∞)
      (iv) lim(x→a⁺) f(x) = −∞    (right-hand limit is −∞)

    In words: the function must become unbounded as x approaches a from
    at least one side.

Structural points:

  • The definition is ONE-SIDED. It suffices for ONE of the one-sided
    limits to be infinite. The other side may be finite, or may be a
    different infinity, or may not even make sense (e.g., if the function
    is defined only on one side of a).

  • The definition is about MAGNITUDE, not sign. Both +∞ and −∞ count.
    What matters is that |f(x)| grows without bound.

  • The definition does NOT require f to be undefined at a, though in
    practice it almost always is. (A function can have a vertical asymptote
    at a point where it is defined but discontinuous; such cases are
    pathological and rare.)

  • The definition does NOT require both sides to behave the same way.
    For f(x) = 1/x at x = 0: left side → −∞, right side → +∞. Both count;
    x = 0 is a vertical asymptote.

  • The definition does NOT require the function to be defined on both
    sides. For f(x) = ln x at x = 0: the function is defined only for x > 0,
    but lim(x→0⁺) ln x = −∞, so x = 0 is a vertical asymptote.

  CONTRAST WITH THE INFORMAL DEFINITION:

    "The graph gets close to the line x = a" true but incomplete.
    The crucial point is that the function becomes UNBOUNDED, not just
    that the graph approaches the line. A graph can approach a line
    without the function becoming unbounded (e.g., a horizontal asymptote
    is approached as x → ∞, and the function remains bounded). The vertical
    asymptote specifically involves infinite limits.

  RELATIONSHIP TO CONTINUITY:

    A vertical asymptote at x = a means f is not continuous at x = a
    (because continuity at a requires a finite limit, and the limit here
    is infinite). The discontinuity is classified as an INFINITE
    DISCONTINUITY the most severe kind.

  THREE KINDS OF DISCONTINUITY (for comparison):

    • Removable:    limit exists but f(a) ≠ limit or f(a) undefined.
                    Graph: a hole.
    • Jump:         one-sided limits exist but differ.
                    Graph: a break in the curve.
    • Infinite:     at least one one-sided limit is ±∞.
                    Graph: a vertical asymptote.

    Vertical asymptotes are the infinite kind.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE GEOMETRIC INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Geometrically, a vertical asymptote is a vertical line that the graph runs alongside as it shoots up or down.

  THE PICTURE:

    Draw the vertical line x = a. On either side of this line, the graph
    of f rises toward +∞ or falls toward −∞ (or both). The line itself is
    not part of the graph it is a boundary that the graph approaches but
    never touches.

  THE FOUR SIGN PATTERNS:

    For a vertical asymptote at x = a, there are four possible one-sided
    behaviours:

      Left side → +∞,  right side → +∞   (both sides go up)
      Left side → −∞,  right side → −∞   (both sides go down)
      Left side → +∞,  right side → −∞   (goes up on left, down on right)
      Left side → −∞,  right side → +∞   (goes down on left, up on right)

    All four patterns constitute a vertical asymptote. The specific pattern
    is determined by the signs of the numerator and denominator near a.

  EXAMPLE: f(x) = 1/(x − 2).

    Left side (x < 2): denominator is negative, so f(x) < 0. As x → 2⁻,
      f(x) → −∞.
    Right side (x > 2): denominator is positive, so f(x) > 0. As x → 2⁺,
      f(x) → +∞.

    Pattern: down on the left, up on the right. The graph "crosses" the
    asymptote in terms of direction but never touches the line itself.

  EXAMPLE: f(x) = 1/(x − 2)².

    Both sides: denominator is positive (square), so f(x) > 0. As x → 2
      from either side, f(x) → +∞.

    Pattern: up on both sides. The graph forms a "U" shape on either side
    of the asymptote.

  EXAMPLE: f(x) = −1/(x − 2)².

    Both sides: denominator is positive, numerator is negative, so
      f(x) < 0. As x → 2 from either side, f(x) → −∞.

    Pattern: down on both sides.

  EXAMPLE: f(x) = tan x near x = π/2.

    Left side: tan x → +∞ (since sin x → 1, cos x → 0⁺).
    Right side: tan x → −∞ (since sin x → 1, cos x → 0⁻).

    Pattern: up on the left, down on the right.

  WHAT THE GEOMETRY TELLS YOU:

    • The graph has two disjoint branches on either side of the asymptote.
    • The asymptote is a barrier: the graph cannot cross it.
    • The sign pattern tells you which way each branch goes.
    • The graph's behaviour near the asymptote is qualitatively determined
      by the multiplicity of the denominator factor (see §15).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. VERTICAL VS. HORIZONTAL ASYMPTOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Vertical and horizontal asymptotes describe fundamentally different aspects of a function's behaviour. Distinguishing them is essential for curve sketching.

  VERTICAL ASYMPTOTE:

    Equation: x = a.
    Behaviour: f(x) → ±∞ as x → a.
    What it describes: LOCAL behaviour near a specific x-value.
    Where it comes from: denominator zeros (for rational functions),
      or where the denominator of a ratio is zero (for trig functions).
    Can the graph cross it? NO the function is undefined (or unbounded)
      at x = a, so there is no point on the asymptote.

  HORIZONTAL ASYMPTOTE:

    Equation: y = L.
    Behaviour: f(x) → L as x → +∞ or x → −∞.
    What it describes: GLOBAL end behaviour as x grows without bound.
    Where it comes from: the ratio of leading coefficients of numerator
      and denominator (for rational functions).
    Can the graph cross it? YES the graph can cross a horizontal
      asymptote for finite x-values, as long as the end behaviour approaches
      the line. (Example: f(x) = sin x / x crosses y = 0 infinitely many
      times but has y = 0 as a horizontal asymptote.)

  MEMORY TRICK:

    Vertical:   x = a  → Think specific x-value; the function blows up.
    Horizontal: y = L  → Think end behaviour; the function levels off.

  BOTH CAN COEXIST:

    f(x) = 1/x has a vertical asymptote at x = 0 AND a horizontal
    asymptote at y = 0. The vertical asymptote describes what happens
    near x = 0; the horizontal asymptote describes what happens as
    x → ±∞. They are not in conflict; they describe different regimes.

  A FUNCTION CAN HAVE:

    • Many vertical asymptotes (e.g., tan x has infinitely many).
    • At most two horizontal asymptotes (one as x → +∞, one as x → −∞).
    • Both types simultaneously.
    • Neither type (e.g., f(x) = x²).

  OTHER ASYMPTOTES:

    There are also SLANT (oblique) asymptotes (y = mx + b, approached as
    x → ±∞ when the numerator has degree one more than the denominator),
    but these are distinct from vertical asymptotes. A function can have
    a vertical asymptote and a slant asymptote simultaneously.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE CANCELLATION RULE THE MOST IMPORTANT DISTINCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The single most important skill in this topic is distinguishing between a vertical asymptote and a hole. Both occur at values where the function is undefined, but they have completely different behaviour.

  THE RULE:

    For a rational function f(x) = P(x)/Q(x), after fully factoring P and Q:

      • If a factor (x − a) appears in the DENOMINATOR but NOT the numerator
        (or appears with higher multiplicity in the denominator after
        cancellation), then x = a is a VERTICAL ASYMPTOTE.

      • If a factor (x − a) appears in BOTH numerator and denominator and
        CANCELS completely, then x = a is a HOLE (removable discontinuity).

  WHY:

    • Uncanceled denominator factor: as x → a, the denominator → 0 while
      the numerator → a nonzero finite value, so the ratio → ±∞. Vertical
      asymptote.

    • Canceled factor: the factor (x − a) is "removed" by cancellation,
      so the simplified function is continuous at a (or at least has a
      finite limit there), but the original function is undefined at a.
      The graph has a missing point a hole.

  EXAMPLE 1: f(x) = 1/(x − 2).

    Denominator: (x − 2). Numerator: 1. No common factor. So x = 2 is a
    vertical asymptote.

  EXAMPLE 2: f(x) = (x² − 4)/(x − 2).

    Factor numerator: (x − 2)(x + 2).
    Factor denominator: (x − 2).
    Cancel: f(x) = x + 2, with x ≠ 2.
    The factor (x − 2) canceled, so x = 2 is a HOLE, not a vertical
    asymptote. The limit as x → 2 is 4 (finite).

  EXAMPLE 3: f(x) = [(x − 2)(x − 3)]/[(x − 2)(x + 1)].

    Cancel (x − 2): f(x) = (x − 3)/(x + 1), with x ≠ 2, −1.
    The factor (x − 2) canceled → x = 2 is a HOLE.
    The factor (x + 1) remained → x = −1 is a VERTICAL ASYMPTOTE.

  EXAMPLE 4: f(x) = (x − 2)²/[(x − 2)(x + 1)].

    Cancel one (x − 2): f(x) = (x − 2)/(x + 1), with x ≠ 2, −1.
    Wait this cancels completely with one copy but (x − 2) remains in
    the numerator. So x = 2 is a HOLE (the factor canceled), and
    x = −1 is a VERTICAL ASYMPTOTE.

  EXAMPLE 5: f(x) = (x − 2)/[(x − 2)²(x + 1)].

    Cancel one (x − 2): f(x) = 1/[(x − 2)(x + 1)], with x ≠ 2, −1.
    One copy of (x − 2) remains in the denominator → x = 2 is a VERTICAL
    ASYMPTOTE (not a hole), because the factor did not cancel completely.
    x = −1 is also a VERTICAL ASYMPTOTE.

  THE SUBTLETY:

    A factor only produces a HOLE if it cancels COMPLETELY. If a factor
    appears with higher multiplicity in the denominator than in the
    numerator, the remaining copies still produce a vertical asymptote.
    "Cancellation" must be total for a hole.

  SUMMARY TABLE:

    Factor in denominator?  Factor in numerator?  After cancellation?   Result
    ─────────────────────   ────────────────────  ───────────────────   ─────────
    Yes (×1)                No                    Remains ×1            Vertical asymptote
    Yes (×1)                Yes (×1)              Cancels completely    Hole
    Yes (×2)                Yes (×1)              Remains ×1            Vertical asymptote
    Yes (×2)                Yes (×2)              Cancels completely    Hole
    Yes (×3)                Yes (×2)              Remains ×1            Vertical asymptote

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WORKED EXAMPLE 1 f(x) = 1/(x − 3)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest case.

  THE FUNCTION: f(x) = 1/(x − 3).

  STEP 1: Factor numerator and denominator.
    Numerator: 1 (no factors).
    Denominator: (x − 3).

  STEP 2: Cancel common factors.
    None. So no holes.

  STEP 3: Set remaining denominator = 0.
    x − 3 = 0  ⇒  x = 3.

  STEP 4: Verify the asymptote.
    As x → 3⁻: x − 3 → 0⁻, so 1/(x − 3) → −∞.
    As x → 3⁺: x − 3 → 0⁺, so 1/(x − 3) → +∞.
    Both one-sided limits are infinite, so x = 3 is a vertical asymptote.

  STEP 5: Interpret.
    The graph has a vertical asymptote at x = 3. The function is negative
    for x < 3 (graph below the x-axis, falling to −∞) and positive for
    x > 3 (graph above the x-axis, rising to +∞). The domain is
    (−∞, 3) ∪ (3, ∞).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE 2 f(x) = (2x + 1)/(x + 4)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A linear-over-linear example where the numerator doesn't affect the location.

  THE FUNCTION: f(x) = (2x + 1)/(x + 4).

  STEP 1: Factor numerator and denominator.
    Numerator: 2x + 1 (irreducible linear).
    Denominator: x + 4.

  STEP 2: Cancel common factors.
    None. The factor (x + 4) does not appear in the numerator.

  STEP 3: Set remaining denominator = 0.
    x + 4 = 0  ⇒  x = −4.

  STEP 4: Verify the asymptote.
    As x → −4⁻: x + 4 → 0⁻, so f(x) → +∞ (numerator → −7 < 0,
      denominator → 0⁻, so ratio → +∞).
    As x → −4⁺: x + 4 → 0⁺, so f(x) → −∞.

  STEP 5: Interpret.
    The vertical asymptote is x = −4. The numerator's value at x = −4
    (which is −7) is irrelevant to the LOCATION of the asymptote it only
    affects the SIGN of the infinity (which side goes up, which goes down).

  KEY INSIGHT: The location of a vertical asymptote depends ONLY on the
  denominator's zeros (after cancellation). The numerator's zeros
  contribute to x-intercepts, not asymptotes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE 3 MULTIPLE VERTICAL ASYMPTOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE FUNCTION: f(x) = 1/[(x − 2)(x + 3)].

  STEP 1: Factor.
    Numerator: 1.
    Denominator: (x − 2)(x + 3).

  STEP 2: Cancel.
    None.

  STEP 3: Set each denominator factor = 0.
    x − 2 = 0  ⇒  x = 2.
    x + 3 = 0  ⇒  x = −3.

  STEP 4: Verify.
    Near x = 2: denominator → 0, numerator → 1 (finite), so ratio → ±∞.
    Near x = −3: same. Both are vertical asymptotes.

  STEP 5: Interpret.
    The function has TWO vertical asymptotes: x = −3 and x = 2. The
    domain is (−∞, −3) ∪ (−3, 2) ∪ (2, ∞) three disjoint intervals.
    The graph has three separate branches.

  SIGN ANALYSIS (optional):

    Let D(x) = (x − 2)(x + 3). Sign of D(x):
      x < −3:    (−) · (−) = +  →  f(x) > 0.
      −3 < x < 2: (−) · (+) = −  →  f(x) < 0.
      x > 2:     (+) · (+) = +  →  f(x) > 0.

    So:
      At x = −3: f → +∞ on the left, −∞ on the right.
      At x = 2:  f → −∞ on the left, +∞ on the right.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE 4 BOTH A HOLE AND A VERTICAL ASYMPTOTE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE FUNCTION: f(x) = [(x − 2)(x − 3)]/[(x − 2)(x + 1)].

  STEP 1: Factor (already factored).
    Numerator: (x − 2)(x − 3).
    Denominator: (x − 2)(x + 1).

  STEP 2: Cancel common factors.
    Cancel (x − 2): f(x) = (x − 3)/(x + 1), with x ≠ 2 and x ≠ −1.

  STEP 3: Classify each excluded value.

    x = 2: factor (x − 2) canceled completely → HOLE.
      The value of the hole: limit as x → 2 of the simplified function:
        lim(x→2) (x − 3)/(x + 1) = (2 − 3)/(2 + 1) = −1/3.
      So the hole is at (2, −1/3).

    x = −1: factor (x + 1) did NOT cancel → VERTICAL ASYMPTOTE.

  STEP 4: Verify the asymptote at x = −1.
    As x → −1⁻: x + 1 → 0⁻, numerator → −4 < 0, so f(x) → +∞.
    As x → −1⁺: x + 1 → 0⁺, numerator → −4 < 0, so f(x) → −∞.

  STEP 5: Interpret.
    The graph has a hole at (2, −1/3) and a vertical asymptote at x = −1.
    This shows that a single rational function can have BOTH types of
    discontinuity. The domain excludes both x = 2 and x = −1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE 5 f(x) = (x² − 9)/(x² − x − 6)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE FUNCTION: f(x) = (x² − 9)/(x² − x − 6).

  STEP 1: Factor numerator.
    x² − 9 = (x − 3)(x + 3).

  STEP 2: Factor denominator.
    x² − x − 6 = (x − 3)(x + 2).

  STEP 3: Cancel.
    f(x) = [(x − 3)(x + 3)]/[(x − 3)(x + 2)] = (x + 3)/(x + 2), with
    x ≠ 3, −2.

  STEP 4: Classify each excluded value.
    x = 3: factor (x − 3) canceled → HOLE.
    x = −2: factor (x + 2) remained → VERTICAL ASYMPTOTE.

  STEP 5: Verify the asymptote at x = −2.
    As x → −2⁻: x + 2 → 0⁻, numerator → 1 > 0, so f(x) → −∞.
    As x → −2⁺: x + 2 → 0⁺, numerator → 1 > 0, so f(x) → +∞.

  STEP 6: Interpret.
    Vertical asymptote: x = −2. Hole: x = 3 (at height (3 + 3)/(3 + 2) = 6/5).
    The graph is the hyperbola y = (x + 3)/(x + 2) with a hole at (3, 6/5).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 6 f(x) = (x² + 2x − 8)/(x² − 5x + 6)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE FUNCTION: f(x) = (x² + 2x − 8)/(x² − 5x + 6).

  STEP 1: Factor numerator.
    x² + 2x − 8 = (x + 4)(x − 2).

  STEP 2: Factor denominator.
    x² − 5x + 6 = (x − 2)(x − 3).

  STEP 3: Cancel.
    f(x) = [(x + 4)(x − 2)]/[(x − 2)(x − 3)] = (x + 4)/(x − 3),
    with x ≠ 2, 3.

  STEP 4: Classify each excluded value.
    x = 2: factor (x − 2) canceled → HOLE.
    x = 3: factor (x − 3) remained → VERTICAL ASYMPTOTE.

  STEP 5: Verify the asymptote at x = 3.
    As x → 3⁻: x − 3 → 0⁻, numerator → 7 > 0, so f(x) → −∞.
    As x → 3⁺: x − 3 → 0⁺, numerator → 7 > 0, so f(x) → +∞.

  STEP 6: Interpret.
    Vertical asymptote: x = 3. Hole: x = 2 (at height (2 + 4)/(2 − 3) = −6).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 7 f(x) = (x² − 1)/(x² + x − 6)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE FUNCTION: f(x) = (x² − 1)/(x² + x − 6).

  STEP 1: Factor numerator.
    x² − 1 = (x − 1)(x + 1).

  STEP 2: Factor denominator.
    x² + x − 6 = (x + 3)(x − 2).

  STEP 3: Cancel.
    No common factors. Nothing cancels.

  STEP 4: Set each denominator factor = 0.
    x + 3 = 0  ⇒  x = −3.
    x − 2 = 0  ⇒  x = 2.

  STEP 5: Verify both asymptotes.
    Near x = −3: numerator → 8 (finite, nonzero), denominator → 0,
      so f(x) → ±∞. Vertical asymptote.
    Near x = 2: numerator → 3 (finite, nonzero), denominator → 0,
      so f(x) → ±∞. Vertical asymptote.

  STEP 6: Interpret.
    Two vertical asymptotes: x = −3 and x = 2. No holes. The domain is
    (−∞, −3) ∪ (−3, 2) ∪ (2, ∞).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. ONE-SIDED LIMITS AND SIGN ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To fully describe the behaviour near a vertical asymptote, determine the sign of the function on each side. This tells you whether the graph goes to +∞ or −∞ on each side.

  THE METHOD:

    1. Locate the vertical asymptote x = a (after cancellation).
    2. Pick a test point just to the left of a and just to the right.
    3. Evaluate the sign of the (simplified) function at each test point.
    4. The sign determines the direction of the infinity.

  EXAMPLE: f(x) = 1/(x − 2).

    Test left (x = 1.9): 1/(1.9 − 2) = 1/(−0.1) = −10 < 0. So f → −∞
      as x → 2⁻.
    Test right (x = 2.1): 1/(2.1 − 2) = 1/0.1 = 10 > 0. So f → +∞
      as x → 2⁺.

  EXAMPLE: f(x) = (x + 3)/(x + 2) near x = −2 (from Example 5).

    Test left (x = −2.1): (−2.1 + 3)/(−2.1 + 2) = 0.9/(−0.1) = −9 < 0.
      So f → −∞ as x → −2⁻.
    Test right (x = −1.9): (−1.9 + 3)/(−1.9 + 2) = 1.1/0.1 = 11 > 0.
      So f → +∞ as x → −2⁺.

  SIGN TABLE FOR f(x) = (x + 4)/(x − 3) near x = 3 (Example 6):

    Numerator at x = 3: 7 (positive).
    Denominator: x − 3.
      x < 3: negative  →  f(x) < 0  →  f → −∞ as x → 3⁻.
      x > 3: positive  →  f(x) > 0  →  f → +∞ as x → 3⁺.

  WHY THIS MATTERS:

    The sign analysis tells you how to sketch the graph near the asymptote.
    Without it, you know there is a vertical asymptote but not which way
    the branches go. With it, you can draw the graph accurately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. EVEN VS. ODD MULTIPLICITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The multiplicity (power) of the denominator factor at the vertical asymptote determines whether both sides go in the same direction or opposite directions.

  ODD MULTIPLICITY: (x − a)^1, (x − a)^3, ...

    The sign of (x − a)^odd is opposite on the two sides of a (negative
    on the left, positive on the right, or vice versa). So the function
    has OPPOSITE signs on the two sides.

    Pattern: one side → +∞, the other side → −∞.

    Example: 1/(x − 2) → x = 2 is a vertical asymptote with opposite
      directions (−∞ on the left, +∞ on the right).

  EVEN MULTIPLICITY: (x − a)^2, (x − a)^4, ...

    The sign of (x − a)^even is positive on BOTH sides of a. So the
    denominator is positive on both sides, and the function has the
    SAME sign on both sides (determined by the numerator).

    Pattern: both sides → +∞, or both sides → −∞.

    Example: 1/(x − 2)² → x = 2 is a vertical asymptote with both
      sides → +∞.

  GENERAL RULE:

    For a factor (x − a)^n in the denominator (after cancellation):

      • n odd  → the function changes sign across x = a (opposite
                  directions on the two sides).
      • n even → the function keeps the same sign across x = a (same
                  direction on the two sides).

    The numerator's sign at x = a determines whether the common direction
    is +∞ or −∞ (for even multiplicity) or which side goes +∞ and which
    goes −∞ (for odd multiplicity, combined with the numerator's sign).

  EXAMPLES:

    f(x) = 1/(x − 1)³:  odd → opposite directions.
    f(x) = 1/(x − 1)⁴:  even → same direction (both +∞).
    f(x) = −1/(x − 1)²: even → same direction (both −∞, because of the
                          negative numerator).
    f(x) = (x + 5)/(x − 1)²: even → both +∞ near x = 1 (since numerator
                              is positive at x = 1).

  WHY THIS MATTERS:

    The multiplicity tells you the qualitative shape of the graph near
    the asymptote:
      • Odd multiplicity: the branches go in opposite vertical directions
        (like 1/x near 0).
      • Even multiplicity: the branches go in the same vertical direction
        (like 1/x² near 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. TRIGONOMETRIC VERTICAL ASYMPTOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Trigonometric functions that are defined as ratios have vertical asymptotes wherever the denominator is zero.

  TANGENT: f(x) = tan x = sin x / cos x.

    Vertical asymptotes where cos x = 0:
      x = π/2 + kπ,  k ∈ ℤ.

    These are infinitely many asymptotes, spaced π apart. Near each,
    tan x → +∞ on one side and −∞ on the other.

  SECANT: f(x) = sec x = 1/cos x.

    Same asymptotes as tan x:
      x = π/2 + kπ,  k ∈ ℤ.

  COSECANT: f(x) = csc x = 1/sin x.

    Vertical asymptotes where sin x = 0:
      x = kπ,  k ∈ ℤ.

  COTANGENT: f(x) = cot x = cos x / sin x.

    Vertical asymptotes where sin x = 0:
      x = kπ,  k ∈ ℤ.

  WHY THIS MATTERS:

    These periodic asymptotes are essential for graphing trig functions
    and for analysing their domains. The domain of tan x is all real
    numbers except π/2 + kπ. The domain of sec x is the same. The domain
    of csc x and cot x excludes kπ.

  EXAMPLE: TAN X NEAR x = π/2.

    As x → π/2⁻: sin x → 1, cos x → 0⁺, so tan x → +∞.
    As x → π/2⁺: sin x → 1, cos x → 0⁻, so tan x → −∞.
    Pattern: up on the left, down on the right. The asymptote at
    x = π/2 is one of infinitely many.

  COMPOSED TRIG FUNCTIONS:

    For f(x) = tan(2x), the asymptotes occur where 2x = π/2 + kπ, i.e.,
    x = π/4 + kπ/2. The period is π/2 (not π), so the asymptotes are
    spaced π/2 apart.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. LOGARITHMIC VERTICAL ASYMPTOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Logarithmic functions have a vertical asymptote at the boundary of their domain.

  f(x) = ln x.

    Domain: x > 0.
    As x → 0⁺: ln x → −∞.
    Vertical asymptote: x = 0.
    Note: only the RIGHT-hand limit is relevant, because ln x is undefined
    for x ≤ 0. The definition of vertical asymptote only requires ONE
    one-sided limit to be infinite.

  f(x) = log_b x (any base b > 0, b ≠ 1).

    Same behaviour: vertical asymptote at x = 0.

  f(x) = ln(x − 3).

    Domain: x > 3.
    As x → 3⁺: ln(x − 3) → −∞.
    Vertical asymptote: x = 3.

  f(x) = −ln x.

    As x → 0⁺: −ln x → +∞.
    Vertical asymptote: x = 0 (but the graph goes UP on the right,
    unlike ln x which goes down).

  KEY POINT:

    For logarithms, the vertical asymptote is at the LEFT EDGE of the
    domain. Only the one-sided limit from within the domain matters.
    This is a case where the "function is undefined on one side" is
    expected and does not prevent the asymptote.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. VERTICAL ASYMPTOTES AND THE DOMAIN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Vertical asymptotes are closely related to the domain of a function, but they are NOT the same as excluded domain values.

  THE RELATIONSHIP:

    • Every vertical asymptote x = a is an excluded domain value (the
      function is undefined or unbounded at a).

    • NOT every excluded domain value is a vertical asymptote. A hole
      is also an excluded domain value, but the function has a finite
      limit there.

    • So: vertical asymptotes ⊆ excluded domain values, but not conversely.

  EXAMPLES:

    f(x) = 1/(x − 2): excluded value x = 2 is a vertical asymptote.
      Domain: (−∞, 2) ∪ (2, ∞).

    f(x) = (x² − 4)/(x − 2): excluded value x = 2 is a HOLE (not a
      vertical asymptote). Domain: (−∞, 2) ∪ (2, ∞), but the graph is
      continuous except for a single missing point.

    f(x) = ln x: excluded values x ≤ 0, but only x = 0 is a vertical
      asymptote. Domain: (0, ∞).

    f(x) = √x: excluded values x < 0, but x = 0 is NOT a vertical
      asymptote (the limit is 0, finite). Domain: [0, ∞).

  WHY THIS MATTERS:

    When you find the domain of a function, you identify all excluded
    values. When you find vertical asymptotes, you identify the subset
    of excluded values where the function blows up. The distinction
    between holes and vertical asymptotes is essential for graphing and
    for understanding the function's behaviour.

  A USEFUL CHECKLIST:

    After finding all excluded domain values:

      • For each excluded value a, compute lim(x→a) f(x) (or the one-sided
        limits if the function is defined only on one side).

      • If the limit is ±∞ → vertical asymptote at x = a.

      • If the limit is finite → hole at x = a.

      • If the one-sided limits differ but are finite → jump discontinuity
        (not covered by this topic, but worth noting).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE SYSTEMATIC PROCEDURE FOR RATIONAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every "find the vertical asymptotes" problem for a rational function follows the same procedure.

  STEP 1 FACTOR THE NUMERATOR.
    Completely factor P(x) into linear and irreducible quadratic factors.

  STEP 2 FACTOR THE DENOMINATOR.
    Completely factor Q(x) into linear and irreducible quadratic factors.

  STEP 3 CANCEL COMMON FACTORS.
    Any factor that appears in both numerator and denominator cancels.
    These canceled factors correspond to HOLES (removable discontinuities).

  STEP 4 IDENTIFY REMAINING DENOMINATOR FACTORS.
    After cancellation, the factors still in the denominator are the
    candidates for vertical asymptotes. (If a factor appears with higher
    multiplicity in the denominator than in the numerator, the remaining
    copies still count.)

  STEP 5 SET EACH REMAINING DENOMINATOR FACTOR = 0.
    Solve for x. Each solution is the location of a vertical asymptote.

  STEP 6 (OPTIONAL) SIGN ANALYSIS.
    For each asymptote, determine the sign of the function on each side
    (using test points or sign analysis) to know whether the graph goes
    to +∞ or −∞ on each side.

  STEP 7 INTERPRET.
    State the vertical asymptotes. Also state any holes (canceled factors)
    and their coordinates. Give the domain.

  PROBLEM VARIATIONS:

    • "Find the vertical asymptotes": steps 1–5 suffice; step 6 is optional.
    • "Find all asymptotes and holes": steps 1–7.
    • "Sketch the graph": steps 1–7 plus horizontal asymptote and intercepts.
    • "Find the domain": factor the denominator, excluding zeros (including
      holes), and note which excluded values are asymptotes vs. holes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Only setting the denominator to zero, without factoring
    and canceling first.

    The most common error. For f(x) = (x² − 4)/(x − 2), setting x − 2 = 0
    gives x = 2, but x = 2 is a HOLE (the numerator has a factor x − 2
    that cancels). Always factor and cancel first.

  MISTAKE 2: Confusing holes with vertical asymptotes.

    A canceled factor produces a hole, not an asymptote. A hole is a
    removable discontinuity (limit exists); a vertical asymptote is an
    infinite discontinuity (limit is ±∞). Distinguish carefully.

  MISTAKE 3: Reporting a vertical asymptote as y = a instead of x = a.

    Vertical asymptotes are vertical lines, so the equation is x = a, not
    y = a. Writing y = a suggests a horizontal line, which is a different
    concept (and usually wrong in this context).

  MISTAKE 4: Checking only one side of the asymptote.

    The definition requires at least one one-sided limit to be infinite.
    If you check only the right side, you may miss an asymptote where
    only the left side is infinite (or vice versa). Check both sides if
    the function is defined on both sides.

  MISTAKE 5: Assuming the numerator's zeros are asymptotes.

    The zeros of the numerator are x-intercepts (if they don't cancel),
    not vertical asymptotes. The asymptotes come from the denominator
    only.

  MISTAKE 6: Forgetting that a factor can partially cancel.

    If (x − a)² is in the denominator and (x − a) is in the numerator,
    one copy cancels, but one copy remains → x = a is still a vertical
    asymptote (not a hole). Only complete cancellation produces a hole.

  MISTAKE 7: Assuming a vertical asymptote requires the function to be
    defined on both sides.

    For f(x) = ln x, the vertical asymptote at x = 0 is valid because
    lim(x→0⁺) ln x = −∞, even though the function is undefined on the
    left. One-sided asymptotes are legitimate.

  MISTAKE 8: Confusing vertical asymptotes with horizontal asymptotes.

    Vertical: x = a, function → ±∞ as x → a (local blow-up).
    Horizontal: y = L, function → L as x → ±∞ (global levelling).
    They describe different behaviours and are not interchangeable.

  MISTAKE 9: Assuming the graph can cross a vertical asymptote.

    The graph cannot cross a vertical asymptote, because the function is
    undefined (or unbounded) at x = a. This contrasts with horizontal
    asymptotes, which can be crossed.

  MISTAKE 10: Forgetting the sign analysis.

    Knowing x = a is a vertical asymptote is not enough to sketch the
    graph. You also need to know which side goes to +∞ and which to −∞
    (or whether both go the same way). Do the sign analysis.

  MISTAKE 11: Applying the rational-function procedure to non-rational
    functions.

    For f(x) = tan x, there is no "denominator" to set to zero in the
    usual sense instead, write tan x = sin x / cos x and set the actual
    denominator cos x = 0. For f(x) = ln x, the asymptote is at the
    boundary of the domain, not at a zero of a denominator.

  MISTAKE 12: Claiming no vertical asymptote when there is a one-sided
    infinite limit.

    For f(x) = √x near x = 0: the left-hand limit doesn't exist (function
    undefined for x < 0), but the right-hand limit is 0 (finite). So x = 0
    is NOT a vertical asymptote. But for f(x) = 1/√x near x = 0: the
    right-hand limit is +∞, so x = 0 IS a vertical asymptote (even though
    the left-hand limit doesn't exist). Check one-sided limits carefully.

  MISTAKE 13: Miscounting multiplicity after cancellation.

    For f(x) = (x − 1)/[(x − 1)²(x + 2)], cancel (x − 1) to get
    f(x) = 1/[(x − 1)(x + 2)]. The factor (x − 1) STILL remains in the
    denominator (with multiplicity 1), so x = 1 is a vertical asymptote
    (not a hole). Don't assume cancellation implies a hole; check the
    remaining multiplicity.

  MISTAKE 14: Forgetting that a vertical asymptote is a line, not a point.

    x = 2 is a vertical line, not a point. The graph approaches this
    entire line, not just the point (2, 0) or some other specific point.
    When sketching, draw the vertical line as a dashed guide.

  MISTAKE 15: Reporting only the locations, not the one-sided behaviour.

    A complete answer states: "There is a vertical asymptote at x = a,
    with f(x) → +∞ as x → a⁻ and f(x) → −∞ as x → a⁺." This gives the
    full picture. Reporting only "x = a" is incomplete for sketching.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DEFINITION
    x = a is a vertical asymptote of f if lim(x→a⁻) f(x) = ±∞ or
    lim(x→a⁺) f(x) = ±∞.

  THE EQUATION
    x = a (a vertical line, NOT y = a).

  THE BEHAVIOUR
    f(x) → ±∞ as x → a from at least one side.

  THE RATIONAL FUNCTION PROCEDURE
    1. Factor numerator.
    2. Factor denominator.
    3. Cancel common factors (these give holes).
    4. Set remaining denominator factors = 0.
    5. Solve for x (these give vertical asymptotes).
    6. Sign analysis (optional, for sketching).
    7. Interpret.

  HOLE VS. VERTICAL ASYMPTOTE
    Canceled factor (completely)      → HOLE.
    Uncanceled factor (remains)       → VERTICAL ASYMPTOTE.
    Partially canceled (higher power) → VERTICAL ASYMPTOTE (remaining copies).

  VERTICAL VS. HORIZONTAL
    Vertical:   x = a,   as x → a,   f → ±∞.
    Horizontal: y = L,   as x → ±∞, f → L.
    Vertical describes local behaviour; horizontal describes end behaviour.

  MULTIPLICITY
    Odd power of (x − a) in denominator  → opposite signs on the two sides.
    Even power of (x − a) in denominator → same sign on the two sides.

  TRIG ASYMPTOTES
    tan x, sec x:  x = π/2 + kπ,  k ∈ ℤ.
    cot x, csc x:  x = kπ,        k ∈ ℤ.

  LOG ASYMPTOTES
    ln x:      x = 0 (right-hand limit −∞).
    log_b x:   x = 0 (right-hand limit −∞).
    ln(x − c): x = c (right-hand limit −∞).

  DOMAIN
    Vertical asymptotes ⊆ excluded domain values, but not conversely
    (holes are also excluded values).

  GRAPH BEHAVIOUR
    The graph cannot cross a vertical asymptote.
    The graph CAN cross a horizontal asymptote.

  COMMON ERRORS
    Setting denominator to zero without factoring and canceling first.
    Confusing holes with vertical asymptotes.
    Writing y = a instead of x = a.
    Checking only one side (when both matter).
    Assuming numerator zeros are asymptotes.
    Forgetting partial cancellation (remaining copies still count).

  WORKED EXAMPLES (summary)
    f(x) = 1/(x − 3):                vertical asymptote x = 3.
    f(x) = (2x + 1)/(x + 4):         vertical asymptote x = −4.
    f(x) = 1/[(x − 2)(x + 3)]:       vertical asymptotes x = 2, x = −3.
    f(x) = (x² − 4)/(x − 2):         hole at x = 2 (no asymptote).
    f(x) = [(x − 2)(x − 3)]/[(x − 2)(x + 1)]:
                                     hole at x = 2; asymptote at x = −1.
    f(x) = (x² − 9)/(x² − x − 6):   hole at x = 3; asymptote at x = −2.
    f(x) = (x² + 2x − 8)/(x² − 5x + 6):
                                     hole at x = 2; asymptote at x = 3.
    f(x) = (x² − 1)/(x² + x − 6):   asymptotes at x = −3, x = 2 (no holes).
    f(x) = 1/(x − 2)²:              asymptote at x = 2, both sides → +∞.
    f(x) = tan x:                    asymptotes at x = π/2 + kπ.
    f(x) = ln x:                     asymptote at x = 0 (right side → −∞).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  A vertical asymptote is the graphical signature of an infinite
  discontinuity. It is the vertical line x = a that the graph approaches
  as the function's values blow up to +∞ or −∞. It is the mathematical
  expression of the fact that division by (near) zero produces (near)
  infinity.

The five operational truths:

  1. The definition is one-sided and magnitude-based.
       It suffices for ONE one-sided limit to be ±∞. The sign does not
       matter (both +∞ and −∞ count), and the other side may be finite,
       may be a different infinity, or may not even make sense. This
       flexibility is important for one-sided functions (like ln x) and
       for functions with different behaviour on each side (like 1/x).

  2. For rational functions, the procedure is factor → cancel → solve.
       Factor both numerator and denominator. Cancel common factors.
       The canceled factors are holes; the remaining denominator factors
       are vertical asymptotes. This procedure is exhaustive and reliable
       it covers all rational functions.

  3. Hole vs. vertical asymptote is the central distinction.
       Both occur at excluded domain values, but they behave completely
       differently. A hole is a removable discontinuity (finite limit,
       missing point). A vertical asymptote is an infinite discontinuity
       (unbounded limit, asymptotic barrier). The distinction is determined
       by whether the factor cancels completely.

  4. Multiplicity controls the qualitative shape.
       Odd multiplicity → opposite directions on the two sides (like 1/x).
       Even multiplicity → same direction on the two sides (like 1/x²).
       The numerator's sign determines whether the direction is +∞ or −∞.

  5. Vertical and horizontal asymptotes describe different regimes.
       Vertical (x = a) describes LOCAL blow-up behaviour near a specific
       x-value. Horizontal (y = L) describes GLOBAL levelling behaviour
       as x → ±∞. Both can coexist, and both are needed for a complete
       description of the graph.

The connection to the rest of calculus:

  Vertical asymptotes are the geometric face of infinite limits, which
  are a fundamental concept in calculus:

    • Limits:  the formal definition of infinite limits is the basis for
               the definition of vertical asymptotes.

    • Continuity:  a vertical asymptote is the most severe type of
                   discontinuity (infinite discontinuity).

    • Curve sketching:  vertical asymptotes, together with horizontal
                        asymptotes, intercepts, extrema, and inflection
                        points, are the ingredients of a complete graph.

    • Integration:  improper integrals often arise from vertical asymptotes
                    (e.g., ∫₀¹ 1/√x dx converges even though the integrand
                    has a vertical asymptote at x = 0). The behaviour near
                    the asymptote determines convergence or divergence.

    • Differential equations:  solutions can blow up at finite values of x
                    (finite-time blow-up), producing vertical asymptotes.

  The single most important formula:
    x = a is a vertical asymptote  ⇔  lim(x→a⁻) f(x) = ±∞ or
                                        lim(x→a⁺) f(x) = ±∞.

  The single most important discipline:
    Factor and cancel BEFORE setting the denominator to zero. The presence
    of a canceled factor (hole) vs. an uncanceled factor (asymptote) is
    the central distinction. Every rational-function problem reduces to
    this procedure, and every common error is a failure to follow it.
  `,
  examples: [
    "f(x) = 1/x: vertical asymptote x = 0; left side → −∞, right side → +∞",
    "f(x) = 1/(x − 3): vertical asymptote x = 3; left side → −∞, right side → +∞",
    "f(x) = (2x + 1)/(x + 4): vertical asymptote x = −4 (numerator doesn't affect location)",
    "f(x) = 1/[(x − 2)(x + 3)]: vertical asymptotes x = 2 and x = −3; two disjoint branches",
    "f(x) = (x² − 4)/(x − 2): factors to (x − 2)(x + 2)/(x − 2) = x + 2; hole at x = 2 (not an asymptote); limit as x → 2 is 4",
    "f(x) = [(x − 2)(x − 3)]/[(x − 2)(x + 1)]: cancel (x − 2); hole at x = 2; vertical asymptote at x = −1",
    "f(x) = (x² − 9)/(x² − x − 6): factors to (x − 3)(x + 3)/[(x − 3)(x + 2)]; hole at x = 3; vertical asymptote at x = −2",
    "f(x) = (x² + 2x − 8)/(x² − 5x + 6): factors to (x + 4)(x − 2)/[(x − 2)(x − 3)]; hole at x = 2; vertical asymptote at x = 3",
    "f(x) = (x² − 1)/(x² + x − 6): factors to (x − 1)(x + 1)/[(x + 3)(x − 2)]; nothing cancels; vertical asymptotes at x = −3 and x = 2",
    "f(x) = 1/(x − 2)²: vertical asymptote at x = 2; even multiplicity → both sides → +∞",
    "f(x) = 1/(x − 2)³: vertical asymptote at x = 2; odd multiplicity → −∞ on left, +∞ on right",
    "f(x) = −1/(x − 2)²: vertical asymptote at x = 2; even multiplicity, negative numerator → both sides → −∞",
    "f(x) = (x + 5)/(x − 1)²: vertical asymptote at x = 1; even multiplicity, positive numerator → both sides → +∞",
    "f(x) = (x − 1)/[(x − 1)²(x + 2)]: cancel one (x − 1); remaining (x − 1) in denominator → vertical asymptote at x = 1 (NOT a hole); also asymptote at x = −2",
    "f(x) = tan x = sin x / cos x: vertical asymptotes at x = π/2 + kπ for all integers k; periodic spacing π",
    "f(x) = sec x = 1/cos x: vertical asymptotes at x = π/2 + kπ (same as tan x)",
    "f(x) = csc x = 1/sin x: vertical asymptotes at x = kπ for all integers k",
    "f(x) = cot x = cos x / sin x: vertical asymptotes at x = kπ",
    "f(x) = tan(2x): vertical asymptotes at 2x = π/2 + kπ → x = π/4 + kπ/2; spacing π/2",
    "f(x) = ln x: vertical asymptote at x = 0 (right-hand limit −∞); only the right side matters because domain is x > 0",
    "f(x) = ln(x − 3): vertical asymptote at x = 3 (right-hand limit −∞)",
    "f(x) = 1/√x: vertical asymptote at x = 0 (right-hand limit +∞; left side undefined)",
    "f(x) = √x: NOT a vertical asymptote at x = 0 (right-hand limit is 0, finite); domain boundary but not an asymptote",
    "Vertical vs horizontal: x = a means function → ±∞ as x → a; y = L means function → L as x → ±∞; both can coexist (e.g., 1/x has x = 0 and y = 0)",
    "Graph cannot cross a vertical asymptote (function undefined or unbounded at x = a); graph CAN cross a horizontal asymptote",
    "Domain vs asymptotes: every vertical asymptote is an excluded domain value, but not every excluded value is an asymptote (holes are also excluded)",
    "Common error: setting denominator = 0 without factoring and canceling first (x² − 4)/(x − 2) has a hole, not an asymptote, at x = 2",
    "Common error: writing y = a instead of x = a for a vertical asymptote vertical lines have equation x = a",
    "Common error: checking only one side the definition requires only one one-sided limit to be infinite, so a one-sided asymptote (like ln x at 0) is valid",
    "Common error: assuming numerator zeros are asymptotes numerator zeros give x-intercepts (if they don't cancel), not asymptotes",
    "Common error: forgetting partial cancellation (x − 1)/[(x − 1)²(x + 2)] has an asymptote at x = 1 because one copy of (x − 1) remains",
    "The systematic procedure: factor → cancel → set remaining denominator = 0 → solve → sign analysis → interpret",
    "Sign analysis: pick test points on each side of the asymptote; the sign of the simplified function determines whether each side goes to +∞ or −∞",
    "Multiplicity: odd power of (x − a) in denominator → opposite signs on two sides; even power → same sign on two sides",
    "The Big Idea: vertical asymptote = infinite discontinuity = vertical line x = a that the graph approaches as the function blows up; the hole-vs-asymptote distinction (canceled vs. uncanceled factor) is the central operational concept",
  ],
};

export default topic;