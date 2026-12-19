// filename: OtherImproperIntegrals.ts

const topic = {
  id: "other-improper-integrals",
  title: "Other Improper Integrals",
  summary:
    "An expanded, self-contained guide to improper integrals with infinite discontinuities (Type II). It develops the definition through one-sided limits, the three endpoint/interior cases, convergence and divergence, the p-test near zero with proof and worked examples, the comparison and limit comparison tests for Type II integrals, the treatment of interior discontinuities by splitting, the contrast with the Cauchy principal value, the distinction between Type I and Type II improper integrals, the mixed cases that are improper for both reasons, the integration techniques used in practice, singular behavior analysis near the bad point, a step-by-step procedure, worked examples for every case, comparison tables, applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
An improper integral is a definite integral that cannot be evaluated using the
ordinary definition because either:

  - one or both limits of integration are infinite (Type I), or
  - the function becomes unbounded or undefined somewhere in the interval of
    integration (Type II).

The companion topic "Improper Integrals with Infinite Limits" treats Type I.
This topic treats TYPE II: improper integrals caused by infinite
discontinuities of the integrand on a FINITE interval.

A Type II improper integral has the form:

  ∫ₐᵇ f(x) dx

where [a, b] is a finite interval, but f(x) becomes unbounded at one or more
points of [a, b]. The impropriety comes from the INTEGRAND, not from the limits.

The central idea is this: an unbounded function does not automatically produce
an infinite area. If the singularity is "mild enough" if the function blows
up slowly enough the total accumulated area can still be finite. The question
is decided by a limit and by the p-test near zero.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definite integral as a signed area and the Fundamental Theorem of
    Calculus: ∫ₐᵇ f(x) dx = F(b) − F(a) where F' = f;
  - antiderivatives of the standard functions: powers xⁿ (n ≠ −1), 1/x, eˣ,
    sin x, cos x, tan x, and the standard trigonometric and inverse-trig
    antiderivatives;
  - the power rule ∫ xⁿ dx = x^(n+1)/(n+1) for n ≠ −1, and the special case
    ∫ x⁻¹ dx = ln|x|;
  - rewriting radicals as fractional powers: 1/√x = x^(−1/2),
    1/∛x = x^(−1/3), 1/x^(3/2) = x^(−3/2);
  - one-sided limits: lim_{x→a⁺} and lim_{x→a⁻};
  - the elementary limits that arise in these problems:
      lim_{t→0⁺} ln t = −∞, lim_{t→0⁺} t^α = 0 for α > 0,
      lim_{t→b⁻} ln(b − t) = −∞, lim_{t→b⁻} (b − t)^α = 0 for α > 0;
  - integration by substitution (u-substitution);
  - partial fractions for rational integrands;
  - the difference between "the function is undefined at a point" and "the
    limit of the function at that point does not exist";
  - the idea of a removable discontinuity, a jump discontinuity, and an
    infinite discontinuity.

The single most important prerequisite is fluency with ONE-SIDED LIMITS and
with rewriting the integrand in power form near the bad point. Almost every
example in this topic reduces to taking a limit of a power of t as t → 0⁺ (or
t → b⁻), and the answer usually turns on whether that power goes to zero or to
infinity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT MAKES AN INTEGRAL IMPROPER TYPE I VS TYPE II
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider the ordinary definite integral:

  ∫ₐᵇ f(x) dx.

If f is continuous throughout the closed interval [a, b], the integral is
PROPER: it can be evaluated by the Fundamental Theorem of Calculus, with no
limits beyond substituting the endpoints.

An integral is IMPROPER when at least one of the following fails:

  - the interval [a, b] is finite;
  - the integrand f is bounded and continuous (or has only finite jump
    discontinuities) on [a, b].

There are exactly two ways to fail, and they give the two types:

  TYPE I: infinite interval of integration (one or both limits are ±∞).

  TYPE II: finite interval, but the integrand becomes unbounded at one or more
          points of the interval (an infinite discontinuity).

EXAMPLES

  Type I:   ∫₁^∞ 1/x² dx        (upper limit infinite).

  Type II:  ∫₀¹ 1/√x dx         (lower limit finite, but 1/√x → ∞ at x = 0).

  Mixed:    ∫₀^∞ 1/x² dx        (infinite at 0 AND infinite interval).

THE KEY QUESTION

  For any improper integral, the first question is always: WHY is this integral
  improper? The answer determines which limit to write down. Type I uses a
  limit variable tending to ±∞; Type II uses a limit variable approaching a
  finite endpoint or interior point from inside the interval.

COMPARISON TABLE

  FEATURE              TYPE I                       TYPE II
  ───────────────────  ───────────────────────────  ─────────────────────────────
  Source of trouble    infinite interval            unbounded integrand
  Interval             unbounded                    bounded (finite)
  Integrand            usually bounded on [a, ∞)    blows up at an endpoint or
                                                    interior point
  Limit variable       b → ∞ or a → −∞              t → endpoint from inside
  Example              ∫₁^∞ 1/x² dx = 1             ∫₀¹ 1/√x dx = 2
  p-test near bad pt   ∫₁^∞ 1/xᵖ converges iff      ∫₀¹ 1/xᵖ converges iff
                       p > 1                        p < 1
  Typical bad point    "at infinity"                at a finite x = c

THE FOCUS OF THIS GUIDE

  This guide treats Type II. The limit mechanics are analogous to Type I (a
  finite variable replaces the problematic endpoint, integrate, then take the
  limit), but the CONVERGENCE CRITERIA ARE OPPOSITE: for Type I the p-test
  threshold is p > 1; for Type II the threshold is p < 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE THREE CASES OF TYPE II INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Type II improper integral falls into one of three cases depending on WHERE
the unboundedness occurs.

CASE 1: INFINITE DISCONTINUITY AT THE UPPER ENDPOINT

  f(x) → ∞ (or −∞) as x → b⁻.

  The problematic point is the right endpoint of [a, b].

CASE 2: INFINITE DISCONTINUITY AT THE LOWER ENDPOINT

  f(x) → ∞ (or −∞) as x → a⁺.

  The problematic point is the left endpoint of [a, b].

CASE 3: INFINITE DISCONTINUITY AT AN INTERIOR POINT

  f(x) → ∞ (or −∞) as x → c, where a < c < b.

  The problematic point is inside the interval. This case requires SPLITTING
  the integral at c, because the two sides must be handled independently.

THE ORDER OF DEVELOPMENT

  Sections 3–10 develop Cases 1 and 2 thoroughly (they are mirror images of
  each other). Sections 11–16 handle Case 3 (the interior discontinuity).
  Section 17 covers the p-test near zero, which applies to all three cases.

WHY CASE 3 IS DIFFERENT

  An endpoint discontinuity involves a single one-sided limit. An interior
  discontinuity involves TWO one-sided limits one from each side and BOTH
  must exist for the whole integral to converge. This makes the interior case
  strictly more demanding.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DEFINITION: INFINITE DISCONTINUITY AT AN ENDPOINT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION (LOWER ENDPOINT)

  Suppose f is continuous on (a, b] and unbounded as x → a⁺. Then:

    ∫ₐᵇ f(x) dx = lim_{t→a⁺} ∫_tᵇ f(x) dx

  provided this limit exists as a finite number.

  If the limit is finite, the integral CONVERGES to that value.
  If the limit is infinite or does not exist, the integral DIVERGES.

DEFINITION (UPPER ENDPOINT)

  Suppose f is continuous on [a, b) and unbounded as x → b⁻. Then:

    ∫ₐᵇ f(x) dx = lim_{t→b⁻} ∫ₐᵗ f(x) dx

  provided this limit exists as a finite number.

REMARKS

  - The integrand must be defined (and continuous) on the open part of the
    interval away from the bad endpoint, so that the finite-interval integrals
    ∫_tᵇ f and ∫ₐᵗ f make sense.
  - The one-sided nature of the limit is essential: t approaches the bad point
    from INSIDE the interval, not from outside.
  - "Diverges" covers three sub-cases: the limit is +∞, the limit is −∞, or the
    limit fails to exist.
  - The definition does not require the singularity to be of the form 1/xᵖ. It
    applies to any unbounded behavior logs, trig, exponentials, anything that
    makes the function blow up.

A SUBTLE POINT

  The integrand may be unbounded at the endpoint yet still integrable. The
  singularity must be "mild enough" the accumulated area over the tiny region
  near the endpoint must remain bounded. Section 17 makes this precise.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WHY A LIMIT IS REQUIRED THE NAIVE SUBSTITUTION TRAP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  ∫₀¹ 1/√x dx.

The antiderivative of 1/√x = x^(−1/2) is 2√x. It is tempting to write:

  [2√x]₀¹ = 2√1 − 2√0 = 2 − 0 = 2  ←  NOT VALID AS WRITTEN.

Why is this not valid? Because the Fundamental Theorem of Calculus requires
the integrand to be continuous on the closed interval [a, b]. Here 1/√x is
undefined at x = 0 (it is infinite there), so the Fundamental Theorem does not
apply directly.

The correct procedure replaces the bad endpoint with a finite variable t:

  ∫₀¹ x^(−1/2) dx = lim_{t→0⁺} ∫_t¹ x^(−1/2) dx.

Now [t, 1] is an ordinary closed interval on which x^(−1/2) is continuous, so
the Fundamental Theorem applies. The result is an ordinary function of t. Then
the limit t → 0⁺ is taken.

THE FUNDAMENTAL RULE

  Never substitute a bad endpoint directly into an antiderivative. Always
  introduce a finite variable approaching the bad endpoint from inside, integrate
  over the resulting finite interval, and take the limit afterward.

THE ORDER OF STEPS

  The steps are:
    (i)   replace the bad endpoint by a variable t approaching from inside;
    (ii)  integrate over the resulting finite interval to get a function of t;
    (iii) take the limit of that function as t approaches the bad point.

  Steps (i) and (ii) are pure calculus; step (iii) is pure limit theory. Mixing
  them for example, substituting t = 0 into the antiderivative before taking
  the limit is the most common conceptual error.

COMPARISON WITH TYPE I

  Type I: replace ∞ by b, take lim_{b→∞}.
  Type II: replace the bad endpoint by t, take lim_{t→endpoint from inside}.

  The mechanics are identical in spirit; only the target of the limit differs
  (infinity vs a finite point).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CONVERGENCE AND DIVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There are exactly two possible outcomes for a Type II improper integral.

CONVERGENT

  If:

    lim_{t→a⁺} ∫_tᵇ f(x) dx = L

  (or the analogous limit for an upper endpoint) where L is a FINITE real
  number, then the integral converges to L.

DIVERGENT

  If the limit is +∞, −∞, or does not exist, then the integral diverges.

THE LOGICAL STRUCTURE

  Convergence is an existence statement: the limit exists and is finite.
  Divergence is the negation: the limit fails to exist or fails to be finite.

  Therefore:
    - to PROVE convergence, you must evaluate the limit (or bound it) and show
      it is finite;
    - to PROVE divergence, you must show the limit is infinite or does not
      exist (or that the relevant bound blows up).

A CAUTION ABOUT NOTATION

  Writing:

    ∫₀¹ 1/√x dx = 2

  is shorthand for "the improper integral converges to 2." It is not a direct
  application of the Fundamental Theorem; it is the result of the limit
  computation.

  Writing "∫₀¹ 1/x dx = ∞" is imprecise: the correct statement is "∫₀¹ 1/x dx
  diverges (to +∞)," because ∞ is not a value.

  Writing "∫₀¹ 1/x dx = 0" is WRONG the integral diverges, and 0 is not the
  value.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. GEOMETRIC INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a nonnegative integrand f ≥ 0 on [a, b] with a singularity at an endpoint,
the improper integral:

  ∫ₐᵇ f(x) dx

represents the AREA of the region bounded by:

  - the graph y = f(x);
  - the x-axis;
  - the vertical lines x = a and x = b;
  - with the understanding that the region extends infinitely upward near the
    singular endpoint.

The definition says: this infinitely tall region has area L exactly when the
finite regions from t to b have areas approaching L as t → a⁺.

THE COUNTERINTUITIVE FACT

  An infinitely tall region can have FINITE area. The example:

    ∫₀¹ 1/√x dx = 2

  is the standard illustration. The region under y = 1/√x for 0 < x ≤ 1 is
  infinitely tall near x = 0 (the graph goes to +∞ as x → 0⁺), but its total
  area is exactly 2.

  The reason is that the width of the "tall part" shrinks: near x = 0, the
  function is large only on a tiny interval, and the area of that interval
  (height × width) stays bounded as the interval shrinks toward zero.

WHEN THE AREA IS INFINITE

  For:

    ∫₀¹ 1/x dx

  the region under y = 1/x for 0 < x ≤ 1 is also infinitely tall near x = 0,
  but this time its area is INFINITE. The height 1/x blows up only as fast as
  the width shrinks, so the product (height × width) does not tend to zero; in
  fact, each "logarithmic shell" contributes the same amount, and infinitely
  many such contributions sum to infinity.

THE COMPARISON PICTURE

  If you shrink the region vertically (replace 1/x by 1/√x), the area can drop
  from infinite to finite. If you stretch it (replace 1/√x by 1/x or 1/x²), the
  area can jump to infinity. The threshold behavior is the content of the p-test
  near zero (Section 17).

THE INVERSE COMPARISON WITH TYPE I

  In Type I, the "width" is infinite and the "height" must decay fast enough.
  In Type II, the "height" is infinite and the "width" of the tall region must
  shrink fast enough.

  Type I:  f decays like 1/xᵖ;  converges iff p > 1.
  Type II: f blows up like 1/xᵖ;  converges iff p < 1.

  Notice the OPPOSITE threshold. This is the single most important contrast in
  the entire subject.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE: A CONVERGENT INTEGRAL (LOWER ENDPOINT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluate:

  ∫₀¹ 1/√x dx.

STEP 1: IDENTIFY THE BAD POINT

  At x = 0, the integrand 1/√x = x^(−1/2) is infinite. The singularity is at
  the LOWER endpoint, so we approach from the right (x → 0⁺).

STEP 2: CONVERT TO A LIMIT

  ∫₀¹ x^(−1/2) dx = lim_{t→0⁺} ∫_t¹ x^(−1/2) dx.

STEP 3: FIND THE ANTIDERIVATIVE

  ∫ x^(−1/2) dx = x^(1/2)/(1/2) = 2√x.

STEP 4: EVALUATE OVER THE FINITE INTERVAL [t, 1]

  ∫_t¹ x^(−1/2) dx = [2√x]_t¹ = 2√1 − 2√t = 2 − 2√t.

STEP 5: TAKE THE LIMIT

  lim_{t→0⁺} (2 − 2√t) = 2 − 2·0 = 2.

CONCLUSION

  ∫₀¹ 1/√x dx = 2, and the integral CONVERGES.

WHY IT CONVERGES

  The finite-interval integral 2 − 2√t approaches 2 because the term 2√t
  vanishes as t → 0⁺. Geometrically, the missing area near 0 (the "tall"
  portion) has area exactly 2√t, which goes to zero as t → 0⁺.

THE CONTRAST WITH 1/x

  Compare with ∫₀¹ 1/x dx (Section 8). The antiderivative is ln x, and ln t
  → −∞, so the area diverges. The difference is the exponent: 1/2 < 1 gives
  a vanishing √t; 1 is the borderline case where the "missing area" stays
  constant (ln t → −∞).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE: A DIVERGENT INTEGRAL (LOWER ENDPOINT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluate:

  ∫₀¹ 1/x dx.

STEP 1: IDENTIFY THE BAD POINT

  At x = 0, the integrand 1/x is infinite. Lower endpoint, so x → 0⁺.

STEP 2: CONVERT TO A LIMIT

  ∫₀¹ 1/x dx = lim_{t→0⁺} ∫_t¹ 1/x dx.

STEP 3: FIND THE ANTIDERIVATIVE

  ∫ 1/x dx = ln|x|.

STEP 4: EVALUATE OVER [t, 1]

  ∫_t¹ 1/x dx = [ln|x|]_t¹ = ln 1 − ln t = 0 − ln t = −ln t.

STEP 5: TAKE THE LIMIT

  As t → 0⁺, ln t → −∞, so −ln t → +∞.

  lim_{t→0⁺} (−ln t) = +∞.

CONCLUSION

  ∫₀¹ 1/x dx DIVERGES (to +∞).

THE LESSON

  Although 1/x → ∞ at x = 0, the crucial point is that the area of the tail
  near 0 does not shrink. The logarithmic antiderivative produces an infinite
  limit. This is the borderline case of the p-test near zero: p = 1 diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE: UPPER ENDPOINT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluate:

  ∫₀¹ 1/√(1 − x) dx.

STEP 1: IDENTIFY THE BAD POINT

  At x = 1, the denominator √(1 − x) = 0, so the integrand is infinite. Upper
  endpoint, so x → 1⁻.

STEP 2: CONVERT TO A LIMIT

  ∫₀¹ 1/√(1 − x) dx = lim_{t→1⁻} ∫₀ᵗ 1/√(1 − x) dx.

STEP 3: FIND THE ANTIDERIVATIVE

  Use the substitution u = 1 − x, du = −dx. Then:

    ∫ (1 − x)^(−1/2) dx = −∫ u^(−1/2) du = −2 u^(1/2) = −2√(1 − x).

STEP 4: EVALUATE OVER [0, t]

  ∫₀ᵗ 1/√(1 − x) dx = [−2√(1 − x)]₀ᵗ = −2√(1 − t) + 2√(1 − 0)
    = 2 − 2√(1 − t).

STEP 5: TAKE THE LIMIT

  As t → 1⁻, 1 − t → 0⁺, so √(1 − t) → 0. Therefore:

    lim_{t→1⁻} (2 − 2√(1 − t)) = 2 − 0 = 2.

CONCLUSION

  ∫₀¹ 1/√(1 − x) dx = 2, and the integral CONVERGES.

THE SUBSTITUTION TRICK

  The substitution u = 1 − x transforms the upper-endpoint singularity at
  x = 1 into a lower-endpoint singularity at u = 0. The resulting integral
  is ∫₀¹ u^(−1/2) du = 2, which is the same computation as Section 7. This
  is a standard way to reduce upper-endpoint cases to lower-endpoint cases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE: UPPER ENDPOINT, DIVERGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluate:

  ∫₀¹ 1/(1 − x) dx.

STEP 1: IDENTIFY THE BAD POINT

  At x = 1, the denominator vanishes, so the integrand is infinite. Upper
  endpoint, x → 1⁻.

STEP 2: CONVERT TO A LIMIT

  ∫₀¹ 1/(1 − x) dx = lim_{t→1⁻} ∫₀ᵗ 1/(1 − x) dx.

STEP 3: FIND THE ANTIDERIVATIVE

  Use u = 1 − x, du = −dx:

    ∫ 1/(1 − x) dx = −∫ du/u = −ln|u| = −ln(1 − x)   (for x < 1).

STEP 4: EVALUATE OVER [0, t]

  ∫₀ᵗ 1/(1 − x) dx = [−ln(1 − x)]₀ᵗ = −ln(1 − t) + ln 1 = −ln(1 − t).

STEP 5: TAKE THE LIMIT

  As t → 1⁻, 1 − t → 0⁺, so ln(1 − t) → −∞, hence −ln(1 − t) → +∞.

  lim_{t→1⁻} (−ln(1 − t)) = +∞.

CONCLUSION

  ∫₀¹ 1/(1 − x) dx DIVERGES (to +∞).

THE LESSON

  The singularity at x = 1 is of type 1/(1 − x), the borderline power p = 1.
  Like 1/x at the lower endpoint, it diverges logarithmically. The upper
  endpoint case mirrors the lower endpoint case.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE p-TEST NEAR ZERO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most useful single result for Type II improper integrals is the p-test
near zero.

THE STATEMENT

  For any real number p:

    ∫₀¹ 1/xᵖ dx  CONVERGES  if  p < 1,

    ∫₀¹ 1/xᵖ dx  DIVERGES   if  p ≥ 1.

THE THRESHOLD

  The threshold is p = 1, the harmonic integral ∫₀¹ 1/x dx, which diverges.
  Every exponent strictly less than 1 converges; every exponent greater than or
  equal to 1 diverges.

THE OPPOSITE THRESHOLD FROM TYPE I

  This is the mirror image of the Type I p-test:

    TYPE I  (near infinity):  ∫₁^∞ 1/xᵖ dx converges iff p > 1.
    TYPE II (near zero):      ∫₀¹ 1/xᵖ dx converges iff p < 1.

  Getting the inequality direction backward is the single most common error in
  the entire topic. Memorize it by the mnemonic: "near zero, SMALLER exponents
  converge; near infinity, LARGER exponents converge."

WHY THE BASE INTERVAL IS [0, 1]

  The lower limit 0 is fixed as the singularity. The upper limit 1 is chosen
  for convenience; for any fixed b > 0, the integral ∫₀ᵇ 1/xᵖ dx has the same
  convergence behavior (the difference ∫₁ᵇ 1/xᵖ dx is a finite proper integral
  when p < 1 or when p is any value and the singularity is only at 0). Only
  the behavior near 0 matters.

  Equivalently, for any a > 0:

    ∫₀ᵃ 1/xᵖ dx  converges iff p < 1.

VALUE WHEN IT CONVERGES

  For p < 1:

    ∫₀¹ 1/xᵖ dx = 1/(1 − p).

  For a general upper limit a > 0 and p < 1:

    ∫₀ᵃ 1/xᵖ dx = a^(1−p)/(1 − p).

HOW TO USE THE TEST

  1. Write the integrand in the form 1/xᵖ (or a constant multiple).
  2. Identify p.
  3. Compare p with 1:
       p < 1  →  converges;
       p ≥ 1  →  diverges.
  4. If a value is requested and p < 1, use the formula (with the constant
     multiple and the upper limit adjusted).

CAUTION

  The p-test applies directly only to integrands that are constant multiples
  of 1/xᵖ, or that can be compared to such a multiple. For more complicated
  integrands, use the comparison test (Section 18) or the limit comparison test
  (Section 19), reducing the integrand to its dominant power behavior near the
  bad point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. PROOF OF THE p-TEST NEAR ZERO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The p-test near zero is proved by evaluating the limit definition in two cases.

CASE 1: p = 1

  ∫₀¹ 1/x dx = lim_{t→0⁺} ∫_t¹ 1/x dx = lim_{t→0⁺} (−ln t) = +∞.

  Diverges.

CASE 2: p ≠ 1

  The antiderivative of x⁻ᵖ is x^(1−p)/(1−p). Therefore:

    ∫_t¹ x⁻ᵖ dx = [x^(1−p)/(1−p)]_t¹ = (1 − t^(1−p))/(1 − p).

  Now take the limit as t → 0⁺. The behavior depends on the exponent 1 − p:

    - If p < 1, then 1 − p > 0, so t^(1−p) → 0 as t → 0⁺. Hence:

        lim_{t→0⁺} (1 − t^(1−p))/(1 − p) = (1 − 0)/(1 − p) = 1/(1 − p),

      a finite number. CONVERGES.

    - If p > 1, then 1 − p < 0, so t^(1−p) = 1/t^(p−1) → +∞ as t → 0⁺.
      Hence the limit is ±∞. DIVERGES.

COMBINING THE CASES

  p < 1: converges (to 1/(1 − p)).
  p = 1: diverges (to +∞).
  p > 1: diverges (to +∞).

  This establishes the p-test near zero in full. ∎

THE ONE-LINE SUMMARY OF THE PROOF

  The exponent 1 − p controls everything: positive exponent (p < 1) sends
  t^(1−p) to zero and produces a finite answer; nonpositive exponent (p ≥ 1)
  sends it to infinity (or to a logarithmic divergence when p = 1) and
  produces divergence.

THE MIRROR IMAGE

  Compare with the Type I proof: near infinity, the exponent 1 − p is NEGATIVE
  for convergence (p > 1), so b^(1−p) → 0. Near zero, the exponent 1 − p is
  POSITIVE for convergence (p < 1), so t^(1−p) → 0. In both cases, convergence
  requires the power of the limit variable to tend to ZERO. The sign of the
  exponent flips because the limit variable goes to 0 in one case and to ∞ in
  the other.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLES USING THE p-TEST NEAR ZERO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 13.1

  ∫₀¹ 1/√x dx.

  Rewrite: 1/√x = x^(−1/2). So p = 1/2. Since 1/2 < 1, CONVERGES.
  Value: 1/(1 − 1/2) = 2. ✓

EXAMPLE 13.2

  ∫₀¹ 1/∛x dx.

  Rewrite: 1/∛x = x^(−1/3). So p = 1/3. Since 1/3 < 1, CONVERGES.
  Value: 1/(1 − 1/3) = 3/2. ✓

EXAMPLE 13.3

  ∫₀¹ 1/x^(1/4) dx.

  Rewrite: x^(−1/4). p = 1/4 < 1, CONVERGES. Value: 1/(1 − 1/4) = 4/3. ✓

EXAMPLE 13.4

  ∫₀¹ 1/x dx.

  p = 1. Since p ≥ 1, DIVERGES. ✓

EXAMPLE 13.5

  ∫₀¹ 1/x² dx.

  p = 2. Since p ≥ 1, DIVERGES. ✓

EXAMPLE 13.6

  ∫₀¹ 1/x^(3/2) dx.

  p = 3/2. Since p ≥ 1, DIVERGES. ✓

EXAMPLE 13.7

  ∫₀¹ 1/x^(0.9) dx.

  p = 0.9 < 1, CONVERGES. Value: 1/(1 − 0.9) = 10. ✓

EXAMPLE 13.8

  ∫₀¹ 1/x^(1.1) dx.

  p = 1.1 ≥ 1, DIVERGES. ✓

EXAMPLE 13.9 (CONSTANT MULTIPLE)

  ∫₀¹ 5/x^(1/2) dx.

  The constant 5 does not affect convergence. p = 1/2 < 1, CONVERGES.
  Value: 5 · 1/(1 − 1/2) = 5 · 2 = 10. ✓

EXAMPLE 13.10 (DIFFERENT UPPER LIMIT)

  ∫₀⁴ 1/√x dx.

  p = 1/2 < 1, CONVERGES. Value: a^(1−p)/(1 − p) = 4^(1/2)/(1/2) = 2/(1/2) = 4.
  Direct check: lim_{t→0⁺} [2√x]_t⁴ = 2·2 − 2·0 = 4. ✓

EXAMPLE 13.11 (UPPER ENDPOINT VIA SUBSTITUTION)

  ∫₀¹ 1/∛(1 − x) dx.

  Substitute u = 1 − x. The integral becomes ∫₀¹ u^(−1/3) du. Here p = 1/3 < 1,
  so CONVERGES. Value: 1/(1 − 1/3) = 3/2. ✓

EXAMPLE 13.12 (NEGATIVE EXPONENT IN THE INTEGRAND)

  ∫₀¹ x dx.

  Rewrite: x = 1/x^(−1), so p = −1. Since −1 < 1, CONVERGES. Value:
  1/(1 − (−1)) = 1/2. ✓ (Of course, directly: [x²/2]₀¹ = 1/2. This case is
  not even improper, but the p-test is consistent.)

THE HABIT TO BUILD

  Before doing any integration, rewrite the integrand as a pure power (times a
  constant if necessary), read off p, and decide convergence immediately. This
  saves enormous time and prevents wasted effort on divergent integrals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE GENERAL FORMULA FOR p < 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For:

  ∫₀¹ 1/xᵖ dx    with p < 1,

the antiderivative is:

  ∫ x⁻ᵖ dx = x^(1−p)/(1−p).

Therefore:

  ∫₀¹ 1/xᵖ dx = lim_{t→0⁺} (1 − t^(1−p))/(1 − p).

Because p < 1 we have 1 − p > 0, so:

  t^(1−p) → 0  as t → 0⁺.

Thus:

  ∫₀¹ 1/xᵖ dx = (1 − 0)/(1 − p) = 1/(1 − p).

THE FORMULA

  ∫₀¹ 1/xᵖ dx = 1/(1 − p)    for p < 1.

WORKED CHECK WITH p = 1/2

  ∫₀¹ 1/√x dx = 1/(1 − 1/2) = 2. ✓

WORKED CHECK WITH p = 1/3

  ∫₀¹ 1/∛x dx = 1/(1 − 1/3) = 3/2. ✓

THE GENERAL UPPER LIMIT a > 0

  For a general upper limit a > 0 and p < 1:

    ∫₀ᵃ 1/xᵖ dx = lim_{t→0⁺} (a^(1−p) − t^(1−p))/(1 − p) = a^(1−p)/(1 − p).

  In particular for p = 1/2:

    ∫₀ᵃ 1/√x dx = 2√a.

  This matches the direct calculation: [2√x]₀ᵃ = 2√a. ✓

A USEFUL SPECIAL CASE

  ∫₀ᵃ 1/√x dx = 2√a    (a > 0).

  This is worth remembering; it appears constantly in geometry and physics
  applications (for example, the surface area of a sphere involves integrals
  of this form).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. INTERIOR INFINITE DISCONTINUITY: SPLITTING THE INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Now consider an integral where the function becomes infinite at an interior
point c of the interval [a, b].

EXAMPLE

  ∫₋₁¹ 1/x dx.

The function 1/x is undefined at x = 0, and 0 is inside [-1, 1]. The integral
is improper for a Type II reason at an interior point.

THE DEFINITION (SPLIT AT THE BAD POINT)

  If f has an infinite discontinuity at c ∈ (a, b), then:

    ∫ₐᵇ f(x) dx = ∫ₐᶜ f(x) dx + ∫_cᵇ f(x) dx,

  where each piece is interpreted as a one-sided limit:

    ∫ₐᶜ f(x) dx = lim_{t→c⁻} ∫ₐᵗ f(x) dx,

    ∫_cᵇ f(x) dx = lim_{t→c⁺} ∫_tᵇ f(x) dx.

  The whole integral CONVERGES if and only if BOTH one-sided integrals
  converge. If either diverges, the whole integral DIVERGES.

THE INDEPENDENCE OF THE SPLIT POINT

  The split must occur at the bad point c (the singularity). Unlike Type I,
  where any finite c works (because the interval is infinite at both ends),
  Type II requires the split AT the discontinuity, because that is where the
  integrand is undefined.

  If there are multiple discontinuities (say c₁ < c₂), the interval must be
  split at each:

    ∫ₐᵇ f = ∫ₐ^(c₁) f + ∫_(c₁)^(c₂) f + ∫_(c₂)^b f,

  with each piece converged separately.

WHY WE SPLIT

  The two sides of the singularity are INDEPENDENT. There is no reason for the
  left divergence and the right divergence to "cancel." The area on each side
  must be finite for the total area to be finite.

  In particular, if the left side has area +∞ and the right side has area −∞,
  the sum +∞ + (−∞) is undefined; the improper integral is declared DIVERGENT,
  and no value is assigned.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WORKED EXAMPLE: INTERIOR DISCONTINUITY (DIVERGENT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluate:

  ∫₋₁¹ 1/x dx.

STEP 1: IDENTIFY THE BAD POINT

  x = 0 is inside [-1, 1]. The integrand 1/x is infinite there.

STEP 2: SPLIT

  ∫₋₁¹ 1/x dx = ∫₋₁⁰ 1/x dx + ∫₀¹ 1/x dx.

STEP 3: EVALUATE THE LEFT PIECE

  ∫₋₁⁰ 1/x dx = lim_{a→0⁻} ∫₋₁ᵃ 1/x dx.

  Antiderivative: ln|x|. So:

    ∫₋₁ᵃ 1/x dx = [ln|x|]₋₁ᵃ = ln|a| − ln|−1| = ln|a| − 0 = ln|a|.

  As a → 0⁻, |a| → 0⁺, so ln|a| → −∞.

  Thus the left piece DIVERGES (to −∞).

STEP 4: EVALUATE THE RIGHT PIECE

  ∫₀¹ 1/x dx = lim_{b→0⁺} ∫_b¹ 1/x dx = lim_{b→0⁺} (0 − ln b) = lim_{b→0⁺} (−ln b) = +∞.

  Thus the right piece DIVERGES (to +∞).

STEP 5: COMBINE

  Both pieces diverge. Therefore the whole integral DIVERGES.

  Notice that the divergences are OPPOSITE in sign (−∞ from the left, +∞ from
  the right), but this does NOT mean the integral equals 0. In the improper-
  integral framework, +∞ + (−∞) is undefined, so the integral is declared
  divergent with no value.

CONCLUSION

  ∫₋₁¹ 1/x dx DIVERGES.

WHY THE ODDNESS ARGUMENT FAILS

  It is tempting to say: "1/x is odd, the interval [-1, 1] is symmetric, so the
  integral must be 0." This is WRONG for improper integrals.

  The oddness of 1/x would give:

    ∫₋₁¹ 1/x dx = lim_{b→0⁺} ∫_{-b}^{-?} ...

  More precisely, if we define a symmetric "cut-out" limit:

    lim_{ε→0⁺} ∫_{[-1, −ε] ∪ [ε, 1]} 1/x dx = lim_{ε→0⁺} 0 = 0.

  This is the CAUCHY PRINCIPAL VALUE, which equals 0. But the principal value
  is NOT the improper integral. The improper integral is defined by TWO
  INDEPENDENT limits, one from each side. Those limits diverge (to −∞ and +∞
  respectively), so the improper integral diverges.

  The lesson: oddness gives a zero principal value, but does NOT imply
  convergence of the improper integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. WORKED EXAMPLE: INTERIOR DISCONTINUITY (CONVERGENT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluate:

  ∫₀² 1/√|x − 1| dx.

STEP 1: IDENTIFY THE BAD POINT

  At x = 1, the denominator √|x − 1| = 0, so the integrand is infinite. The
  point x = 1 is inside (0, 2).

STEP 2: SPLIT

  ∫₀² 1/√|x − 1| dx = ∫₀¹ 1/√(1 − x) dx + ∫₁² 1/√(x − 1) dx.

  (On [0, 1], |x − 1| = 1 − x; on [1, 2], |x − 1| = x − 1.)

STEP 3: EVALUATE THE LEFT PIECE

  ∫₀¹ 1/√(1 − x) dx = 2 (by Section 9). CONVERGES.

STEP 4: EVALUATE THE RIGHT PIECE

  ∫₁² 1/√(x − 1) dx = lim_{t→1⁺} ∫_t² 1/√(x − 1) dx.

  Substitute u = x − 1, du = dx. As x runs from t to 2, u runs from t − 1 to 1:

    ∫_{t−1}^1 u^(−1/2) du = [2√u]_{t−1}^1 = 2√1 − 2√(t − 1) = 2 − 2√(t − 1).

  As t → 1⁺, √(t − 1) → 0, so the limit is 2. CONVERGES.

STEP 5: COMBINE

  Both pieces converge. Total:

    ∫₀² 1/√|x − 1| dx = 2 + 2 = 4.

CONCLUSION

  ∫₀² 1/√|x − 1| dx = 4, and the integral CONVERGES.

THE PATTERN

  Each side of the singularity is a p = 1/2 Type II integral, which converges.
  The total is the sum. The absolute value splits the integrand into two
  power-type pieces, each convergent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMPARISON TEST FOR TYPE II INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Many integrands have no elementary antiderivative. For such integrands we
decide convergence by COMPARISON with a known integral.

THE STATEMENT (DIRECT COMPARISON TEST NEAR A BAD POINT)

  Suppose f is unbounded at an endpoint (say x = a) and satisfies, for all x
  sufficiently close to a (from inside the interval):

    0 ≤ f(x) ≤ g(x),

  where g is also unbounded at x = a. Then:

    - If ∫ₐᵇ g(x) dx converges, then ∫ₐᵇ f(x) dx also converges.
    - If ∫ₐᵇ f(x) dx diverges, then ∫ₐᵇ g(x) dx also diverges.

WHY IT WORKS

  The convergence of ∫ₐᵇ g says the area under g near a is finite. Since f sits
  below g and is nonnegative, the area under f is at most the area under g, so
  it is finite too. Conversely, if the area under f is infinite, then the area
  under the larger function g is also infinite.

THE DIRECTION OF THE INEQUALITY

  The test is about the SMALLER function inheriting convergence from the LARGER
  one, and the LARGER function inheriting divergence from the SMALLER one.

    smaller converges  ←  larger converges
    smaller diverges   →  larger diverges

  The two "useless" directions (larger diverges, smaller converges) do not
  settle anything.

WORKED EXAMPLE 18.1

  Does ∫₀¹ 1/√(x + x²) dx converge?

  For 0 < x ≤ 1: 0 < x + x², so x + x² ≥ x, hence 1/(x + x²) ≤ 1/x.
  Wait: that gives 1/(x + x²) ≤ 1/x, but 1/x diverges near 0. So this upper
  bound is useless.

  Try the other direction: for 0 < x ≤ 1, x + x² ≤ x + x = 2x, so:

    1/√(x + x²) ≥ 1/√(2x) = (1/√2) · 1/√x.

  And ∫₀¹ (1/√2) x^(−1/2) dx converges (p = 1/2 < 1). This lower bound gives
  no information about divergence (it shows the integral is at least a finite
  number).

  Better approach: use the behavior near 0. As x → 0⁺, x + x² = x(1 + x) ~ x.
  So 1/√(x + x²) ~ 1/√x, which has p = 1/2 < 1: CONVERGES.

  (The limit comparison test, Section 19, formalizes this reasoning.)

WORKED EXAMPLE 18.2

  Does ∫₀¹ 1/(x² + x³) dx converge?

  For 0 < x ≤ 1: x² + x³ = x²(1 + x) ≥ x², so:

    1/(x² + x³) ≤ 1/x².

  But ∫₀¹ 1/x² dx diverges (p = 2 ≥ 1). So this upper bound gives no
  information about convergence.

  Try the other direction: x² + x³ ≤ 2x², so:

    1/(x² + x³) ≥ 1/(2x²).

  And ∫₀¹ 1/(2x²) dx diverges. So the integral DIVERGES.

WORKED EXAMPLE 18.3 (COMPARISON WITH A BOUNDED FACTOR)

  Does ∫₀¹ 1/(√x (1 + sin x)) dx converge?

  For 0 < x ≤ 1, 1 ≤ 1 + sin x ≤ 2, so 1/2 ≤ 1/(1 + sin x) ≤ 1. Therefore:

    (1/2)/√x ≤ 1/(√x (1 + sin x)) ≤ 1/√x.

  Both bounds are constant multiples of 1/√x, which has p = 1/2 < 1 and
  converges. By comparison, the given integral CONVERGES.

WORKED EXAMPLE 18.4 (LOGARITHMIC SINGULARITY)

  Does ∫₀^(1/2) 1/(x ln x) dx converge?

  Near x = 0⁺, ln x → −∞, so 1/(x ln x) → 0 from the right? NO. Let us check:
  as x → 0⁺, x → 0⁺ and ln x → −∞, so x ln x → 0⁻ (negative, approaching 0),
  so 1/(x ln x) → −∞. The integrand is unbounded at 0.

  The behavior near 0 is −1/(x |ln x|). Compare with 1/x: for small x,
  1/(x |ln x|) < 1/x because |ln x| > 1. So the integrand is bounded by 1/x
  (in absolute value). But ∫ 1/x diverges. So this upper bound gives no
  information.

  Actually, ∫ 1/(x |ln x|) dx has antiderivative −ln|ln x| (let u = ln x).
  As x → 0⁺, ln x → −∞, |ln x| → +∞, ln|ln x| → +∞, so −ln|ln x| → −∞. Thus
  ∫₀^(1/2) 1/(x ln x) dx DIVERGES.

  (More systematically: substitute u = −ln x, so dx/x = −du. As x goes from
  0⁺ to 1/2, u goes from ∞ to ln 2. The integral becomes ∫_(ln 2)^∞ (−1/u) du
  which diverges logarithmically.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. LIMIT COMPARISON TEST FOR TYPE II
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Direct comparison often requires delicate inequalities. The LIMIT COMPARISON
TEST replaces them with a single limit.

THE STATEMENT

  Let f and g be positive on (a, b] (with a singularity at a) and suppose:

    lim_{x→a⁺} f(x)/g(x) = L,

  where L is a finite positive number (0 < L < ∞). Then:

    ∫ₐᵇ f(x) dx and ∫ₐᵇ g(x) dx

  either BOTH converge or BOTH diverge.

THE INTUITION

  If the ratio f/g tends to a positive finite constant L, then near a, f and g
  are "the same size" up to a constant factor: L/2 ≤ f/g ≤ 2L for x close
  enough to a. Multiplying by g gives (L/2)g ≤ f ≤ 2L g, and the comparison
  test then makes the two integrals have the same convergence behavior.

HOW TO CHOOSE g

  Look at the dominant behavior of f(x) as x → a⁺. For power-type
  singularities, take g(x) = 1/(x − a)ᵖ for some p, choosing p so that the
  ratio f/g has a finite nonzero limit. Then the p-test near zero (with the
  substitution u = x − a) decides convergence of g, and the limit comparison
  test transfers the answer to f.

WORKED EXAMPLE 19.1

  Does ∫₀¹ 1/√(x + x²) dx converge?

  Near x = 0⁺, x + x² ~ x, so f(x) ~ 1/√x. Take g(x) = 1/√x.

    lim_{x→0⁺} f(x)/g(x) = lim_{x→0⁺} √x/√(x + x²) = lim_{x→0⁺} √(x/(x + x²))
      = lim_{x→0⁺} 1/√(1 + x) = 1.

  L = 1 is finite and positive, so f and g have the same convergence behavior.
  Since g = 1/√x converges (p = 1/2 < 1), the given integral CONVERGES. ✓

WORKED EXAMPLE 19.2

  Does ∫₀¹ 1/(x² + x³) dx converge?

  Near 0, x² + x³ ~ x², so f(x) ~ 1/x². Take g(x) = 1/x².

    lim_{x→0⁺} f(x)/g(x) = lim_{x→0⁺} x²/(x² + x³) = lim_{x→0⁺} 1/(1 + x) = 1.

  L = 1, and g = 1/x² diverges (p = 2 ≥ 1), so the integral DIVERGES. ✓

WORKED EXAMPLE 19.3

  Does ∫₀¹ 1/(√x + x) dx converge?

  Near 0, √x dominates x, so the denominator ~ √x, hence f(x) ~ 1/√x. Take
  g(x) = 1/√x.

    lim_{x→0⁺} f(x)/g(x) = lim_{x→0⁺} √x/(√x + x) = lim_{x→0⁺} 1/(1 + √x) = 1.

  L = 1, and g converges (p = 1/2 < 1), so the integral CONVERGES. ✓

WORKED EXAMPLE 19.4

  Does ∫₀¹ (sin x)/x² dx converge?

  Near 0, sin x ~ x, so (sin x)/x² ~ x/x² = 1/x. Take g(x) = 1/x.

    lim_{x→0⁺} f(x)/g(x) = lim_{x→0⁺} [(sin x)/x²] · x = lim_{x→0⁺} (sin x)/x = 1.

  L = 1, and g = 1/x diverges (p = 1), so the integral DIVERGES. ✓

WORKED EXAMPLE 19.5

  Does ∫₀¹ (1 − cos x)/x³ dx converge?

  Near 0, 1 − cos x ~ x²/2, so (1 − cos x)/x³ ~ (x²/2)/x³ = 1/(2x). Take
  g(x) = 1/x.

    lim_{x→0⁺} f(x)/g(x) = lim_{x→0⁺} [(1 − cos x)/x³] · x = lim_{x→0⁺} (1 − cos x)/x² = 1/2.

  L = 1/2 is finite and positive, and g = 1/x diverges (p = 1), so the integral
  DIVERGES. ✓

THE DOMINANT-TERM RULE OF THUMB

  For a function f(x) that behaves like C/(x − a)ᵖ near the singularity x = a:

    ∫ₐᵇ f(x) dx converges iff p < 1.

  For a rational function P(x)/Q(x) with a singularity at x = a where Q(a) = 0
  (and P(a) ≠ 0), the behavior near a is determined by the multiplicity of the
  zero of Q at a: if Q has a zero of multiplicity m at a and P has a zero of
  multiplicity k at a, then f ~ C/(x − a)^(m − k), so:

    - converges iff m − k < 1, i.e., k ≥ m (numerator vanishes at least as
      strongly as denominator);
    - diverges if m − k ≥ 1.

  In the common case P(a) ≠ 0 (k = 0) and Q has a simple zero at a (m = 1),
  the integrand behaves like 1/(x − a), which DIVERGES.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. MIXED CASES: BOTH TYPE I AND TYPE II
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An integral can be improper for BOTH reasons simultaneously. Examples:

  ∫₀^∞ 1/x² dx     Type I at ∞ AND Type II at 0.
  ∫₀^∞ e^(−x)/√x dx Type I at ∞ AND Type II at 0.

THE PROCEDURE FOR MIXED CASES

  1. Split the interval at a finite point c > 0 (chosen so that the integrand
     is continuous on [c, ∞), away from any singularities).

     ∫₀^∞ f(x) dx = ∫₀ᶜ f(x) dx + ∫_c^∞ f(x) dx.

  2. Test the Type II piece ∫₀ᶜ f(x) dx near x = 0 (using the p-test near
     zero or comparison).

  3. Test the Type I piece ∫_c^∞ f(x) dx at infinity (using the p-test at
     infinity or comparison).

  4. The whole integral converges iff BOTH pieces converge. If either diverges,
     the whole integral diverges.

WORKED EXAMPLE 20.1

  ∫₀^∞ 1/x² dx.

  Split at 1: ∫₀¹ 1/x² dx + ∫₁^∞ 1/x² dx.

  First piece: Type II at 0 with p = 2 ≥ 1 → DIVERGES.
  Second piece: Type I at ∞ with p = 2 > 1 → converges.

  Since the first piece diverges, the whole integral DIVERGES. ✓

WORKED EXAMPLE 20.2

  ∫₀^∞ 1/√x · e^(−x) dx.

  Split at 1: ∫₀¹ e^(−x)/√x dx + ∫₁^∞ e^(−x)/√x dx.

  First piece: near 0, e^(−x) → 1, so the integrand ~ 1/√x, which is p = 1/2
  < 1 → CONVERGES.

  Second piece: e^(−x) decays exponentially, which beats any power, so the
  integral CONVERGES.

  Both pieces converge, so the whole integral CONVERGES. ✓

  (In fact, ∫₀^∞ e^(−x)/√x dx = √π, the standard Gamma-function result.)

WORKED EXAMPLE 20.3

  ∫₀^∞ 1/(x + 1) dx.

  Split at 1: ∫₀¹ 1/(x + 1) dx + ∫₁^∞ 1/(x + 1) dx.

  First piece: finite (1/(x + 1) is bounded on [0, 1]). So the first piece is
  a proper integral with value ln 2.

  Second piece: Type I at ∞. Near ∞, 1/(x + 1) ~ 1/x, which is p = 1 → DIVERGES.

  Since the second piece diverges, the whole integral DIVERGES. ✓

  (Notice there is no Type II problem at 0 because 1/(x + 1) is bounded there.
  This is a "pure Type I" problem, even though the lower limit is finite.)

WORKED EXAMPLE 20.4

  ∫₀¹ 1/(x² − 1) dx.

  The integrand has singularities at x = ±1. The point x = 1 is the upper
  endpoint of [0, 1]; the point x = −1 is outside the interval. So this is a
  Type II problem at the upper endpoint only.

  Substitute u = 1 − x (or factor): near x = 1, x² − 1 = (x − 1)(x + 1),
  and x + 1 → 2 ≠ 0, so 1/(x² − 1) ~ 1/(2(x − 1)) = −1/(2(1 − x)).

  The singularity is of type 1/(1 − x) (up to a constant), which has p = 1
  → DIVERGES.

WORKED EXAMPLE 20.5

  ∫₋₁¹ 1/(x² − 1) dx.

  Two interior singularities at x = ±1 actually, these are ENDPOINTS of
  the interval [-1, 1]. So this is a Type II problem at BOTH endpoints.

  Split at 0: ∫₋₁⁰ 1/(x² − 1) dx + ∫₀¹ 1/(x² − 1) dx.

  Each piece is then a Type II problem at its respective endpoint (−1 or +1).
  Both diverge (as in 20.4). Therefore the whole integral DIVERGES. ✓

  (Even though 1/(x² − 1) is odd, the oddness argument fails for improper
  integrals the principal value is 0, but the improper integral diverges.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. SINGULAR BEHAVIOR ANALYSIS NEAR THE BAD POINT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before computing anything, it is often possible to predict convergence from the
asymptotic behavior of f(x) near the bad point.

THE ASYMPTOTIC COMPARISON PRINCIPLE

  If f(x) ~ C/|x − a|ᵖ as x → a (from inside the interval), meaning the ratio
  f(x)/(C/|x − a|ᵖ) → 1, then:

    ∫ₐᵇ f(x) dx converges iff p < 1.

  This is the limit comparison test in its most practical form.

HOW TO FIND THE DOMINANT POWER

  For a rational function, factor out the vanishing factor in the denominator
  and the (possibly) vanishing factor in the numerator, then compare the
  powers.

  For functions involving roots and logs, do the same after converting to
  powers.

  EXAMPLES:

    f(x) = 1/(x²(1 + x))  near 0:  ~ 1/x²       (p = 2: diverges)
    f(x) = 1/(x(1 + x))   near 0:  ~ 1/x        (p = 1: diverges)
    f(x) = 1/(√x(1 + x))  near 0:  ~ 1/√x       (p = 1/2: converges)
    f(x) = x/(x² + x³)    near 0:  ~ 1/x        (p = 1: diverges)
    f(x) = (1 − cos x)/x² near 0:  ~ 1/2        (bounded: converges trivially)
    f(x) = sin x / x²     near 0:  ~ 1/x        (p = 1: diverges)

THE LOGARITHMIC BORDERLINE

  The family 1/(x |ln x|ᵖ) is a useful second borderline:

    ∫₀^(1/2) 1/(x |ln x|ᵖ) dx converges iff p > 1.

  (Substitute u = −ln x to reduce to ∫₁^∞ 1/uᵖ du.)

  So the pure-power borderline p = 1 in 1/xᵖ is NOT the only threshold; logs
  can shift the borderline. But in practice, most textbook problems stay within
  the pure power family and the p-test.

GROWTH HIERARCHY NEAR THE SINGULARITY

  As x → 0⁺:

    |ln x|  ≪  x^(−ε)  ≪  x^(−1/2)  ≪  x^(−1)  ≪  x^(−2)  ≪  …

  for any ε > 0. Therefore:

    - 1/(x |ln x|) diverges (slightly worse than 1/x^(1+ε) for any ε > 0).
    - 1/(x |ln x|²) converges (slightly better than 1/(x |ln x|)).

THE QUICK DIAGNOSTIC

  Ask: "As x → a from inside, how does f(x) compare with 1/|x − a|?"

    - blows up faster than 1/|x − a|: likely diverges;
    - blows up like 1/|x − a|: borderline (diverges, unless the log exponent
      is > 1);
    - blows up slower than 1/|x − a|: likely converges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. INTEGRATION TECHNIQUES USED IN PRACTICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluating the finite-interval integral before taking the limit requires the
standard integration techniques. Here are the ones that appear most often.

POWER REWRITING

  Turn radicals and reciprocals into powers:

    1/√x = x^(−1/2),   1/∛x = x^(−1/3),   1/x^(3/2) = x^(−3/2),
    1/√(1 − x) = (1 − x)^(−1/2).

  This is the single most common first step.

SUBSTITUTION

  For integrands like 1/√(1 − x) or 1/(x ln x), set u = the "inner"
  expression. Remember to change the limits, or to substitute back before
  evaluating.

  EXAMPLE: ∫₀¹ 1/√(1 − x) dx. Let u = 1 − x, du = −dx. As x: 0 → 1,
  u: 1 → 0. The integral becomes ∫₁⁰ u^(−1/2) (−du) = ∫₀¹ u^(−1/2) du = 2. ✓

PARTIAL FRACTIONS

  For rational integrands with a singularity, decompose into partial fractions
  first, then integrate each term and take limits. Each partial-fraction term
  is either a power 1/(x − a)ᵏ or a logarithmic/arctangent form, and the p-test
  handles the limit step.

TRIGONOMETRIC SUBSTITUTION

  For integrands with √(a² − x²) near an endpoint, substitute x = a sin θ. The
  limit at the bad point corresponds to θ → π/2 (or θ → 0), and the
  trigonometric limit is usually finite or infinite in an obvious way.

INTEGRATION BY PARTS

  For products like x ln x or eˣ/x near a singularity, integrate by parts. With
  improper limits, the boundary term uv is evaluated at the bad endpoint via a
  one-sided limit. Often the boundary term vanishes or gives a finite
  contribution.

THE PRINCIPLE

  No special "improper integration technique" exists. You always:

    1. evaluate the ordinary antiderivative,
    2. plug in the finite bound and the one-sided limit variable,
    3. take the limit of the resulting expression.

  The difficulty, when there is one, is entirely in steps 1 and 3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 1: IDENTIFY THE TYPE

  Decide whether the integral has:

    - an infinite upper limit (Type I),
    - an infinite lower limit (Type I),
    - an unbounded integrand at an endpoint (Type II, endpoint case),
    - an unbounded integrand at an interior point (Type II, interior case),
    - both (mixed case).

STEP 2: WRITE THE LIMIT DEFINITION

  - Endpoint, lower: ∫ₐᵇ f(x) dx = lim_{t→a⁺} ∫_tᵇ f(x) dx.
  - Endpoint, upper: ∫ₐᵇ f(x) dx = lim_{t→b⁻} ∫ₐᵗ f(x) dx.
  - Interior: split at the bad point c and treat each piece as an endpoint case.

  Never write the bad endpoint directly into an antiderivative.

STEP 3: TRY A CONVERGENCE TEST FIRST (IF ONLY CONVERGENCE IS ASKED)

  Rewrite the integrand in power form near the bad point. Identify the
  dominant power p as x → a (from inside). Apply the p-test near zero
  (p < 1 converges) or the limit comparison test.

  This step often answers the question without any integration.

STEP 4: FIND THE ORDINARY ANTIDERIVATIVE

  Use power rewriting, substitution, integration by parts, partial fractions,
  or trigonometric substitution as appropriate.

STEP 5: EVALUATE OVER THE FINITE INTERVAL

  Substitute the upper and lower bounds into the antiderivative to get an
  explicit function of the limit variable (t or a or b).

STEP 6: TAKE THE LIMIT

  Compute lim_{t→a⁺} or lim_{t→b⁻} of the expression from Step 5.

  Typical limit facts used here:

    t^α → 0 as t → 0⁺ for α > 0;
    ln t → −∞ as t → 0⁺;
    (b − t)^α → 0 as t → b⁻ for α > 0;
    ln(b − t) → −∞ as t → b⁻;
    sin t / t → 1 as t → 0;
    (1 − cos t)/t² → 1/2 as t → 0.

STEP 7: CLASSIFY THE RESULT

  - Finite number L → CONVERGES to L.
  - ±∞ or does not exist → DIVERGES.

STEP 8: FOR INTERIOR SINGULARITIES, COMBINE

  If both one-sided integrals converge, add their values. If either diverges,
  the whole integral diverges.

STEP 9: DOUBLE-CHECK

  - Does the answer respect the sign of the integrand? (If f ≥ 0, the value
    must be ≥ 0.)
  - Does the convergence verdict match the asymptotic prediction (Step 3)?
  - For a p-integral, does the value match the formula 1/(1 − p)?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 24.1 (BASIC CONVERGENT, LOWER ENDPOINT)

  Evaluate ∫₀¹ 1/√x dx.

  Step 1: Type II, lower endpoint 0.
  Step 2: lim_{t→0⁺} ∫_t¹ x^(−1/2) dx.
  Step 3: p = 1/2 < 1, so convergence predicted.
  Step 4: antiderivative: 2√x.
  Step 5: [2√x]_t¹ = 2 − 2√t.
  Step 6: as t → 0⁺, 2√t → 0, so the limit is 2.
  Step 7: CONVERGES to 2. ✓

EXAMPLE 24.2 (BASIC DIVERGENT, LOWER ENDPOINT)

  Evaluate ∫₀¹ 1/x dx.

  Step 2: lim_{t→0⁺} ∫_t¹ 1/x dx.
  Step 4: antiderivative ln x.
  Step 5: [ln x]_t¹ = 0 − ln t = −ln t.
  Step 6: as t → 0⁺, −ln t → +∞.
  Step 7: DIVERGES (to +∞). ✓

EXAMPLE 24.3 (CONVERGENT, UPPER ENDPOINT)

  Evaluate ∫₀¹ 1/√(1 − x) dx.

  Step 2: lim_{t→1⁻} ∫₀ᵗ 1/√(1 − x) dx.
  Step 4: antiderivative −2√(1 − x).
  Step 5: [−2√(1 − x)]₀ᵗ = −2√(1 − t) + 2.
  Step 6: as t → 1⁻, √(1 − t) → 0, limit = 2.
  Step 7: CONVERGES to 2. ✓

EXAMPLE 24.4 (DIVERGENT, UPPER ENDPOINT)

  Evaluate ∫₀¹ 1/(1 − x) dx.

  Step 2: lim_{t→1⁻} ∫₀ᵗ 1/(1 − x) dx.
  Step 4: antiderivative −ln(1 − x).
  Step 5: [−ln(1 − x)]₀ᵗ = −ln(1 − t).
  Step 6: as t → 1⁻, −ln(1 − t) → +∞.
  Step 7: DIVERGES (to +∞). ✓

EXAMPLE 24.5 (CUBE ROOT, LOWER ENDPOINT)

  Evaluate ∫₀¹ 1/∛x dx.

  Step 2: lim_{t→0⁺} ∫_t¹ x^(−1/3) dx.
  Step 4: antiderivative (3/2) x^(2/3).
  Step 5: [(3/2) x^(2/3)]_t¹ = 3/2 − (3/2) t^(2/3).
  Step 6: as t → 0⁺, t^(2/3) → 0, limit = 3/2.
  Step 7: CONVERGES to 3/2. ✓

EXAMPLE 24.6 (POWER p = 2, DIVERGENT)

  Evaluate ∫₀¹ 1/x² dx.

  Step 2: lim_{t→0⁺} ∫_t¹ x^(−2) dx.
  Step 4: antiderivative −1/x.
  Step 5: [−1/x]_t¹ = −1 + 1/t.
  Step 6: as t → 0⁺, 1/t → +∞, so the limit is +∞.
  Step 7: DIVERGES. ✓

EXAMPLE 24.7 (LINEAR DENOMINATOR, CONVERGENT)

  Evaluate ∫₀¹ 1/√(2 − x) dx.

  Step 2: lim_{t→1⁻} ∫₀ᵗ (2 − x)^(−1/2) dx.
  Step 4: antiderivative −2√(2 − x).
  Step 5: [−2√(2 − x)]₀ᵗ = −2√(2 − t) + 2√2.
  Step 6: as t → 1⁻, 2 − t → 1, √(2 − t) → 1, so the limit is −2 + 2√2 = 2(√2 − 1).
  Step 7: CONVERGES to 2(√2 − 1). ✓

EXAMPLE 24.8 (LINEAR DENOMINATOR, DIVERGENT)

  Evaluate ∫₀¹ 1/(2 − x)² dx.

  Step 2: lim_{t→1⁻} ∫₀ᵗ (2 − x)^(−2) dx.
  Step 4: antiderivative 1/(2 − x).
  Step 5: [1/(2 − x)]₀ᵗ = 1/(2 − t) − 1/2.
  Step 6: as t → 1⁻, 1/(2 − t) → 1, limit = 1 − 1/2 = 1/2.
  Wait this converges! Let me check.

  Hmm. ∫₀¹ 1/(2 − x)² dx is NOT actually improper: 2 − x is nonzero on [0, 1]
  (it ranges from 2 to 1). There is no singularity at all!

  So this is a PROPER integral with value 1/2. ✓

  The lesson: always check whether the integrand is actually unbounded on [a, b].
  The interval [0, 1] avoids the singularity at x = 2.

EXAMPLE 24.9 (INTERIOR SINGULARITY, CONVERGENT)

  Evaluate ∫₀² 1/√|x − 1| dx.

  As in Section 17: split at 1, each piece equals 2, total 4. ✓

EXAMPLE 24.10 (INTERIOR SINGULARITY, DIVERGENT)

  Evaluate ∫₋₁¹ 1/x dx.

  As in Section 16: split at 0, each piece diverges, total diverges. ✓

EXAMPLE 24.11 (INTERIOR SINGULARITY, ONE SIDE CONVERGES, ONE DIVERGES)

  Consider ∫₋₁² 1/√|x| dx.

  Singularity at 0. Split:

    ∫₋₁⁰ 1/√|x| dx + ∫₀² 1/√|x| dx.

  Left piece: ∫₋₁⁰ 1/√(−x) dx = lim_{t→0⁻} ∫₋₁ᵗ (−x)^(−1/2) dx. Substitute
  u = −x, du = −dx. As x: −1 → t, u: 1 → −t (approaching 0⁺). The integral
  becomes ∫₁^(−t) u^(−1/2) (−du) = ∫_(−t)¹ u^(−1/2) du = [2√u]_(−t)¹
  = 2 − 2√(−t). As t → 0⁻, √(−t) → 0, so limit = 2. CONVERGES.

  Right piece: ∫₀² 1/√x dx = lim_{t→0⁺} [2√x]_t² = 2√2 − 0 = 2√2. CONVERGES.

  Total: 2 + 2√2. ✓

EXAMPLE 24.12 (LOGARITHMIC SINGULARITY, DIVERGENT)

  Evaluate ∫₀^(1/2) 1/(x ln x) dx.

  As in Example 18.4: substitute u = −ln x (positive for x ∈ (0, 1)). The
  integral becomes ∫_(ln 2)^∞ 1/u du, which diverges logarithmically.
  DIVERGES. ✓

EXAMPLE 24.13 (LOGARITHMIC SINGULARITY, CONVERGENT)

  Evaluate ∫₀^(1/2) 1/(x (ln x)²) dx.

  Substitute u = −ln x. Then dx/x = −du, and the integrand becomes
  1/(x (ln x)²) dx = (ln x)^(−2) · dx/x = u^(−2) · (−du). As x goes from 0⁺
  to 1/2, u goes from ∞ to ln 2. The integral becomes:

    ∫_∞^(ln 2) u^(−2) (−du) = ∫_(ln 2)^∞ u^(−2) du = [−1/u]_(ln 2)^∞
      = 0 + 1/ln 2 = 1/ln 2.

  CONVERGES to 1/ln 2. ✓

EXAMPLE 24.14 (TRIGONOMETRIC SINGULARITY, DIVERGENT)

  Evaluate ∫₀^(π/2) tan x dx.

  At x = π/2, tan x → +∞. Upper endpoint, x → π/2⁻.

  ∫₀^(π/2) tan x dx = lim_{t→π/2⁻} ∫₀ᵗ tan x dx.

  Antiderivative: ∫ tan x dx = −ln|cos x|.

  ∫₀ᵗ tan x dx = [−ln|cos x|]₀ᵗ = −ln|cos t| + ln|cos 0| = −ln|cos t| + 0
    = −ln|cos t|.

  As t → π/2⁻, cos t → 0⁺, so ln|cos t| → −∞, hence −ln|cos t| → +∞.

  DIVERGES (to +∞). ✓

EXAMPLE 24.15 (TRIGONOMETRIC SINGULARITY, CONVERGENT)

  Evaluate ∫₀^(π/2) 1/√(cos x) dx.

  At x = π/2, cos x → 0⁺, so 1/√(cos x) → +∞. Upper endpoint.

  Near x = π/2, cos x = sin(π/2 − x) ≈ π/2 − x. So the integrand behaves like
  1/√(π/2 − x). This is of type 1/(π/2 − x)^(1/2), which has p = 1/2 < 1:
  CONVERGES.

  (The exact value involves elliptic integrals and is not elementary, but
  convergence follows from the p-test comparison.)

EXAMPLE 24.16 (TRIGONOMETRIC, CONVERGENT, EXACT VALUE)

  Evaluate ∫₀^(π/2) 1/√(sin x) dx.

  Near x = 0, sin x ≈ x, so the integrand behaves like 1/√x, which has
  p = 1/2 < 1: CONVERGES.

  Near x = π/2, sin x → 1, so the integrand is bounded: no singularity there.

  The integral converges (to a value involving Γ(1/4) and π, specifically
  √(2π)/Γ(3/4) or related elliptic-integral expressions).

EXAMPLE 24.17 (SUBSTITUTION TO SIMPLIFY)

  Evaluate ∫₀¹ ln x / √x dx.

  Near x = 0⁺, ln x → −∞ but √x → 0⁺. The product ln x/√x → −∞ (logarithm
  beats any power). So the singularity at 0 is of type |ln x|/√x.

  Compare with 1/x^(1/2 + ε) for any ε > 0: |ln x|/√x ≪ 1/x^(1/2 + ε) as
  x → 0⁺ (log grows slower than any power). Since 1/2 + ε < 1 for small ε,
  the p-test gives convergence.

  More directly: substitute u = √x, so x = u², dx = 2u du. As x: 0 → 1,
  u: 0 → 1. Then:

    ∫₀¹ ln x / √x dx = ∫₀¹ ln(u²) / u · 2u du = ∫₀¹ 2 ln u · 2 du = 4 ∫₀¹ ln u du.

  ∫₀¹ ln u du = lim_{t→0⁺} ∫_t¹ ln u du = lim_{t→0⁺} [u ln u − u]_t¹
    = lim_{t→0⁺} [(0 − 1) − (t ln t − t)] = −1 − 0 = −1.

  So the value is 4 · (−1) = −4. CONVERGES to −4. ✓

  (Note: t ln t → 0 as t → 0⁺, a standard limit.)

EXAMPLE 24.18 (EXPONENTIAL SINGULARITY)

  Evaluate ∫₀¹ e^(1/x) dx WAIT. Near x = 0⁺, 1/x → +∞, so e^(1/x) → +∞
  extremely fast. This is wildly divergent.

  To see it: the integrand exceeds any power 1/xᵖ near 0 (since e^(1/x) grows
  faster than any power). So the integral DIVERGES (to +∞).

  This is an example where the p-test does not directly apply (e^(1/x) is not
  a power function), but the growth hierarchy shows that the singularity is
  much worse than any power singularity, hence divergent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. COMPARISON TABLE OF COMMON TYPE II INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quick-reference table of frequently encountered Type II improper integrals.

  INTEGRAL                              CONVERGENCE       VALUE (if convergent)
  ────────────────────────────────────  ────────────────  ──────────────────────
  ∫₀¹ 1/√x dx                           converges         2
  ∫₀¹ 1/∛x dx                           converges         3/2
  ∫₀¹ 1/x^(1/4) dx                      converges         4/3
  ∫₀¹ 1/x^(1/2) dx                      converges         2
  ∫₀¹ 1/x dx                            diverges         
  ∫₀¹ 1/x² dx                           diverges         
  ∫₀¹ 1/x^(3/2) dx                      diverges         
  ∫₀¹ 1/x^(1.1) dx                      diverges         
  ∫₀¹ 1/x^(0.9) dx                      converges         10
  ∫₀ᵃ 1/√x dx  (a > 0)                  converges         2√a
  ∫₀ᵃ 1/xᵖ dx  (p < 1, a > 0)           converges         a^(1−p)/(1 − p)
  ∫₀¹ 1/√(1 − x) dx                     converges         2
  ∫₀¹ 1/(1 − x) dx                      diverges         
  ∫₀¹ 1/(1 − x)² dx                     diverges         
  ∫₀¹ 1/√(1 − x)² dx                    diverges         
  ∫₀¹ 1/∛(1 − x) dx                     converges         3/2
  ∫₀^(π/2) tan x dx                     diverges         
  ∫₀^(π/2) 1/√(cos x) dx                converges         (elliptic)
  ∫₀¹ ln x dx                           converges         −1
  ∫₀¹ ln x / √x dx                      converges         −4
  ∫₀^(1/2) 1/(x |ln x|) dx              diverges         
  ∫₀^(1/2) 1/(x (ln x)²) dx             converges         1/ln 2
  ∫₋₁¹ 1/x dx                           diverges           (PV = 0)
  ∫₋₁¹ 1/x² dx                          diverges         
  ∫₋₁¹ 1/|x| dx                         diverges         
  ∫₋₁¹ 1/√|x| dx                        converges         4
  ∫₀² 1/√|x − 1| dx                     converges         4
  ∫₀¹ 1/(x² − 1) dx                     diverges         
  ∫₀¹ (1 − cos x)/x² dx                 converges         1/2
  ∫₀¹ sin x / x dx                      converges         1  (proper, bounded)
  ∫₀¹ (sin x)/x² dx                     diverges         
  ∫₀¹ (1 − cos x)/x³ dx                 diverges         
  ∫₀¹ 1/√(x + x²) dx                    converges         2 ln(1 + √2)
  ∫₀¹ 1/(x² + x³) dx                    diverges         

THE PATTERN

  Almost every convergent value comes from one of:
    (i)  a power t^(1−p) with p < 1 going to zero,
    (ii) a logarithm ln t staying bounded (rare logs usually diverge),
    (iii) a bounded factor multiplying a convergent power.

  Almost every divergent case comes from one of:
    (i)  a power t^(1−p) with p ≥ 1 going to infinity (or ln t → −∞),
    (ii) an exponential singularity (worse than any power),
    (iii) a logarithmic singularity 1/(x |ln x|ᵖ) with p ≤ 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROBABILITY AND STATISTICS

  - Beta distributions and beta-function integrals: ∫₀¹ x^(α−1) (1 − x)^(β−1)
    dx converges iff α > 0 and β > 0. The convergence near 0 requires α > 0,
    which corresponds to p = 1 − α < 1; near 1, β > 0 gives p = 1 − β < 1.
    This is the p-test near zero applied at BOTH endpoints.
  - Order statistics: expectations of the form ∫₀¹ x^k (1 − x)^(−1/2) dx,
    which converge near 1 because the exponent −1/2 corresponds to p = 1/2 < 1.
  - Densities with singularities at the boundary of their support (for
    example, the arcsine distribution has density 1/√(x(1 − x)), with p = 1/2
    singularities at both 0 and 1, both convergent).

PHYSICS

  - Gravitational potential of a thin rod at an endpoint: ∫₀^L 1/x dx
    diverges (logarithmic singularity).
  - Electric field near a charged line or sheet: the field formulas involve
    Type II integrals whose convergence depends on the exponent of the
    singularity.
  - Work done by a force with a 1/r² singularity near a point mass: the energy
    integral ∫_a^b 1/r² dr converges at the near endpoint only if the near
    limit is away from r = 0; if the integration range includes r = 0, the
    integral diverges.
  - Wave functions in quantum mechanics: normalization integrals ∫ |ψ|² dx
    near a Coulomb singularity 1/r behave like ∫ r²/r² dr = ∫ dr, which is
    finite near r = 0 (the r² from the volume element cancels the 1/r²). But
    the 1/r³ case (dipole-dipole) gives ∫ r²/r³ dr = ∫ dr/r, which diverges
   the source of "ultraviolet divergences" in field theory.

CALCULUS AND ANALYSIS

  - Convergence of the Beta function B(α, β) = ∫₀¹ x^(α−1)(1 − x)^(β−1) dx
    for α, β > 0.
  - Convergence of the Gamma function integral Γ(α) = ∫₀^∞ x^(α−1) e^(−x) dx
    requires SPLITTING at 1: near 0, x^(α−1) e^(−x) ~ x^(α−1), which is Type II
    with p = 1 − α; convergence requires α > 1 − 1 = 0. Near ∞, the exponential
    decay makes the integral converge for all α. So the Gamma function is
    defined for α > 0.
  - Arc length of a curve with a vertical tangent: the arc-length integral
    ∫ₐᵇ √(1 + (f')²) dx may have a Type II singularity when f' blows up.
  - Surface area of revolution near a singular profile: the surface-area
    integral may diverge even when the volume integral converges (Gabriel's
    Horn: y = 1/x revolved about the x-axis has finite volume and infinite
    surface area).

ENGINEERING AND GEOMETRY

  - The area under a singular curve (like y = 1/√x near x = 0) is finite; the
    surface area of revolution of the same curve may be infinite.
  - Singularities in stress and strain fields near a crack tip: 1/√r
    singularities are integrable (p = 1/2 < 1), while 1/r or worse are not.
  - Aperture integrals in diffraction theory: the field near an edge involves
    1/√r singularities, which are integrable.

EVERYDAY ANALOGIES

  - A hill that becomes infinitely tall but extremely narrow: total volume can
    be finite if the width shrinks fast enough.
  - A dripping faucet that spatters at a single instant: the total water over
    a brief time can be finite even if the flow rate is momentarily infinite.
  - A very sharp needle (infinite pressure at the tip) piercing a surface: the
    total force is finite if the pressure drops fast enough away from the tip.

THE UNIFYING IDEA

  Every application is a competition between the growth of the integrand near
  the bad point and the shrinking size of the region where it is large. The
  improper integral resolves the competition into a yes/no (converge/diverge)
  and, when it converges, a number. The threshold is p = 1 for power
  singularities: milder singularities (p < 1) converge, sharper ones (p ≥ 1)
  diverge.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. IGNORING THE DISCONTINUITY.
     Treating ∫₀¹ 1/x dx as an ordinary definite integral with antiderivative
     ln x and endpoints 0 and 1. The Fundamental Theorem does not apply because
     1/x is undefined at x = 0. Always check for unboundedness first.

  2. PLUGGING THE DISCONTINUITY DIRECTLY INTO THE ANTIDERIVATIVE.
     Writing [ln x]₀¹ or [2√x]₀¹ without a limit variable. The correct forms
     are lim_{t→0⁺} [ln x]_t¹ or lim_{t→0⁺} [2√x]_t¹. Substituting t = 0
     directly (as in "2√0 = 0") is valid only after taking the limit, and
     only when the limit is finite.

  3. FORGETTING TO SPLIT AN INTERIOR DISCONTINUITY.
     For ∫₋₁¹ 1/x dx, splitting at 0 is mandatory. Treating it as a single
     integral and invoking oddness gives the wrong answer 0.

  4. INVOKING ODDNESS TO CONCLUDE ZERO.
     For ∫₋₁¹ 1/x dx, 1/x is odd and [-1, 1] is symmetric, but the improper
     integral DIVERGES. Oddness gives a zero PRINCIPAL VALUE, not a zero
     improper integral. The two one-sided limits must each exist and be finite.

  5. ASSUMING AN INFINITE FUNCTION VALUE MEANS DIVERGENCE.
     ∫₀¹ 1/√x dx converges even though 1/√x → ∞ at x = 0. The singularity is
     mild enough (p = 1/2 < 1).

  6. USING THE TYPE I p-TEST FOR A TYPE II INTEGRAL.
     For Type I (near ∞): converges iff p > 1. For Type II (near 0): converges
     iff p < 1. Getting the inequality direction backward is the most common
     systematic error. Mnemonic: near zero, smaller p; near ∞, larger p.

  7. FORGETTING THE CORRECT ONE-SIDED SIGN OF THE LIMIT VARIABLE.
     For an upper endpoint b, the limit is t → b⁻ (from the left). For a lower
     endpoint a, the limit is t → a⁺ (from the right). Getting the direction
     wrong gives nonsense (e.g., √(1 − t) with t > 1 is imaginary).

  8. MISCALCULATING THE ANTIDERIVATIVE.
     The antiderivative of (1 − x)^(−1/2) is −2√(1 − x), NOT +2√(1 − x).
     The chain rule factor from u = 1 − x produces a minus sign. Similarly,
     ∫ 1/(1 − x) dx = −ln|1 − x|, not +ln|1 − x|.

  9. FORGETTING THE ABSOLUTE VALUE IN ln|x|.
     ∫ 1/x dx = ln|x|, not ln x. When the interval includes negative x (as in
     ∫₋₁⁰ 1/x dx), the absolute value is essential.

  10. MISIDENTIFYING THE SINGULARITY POINT.
      For ∫₀¹ 1/(2 − x)² dx, there is no singularity at all on [0, 1] (the
      bad point is x = 2, outside the interval). The integral is proper and
      equals 1/2. Do not assume every integral with a power in the denominator
      is improper.

  11. FORGETTING TO CHECK ALL POSSIBLE SINGULARITIES.
      For ∫₀¹ 1/(x² − 1) dx, there is a singularity at x = 1 (upper endpoint)
      AND at x = −1 (outside the interval). Only the singularity at x = 1
      matters here. For ∫₋₁¹ 1/(x² − 1) dx, BOTH endpoints are singularities
      and the integral must be split.

  12. CONFUSING INTERIOR SINGULARITY WITH ONE-SIDED CASE.
      For an interior singularity, both one-sided limits must be checked
      independently. Getting the left piece to converge does not guarantee the
      right piece converges.

  13. FORGETTING THAT A DIVERGENT INTEGRAL HAS NO VALUE.
      Writing "∫₋₁¹ 1/x dx = 0" because of oddness is wrong. The integral
      DIVERGES. State "diverges" and stop.

  14. MIS-USING THE COMPARISON TEST IN THE WRONG DIRECTION.
      To prove convergence, you need an upper bound that converges (smaller
      than a convergent function). To prove divergence, you need a lower bound
      that diverges (larger than a divergent function). Comparing the other
      way proves nothing.

  15. IGNORING THE NONNEGATIVITY REQUIREMENT IN COMPARISON.
      The direct comparison test requires 0 ≤ f ≤ g near the bad point. For
      sign-changing integrands, first pass to absolute values or split.

  16. CONFUSING p-TEST WITH LOG TESTS.
      1/(x |ln x|) diverges (like 1/x); 1/(x |ln x|²) converges (slightly
      better than 1/x). Do not apply the pure-power p-test to logarithmic
      integrands.

  17. FORGETTING THE DOMAIN OF THE INTEGRAND.
      1/√x requires x > 0; the integral ∫₀¹ 1/√x dx is defined as a limit from
      the RIGHT (x → 0⁺). The left-sided limit is not defined (1/√x is
      imaginary for x < 0).

  18. DROPPING THE LIMIT SIGN TOO EARLY.
      Writing ∫₀¹ 1/√x dx = [2√x]₀¹ = 2 − 2·0 = 2 is sloppy: it looks like
      direct substitution at 0. The correct chain retains lim_{t→0⁺} until
      the last step.

  19. MIS-EVALUATING lim_{t→0⁺} t^(1−p) WHEN p ≥ 1.
      When 1 − p ≤ 0 (i.e., p ≥ 1), t^(1−p) → ∞ (or 1 for p = 1, which then
      gives a log). Getting the sign of the exponent backward flips the
      convergence verdict.

  20. ASSUMING A DIVERGENT INTEGRAL "EQUALS ∞".
      Divergence also covers oscillation and other failure modes. Writing
      "= ∞" is only correct when the limit is specifically +∞.

  21. FORGETTING THE CONSTANT FACTOR IN THE VALUE FORMULA.
      For ∫₀¹ 5/√x dx, the value is 5 · 2 = 10, not 2. The constant multiplies
      the result.

  22. APPLYING THE 1/(1 − p) FORMULA WITHOUT ADJUSTING THE UPPER LIMIT.
      For ∫₀ᵃ 1/xᵖ dx with a ≠ 1, the value is a^(1−p)/(1 − p), not
      1/(1 − p). The formula 1/(1 − p) is specific to the upper limit 1.

  23. FORGETTING THAT THE ANTIDERIVATIVE IS EVALUATED BETWEEN t AND b, NOT
      BETWEEN a AND b.
      For an upper-endpoint singularity, the integral is ∫ₐᵗ f(x) dx, with t
      as the moving upper bound and a fixed. Do not swap them.

  24. FORGETTING TO CHECK BOTH ENDPOINTS WHEN BOTH ARE SINGULAR.
      For ∫₀¹ 1/√(x(1 − x)) dx, both x = 0 and x = 1 are singularities. Split
      at 1/2 and test each piece. (Both pieces converge, giving the value π,
      a beta-function result.)

  25. ASSUMING AN INTERIOR SINGULARITY CONTRIBUTES ZERO BY SYMMETRY.
      For ∫₋₁¹ 1/x dx, the oddness argument fails; the two one-sided integrals
      diverge independently. The whole integral diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. ∫₀¹ 1/√x dx.
     Solution: lim_{t→0⁺} [2√x]_t¹ = 2 − 0 = 2. Converges. ✓

  2. ∫₀¹ 1/x dx.
     Solution: lim_{t→0⁺} [ln x]_t¹ = 0 − (−∞) = +∞. Diverges. ✓

  3. ∫₀¹ 1/x² dx.
     Solution: lim_{t→0⁺} [−1/x]_t¹ = −1 + ∞ = +∞. Diverges. ✓

  4. ∫₀¹ 1/∛x dx.
     Solution: lim_{t→0⁺} [(3/2) x^(2/3)]_t¹ = 3/2 − 0 = 3/2. Converges. ✓

  5. ∫₀¹ 1/x^(1/4) dx.
     Solution: p = 1/4 < 1, converges. Value: 1/(1 − 1/4) = 4/3. ✓

  6. ∫₀¹ 1/x^(3/2) dx.
     Solution: p = 3/2 ≥ 1, diverges. ✓

  7. ∫₀¹ 1/√(1 − x) dx.
     Solution: lim_{t→1⁻} [−2√(1 − x)]₀ᵗ = 2 − 0 = 2. Converges. ✓

  8. ∫₀¹ 1/(1 − x) dx.
     Solution: lim_{t→1⁻} [−ln(1 − x)]₀ᵗ = −ln(1 − t) → +∞. Diverges. ✓

  9. ∫₀¹ 1/(1 − x)² dx.
     Solution: lim_{t→1⁻} [1/(1 − x)]₀ᵗ = 1/(1 − t) − 1 → +∞. Diverges. ✓

  10. ∫₀¹ 1/∛(1 − x) dx.
      Solution: p = 1/3 < 1, converges. Value: 1/(1 − 1/3) = 3/2. ✓

  11. ∫₀¹ 1/√(4 − x) dx.
      Solution: antiderivative −2√(4 − x). lim_{t→1⁻} [−2√(4 − x)]₀ᵗ
      = −2√3 + 4 = 4 − 2√3. Converges. ✓

  12. ∫₀¹ 1/(2 − x) dx.
      Solution: antiderivative −ln|2 − x|. This is actually PROPER (2 − x is
      between 1 and 2 on [0, 1]). Value: [−ln(2 − x)]₀¹ = −ln 1 + ln 2 = ln 2.
      ✓

  13. ∫₀¹ 1/(2 − x)² dx.
      Solution: proper (no singularity on [0, 1]). Antiderivative 1/(2 − x).
      Value: [1/(2 − x)]₀¹ = 1 − 1/2 = 1/2. ✓

  14. ∫₀⁴ 1/√x dx.
      Solution: lim_{t→0⁺} [2√x]_t⁴ = 4 − 0 = 4. Converges. ✓
      Check with formula: a^(1−p)/(1 − p) = 4^(1/2)/(1/2) = 4. ✓

  15. ∫₀⁹ 1/√x dx.
      Solution: 2√9 = 6. Converges. ✓

  16. ∫₋₁¹ 1/x dx.
      Solution: split at 0. Left: lim_{a→0⁻} [ln|x|]₋₁ᵃ = ln|a| → −∞. Right:
      lim_{b→0⁺} [ln|x|]_b¹ = −ln b → +∞. Both diverge. DIVERGES. ✓

  17. ∫₋₁¹ 1/x² dx.
      Solution: split at 0. Left: lim_{a→0⁻} [−1/x]₋₁ᵃ = −1/a + 1 → −∞ (since
      a → 0⁻). Wait: −1/a → −∞ as a → 0⁻, so the limit is −∞... but 1/x² ≥ 0,
      so the integral should be positive. Let me recheck.

      For x < 0, 1/x² > 0, so the integral ∫₋₁⁰ 1/x² dx is positive. The
      antiderivative of 1/x² is −1/x, so:

      ∫₋₁ᵃ 1/x² dx = [−1/x]₋₁ᵃ = −1/a + 1/(−1) = −1/a − 1.

      As a → 0⁻, −1/a → +∞ (since a is negative, −1/a is positive and → +∞).
      So the limit is +∞. Left diverges. Similarly right diverges. Total
      DIVERGES. ✓

  18. ∫₋₁¹ 1/|x| dx.
      Solution: split at 0. Left: 1/|x| = −1/x, so ∫₋₁ᵃ (−1/x) dx = [−ln|x|]₋₁ᵃ
      = −ln|a| → +∞. Right: 1/x, ∫_b¹ (1/x) dx = −ln b → +∞. Both diverge.
      DIVERGES. ✓

  19. ∫₋₁¹ 1/√|x| dx.
      Solution: split. Left: substitute u = −x, becomes ∫₀¹ u^(−1/2) du = 2.
      Right: ∫₀¹ x^(−1/2) dx = 2. Total 4. Converges. ✓

  20. ∫₀² 1/√|x − 1| dx.
      Solution: split at 1. Each piece = 2. Total 4. Converges. ✓

  21. ∫₀² 1/(x − 1)² dx.
      Solution: split at 1. Left: ∫₀¹ 1/(x − 1)² dx = lim_{t→1⁻} [−1/(x − 1)]₀ᵗ
      = −1/(t − 1) − 1 → +∞ (since t − 1 → 0⁻, −1/(t − 1) → +∞). Right:
      similarly +∞. Total DIVERGES. ✓

  22. ∫₀^(π/2) tan x dx.
      Solution: lim_{t→π/2⁻} [−ln|cos x|]₀ᵗ = −ln|cos t| → +∞. Diverges. ✓

  23. ∫₀^(π/2) 1/√(cos x) dx.
      Solution: near π/2, cos x ≈ π/2 − x, so integrand ~ (π/2 − x)^(−1/2),
      p = 1/2 < 1, CONVERGES. ✓

  24. ∫₀^(π/4) 1/cos x dx (i.e., sec x).
      Solution: antiderivative ln|sec x + tan x|. This is PROPER on [0, π/4]
      (cos x is bounded below by √2/2). Value: ln(√2 + 1) − ln 1 = ln(1 + √2).
      ✓

  25. ∫₀¹ ln x dx.
      Solution: lim_{t→0⁺} [x ln x − x]_t¹ = (0 − 1) − 0 = −1. Converges. ✓
      (Uses lim_{t→0⁺} t ln t = 0.)

  26. ∫₀¹ x ln x dx.
      Solution: integration by parts: ∫ x ln x dx = (x²/2) ln x − x²/4.
      lim_{t→0⁺} [(x²/2) ln x − x²/4]_t¹ = (0 − 1/4) − 0 = −1/4. Converges. ✓

  27. ∫₀¹ ln x / √x dx.
      Solution: substitute u = √x, becomes 4 ∫₀¹ ln u du = 4(−1) = −4.
      Converges. ✓

  28. ∫₀¹ (ln x)² dx.
      Solution: integration by parts twice: x(ln x)² − 2x ln x + 2x, evaluated
      from 0 to 1: (1·0 − 2·0 + 2) − 0 = 2. Converges. ✓

  29. ∫₀^(1/2) 1/(x |ln x|) dx.
      Solution: substitute u = −ln x; becomes ∫_(ln 2)^∞ 1/u du, which
      diverges. DIVERGES. ✓

  30. ∫₀^(1/2) 1/(x (ln x)²) dx.
      Solution: substitute u = −ln x; becomes ∫_(ln 2)^∞ 1/u² du = 1/ln 2.
      Converges. ✓

  31. ∫₀¹ 1/√(x + x²) dx.
      Solution: near 0, ~ 1/√x, p = 1/2 < 1, converges. Exact value via
      substitution x = sinh² u: not elementary; but convergence follows from
      limit comparison with 1/√x. ✓

  32. ∫₀¹ (1 − cos x)/x² dx.
      Solution: near 0, 1 − cos x ~ x²/2, so integrand ~ 1/2: BOUNDED! This
      is actually PROPER (removable singularity). Value: integrate by parts
      or use series. Using the fundamental limit: the integrand is bounded by
      1/2 near 0, so the integral is proper. Its value is ∫₀¹ (1 − cos x)/x²
      dx ≈ 0.70 not elementary; converges. ✓

  33. ∫₀¹ (sin x)/x dx.
      Solution: near 0, sin x/x → 1, so the integrand is bounded. PROPER
      (removable singularity). Value ≈ 0.946 not elementary; converges. ✓

  34. ∫₀¹ (sin x)/x² dx.
      Solution: near 0, sin x/x² ~ 1/x, p = 1, DIVERGES. ✓

  35. ∫₀¹ (1 − cos x)/x³ dx.
      Solution: near 0, ~ 1/(2x), p = 1, DIVERGES. ✓

  36. ∫₀¹ 1/√(x + 1) dx.
      Solution: this is PROPER (x + 1 ≥ 1 on [0, 1]). Value: [2√(x + 1)]₀¹
      = 2√2 − 2. ✓

  37. ∫₀¹ 1/√(x − 1) dx.
      Solution: this is not real for x < 1 (√(x − 1) is imaginary). The
      integrand's domain on [0, 1] is only {1}. Not a well-defined real
      improper integral. ✓

  38. ∫₀¹ 1/(x + 1)² dx.
      Solution: proper. Antiderivative −1/(x + 1). Value: [−1/(x + 1)]₀¹
      = −1/2 + 1 = 1/2. ✓

  39. ∫₀¹ 1/√(1 − x²) dx.
      Solution: upper endpoint singularity at x = 1. Antiderivative arcsin x.
      lim_{t→1⁻} [arcsin x]₀ᵗ = arcsin t → arcsin 1 = π/2. Converges to π/2. ✓

  40. ∫₀¹ 1/(1 − x²) dx.
      Solution: upper endpoint singularity at x = 1. Factor 1 − x² = (1 − x)
      (1 + x). Near x = 1, ~ 1/(2(1 − x)), so p = 1, DIVERGES. ✓
      (Check: ∫ = (1/2) ln|(1 + x)/(1 − x)|, and ln|(1 + x)/(1 − x)| → +∞
      as x → 1⁻.)

  41. ∫₀^(1/2) 1/√(1 − x²) dx.
      Solution: PROPER (1 − x² ≥ 3/4 on [0, 1/2]). Value: arcsin(1/2) −
      arcsin 0 = π/6. ✓

  42. ∫₀¹ 1/√(1 − x²) dx (again).
      Solution: π/2 as in #39. ✓

  43. ∫₀¹ (arcsin x)/√(1 − x²) dx.
      Solution: substitute u = arcsin x, du = dx/√(1 − x²). The integral
      becomes ∫₀^(π/2) u du = (1/2)(π/2)² = π²/8. Converges. ✓

  44. ∫₀¹ 1/(x² + x) dx.
      Solution: partial fractions: 1/(x² + x) = 1/x − 1/(x + 1). Near 0,
      integrand ~ 1/x, p = 1, DIVERGES. ✓

  45. ∫₀¹ 1/(x² + √x) dx.
      Solution: near 0, √x dominates x², so integrand ~ 1/√x, p = 1/2 < 1,
      CONVERGES. ✓

  46. ∫₀¹ 1/(x + √x) dx.
      Solution: near 0, integrand ~ 1/√x, p = 1/2 < 1, CONVERGES. ✓

  47. ∫₀¹ x/(x² + x³) dx.
      Solution: simplify: x/(x²(1 + x)) = 1/(x(1 + x)). Near 0, ~ 1/x, p = 1,
      DIVERGES. ✓

  48. ∫₀¹ x²/(x⁴ + x³) dx.
      Solution: simplify: x²/(x³(x + 1)) = 1/(x(x + 1)). Near 0, ~ 1/x, p = 1,
      DIVERGES. ✓

  49. ∫₀¹ x³/(x⁴ + x³) dx.
      Solution: simplify: x³/(x³(x + 1)) = 1/(x + 1). Near 0, bounded (value
      1). This is PROPER. Value: ln 2. ✓

  50. ∫₀¹ 1/(x (1 + x)) dx.
      Solution: partial fractions: 1/x − 1/(x + 1). Near 0, ~ 1/x, p = 1,
      DIVERGES. ✓

  51. ∫₀¹ 1/(√x (1 + x)) dx.
      Solution: near 0, ~ 1/√x, p = 1/2 < 1, CONVERGES. Exact value: substitute
      u = √x, becomes 2∫₀¹ 1/(1 + u²) du = 2 · (π/4) = π/2. ✓

  52. ∫₀¹ 1/(x^(1/3)(1 + x)) dx.
      Solution: near 0, ~ 1/x^(1/3), p = 1/3 < 1, CONVERGES. ✓

  53. ∫₀¹ (x + 1)/√x dx.
      Solution: split the integrand: (x + 1)/√x = √x + 1/√x. Both are
      convergent Type II (p = −1/2 and p = 1/2). Value: ∫₀¹ √x dx +
      ∫₀¹ 1/√x dx = 2/3 + 2 = 8/3. Converges. ✓

  54. ∫₀¹ 1/(√x + x) dx.
      Solution: near 0, √x dominates x, integrand ~ 1/√x, p = 1/2 < 1,
      CONVERGES. ✓

  55. ∫₀¹ 1/(x ln x) dx WAIT, ln x < 0 on (0, 1), and 1/(x ln x) → −∞ near
      0⁺. Is this convergent?

      Solution: near 0⁺, x ln x → 0⁻, so 1/(x ln x) → −∞. The singularity
      behaves like −1/(x |ln x|). By Example 18.4, this DIVERGES. ✓

  56. ∫₀^(1/2) ln(x)/x^(1/2) dx (same as #27 with different limit).
      Solution: substitute u = √x. The integral becomes 4∫₀^(1/√2) ln u du
      = 4[u ln u − u]₀^(1/√2) = 4[(1/√2) ln(1/√2) − 1/√2] = 4[(1/√2)(−ln√2)
      − 1/√2] = 4[−(ln√2 + 1)/√2] = −4(ln√2 + 1)/√2. Converges. ✓

  57. ∫₀¹ 1/(1 + x)^(1/2) dx.
      Solution: PROPER (1 + x ≥ 1 on [0, 1]). Value: [2√(1 + x)]₀¹ = 2√2 − 2.
      ✓

  58. ∫₀¹ 1/(1 − x)^(1/2) dx (same as #7).
      Solution: 2. ✓

  59. ∫₀¹ 1/(1 − x)^(3/2) dx.
      Solution: p = 3/2 ≥ 1, DIVERGES. ✓

  60. ∫₀¹ (1 − x)^(1/2) dx.
      Solution: PROPER (bounded on [0, 1]). Value: [−2/3 (1 − x)^(3/2)]₀¹
      = 2/3. ✓

  61. ∫₀¹ (1 − x)^(−1/2) dx.
      Solution: 2 (as in #7). ✓

  62. ∫₀¹ (1 − x)^(−3/2) dx.
      Solution: p = 3/2, DIVERGES. ✓

  63. ∫₀¹ (1 − x)^(α) dx for general α.
      Solution: if α > −1, converges (p = −α < 1); value 1/(α + 1). If
      α ≤ −1, diverges. ✓

  64. ∫₀¹ x^α dx for general α.
      Solution: if α > −1, converges (p = −α < 1); value 1/(α + 1). If
      α ≤ −1, diverges. ✓

  65. ∫₋₁¹ x^α dx for general α.
      Solution: split at 0. Both sides need convergence: requires α > −1.
      If α > −1, total value = [x^(α+1)/(α+1)]₋₁¹ = 2/(α + 1) for α even
      (symmetric) or 0 for α odd (wait: this needs care).

      For x^α with α > −1: ∫₀¹ x^α dx = 1/(α + 1) converges. For x < 0,
      we need x^α to be real: this requires α to be an integer or x^α defined
      via absolute value. For simplicity, take α integer > −1 (so α ≥ 0):
      ∫₋₁¹ x^α dx = 2/(α + 1) if α even, 0 if α odd. ✓

  66. ∫₀¹ 1/(x^(3/2)) dx (as a Type I or Type II?).
      Solution: at x = 0, 1/x^(3/2) → ∞, so Type II with p = 3/2 ≥ 1:
      DIVERGES. ✓

  67. ∫₀^∞ 1/x² dx (mixed).
      Solution: split at 1. ∫₀¹ 1/x² dx diverges (p = 2 ≥ 1 near 0),
      ∫₁^∞ 1/x² dx converges (p = 2 > 1 at ∞). Since one piece diverges,
      the whole integral DIVERGES. ✓

  68. ∫₀^∞ 1/x^(1/2) dx (mixed).
      Solution: split at 1. Near 0: p = 1/2 < 1, converges. At ∞: p = 1/2 ≤ 1,
      diverges. Whole integral DIVERGES. ✓

  69. ∫₀^∞ 1/x^(3/2) dx (mixed).
      Solution: split at 1. Near 0: p = 3/2 ≥ 1, DIVERGES. At ∞: p = 3/2 > 1,
      converges. Whole integral DIVERGES. ✓

  70. ∫₀^∞ 1/(x^(1/2)(1 + x)) dx (mixed).
      Solution: near 0: ~ 1/√x, p = 1/2 < 1, converges. At ∞: ~ 1/x^(3/2),
      p = 3/2 > 1, converges. Whole integral CONVERGES. ✓
      (Value: π, a beta-function result.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS

    Lower endpoint (singularity at a):
      ∫ₐᵇ f(x) dx = lim_{t→a⁺} ∫_tᵇ f(x) dx.

    Upper endpoint (singularity at b):
      ∫ₐᵇ f(x) dx = lim_{t→b⁻} ∫ₐᵗ f(x) dx.

    Interior singularity at c ∈ (a, b) (split, both pieces must converge):
      ∫ₐᵇ f(x) dx = lim_{t→c⁻} ∫ₐᵗ f(x) dx + lim_{t→c⁺} ∫_tᵇ f(x) dx.

  CONVERGENCE VERDICT

    Finite limit L       → converges to L.
    Limit ±∞             → diverges.
    Limit does not exist → diverges.

  THE p-TEST NEAR ZERO

    ∫₀¹ 1/xᵖ dx converges iff p < 1.

    Value for p < 1:
      ∫₀¹ 1/xᵖ dx = 1/(1 − p).

    General upper limit a > 0, p < 1:
      ∫₀ᵃ 1/xᵖ dx = a^(1−p)/(1 − p).

    Special case p = 1/2:
      ∫₀ᵃ 1/√x dx = 2√a.

  THE p-TEST NEAR INFINITY (FOR CONTRAST)

    ∫₁^∞ 1/xᵖ dx converges iff p > 1.
    Value for p > 1: 1/(p − 1).

  COMPARISON OF THE TWO p-TESTS

    Near zero:      p < 1  →  converges.
    Near infinity:  p > 1  →  converges.

    The thresholds are OPPOSITE. Remember: "near zero, small p; near ∞, large p."

  REFLECTION (UPPER TO LOWER ENDPOINT)

    ∫ₐᵇ f(b − u) du = ∫ₐᵇ f(v) dv    (substitution u = b − x, v = b − u).

    A singularity at b becomes a singularity at 0 after the substitution
    u = b − x.

  DIRECT COMPARISON TEST

    If 0 ≤ f(x) ≤ g(x) for x near the bad point a:
      ∫ g converges  →  ∫ f converges;
      ∫ f diverges   →  ∫ g diverges.

  LIMIT COMPARISON TEST

    If lim_{x→a⁺} f(x)/g(x) = L with 0 < L < ∞:
      ∫ f and ∫ g either both converge or both diverge.

    If L = 0 and ∫ g converges, then ∫ f converges.
    If L = ∞ and ∫ g diverges, then ∫ f diverges.

  CAUCHY PRINCIPAL VALUE (DIFFERENT OBJECT)

    For an interior singularity at c:
      PV ∫ₐᵇ f(x) dx = lim_{ε→0⁺} [∫ₐ^(c−ε) f + ∫_(c+ε)^b f].

    The principal value may exist when the improper integral diverges.
    Do NOT confuse the two.

  DOMINANT-TERM RULE FOR RATIONAL FUNCTIONS

    For P(x)/Q(x) with a zero of Q of multiplicity m at x = a and a zero of P
    of multiplicity k at a (k ≤ m):
      integrand ~ C/(x − a)^(m − k);
      converges iff m − k < 1.

    Common case k = 0, m = 1: integrand ~ C/(x − a), which diverges.

  USEFUL LIMITS NEAR ZERO

    t^α → 0 as t → 0⁺ for α > 0;
    t^α → ∞ as t → 0⁺ for α < 0;
    ln t → −∞ as t → 0⁺;
    t ln t → 0 as t → 0⁺;
    sin t / t → 1 as t → 0;
    (1 − cos t)/t² → 1/2 as t → 0.

  INTEGRALS TO REMEMBER

    ∫₀¹ 1/√x dx = 2;
    ∫₀¹ 1/x dx diverges;
    ∫₀¹ 1/√(1 − x) dx = 2;
    ∫₀¹ 1/(1 − x) dx diverges;
    ∫₀¹ ln x dx = −1;
    ∫₀¹ (1 − cos x)/x² dx converges (bounded integrand);
    ∫₀¹ (sin x)/x² dx diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The central idea of Other Improper Integrals is that an integral can be improper
even when its limits of integration are finite. The impropriety comes from the
FUNCTION becoming unbounded an infinite discontinuity at an endpoint or at
an interior point of the interval.

THE TWO CASES

  ENDPOINT SINGULARITY (at a or b):

    ∫ₐᵇ f(x) dx = lim_{t→a⁺} ∫_tᵇ f(x) dx       (singularity at a),
    ∫ₐᵇ f(x) dx = lim_{t→b⁻} ∫ₐᵗ f(x) dx       (singularity at b).

  INTERIOR SINGULARITY (at c ∈ (a, b)):

    ∫ₐᵇ f(x) dx = lim_{t→c⁻} ∫ₐᵗ f(x) dx + lim_{t→c⁺} ∫_tᵇ f(x) dx.

    Both one-sided limits must converge independently. If either diverges,
    the whole integral diverges.

THE p-TEST NEAR ZERO

    ∫₀¹ 1/xᵖ dx  converges iff p < 1,
                   diverges if p ≥ 1.

    Value for p < 1:  1/(1 − p).

THE CONTRAST WITH TYPE I

    Type I (near infinity): ∫₁^∞ 1/xᵖ dx  converges iff p > 1.
    Type II (near zero):    ∫₀¹ 1/xᵖ dx   converges iff p < 1.

    The thresholds are OPPOSITE. Memorize: "near zero, small p; near ∞,
    large p."

THE COUNTERINTUITIVE FACT

    An infinite function value does NOT automatically mean the integral
    diverges. The singularity must be mild enough. 1/√x at 0 has p = 1/2 < 1
    and its integral over [0, 1] converges to 2, even though 1/√x → ∞ at
    x = 0. But 1/x at 0 has p = 1 and diverges logarithmically.

THE INTERIOR-SINGULARITY WARNING

    An interior singularity requires SPLITTING the integral, and BOTH sides
    must converge. Oddness does NOT rescue a divergent interior case:
    ∫₋₁¹ 1/x dx diverges even though 1/x is odd and [-1, 1] is symmetric.
    The Cauchy principal value is 0, but the improper integral diverges.

THE KEY SKILL

    Identify where the function becomes problematic. Replace that point with
    a one-sided limit variable. Integrate over the resulting finite interval.
    Take the limit. Determine whether the accumulated area is finite or
    infinite.

EASY WAY TO REMEMBER

    Type I = infinite limits. Type II = infinite discontinuities.
    For Type II, use one-sided limits.
    Near zero: p < 1 converges. Near infinity: p > 1 converges.
    Interior singularity: split and check both sides.
    Infinite function value ≠ divergence; it depends on how fast the function
    blows up.
`,
  examples: [
    "∫₀¹ 1/√x dx = 2 (converges, p = 1/2 < 1)",
    "∫₀¹ 1/∛x dx = 3/2 (converges, p = 1/3 < 1)",
    "∫₀¹ 1/x dx diverges (p = 1)",
    "∫₀¹ 1/x² dx diverges (p = 2 ≥ 1)",
    "∫₀¹ 1/x^(3/2) dx diverges (p = 3/2 ≥ 1)",
    "∫₀¹ 1/√(1 − x) dx = 2 (converges, upper endpoint)",
    "∫₀¹ 1/(1 − x) dx diverges (upper endpoint, p = 1)",
    "∫₀¹ 1/(1 − x)² dx diverges",
    "∫₀¹ 1/∛(1 − x) dx = 3/2 (converges, upper endpoint)",
    "∫₀⁴ 1/√x dx = 4 (converges, a^(1−p)/(1−p) with a = 4)",
    "∫₀ᵃ 1/√x dx = 2√a (general lower-endpoint p = 1/2)",
    "∫₀¹ ln x dx = −1 (converges)",
    "∫₀¹ x ln x dx = −1/4 (converges, integration by parts)",
    "∫₀¹ ln x / √x dx = −4 (converges, substitution)",
    "∫₀¹ (1 − cos x)/x² dx converges (bounded integrand)",
    "∫₀¹ (sin x)/x² dx diverges (behaves like 1/x)",
    "∫₀¹ (1 − cos x)/x³ dx diverges (behaves like 1/(2x))",
    "∫₀¹ 1/√(x + x²) dx converges (behaves like 1/√x)",
    "∫₀¹ 1/(x² + x³) dx diverges (behaves like 1/x²)",
    "∫₀¹ 1/(√x + x) dx converges (√x dominates, p = 1/2)",
    "∫₀¹ 1/(x + √x) dx converges (√x dominates, p = 1/2)",
    "∫₀¹ 1/(x^(1/2)(1 + x)) dx = π/2 (converges, substitution u = √x)",
    "∫₀¹ 1/(x^(1/3)(1 + x)) dx converges (p = 1/3)",
    "∫₋₁¹ 1/x dx diverges (interior discontinuity at 0; PV = 0)",
    "∫₋₁¹ 1/x² dx diverges (interior discontinuity at 0)",
    "∫₋₁¹ 1/|x| dx diverges (interior discontinuity at 0)",
    "∫₋₁¹ 1/√|x| dx = 4 (interior discontinuity, converges)",
    "∫₀² 1/√|x − 1| dx = 4 (interior discontinuity, converges)",
    "∫₀² 1/(x − 1)² dx diverges (interior discontinuity)",
    "∫₀¹ 1/√(1 − x²) dx = π/2 (upper endpoint, arcsin)",
    "∫₀¹ 1/(1 − x²) dx diverges (upper endpoint, 1/(2(1−x)))",
    "∫₀^(π/2) tan x dx diverges (upper endpoint, log divergence)",
    "∫₀^(π/2) 1/√(cos x) dx converges (p = 1/2 near π/2)",
    "∫₀^(1/2) 1/(x |ln x|) dx diverges (logarithmic borderline)",
    "∫₀^(1/2) 1/(x (ln x)²) dx = 1/ln 2 (converges)",
    "∫₀^∞ 1/x² dx diverges (mixed: Type II at 0, Type I at ∞)",
    "∫₀^∞ 1/x^(3/2) dx diverges (mixed: Type II diverges at 0)",
    "∫₀^∞ 1/(√x(1 + x)) dx = π (mixed, converges on both ends)",
    "p < 1 near zero → converges; p > 1 near infinity → converges",
    "Interior singularity: split at c, test both sides independently",
    "Odd integrand ≠ zero improper integral; PV = 0 ≠ improper integral",
    "Infinite function value ≠ divergence; depends on singularity's severity",
  ],
};

export default topic;