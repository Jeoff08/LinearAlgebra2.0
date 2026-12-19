// filename: applications-of-derivatives-in-economics.ts

const topic = {
  id: "applications-of-derivatives-in-economics",
  title: "Applications of Derivatives in Economics",
  summary:
    "Using derivatives to measure how economic quantities change, including marginal cost, marginal revenue, marginal profit, profit maximization, cost minimization, revenue maximization, average cost minimization, break-even analysis, demand and supply, elasticity, and the general framework of marginal analysis. In economics, the derivative of a total function is its 'marginal' counterpart: marginal cost MC = C'(x) measures the approximate cost of producing one additional unit; marginal revenue MR = R'(x) measures the approximate revenue from selling one additional unit; marginal profit MP = P'(x) = MR − MC measures the approximate change in profit from one additional unit. Profit is maximized when MR = MC (and P'' < 0). Revenue is maximized when MR = 0. Average cost AC = C(x)/x is minimized when MC = AC. Price elasticity of demand measures the responsiveness of quantity to price using derivatives. This treatment develops the formal framework of economic functions, the fixed-versus-variable cost decomposition, the marginal-cost/revenue/profit relationships, the profit-maximization rule and its intuition, average-cost minimization, revenue maximization, break-even analysis, elasticity, second-derivative curvature analysis, and a full catalogue of worked examples and common mistakes.",
  details: `
Derivatives are the mathematical engine of marginal analysis, and marginal analysis is the core of microeconomic decision-making. Every time a firm asks 'what happens if we produce one more unit?', 'what happens if we raise the price slightly?', or 'what is the most efficient scale of production?', it is asking a question whose answer is a derivative. This topic connects the calculus of rates of change to the economic logic of optimal decisions.

The one-sentence idea:

  In economics, the derivative of a total quantity is its MARGINAL quantity,
  and marginal quantities drive optimal decisions: produce until marginal
  revenue equals marginal cost, or until marginal cost equals average cost,
  or until marginal revenue is zero depending on the objective.

The one-formula summary:

  ECONOMIC FUNCTIONS:

    Cost:     C(x) total cost of producing x units.
    Revenue:  R(x) total revenue from selling x units.
    Profit:   P(x) = R(x) − C(x) total profit.

  MARGINAL QUANTITIES (derivatives):

    Marginal cost:     MC = C'(x).
    Marginal revenue:  MR = R'(x).
    Marginal profit:   MP = P'(x) = MR − MC.

  OPTIMIZATION CONDITIONS (under differentiability and interior-solution
  conditions):

    Profit maximization:         MR = MC  (and P'' < 0).
    Revenue maximization:        MR = 0   (and R'' < 0).
    Average cost minimization:   MC = AC  (and AC'' > 0).

  AVERAGE COST:

    AC(x) = C(x)/x,   x > 0.

  BREAK-EVEN:

    R(x) = C(x),   i.e., P(x) = 0.

  ELASTICITY OF DEMAND (price p, quantity x(p)):

    E(p) = (p/x) · (dx/dp).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In economics, decisions are rarely about static numbers. They are about CHANGES: how does profit change if production rises by one unit? How does revenue change if price falls by one dollar? How does cost change if output increases by one percent? Derivatives give the precise mathematical answer to each of these questions.

  THE KEY TRANSLATION:

    Calculus term  →  Economics term
    ─────────────────────────────────
    Derivative    →  Marginal quantity
    Rate of change →  Marginal change
    f'(x)         →  Marginal effect of x

  WHAT 'MARGINAL' MEANS:

    In economics, 'marginal' means 'the additional amount associated with
    a one-unit increase in the underlying variable.'

    • Marginal cost MC = C'(x): the approximate cost of producing the
      (x + 1)-th unit.

    • Marginal revenue MR = R'(x): the approximate revenue from selling
      the (x + 1)-th unit.

    • Marginal profit MP = P'(x): the approximate change in profit from
      producing and selling the (x + 1)-th unit.

  WHY MARGINAL ANALYSIS MATTERS:

    Optimal decisions are made at the margin. A firm should keep producing
    as long as the marginal benefit (extra revenue) exceeds the marginal
    cost (extra cost). It should stop when they are equal. This is the
    economic version of the calculus condition f'(x) = 0 (the derivative
    of profit is zero).

  THE BIG QUESTION OF THIS TOPIC:

    Given a firm's cost, revenue, or profit function, how do we use
    derivatives to determine the quantity that optimizes the firm's
    objective (profit, revenue, or average cost)?

  THE ANSWER:

    Differentiate the objective function, set the derivative to zero,
    solve for x, verify the maximum or minimum with the second derivative,
    and interpret the result in the problem's terms (units, dollars,
    production level, etc.).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE BASIC ECONOMIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The framework rests on three functions, all depending on the production or sales quantity x.

  THE COST FUNCTION C(x):

    The total cost of producing x units. It typically decomposes as:

      C(x) = FIXED COST + VARIABLE COST

    where the fixed cost is independent of x (rent, insurance, equipment)
    and the variable cost depends on x (raw materials, direct labor,
    utilities). A common polynomial form is:

      C(x) = a + bx + cx²   (a, b, c > 0 for a typical cost model),

    where a is the fixed cost, bx is the linear variable cost, and cx²
    captures diminishing returns or increasing marginal cost.

  THE REVENUE FUNCTION R(x):

    The total revenue from selling x units:

      R(x) = x · p(x),

    where p(x) is the price per unit when x units are sold. If price is
    constant (perfect competition), R(x) = px. If price depends on quantity
    (monopoly or downward-sloping demand), p(x) decreases with x, making
    R(x) a concave (typically quadratic) function.

  THE PROFIT FUNCTION P(x):

    The total profit:

      P(x) = R(x) − C(x).

    This is the fundamental identity of microeconomics. Profit is what
    remains after costs are subtracted from revenue. It can be positive
    (profit), zero (break-even), or negative (loss).

  THE RELATIONSHIPS BETWEEN THE FUNCTIONS:

    P(x) = R(x) − C(x)   (fundamental identity).
    P'(x) = R'(x) − C'(x), i.e., MP = MR − MC.
    P''(x) = R''(x) − C''(x), i.e., the concavity of profit is the
      difference of the concavities of revenue and cost.

  THE DOMAIN:

    Quantity x is typically x ≥ 0 (no negative production). In many models,
    x is also bounded above by capacity or by demand (beyond which the
    price p(x) becomes zero or negative).

  WHY THESE THREE FUNCTIONS ARE ENOUGH:

    Every standard microeconomic problem maximizing profit, maximizing
    revenue, minimizing cost, minimizing average cost, finding break-even
   is expressed in terms of C, R, or P. Once these functions are known,
    the calculus machinery (derivatives, critical points, second-derivative
    tests) provides the solution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. MARGINAL COST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Marginal cost is the derivative of the total cost function. It measures how total cost changes with quantity.

  DEFINITION:

    MC(x) = C'(x).

  INTERPRETATION:

    MC(x) approximates the additional cost of producing the (x + 1)-th
    unit when x units have already been produced. For large x, the
    approximation is very accurate because the derivative is a limit of
    an average rate of change.

  EXAMPLE: C(x) = 500 + 20x + 0.05x².

    C'(x) = 20 + 0.1x.
    At x = 100: MC = 20 + 10 = 30.

    Interpretation: producing roughly the 101st unit costs about 30
    monetary units.

    At x = 200: MC = 20 + 20 = 40. As production increases, marginal
    cost rises this is the typical shape under diminishing returns.

  SHAPE OF MARGINAL COST:

    • If C''(x) > 0 (cost is convex), then MC is increasing the typical
      shape under diminishing returns (each additional unit costs more).

    • If C''(x) < 0 (cost is concave), then MC is decreasing economies
      of scale (each additional unit costs less).

    • If C''(x) = 0 (cost is linear), then MC is constant perfect
      proportionality.

  WHY MARGINAL COST MATTERS:

    Marginal cost is the firm's decision-relevant cost. It tells the
    firm whether producing one more unit is worth it. In perfect
    competition, the firm produces where price = MC. In monopoly, the
    firm produces where MR = MC, and the marginal cost determines the
    profit contribution of the last unit.

  THE FIXED COST DOES NOT AFFECT MARGINAL COST:

    Since fixed cost is constant, its derivative is zero. So the fixed
    cost does NOT appear in MC(x). This is why fixed costs are
    'sunk' for short-run marginal decisions they don't influence
    whether to produce one more unit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FIXED COST AND VARIABLE COST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total cost decomposes into fixed and variable components, and the distinction matters for marginal analysis.

  FIXED COST:

    Costs that do not depend on the level of production: rent, insurance,
    equipment, administrative salaries. They must be paid even if the
    firm produces nothing (x = 0).

    Example: in C(x) = 500 + 20x + 0.05x², the constant term 500 is the
    fixed cost.

  VARIABLE COST:

    Costs that change with production: raw materials, direct labor,
    energy consumed in production. The variable cost is C(x) − F, where
    F is the fixed cost.

    Example: in C(x) = 500 + 20x + 0.05x², the variable cost is
    20x + 0.05x².

  THE DECOMPOSITION:

    C(x) = F + V(x),

    where F is the fixed cost and V(x) is the variable cost.

  MARGINAL COST IGNORES FIXED COST:

    Since d/dx of a constant F is 0, we have:

      C'(x) = V'(x).

    The marginal cost depends only on the variable cost. This is the
    mathematical basis for the economic insight that fixed costs are
    irrelevant to short-run marginal decisions.

  IMPORTANCE FOR BREAK-EVEN ANALYSIS:

    Break-even requires revenue to cover the FULL cost (fixed + variable),
    so fixed cost DOES matter for break-even. But the marginal decision
    'should we produce one more unit?' depends only on MC, which ignores
    fixed cost.

  THE CONTRAST:

    • Break-even: covers full cost (fixed + variable) fixed cost matters.
    • Profit margin: marginal profitability fixed cost is irrelevant.
    • Shutdown decision (short run): if price < average variable cost,
      the firm should shut down but fixed cost is already sunk, so it
      doesn't enter the decision directly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE REVENUE FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Revenue is the total income from sales, and its structure depends on whether price is constant or depends on quantity.

  PERFECT COMPETITION (constant price):

    R(x) = p · x,   where p is the market price (a constant).

    Then R'(x) = p. Marginal revenue equals price. The firm is a
    price-taker, and every additional unit sells at the same price.

  MONOPOLY / DOWNWARD-SLOPING DEMAND (price depends on quantity):

    R(x) = x · p(x),   where p(x) is the inverse demand function.

    A typical linear demand is p(x) = a − bx (a, b > 0), giving:

      R(x) = x(a − bx) = ax − bx².

    This is a concave quadratic, with maximum at x = a/(2b).

  MARGINAL REVENUE:

    MR(x) = R'(x).

    For constant price: MR = p (constant).
    For linear demand p(x) = a − bx: R(x) = ax − bx², so MR = a − 2bx.
    Note that MR is always twice as steep as the demand curve for linear
    demand a classic result in microeconomics.

  WHY MARGINAL REVENUE IS USUALLY DECREASING:

    In a downward-sloping demand market, to sell more units, the firm
    must lower the price (not just on the new units but on ALL units
    if the price is uniform). This price reduction offsets part of the
    revenue gain from selling more, so MR decreases with x. In the
    linear case MR = a − 2bx, MR falls twice as fast as the price.

  THE RELATIONSHIP TO ELASTICITY:

    Marginal revenue is closely connected to price elasticity of demand.
    In fact (for a continuous differentiable demand):

      MR = p · (1 + 1/E),

    where E is the price elasticity of demand (a negative number in
    the usual convention, so 1 + 1/E is less than 1 for elastic demand
    and negative for inelastic demand).

    This is the bridge between marginal revenue and elasticity, and it
    explains why revenue is maximized when demand is unit elastic
    (E = −1, so 1 + 1/E = 0, hence MR = 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. MARGINAL REVENUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Marginal revenue is the derivative of total revenue.

  DEFINITION:

    MR(x) = R'(x).

  INTERPRETATION:

    MR(x) approximates the additional revenue from selling the (x + 1)-th
    unit when x units have already been sold.

  EXAMPLE: p(x) = 100 − 2x, R(x) = 100x − 2x².

    MR = R'(x) = 100 − 4x.
    At x = 10: MR = 100 − 40 = 60.

    Interpretation: selling the 11th unit adds about 60 monetary units
    to revenue.

  THE DECREASING PATTERN:

    For linear demand, MR decreases twice as fast as price. At x = 10,
    the price is p(10) = 80, but MR = 60. The gap (80 − 60 = 20) reflects
    the revenue lost on the first 10 units because the price had to be
    lowered to sell the 11th.

  WHEN MR = 0:

    Revenue is maximized when MR = 0 (assuming R'' < 0). For the linear
    example: 100 − 4x = 0, so x = 25. At this quantity, revenue is at its
    peak. Beyond x = 25, MR is negative selling more units would
    actually REDUCE total revenue.

  WHEN MR > 0 vs. MR < 0:

    MR > 0: revenue is increasing with quantity.
    MR < 0: revenue is decreasing with quantity.

  THE PERFECT-COMPETITION CASE:

    If price is constant p, then MR = p. The firm's marginal revenue
    is just the market price.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE PROFIT FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Profit is revenue minus cost, and it is the ultimate object of optimization for a firm.

  DEFINITION:

    P(x) = R(x) − C(x).

  EXAMPLE: R(x) = 100x − 2x², C(x) = 500 + 20x + 0.05x².

    P(x) = (100x − 2x²) − (500 + 20x + 0.05x²)
         = 80x − 2.05x² − 500.

  SHAPE OF THE PROFIT FUNCTION:

    In the typical case (concave revenue, convex cost), P(x) is a concave
    quadratic opening downward. It has a single peak (the profit-maximizing
    quantity), and it may be negative at low or high quantities.

  THE THREE REGIONS:

    • Small x: profit may be negative (revenue doesn't yet cover fixed cost).
    • Intermediate x: profit becomes positive and rises to a maximum.
    • Large x: profit falls (marginal cost eventually exceeds marginal
      revenue), and may return to negative.

  ZEROS OF THE PROFIT FUNCTION:

    The zeros of P(x) are the break-even points: quantities where
    R(x) = C(x) (profit is zero). There may be 0, 1, or 2 positive
    break-even points, depending on the shapes of R and C.

  MAXIMUM OF THE PROFIT FUNCTION:

    Where P'(x) = 0 and P''(x) < 0, i.e., MR = MC. This is the
    profit-maximizing rule.

  THE INTERPRETATION OF P(x):

    P(x) is the firm's net earnings. A positive P(x) means the firm is
    profitable; a negative P(x) means the firm is losing money; P(x) = 0
    means break-even.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. MARGINAL PROFIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Marginal profit is the derivative of profit, and it connects directly to marginal revenue and marginal cost.

  DEFINITION:

    MP(x) = P'(x).

  THE FUNDAMENTAL RELATIONSHIP:

    Since P(x) = R(x) − C(x), differentiating gives:

      P'(x) = R'(x) − C'(x),

    so:

      MP = MR − MC.

    Marginal profit is the difference between marginal revenue and
    marginal cost. This is one of the most important identities in
    microeconomics.

  INTERPRETATION:

    MP(x) approximates the change in profit from producing (and selling)
    the (x + 1)-th unit. If MP > 0, producing one more unit increases
    profit; if MP < 0, it decreases profit; if MP = 0, profit is at a
    stationary point.

  EXAMPLE: P(x) = 80x − 2.05x² − 500.

    P'(x) = 80 − 4.1x.

    At x = 10: MP = 80 − 41 = 39 > 0. Profit is increasing produce more.
    At x = 30: MP = 80 − 123 = −43 < 0. Profit is decreasing produce less.
    At x = 80/4.1 ≈ 19.512: MP = 0. Profit is at its maximum.

  THE SIGN RULE FOR DECISIONS:

    MP > 0  ⇒  increasing production increases profit.
    MP < 0  ⇒  decreasing production increases profit.
    MP = 0  ⇒  profit is stationary (likely a maximum, if P'' < 0).

  WHY THIS IS POWERFUL:

    The marginal profit connects directly to the decision 'should we
    produce one more unit?' the answer is yes if MR > MC, no if
    MR < MC, and indifferent at MR = MC.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. PROFIT MAXIMIZATION THE MR = MC RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The central optimization problem in economics is: what quantity maximizes profit?

  THE PROCEDURE:

    Step 1: Write P(x) = R(x) − C(x).

    Step 2: Differentiate: P'(x) = R'(x) − C'(x) = MR − MC.

    Step 3: Set P'(x) = 0: MR = MC.

    Step 4: Verify with the second derivative: P''(x) < 0 (concave
            profit) confirms a maximum.

    Step 5: Solve for x* (the optimal quantity).

    Step 6: Compute the maximum profit P(x*).

  THE RULE:

    Profit is maximized (at an interior solution, under differentiability
    and concavity) when:

      MR = MC.

  WHY THIS RULE MAKES SENSE:

    • If MR > MC, the last unit sold generated more revenue than it cost,
      so producing more increases profit. The firm should increase
      production.

    • If MR < MC, the last unit sold generated less revenue than it cost,
      so producing more decreases profit. The firm should decrease
      production.

    • At MR = MC, the last unit is exactly break-even on the margin,
      so profit stops growing. This is the optimal point.

  THE SECOND-ORDER CONDITION:

    MR = MC is necessary for an interior maximum but not sufficient.
    The second derivative P''(x) < 0 (or equivalently, MR' < MC', so
    marginal revenue is growing more slowly than marginal cost) confirms
    a maximum. In typical economic models with concave revenue and convex
    cost, P'' < 0 holds automatically.

  CAVEATS:

    • If the maximum occurs at a boundary (e.g., x = 0), the interior
      condition MR = MC may not apply. Always check boundary behaviour.

    • If x must be a whole number, the continuous optimum x* may not
      be feasible; compare nearby integers.

    • If the demand function is kinked or non-differentiable, the
      condition MR = MC may need modification.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WHY MR = MC MAXIMIZES PROFIT INTUITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The MR = MC rule is intuitive: a firm should produce as long as the marginal benefit (extra revenue) exceeds the marginal cost (extra cost) and stop when they equalize.

  THE MARGINAL REASONING:

    Think unit by unit. The (x + 1)-th unit costs approximately MC(x)
    to produce and generates approximately MR(x) in revenue.

    • If MR(x) > MC(x): the unit adds (MR − MC) > 0 to profit, so
      producing it is worthwhile. Increase production.

    • If MR(x) < MC(x): the unit adds (MR − MC) < 0 to profit, so
      producing it reduces profit. Decrease production.

    • If MR(x) = MC(x): the unit adds 0 to profit. This is the balance
      point. Production is optimal.

  THE ECONOMIC LOGIC:

    Think of profit as a hill. At the bottom of the hill, the slope
    (marginal profit) is positive increasing production increases
    profit. At the top of the hill, the slope is zero production is
    at the peak. Beyond the peak, the slope is negative increasing
    production decreases profit.

    The peak is where MR = MC.

  THE NUMERICAL ILLUSTRATION:

    Suppose at x = 10: MR = 50, MC = 30. The 11th unit adds about
    50 − 30 = 20 to profit. Producing it is worthwhile.

    Suppose at x = 20: MR = 25, MC = 40. The 21st unit loses about
    40 − 25 = 15. Producing it reduces profit.

    The optimal quantity is between 10 and 20, where MR = MC exactly.

  WHY THE SECOND-ORDER CONDITION MATTERS:

    A point where MR = MC could be a local maximum, a local minimum,
    or a saddle point. The condition P'' < 0 (concave profit) rules out
    a minimum. In typical economic models, concavity is automatic, but
    in general one must verify.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 1 COMPLETE PROFIT MAXIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let's work through a complete profit-maximization problem from start to finish.

  THE PROBLEM:

    R(x) = 100x − 2x²   (revenue)
    C(x) = 500 + 20x + 0.05x²   (cost)

    Find the profit-maximizing quantity x*.

  STEP 1: Write the profit function.

    P(x) = R(x) − C(x)
         = (100x − 2x²) − (500 + 20x + 0.05x²)
         = 80x − 2.05x² − 500.

  STEP 2: Differentiate.

    P'(x) = 80 − 4.1x.

  STEP 3: Set P'(x) = 0.

    80 − 4.1x = 0
    x = 80/4.1 ≈ 19.512.

  STEP 4: Verify with the second derivative.

    P''(x) = −4.1 < 0 for all x.

    Since P'' is negative, profit is concave down, and x ≈ 19.512
    is a maximum.

  STEP 5: Compute the maximum profit.

    P(19.512) = 80(19.512) − 2.05(19.512)² − 500
              ≈ 1561 − 780.5 − 500
              ≈ 280.5.

    (Exact value: 80²/(4 · 2.05) − 500 = 6400/8.2 − 500 ≈ 780.5 − 500
    = 280.5 the standard formula for the maximum of a quadratic.)

  STEP 6: Discrete interpretation.

    If x must be a whole number, compare P(19) and P(20):

      P(19) = 80(19) − 2.05(361) − 500 = 1520 − 740.05 − 500 = 279.95.
      P(20) = 80(20) − 2.05(400) − 500 = 1600 − 820 − 500 = 280.00.

    So the best whole-number quantity is x = 20 (profit ≈ 280.00 vs.
    279.95 for x = 19). The continuous optimum 19.512 rounds to either
    19 or 20 depending on the exact profit values.

  STEP 7: Interpret.

    The firm maximizes profit at a production level of about 19.5 units
    (or 20 whole units), yielding a maximum profit of about 280 units.
    This is the classic application of MR = MC combined with the
    second-derivative test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 2 REVENUE MAXIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Revenue maximization is a distinct objective from profit maximization (it ignores cost).

  THE PROBLEM:

    R(x) = 100x − 2x²   (from the linear demand p(x) = 100 − 2x).

    Find the revenue-maximizing quantity x*.

  STEP 1: Differentiate.

    R'(x) = 100 − 4x.

  STEP 2: Set R'(x) = 0.

    100 − 4x = 0
    x = 25.

  STEP 3: Verify with the second derivative.

    R''(x) = −4 < 0. Concave down, so x = 25 is a maximum.

  STEP 4: Compute the maximum revenue.

    R(25) = 100(25) − 2(25²) = 2500 − 1250 = 1250.

  STEP 5: Compute the price at maximum revenue.

    p(25) = 100 − 2(25) = 50.

  STEP 6: Interpret.

    Revenue is maximized at x = 25 units, sold at p = 50 per unit,
    yielding R = 1250.

  THE CONTRAST WITH PROFIT MAXIMIZATION:

    The profit-maximizing quantity in the earlier example was x ≈ 19.5
    (LOWER than 25), because costs must be accounted for. Revenue
    maximization typically produces a HIGHER quantity than profit
    maximization (the firm oversupplies to boost sales), but the
    additional units are less profitable.

  WHY REVENUE MAXIMIZATION MATTERS:

    Some firms (e.g., startups seeking market share, or managers whose
    compensation depends on revenue) may choose to maximize revenue
    rather than profit. This is a different objective, and its solution
    is characterized by MR = 0 (not MR = MC).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 3 A COMPLETE DEMAND-DRIVEN PROBLEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A full economic optimization with a non-trivial demand curve.

  THE PROBLEM:

    Demand:   p(x) = 120 − 3x.
    Cost:     C(x) = 200 + 20x.

    Find the profit-maximizing quantity.

  STEP 1: Revenue.

    R(x) = x · p(x) = x(120 − 3x) = 120x − 3x².

  STEP 2: Profit.

    P(x) = R(x) − C(x) = (120x − 3x²) − (200 + 20x)
         = 100x − 3x² − 200.

  STEP 3: Differentiate.

    P'(x) = 100 − 6x.

  STEP 4: Set P'(x) = 0.

    100 − 6x = 0
    x = 100/6 ≈ 16.667.

  STEP 5: Verify.

    P''(x) = −6 < 0. Maximum confirmed.

  STEP 6: Compute.

    P(16.667) = 100(16.667) − 3(16.667²) − 200
              ≈ 1666.7 − 833.3 − 200
              ≈ 633.3.

    Price at x = 16.667: p(16.667) = 120 − 50 = 70.

  STEP 7: Discrete interpretation.

    Compare P(16) and P(17):

      P(16) = 100(16) − 3(256) − 200 = 1600 − 768 − 200 = 632.
      P(17) = 100(17) − 3(289) − 200 = 1700 − 867 − 200 = 633.

    The best whole-number quantity is x = 17 (profit = 633).

  STEP 8: Interpret.

    The firm produces about 17 units, sells them at p ≈ 70 per unit,
    and earns a maximum profit of about 633. The MR = MC condition
    holds at this quantity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. AVERAGE COST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Average cost is the total cost per unit of production, and its minimization identifies the most efficient scale of production.

  DEFINITION:

    AC(x) = C(x)/x,   for x > 0.

  INTERPRETATION:

    AC(x) is the average cost of producing each of the x units. It
    captures both fixed and variable cost, per unit.

  EXAMPLE: C(x) = 1000 + 10x.

    AC(x) = (1000 + 10x)/x = 1000/x + 10.

    The fixed cost 1000 is spread over x units (so it contributes
    1000/x per unit), and the variable cost 10x contributes 10 per
    unit.

  SHAPE OF THE AVERAGE COST CURVE:

    • At low x: AC is very high (fixed cost spread over few units).
    • At intermediate x: AC decreases (fixed cost spread more thinly).
    • At high x: AC may rise again (variable cost dominates, and if
      variable cost is convex, MC rises).

    The minimum of AC(x) is the most efficient production level.

  THE CONNECTION TO MARGINAL COST:

    At the minimum of AC, we have MC = AC (see §15).

  WHY AVERAGE COST MATTERS:

    • Comparing AC across different production levels identifies the
      most efficient scale.

    • In perfect competition, the long-run equilibrium has price = min AC
      (firms produce at minimum average cost).

    • In regulation, natural monopolies are often required to price at
      average cost (AC pricing).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. MINIMIZING AVERAGE COST THE MC = AC RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The minimum of average cost is found by differentiating AC(x) and setting the derivative to zero. Remarkably, this condition simplifies to MC = AC.

  THE PROCEDURE:

    Step 1: Write AC(x) = C(x)/x.

    Step 2: Differentiate using the quotient rule:

      AC'(x) = [C'(x) · x − C(x)] / x².

    Step 3: Set AC'(x) = 0:

      C'(x) · x − C(x) = 0
      C'(x) · x = C(x)
      C'(x) = C(x)/x
      MC = AC.

    Step 4: Verify (AC'' > 0 or check boundary behaviour).

    Step 5: Solve for x*.

  EXAMPLE: C(x) = 1000 + 10x + 0.1x².

    AC(x) = (1000 + 10x + 0.1x²)/x = 1000/x + 10 + 0.1x.

    AC'(x) = −1000/x² + 0.1.

    Set AC' = 0:

      −1000/x² + 0.1 = 0
      0.1 = 1000/x²
      x² = 10000
      x = 100 (positive root).

    Verify: AC''(x) = 2000/x³ > 0 for x > 0. Concave up, so x = 100 is
    a minimum.

    At x = 100: AC(100) = 10 + 10 + 10 = 30. MC(100) = 10 + 0.2(100) = 30.
    Indeed MC = AC.

  WHY MC = AC AT THE MINIMUM:

    When AC is at its minimum, a small change in x does not change AC.
    So the marginal cost (cost of the next unit) must equal the average
    cost. Intuition: if the next unit costs MORE than the current
    average, the average would rise (so we're past the minimum); if it
    costs LESS, the average would fall (so we're before the minimum).
    At the minimum, the next unit costs EXACTLY the average.

  THE ANALOGY TO MR = MC:

    • Profit maximum: MR = MC (marginal revenue = marginal cost).
    • Average cost minimum: MC = AC (marginal cost = average cost).

    Both are consequences of setting a derivative to zero and simplifying.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. DEMAND FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Demand functions relate price to quantity and are the starting point of most revenue and profit analyses.

  DEFINITION:

    A demand function p(x) gives the price per unit at which exactly
    x units can be sold. Typically, p(x) is DECREASING: to sell more
    units, the firm must lower the price.

  LINEAR DEMAND:

    p(x) = a − bx,   with a, b > 0.

    This is the simplest and most common form. It captures the
    trade-off: higher quantity requires lower price.

  EXAMPLE: p(x) = 100 − 2x.

    At x = 0: p = 100 (highest price, lowest demand).
    At x = 50: p = 0 (price falls to zero the market is saturated).

  INVERSE DEMAND AND DIRECT DEMAND:

    p(x) gives price as a function of quantity (inverse demand).
    x(p) gives quantity as a function of price (direct demand).
    For linear demand, if p = a − bx, then x = (a − p)/b.

  THE DERIVATIVE OF DEMAND:

    p'(x) is the rate at which price changes as quantity increases.
    For linear demand: p'(x) = −b (constant).

    For nonlinear demand (e.g., p(x) = a/x, an isoelastic form), p'(x)
    varies with x.

  THE CONNECTION TO REVENUE:

    R(x) = x · p(x). So the shape of demand determines the shape of
    revenue.

  ELASTICITY:

    The derivative p'(x) (or dx/dp) is the basis for calculating
    elasticity (see §21).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. REVENUE AND DEMAND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Revenue combines price and quantity, and the demand function determines how these interact.

  THE RELATIONSHIP:

    R(x) = x · p(x).

    Total revenue is quantity times price, where price depends on
    quantity via the demand function.

  EXAMPLE: p(x) = 100 − 2x.

    R(x) = x(100 − 2x) = 100x − 2x².

    This is a concave quadratic opening downward, with a peak at
    x = 25 (from §12).

  THE TRADE-OFF EMBODIED IN R(x):

    Increasing x (quantity) has two effects:

    • POSITIVE: more units sold → more revenue.
    • NEGATIVE: lower price on each unit (needed to sell more) → less
      revenue per unit.

    At low x, the positive effect dominates (R is increasing). At
    high x, the negative effect dominates (R is decreasing). The peak
    is where they balance.

  THE SHAPE OF R DEPENDS ON THE SHAPE OF DEMAND:

    • Linear demand → quadratic revenue (concave down, single peak).
    • Isoelastic demand (p = a/x) → constant revenue R = a (flat).
    • Nonlinear demand → more complex revenue shapes.

  MARGINAL REVENUE FROM DEMAND:

    R'(x) = p(x) + x · p'(x)   (product rule).

    Interpretation: the marginal revenue is the price of the next unit
    PLUS the loss on all existing units from the required price
    reduction.

    For linear demand: R'(x) = p − bx = a − 2bx (since xp'(x) = −bx).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. BREAK-EVEN ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A break-even point is a quantity where revenue exactly covers cost (profit is zero).

  DEFINITION:

    Break-even at x = x₀ if:

      R(x₀) = C(x₀),   equivalently P(x₀) = 0.

  NUMBER OF BREAK-EVEN POINTS:

    • 0 (no break-even the firm is always profitable or always
      unprofitable over the feasible range).

    • 1 (linear or monotonic revenue/cost).

    • 2 (typical quadratic profit one break-even on the way up and
      one on the way down).

    • More than 2 (uncommon; requires non-quadratic profit).

  EXAMPLE: R(x) = 100x, C(x) = 500 + 50x.

    Break-even: 100x = 500 + 50x.
    50x = 500.
    x = 10.

    At x = 10: R = 1000, C = 1000, P = 0.

    Below x = 10: profit is negative (loss).
    Above x = 10: profit is positive.

  QUADRATIC EXAMPLE: R(x) = 100x − 2x², C(x) = 500 + 20x + 0.05x².

    P(x) = 80x − 2.05x² − 500 = 0.

    Using the quadratic formula:

      x = [−80 ± √(80² − 4(−2.05)(−500))] / [2(−2.05)]
        = [−80 ± √(6400 − 4100)] / (−4.1)
        = [−80 ± √2300] / (−4.1)
        ≈ [−80 ± 47.96] / (−4.1).

    Two roots:

      x ≈ (−80 + 47.96)/(−4.1) ≈ 7.81.
      x ≈ (−80 − 47.96)/(−4.1) ≈ 31.21.

    So the firm is profitable between about 7.81 and 31.21 units.
    Outside this range, the firm loses money.

  WHY BREAK-EVEN MATTERS:

    • Minimum sales volume needed to avoid losses.
    • Identification of the profitable range.
    • Combined with marginal analysis, it gives a complete picture of
      the firm's viability.

  THE ROLE OF CALCULUS:

    Break-even itself uses only algebra (setting R = C). But calculus
    is used to find the profit-maximizing quantity WITHIN the profitable
    range, and to verify whether the range itself is feasible (e.g., if
    the maximum profit is negative, the firm should exit).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. ELASTICITY OF DEMAND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Elasticity measures how responsive quantity demanded is to a change in price, and it is defined using derivatives.

  DEFINITION (PRICE ELASTICITY OF DEMAND):

    E(p) = (p/x) · (dx/dp),

    where x = x(p) is the quantity demanded at price p, and dx/dp is the
    derivative of quantity with respect to price.

  INTERPRETATION:

    E measures the percentage change in quantity divided by the
    percentage change in price. Since demand typically falls with price,
    E is usually negative (under the standard convention).

  ELASTIC, INELASTIC, AND UNIT ELASTIC:

    • |E| > 1:  ELASTIC quantity responds strongly to price.
    • |E| < 1:  INELASTIC quantity responds weakly to price.
    • |E| = 1:  UNIT ELASTIC quantity and price change proportionally.

  THE ELASTICITY–REVENUE CONNECTION:

    If demand is elastic (|E| > 1), lowering price INCREASES revenue
    (the quantity increase dominates the price decrease).
    If demand is inelastic (|E| < 1), raising price INCREASES revenue
    (the price increase dominates the quantity decrease).
    If demand is unit elastic (|E| = 1), total revenue is at a maximum
    (revenue is stationary with respect to price).

  THE PRICE-QUANTITY FORM:

    If the demand function is given as p(x) (price as a function of
    quantity), elasticity can be written:

      E(x) = p / (x · p'(x)).

    (This is equivalent to the x(p)-based formula under the
    inverse-function relationship dx/dp = 1/p'(x).)

  EXAMPLE: p(x) = 100 − 2x. Then p'(x) = −2.

    At x = 10, p = 80: E = 80/(10 · (−2)) = −4. |E| = 4 > 1, elastic.
    At x = 40, p = 20: E = 20/(40 · (−2)) = −0.25. |E| = 0.25 < 1,
    inelastic.
    At x = 25, p = 50: E = 50/(25 · (−2)) = −1. Unit elastic.
    And indeed x = 25 is where revenue is maximized (from §12).

  WHY ELASTICITY MATTERS:

    • Pricing decisions: charge more when demand is inelastic; less
      when demand is elastic.
    • Policy: tax incidence depends on elasticity.
    • Revenue: elasticity tells you whether a price change raises or
      lowers revenue.
    • Monopoly pricing: MR = p(1 + 1/E), so elasticity determines the
      gap between price and marginal revenue.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. SECOND DERIVATIVES IN ECONOMICS CURVATURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The second derivative tells us how the marginal quantity is changing the curvature of the economic function.

  DEFINITIONS AND INTERPRETATIONS:

    • C''(x): the rate of change of marginal cost.

      C''(x) > 0: MC is increasing (diminishing returns, typical in
                  the short run).
      C''(x) < 0: MC is decreasing (economies of scale).
      C''(x) = 0: MC is constant (linear cost).

    • R''(x): the rate of change of marginal revenue.

      R''(x) < 0: MR is decreasing (typical for downward-sloping demand).
      R''(x) > 0: MR is increasing (unusual).
      R''(x) = 0: MR is constant (perfect competition).

    • P''(x): the rate of change of marginal profit.

      P''(x) < 0: profit is concave down → critical point is a maximum.
      P''(x) > 0: profit is concave up → critical point is a minimum.
      P''(x) = 0: second-derivative test is inconclusive.

  WHY CURVATURE MATTERS:

    • Verification: it confirms whether a critical point is a maximum
      or minimum.

    • Qualitative insight: it tells you whether marginal cost is
      rising or falling, which shapes pricing and production decisions.

    • Uniqueness: if P''(x) < 0 everywhere, the profit function is
      strictly concave, and there is at most one maximum (and no
      local minima).

  TYPICAL ECONOMIC ASSUMPTIONS:

    • Diminishing returns: C''(x) > 0.
    • Downward-sloping demand: p'(x) < 0, and R''(x) < 0 (for linear
      demand).
    • Concave profit: P''(x) = R''(x) − C''(x) < 0 is typical when
      R is concave and C is convex.

  EXAMPLE: P(x) = 80x − 2.05x² − 500.

    P'(x) = 80 − 4.1x (marginal profit).
    P''(x) = −4.1 (constant, negative).

    Interpretation: marginal profit decreases at a constant rate of 4.1
    per unit as production increases. Profit is strictly concave.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. CONCAVITY AND UNIQUENESS OF THE OPTIMUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Concavity of the profit function guarantees uniqueness and global optimality of the MR = MC point.

  THE CONCAVITY CONDITION:

    If P''(x) < 0 for all x in the domain, then the profit function is
    strictly concave, and any critical point (where P'(x) = 0) is the
    unique global maximum.

  WHY THIS MATTERS:

    • Under concavity, the MR = MC condition identifies the GLOBAL
      maximum, not just a local one.

    • No need to compare multiple critical points.

    • Well-behaved economic models are often built to satisfy concavity,
      making the optimization problem tractable.

  TYPICAL SETTINGS:

    • Linear demand p(x) = a − bx and quadratic cost C(x) = α + βx + γx²
      (with γ > 0). Then R(x) = ax − bx², so R'' = −2b < 0; and
      C'' = 2γ > 0, so P'' = −2b − 2γ < 0. Profit is strictly concave.

    • Nonlinear settings may break concavity, requiring more careful
      analysis (multiple critical points, boundary solutions).

  THE SECOND-ORDER CONDITION (FORMAL):

    At a critical point x* of P(x):

      P''(x*) < 0  ⇒  local maximum.
      P''(x*) > 0  ⇒  local minimum.
      P''(x*) = 0  ⇒  inconclusive (use other methods).

    Under global concavity, P''(x) < 0 for all x, so any critical
    point is a global maximum.

  BOUNDARY SOLUTIONS:

    If the optimal x is at the boundary (e.g., x = 0 or x = capacity
    limit), the MR = MC condition may not hold, and the maximum may
    be at the boundary. Always check boundary behaviour in addition to
    the interior condition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. ECONOMIC DECISION RULES FROM THE SIGN OF P'(x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sign of marginal profit guides production decisions, producing a simple and powerful decision rule.

  THE RULES:

    P'(x) > 0  ⇒  profit is increasing with quantity. INCREASE
                  production to boost profit.

    P'(x) < 0  ⇒  profit is decreasing with quantity. DECREASE
                  production to boost profit.

    P'(x) = 0  ⇒  profit is stationary. This is a candidate for the
                  maximum (verify with P'' < 0).

  INTERPRETATION:

    The sign of P'(x) tells the firm which direction to move. It is
    a local signal: 'you are on a slope; go uphill.'

    The continuous process: if P'(x) > 0, adjust x upward; if P'(x) < 0,
    adjust x downward; stop when P'(x) = 0. This is exactly what the
    firm would do in a dynamic adjustment process.

  CONNECTION TO THE FIRST DERIVATIVE TEST:

    The rules above are the First Derivative Test applied to the
    profit function. The sign change of P' (from + to −) identifies
    the maximum.

  EXAMPLE: P(x) = 80x − 2.05x² − 500.

    P'(x) = 80 − 4.1x.
    For x < 19.512: P'(x) > 0 → increasing production raises profit.
    For x > 19.512: P'(x) < 0 → decreasing production raises profit.
    For x = 19.512: P'(x) = 0 → optimum.

  BUSINESS INTERPRETATION:

    If the firm is currently producing less than the optimum, its
    marginal profit is positive, so expanding is beneficial. If it is
    producing more, its marginal profit is negative, so contracting is
    beneficial. The rule tells the firm how to adjust.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE MARGINAL–AVERAGE CONNECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A deep and useful relationship connects marginal and average quantities: at the extremum of an average, the marginal equals the average.

  THE GENERAL PRINCIPLE:

    For any quantity Q(x), if the average A(x) = Q(x)/x has an interior
    extremum at x*, then Q'(x*) = A(x*).

    In words: at the extremum of an average, the marginal equals the
    average.

  SPECIAL CASES:

    • Cost: A(x) = AC(x) = C(x)/x. At the minimum of AC, MC = AC.

    • Revenue: A(x) = R(x)/x = p(x) (average revenue = price). At the
      maximum of AR (if it has one), MR = AR. But AR = p, so MR = p
      at the maximum price.

    • Profit: A(x) = P(x)/x (average profit). At the maximum of AP,
      MP = AP.

  THE INTUITION:

    If the average is at its minimum, the next unit costs exactly the
    average (MC = AC). If the next unit cost more, the average would
    rise; if less, the average would fall. The minimum is the crossover
    point.

  THE PROOF (FOR COST):

    AC(x) = C(x)/x.
    AC'(x) = [C'(x) · x − C(x)]/x².

    AC'(x) = 0  ⇒  C'(x) · x = C(x)  ⇒  C'(x) = C(x)/x  ⇒  MC = AC.

  WHY THIS IS USEFUL:

    The MC = AC condition is often easier to solve than computing
    AC'(x) = 0 directly, because MC is typically a simpler function
    than AC. This provides an alternative route to the minimum average
    cost.

  THE ANALOGY TO MR = MC:

    • Profit maximum: MR = MC (marginal revenue = marginal cost).
    • Average cost minimum: MC = AC (marginal cost = average cost).

    Both are 'marginal equals average' relationships at an extremum,
    but the quantities being equated differ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. A COMPLETE ECONOMIC OPTIMIZATION FULL WORKED EXAMPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A full worked example integrating demand, revenue, cost, profit, and break-even.

  THE PROBLEM:

    Demand:   p(x) = 120 − 3x.
    Cost:     C(x) = 200 + 20x.

    Find:
      (a) The revenue function.
      (b) The profit function.
      (c) The profit-maximizing quantity.
      (d) The maximum profit.
      (e) The break-even quantities.
      (f) The profitable range.

  (a) REVENUE:

    R(x) = x · p(x) = x(120 − 3x) = 120x − 3x².

  (b) PROFIT:

    P(x) = R(x) − C(x) = (120x − 3x²) − (200 + 20x) = 100x − 3x² − 200.

  (c) PROFIT-MAXIMIZING QUANTITY:

    P'(x) = 100 − 6x = 0  ⇒  x = 100/6 ≈ 16.667.

    Verify: P''(x) = −6 < 0, so maximum.

  (d) MAXIMUM PROFIT:

    P(16.667) = 100(16.667) − 3(16.667)² − 200
              ≈ 1666.7 − 833.3 − 200
              ≈ 633.3.

    Continuous optimum: x* ≈ 16.667, P* ≈ 633.3.

    Discrete: x = 17 gives P(17) = 633 (whole-number maximum).

  (e) BREAK-EVEN QUANTITIES:

    Set P(x) = 0:  100x − 3x² − 200 = 0, i.e., 3x² − 100x + 200 = 0.

    Quadratic formula:

      x = [100 ± √(10000 − 2400)] / 6
        = [100 ± √7600] / 6
        ≈ [100 ± 87.18] / 6.

    Two roots:

      x ≈ (100 + 87.18)/6 ≈ 31.20.
      x ≈ (100 − 87.18)/6 ≈ 2.14.

    So the firm breaks even at x ≈ 2.14 and x ≈ 31.20.

  (f) PROFITABLE RANGE:

    Profit is positive between the two break-even points:
    2.14 < x < 31.20.

    Outside this range, profit is negative.

  INTERPRETATION:

    The firm should produce about 16.7 units (round to 17), sell at
    p ≈ 120 − 3(16.7) ≈ 70 per unit, and earn maximum profit ≈ 633.

    The profitable range is roughly from 2.14 to 31.20 units below
    or above this range, the firm loses money.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. ECONOMIC INTERPRETATION OF MR = MC THE DEEPER MEANING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The MR = MC rule has a clean economic meaning that goes beyond the algebra.

  THE MARGIN-BY-MARGIN LOGIC:

    Think of the firm's production as a sequence of decisions, one unit
    at a time. For each potential unit, compare:

      • Revenue from that unit (MR).
      • Cost of that unit (MC).

    • If MR > MC, the unit is worth producing (adds profit).
    • If MR < MC, the unit is not worth producing (subtracts profit).
    • At MR = MC, the unit is exactly indifferent.

    The firm produces every unit for which MR ≥ MC and stops when
    MR = MC (for the last profitable unit).

  THE MARGINAL REVOLUTION:

    This is the essence of the "marginal revolution" in economics (Jevons,
    Menger, Walras, 1870s): economic value is determined at the margin,
    not by total quantities or by labor theory of value. The derivative
    is the mathematical expression of this insight.

  THE RELATIONSHIP TO SUPPLY CURVES:

    The firm's supply curve in perfect competition is its MC curve above
    average variable cost. The firm supplies at any price above MC
    because producing more would be profitable. This is the
    microfoundation of the supply curve, and it rests on the derivative.

  THE LIMITS OF THE RULE:

    • Boundary solutions: if the profit-maximizing x is at x = 0
      (shutdown) or at capacity, the interior MR = MC condition may
      not hold.

    • Discrete production: if x must be a whole number, MR = MC is only
      an approximation, and the firm must compare adjacent integers.

    • Kinked demand / discontinuities: if R or C is not differentiable
      everywhere, the derivative-based condition may need modification.

    • Multi-product firms: with multiple outputs, the rule generalizes
      to "marginal revenue per dollar of resource equals marginal cost
      per dollar" for each product.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. IMPORTANT ECONOMIC FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A summary of the key formulas:

  TOTAL FUNCTIONS:

    Cost:    C(x)         (total cost).
    Revenue: R(x)         (total revenue).
    Profit:  P(x) = R(x) − C(x)   (total profit).

  MARGINAL QUANTITIES:

    MC = C'(x)            (marginal cost).
    MR = R'(x)            (marginal revenue).
    MP = P'(x)            (marginal profit).
    MP = MR − MC          (profit identity).

  AVERAGE QUANTITIES:

    AC(x) = C(x)/x        (average cost).
    AR(x) = R(x)/x = p(x) (average revenue = price).
    AP(x) = P(x)/x        (average profit).

  OPTIMIZATION CONDITIONS:

    Profit maximum:           MR = MC  (and P'' < 0).
    Revenue maximum:          MR = 0   (and R'' < 0).
    Average cost minimum:     MC = AC  (and AC'' > 0).

  DEMAND AND ELASTICITY:

    Demand:                   p(x)       (inverse demand).
    Revenue:                  R(x) = x · p(x).
    Price elasticity:         E(p) = (p/x) · (dx/dp).
    Or in p(x) form:          E(x) = p / (x · p'(x)).

  BREAK-EVEN:

    R(x) = C(x)   (or P(x) = 0).

  MARGINAL REVENUE–ELASTICITY CONNECTION:

    MR = p · (1 + 1/E).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Confusing revenue with profit.
    Revenue R(x) is total income. Profit P(x) = R(x) − C(x) is net
    earnings. A firm can have high revenue and still lose money if
    costs are high. Always use P = R − C.

  MISTAKE 2: Thinking MR = MC maximizes revenue.
    MR = MC maximizes PROFIT (interior, concave case). Revenue is
    maximized when MR = 0. The profit-maximizing quantity is typically
    LOWER than the revenue-maximizing quantity, because costs force
    the firm to stop short.

  MISTAKE 3: Forgetting the cost function entirely.
    Profit is not revenue. Setting R'(x) = 0 (rather than P'(x) = 0)
    maximizes revenue, not profit. Always include cost.

  MISTAKE 4: Ignoring the feasible domain.
    Quantity is typically x ≥ 0. Demand may impose an upper bound.
    If the optimal x is negative or exceeds capacity, the true optimum
    is at a boundary (e.g., x = 0 or x = capacity).

  MISTAKE 5: Ignoring discrete quantities.
    Calculus treats x as continuous. If only whole units can be
    produced, the continuous optimum may not be feasible, and the firm
    must compare adjacent integers (e.g., x = 19 vs. x = 20 in the
    earlier example).

  MISTAKE 6: Forgetting the second-order condition.
    P'(x) = 0 is necessary but not sufficient for a maximum. Verify
    P''(x) < 0 (concave profit) or check boundary behaviour. In
    unusual models, P'(x) = 0 could be a minimum or inflection.

  MISTAKE 7: Confusing average cost and marginal cost.
    AC(x) = C(x)/x is the cost per unit. MC = C'(x) is the derivative
    (cost of the next unit). They are different functions, and they
    coincide only at the minimum of AC.

  MISTAKE 8: Forgetting that fixed cost doesn't affect marginal decisions.
    Since fixed cost is constant, its derivative is zero. Fixed cost
    affects break-even but not the MR = MC or MC = AC conditions.
    (In the long run, fixed costs become variable, so they do affect
    long-run decisions.)

  MISTAKE 9: Using average quantities where marginal quantities are needed.
    Profit maximization is governed by MARGINAL revenue and MARGINAL
    cost, not average. A firm that maximizes revenue per unit (price)
    or profit per unit (average profit) is not necessarily maximizing
    total profit.

  MISTAKE 10: Assuming the profit-maximizing quantity is unique.
    If the profit function has multiple local maxima (non-concave),
    several candidates may exist. Compare all critical points and
    endpoints to find the global maximum.

  MISTAKE 11: Misapplying the elasticity interpretation.
    Demand is elastic when |E| > 1; raising price REDUCES revenue in
    this case (the quantity drop dominates). Demand is inelastic when
    |E| < 1; raising price INCREASES revenue. The direction of the
    revenue response depends on the elasticity, not on the direction
    of the price change alone.

  MISTAKE 12: Forgetting to check break-even boundaries.
    The profit-maximizing quantity may be inside the profitable range
    (between the break-even points) or outside it (if the maximum
    profit is negative, the firm should not produce at all). Always
    compute break-even points and check feasibility.

  MISTAKE 13: Confusing the objectives of revenue maximization and
    profit maximization.

    Revenue maximization: set MR = 0.
    Profit maximization: set MR = MC.

    These produce different quantities (typically revenue-max > profit-max).
    Identify the objective before optimizing.

  MISTAKE 14: Forgetting to interpret the result.
    A complete answer states the optimal quantity, the corresponding
    price (if applicable), the maximum value (profit, revenue, etc.),
    the units, and the economic interpretation. Reporting only a bare
    number is incomplete.

  MISTAKE 15: Assuming linear demand when it isn't.
    Many problems use linear demand p(x) = a − bx for simplicity, but
    real demand may be nonlinear (isoelastic, exponential, etc.). Do
    not assume linearity unless stated; use the given demand function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE ECONOMIC FUNCTIONS
    Cost:     C(x)        (total cost).
    Revenue:  R(x) = x·p(x) (total revenue).
    Profit:   P(x) = R(x) − C(x) (total profit).

  THE MARGINAL QUANTITIES
    MC = C'(x)  (marginal cost).
    MR = R'(x)  (marginal revenue).
    MP = P'(x) = MR − MC  (marginal profit).

  THE AVERAGE QUANTITIES
    AC = C(x)/x  (average cost).
    AR = R(x)/x = p(x)  (average revenue = price).

  THE OPTIMIZATION CONDITIONS
    Profit max:       MR = MC  (and P'' < 0).
    Revenue max:      MR = 0   (and R'' < 0).
    AC min:           MC = AC  (and AC'' > 0).

  THE DECISION RULES
    P'(x) > 0  ⇒  profit increasing produce more.
    P'(x) < 0  ⇒  profit decreasing produce less.
    P'(x) = 0  ⇒  candidate extremum verify.

  THE KEY IDENTITIES
    P(x) = R(x) − C(x).
    P'(x) = R'(x) − C'(x), i.e., MP = MR − MC.
    MR = p · (1 + 1/E) (elasticity connection).

  THE ELASTICITY DEFINITIONS
    E(p) = (p/x) · (dx/dp).
    E(x) = p / (x · p'(x)).
    |E| > 1: elastic.  |E| < 1: inelastic.  |E| = 1: unit elastic.
    Revenue max where |E| = 1 (i.e., MR = 0).

  BREAK-EVEN
    R(x) = C(x)  (equivalently P(x) = 0).
    0, 1, or 2 (or more) positive solutions depending on the model.

  THE DECOMPOSITION
    C(x) = Fixed Cost + Variable Cost.
    MC depends only on the variable cost (fixed cost differentiates to 0).

  THE SECOND DERIVATIVES
    C''(x) > 0: MC increasing (diminishing returns).
    R''(x) < 0: MR decreasing (downward-sloping demand).
    P''(x) < 0: concave profit → maximum at critical point.

  WORKED EXAMPLES (summary)
    C(x) = 500 + 20x + 0.05x²: MC = 20 + 0.1x.
    R(x) = 100x − 2x²: MR = 100 − 4x; revenue max at x = 25.
    P(x) = 80x − 2.05x² − 500: P'(x) = 80 − 4.1x; profit max at x ≈ 19.5.
    C(x) = 1000 + 10x + 0.1x²: AC = 1000/x + 10 + 0.1x; AC min at x = 100.
    R = 100x, C = 500 + 50x: break-even at x = 10.
    p(x) = 100 − 2x, C(x) = 200 + 20x: profit max at x ≈ 16.7.

  COMMON ERRORS
    Confusing revenue and profit (revenue ≠ profit).
    Forgetting the cost function entirely.
    Thinking MR = MC maximizes revenue (it maximizes profit).
    Ignoring feasible domain, discrete units, second-order condition.
    Confusing average and marginal quantities.
    Confusing revenue-max (MR = 0) with profit-max (MR = MC).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The applications of derivatives in economics form a coherent framework:
  the economic function → the derivative (marginal quantity) → the
  decision. This is marginal analysis, and it is the core of microeconomic
  decision-making.

The five operational truths:

  1. The derivative is the marginal quantity.
       In economics, the derivative of a total function has a name:
       marginal. Marginal cost MC = C'(x) is the cost of the next unit.
       Marginal revenue MR = R'(x) is the revenue from the next unit.
       Marginal profit MP = P'(x) = MR − MC is the profit from the
       next unit. The 'marginal' concept is what makes the derivative
       economically meaningful.

  2. Profit is maximized where marginal revenue equals marginal cost.
       The condition MR = MC is the interior profit-maximizing rule,
       valid under differentiability and concavity. Its intuition is
       marginal: keep producing as long as the next unit brings in more
       than it costs. The second-order condition P'' < 0 ensures a
       maximum, not a minimum.

  3. Different objectives yield different conditions.
       Profit max: MR = MC.
       Revenue max: MR = 0.
       Average cost min: MC = AC.
       These are three distinct optimization problems, and each has its
       own first-order condition. Identify the objective before you
       optimize. Confusing them is a common source of errors.

  4. Second derivatives govern curvature and confirm extrema.
       C''(x) tells you whether marginal cost is rising (diminishing
       returns) or falling (economies of scale). R''(x) tells you the
       same for marginal revenue. P''(x) < 0 confirms that a critical
       point of the profit function is a maximum. In typical models,
       concavity is automatic, but in general it must be verified.

  5. The elasticity of demand connects price to quantity and revenue.
       Elasticity E = (p/x)·(dx/dp) measures the responsiveness of
       demand to price. It determines whether a price change raises or
       lowers revenue (elastic vs. inelastic), and it links marginal
       revenue to price via MR = p·(1 + 1/E). Unit elasticity
       (E = −1) coincides with revenue maximization (MR = 0).

The connection to the rest of calculus:

  The chain of implications is:

    Differentiation  →  marginal quantities (MC, MR, MP).
    First-order condition  →  extremum candidates (MR = MC, MR = 0,
                              MC = AC).
    Second-order condition  →  verification (P'' < 0, R'' < 0, AC'' > 0).
    Interpretation  →  economic decision (produce x*, price p(x*), profit
                       P(x*)).

  The topic connects to:

    • Differentiation rules: the machinery to compute derivatives of
      polynomial, rational, exponential, and logarithmic economic
      functions.

    • Extreme value theory: the closed-interval method applies when x
      is restricted to a closed interval (e.g., [0, capacity]).

    • Concavity and the Second Derivative Test: the theoretical
      foundation for verifying maxima.

    • Elasticity: the derivative-based measure of demand responsiveness,
      central to pricing theory.

    • Real-world optimization: every pricing, production, and cost
      decision in business is an instance of the marginal framework.

  The single most important formula:
    P(x) = R(x) − C(x).
    P'(x) = MR − MC.
    Profit maximum: MR = MC (with P'' < 0).
    Revenue maximum: MR = 0 (with R'' < 0).
    Average cost minimum: MC = AC (with AC'' > 0).

  The single most important discipline:
    Identify the objective (profit, revenue, or average cost). Express
    it in terms of x. Differentiate. Set the derivative to zero. Solve.
    Verify with the second derivative. Check feasibility (domain,
    integers, break-even). Interpret the result in economic terms with
    units. Every economic optimization problem reduces to this sequence,
    and every common error is a failure to follow it.
  `,
  examples: [
    "Marginal cost: C(x) = 500 + 20x + 0.05x² → MC = C'(x) = 20 + 0.1x; at x = 100, MC = 30",
    "Fixed vs. variable cost: C(x) = 500 + 20x + 0.05x²; fixed cost = 500, variable cost = 20x + 0.05x²; MC depends only on variable cost",
    "Revenue function: p(x) = 100 − 2x → R(x) = x·p(x) = 100x − 2x²",
    "Marginal revenue: R(x) = 100x − 2x² → MR = R'(x) = 100 − 4x; at x = 10, MR = 60",
    "Profit function: R(x) = 100x − 2x², C(x) = 500 + 20x + 0.05x² → P(x) = 80x − 2.05x² − 500",
    "Marginal profit: P(x) = 80x − 2.05x² − 500 → P'(x) = 80 − 4.1x = MR − MC",
    "Profit maximization: MR = MC → 100 − 4x = 20 + 0.1x → 80 = 4.1x → x ≈ 19.512",
    "Verify profit max: P''(x) = −4.1 < 0 → concave down → maximum confirmed",
    "Revenue maximization: R'(x) = 100 − 4x = 0 → x = 25; R(25) = 1250; p(25) = 50",
    "Average cost: C(x) = 1000 + 10x + 0.1x² → AC(x) = 1000/x + 10 + 0.1x",
    "Minimize AC: AC'(x) = −1000/x² + 0.1 = 0 → x² = 10000 → x = 100; MC(100) = AC(100) = 30",
    "MC = AC at AC minimum: proof by quotient rule; AC'(x) = 0 ↔ C'(x)·x = C(x) ↔ MC = AC",
    "Demand function: p(x) = 100 − 2x; p'(x) = −2 (constant rate of price decrease)",
    "Revenue and demand: R(x) = x·p(x) = 100x − 2x² (concave quadratic)",
    "Break-even: R = 100x, C = 500 + 50x → 100x = 500 + 50x → x = 10; R(10) = C(10) = 1000",
    "Quadratic break-even: P(x) = 80x − 2.05x² − 500 = 0 → two roots x ≈ 7.81 and x ≈ 31.21; profitable between them",
    "Elasticity: E(p) = (p/x)·(dx/dp); for p(x) = 100 − 2x, E(x) = p/(x·p'(x)) = (100−2x)/(−2x); unit elastic at x = 25",
    "Elasticity interpretation: |E| > 1 elastic (lower price raises revenue); |E| < 1 inelastic (raise price raises revenue); |E| = 1 revenue max",
    "MR–elasticity connection: MR = p·(1 + 1/E); unit elastic (E = −1) ⇒ MR = 0",
    "Second derivatives: C''(x) > 0 (MC increasing, diminishing returns); R''(x) < 0 (MR decreasing); P''(x) < 0 (concave profit → max)",
    "Concavity and uniqueness: P''(x) < 0 for all x ⇒ any critical point of P is the unique global maximum",
    "Decision rules: P'(x) > 0 ⇒ produce more; P'(x) < 0 ⇒ produce less; P'(x) = 0 ⇒ candidate optimum",
    "Marginal–average connection: at interior extremum of average A(x) = Q(x)/x, we have Q'(x) = A(x); special cases MC = AC, MR = AR",
    "Complete example: p(x) = 120 − 3x, C(x) = 200 + 20x → R(x) = 120x − 3x², P(x) = 100x − 3x² − 200; P'(x) = 100 − 6x = 0 → x ≈ 16.667; P''(x) = −6 < 0 → max; P(16.667) ≈ 633",
    "Discrete interpretation: continuous optimum x ≈ 16.667 → compare x = 16 (P = 632) and x = 17 (P = 633); whole-number optimum is x = 17",
    "Profit-max vs revenue-max: profit-max at x ≈ 19.5 < revenue-max at x = 25 (costs force profit-max below revenue-max)",
    "Economic meaning of MR = MC: marginal benefit = marginal cost; keep producing while MR > MC, stop when equal; beyond MR < MC, produces losses",
    "Perfect competition: price constant p; MR = p; profit-max at p = MC; average revenue = price",
    "Downward-sloping demand: p'(x) < 0; MR < p; the gap (p − MR) reflects the revenue lost on existing units when price drops",
    "Common error: confusing revenue and profit high revenue with high cost can still be a loss",
    "Common error: thinking MR = MC maximizes revenue it maximizes profit; revenue max is MR = 0",
    "Common error: setting R'(x) = 0 when the problem asks for profit max must use P'(x) = 0",
    "Common error: ignoring discrete units continuous optimum may not be a whole number; compare adjacent integers",
    "Common error: forgetting second-order condition P'' < 0 must hold for a maximum",
    "Common error: confusing MC and AC MC = C'(x) vs AC = C(x)/x; they coincide only at AC minimum",
    "Common error: ignoring the feasible domain x ≥ 0; demand may impose an upper bound",
    "Common error: forgetting fixed costs are irrelevant to MC but relevant to break-even",
    "The Big Idea: economic function → derivative (marginal quantity) → decision; profit max MR = MC, revenue max MR = 0, AC min MC = AC; second derivatives confirm curvature; elasticity connects price, quantity, and revenue",
  ],
};

export default topic;