// filename: applications-of-antidifferentiation-in-economics-calculus.ts

const topic = {
  id: "applications-of-antidifferentiation-in-economics-calculus",
  title: "Applications of Antidifferentiation in Economics A Calculus Perspective",
  summary:
    "Antidifferentiation recovers total economic functions from their marginal counterparts: total cost from marginal cost, total revenue from marginal revenue, total profit from marginal profit, total product from marginal product, total utility from marginal utility, total benefit from marginal benefit, and accumulated quantity from a growth rate. In calculus, each of these is a Fundamental Theorem of Calculus problem: the total function is an antiderivative of the marginal function, the constant of integration encodes the fixed cost, zero revenue, initial loss, or initial stock, and the definite integral of the marginal gives the incremental change over an interval. This treatment develops the marginal-to-total workflow, the economic interpretation of the constant, the profit identity P = R − C and its marginal form MP = MR − MC, the profit-maximising condition MR = MC, break-even analysis, elasticity via marginal functions, and the growth/decay differential equations behind compound interest and economic growth.",
  details: `
Antidifferentiation has many important applications in economics because economic quantities often describe rates of change. If we know how quickly something is changing the marginal quantity antidifferentiation recovers the total quantity, provided we know an initial condition (the fixed cost, the zero-revenue point, the initial stock, or the initial loss).

The core idea:

  Marginal Function  →  Total Function
  (rate of change)      (antiderivative)

  Total Cost:        C(x) = ∫ MC(x) dx + C,   with C = fixed cost C(0)
  Total Revenue:     R(x) = ∫ MR(x) dx + C,   with C = 0 because R(0) = 0
  Total Profit:      P(x) = ∫ MP(x) dx + C,   with C = P(0), typically −fixed cost
  Total Product:     Q(L) = ∫ MP_L dL + C,    with C = 0 because Q(0) = 0
  Total Utility:     U(x) = ∫ MU(x) dx + C,   with C = 0 because U(0) = 0
  Total Benefit:     B(x) = ∫ MB(x) dx + C,   with C = 0 because B(0) = 0
  Accumulated stock: Q(t) = ∫ r(t) dt + C,    with C = Q(0), initial stock

In calculus terms, each line is an application of the Fundamental Theorem of Calculus: the total function is an antiderivative of the marginal function, the constant of integration is the initial condition, and the definite integral of the marginal function over an interval gives the incremental change in the total over that interval.

  • Incremental change:  C(b) − C(a) = ∫ from a to b MC(x) dx.
  • Average quantity:    AC(x) = C(x)/x;  AC minimised where MC = AC.
  • Profit identity:     P(x) = R(x) − C(x);  MP = MR − MC.
  • Profit maximum:      solve MR = MC (i.e., MP = 0), verify with second derivative.
  • Break-even:          solve P(x) = 0.
  • Growth/decay ODE:    dQ/dt = kQ  ⇒  Q(t) = Q₀ e^(kt).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MARGINAL VERSUS TOTAL THE DERIVATIVE–ANTIDERIVATIVE PAIR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In economics, the word "marginal" always means the derivative of a total function with respect to the relevant variable.

  Marginal cost:      MC(x) = C'(x)       where C(x) is total cost, x is output.
  Marginal revenue:   MR(x) = R'(x)       where R(x) is total revenue.
  Marginal profit:    MP(x) = P'(x)       where P(x) is total profit.
  Marginal product:   MP_L = dQ/dL        where Q(L) is total product, L is labour.
  Marginal utility:   MU(x) = U'(x)       where U(x) is total utility.
  Marginal benefit:   MB(x) = B'(x)       where B(x) is total benefit.
  Growth rate:        Q'(t) = r(t)        where Q(t) is the accumulated quantity.

The total function is recovered by antidifferentiation:

  C(x) = ∫ MC(x) dx + C,    R(x) = ∫ MR(x) dx + C,    P(x) = ∫ MP(x) dx + C,
  Q(L) = ∫ MP_L dL + C,     U(x) = ∫ MU(x) dx + C,    B(x) = ∫ MB(x) dx + C,
  Q(t) = ∫ r(t) dt + C.

This is the same inverse relationship from antidifferentiation, read in economic language:

  Differentiate the total → get the marginal.
  Antidifferentiate the marginal → recover the total, up to a constant.
  The constant is fixed by an initial condition with an economic meaning.

The calculus content is therefore identical to the general antidifferentiation theory; the economics consists of knowing the initial condition and interpreting the constant.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. MARGINAL COST AND TOTAL COST FIXED COST AS THE CONSTANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total cost is recovered from marginal cost by:

  C(x) = ∫ MC(x) dx + C.

The constant C is fixed by the fixed cost C(0):

  C(0) = fixed cost  ⇒  C = fixed cost.

The economic interpretation: when x = 0 units are produced, total cost is the fixed cost. The fixed cost is the constant of integration.

Worked example MC(x) = 6x + 20, fixed cost 500:

  C(x) = ∫ (6x + 20) dx = 3x² + 20x + C.
  C(0) = 500  ⇒  C = 500.
  C(x) = 3x² + 20x + 500.

  The term 3x² + 20x is the variable cost (it depends on x).
  The term 500 is the fixed cost (it does not depend on x).
  Together they form the total cost function.

Worked example MC(x) = 4x + 30, fixed cost 1000:

  C(x) = ∫ (4x + 30) dx = 2x² + 30x + C.
  C(0) = 1000  ⇒  C = 1000.
  C(x) = 2x² + 30x + 1000.

The average cost function follows by division:

  AC(x) = C(x)/x = 2x + 30 + 1000/x.

Average cost is the cost per unit; the fixed-cost term 1000/x decreases as x grows (fixed costs are spread over more units). The minimisation of AC by setting MC = AC is the standard economies-of-scale result, and it is the next step after the total cost is recovered.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE ECONOMIC MEANING OF THE CONSTANT OF INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In pure calculus, C is an arbitrary constant. In economics, it almost always has a specific interpretation determined by the initial condition of the problem.

  Cost:      C(0) = fixed cost. The constant is rent, equipment, insurance,
             salaries, utilities, and other overheads that are incurred even
             when nothing is produced.

  Revenue:   R(0) = 0. The constant is zero because no sales yield no revenue.

  Profit:    P(0) = −fixed cost (if revenue at zero output is zero). The constant
             is the initial loss, the amount lost before any sale is made.

  Product:   Q(0) = 0. The constant is zero because zero input yields zero output.

  Utility:   U(0) = 0. The constant is zero because zero consumption yields zero
             utility.

  Benefit:   B(0) = 0. The constant is zero because zero consumption yields zero
             benefit.

  Stock:     Q(0) = Q₀. The constant is the initial quantity or principal.

The economic meaning of the constant is the reason antidifferentiation problems in economics are always initial value problems. The mathematical workflow antidifferentiate, then substitute the initial condition is the same as in motion problems; only the interpretation of the constant changes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. MARGINAL REVENUE AND TOTAL REVENUE THE ZERO CONDITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total revenue is recovered from marginal revenue by:

  R(x) = ∫ MR(x) dx + C.

The constant C is fixed by R(0) = 0:

  R(0) = 0  ⇒  C = 0.

The economic interpretation: no sales, no revenue. The revenue function is the pure antiderivative of the marginal revenue, with no constant. This is the simplest of the economic initial value problems.

Worked example MR(x) = 100 − 4x:

  R(x) = ∫ (100 − 4x) dx = 100x − 2x² + C.
  R(0) = 0  ⇒  C = 0.
  R(x) = 100x − 2x².

Worked example MR(x) = 100 − 2x:

  R(x) = ∫ (100 − 2x) dx = 100x − x² + C.
  R(0) = 0  ⇒  C = 0.
  R(x) = 100x − x².

Once total revenue is recovered, the marginal revenue at any output level is just its derivative (which returns the original MR), and the revenue-maximising output is found by solving MR = 0 (revenue maximum where marginal revenue is zero) and verifying with MR' < 0.

Worked example maximise R(x) = 100x − x²:

  R'(x) = 100 − 2x = 0  ⇒  x = 50.
  R''(x) = −2 < 0  ⇒  local maximum.
  R(50) = 5000 − 2500 = 2500.

The revenue-maximising output is 50 units, with maximum revenue 2500. This is the standard revenue optimisation problem, solved entirely from the recovered revenue function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. MARGINAL PROFIT AND TOTAL PROFIT THE INITIAL LOSS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Profit is revenue minus cost:

  P(x) = R(x) − C(x).

Marginal profit is therefore marginal revenue minus marginal cost:

  MP(x) = P'(x) = R'(x) − C'(x) = MR(x) − MC(x).

Total profit is recovered from marginal profit by:

  P(x) = ∫ MP(x) dx + C.

The constant C is fixed by P(0), the profit at zero output. Since R(0) = 0 and C(0) = fixed cost, we have:

  P(0) = R(0) − C(0) = 0 − fixed cost = −fixed cost.

So the constant of integration for profit is the initial loss (the fixed cost incurred before any sales).

Worked example MP(x) = 50 − 2x, P(0) = −200:

  P(x) = ∫ (50 − 2x) dx = 50x − x² + C.
  P(0) = −200  ⇒  C = −200.
  P(x) = 50x − x² − 200.

  Interpretation: at x = 0, the firm has lost 200 units (the fixed cost).
  As x increases, profit rises, peaks, and eventually falls.

Worked example MP(x) = MR − MC = (80 − 2x) − (20 + x) = 60 − 3x, P(0) = −100:

  P(x) = ∫ (60 − 3x) dx = 60x − (3/2)x² + C.
  P(0) = −100  ⇒  C = −100.
  P(x) = 60x − (3/2)x² − 100.

The profit identity MP = MR − MC is a differentiation identity, and the recovery of P from MP is an antidifferentiation problem. The full chain MR, MC → MP → P is one differentiation followed by one antidifferentiation, with the initial loss as the constant.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. PROFIT MAXIMISATION MR = MC AND THE SECOND-ORDER TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Once the total profit function is recovered, profit maximisation is a standard calculus problem:

  Step 1 Find critical points: solve MP(x) = 0, i.e., MR(x) = MC(x).
  Step 2 Classify: check MP'(x) = MR'(x) − MC'(x) < 0 at the critical point.
  Step 3 Evaluate: compute P at the critical point and compare with endpoints
            if the domain is bounded.

The profit-maximising condition MR = MC is the economic form of the derivative condition MP = 0. The second-order condition MP' < 0 (equivalently, MR' < MC') is the economic form of the concavity test.

Worked example MR = 80 − 2x, MC = 20 + x:

  MP = MR − MC = 60 − 3x.
  Set MP = 0:  60 − 3x = 0  ⇒  x = 20.
  Second-order: MP' = −3 < 0  ⇒  local maximum.
  Profit at x = 20 (with P(0) = −100):  P(20) = 60(20) − (3/2)(400) − 100
    = 1200 − 600 − 100 = 500.

So the profit-maximising output is 20 units, with maximum profit 500.

The chain of reasoning:

  MR, MC given
    → MP = MR − MC by differentiation identity
    → P by antidifferentiation
    → critical point from MP = 0
    → classification from MP'
    → maximum profit from P at the critical point.

Every step after the first is an antidifferentiation or a derivative, and the entire analysis is a calculus problem with an economic interpretation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. BREAK-EVEN ANALYSIS SOLVING P(x) = 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A break-even point is an output level x where profit is zero:

  P(x) = 0  ⇔  R(x) = C(x).

Once P is recovered from MP, break-even analysis reduces to solving a quadratic or polynomial equation.

Worked example P(x) = 50x − x² − 200:

  Set P(x) = 0:  −x² + 50x − 200 = 0
                x² − 50x + 200 = 0
                x = [50 ± √(2500 − 800)] / 2 = [50 ± √1700] / 2 ≈ [50 ± 41.23] / 2.
  Roots: x ≈ 4.38 and x ≈ 45.62.

  The break-even points are x ≈ 4.38 and x ≈ 45.62. Between these two
  outputs, the firm makes a profit; outside them, it loses money.

Break-even analysis uses the recovered total profit function to identify the range of profitable operation. The endpoints of the profit range are the roots of the polynomial P(x), found by standard algebra once the antidifferentiation has produced P.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. MARGINAL PRODUCT AND TOTAL PRODUCT LABOUR INPUT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total product is recovered from marginal product by:

  Q(L) = ∫ MP_L(L) dL + C,   with C = 0 because Q(0) = 0.

Worked example MP_L = 40 − 2L:

  Q(L) = ∫ (40 − 2L) dL = 40L − L² + C.
  Q(0) = 0  ⇒  C = 0.
  Q(L) = 40L − L².

Analysis:

  Average product:  AP_L = Q(L)/L = 40 − L.
  Marginal product = 0 when 40 − 2L = 0  ⇒  L = 20.
  At L = 20, Q = 40(20) − 400 = 400 (maximum total product).
  The law of diminishing marginal returns: MP_L = 40 − 2L decreases as L increases.
  Once MP_L < 0 (for L > 20), total product decreases too much labour is
  counterproductive.

The total product function is recovered by antidifferentiation, and its analysis (maximum, diminishing returns, average product) follows from standard calculus and algebra.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. MARGINAL UTILITY AND TOTAL UTILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total utility is recovered from marginal utility by:

  U(x) = ∫ MU(x) dx + C,   with C = 0 because U(0) = 0.

Worked example MU = 100 − 5x:

  U(x) = ∫ (100 − 5x) dx = 100x − (5/2)x² + C.
  U(0) = 0  ⇒  C = 0.
  U(x) = 100x − (5/2)x².

Analysis:

  Marginal utility is zero when 100 − 5x = 0  ⇒  x = 20.
  At x = 20, U = 2000 − 1000 = 1000 (maximum total utility).
  The law of diminishing marginal utility: MU decreases as x increases.
  Once MU < 0 (for x > 20), additional consumption reduces total utility.

The total utility function recovered from MU has the same structure as total product, cost, and revenue: a quadratic with a maximum, whose location is the point where the marginal equals zero.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. MARGINAL BENEFIT AND TOTAL BENEFIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total benefit is recovered from marginal benefit by:

  B(x) = ∫ MB(x) dx + C,   with C = 0 because B(0) = 0.

Worked example MB = 200 − 10x:

  B(x) = ∫ (200 − 10x) dx = 200x − 5x² + C.
  B(0) = 0  ⇒  C = 0.
  B(x) = 200x − 5x².

The maximum total benefit is at MB = 0, i.e., x = 20; total benefit at that point is 2000.

Total benefit is used in cost-benefit analysis: total benefit compared with total cost determines the net social benefit of a project, and the marginal-benefit-equals-marginal-cost condition determines the socially optimal level of provision.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. TOTAL CHANGE FROM A MARGINAL FUNCTION FTC PART 2 IN ECONOMICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral of the marginal function over an interval gives the incremental change in the total over that interval:

  C(b) − C(a) = ∫ from a to b MC(x) dx
  R(b) − R(a) = ∫ from a to b MR(x) dx
  P(b) − P(a) = ∫ from a to b MP(x) dx
  Q(b) − Q(a) = ∫ from a to b MP_L(L) dL
  U(b) − U(a) = ∫ from a to b MU(x) dx
  B(b) − B(a) = ∫ from a to b MB(x) dx

This is the Fundamental Theorem of Calculus (Part 2) in economic form: the change in the total is the definite integral of the marginal. The constant of integration cancels in the subtraction, so the incremental change is computable without knowing the fixed cost.

Worked example MC(x) = 2x + 10, incremental cost from 5 to 10 units:

  ΔC = ∫ from 5 to 10 (2x + 10) dx
     = [x² + 10x] from 5 to 10
     = (100 + 100) − (25 + 50)
     = 200 − 75
     = 125.

The incremental cost is 125 units, regardless of the fixed cost. This is the cost of producing the 6th through 10th units the variable cost over that interval.

The FTC form is especially useful because it avoids computing the fixed cost at all. For budgeting and planning, the question is usually "how much will costs rise if we increase production from a to b?" and the answer is the definite integral of MC over [a, b].

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. AVERAGE COST AND THE MARGINAL–AVERAGE RELATIONSHIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Once total cost C(x) is recovered from MC, the average cost follows by division:

  AC(x) = C(x)/x.

The marginal–average relationship is a consequence of the quotient rule:

  AC'(x) = d/dx [C(x)/x] = [x·C'(x) − C(x)] / x² = [MC(x) − AC(x)] / x.

So:

  AC'(x) = 0  ⇔  MC(x) = AC(x).

  MC < AC  ⇒  AC is decreasing (average cost falls as output rises).
  MC > AC  ⇒  AC is increasing (average cost rises as output rises).
  MC = AC  ⇒  AC is at a minimum (or maximum, but for typical cost functions, minimum).

This is the economic version of the standard calculus result: the average is minimised where the marginal equals the average. It is the basis of the "efficient scale" of production the output at which average cost is lowest.

Worked example C(x) = 2x² + 30x + 1000:

  AC(x) = 2x + 30 + 1000/x.
  MC(x) = 4x + 30.

  Set MC = AC:
    4x + 30 = 2x + 30 + 1000/x
    2x = 1000/x
    2x² = 1000
    x² = 500
    x = √500 ≈ 22.36.

  At this output, AC is minimised;  AC(22.36) ≈ 2(22.36) + 30 + 1000/22.36
    ≈ 44.72 + 30 + 44.72 ≈ 119.4.

The minimum average cost is about 119.4 per unit, at an output of about 22.36 units. This is the efficient scale of production.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. ELASTICITY MARGINAL VERSUS AVERAGE IN DEMAND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The price elasticity of demand is the ratio of the marginal change to the average level:

  E(p) = (p/Q) · (dQ/dp),

where Q(p) is the demand function and dQ/dp is its marginal (the derivative of demand with respect to price). The marginal function dQ/dp is often estimated directly, and the total demand function is recovered by antidifferentiation:

  Q(p) = ∫ (dQ/dp) dp + C,   with C fixed by an observed quantity at a known price.

Elasticity is a marginal-to-average ratio, so it inherits the marginal–average structure from the cost side: elastic demand (|E| > 1) corresponds to marginal demand exceeding average demand in magnitude, and inelastic demand (|E| < 1) corresponds to marginal demand below average demand in magnitude.

Worked example dQ/dp = −10, observed Q(10) = 100:

  Q(p) = ∫ (−10) dp = −10p + C.
  Q(10) = 100  ⇒  −100 + C = 100  ⇒  C = 200.
  Q(p) = 200 − 10p.

  Elasticity at p = 10:  E = (10/100)(−10) = −1 (unit elastic).

The recovery of demand from marginal demand is an antidifferentiation problem with an observed-data initial condition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. GROWTH MODELS LINEAR AND EXPONENTIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If a quantity Q(t) changes at a known rate r(t), then:

  Q(t) = ∫ r(t) dt + C,   with C = Q(0), the initial quantity.

LINEAR GROWTH r(t) is a polynomial:

  dI/dt = 1000 + 50t
  I(t) = ∫ (1000 + 50t) dt = 1000t + 25t² + C.
  I(0) = initial income  ⇒  C = initial income.

The total income is a quadratic in t, whose leading term is the accumulated linear growth.

EXPONENTIAL GROWTH rate proportional to current size:

  dQ/dt = kQ   (k > 0 for growth, k < 0 for decay)

  Separate: dQ/Q = k dt.
  Integrate: ln|Q| = kt + C.
  Exponentiate: Q = A e^(kt),   where A = e^C.
  Apply Q(0) = Q₀:  A = Q₀.
  So Q(t) = Q₀ e^(kt).

This is the solution of the linear first-order differential equation dQ/dt = kQ. It is derived by antidifferentiation (after separating variables), and it is the fundamental model of compound interest, population growth, inflation, and any quantity whose rate of change is proportional to its current value.

The economic interpretation:

  k > 0:  exponential growth (compound interest, population, economic expansion).
  k < 0:  exponential decay (depreciation, radioactive decay, cooling).
  k = 0:  constant quantity (no growth).

The doubling time for exponential growth is t = ln(2)/k, and the half-life for exponential decay is t = ln(2)/|k|. Both are derived from the antidifferentiated solution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. CONTINUOUS COMPOUND INTEREST THE CANONICAL ODE APPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Continuous compound interest is the canonical application of exponential growth in finance:

  dA/dt = rA,   A(0) = P.

  Separate:  dA/A = r dt.
  Integrate: ln|A| = rt + C.
  Exponentiate: A = A₀ e^(rt),  where A₀ = e^C.
  Apply A(0) = P: A₀ = P.
  So A(t) = P e^(rt).

This is the limit of discrete compounding as the compounding frequency goes to infinity:

  A(t) = P(1 + r/n)^(nt)  →  P e^(rt)  as  n → ∞.

The derivation via antidifferentiation is the cleanest proof: the ODE dA/dt = rA is solved by separating variables and integrating both sides.

Economic interpretation:

  P     initial principal
  r     continuous interest rate (per unit time)
  t     time
  A(t)  amount after time t
  e^(rt) the continuous growth factor

For discounting finding the present value of a future amount A at time t invert the formula:

  P = A e^(−rt).

The present value and future value formulas are both direct consequences of the antidifferentiated solution of the ODE.

Worked example P = 1000, r = 0.05, t = 10:

  A(10) = 1000 e^(0.5) ≈ 1000 × 1.6487 = 1648.72.

  Present value of 1648.72 due in 10 years at 5% continuous: 1000.

The worked example is short because the entire content is the ODE solution, which is itself the result of an antidifferentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. ECONOMIC GROWTH WITH EXPONENTIAL MODELS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The same ODE structure applies to any economic quantity that grows proportionally to its current size:

  dY/dt = kY     (Y = national income, GDP, population, price level)
  Y(t) = Y₀ e^(kt)

  dP/dt = kP     (P = price level, for continuous inflation)
  P(t) = P₀ e^(kt)

  dV/dt = kV     (V = investment value, with continuous return)
  V(t) = V₀ e^(kt)

The economic interpretation is uniform: the constant k is the continuous growth rate, Y₀ is the initial level, and the solution Y(t) = Y₀ e^(kt) is the exponential growth path.

Inflation: if the price level grows continuously at 3% per year, then:

  P(t) = P₀ e^(0.03t)
  After 10 years: P(10) = P₀ e^(0.3) ≈ P₀ × 1.3499.
  Prices have risen by about 35% over 10 years.

This exponential-growth model is the standard first approximation in macroeconomics and finance. It is obtained by solving the ODE dP/dt = kP by antidifferentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE COMPLETE ECONOMIC PIPELINE FROM MARGINAL TO OPTIMISED TOTAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard economic analysis pipeline runs:

  Step 1 Recover the total functions from the marginal functions.
             C(x) from MC(x), R(x) from MR(x), P(x) from MP(x).
  Step 2 Form the profit identity.
             P(x) = R(x) − C(x), and MP = MR − MC.
  Step 3 Find critical points.
             MR = MC (equivalently MP = 0) for profit maximisation.
  Step 4 Classify with the second derivative.
             MP' < 0 for a maximum.
  Step 5 Compute the maximum (or minimum) value.
             P at the profit-maximising output.
  Step 6 Analyse break-even and other benchmarks.
             Solve P(x) = 0 for the break-even points.

Worked example MC = 4x + 30, fixed cost 1000;  MR = 100 − 2x, R(0) = 0:

  Step 1 Total cost and total revenue:
    C(x) = ∫ (4x + 30) dx = 2x² + 30x + C.
    C(0) = 1000  ⇒  C(x) = 2x² + 30x + 1000.

    R(x) = ∫ (100 − 2x) dx = 100x − x² + C.
    R(0) = 0  ⇒  R(x) = 100x − x².

  Step 2 Profit:
    P(x) = R(x) − C(x) = (100x − x²) − (2x² + 30x + 1000)
                        = −3x² + 70x − 1000.

  Step 3 Profit-maximising output:
    P'(x) = −6x + 70 = 0  ⇒  x = 70/6 ≈ 11.67.

  Step 4 Second-order check:
    P''(x) = −6 < 0  ⇒  local maximum.

  Step 5 Maximum profit:
    P(70/6) = −3(70/6)² + 70(70/6) − 1000
            = −3(4900/36) + 4900/6 − 1000
            ≈ −408.33 + 816.67 − 1000
            ≈ −591.67.

  The firm loses money even at the profit-maximising output: the fixed cost
  is too high relative to the margin. The maximally "least negative" profit
  is about −591.67 at x ≈ 11.67.

  Step 6 Break-even:
    Solve P(x) = 0:  −3x² + 70x − 1000 = 0  ⇒  3x² − 70x + 1000 = 0.
    Discriminant: 4900 − 12000 = −7100 < 0. No real roots.
    The firm cannot break even the fixed cost of 1000 is higher than the
    maximum profit the margin can generate.

This example shows the complete pipeline, including a case where the analysis reveals an infeasible economic situation (the fixed cost prevents break-even). The calculus is mechanical; the economic interpretation of the result is the answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. WORKED EXAMPLE CONSUMER SURPLUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consumer surplus is an area between the demand curve and the price line. If the demand function is Q(p) or the inverse demand is p(Q), and the market price is p*, consumer surplus is:

  CS = ∫ from 0 to Q* [p(Q) − p*] dQ,

where Q* is the quantity demanded at price p*. This is a definite-integral application of the recovered demand function.

Worked example inverse demand p(Q) = 100 − 2Q, market price p* = 40:

  At p* = 40, solve 100 − 2Q = 40  ⇒  2Q = 60  ⇒  Q* = 30.

  CS = ∫ from 0 to 30 [(100 − 2Q) − 40] dQ
     = ∫ from 0 to 30 (60 − 2Q) dQ
     = [60Q − Q²] from 0 to 30
     = (1800 − 900) − 0
     = 900.

The consumer surplus is 900. This is a triangle in the price–quantity diagram, but the integral formulation is the one that generalises to non-linear demand.

Producer surplus is the analogous area below the price line and above the supply curve, and it is also computed as a definite integral of a recovered supply function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COMMON MISTAKES IN ECONOMIC ANTIDIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Omitting the constant of integration.
    C(x) = ∫ MC dx + C, not just ∫ MC dx. The constant carries the fixed cost.

  Mistake 2: Using zero as the constant for cost functions.
    Fixed cost is not zero in general; C(0) = fixed cost, not 0.

  Mistake 3: Using a nonzero constant for revenue.
    R(0) = 0 in the standard model. Adding a constant to revenue double-counts.

  Mistake 4: Forgetting that the profit constant is negative.
    P(0) = −fixed cost (when R(0) = 0). The initial profit is a loss.

  Mistake 5: Setting MP = MR + MC.
    Profit is R − C, so MP = MR − MC. Not plus.

  Mistake 6: Setting MR = MC for revenue maximisation.
    Revenue maximisation uses MR = 0. MR = MC is profit maximisation.

  Mistake 7: Forgetting the second-order condition.
    MR = MC gives a critical point; the second derivative distinguishes
    maximum from minimum. Without MP' < 0, the critical point might be
    a minimum (or an inflection).

  Mistake 8: Using MC(b) − MC(a) for the incremental cost.
    The incremental cost is ∫ from a to b MC dx = C(b) − C(a).
    It is the definite integral of MC, not the difference of MC at the endpoints.

  Mistake 9: Confusing marginal and average.
    MC is the derivative of C.  AC is C/x.  They are different quantities,
    related by AC' = (MC − AC)/x.

  Mistake 10: Forgetting the initial condition in growth models.
    Q(t) = ∫ r(t) dt + C.  Without Q(0) = Q₀, the solution is incomplete.

  Mistake 11: Solving dQ/dt = kQ as Q = Q₀ + kt.
    The solution of dQ/dt = kQ is exponential, Q = Q₀ e^(kt), not linear.
    Linear growth corresponds to a constant rate dQ/dt = k, not a proportional rate.

  Mistake 12: Confusing continuous and discrete compounding.
    A(t) = P e^(rt) is the continuous limit; A(t) = P(1 + r/n)^(nt) is the
    discrete formula. Both arise from the same ODE in the limit n → ∞.

  Mistake 13: Ignoring domain restrictions.
    Production quantities are non-negative (x ≥ 0). Roots or critical points
    outside the economic domain should be discarded.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MARGINAL-TO-TOTAL (ANTIDIFFERENTIATION WITH INITIAL CONDITION)
    Total cost:       C(x) = ∫ MC(x) dx + C,     C = fixed cost (C(0))
    Total revenue:    R(x) = ∫ MR(x) dx + C,     C = 0 (R(0) = 0)
    Total profit:     P(x) = ∫ MP(x) dx + C,     C = P(0), typically −fixed cost
    Total product:    Q(L) = ∫ MP_L(L) dL + C,   C = 0 (Q(0) = 0)
    Total utility:    U(x) = ∫ MU(x) dx + C,     C = 0 (U(0) = 0)
    Total benefit:    B(x) = ∫ MB(x) dx + C,     C = 0 (B(0) = 0)
    Accumulated stock: Q(t) = ∫ r(t) dt + C,    C = Q(0), initial stock

  PROFIT IDENTITY
    P(x) = R(x) − C(x)
    MP(x) = MR(x) − MC(x)

  PROFIT MAXIMISATION
    Critical point:   MR(x) = MC(x)   (equivalently MP(x) = 0)
    Classification:   MP'(x) < 0     (or MR'(x) < MC'(x))
    Maximum profit:   P at the critical point

  BREAK-EVEN
    P(x) = 0  ⇒  R(x) = C(x)
    Solve for the break-even outputs.

  AVERAGE COST AND MARGINAL COST
    AC(x) = C(x)/x
    AC'(x) = [MC(x) − AC(x)]/x
    AC minimised where MC(x) = AC(x)

  INCREMENTAL CHANGE (FTC PART 2)
    C(b) − C(a) = ∫ from a to b MC(x) dx
    R(b) − R(a) = ∫ from a to b MR(x) dx
    P(b) − P(a) = ∫ from a to b MP(x) dx
    Q(b) − Q(a) = ∫ from a to b MP_L dL

  CONSUMER SURPLUS
    CS = ∫ from 0 to Q* [p(Q) − p*] dQ,
    where p* is the market price and Q* the corresponding quantity demanded.

  PRODUCER SURPLUS
    PS = ∫ from 0 to Q* [p* − p_s(Q)] dQ,
    where p_s(Q) is the supply function.

  ELASTICITY
    E(p) = (p/Q) · (dQ/dp)

  GROWTH MODELS
    Linear growth:       dQ/dt = r(t)  ⇒  Q(t) = ∫ r(t) dt + Q₀
    Exponential growth:  dQ/dt = kQ    ⇒  Q(t) = Q₀ e^(kt)
    Continuous interest: dA/dt = rA    ⇒  A(t) = P e^(rt)
    Present value:       P = A e^(−rt)
    Doubling time:       t = ln(2)/k
    Half-life:           t = ln(2)/|k|

  KEY CONSTANTS AND THEIR INTERPRETATIONS
    Cost:      C = fixed cost
    Revenue:   C = 0
    Profit:    C = −fixed cost (initial loss)
    Product:   C = 0
    Utility:   C = 0
    Benefit:   C = 0
    Stock:     C = Q₀ (initial quantity)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Economics gives marginal information rates of change of cost, revenue,
  profit, product, utility, benefit, and stock. Antidifferentiation reconstructs
  the totals, with the constant of integration carrying the initial condition.

The five operational truths:

  1. Marginal means derivative; total means antiderivative.
       Every economic "marginal" quantity is the derivative of a total.
       Recovery is by antidifferentiation plus an initial condition.
       The economic content is the initial condition fixed cost, zero revenue,
       initial loss, initial stock.

  2. The constant of integration has an economic meaning.
       In cost, it is the fixed cost. In revenue, it is zero. In profit, it is
       the initial loss. In product and utility, it is zero. In stock, it is the
       initial quantity. The constant is not an arbitrary symbol it is the
       fixed or initial value of the total quantity.

  3. The profit identity P = R − C has a derivative form MP = MR − MC,
     and a second-derivative form for optimisation.
       Profit is recovered from MP by antidifferentiation; the critical point
       is MR = MC; the classification is MP' < 0; the maximum profit is the
       value of P at the critical point. The entire pipeline is antidifferentiation
       followed by the standard optimisation procedure.

  4. The FTC Part 2 gives incremental changes without the fixed cost.
       The definite integral of the marginal over an interval is the incremental
       change in the total over that interval. This is the FTC in economic form:
       C(b) − C(a) = ∫ from a to b MC(x) dx. The constant cancels, so incremental
       questions are answered directly by the definite integral.

  5. Exponential growth is the solution of dQ/dt = kQ, obtained by
     antidifferentiation after separation of variables.
       Continuous compound interest, economic growth, inflation, and population
       are all solutions of this ODE. The solution Q(t) = Q₀ e^(kt) is derived
       by integrating both sides and applying the initial condition. It is the
       most important single application of antidifferentiation in economics.

The whole of economic calculus is this: marginal information is the derivative; total information is the antiderivative; the constant is the economic initial condition; the FTC converts marginal data into incremental totals; and the ODE dQ/dt = kQ converts a proportional rate into exponential growth. Master these five structures, and every economic application of antidifferentiation becomes a mechanical application of the antidifferentiation table plus the economic interpretation of the constant.
  `,
  examples: [
    "MC(x) = 6x + 20, fixed cost 500 ⇒ C(x) = 3x² + 20x + 500",
    "MC(x) = 4x + 30, fixed cost 1000 ⇒ C(x) = 2x² + 30x + 1000",
    "MR(x) = 100 − 4x, R(0) = 0 ⇒ R(x) = 100x − 2x²",
    "MR(x) = 100 − 2x, R(0) = 0 ⇒ R(x) = 100x − x²; max revenue at x = 50, R = 2500",
    "MP(x) = 50 − 2x, P(0) = −200 ⇒ P(x) = 50x − x² − 200",
    "MR = 80 − 2x, MC = 20 + x ⇒ MP = 60 − 3x, P(0) = −100 ⇒ P(x) = 60x − (3/2)x² − 100",
    "Profit max: MP = 0 ⇒ x = 20; MP' = −3 < 0 ⇒ local max; P(20) = 500",
    "Break-even: P(x) = 50x − x² − 200 = 0 ⇒ x ≈ 4.38 and x ≈ 45.62",
    "MP_L = 40 − 2L, Q(0) = 0 ⇒ Q(L) = 40L − L²; max total product at L = 20, Q = 400",
    "MU = 100 − 5x, U(0) = 0 ⇒ U(x) = 100x − (5/2)x²; max utility at x = 20, U = 1000",
    "MB = 200 − 10x, B(0) = 0 ⇒ B(x) = 200x − 5x²; max benefit at x = 20, B = 2000",
    "Incremental cost: MC = 2x + 10, from 5 to 10 units ⇒ ΔC = ∫ from 5 to 10 (2x+10) dx = 125",
    "Average cost: C(x) = 2x² + 30x + 1000 ⇒ AC(x) = 2x + 30 + 1000/x",
    "MC = AC condition: 4x + 30 = 2x + 30 + 1000/x ⇒ x = √500 ≈ 22.36, AC ≈ 119.4",
    "Elasticity: dQ/dp = −10, Q(10) = 100 ⇒ Q(p) = 200 − 10p; E(10) = −1 (unit elastic)",
    "Linear growth: dI/dt = 1000 + 50t ⇒ I(t) = 1000t + 25t² + I(0)",
    "Exponential growth: dQ/dt = kQ ⇒ Q(t) = Q₀ e^(kt)",
    "Continuous compound interest: dA/dt = rA, A(0) = P ⇒ A(t) = P e^(rt); P = 1000, r = 0.05, t = 10 ⇒ A = 1648.72",
    "Inflation: dP/dt = 0.03P ⇒ P(t) = P₀ e^(0.03t); after 10 years, prices rise ≈ 35%",
    "Doubling time: t = ln(2)/k; half-life: t = ln(2)/|k|",
    "Consumer surplus: p(Q) = 100 − 2Q, p* = 40 ⇒ Q* = 30, CS = ∫ from 0 to 30 (60 − 2Q) dQ = 900",
    "Complete pipeline: MC = 4x + 30 (fixed cost 1000), MR = 100 − 2x, R(0) = 0 ⇒ C(x) = 2x² + 30x + 1000, R(x) = 100x − x², P(x) = −3x² + 70x − 1000",
    "Pipeline profit max: P'(x) = −6x + 70 = 0 ⇒ x = 70/6 ≈ 11.67; P'' = −6 < 0 (max); P(11.67) ≈ −591.67",
    "Pipeline break-even: −3x² + 70x − 1000 = 0 has discriminant 4900 − 12000 < 0 ⇒ no break-even (fixed cost too high)",
    "Common error: MP = MR + MC is wrong; the correct identity is MP = MR − MC",
    "Common error: revenue maximisation uses MR = 0, not MR = MC (which is profit maximisation)",
    "Common error: exponential growth dQ/dt = kQ gives Q = Q₀ e^(kt), not Q = Q₀ + kt (linear growth is dQ/dt = k)",
    "Common error: incremental cost is ∫ MC dx, not MC(b) − MC(a)",
    "Common error: omitting the constant of integration or using zero when the fixed cost is nonzero",
  ],
};

export default topic;