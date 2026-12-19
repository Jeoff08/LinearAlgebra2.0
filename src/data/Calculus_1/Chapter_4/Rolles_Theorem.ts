// filename: rolles-theorem.ts

const topic = {
  id: "rolles-theorem",
  title: "Rolle's Theorem",
  summary:
    "A foundational theorem of differential calculus: if a function f is continuous on the closed interval [a, b], differentiable on the open interval (a, b), and satisfies f(a) = f(b), then there exists at least one interior point c ∈ (a, b) such that f'(c) = 0. In words: a smooth function that returns to its starting height must have a horizontal tangent somewhere in between. Geometrically, between two points of equal height, the graph must 'turn around,' and at the turn the tangent is flat. Rolle's Theorem is the special case of the Mean Value Theorem when the secant line is horizontal, and it is the logical stepping stone used to prove the MVT (and hence the Fundamental Theorem of Calculus, Taylor's Theorem, l'Hôpital's Rule, and every error-bound estimate in numerical analysis). This treatment develops the formal statement, the three hypotheses (continuity, differentiability, equal endpoints) and why each is necessary, the geometric and motion interpretations, the rigorous proof via the Extreme Value Theorem and Fermat's Theorem, a full catalogue of worked examples (quadratic, cubic, trigonometric, radical, rational, constant), the three canonical failure modes, the role of c as an existence guarantee rather than a uniqueness guarantee, the connection to the MVT (both as a special case and as a proof tool), the systematic solution procedure, the fourteen common mistakes, and the role of Rolle's Theorem as the bridge between endpoint values (global) and derivative values (local).",
  details: `
Rolle's Theorem is the simplest and most intuitive of the "mean-value" family of theorems. It says: if a smooth curve starts and ends at the same height, then somewhere in between, the tangent must be horizontal. Every calculus student meets it as a warm-up to the Mean Value Theorem, and every working mathematician uses it constantly to count roots, to prove identities, to derive the MVT, and to establish the corollaries (f' = 0 ⇒ f is constant, f' > 0 ⇒ f is increasing, etc.) that make the derivative a useful global tool.

The one-sentence idea:

  If a smooth function returns to its starting height, then at some interior
  point its tangent is horizontal (the derivative is zero).

The one-formula summary:

  ROLLE'S THEOREM:

    Suppose
      (1) f is continuous on [a, b],
      (2) f is differentiable on (a, b), AND
      (3) f(a) = f(b).

    Then there exists at least one c ∈ (a, b) such that

      f'(c) = 0.

  Equivalently, in logical notation:

    [f continuous on [a, b] ∧ f differentiable on (a, b) ∧ f(a) = f(b)]
      ⇒  ∃ c ∈ (a, b) : f'(c) = 0.

  RELATIONSHIP TO MVT:

    Rolle's Theorem is the special case of the MVT when f(a) = f(b):

      MVT:  f'(c) = (f(b) − f(a))/(b − a)
      With f(a) = f(b):  (f(b) − f(a))/(b − a) = 0,
      so  f'(c) = 0 exactly Rolle's conclusion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rolle's Theorem is best understood as a statement about what must happen when a function returns to its starting value.

  THE PICTURE:

    Imagine the graph of f on [a, b], with f(a) = f(b). The curve starts
    at (a, f(a)) and ends at (b, f(b)), which are at the same height.

    • If the function is constant, the graph is a horizontal line, and the
      derivative is zero everywhere. The theorem holds trivially.

    • If the function is not constant, then to get from height f(a) back
      to the same height f(b) = f(a), the graph must rise and then fall,
      or fall and then rise. At the top of the rise (or bottom of the fall),
      the tangent must be horizontal the slope reverses sign, and by
      continuity of the derivative, it must pass through zero.

  WHY THIS IS INEVITABLE (informal):

    Suppose the graph rises above f(a) somewhere. Since f(a) = f(b) and the
    graph is continuous, the maximum value of f on [a, b] is greater than
    f(a) (because the graph exceeds f(a) somewhere). This maximum is attained
    at some interior point c ∈ (a, b) it cannot be at the endpoints, since
    both endpoints have value f(a), which is less than the maximum. At an
    interior maximum, Fermat's theorem says f'(c) = 0.

    Symmetrically, if the graph dips below f(a) somewhere, the minimum is
    attained at an interior point, and f'(c) = 0 there.

    Either way, a horizontal tangent exists.

  WHY THE THREE CONDITIONS ARE NEEDED:

    • Without continuity on [a, b], the graph can jump it can go from
      f(a) to a higher value and back to f(b) = f(a) without ever attaining
      a maximum in the interior (or without the graph being connected enough
      for the EVT to apply).

    • Without differentiability on (a, b), the graph can have a sharp corner
      exactly at the point where the "turn" happens the function can go
      from increasing to decreasing without the derivative ever being zero
      (there is no derivative at the corner).

    • Without f(a) = f(b), the function can be strictly increasing (or
      strictly decreasing) over the whole interval, so there is no reason
      for the derivative to vanish anywhere. (Example: f(x) = x on [0, 1].)

  THE THEOREM'S ROLE IN CALCULUS:

    Rolle's Theorem is the seed from which the MVT grows. In turn, the MVT
    is the tool used to prove the Fundamental Theorem of Calculus, Taylor's
    Theorem, l'Hôpital's Rule, and all the "f' = 0 ⇒ constant" corollaries.
    Without Rolle, the derivative would be a local curiosity; with it, the
    derivative becomes a global instrument.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL STATEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ROLLE'S THEOREM:

    Let f be a function satisfying all three of the following hypotheses:

      (1) CONTINUITY:         f is continuous on the closed interval [a, b].
      (2) DIFFERENTIABILITY:  f is differentiable on the open interval (a, b).
      (3) EQUAL ENDPOINTS:    f(a) = f(b).

    Then there exists at least one point c in the open interval (a, b) such that:

      f'(c) = 0.

Structural points:

  • The conclusion is EXISTENTIAL: at least one c exists. The theorem does
    NOT say c is unique. There may be one, two, three, or infinitely many
    such points.

  • The location is STRICTLY INTERIOR: c ∈ (a, b), never c = a or c = b.
    The derivative at the endpoints is not required (and may not even exist).

  • The conclusion is an EQUATION: f'(c) = 0. In practice, solving this means
    setting the derivative equal to zero and finding the interior roots.

  • The conditions are HYPOTHESES, not conclusions: all three must be
    verified before the theorem applies. If even one fails, the theorem
    cannot be invoked, and the conclusion may be false.

  • The interval [a, b] is CONTINUITY; the interval (a, b) is DIFFERENTIABILITY.
    This asymmetry is deliberate: at the endpoints, only one-sided behaviour
    is meaningful, and the EVT only needs continuity on the closed interval.

  • The theorem is a SPECIAL CASE of the MVT. It is not an independent result;
    it is what the MVT becomes when the endpoints happen to be equal.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE THREE CONDITIONS AND WHY EACH IS NECESSARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rolle's Theorem has three hypotheses. Each is necessary: removing any one allows the conclusion to fail.

  CONDITION 1: CONTINUITY ON [a, b].

    The function must be unbroken on the entire closed interval. No holes,
    no jumps, no vertical asymptotes, no removable discontinuities.

    WHY IT'S NEEDED: The proof invokes the Extreme Value Theorem, which
    requires continuity on [a, b]. Without continuity, the function can
    "jump over" the horizontal tangent it can go from a height above f(a)
    to a height below f(a) without passing through the horizontal-tangent
    condition, because the graph is broken.

  CONDITION 2: DIFFERENTIABILITY ON (a, b).

    The function must have a derivative at every interior point. No corners,
    no cusps, no vertical tangents.

    WHY IT'S NEEDED: The conclusion is f'(c) = 0, which requires f'(c) to
    exist. If the "turn" happens at a sharp corner, the function can reverse
    direction without the derivative ever being zero the derivative is
    simply undefined at the corner.

  CONDITION 3: EQUAL ENDPOINT VALUES, f(a) = f(b).

    The function must return to its starting height.

    WHY IT'S NEEDED: Without f(a) = f(b), the function can be strictly
    monotonic over [a, b], so the derivative never needs to vanish. For
    example, f(x) = x on [0, 1] is continuous, differentiable, but f(0) ≠
    f(1), and f'(x) = 1 ≠ 0 for all x. The equal-endpoint condition is what
    forces the "turn."

  ALL THREE CONDITIONS JOINTLY:

    If f is constant on [a, b], all three conditions hold trivially, and
    the conclusion holds at every interior point.

    If f is not constant, the equal-endpoint condition forces the function
    to attain its extremum (max or min) strictly inside (a, b), and then
    differentiability ensures the derivative is zero at that extremum.

  FAILURE MODE 1: CONTINUITY FAILS.
    f(x) = 1/x on [−1, 1]: undefined at 0, so not continuous on [−1, 1].
    (Also, f(−1) = −1 ≠ 1 = f(1), so the endpoint condition fails too.)
    No c with f'(c) = 0 exists: f'(x) = −1/x² is always negative.

  FAILURE MODE 2: DIFFERENTIABILITY FAILS.
    f(x) = |x| on [−1, 1]: continuous, f(−1) = f(1) = 1, but has a corner
    at x = 0, so not differentiable on (−1, 1). No c with f'(c) = 0 exists:
    f'(x) = −1 for x < 0, +1 for x > 0, undefined at 0.

  FAILURE MODE 3: EQUAL-ENDPOINT CONDITION FAILS.
    f(x) = x² on [0, 1]: continuous, differentiable, but f(0) = 0 ≠ 1 = f(1).
    Rolle does not apply. Indeed, f'(x) = 2x = 0 only at x = 0, which is an
    endpoint no interior c with f'(c) = 0.

  A SUBTLE POINT:

    Failing the endpoint condition does not mean f'(c) = 0 is impossible
    it just means Rolle's Theorem does not guarantee it. For example,
    f(x) = x³ on [−1, 1] has f(−1) = −1 ≠ 1 = f(1) (Rolle does not apply),
    yet f'(0) = 0 (a horizontal tangent happens anyway). The theorem
    provides a SUFFICIENT condition, not a necessary one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE GEOMETRIC INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The geometric reading of Rolle's Theorem is simple and vivid.

  THE PICTURE:

    Two points of the graph, (a, f(a)) and (b, f(b)), lie at the same height,
    so the secant line joining them is horizontal its slope is zero.

    Rolle's Theorem says there is a point c strictly between a and b where
    the TANGENT line is also horizontal its slope f'(c) is zero.

    In other words: the tangent at c is PARALLEL to the secant through the
    endpoints, and since the secant is horizontal, the tangent is horizontal.

  THE INTUITION:

    If you draw a smooth curve that starts and ends at the same height,
    then somewhere in between, the curve must "level off." It cannot go
    from the starting height to the ending height without at some point
    being momentarily flat otherwise it would have to be strictly monotone
    (increasing or decreasing) throughout, which would make the endpoints
    different heights.

  THE THREE SCENARIOS:

    • The function has an interior maximum (a peak): the tangent at the top
      of the peak is horizontal. f'(c) = 0.

    • The function has an interior minimum (a valley): the tangent at the
      bottom of the valley is horizontal. f'(c) = 0.

    • The function is constant: the graph is a horizontal line, and the
      tangent is horizontal everywhere. f'(c) = 0 for every c.

    In every case, the conclusion f'(c) = 0 holds at some interior point.

  WHAT ROLLE'S THEOREM DOES NOT SAY:

    • It does not say the function is flat on the WHOLE interval only at
      some point.

    • It does not say the horizontal tangent corresponds to a maximum or
      minimum it could correspond to an inflection (as with the constant
      function, or with f(x) = x³ shifted so that endpoints match).

    • It does not say where c is only that it exists somewhere in (a, b).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE INTUITION AND THE PROOF
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rolle's Theorem is proved in two cases, depending on whether f is constant or not.

  CASE 1: f IS CONSTANT ON [a, b].

    If f(x) = K for some constant K and all x ∈ [a, b], then

      f'(x) = 0  for all x ∈ (a, b).

    So every c ∈ (a, b) works. Rolle's conclusion is trivially satisfied.

  CASE 2: f IS NOT CONSTANT ON [a, b].

    Since f is continuous on [a, b], the Extreme Value Theorem guarantees
    that f attains both a maximum value M and a minimum value m on [a, b].

    Since f is not constant, M ≠ m. At most one of M, m can equal f(a)
    (indeed, if both equaled f(a), then f would be constant). So at least
    one of the following holds:

      (i) M ≠ f(a), or
      (ii) m ≠ f(a).

    Suppose (i) holds (the other case is symmetric). Then M ≠ f(a) and
    M ≠ f(b) (since f(a) = f(b)). So the point c where f attains its
    maximum M is NOT an endpoint it is interior, c ∈ (a, b).

    At an interior maximum, Fermat's theorem says f'(c) = 0 (since f is
    differentiable at c, which is guaranteed by hypothesis (2)).

    Therefore, f'(c) = 0 for this interior c.

  Symmetrically, if (ii) holds, the interior minimum gives f'(c) = 0.

  CONCLUSION:

    In both cases, there exists c ∈ (a, b) with f'(c) = 0.

  WHAT THE PROOF USES:

    • The EVT (continuity on [a, b]) gives the existence of M and m.
    • The equal-endpoint condition (f(a) = f(b)) forces the extremum to
      be interior (it cannot be at both endpoints simultaneously unless
      the function is constant).
    • Fermat's theorem (differentiability at an interior extremum) gives
      f'(c) = 0.

  REMARKS ON THE PROOF:

    • The proof is a model of "trichotomy": either constant (trivial),
      or has an interior maximum (Fermat), or has an interior minimum
      (Fermat). These cases exhaust all possibilities.

    • Fermat's theorem ("at an interior local extremum of a differentiable
      function, the derivative vanishes") is the local counterpart of Rolle's
      theorem. Rolle's theorem is the global existence result; Fermat's
      theorem is the local tool used to prove it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE ROLE OF c EXISTENCE, LOCATION, NON-UNIQUENESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Three separate questions must be distinguished about the point c.

  EXISTENCE (guaranteed by the theorem):

    Rolle's Theorem asserts that AT LEAST ONE such c exists, provided the
    three hypotheses hold. You do not have to prove existence it is the
    content of the theorem. This is why Rolle is called an EXISTENCE theorem.

  LOCATION (strictly interior):

    c satisfies a < c < b. It cannot be an endpoint. This is because:

      • The derivative at the endpoints is not required to exist, so the
        conclusion f'(c) = 0 would not even be well-defined there.

      • The theorem needs an interior extremum (whose existence is forced by
        the equal-endpoint condition) to invoke Fermat's theorem.

    When solving, always verify that your c satisfies a < c < b. If it
    doesn't, you've either made an algebra error or a hypothesis has failed.

  NON-UNIQUENESS (not asserted):

    The theorem says "there exists at least one c." It does NOT say c is
    unique. There may be one, several, or infinitely many.

    Examples:
      • f(x) = x² − 4x + 3 on [1, 3]: c = 2 (unique).
      • f(x) = x³ − x on [−1, 1]: f'(x) = 3x² − 1 = 0 at c = ±1/√3,
        so TWO values of c in (−1, 1).
      • f(x) = sin x on [0, 2π]: f'(x) = cos x = 0 at c = π/2 and 3π/2,
        so TWO values of c in (0, 2π).
      • f(x) = constant on [a, b]: f'(x) = 0 for every x ∈ (a, b),
        so INFINITELY MANY values of c.

  In a problem that asks "find all values of c," you must report every
  solution of f'(c) = 0 that lies in (a, b).

  In a problem that only asks "verify Rolle's Theorem applies," you need
  only to verify the three hypotheses and (optionally) exhibit one c. The
  theorem's content is the existence, not the enumeration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. ROLLE'S THEOREM VS. THE MEAN VALUE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rolle's Theorem and the Mean Value Theorem are intimately related Rolle is the special case of MVT where the secant line is horizontal.

  THE MVT:

    If f is continuous on [a, b] and differentiable on (a, b), then there
    exists c ∈ (a, b) such that:

      f'(c) = (f(b) − f(a))/(b − a).

  ROLLE'S THEOREM AS A SPECIAL CASE:

    Suppose additionally that f(a) = f(b). Then:

      (f(b) − f(a))/(b − a) = 0/(b − a) = 0.

    So the MVT's conclusion becomes:

      f'(c) = 0.

    This is exactly Rolle's Theorem.

  MVT AS A COROLLARY OF ROLLE:

    The MVT is often PROVED from Rolle's Theorem using an auxiliary function.
    Define:

      g(x) = f(x) − f(a) − [(f(b) − f(a))/(b − a)](x − a).

    Interpretation: g(x) is the vertical distance between f(x) and the
    secant line through the endpoints.

    Properties of g:

      • g(a) = f(a) − f(a) − 0 = 0.
      • g(b) = f(b) − f(a) − [(f(b) − f(a))/(b − a)](b − a)
               = f(b) − f(a) − (f(b) − f(a)) = 0.
      • g is continuous on [a, b] (since f is, and the subtracted term is
        linear and continuous).
      • g is differentiable on (a, b), with

          g'(x) = f'(x) − (f(b) − f(a))/(b − a).

    Applying Rolle to g:

      Since g(a) = g(b) = 0 and g satisfies Rolle's hypotheses, there exists
      c ∈ (a, b) with g'(c) = 0:

        f'(c) − (f(b) − f(a))/(b − a) = 0,

      hence f'(c) = (f(b) − f(a))/(b − a).

    This is exactly the MVT.

  LOGICAL STRUCTURE:

    Continuity on [a, b] + EVT  →  Fermat's Theorem  →  Rolle's Theorem
    →  Mean Value Theorem  →  Fundamental Theorem of Calculus, Taylor's
    Theorem, l'Hôpital's Rule, and all the rest.

  THE KEY INSIGHT:

    Rolle's Theorem is "the mean value theorem when the average slope is
    zero." The MVT is the general form; Rolle is the horizontal-secant case.
    Historically, Rolle came first; the MVT was proved later as a
    generalization (using Rolle for the auxiliary function).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE 1 f(x) = x² − 4x + 3 ON [1, 3]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The canonical first example.

  STEP 1: Verify continuity.
    f is a polynomial, hence continuous on [1, 3]. ✓

  STEP 2: Verify differentiability.
    Polynomials are differentiable everywhere, so f is differentiable on
    (1, 3). ✓

  STEP 3: Verify f(a) = f(b).
    f(1) = 1² − 4(1) + 3 = 1 − 4 + 3 = 0.
    f(3) = 3² − 4(3) + 3 = 9 − 12 + 3 = 0.
    Since f(1) = f(3) = 0, the endpoint condition holds. ✓

    All three hypotheses are satisfied, so Rolle's Theorem applies.

  STEP 4: Differentiate and solve f'(c) = 0.
    f'(x) = 2x − 4.
    Set f'(c) = 0:  2c − 4 = 0  ⇒  c = 2.

  STEP 5: Check c ∈ (1, 3).
    1 < 2 < 3. ✓

  STEP 6: Interpret.
    At x = 2, f'(2) = 0. The tangent at (2, f(2)) = (2, −1) is horizontal.
    The function starts at height 0 (at x = 1), falls to height −1 at x = 2,
    and rises back to height 0 (at x = 3). The point c = 2 is a local minimum.

  STRUCTURAL NOTE: For a quadratic with equal endpoint values, the Rolle
  point c is always the midpoint of the interval: here (1 + 3)/2 = 2. This
  is a special property of symmetric quadratics, not of Rolle's Theorem in
  general.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE 2 f(x) = x² − 6x + 8 ON [2, 4]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A second quadratic example same pattern, different numbers.

  STEP 1: Continuity.
    Polynomial ⇒ continuous on [2, 4]. ✓

  STEP 2: Differentiability.
    Polynomial ⇒ differentiable on (2, 4). ✓

  STEP 3: f(a) = f(b).
    f(2) = 4 − 12 + 8 = 0.
    f(4) = 16 − 24 + 8 = 0.
    So f(2) = f(4) = 0. ✓

    Rolle's Theorem applies.

  STEP 4: Solve f'(c) = 0.
    f'(x) = 2x − 6.
    2c − 6 = 0  ⇒  c = 3.

  STEP 5: Check c ∈ (2, 4).
    2 < 3 < 4. ✓

  STEP 6: Interpret.
    The tangent at (3, f(3)) = (3, −1) is horizontal. Again c is the
    midpoint (2 + 4)/2 = 3, confirming the quadratic pattern.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE 3 f(x) = x³ − x ON [−1, 1] (TWO VALUES OF c)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An example with TWO horizontal tangents.

  STEP 1: Continuity.
    Polynomial ⇒ continuous on [−1, 1]. ✓

  STEP 2: Differentiability.
    Polynomial ⇒ differentiable on (−1, 1). ✓

  STEP 3: f(a) = f(b).
    f(−1) = (−1)³ − (−1) = −1 + 1 = 0.
    f(1) = 1³ − 1 = 1 − 1 = 0.
    So f(−1) = f(1) = 0. ✓

    Rolle's Theorem applies.

  STEP 4: Solve f'(c) = 0.
    f'(x) = 3x² − 1.
    3c² − 1 = 0  ⇒  c² = 1/3  ⇒  c = ±1/√3.

  STEP 5: Filter to c ∈ (−1, 1).
    c = 1/√3 ≈ 0.577, and c = −1/√3 ≈ −0.577. Both lie in (−1, 1). ✓

  STEP 6: Interpret.
    The graph has a local maximum at x = −1/√3 and a local minimum at
    x = +1/√3, both interior. The horizontal tangents occur at these two
    points. This is the minimum number of extrema for an odd cubic with
    three real roots two "turns" between the three roots.

  STRUCTURAL NOTE: Rolle's Theorem guarantees AT LEAST ONE c. Here there
  are two. This is the classic "cubic with two turning points" picture.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 4 f(x) = sin x ON [0, 2π] (TWO VALUES OF c)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A trigonometric example with two interior horizontal tangents.

  STEP 1: Continuity.
    sin x is continuous everywhere, hence on [0, 2π]. ✓

  STEP 2: Differentiability.
    sin x is differentiable everywhere, with derivative cos x. ✓

  STEP 3: f(a) = f(b).
    f(0) = sin 0 = 0.
    f(2π) = sin 2π = 0.
    So f(0) = f(2π) = 0. ✓

    Rolle's Theorem applies.

  STEP 4: Solve f'(c) = 0.
    f'(x) = cos x.
    cos c = 0  ⇒  c = π/2 + kπ for integers k.
    Within (0, 2π): c = π/2 and c = 3π/2.

  STEP 5: Check c ∈ (0, 2π).
    0 < π/2 < 2π and 0 < 3π/2 < 2π. Both valid. ✓

  STEP 6: Interpret.
    The tangent is horizontal at the peak (π/2, 1) and at the trough
    (3π/2, −1). The function oscillates once up and once down between the
    two equal-height endpoints, producing two interior horizontal tangents.

  STRUCTURAL NOTE: This example shows clearly that Rolle's Theorem
  guarantees existence, not uniqueness. The number of horizontal tangents
  depends on how many times the function "turns" and for sin x on [0, 2π],
  there are exactly two turns.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 5 f(x) = √(4 − x²) ON [−2, 2] (SEMICIRCLE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A radical example the upper semicircle of radius 2.

  STEP 1: Continuity.
    f(x) = √(4 − x²) is defined for 4 − x² ≥ 0, i.e., x ∈ [−2, 2].
    It is continuous on its domain [−2, 2]. ✓

  STEP 2: Differentiability.
    f'(x) = (−x)/√(4 − x²) = −x/(2√(4 − x²)) · 2 = −x/√(4 − x²).
    This is defined for all x ∈ (−2, 2), i.e., at every interior point.
    (At x = ±2, the derivative is infinite; but Rolle only requires
    differentiability on the open interval (a, b) = (−2, 2).) ✓

  STEP 3: f(a) = f(b).
    f(−2) = √(4 − 4) = 0.
    f(2) = √(4 − 4) = 0.
    So f(−2) = f(2) = 0. ✓

    Rolle's Theorem applies.

  STEP 4: Solve f'(c) = 0.
    −c/√(4 − c²) = 0  ⇒  c = 0 (the numerator must be zero).

  STEP 5: Check c ∈ (−2, 2).
    −2 < 0 < 2. ✓

  STEP 6: Interpret.
    The upper semicircle of radius 2 has a horizontal tangent at its highest
    point (0, 2). This matches the geometry perfectly.

  STRUCTURAL NOTE: The endpoints ±2 are NOT differentiable (the tangent is
  vertical there), but Rolle only requires differentiability on the open
  interval (−2, 2). This illustrates why the theorem uses [a, b] for
  continuity but (a, b) for differentiability.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 6 f(x) = x + 1/x ON [1/2, 2]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A rational function example.

  STEP 1: Continuity.
    f(x) = x + 1/x is undefined at x = 0. Since 0 ∉ [1/2, 2], f is
    continuous on [1/2, 2]. ✓

  STEP 2: Differentiability.
    f'(x) = 1 − 1/x² is defined for all x ≠ 0, hence on (1/2, 2). ✓

  STEP 3: f(a) = f(b).
    f(1/2) = 1/2 + 2 = 5/2.
    f(2) = 2 + 1/2 = 5/2.
    So f(1/2) = f(2) = 5/2. ✓

    Rolle's Theorem applies.

  STEP 4: Solve f'(c) = 0.
    1 − 1/c² = 0  ⇒  c² = 1  ⇒  c = 1 or c = −1.

  STEP 5: Filter to c ∈ (1/2, 2).
    c = 1 is in (1/2, 2). ✓
    c = −1 is outside (1/2, 2); discard. ✗

  STEP 6: Interpret.
    The graph has a local minimum at x = 1 (this is the "AM-GM" minimum:
    x + 1/x ≥ 2 for x > 0, with equality at x = 1). The horizontal tangent
    at (1, 2) is the interior turning point. The endpoints (1/2, 5/2) and
    (2, 5/2) are at equal height.

  STRUCTURAL NOTE: The derivative produced two roots, but only one is
  interior. Filtering is essential Rolle's Theorem guarantees c ∈ (a, b),
  so solutions outside the interval are extraneous to the theorem's
  conclusion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 7 CONSTANT FUNCTION (INFINITELY MANY VALUES OF c)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An example where the Rolle point is not unique at all.

  THE FUNCTION: f(x) = K (constant) on any [a, b].

  STEP 1: Continuity.
    A constant function is continuous everywhere. ✓

  STEP 2: Differentiability.
    A constant function is differentiable everywhere, with f'(x) = 0. ✓

  STEP 3: f(a) = f(b).
    f(a) = K and f(b) = K, so f(a) = f(b). ✓

    Rolle's Theorem applies.

  STEP 4: Solve f'(c) = 0.
    f'(x) = 0 for every x ∈ (a, b). So EVERY c ∈ (a, b) satisfies
    f'(c) = 0. ✓

  STEP 5: There are infinitely many values of c. ✓

  STEP 6: Interpret.
    The graph is a horizontal line. The tangent is horizontal everywhere.
    Every interior point is a "horizontal tangent point."

  STRUCTURAL NOTE: Rolle's Theorem says "at least one c." For a constant
  function, every c works. This case is important because it is the trivial
  case in the proof: if f is constant, the conclusion is immediate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. FAILURE MODE 1 DISCONTINUITY: f(x) = 1/x ON [−1, 1]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The first failure mode: the function is not continuous on the closed interval.

  THE FUNCTION: f(x) = 1/x on [−1, 1].

  CHECK CONTINUITY:
    f is undefined at x = 0. Therefore f is NOT continuous on [−1, 1]. ✗

  CHECK f(a) = f(b):
    f(−1) = 1/(−1) = −1.
    f(1) = 1/1 = 1.
    These are not equal either (−1 ≠ 1). ✗

  CHECK DIFFERENTIABILITY:
    f'(x) = −1/x², defined for all x ≠ 0, so f is differentiable on
    (−1, 0) ∪ (0, 1), but NOT on the whole (−1, 1). Technically the
    differentiability hypothesis fails too, but the continuity failure is
    the more fundamental one.

  CONCLUSION:
    Rolle's Theorem does not apply. And indeed, there is no c with
    f'(c) = 0, because f'(x) = −1/x² < 0 for all x ≠ 0 the derivative
    is never zero.

  LESSON: The continuity condition cannot be checked only "in spirit." The
  function must be continuous at every point of [a, b], including every
  interior point. A single point of discontinuity (here, x = 0) is enough
  to invalidate the theorem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. FAILURE MODE 2 NON-DIFFERENTIABILITY: f(x) = |x| ON [−1, 1]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The second failure mode: the function has a corner inside the interval.

  THE FUNCTION: f(x) = |x| on [−1, 1].

  CHECK CONTINUITY:
    |x| is continuous everywhere, including on [−1, 1]. ✓

  CHECK f(a) = f(b):
    f(−1) = |−1| = 1.
    f(1) = |1| = 1.
    These are equal. ✓

  CHECK DIFFERENTIABILITY:
    f(x) = |x| is NOT differentiable at x = 0 (sharp corner). Since
    0 ∈ (−1, 1), f is not differentiable on the whole open interval. ✗

  CONCLUSION:
    Rolle's Theorem does not apply. And indeed, there is no c with
    f'(c) = 0: f'(x) = −1 for x < 0 and f'(x) = +1 for x > 0; the
    derivative is never zero.

  LESSON: The differentiability condition cannot be checked only "in spirit."
  The function must be differentiable at every point of (a, b). A single
  corner (here, x = 0) is enough to invalidate the theorem. This example is
  the classic illustration of why differentiability is required.

  CONTRAST WITH THE POSITIVE RESULT:

    f(x) = |x| on [−1, 1] fails Rolle. But f(x) = x² on [−1, 1] succeeds
    (it's differentiable at every point, and its derivative 2x vanishes
    at x = 0). The difference is the corner.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. FAILURE MODE 3 UNEQUAL ENDPOINTS: f(x) = x² ON [0, 1]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The third failure mode: the endpoint values are not equal.

  THE FUNCTION: f(x) = x² on [0, 1].

  CHECK CONTINUITY:
    Polynomial ⇒ continuous on [0, 1]. ✓

  CHECK DIFFERENTIABILITY:
    Polynomial ⇒ differentiable on (0, 1). ✓

  CHECK f(a) = f(b):
    f(0) = 0.
    f(1) = 1.
    These are not equal (0 ≠ 1). ✗

  CONCLUSION:
    Rolle's Theorem does not apply. And indeed, there is no c ∈ (0, 1) with
    f'(c) = 0: f'(x) = 2x, which is zero only at x = 0 an ENDPOINT, not
    an interior point.

  LESSON: The equal-endpoint condition cannot be relaxed. Without it, the
  function can be strictly monotone over [a, b], so the derivative never
  has to vanish in the interior.

  A SUBTLE CONTRAST f(x) = x³ ON [−1, 1]:

    Here f(−1) = −1 and f(1) = 1, so f(a) ≠ f(b) Rolle does not apply.
    Yet f'(0) = 3(0)² = 0 DOES happen! The function has a horizontal tangent
    at x = 0 even though the endpoints are unequal.

    This shows that the endpoint condition is SUFFICIENT for Rolle's
    conclusion but not NECESSARY. Rolle's Theorem guarantees existence
    when the condition holds; it does not claim that the condition is
    required for f'(c) = 0 to occur. (It is required for the THEOREM to
    apply, not for the CONCLUSION to happen to be true.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. ROLLE'S THEOREM AS THE KEY STEP TO THE MEAN VALUE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The historical and logical role of Rolle's Theorem is to prove the Mean Value Theorem. The proof is worth seeing.

  THE AUXILIARY FUNCTION:

    Given f satisfying the MVT hypotheses (continuous on [a, b],
    differentiable on (a, b)), define:

      g(x) = f(x) − f(a) − [(f(b) − f(a))/(b − a)](x − a).

  INTERPRETATION:

    g(x) is the vertical distance between f(x) and the secant line through
    (a, f(a)) and (b, f(b)). It measures how far the graph "lifts off" or
    "dips below" the secant.

  VERIFY ROLLE'S HYPOTHESES FOR g:

    • Continuity on [a, b]: g is the sum of a continuous function f and a
      linear function; both are continuous on [a, b]. ✓

    • Differentiability on (a, b): g'(x) = f'(x) − (f(b) − f(a))/(b − a),
      which exists everywhere f'(x) exists. ✓

    • Equal endpoints: 
        g(a) = f(a) − f(a) − 0 = 0.
        g(b) = f(b) − f(a) − [(f(b) − f(a))/(b − a)](b − a)
             = f(b) − f(a) − (f(b) − f(a)) = 0.
      So g(a) = g(b) = 0. ✓

  APPLY ROLLE:

    Rolle's Theorem guarantees a c ∈ (a, b) with g'(c) = 0. Compute:

      g'(c) = f'(c) − (f(b) − f(a))/(b − a) = 0,

    so

      f'(c) = (f(b) − f(a))/(b − a).

    This is exactly the MVT.

  THE LOGICAL STRUCTURE:

    Rolle's Theorem  →  Mean Value Theorem  →  Fundamental Theorem of
    Calculus, Taylor's Theorem, l'Hôpital's Rule, and all error bounds.

  THE TAKEAWAY:

    Rolle's Theorem is not merely a warm-up to the MVT it is the ENGINE
    of the proof. By "tilting" the function g to have equal endpoints, we
    convert the MVT into Rolle's Theorem. This is a standard technique in
    analysis: reduce a new theorem to a known one by a clever change of
    variables.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE SYSTEMATIC PROCEDURE FOR SOLVING ROLLE PROBLEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every "verify Rolle's Theorem and find c" problem follows the same six-step procedure.

  STEP 1 CHECK CONTINUITY ON [a, b].
    Polynomials, sin, cos, exponentials are continuous everywhere. Rational
    functions need the denominator to be nonzero on [a, b]. Radicals need the
    radicand to be nonnegative. Absolute values are continuous.

  STEP 2 CHECK DIFFERENTIABILITY ON (a, b).
    Polynomials, sin, cos, exponentials are differentiable everywhere.
    Rationals are differentiable where defined. Radicals √x are differentiable
    for x > 0. Absolute values are not differentiable at the corner. Piecewise
    functions may not be differentiable at the join.

  STEP 3 CHECK f(a) = f(b).
    Compute f(a) and f(b) explicitly. Set them equal. If they are not equal,
    Rolle's Theorem does not apply (though the MVT might that's a separate
    theorem).

  STEP 4 DIFFERENTIATE.
    Compute f'(x). Simplify.

  STEP 5 SET f'(c) = 0 AND SOLVE.
    Solve f'(c) = 0 for c. If the equation has multiple roots (from a square,
    a periodic function, or a polynomial), keep all of them.

  STEP 6 FILTER TO c ∈ (a, b) AND INTERPRET.
    Keep only solutions that lie strictly between a and b. State that these
    are the points where the tangent is horizontal, and interpret the result
    (local max, local min, inflection, etc.) as appropriate.

  A NOTE ON PROBLEM VARIATIONS:

    • "Verify Rolle's Theorem applies and find c": use all six steps.

    • "Does Rolle's Theorem apply? If so, find c": steps 1–3 may show that it
      does not apply (as with 1/x or |x|); in that case, explain which
      hypothesis fails and why the conclusion need not hold.

    • "Show there exists c with f'(c) = 0" (existence-only): verify the three
      hypotheses; the conclusion follows from the theorem. You need not
      solve for c.

    • "Find all values of c": after step 5, verify EVERY solution is in
      (a, b); report all of them.

    • "Use Rolle's Theorem to show that the equation f'(x) = 0 has at least
      one root in (a, b)": this is equivalent to showing Rolle's hypotheses
      for some f whose derivative is the given expression. Often f is
      constructed from the problem's data.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. APPLICATIONS AND COROLLARIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rolle's Theorem is used constantly as a tool for proving other results.

  COROLLARY 1: f' = 0 ⇒ f is constant.

    If f is differentiable on an interval and f'(x) = 0 for all x in that
    interval, then f is constant on the interval.

    Proof sketch: take any a < b in the interval. Apply Rolle (or MVT) to
    [a, b]; get f'(c) = 0 = (f(b) − f(a))/(b − a), so f(b) = f(a). Since
    a, b were arbitrary, f is constant.

    This corollary is used to prove identities: e.g., to show
    sin²x + cos²x = 1, differentiate the left side and get 0; the expression
    is therefore constant; evaluate at x = 0 to get 1.

  COROLLARY 2: f' = g' ⇒ f − g is constant.

    If f and g are differentiable on an interval and f'(x) = g'(x) for all
    x, then f − g is constant. (Apply Corollary 1 to f − g.)

  COROLLARY 3: f' > 0 ⇒ f is strictly increasing.

    If f'(x) > 0 on an interval, then f is strictly increasing there.

    Proof sketch: for a < b, MVT gives f(b) − f(a) = f'(c)(b − a) for some
    c ∈ (a, b). Since f'(c) > 0 and b − a > 0, f(b) − f(a) > 0, i.e.,
    f(b) > f(a). (The Rolle-based version works similarly with sign
    analysis.)

  COROLLARY 4: roots of a function and its derivative interlace.

    If f is differentiable on [a, b] with f(a) = f(b) = 0 (so a and b are
    roots of f), then there is a root of f' in (a, b). Rolle's Theorem
    applied to [a, b] gives the result directly.

    More generally, between any two consecutive roots of a differentiable
    function, there is a root of its derivative. This is used in root
    counting: a cubic can have at most 3 real roots (since its derivative
    can have at most 2 roots and Rolle forces one root of f' between each
    pair of roots of f).

  COROLLARY 5: uniqueness of antiderivatives up to a constant.

    If F' = f and G' = f on an interval, then F − G is constant. (Apply
    Corollary 2.) This is what makes the "+C" in integration well-defined.

  APPLICATION: counting roots.

    To show that a polynomial of degree n has at most n real roots, use the
    fact that between any two roots of f there is a root of f'. Iterate this:
    between any two roots of f' there is a root of f''; etc. A polynomial of
    degree n has a derivative of degree n − 1, which has at most n − 1 real
    roots; so f has at most n real roots. This is the standard Rolle-based
    argument for the Fundamental Theorem of Algebra (real version).

  APPLICATION: proving inequalities.

    Rolle's Theorem can be used to prove inequalities by contradiction.
    Suppose you want to show g(x) > 0 on (a, b) but you know g(a) = g(b) = 0.
    If g(x₀) ≤ 0 for some interior x₀, then g has an interior minimum at x₀
    with g'(x₀) = 0 (by Rolle/Fermat). If you can show g'(x) is never zero
    in (a, b), you get a contradiction.

  APPLICATION: existence of a point where f' = λ.

    The MVT (and hence Rolle) is used to show that for any λ between the
    average slope and the endpoint derivatives, there exists c with
    f'(c) = λ. (This is the Darboux property of derivatives.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rolle's Theorem is simple enough that most errors are procedural, not conceptual. But the procedural errors are common and costly.

  MISTAKE 1: Checking only f(a) = f(b).
    The equal-endpoint condition is necessary but not sufficient. The function
    must ALSO be continuous on [a, b] AND differentiable on (a, b). Skipping
    these checks is the #1 source of incorrect applications.

  MISTAKE 2: Including endpoints in the answer.
    Rolle's Theorem guarantees c ∈ (a, b), strictly interior. If your
    solution gives c = a or c = b, it is not a valid Rolle point. Reject it
    (or check whether it's a solution to f'(c) = 0 that happens to be at
    an endpoint which is irrelevant to the theorem).

  MISTAKE 3: Assuming c is unique.
    The theorem says "at least one c." There may be one, several, or
    infinitely many. For f(x) = sin x on [0, 2π], both π/2 and 3π/2 are
    valid Rolle points. For a constant function, every c ∈ (a, b) is valid.

  MISTAKE 4: Assuming f'(c) = 0 implies Rolle applies.
    A function can have a horizontal tangent without satisfying Rolle's
    hypotheses. For example, f(x) = x³ on [−1, 1] has f'(0) = 0, but
    f(−1) ≠ f(1), so Rolle does not apply. The theorem is about guaranteeing
    existence given the hypotheses, not about characterizing all functions
    with a horizontal tangent.

  MISTAKE 5: Forgetting to check differentiability on the OPEN interval,
    not the closed interval.

    Rolle requires differentiability on (a, b), NOT on [a, b]. The endpoints
    need not be differentiable. For example, f(x) = √(4 − x²) on [−2, 2] is
    not differentiable at ±2, but Rolle still applies because it is
    differentiable on the open interval (−2, 2).

  MISTAKE 6: Applying Rolle when f(a) ≠ f(b).
    The equal-endpoint condition is essential. f(x) = x² on [0, 1] is
    continuous and differentiable, but f(0) ≠ f(1), so Rolle does not
    apply and indeed f'(x) = 2x is zero only at the endpoint x = 0.

  MISTAKE 7: Not filtering solutions to (a, b).
    When f'(c) = 0 has multiple roots (e.g., c² = 4 gives c = ±2), keep only
    those in (a, b). Reporting both when one is outside the interval is
    incorrect.

  MISTAKE 8: Confusing Rolle's Theorem with the Mean Value Theorem.
    Rolle requires f(a) = f(b) and concludes f'(c) = 0. The MVT does not
    require f(a) = f(b) and concludes f'(c) = average slope. Rolle is the
    special case of MVT when the secant is horizontal. Applying the wrong
    formula is a common error.

  MISTAKE 9: Assuming c is the midpoint.
    For symmetric quadratics, c is the midpoint. But for cubics, trig
    functions, and general functions, c is NOT the midpoint. For
    f(x) = x³ − x on [−1, 1], the Rolle points are ±1/√3 ≈ ±0.577, not the
    midpoint 0.

  MISTAKE 10: Forgetting the differentiability condition for piecewise
    functions.

    A piecewise function may be continuous at the join but not differentiable
    there. For Rolle to apply, it must be differentiable at every interior
    point, including the join. This is a common source of errors in
    piecewise-function problems.

  MISTAKE 11: Misinterpreting the theorem as a location result.
    Rolle's Theorem does not tell you WHERE c is; it tells you that c EXISTS.
    For existence-only problems, you do not need to solve f'(c) = 0; you
    only need to verify the hypotheses. For location problems, the theorem
    tells you c is somewhere in (a, b), and then you solve for it.

  MISTAKE 12: For a constant function, claiming "no c exists" because f'
    is identically zero.

    If f is constant on [a, b], then f'(x) = 0 for EVERY x ∈ (a, b), so
    EVERY c works. The theorem's conclusion is satisfied there are
    infinitely many valid c. A common slip is to confuse "f' ≡ 0" with
    "f' = 0 has no solutions."

  MISTAKE 13: Applying Rolle to functions with vertical asymptotes in the
    interval.

    f(x) = tan x on [0, π] is not continuous at x = π/2, so Rolle cannot be
    applied. Even though f(0) = f(π) = 0, the interior discontinuity
    invalidates the theorem.

  MISTAKE 14: Forgetting to verify continuity and differentiability BEFORE
    finding f' and solving.

    In a well-written solution, the order is: check hypotheses → solve for c
    → filter to (a, b) → interpret. Solving for c before verifying the
    hypotheses may produce extraneous or meaningless results if the theorem
    does not actually apply. (This is a matter of exposition and rigor, not
    a logical error per se but it's the standard practice.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE THEOREM
    f continuous on [a, b] AND f differentiable on (a, b) AND f(a) = f(b)
      ⇒ ∃ c ∈ (a, b) with f'(c) = 0.

  THE FORMULA
    f(a) = f(b)  ⇒  ∃ c ∈ (a, b) : f'(c) = 0.

  THE INTERPRETATION
    Same height at both ends  +  smooth path  ⇒  somewhere flat in between.

  THE HYPOTHESES (all three are necessary)
    (1) Continuity on the closed interval [a, b].
    (2) Differentiability on the open interval (a, b).
    (3) Equal endpoint values f(a) = f(b).
    Removing any one allows the conclusion to fail.

  THE LOCATION OF c
    Strictly interior: a < c < b. Never an endpoint.

  THE NUMBER OF c
    At least one. May be one, several, or infinitely many. The theorem
    does not assert uniqueness.

  c IS NOT NECESSARILY THE MIDPOINT
    True for symmetric quadratics; false in general.

  FAILURE MODES
    Continuity fails:        f(x) = 1/x on [−1, 1] (undefined at 0).
    Differentiability fails: f(x) = |x| on [−1, 1] (corner at 0).
    Endpoints unequal:       f(x) = x² on [0, 1] (f(0) ≠ f(1)).
    Any one failure invalidates the theorem's application.

  RELATIONSHIP TO MVT
    Rolle is the special case of MVT when f(a) = f(b):
      MVT:  f'(c) = (f(b) − f(a))/(b − a).
      Rolle:  f'(c) = 0  (the MVT when the numerator is zero).
    Conversely, MVT is proved FROM Rolle via the auxiliary function
    g(x) = f(x) − f(a) − [(f(b) − f(a))/(b − a)](x − a).

  THE PROOF (via EVT + Fermat)
    If f is constant: f' ≡ 0, done. If not: f(a) = f(b) forces the max or
    min to be attained at an interior c; by Fermat, f'(c) = 0.

  THE SOLUTION PROCEDURE
    1. Check continuity on [a, b].
    2. Check differentiability on (a, b).
    3. Check f(a) = f(b).
    4. Differentiate f'(x).
    5. Solve f'(c) = 0.
    6. Filter to c ∈ (a, b) and interpret.

  KEY COROLLARIES
    • f' = 0 everywhere ⇒ f is constant.
    • f' = g' ⇒ f − g is constant.
    • f' > 0 ⇒ f is increasing.
    • Roots of f interlace with roots of f'.

  WORKED EXAMPLES (summary)
    f(x) = x² − 4x + 3 on [1, 3]:      f(1) = f(3) = 0;  f'(x) = 2x − 4;  c = 2.
    f(x) = x² − 6x + 8 on [2, 4]:      f(2) = f(4) = 0;  f'(x) = 2x − 6;  c = 3.
    f(x) = x³ − x on [−1, 1]:          f(−1) = f(1) = 0; f'(x) = 3x² − 1;  c = ±1/√3 ≈ ±0.577.
    f(x) = sin x on [0, 2π]:           f(0) = f(2π) = 0; f'(x) = cos x;    c = π/2, 3π/2.
    f(x) = √(4 − x²) on [−2, 2]:       f(−2) = f(2) = 0;  f'(x) = −x/√(4−x²); c = 0.
    f(x) = x + 1/x on [1/2, 2]:        f(1/2) = f(2) = 5/2; f'(x) = 1 − 1/x²; c = 1.
    f(x) = K (constant) on [a, b]:     f' ≡ 0; every c ∈ (a, b) works.
    f(x) = |x| on [−1, 1]:             f(−1) = f(1) = 1 but f' DNE at 0 → FAILS.
    f(x) = 1/x on [−1, 1]:             discontinuous at 0 → FAILS.
    f(x) = x² on [0, 1]:               f(0) ≠ f(1) → FAILS (no interior c).
    f(x) = x³ on [−1, 1]:              f(−1) ≠ f(1) but f'(0) = 0 anyway →
                                        shows converse is false.

  COMMON ERRORS
    Only checking f(a) = f(b) must check continuity and differentiability too.
    Including endpoints in the answer c must be strictly interior.
    Assuming c is unique sin x on [0, 2π] gives two values.
    Assuming f'(c) = 0 implies Rolle x³ on [−1, 1] has f'(0) = 0 but f(−1) ≠ f(1).
    Confusing Rolle with MVT Rolle is the special case f(a) = f(b).
    Forgetting to filter multiple roots to (a, b).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Rolle's Theorem connects the values of a function (global, endpoint-based)
  to the values of its derivative (local, point-based). It says: a smooth
  function that starts and ends at the same height must be momentarily flat
  somewhere in between.

The five operational truths:

  1. The three hypotheses are part of the theorem.
       Continuity on [a, b], differentiability on (a, b), and f(a) = f(b)
       are not optional decorations. They are what make the conclusion true.
       Each is necessary: 1/x fails continuity, |x| fails differentiability,
       x² on [0, 1] fails equal endpoints. Every failure mode has a concrete
       counterexample.

  2. The point c is interior and not necessarily unique.
       It lies strictly between a and b, never at the endpoints. There may be
       one such point, several, or infinitely many. Rolle's Theorem is an
       existence statement, not a uniqueness statement.

  3. The conclusion is f'(c) = 0 an equation to be solved.
       In practice, this means differentiating f, setting f'(c) = 0, solving
       for c, and filtering to (a, b). For constant functions, every c in
       (a, b) works. For non-constant functions, there may be one, several,
       or (for sin x on [0, 2π], x³ − x on [−1, 1]) multiple values.

  4. Rolle is the special case of the MVT when f(a) = f(b).
       The MVT's conclusion f'(c) = (f(b) − f(a))/(b − a) reduces to f'(c) = 0
       exactly when the numerator vanishes, i.e., when f(a) = f(b). Rolle is
       not a separate theorem it is the MVT with one extra hypothesis.

  5. Rolle is the engine of the MVT and hence of the rest of calculus.
       The standard proof of the MVT constructs the auxiliary function
       g(x) = f(x) − f(a) − [(f(b) − f(a))/(b − a)](x − a), which has equal
       endpoints, and applies Rolle to g. Through this proof, Rolle becomes
       the foundation of the MVT, which in turn is the foundation of the
       Fundamental Theorem of Calculus, Taylor's Theorem, l'Hôpital's Rule,
       and the corollaries (f' = 0 ⇒ constant, f' > 0 ⇒ increasing, etc.)
       that make the derivative a useful global tool.

The connection to the rest of calculus:

  The chain of implications is:

    Continuity on [a, b] + EVT  →  Fermat's Theorem  →  Rolle's Theorem
    →  Mean Value Theorem  →  Fundamental Theorem of Calculus
    →  Taylor's Theorem  →  l'Hôpital's Rule  →  all of differential
    calculus.

  Rolle's Theorem is the pivotal link in this chain. It is the simplest
  "mean-value" theorem the case where the mean value happens to be zero
 and yet it contains, in miniature, the entire structural content of the
  theory. Every "there exists a point where..." result in calculus ultimately
  traces back to the fact that a smooth function returning to its starting
  height must have a horizontal tangent somewhere.

  The single most important formula:
    [f continuous on [a, b]] ∧ [f differentiable on (a, b)] ∧ [f(a) = f(b)]
      ⇒  ∃ c ∈ (a, b) : f'(c) = 0.

  The single most important discipline:
    Check all three hypotheses continuity, differentiability, equal
    endpoints BEFORE solving. Then differentiate, solve f'(c) = 0, filter
    to (a, b), and interpret. Every Rolle problem reduces to this sequence,
    and every common error is a failure to follow one of these steps.
  `,
  examples: [
    "f(x) = x² − 4x + 3 on [1, 3]: polynomial; f(1) = f(3) = 0; f'(x) = 2x − 4; 2c − 4 = 0 → c = 2 ∈ (1, 3)",
    "f(x) = x² − 6x + 8 on [2, 4]: polynomial; f(2) = f(4) = 0; f'(x) = 2x − 6; 2c − 6 = 0 → c = 3 ∈ (2, 4)",
    "f(x) = x³ − x on [−1, 1]: polynomial; f(−1) = f(1) = 0; f'(x) = 3x² − 1; 3c² − 1 = 0 → c = ±1/√3 ≈ ±0.577, both in (−1, 1) TWO values of c",
    "f(x) = sin x on [0, 2π]: f(0) = f(2π) = 0; f'(x) = cos x; cos c = 0 → c = π/2 or 3π/2 TWO values of c",
    "f(x) = cos x on [−π/2, π/2]: f(−π/2) = f(π/2) = 0; f'(x) = −sin x; −sin c = 0 → c = 0 ∈ (−π/2, π/2)",
    "f(x) = √(4 − x²) on [−2, 2]: upper semicircle; f(±2) = 0; f'(x) = −x/√(4 − x²); −c/√(4 − c²) = 0 → c = 0 ∈ (−2, 2)",
    "f(x) = x + 1/x on [1/2, 2]: f(1/2) = f(2) = 5/2; f'(x) = 1 − 1/x²; 1 − 1/c² = 0 → c = 1 (only, since c = −1 is outside) ∈ (1/2, 2)",
    "f(x) = K (constant) on [a, b]: f(a) = f(b) = K; f'(x) = 0 everywhere; EVERY c ∈ (a, b) works infinitely many values",
    "f(x) = |x| on [−1, 1]: f(−1) = f(1) = 1, continuous, but NOT differentiable at x = 0 (corner); Rolle does NOT apply; f'(x) = ±1 never 0",
    "f(x) = 1/x on [−1, 1]: undefined at x = 0 so NOT continuous on [−1, 1]; Rolle does NOT apply; f'(x) = −1/x² < 0 everywhere it exists, never 0",
    "f(x) = x² on [0, 1]: f(0) = 0, f(1) = 1, so f(0) ≠ f(1); Rolle does NOT apply; f'(x) = 2x = 0 only at x = 0 (an endpoint) no interior c",
    "f(x) = x³ on [−1, 1]: f(−1) = −1, f(1) = 1, so f(−1) ≠ f(1); Rolle does NOT apply but f'(0) = 0 happens anyway, showing the converse is false",
    "f(x) = tan x on [0, π]: NOT continuous at x = π/2 (vertical asymptote); Rolle does NOT apply",
    "f(x) = x^(2/3) on [−1, 1]: continuous, f(−1) = f(1) = 1, but NOT differentiable at x = 0 (cusp, vertical tangent); Rolle does NOT apply",
    "Proof via EVT + Fermat: if f constant, f' ≡ 0 done; if not, f(a) = f(b) forces max or min to be attained at interior c; by Fermat, f'(c) = 0",
    "Rolle as special case of MVT: MVT says f'(c) = (f(b)−f(a))/(b−a); with f(a) = f(b), RHS = 0, so f'(c) = 0",
    "MVT proved via Rolle: define g(x) = f(x) − f(a) − [(f(b)−f(a))/(b−a)](x − a); g(a) = g(b) = 0; Rolle gives g'(c) = 0 → f'(c) = average slope",
    "Corollary: if f'(x) = 0 for all x in an interval, then f is constant there (proof: f(b) − f(a) = f'(c)(b − a) = 0)",
    "Corollary: if f'(x) = g'(x) for all x, then f − g is constant (apply the previous corollary to f − g)",
    "Corollary: if f'(x) > 0 on an interval, then f is strictly increasing there (proof: for b > a, f(b) − f(a) = f'(c)(b − a) > 0)",
    "Root-counting: between any two real roots of a differentiable function, there is a root of its derivative (apply Rolle to the subinterval between the roots)",
    "Common error: only checking f(a) = f(b) must also verify continuity on [a, b] and differentiability on (a, b)",
    "Common error: including endpoints in the answer c must be in (a, b), strictly interior, never c = a or c = b",
    "Common error: assuming c is unique sin x on [0, 2π] gives c = π/2 and 3π/2; x³ − x on [−1, 1] gives c = ±1/√3",
    "Common error: assuming f'(c) = 0 implies Rolle applies x³ on [−1, 1] has f'(0) = 0 but f(−1) ≠ f(1), so Rolle does not apply",
    "Common error: applying Rolle to |x| on [−1, 1] because 'f(−1) = f(1) and it's continuous' differentiability is also required",
    "Common error: confusing Rolle (concludes f'(c) = 0) with MVT (concludes f'(c) = average slope) Rolle is the special case when endpoints are equal",
    "Common error: forgetting to verify c ∈ (a, b) after solving solutions outside the interval are extraneous",
    "Common error: assuming c is the midpoint true for symmetric quadratics only; for x³ − x on [−1, 1], c = ±1/√3, not the midpoint 0",
    "Motion interpretation: a car that returns to its starting point (net displacement 0) must have had velocity 0 at some instant",
    "The Big Idea: Rolle connects endpoint values (global) to derivative values (local); it is the seed of the MVT and hence of the FTC, Taylor, l'Hôpital, and all error bounds",
    "Rolle vs MVT quick comparison: Rolle requires f(a) = f(b) and concludes f'(c) = 0; MVT has no endpoint restriction and concludes f'(c) = average slope",
  ],
};

export default topic;