// filename: fundamental-theorem-of-calculus-calculus.ts

const topic = {
  id: "fundamental-theorem-of-calculus-calculus",
  title: "Fundamental Theorem of Calculus A Calculus Perspective",
  summary:
    "The Fundamental Theorem of Calculus (FTC) links the two branches of calculus by making differentiation and integration inverse operations. Part 1 states that the accumulation function F(x) = ∫ from a to x f(t) dt is differentiable with F'(x) = f(x). Part 2 states that ∫ from a to b f(x) dx = F(b) − F(a) for any antiderivative F. Together they convert the limit of Riemann sums into an endpoint difference, making every definite integral computable by antidifferentiation, and they justify the net-change theorem, the area interpretation of the integral, the integration-by-substitution rule, and the entire solution theory of elementary differential equations. This treatment develops both parts, their proofs, the dummy-variable convention, the chain-rule and Leibniz extensions for variable limits, the continuity hypotheses, the applications (area, displacement, work, net change), the standard pitfalls, and the structural role of the FTC as the bridge between differential and integral calculus.",
  details: `
The Fundamental Theorem of Calculus (FTC) is the central theorem of single-variable calculus. It says that the two operations that define the subject differentiation (rates of change) and integration (accumulation) are inverse to one another. This is not merely an analogy: it is a precise, two-part theorem, and every computational technique in integral calculus rests on it.

  • FTC Part 1:  F(x) = ∫ from a to x f(t) dt  ⇒  F'(x) = f(x).
  • FTC Part 2:  ∫ from a to b f(x) dx = F(b) − F(a),   where F' = f.
  • Payoff:      the limit of Riemann sums becomes an endpoint difference;
                 every definite integral becomes an antidifferentiation;
                 accumulation and rate of change become inverse operations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHY "FUNDAMENTAL" THE BRIDGE BETWEEN TWO BRANCHES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Differential calculus is about rates of change:

  • Tangent slopes, derivatives, velocities, marginal quantities.

Integral calculus is about accumulation:

  • Areas, total change, accumulated quantity, Riemann sums.

Before the FTC, these were studied by different techniques. Areas were computed by exhaustion (Archimedes) or by limits of sums; rates of change were computed by tangent-slope arguments. The FTC unifies them:

  Rate of change of the accumulation of f  =  f itself.

Equivalently:

  Accumulation of the rate of change of F  =  net change in F.

These two statements are the two parts of the theorem, and they are precisely the two directions of the inverse relationship between differentiation and integration.

The word "fundamental" is not hyperbole. Without the FTC:

  • Every definite integral would require computing a limit of Riemann sums.
  • There would be no systematic connection between antiderivatives and areas.
  • Differential equations would have no general solution method based on
    antidifferentiation.

With the FTC, the entire computational apparatus of integral calculus becomes available: reverse power rule, substitution, integration by parts, partial fractions, trigonometric integrals, and every table entry in every calculus textbook. All of it is built on the FTC.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FTC PART 1 THE ACCUMULATION FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Statement:

  Let f be continuous on an interval containing a. Define

    F(x) = ∫ from a to x f(t) dt.

  Then F is differentiable on that interval, and

    F'(x) = f(x).

The function F is called the *accumulation function*: it returns the signed area under f from a to x. Part 1 says the derivative of this accumulated area is the height of the curve at the current upper limit x.

Geometric interpretation:

  • F(x) is the area under f from a to x.
  • When x increases by a small amount dx, the added area is approximately
    a thin vertical strip of height f(x) and width dx.
  • The added area is f(x) dx, so the rate of change of the area is f(x).
  • Hence F'(x) = f(x).

This is the content of Part 1 in one sentence: *the rate at which accumulated area grows is the height of the curve at the leading edge*.

The hypothesis "f is continuous" matters:

  • If f has a jump at x, the accumulation function can fail to be differentiable there.
  • If f is unbounded near x, the accumulation function can fail to be continuous there.
  • Continuity ensures that F is differentiable and F'(x) = f(x) exactly.

The proof idea (from the definition of the derivative and the properties of the definite integral):

  F'(x) = lim(h→0) [F(x + h) − F(x)] / h
        = lim(h→0) [∫ from a to x+h f − ∫ from a to x f] / h
        = lim(h→0) [∫ from x to x+h f] / h
        = lim(h→0) [f(cₕ) · h] / h     (Mean Value Theorem for Integrals, with cₕ between x and x + h)
        = lim(h→0) f(cₕ)
        = f(x)                          (continuity of f).

The Mean Value Theorem for Integrals is the key step: it says that the average value of f on [x, x + h] is achieved at some cₕ in that interval, so ∫ from x to x+h f = f(cₕ) h. As h → 0, cₕ → x, and continuity gives f(cₕ) → f(x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. EXAMPLES OF FTC PART 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The theorem lets us differentiate accumulation functions without evaluating the integral:

  d/dx ∫ from 0 to x t² dt = x².

  d/dx ∫ from 2 to x (3t² + 4) dt = 3x² + 4.

  d/dx ∫ from −1 to x sin(t) dt = sin x.

  d/dx ∫ from 0 to x e^(−t²) dt = e^(−x²).
  (This is the key example where the antiderivative has no elementary closed form
  the FTC still gives the derivative, because no antiderivative is needed.)

  d/dx ∫ from 0 to x √(1 + t³) dt = √(1 + x³).

The lower limit of integration does not affect the derivative, because the derivative of a constant is zero. Only the upper limit, which is the variable, contributes.

The dummy variable:

  The variable t inside the integral is a placeholder. It can be renamed:

    ∫ from a to x f(t) dt = ∫ from a to x f(u) du = ∫ from a to x f(z) dz.

  The result is a function of x only. The dummy variable must be different from
  the upper limit x (otherwise the notation would be ambiguous), but it can be
  any other letter. In the derivative formula, the dummy variable disappears:

    d/dx ∫ from a to x f(t) dt = f(x).

  The x on the right is the upper limit, not the dummy variable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FTC PART 2 THE EVALUATION THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Statement:

  Let f be continuous on [a, b], and let F be any antiderivative of f on [a, b]
  (so F'(x) = f(x) for x in [a, b]). Then

    ∫ from a to b f(x) dx = F(b) − F(a).

This is the evaluation theorem: the definite integral is the net change in any antiderivative between the endpoints.

Bracket notation:

  [F(x)] from a to b = F(b) − F(a).

The order is upper-limit value minus lower-limit value.

Why the constant of integration cancels:

  If F is an antiderivative, so is F + C. Then

    (F + C)(b) − (F + C)(a) = F(b) + C − F(a) − C = F(b) − F(a).

  The constant cancels in the subtraction. Therefore any antiderivative gives
  the same definite integral, and the +C is omitted in definite-integral
  computations.

The proof from Part 1:

  Define A(x) = ∫ from a to x f(t) dt. By Part 1, A'(x) = f(x), so A is an
  antiderivative of f. If F is any antiderivative of f, then A and F differ by
  a constant: A(x) = F(x) + K for some constant K. Evaluating:

    A(b) − A(a) = [F(b) + K] − [F(a) + K] = F(b) − F(a).

  But A(b) = ∫ from a to b f and A(a) = ∫ from a to a f = 0. So

    ∫ from a to b f = F(b) − F(a).

This is the derivation of Part 2 from Part 1. Part 1 is the structural statement (the accumulation function is an antiderivative); Part 2 is the computational consequence (any antiderivative evaluates the definite integral).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. EXAMPLES OF FTC PART 2
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ∫ from 1 to 4 x² dx = [x³/3] from 1 to 4 = 64/3 − 1/3 = 63/3 = 21.

  ∫ from 0 to 3 (2x + 3) dx = [x² + 3x] from 0 to 3 = (9 + 9) − 0 = 18.

  ∫ from 0 to 2 x² dx = [x³/3] from 0 to 2 = 8/3 − 0 = 8/3.

  ∫ from 1 to e (1/x) dx = [ln|x|] from 1 to e = ln e − ln 1 = 1.

  ∫ from 0 to π/2 cos x dx = [sin x] from 0 to π/2 = 1 − 0 = 1.

  ∫ from 0 to 1 e^x dx = [e^x] from 0 to 1 = e − 1.

  ∫ from 0 to 1 1/(1 + x²) dx = [arctan x] from 0 to 1 = π/4 − 0 = π/4.

Each computation is a three-step procedure:

  Step 1 Find an antiderivative F of the integrand.
  Step 2 Evaluate F at the upper limit b and at the lower limit a.
  Step 3 Subtract F(a) from F(b).

The FTC converts a limit of Riemann sums into this three-step algebraic procedure. This is the entire reason integration is computable: every integral reduces to an antidifferentiation plus an endpoint subtraction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE CONNECTION BETWEEN THE TWO PARTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two parts are two directions of the same inverse relationship:

  Part 1 integrate, then differentiate:
    Start with f, form A(x) = ∫ from a to x f, differentiate.
    Result: A'(x) = f(x). Integration followed by differentiation returns f.

  Part 2 differentiate, then integrate:
    Start with F (whose derivative is f), integrate its derivative from a to b.
    Result: ∫ from a to b F'(x) dx = F(b) − F(a). Differentiation followed by
    integration returns the net change in F.

Together:

  d/dx ∫ f = f          (Part 1)
  ∫ F' = F(b) − F(a)    (Part 2)

These are the two halves of the inverse relationship:

  Differentiation undoes integration (Part 1).
  Integration undoes differentiation, up to the net change (Part 2).

Part 1 is the structural theorem (the accumulation function is an antiderivative). Part 2 is the computational theorem (any antiderivative evaluates the integral). Part 1 proves Part 2; Part 2 makes Part 1 computable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. VARIABLE UPPER LIMIT THE CHAIN-RULE EXTENSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the upper limit is a function g(x) rather than x, the derivative picks up an extra factor from the chain rule:

  d/dx ∫ from a to g(x) f(t) dt = f(g(x)) · g'(x).

The inner function g(x) appears in two places:

  • As the argument of f: the integrand is evaluated at the current upper limit.
  • As a factor: the derivative of the upper limit multiplies the result.

Derivation: let u = g(x). Then the accumulation function A(u) = ∫ from a to u f(t) dt satisfies A'(u) = f(u) (Part 1). By the chain rule,

  d/dx A(g(x)) = A'(g(x)) · g'(x) = f(g(x)) · g'(x).

Examples:

  d/dx ∫ from 0 to x² t³ dt = (x²)³ · 2x = 2x⁷.

  d/dx ∫ from 0 to sin x t dt = (sin x) · cos x = sin x cos x.

  d/dx ∫ from 1 to √x cos t dt = cos(√x) · 1/(2√x) = cos(√x)/(2√x).

  d/dx ∫ from 0 to e^x ln t dt = ln(e^x) · e^x = x e^x.

The chain-rule extension is the standard form used in exam problems. Forgetting the g'(x) factor is the most common error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. BOTH LIMITS VARIABLE THE LEIBNIZ RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When both limits are functions of x, the derivative is

  d/dx ∫ from u(x) to v(x) f(t) dt = f(v(x)) · v'(x) − f(u(x)) · u'(x).

The derivation uses the additivity of the integral:

  ∫ from u(x) to v(x) f = ∫ from a to v(x) f − ∫ from a to u(x) f,

  and then differentiates each term with the chain-rule extension:

  d/dx ∫ from a to v(x) f = f(v(x)) v'(x),
  d/dx ∫ from a to u(x) f = f(u(x)) u'(x).

Subtracting gives the Leibniz rule.

Examples:

  H(x) = ∫ from x to x² t² dt.
  H'(x) = (x²)² · 2x − x² · 1 = 2x⁵ − x².

  G(x) = ∫ from sin x to cos x e^t dt.
  G'(x) = e^(cos x) · (−sin x) − e^(sin x) · cos x
       = −sin x · e^(cos x) − cos x · e^(sin x).

  F(x) = ∫ from 0 to x² √(1 + t³) dt.
  F'(x) = √(1 + (x²)³) · 2x = 2x√(1 + x⁶).

The Leibniz rule is the most general form of the FTC derivative statement. The standard Part 1 and the chain-rule extension are special cases (with a fixed lower limit and v(x) = x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. CONTINUITY HYPOTHESES AND THEIR ROLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard FTC requires f continuous:

  • Part 1 requires f continuous so that the accumulation function is
    differentiable and F'(x) = f(x).
  • Part 2 requires f continuous so that the integrand is integrable and the
    antiderivative exists in the standard sense.

Continuity is a *sufficient* condition, not a necessary one. Extensions exist:

  • If f is integrable (in the Riemann sense) and continuous at x, then
    Part 1 holds at that x. (At isolated discontinuities, the accumulation
    function may fail to be differentiable, but the theorem can be salvaged
    by the Lebesgue differentiation theorem.)
  • If f has a finite number of jump discontinuities, the integral can be
    computed piecewise, and Part 2 holds on each continuous piece.

In an elementary calculus course, the functions encountered polynomials, rationals on their domains, exponentials, logarithms, trigonometric and inverse trigonometric functions are continuous on their domains, so the FTC applies without modification.

When continuity fails, the standard FTC may still apply piecewise, or may fail. The following example illustrates the subtlety:

  f(t) = { 0, t < 0 ; 1, t ≥ 0 }  (Heaviside step function)

  A(x) = ∫ from −1 to x f(t) dt:
    for x < 0: A(x) = 0;
    for x ≥ 0: A(x) = x.

  A'(x) = 0 for x < 0; A'(x) = 1 for x > 0; A'(0) does not exist.

  So A is continuous everywhere but not differentiable at 0, and A'(x) ≠ f(x)
  at 0. Part 1 fails at the discontinuity of f, as expected.

The continuity hypothesis is therefore not a technicality it is exactly what ensures F'(x) = f(x) at every point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE FTC IN PHYSICS AND GEOMETRY NET CHANGE AND AREA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The FTC has two main interpretations:

  NET CHANGE (physics, applications):
    ∫ from a to b F'(t) dt = F(b) − F(a).
    The definite integral of a rate of change gives the net change in the
    quantity. This is the physical content of the FTC.

    • Velocity integrated gives displacement: ∫ v(t) dt = s(b) − s(a).
    • Marginal cost integrated gives incremental cost: ∫ MC(x) dx = C(b) − C(a).
    • Marginal profit integrated gives net change in profit.
    • Force integrated over distance gives work: W = ∫ F(x) dx.
    • Power integrated over time gives energy: E = ∫ P(t) dt.
    • Rate of population growth integrated gives population change.

  AREA (geometry):
    ∫ from a to b f(x) dx is the signed area between f and the x-axis.
    When f ≥ 0, it is the geometric area. The FTC converts the area
    computation (a limit of Riemann sums) into an endpoint difference of an
    antiderivative.

Both interpretations are the same theorem. The "net change" and "area" readings are two ways of describing ∫ from a to b f(x) dx.

Worked example displacement versus distance:

  v(t) = t on [0, 2]:
    Displacement = ∫ from 0 to 2 t dt = 2 (net change in position).
    Distance = ∫ from 0 to 2 |t| dt = 2 (no sign change, so displacement
    and distance coincide).

  v(t) = t on [−1, 1]:
    Displacement = ∫ from −1 to 1 t dt = 0 (the object returns to start).
    Distance = ∫ from −1 to 1 |t| dt = 1 (the object moved 1 unit total).

  The FTC gives the displacement directly (Part 2 applied to t²/2). The distance
  requires splitting at v = 0 and taking absolute values of the pieces a
  consequence of the signed-area interpretation of the integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE FTC AND INTEGRATION TECHNIQUES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every integration technique is an application of the FTC in combination with a differentiation rule:

  • Substitution:
      ∫ f(g(x)) g'(x) dx = ∫ f(u) du,   u = g(x), du = g'(x) dx.
      This is the chain rule (FTC Part 1 plus the chain rule) read backwards.

  • Integration by parts:
      ∫ u dv = uv − ∫ v du.
      This is the product rule (FTC Part 1 plus the product rule) read backwards.

  • Partial fractions:
      ∫ P(x)/Q(x) dx = sum of simpler integrals (ln terms, arctan terms).
      This is the reverse of combining rational functions over a common denominator.

  • Trigonometric integrals:
      ∫ sin^m x cos^n x dx via identities and substitution.
      The reverse of differentiating trigonometric powers.

  • Trigonometric substitution:
      ∫ √(a² − x²) dx via x = a sin θ.
      The chain rule in reverse.

  • Inverse trigonometric integrals:
      ∫ dx/(1 + x²) = arctan x, via the derivative of arctan.

Every one of these is the FTC applied to an antiderivative that is recognized from a differentiation rule. The FTC is the bridge between the differentiation table and the integration table:

  Every derivative rule ⟶ a corresponding integration technique.

  d/dx (x^n) = n x^(n-1)        ⟶  ∫ x^n dx = x^(n+1)/(n+1) + C
  d/dx (sin x) = cos x          ⟶  ∫ cos x dx = sin x + C
  d/dx (e^x) = e^x              ⟶  ∫ e^x dx = e^x + C
  d/dx (ln x) = 1/x             ⟶  ∫ (1/x) dx = ln|x| + C
  Chain rule                     ⟶  integration by substitution
  Product rule                   ⟶  integration by parts

The FTC is what makes each of these reverse directions valid: the antiderivative is *guaranteed* to exist (by Part 1, for continuous f), and the definite integral is *guaranteed* to equal the endpoint difference (by Part 2).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE FTC AND DIFFERENTIAL EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The FTC is the theoretical foundation for solving differential equations by antidifferentiation.

  The simplest first-order equation:
    dy/dx = f(x)  ⇒  y = ∫ f(x) dx = F(x) + C.
  Here the FTC guarantees that the indefinite integral F(x) + C is the complete
  solution family, and that the definite integral ∫ from a to x f(t) dt is a
  particular solution (the accumulation function).

  Initial value problems:
    dy/dx = f(x),  y(x₀) = y₀  ⇒  y(x) = y₀ + ∫ from x₀ to x f(t) dt.
  The FTC expresses the solution directly as an accumulation integral.

  Separable equations:
    dy/dx = g(x)h(y)  ⇒  ∫ dy/h(y) = ∫ g(x) dx.
  The FTC justifies integrating both sides as antiderivatives.

  General linear first-order equations:
    y' + P(x) y = Q(x)  ⇒  y = e^(−∫P dx) [ ∫ Q e^(∫P dx) dx + C ].
  Each antiderivative in the solution is evaluated by the FTC.

The FTC is therefore not only the theorem that evaluates definite integrals; it is the theorem that makes differential equations solvable by integration. Without it, the general solution of dy/dx = f(x) would have no theoretical justification as an antiderivative family.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the lower limit in Part 2.
    ∫ from a to b f = F(b) − F(a), not just F(b). The subtraction is essential.

  Mistake 2: Reversing the subtraction.
    F(b) − F(a) is correct; F(a) − F(b) is the negative of the answer.

  Mistake 3: Adding +C to a definite integral.
    The constant cancels in F(b) − F(a), so it should not appear in the
    final answer. It appears only in indefinite integrals.

  Mistake 4: Forgetting the chain rule in the variable-upper-limit extension.
    d/dx ∫ from a to g(x) f(t) dt = f(g(x)) g'(x), not just f(g(x)).

  Mistake 5: Using the wrong variable in the derivative of an accumulation.
    d/dx ∫ from a to x f(t) dt = f(x), not f(t). The dummy variable t is
    replaced by the upper limit x.

  Mistake 6: Confusing the two parts.
    Part 1: differentiate an accumulation → get the integrand.
    Part 2: integrate an antiderivative → get the endpoint difference.
    They are inverse directions, not interchangeable.

  Mistake 7: Forgetting the Leibniz rule for both limits variable.
    d/dx ∫ from u(x) to v(x) f(t) dt = f(v(x)) v'(x) − f(u(x)) u'(x),
    not f(v(x)) v'(x) − f(u(x)) (missing the u'(x) factor on the lower limit).

  Mistake 8: Applying the FTC to a discontinuous integrand without checking.
    The standard FTC requires f continuous. At a jump, the accumulation
    function may fail to be differentiable, and Part 1 fails there.

  Mistake 9: Miscomputing the sign of the lower-limit term.
    In the Leibniz rule, the lower-limit term is subtracted, so it carries a
    minus sign: −f(u(x)) u'(x). Dropping the minus sign is a common error.

  Mistake 10: Thinking the FTC gives the only way to compute definite integrals.
    Numerical methods (trapezoidal, midpoint, Simpson) approximate definite
    integrals when no antiderivative is available. The FTC is the exact
    method when an antiderivative exists.

  Mistake 11: Forgetting that F must be an antiderivative on the whole interval.
    If F' = f only on part of [a, b], Part 2 cannot be applied across the
    whole interval; split at the points where the antiderivative breaks down.

  Mistake 12: Confusing the accumulation function with the integral value.
    A(x) = ∫ from a to x f(t) dt is a function of x.
    ∫ from a to b f(x) dx is a number. The FTC Part 1 is about A(x); Part 2
    is about the number.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Part 1:

  d/dx ∫ from 0 to x t² dt = x².

  d/dx ∫ from 2 to x (3t² + 4) dt = 3x² + 4.

  d/dx ∫ from −1 to x sin(t) dt = sin x.

Problem 2 Part 1 with chain rule:

  d/dx ∫ from 0 to x² t³ dt = (x²)³ · 2x = 2x⁷.

  d/dx ∫ from 1 to √x cos(t) dt = cos(√x) · 1/(2√x) = cos(√x)/(2√x).

Problem 3 Part 1 with both limits variable (Leibniz rule):

  d/dx ∫ from x to x² t² dt = (x²)² · 2x − x² · 1 = 2x⁵ − x².

  d/dx ∫ from sin x to cos x e^t dt = e^(cos x)(−sin x) − e^(sin x)(cos x).

Problem 4 Part 2 (polynomial):

  ∫ from 1 to 4 x² dx = [x³/3] from 1 to 4 = 64/3 − 1/3 = 21.

  ∫ from 0 to 3 (2x + 3) dx = [x² + 3x] from 0 to 3 = 18.

Problem 5 Part 2 (transcendental):

  ∫ from 0 to π/2 cos x dx = [sin x] from 0 to π/2 = 1.

  ∫ from 0 to 1 e^x dx = [e^x] from 0 to 1 = e − 1.

  ∫ from 1 to e (1/x) dx = [ln|x|] from 1 to e = 1.

  ∫ from 0 to 1 1/(1 + x²) dx = [arctan x] from 0 to 1 = π/4.

Problem 6 Part 2 (area):

  Area under y = x² from 0 to 2:

    A = ∫ from 0 to 2 x² dx = [x³/3] from 0 to 2 = 8/3.

  Area under y = sin x from 0 to π:

    A = ∫ from 0 to π sin x dx = [−cos x] from 0 to π = −(−1) − (−1) = 2.

Problem 7 Net change interpretation:

  Velocity v(t) = 3t² + 2, initial position s(0) = 0. Find s(3):

    s(3) = s(0) + ∫ from 0 to 3 v(t) dt = 0 + [t³ + 2t] from 0 to 3 = 27 + 6 = 33.

  The FTC says: position at time t is initial position plus the integral of velocity.
  This is the net-change theorem applied to position and velocity.

Problem 8 The FTC with no elementary antiderivative:

  The integral ∫ from 0 to 1 e^(−x²) dx has no elementary closed form. The FTC
  still guarantees the integral exists and equals F(1) − F(0) for F(x) = ∫ from
  0 to x e^(−t²) dt. The accumulation function F is well-defined and differentiable
  (by Part 1), even though F has no elementary formula. The FTC's existence
  guarantee is independent of whether an antiderivative can be written down.

These examples cover every skill in the topic: Part 1 with fixed and variable lower limits, Part 1 with the chain rule, the Leibniz rule for both limits variable, Part 2 for polynomials and transcendental functions, the area interpretation, the net-change interpretation, and the existence interpretation when no elementary antiderivative exists.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FTC PART 1
    d/dx ∫ from a to x f(t) dt = f(x),   f continuous.

  FTC PART 2 (EVALUATION THEOREM)
    ∫ from a to b f(x) dx = F(b) − F(a),   F' = f, f continuous.

  BRACKET NOTATION
    [F(x)] from a to b = F(b) − F(a).

  CHAIN-RULE EXTENSION
    d/dx ∫ from a to g(x) f(t) dt = f(g(x)) g'(x).

  LEIBNIZ RULE (BOTH LIMITS VARIABLE)
    d/dx ∫ from u(x) to v(x) f(t) dt = f(v(x)) v'(x) − f(u(x)) u'(x).

  NET-CHANGE INTERPRETATION
    ∫ from a to b F'(t) dt = F(b) − F(a).
    The integral of a rate of change equals the net change in the quantity.

  AREA INTERPRETATION
    ∫ from a to b f(x) dx is the signed area between f and the x-axis.
    When f ≥ 0, it is the geometric area.

  EXAMPLE COMPUTATIONS
    ∫ from 1 to 4 x² dx = 21.
    ∫ from 0 to 3 (2x + 3) dx = 18.
    ∫ from 0 to 2 x² dx = 8/3.
    ∫ from 0 to π/2 cos x dx = 1.
    ∫ from 0 to 1 e^x dx = e − 1.
    ∫ from 1 to e (1/x) dx = 1.
    ∫ from 0 to 1 1/(1 + x²) dx = π/4.

  EXAMPLE DERIVATIVE COMPUTATIONS (PART 1)
    d/dx ∫ from 0 to x t² dt = x².
    d/dx ∫ from 2 to x (3t² + 4) dt = 3x² + 4.
    d/dx ∫ from 0 to x² t³ dt = 2x⁷.
    d/dx ∫ from x to x² t² dt = 2x⁵ − x².

  HYPOTHESES
    f continuous on the interval.
    F an antiderivative of f on the interval (for Part 2).

  KEY APPLICATIONS
    Area under a curve.
    Displacement = ∫ v(t) dt.
    Work = ∫ F(x) dx.
    Net change = ∫ rate dt.
    Solution of dy/dx = f(x): y = y₀ + ∫ from x₀ to x f(t) dt.

  CONNECTION TO INTEGRATION TECHNIQUES
    Substitution = chain rule + FTC.
    Integration by parts = product rule + FTC.
    Partial fractions, trig substitution, inverse trig integrals = differentiation
    rules + FTC.

  COMMON MISTAKES
    Forgetting F(a); reversing the subtraction; adding +C to a definite integral;
    forgetting g'(x) in the chain extension; forgetting u'(x) in the Leibniz rule;
    confusing Part 1 and Part 2; applying the FTC to discontinuous integrands;
    miscomputing the sign of the lower-limit term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The FTC says that differentiation and integration are inverse operations,
  in both directions: differentiating an accumulation recovers the integrand
  (Part 1), and integrating a derivative recovers the net change (Part 2).

The five operational truths:

  1. Part 1 makes the accumulation function an antiderivative.
       F(x) = ∫ from a to x f(t) dt is differentiable with F'(x) = f(x).
       The rate of growth of accumulated area is the height of the curve.
       This is the structural statement that continuous functions have
       antiderivatives constructively, as accumulation integrals.

  2. Part 2 makes any antiderivative evaluate the definite integral.
       ∫ from a to b f(x) dx = F(b) − F(a). The constant of integration cancels
       in the subtraction. This is the computational theorem that makes every
       definite integral an antidifferentiation plus an endpoint subtraction.

  3. The two parts are the two directions of the inverse relationship.
       Part 1: integration followed by differentiation returns f.
       Part 2: differentiation followed by integration returns the net change
       in F. Together they unify the two branches of calculus.

  4. The theorem extends to variable limits via the chain rule and Leibniz rule.
       d/dx ∫ from a to g(x) f = f(g(x)) g'(x) is the chain-rule extension;
       d/dx ∫ from u(x) to v(x) f = f(v(x)) v'(x) − f(u(x)) u'(x) is the
       Leibniz rule. Both follow from Part 1 by the chain rule and additivity.

  5. Every integration technique is the FTC plus a differentiation rule.
       Substitution, integration by parts, partial fractions, trigonometric
       substitution, and inverse-trigonometric integrals are all the FTC applied
       to antiderivatives that are recognized from the corresponding
       differentiation rules. The FTC is the reason the integration table is
       the differentiation table read backwards.

The FTC is the central theorem of single-variable calculus because it is the
precise statement that the two defining operations of the subject computing
rates of change and computing accumulated quantities are inverse to each other.
Without it, calculus would be two separate disciplines. With it, every derivative
rule becomes an integration technique, every rate-of-change problem becomes an
accumulation problem, and every differential equation becomes an exercise in
antidifferentiation. Master both parts, the chain-rule extension, and the
Leibniz rule, and the entire computational apparatus of integral calculus follows
from the differentiation rules that precede it.
  `,
  examples: [
    "FTC Part 1: d/dx ∫ from 0 to x t² dt = x² (differentiate accumulation without evaluating the integral)",
    "FTC Part 1: d/dx ∫ from 2 to x (3t² + 4) dt = 3x² + 4 (lower limit does not affect the derivative)",
    "FTC Part 1: d/dx ∫ from 0 to x e^(−t²) dt = e^(−x²) (no elementary antiderivative needed)",
    "FTC Part 1 chain rule: d/dx ∫ from 0 to x² t³ dt = (x²)³ · 2x = 2x⁷",
    "FTC Part 1 chain rule: d/dx ∫ from 0 to sin x t dt = sin x cos x",
    "FTC Part 1 chain rule: d/dx ∫ from 1 to √x cos t dt = cos(√x)/(2√x)",
    "Leibniz rule: d/dx ∫ from x to x² t² dt = (x²)²(2x) − x²(1) = 2x⁵ − x²",
    "Leibniz rule: d/dx ∫ from sin x to cos x e^t dt = e^(cos x)(−sin x) − e^(sin x)(cos x)",
    "FTC Part 2: ∫ from 1 to 4 x² dx = [x³/3] from 1 to 4 = 64/3 − 1/3 = 21",
    "FTC Part 2: ∫ from 0 to 3 (2x + 3) dx = [x² + 3x] from 0 to 3 = 18",
    "FTC Part 2: ∫ from 0 to 2 x² dx = [x³/3] from 0 to 2 = 8/3 (area under parabola)",
    "FTC Part 2: ∫ from 0 to π/2 cos x dx = [sin x] from 0 to π/2 = 1",
    "FTC Part 2: ∫ from 0 to 1 e^x dx = [e^x] from 0 to 1 = e − 1",
    "FTC Part 2: ∫ from 1 to e (1/x) dx = [ln|x|] from 1 to e = 1",
    "FTC Part 2: ∫ from 0 to 1 1/(1 + x²) dx = [arctan x] from 0 to 1 = π/4",
    "FTC Part 2: ∫ from 0 to π sin x dx = [−cos x] from 0 to π = 2",
    "Net change: s(3) = s(0) + ∫ from 0 to 3 (3t² + 2) dt = 0 + [t³ + 2t] from 0 to 3 = 33",
    "Net change: displacement = ∫ v(t) dt; distance = ∫ |v(t)| dt",
    "Dummy variable: ∫ from a to x f(t) dt = ∫ from a to x f(u) du = ∫ from a to x f(z) dz",
    "Dummy variable in derivative: d/dx ∫ from a to x f(t) dt = f(x), not f(t)",
    "Continuity hypothesis: the Heaviside function shows Part 1 can fail at a discontinuity",
    "Constant cancels: [F(x) + C] from a to b = (F(b) + C) − (F(a) + C) = F(b) − F(a)",
    "Connection: Part 1 proves Part 2 via A(x) = ∫ from a to x f, A' = f, A(b) − A(a) = F(b) − F(a)",
    "Integration technique: substitution = chain rule + FTC",
    "Integration technique: integration by parts = product rule + FTC",
    "Integration technique: inverse trig integral ∫ dx/(1 + x²) = arctan x = FTC applied to arctan'",
    "Initial value problem: dy/dx = f(x), y(x₀) = y₀ ⇒ y(x) = y₀ + ∫ from x₀ to x f(t) dt (FTC)",
    "Existence: ∫ from 0 to 1 e^(−x²) dx exists even though no elementary antiderivative exists (Part 1 guarantees the accumulation function)",
    "Common error: forgetting F(a) the answer is F(b) − F(a), not just F(b)",
    "Common error: reversing the subtraction F(b) − F(a), not F(a) − F(b)",
    "Common error: adding +C to a definite integral the constant cancels",
    "Common error: forgetting g'(x) in the chain-rule extension",
    "Common error: forgetting u'(x) in the Leibniz rule for the lower limit",
    "Common error: using f(t) instead of f(x) in the derivative of an accumulation",
  ],
};

export default topic;