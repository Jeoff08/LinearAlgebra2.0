// filename: mean-value-theorem-for-integrals-calculus.ts

const topic = {
  id: "mean-value-theorem-for-integrals-calculus",
  title: "Mean Value Theorem for Integrals A Calculus Perspective",
  summary:
    "The Mean Value Theorem for Integrals (MVTI) states that if f is continuous on [a, b], there exists c in (a, b) with ∫ from a to b f(x) dx = f(c)(b − a). In calculus, MVTI is the integral analogue of the Mean Value Theorem for derivatives: it guarantees that the average value of a continuous function is attained somewhere on the interval. This treatment develops the definition of average value, the proof from the Extreme Value Theorem and the Intermediate Value Theorem, the connection to the First Mean Value Theorem for Integrals (with a general weight), the Cauchy Mean Value Theorem for Integrals, the role of MVTI in the proof of the Fundamental Theorem of Calculus (Part 1), its applications in physics (average velocity, center of mass), statistics (mean of a continuous distribution), and engineering (average power, RMS values), plus the weighted and generalized forms, and the common pitfalls.",
  details: `
The Mean Value Theorem for Integrals (MVTI) states:

  If f is continuous on [a, b], then there exists at least one c in (a, b) such that

    ∫ from a to b f(x) dx = f(c)(b − a).

Equivalently, with the definition of the average value

  f_avg = (1/(b − a)) ∫ from a to b f(x) dx,

the theorem says that the average value is actually attained: there is a point c in (a, b) with f(c) = f_avg.

MVTI is the integral analogue of the Mean Value Theorem for derivatives. The derivative version guarantees a point where the instantaneous rate of change equals the average rate of change; the integral version guarantees a point where the function value equals its average value. Both are existence theorems: they guarantee that a particular value is achieved, without giving a formula for the point.

  • Statement:    ∃ c ∈ (a, b):  ∫ from a to b f = f(c)(b − a).
  • Average:      f_avg = (1/(b − a)) ∫ from a to b f.
  • Equivalently: ∃ c:  f(c) = f_avg.
  • Hypothesis:   f continuous on [a, b].
  • Geometric:    the area under the curve equals the area of a rectangle of
                  width (b − a) and height f(c) the "average height".

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DEFINITION OF AVERAGE VALUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a continuous function f on [a, b], the average value is defined by

  f_avg = (1/(b − a)) ∫ from a to b f(x) dx.

The definition is the continuous analogue of the arithmetic mean of a finite set:

  • Finite set x₁, x₂, …, xₙ: average = (x₁ + x₂ + … + xₙ)/n.
  • Continuous function on [a, b]: average = (total accumulation)/(interval length).

The integral plays the role of the sum, and the interval length (b − a) plays the role of the count. The sum becomes an integral because the function takes infinitely many values on the interval, and the "count" becomes the length of the interval (a continuous analogue of "how many").

Why this definition is the right one:

  • It is the limit of the arithmetic means of sampled values:
      (1/n) Σ from i=1 to n f(xᵢ*)  →  (1/(b − a)) ∫ from a to b f  as n → ∞.
  • It is linear: (αf + βg)_avg = α f_avg + β g_avg.
  • It is translation-invariant: (f + k)_avg = f_avg + k.
  • It is between the minimum and maximum of f:
      min f ≤ f_avg ≤ max f.
    (Because min f · (b − a) ≤ ∫ f ≤ max f · (b − a).)

The last property is what makes MVTI provable: it is exactly the hypothesis needed for the Intermediate Value Theorem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROOF OF MVTI EVT + IVT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The proof has two steps, each using a different existence theorem.

  Step 1 Bound the average between the extremes (Extreme Value Theorem).
    Since f is continuous on the closed interval [a, b], the Extreme Value
    Theorem (EVT) guarantees that f attains a minimum m and a maximum M
    on [a, b]:
      m ≤ f(x) ≤ M  for all x in [a, b].
    Integrating and dividing by (b − a):
      m ≤ (1/(b − a)) ∫ from a to b f ≤ M,
    i.e.,
      m ≤ f_avg ≤ M.

  Step 2 Attain the average value (Intermediate Value Theorem).
    The value f_avg lies between the minimum m and the maximum M. Since f is
    continuous on [a, b], the Intermediate Value Theorem (IVT) guarantees that
    f attains every value between its minimum and its maximum. Therefore
    there exists c in [a, b] with
      f(c) = f_avg.
    Since f_avg is strictly between m and M (unless f is constant), the point c
    can be chosen in the open interval (a, b). If f is constant, every point
    satisfies f(c) = f_avg, and the theorem holds trivially.

This proof is the standard one and explains exactly why continuity is the only hypothesis: continuity is what gives the EVT (existence of extremes) and the IVT (attainment of intermediate values). Neither theorem requires differentiability.

The proof shows that MVTI is a corollary of EVT and IVT. It is a "value" theorem (like the IVT), not a "derivative" theorem (like the MVT for derivatives). The conclusion is that a value (the average) is attained, not that a slope is attained.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. GEOMETRIC INTERPRETATION THE RECTANGLE OF AVERAGE HEIGHT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The theorem has a clean geometric reading:

  • The integral ∫ from a to b f(x) dx is the area under the graph of f from a to b.
  • The product f(c)(b − a) is the area of a rectangle of width (b − a) and
    height f(c).
  • MVTI says these two areas are equal.

So the curved region under the graph can be replaced by a rectangle of the same width and an appropriately chosen height (the average height) without changing the area. The height f(c) is the average value, and c is a point where the graph crosses that height.

Geometric consequences:

  • The graph of a continuous function must cross its average height at least
    once on the interval. (This is the picture: the horizontal line y = f_avg
    intersects the graph at x = c.)
  • If the function is monotone, the crossing is unique. If it oscillates, there
    may be several crossings.
  • If the function is constant, every point is a crossing, and the theorem is
    trivial.

The geometric picture also clarifies why continuity is essential: a discontinuous function can jump over its average value and never attain it. For example, the step function

  f(x) = { 0, x in [0, 1) ; 1, x in [1, 2] }

has average value 1/2 on [0, 2], but f never equals 1/2. The theorem fails because f is discontinuous at 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WORKED EXAMPLE AVERAGE VALUE AND THE POINT c
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  f(x) = x² on [0, 3].

  Step 1 Average value:
    f_avg = (1/(3 − 0)) ∫ from 0 to 3 x² dx = (1/3) [x³/3] from 0 to 3
          = (1/3)(27/3) = (1/3)(9) = 3.

  Step 2 Find c:
    Solve f(c) = 3, i.e., c² = 3, so c = √3 (positive root, since c ∈ (0, 3)).
    c = √3 ≈ 1.732.

  Step 3 Check the geometry:
    The area under x² from 0 to 3 is 9. The rectangle of width 3 and height 3
    has area 9. The graph crosses the line y = 3 at x = √3. The curved region
    and the rectangle have the same area.

  f(x) = 2x + 1 on [0, 4]:

    f_avg = (1/4) ∫ from 0 to 4 (2x + 1) dx = (1/4) [x² + x] from 0 to 4
          = (1/4)(16 + 4) = (1/4)(20) = 5.
    Solve 2c + 1 = 5, so c = 2. The midpoint of [0, 4].
    For a linear function, the average value is achieved at the midpoint.

  f(x) = x² + 1 on [0, 2]:

    f_avg = (1/2) ∫ from 0 to 2 (x² + 1) dx = (1/2) [x³/3 + x] from 0 to 2
          = (1/2)(8/3 + 2) = (1/2)(14/3) = 7/3.
    Solve c² + 1 = 7/3, so c² = 4/3, c = 2/√3 (positive root).
    c = 2/√3 ≈ 1.1547, which is in (0, 2).

  f(x) = sin x on [0, π]:

    f_avg = (1/π) ∫ from 0 to π sin x dx = (1/π) [−cos x] from 0 to π
          = (1/π)(1 + 1) = 2/π.
    Solve sin c = 2/π ≈ 0.6366.
    c = arcsin(2/π) ≈ 0.6901 (the principal value, in (0, π/2)).
    By symmetry of sine about π/2, there is also a second solution
    c' = π − arcsin(2/π) ≈ 2.4515.
    So there are two points where sin x = 2/π on (0, π). The theorem guarantees
    at least one; here there are two.

The last example shows that c need not be unique. MVTI is an existence theorem it guarantees that at least one c exists, not that there is exactly one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE WEIGHTED MEAN VALUE THEOREM (FIRST MEAN VALUE THEOREM FOR INTEGRALS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MVTI has a weighted form that is more general and more useful in applications:

  If f is continuous on [a, b] and g is integrable and non-negative on [a, b]
  (or non-positive), then there exists c in (a, b) such that

    ∫ from a to b f(x) g(x) dx = f(c) ∫ from a to b g(x) dx.

The function g is called the weight. When g = 1, this reduces to the standard MVTI:

  ∫ from a to b f(x) dx = f(c) ∫ from a to b 1 dx = f(c)(b − a).

The weighted form is used in applications where a quantity is integrated against a non-uniform weight (a density, a probability density, a load distribution, a cross-sectional area, etc.). The weighted average of f with respect to g is

  f_weighted_avg = [∫ from a to b f(x) g(x) dx] / [∫ from a to b g(x) dx],

and MVTI guarantees that f attains this weighted average at some point.

Worked example weighted average:

  f(x) = x²,  g(x) = x on [0, 2].
  The weighted average of x² with respect to x is
    ∫ from 0 to 2 x³ dx / ∫ from 0 to 2 x dx = [x⁴/4] from 0 to 2 / [x²/2] from 0 to 2
    = (16/4)/(4/2) = 4/2 = 2.
  So there exists c in (0, 2) with c² = 2, i.e., c = √2.

The weighted form is the version used in probability (when g is a probability density, the weighted average is the expected value), in physics (when g is a mass or charge density, the weighted average is the center of mass or center of charge), and in signal processing (when g is a window function, the weighted average is the weighted mean of a signal).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE SECOND MEAN VALUE THEOREM AND THE CAUCHY FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two additional generalizations are standard in more advanced calculus:

  • SECOND MEAN VALUE THEOREM FOR INTEGRALS:
      If f is continuous on [a, b] and g is integrable, non-negative, and
      non-increasing (or non-decreasing) on [a, b], then there exists c in
      [a, b] such that
        ∫ from a to b f(x) g(x) dx = f(a) ∫ from a to c g(x) dx
                                     + f(b) ∫ from c to b g(x) dx.
      This form appears in asymptotic analysis (Laplace's method, Watson's lemma).

  • CAUCHY'S MEAN VALUE THEOREM FOR INTEGRALS:
      If f and g are continuous on [a, b] and g does not change sign on [a, b],
      then there exists c in (a, b) such that
        ∫ from a to b f(x) g(x) dx = f(c) ∫ from a to b g(x) dx,
        provided g is also continuous and non-zero at some point.
      This is essentially the weighted form (first MVTI) stated with more
      general hypotheses.

For elementary calculus, the standard (unweighted) MVTI and the weighted (first) MVTI suffice. The second MVTI and Cauchy's form appear in numerical analysis and asymptotic methods.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. MVTI IN THE PROOF OF THE FUNDAMENTAL THEOREM (PART 1)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MVTI is the key step in proving FTC Part 1. Recall the setup:

  A(x) = ∫ from a to x f(t) dt.

We want to show A'(x) = f(x). By the definition of the derivative:

  A'(x) = lim(h→0) [A(x + h) − A(x)] / h
        = lim(h→0) [∫ from a to x+h f − ∫ from a to x f] / h
        = lim(h→0) [∫ from x to x+h f] / h.

Now apply MVTI to f on the interval [x, x + h] (assuming h > 0; the case h < 0 is analogous). MVTI guarantees that there is cₕ in [x, x + h] such that

  ∫ from x to x+h f(t) dt = f(cₕ) · h.

Substituting:

  A'(x) = lim(h→0) [f(cₕ) · h] / h = lim(h→0) f(cₕ).

Since cₕ ∈ [x, x + h] and f is continuous at x, we have cₕ → x as h → 0, and therefore f(cₕ) → f(x). So

  A'(x) = f(x).

This is the standard proof of FTC Part 1. MVTI is exactly what makes the proof work: it converts the integral over a small interval into the height of the function times the interval length, reducing the derivative of the integral to the value of the integrand at a point that converges to the endpoint.

MVTI is therefore not just a standalone theorem it is a necessary ingredient in the proof of the most important theorem of calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. MVTI VERSUS THE MEAN VALUE THEOREM FOR DERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two mean value theorems are often confused because they share a name. They are different theorems with different hypotheses and different conclusions.

  Feature             MVT for Derivatives               MVTI
  ─────────────────   ──────────────────────────────    ──────────────────────────────
  Hypothesis          f continuous on [a, b] and        f continuous on [a, b]
                      differentiable on (a, b)
  Conclusion          ∃ c:  f'(c) = (f(b) − f(a))/(b − a)   ∃ c:  f(c) = (1/(b − a)) ∫ f
  Compares            instantaneous slope to            function value to
                      average slope                     average value
  Proved using        Rolle's theorem (or EVT + Fermat)  EVT + IVT
  Integral form       f(b) − f(a) = f'(c)(b − a)       ∫ f = f(c)(b − a)
                      (net change form)                 (area form)

The integral form of the derivative MVT is

  f(b) − f(a) = f'(c)(b − a),

which is the statement that the net change in f is the average slope times the interval length. The integral form of MVTI is

  ∫ from a to b f = f(c)(b − a),

which is the statement that the area under f is the average height times the interval length. The two theorems are related (both are existence theorems, both guarantee a "mean" value), but they say different things about different quantities.

A useful mnemonic:

  • MVT for derivatives: "somewhere, the tangent is parallel to the secant."
  • MVTI: "somewhere, the graph crosses its own average height."

The first is a statement about slopes; the second is a statement about values.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. APPLICATIONS IN PHYSICS AND ENGINEERING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MVTI has many applications where an average of a continuous quantity is meaningful:

  • AVERAGE VELOCITY:
      If v(t) is the velocity of a particle on [a, b], then
        v_avg = (1/(b − a)) ∫ from a to b v(t) dt = (s(b) − s(a))/(b − a).
      MVTI guarantees that there is a time c in (a, b) at which the instantaneous
      velocity equals the average velocity. This is the physics version of MVTI:
      a particle's instantaneous velocity equals its average velocity at some
      instant during the motion.

  • AVERAGE TEMPERATURE:
      If T(t) is the temperature on [a, b], then there is a time c where the
      instantaneous temperature equals the average temperature.

  • AVERAGE POWER:
      If P(t) is the power delivered to a load on [a, b], then there is a time c
      where P(c) equals the average power. This is used in AC circuit analysis.

  • RMS (ROOT-MEAN-SQUARE) VALUES:
      The RMS of a function f on [a, b] is
        f_RMS = sqrt[(1/(b − a)) ∫ from a to b f(x)² dx].
      This is the square root of the average of f². It is used in electrical
      engineering to compute the effective value of an AC signal. The RMS value
      is an average, and it satisfies a version of MVTI (applied to f²).

  • CENTER OF MASS:
      For a rod with linear density ρ(x) on [a, b], the center of mass is
        x̄ = [∫ from a to b x ρ(x) dx] / [∫ from a to b ρ(x) dx].
      This is a weighted average of x with respect to ρ. The weighted MVTI
      guarantees that there is a point c where x = c has the weighted average
      position (in a suitable sense). More directly, the weighted average is a
      real point, and the physical meaning is that the rod balances at x̄.

  • FLUID FLOW:
      The average velocity of a fluid across a cross-section is the average of
      the velocity profile. MVTI guarantees that the average is attained at some
      point in the cross-section. This is the basis of the "mean velocity"
      used in hydraulic calculations.

  • AVERAGE COST:
      If C(x) is the marginal cost of producing x units, then the average
      marginal cost on [a, b] is the average of C'(x) on that interval, which is
      (C(b) − C(a))/(b − a). MVTI guarantees a point where the marginal cost
      equals this average.

Each application uses the same structural fact: a continuous quantity on an interval has an average that is attained somewhere. MVTI is the rigorous justification for using averages in these contexts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. APPLICATIONS IN PROBABILITY AND STATISTICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In probability and statistics, MVTI justifies the existence of the mean of a continuous distribution.

  • EXPECTED VALUE (MEAN) OF A CONTINUOUS DISTRIBUTION:
      If X has probability density f(x) on [a, b], then the expected value is
        E[X] = ∫ from a to b x f(x) dx.
      The weighted MVTI applied to g(x) = x and weight f(x) gives
        E[X] = c · ∫ from a to b f(x) dx = c · 1 = c,
      for some c in (a, b). So the mean of the distribution lies in (a, b),
      which is the probabilistic interpretation of MVTI.

  • AVERAGE VALUE OF A RANDOM VARIABLE:
      If X has density f and h is a continuous function, then the expected
      value of h(X) is
        E[h(X)] = ∫ from a to b h(x) f(x) dx = h(c) ∫ from a to b f(x) dx = h(c)
      for some c in (a, b), by the weighted MVTI. This is the "mean value
      theorem for expectations": the expected value of a continuous function of
      a random variable equals the function evaluated at some point in the
      support of the distribution.

  • MEAN VALUE THEOREM FOR THE MEAN:
      The arithmetic mean of a continuous function's values over an interval is
      guaranteed to be attained at some point. This is the "mean value theorem
      for the mean" the average value is a value that the function actually
      takes.

These applications make MVTI a foundational result in probability theory and mathematical statistics, not only in calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. EXTENSIONS SEVERAL VARIABLES AND BEYOND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MVTI extends to multiple integrals and to measure theory:

  • MULTIPLE INTEGRALS:
      If f is continuous on a compact connected region D and g is integrable
      and non-negative on D, then there exists c in D such that
        ∫∫_D f(x, y) g(x, y) dA = f(c) ∫∫_D g(x, y) dA.
      The point c is a point in the region (not necessarily unique), and the
      region must be connected so that IVT applies in two dimensions.

  • MEASURE-THEORETIC VERSION:
      If μ is a finite Borel measure and f is continuous with compact support,
      then there exists c in the convex hull of the support of μ such that
        ∫ f dμ = f(c) μ(support).

  • LINE INTEGRALS:
      If f is continuous along a curve C and g is integrable and non-negative
      along C, then there exists c on C such that
        ∫_C f ds = f(c) · length(C).

The pattern is universal: the average of a continuous quantity over a "measure space" is attained at some point in the "support" of the measure. MVTI is the one-dimensional prototype of these more general results.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting to divide by (b − a).
    The integral gives the total accumulation. The average value is the integral
    divided by the interval length. Omitting the division leaves the average
    uncomputed.

  Mistake 2: Confusing c with the average value.
    The average value is a number (f_avg). The point c is the x-coordinate
    where f(c) = f_avg. The equation to solve for c is f(c) = f_avg, not c = f_avg.

  Mistake 3: Using c outside the interval.
    MVTI guarantees that c is in (a, b). If solving f(c) = f_avg produces
    several roots, only those in (a, b) are valid. Roots outside the interval
    do not satisfy the theorem.

  Mistake 4: Confusing MVTI with the MVT for derivatives.
    MVT for derivatives: f'(c) = average slope.
    MVTI: f(c) = average value.
    The first involves the derivative; the second involves the function value.
    The formulas are different, the hypotheses are different, and the
    conclusions are different.

  Mistake 5: Applying MVTI to a discontinuous function.
    The theorem requires f continuous on [a, b]. A step function may not attain
    its average value, and the conclusion can fail. The step function example
    in §3 is the standard counterexample.

  Mistake 6: Assuming c is unique.
    MVTI is an existence theorem. It guarantees at least one c, not exactly one.
    A function can cross its average value multiple times (sin x on [0, π] is
    the standard example).

  Mistake 7: Using the wrong interval length.
    The interval length is (b − a), not b or a. For a non-standard interval,
    compute the length explicitly.

  Mistake 8: Confusing the average value with the midpoint.
    For a linear function, the average value is achieved at the midpoint. For
    nonlinear functions, the average value is achieved at a point that is
    generally not the midpoint. The midpoint is a special case.

  Mistake 9: Misapplying MVTI to a weighted average.
    The weighted MVTI is ∫ f g = f(c) ∫ g. If you use the unweighted version
    with a weighted integrand, you get the wrong c. Always check whether the
    form is weighted or unweighted.

  Mistake 10: Sign errors in the integral.
    The average value can be negative if the function is mostly negative.
    Do not drop negative signs or assume the average is positive.

  Mistake 11: Forgetting that the average lies between the min and max.
    A useful check: min f ≤ f_avg ≤ max f. An answer outside this range
    signals a computation error.

  Mistake 12: Using MVTI to compute the exact value of an integral.
    MVTI guarantees existence of c, but the theorem does not give a formula
    for c in general. Finding c requires solving f(c) = f_avg, which may not
    have a closed-form solution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Basic average value:

  f(x) = x³ on [0, 2].
  f_avg = (1/2) ∫ from 0 to 2 x³ dx = (1/2)(16/4) = 2.
  Solve c³ = 2: c = ∛2 ≈ 1.2599. c ∈ (0, 2). ✔

Problem 2 Average value of a linear function:

  f(x) = 3x − 1 on [1, 3].
  f_avg = (1/2) ∫ from 1 to 3 (3x − 1) dx = (1/2)[(3/2)x² − x] from 1 to 3
        = (1/2)[(3/2)(9) − 3 − ((3/2)(1) − 1)]
        = (1/2)[(27/2 − 3) − (3/2 − 1)]
        = (1/2)[(21/2) − (1/2)] = (1/2)(10) = 5.
  Solve 3c − 1 = 5: c = 2. The midpoint of [1, 3]. ✔

Problem 3 Average value of a trigonometric function:

  f(x) = cos x on [0, π/2].
  f_avg = (2/π) ∫ from 0 to π/2 cos x dx = (2/π)[sin x] from 0 to π/2 = (2/π)(1) = 2/π.
  Solve cos c = 2/π ≈ 0.6366: c = arccos(2/π) ≈ 0.8807. c ∈ (0, π/2). ✔

Problem 4 Average value of an exponential:

  f(x) = e^x on [0, 1].
  f_avg = (1/1) ∫ from 0 to 1 e^x dx = e − 1 ≈ 1.718.
  Solve e^c = e − 1: c = ln(e − 1) ≈ 0.5413. c ∈ (0, 1). ✔

Problem 5 Weighted average:

  f(x) = x², g(x) = x on [0, 2].
  f_weighted_avg = [∫ from 0 to 2 x³ dx] / [∫ from 0 to 2 x dx]
                  = [16/4] / [4/2] = 4/2 = 2.
  Solve c² = 2: c = √2 ≈ 1.414. c ∈ (0, 2). ✔

Problem 6 Average velocity:

  v(t) = 3t² on [0, 2].
  v_avg = (1/2) ∫ from 0 to 2 3t² dt = (1/2)(8) = 4.
  Solve 3c² = 4: c = √(4/3) = 2/√3 ≈ 1.155. c ∈ (0, 2). ✔
  At t = 2/√3, the instantaneous velocity equals the average velocity.

Problem 7 Average value with an absolute value:

  f(x) = |x| on [−1, 1].
  f is continuous, so MVTI applies.
  f_avg = (1/2) ∫ from −1 to 1 |x| dx = (1/2)(2 · 1/2) = 1/2.
  Solve |c| = 1/2: c = 1/2 or c = −1/2. Both are in (−1, 1).
  Two valid points c. MVTI guarantees at least one; here there are two. ✔

Problem 8 Average value with symmetry:

  f(x) = x³ on [−1, 1].
  f_avg = (1/2) ∫ from −1 to 1 x³ dx = 0 (odd function, symmetric interval).
  Solve c³ = 0: c = 0. c ∈ (−1, 1). ✔
  The average value is 0, and the function attains it at the origin.

These examples cover every skill in the topic: basic averages, linear functions (midpoint), trigonometric functions (with arccos), exponential functions (with ln), weighted averages, average velocity, absolute value (multiple c's), and symmetry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MVTI STATEMENT
    If f is continuous on [a, b], then ∃ c ∈ (a, b) such that
      ∫ from a to b f(x) dx = f(c)(b − a).

  AVERAGE VALUE
    f_avg = (1/(b − a)) ∫ from a to b f(x) dx.

  EQUIVALENT STATEMENT
    ∃ c ∈ (a, b):  f(c) = f_avg.

  PROOF
    EVT:    m ≤ f ≤ M.
    Integral bounds: m ≤ f_avg ≤ M.
    IVT:    f attains every value between m and M, so f attains f_avg at some c.

  GEOMETRIC INTERPRETATION
    Area under f = area of rectangle of width (b − a) and height f_avg.
    The graph crosses the line y = f_avg at x = c.

  WEIGHTED FORM (FIRST MVTI)
    If f continuous and g integrable and non-negative (or non-positive),
      ∫ from a to b f(x) g(x) dx = f(c) ∫ from a to b g(x) dx  for some c.

  SECOND MVTI
    If g non-negative and monotone, c exists with the two-endpoint formula.

  APPLICATION TO FTC PART 1
    A(x) = ∫ from a to x f  ⇒  A'(x) = f(x), proved by applying MVTI to
    [x, x + h] and taking the limit as h → 0.

  COMPARISON WITH MVT (DERIVATIVES)
    MVT:  f'(c) = (f(b) − f(a))/(b − a).  (Slope equality.)
    MVTI: f(c) = (1/(b − a)) ∫ f.        (Value equality.)

  APPLICATIONS
    Average velocity: v_avg = (s(b) − s(a))/(b − a); instantaneous = v(c).
    Average temperature: T_avg = (1/(b − a)) ∫ T; instantaneous = T(c).
    Average power, RMS values, center of mass, expected value, etc.

  WORKED EXAMPLES
    f(x) = x² on [0, 3]:    f_avg = 3,  c = √3.
    f(x) = 2x + 1 on [0, 4]: f_avg = 5, c = 2 (midpoint).
    f(x) = x² + 1 on [0, 2]: f_avg = 7/3, c = 2/√3.
    f(x) = sin x on [0, π]:  f_avg = 2/π, c = arcsin(2/π) or π − arcsin(2/π).
    f(x) = x³ on [0, 2]:     f_avg = 2,  c = ∛2.
    f(x) = cos x on [0, π/2]: f_avg = 2/π, c = arccos(2/π).
    f(x) = e^x on [0, 1]:    f_avg = e − 1, c = ln(e − 1).
    f(x) = |x| on [−1, 1]:   f_avg = 1/2, c = ±1/2 (two solutions).
    f(x) = x³ on [−1, 1]:    f_avg = 0,  c = 0 (by symmetry).

  COMMON MISTAKES
    Forgetting to divide by (b − a).
    Confusing c with f_avg.
    Using c outside the interval.
    Confusing MVTI with the MVT for derivatives.
    Applying MVTI to a discontinuous function.
    Assuming c is unique.
    Using the wrong interval length.
    Confusing the average with the midpoint for nonlinear functions.
    Sign errors in the integral.
    Using MVTI to compute exact integrals (it only guarantees existence).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The Mean Value Theorem for Integrals says that every continuous function
  attains its average value at some point in the interval. Equivalently, the
  area under the curve equals the area of a rectangle whose height is the
  average value.

The five operational truths:

  1. The average value of a continuous function is a specific number.
       f_avg = (1/(b − a)) ∫ from a to b f(x) dx. It is the continuous
       analogue of the arithmetic mean, and it lies between the minimum and
       maximum of f on the interval.

  2. The average value is actually attained.
       MVTI guarantees that there is at least one c in (a, b) with
       f(c) = f_avg. This is the content of the theorem, and it is a corollary
       of the Extreme Value Theorem and the Intermediate Value Theorem.

  3. The theorem is geometric: curved area = rectangle area.
       The rectangle has width (b − a) and height f_avg = f(c). The graph
       crosses the horizontal line y = f_avg at x = c. This is the visual
       content of the theorem.

  4. The weighted form generalizes the theorem.
       When a weight g is present, the theorem becomes
         ∫ f g = f(c) ∫ g,
       and the weighted average is attained at some point. This form is used
       in probability (expected values), physics (center of mass), and signal
       processing.

  5. MVTI is the key to proving FTC Part 1.
       Applying MVTI to the interval [x, x + h] reduces the integral of f to
       f(cₕ) h, and taking h → 0 gives the derivative of the accumulation
       function. MVTI is therefore not only a standalone theorem but a
       necessary ingredient in the proof of the Fundamental Theorem of Calculus.

The Mean Value Theorem for Integrals is the "value" counterpart of the Mean Value Theorem for derivatives. Where the derivative MVT says that a slope is attained, the integral MVTI says that a value is attained. Both are existence theorems, both are proved from the elementary theorems of calculus (EVT, IVT, Rolle), and both are foundational for the rest of calculus. Master MVTI, its weighted form, and its role in the FTC proof, and the relationship between integration and averages becomes precise: the average of a continuous function is not just a formal number it is a value the function actually achieves.
  `,
  examples: [
    "MVTI: if f continuous on [a, b], ∃ c: ∫ from a to b f = f(c)(b − a)",
    "Average value: f_avg = (1/(b − a)) ∫ from a to b f(x) dx",
    "f(x) = x² on [0, 3]: f_avg = 3, c = √3",
    "f(x) = 2x + 1 on [0, 4]: f_avg = 5, c = 2 (midpoint for a linear function)",
    "f(x) = x² + 1 on [0, 2]: f_avg = 7/3, c = 2/√3 ≈ 1.155",
    "f(x) = x³ on [0, 2]: f_avg = 2, c = ∛2 ≈ 1.260",
    "f(x) = 3x − 1 on [1, 3]: f_avg = 5, c = 2 (midpoint)",
    "f(x) = cos x on [0, π/2]: f_avg = 2/π, c = arccos(2/π) ≈ 0.881",
    "f(x) = e^x on [0, 1]: f_avg = e − 1 ≈ 1.718, c = ln(e − 1) ≈ 0.541",
    "f(x) = sin x on [0, π]: f_avg = 2/π, c = arcsin(2/π) ≈ 0.690 and π − arcsin(2/π) ≈ 2.451 (two solutions)",
    "f(x) = |x| on [−1, 1]: f_avg = 1/2, c = ±1/2 (two solutions)",
    "f(x) = x³ on [−1, 1]: f_avg = 0, c = 0 (by odd symmetry)",
    "Weighted MVTI: ∫ f g = f(c) ∫ g when g is integrable and non-negative (or non-positive)",
    "Weighted example: f(x) = x², g(x) = x on [0, 2]: weighted avg = 2, c = √2",
    "Proof: EVT gives m ≤ f ≤ M, so m ≤ f_avg ≤ M; IVT then gives c with f(c) = f_avg",
    "Continuity is necessary: step function on [0, 2] has average 1/2 but never equals 1/2",
    "Geometric meaning: area under the curve = area of rectangle of width (b − a) and height f_avg = f(c)",
    "Graph crosses y = f_avg at x = c the rectangle and the curved region have the same area",
    "MVTI in FTC Part 1 proof: apply MVTI to [x, x + h] to get ∫ from x to x+h f = f(cₕ) h, then take h → 0",
    "Comparison: MVT for derivatives gives f'(c) = average slope; MVTI gives f(c) = average value",
    "Average velocity: v_avg = (s(b) − s(a))/(b − a); MVTI guarantees v(c) = v_avg for some c",
    "Average temperature: T_avg = (1/(b − a)) ∫ T; MVTI guarantees T(c) = T_avg for some c",
    "RMS value: f_RMS = sqrt[(1/(b − a)) ∫ f²]; average of f² attained at some c (apply MVTI to f²)",
    "Center of mass: x̄ = [∫ x ρ(x) dx] / [∫ ρ(x) dx] is a weighted average; MVTI guarantees attainment in a suitable sense",
    "Expected value: E[X] = ∫ x f(x) dx = c for some c in the support (weighted MVTI with g(x) = x)",
    "E[h(X)] = ∫ h(x) f(x) dx = h(c) for some c in the support (weighted MVTI)",
    "Cauchy MVTI: ∫ f g = f(c) ∫ g when g continuous and does not change sign",
    "Multiple integrals: ∫∫_D f g dA = f(c) ∫∫_D g dA for connected regions D",
    "Common error: forgetting to divide by (b − a) the integral gives total accumulation, not the average",
    "Common error: confusing c with f_avg solve f(c) = f_avg, not c = f_avg",
    "Common error: using a root of f(c) = f_avg that lies outside (a, b) only solutions in (a, b) are valid",
    "Common error: confusing MVTI with the MVT for derivatives different hypotheses, different conclusions",
    "Common error: applying MVTI to a discontinuous function continuity is required",
    "Common error: assuming c is unique MVTI guarantees existence, not uniqueness",
    "Common error: using the wrong interval length in f_avg = (1/(b − a)) ∫ f",
  ],
};

export default topic;