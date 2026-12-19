// filename: laws-of-growth-and-decay.ts

const topic = {
  id: "laws-of-growth-and-decay",
  title: "Laws of Growth and Decay A Calculus Perspective",
  summary:
    "The differential equation dP/dt = kP the rate of change of a quantity is proportional to the amount present with solution P(t) = P₀e^(kt). This treatment develops the physical meaning of the proportionality, the separation-of-variables derivation, the growth (k > 0) and decay (k < 0) regimes, the doubling-time and half-life formulas t = (ln 2)/|k|, worked examples (population growth, bacterial growth, radioactive decay, carbon-14 dating, continuous compound interest, Newton's law of cooling), the general solution with initial conditions, the graphs of growth and decay, and the connection to exponential functions, inverse functions (logarithms), and separable differential equations.",
  details: `
The Laws of Growth and Decay describe how a quantity changes over time when its rate of change is proportional to the amount currently present. This is one of the most important applications of exponential functions and differential equations in calculus, and it models phenomena as diverse as population growth, radioactive decay, compound interest, and Newton's law of cooling.

The one-sentence idea:

  When the rate of change of a quantity is proportional to the amount
  present, dP/dt = kP, the quantity grows or decays exponentially:
  P(t) = P₀ e^(kt).

The one-formula summary:

  DIFFERENTIAL EQUATION:   dP/dt = kP.
  GENERAL SOLUTION:        P(t) = P₀ e^(kt),   P₀ = P(0).
  GROWTH (k > 0):          P(t) = P₀ e^(kt)   increasing, unbounded.
  DECAY  (k < 0):          P(t) = P₀ e^(−|k|t)   decreasing, approaches 0.
  DOUBLING TIME:           t_double = (ln 2) / k    (k > 0).
  HALF-LIFE:               t_half   = (ln 2) / |k|  (k < 0).
  GROWTH RATE:             P′(t) = k P(t).

  Standard forms:
    P(t) = P₀ e^(kt),    k > 0 for growth,  k < 0 for decay.
    P(t) = P₀ e^(−kt),   k > 0 (decay, with the minus sign explicit).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE FUNDAMENTAL LAW dP/dt = kP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The basic law of growth and decay is the differential equation:

  dP/dt = k P,

where:

  P = quantity at time t.
  dP/dt = rate of change of the quantity with respect to time.
  k = constant of proportionality (the "rate constant").
  t = time.

  IN WORDS:

    "The rate of change is proportional to the amount currently present."

  THE PROPORTIONALITY SYMBOL:

    dP/dt ∝ P   (read: "dP/dt is proportional to P").

    The symbol ∝ means "is proportional to." The proportionality factor is
    the constant k, giving dP/dt = kP.

  WHY THIS MODELS SO MANY PHENOMENA:

    For growth: the more of something you have, the more it can produce
    new copies of itself. A larger population produces more offspring;
    a larger bacterial colony reproduces faster; a larger investment earns
    more interest.

    For decay: the more of something you have, the more is available to
    decay. A larger radioactive sample has more atoms that can decay; a
    hotter object has more energy to lose per unit time.

    In both cases, the "per-unit" rate is fixed, and the absolute rate
    scales with the amount present.

  THE SIGN OF k:

    k > 0: the rate has the same sign as P the quantity grows.
    k < 0: the rate has the opposite sign the quantity decays.
    k = 0: the quantity is constant (no change).

    The notation "k < 0" is often reparametrised as P(t) = P₀ e^(−kt)
    with k > 0, making the decay rate k positive and the negative sign
    explicit. Both forms are standard.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SEPARATION-OF-VARIABLES DERIVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The differential equation dP/dt = kP can be solved by separating the variables.

  STEP 1 WRITE THE EQUATION:

    dP/dt = k P.

  STEP 2 SEPARATE VARIABLES (put all P's on the left, all t's on the right):

    (1/P) dP = k dt.

    (This step is valid for P ≠ 0. Since P₀ > 0 for the initial condition
    and the function never crosses zero, this is valid throughout the
    domain of interest.)

  STEP 3 INTEGRATE BOTH SIDES:

    ∫ (1/P) dP = ∫ k dt.

    Left side: ∫ (1/P) dP = ln|P| + C₁ (antiderivative of 1/P is ln|P|).
    Right side: ∫ k dt = kt + C₂ (k is constant).

    So:

      ln|P| = kt + C,

    where C = C₂ − C₁ is a combined constant of integration.

  STEP 4 EXPONENTIATE BOTH SIDES:

    e^(ln|P|) = e^(kt + C)
    |P| = e^C · e^(kt).

    Let A = e^C (a positive constant, since e^C > 0 for real C):

      |P| = A e^(kt).

    Since P is positive in growth/decay applications (a physical quantity
    that stays positive), we can drop the absolute value:

      P(t) = A e^(kt).

  STEP 5 DETERMINE THE CONSTANT FROM THE INITIAL CONDITION:

    Evaluate at t = 0:

      P(0) = A e^(k·0) = A · e⁰ = A · 1 = A.

    So A = P(0) = P₀ (the initial amount).

  THE GENERAL SOLUTION:

    P(t) = P₀ e^(kt),

    where P₀ is the initial value (at t = 0), k is the proportionality
    constant, and t is time.

  STRUCTURAL NOTES:

    • The constant of integration (e^C = A) becomes the initial amount P₀.
    • The e^(kt) factor is the "growth/decay factor" it is 1 at t = 0
      (no change at the initial moment) and grows or shrinks with time.
    • The derivation uses the natural logarithm and exponential, which is
      why the natural base e appears in every growth/decay model not
      as an arbitrary choice but as a consequence of the integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. EXPONENTIAL GROWTH k > 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When k > 0, the differential equation dP/dt = kP has the solution:

  P(t) = P₀ e^(kt).

  PROPERTIES:

    • P₀ > 0 (the initial amount assumed positive).
    • e^(kt) > 1 for t > 0 (since k > 0).
    • P(t) > P₀ for all t > 0 the quantity is increasing.
    • As t → ∞, P(t) → ∞ the growth is unbounded (in the ideal model).
    • P′ (t) = kP(t) > 0 the rate is positive and itself growing.

  WHY IT'S CALLED "EXPONENTIAL":

    The variable t appears in the exponent. The rate of growth is itself
    growing (since P′ = kP, and P is growing). This is fundamentally
    different from linear growth, where the rate is constant.

  COMPARISON WITH LINEAR GROWTH:

    Linear growth:  P(t) = P₀ + kt.
      Rate P′ = k constant.
      The amount added per unit time is fixed.

    Exponential growth: P(t) = P₀ e^(kt).
      Rate P′ = kP proportional to the current amount.
      The amount added per unit time grows with the amount present.

  EXAMPLE Population growth:

    P₀ = 100 (initial population).
    k = 0.2 per year.
    P(t) = 100 e^(0.2t).

    P(0) = 100.
    P(1) = 100 e^(0.2) ≈ 100 · 1.221 ≈ 122.1.
    P(5) = 100 e^(1.0) ≈ 100 · 2.718 ≈ 271.8.
    P(10) = 100 e^(2.0) ≈ 100 · 7.389 ≈ 738.9.

    The population grows slowly at first and then explosively the
    "hockey stick" curve characteristic of exponential growth.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EXPONENTIAL DECAY k < 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When k < 0, the differential equation dP/dt = kP has the solution:

  P(t) = P₀ e^(kt),

with k negative. Equivalently, writing k = −|k|:

  P(t) = P₀ e^(−|k|t).

  THE TWO STANDARD NOTATIONS:

    FORM 1 (k < 0):   P(t) = P₀ e^(kt),   with k < 0.
    FORM 2 (k > 0):   P(t) = P₀ e^(−kt),  with k > 0.

    These are the same model the sign is absorbed differently. In Form 2
    the negative sign is explicit, making it clear that the quantity decays.

  PROPERTIES:

    • P₀ > 0.
    • 0 < e^(kt) < 1 for t > 0 (since k < 0).
    • 0 < P(t) < P₀ for t > 0 the quantity is decreasing.
    • As t → ∞, P(t) → 0⁺ the quantity approaches zero but never reaches
      it (in the ideal model).
    • P′(t) = kP(t) < 0 the rate is negative and itself shrinking toward 0.

  THE HORIZONTAL ASYMPTOTE:

    y = 0 is a horizontal asymptote of the decay curve. The graph approaches
    the t-axis from above but never crosses it. This is consistent with
    "the quantity approaches zero but never becomes negative."

  EXAMPLE Radioactive decay:

    P₀ = 500 (initial amount).
    k = −0.1 per year.
    P(t) = 500 e^(−0.1t).

    P(0) = 500.
    P(5) = 500 e^(−0.5) ≈ 500 · 0.6065 ≈ 303.3.
    P(10) = 500 e^(−1.0) ≈ 500 · 0.3679 ≈ 184.0.
    P(20) = 500 e^(−2.0) ≈ 500 · 0.1353 ≈ 67.7.

    The quantity shrinks quickly at first, then more slowly but never
    stops shrinking completely.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. GROWTH RATE AND DECAY RATE MEANING OF k
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The constant k is the *per-unit* rate of growth or decay. Its magnitude measures how fast the quantity changes relative to its current size.

  GROWTH RATE (k > 0):

    P(t) = P₀ e^(kt).

    • P′(t) = kP(t) the rate is k times the current amount.
    • Larger k → faster growth (for the same P₀).
    • k has units of 1/time (e.g., per year, per hour).
    • k is often written as a percentage: k = 0.05 per year means
      "5% continuous growth per year."

  DECAY RATE (k < 0 or decay form with k > 0):

    P(t) = P₀ e^(−kt),   k > 0.

    • P′(t) = −kP(t) the rate is k times the current amount, negative.
    • Larger k → faster decay (for the same P₀).
    • k has units of 1/time.

  COMPARING TWO MODELS:

    P₁(t) = 100 e^(0.1t)  and  P₂(t) = 100 e^(0.5t):

    Both start at 100. Both grow. But P₂ grows faster because 0.5 > 0.1.
    At t = 1:
      P₁(1) = 100 e^(0.1) ≈ 110.5.
      P₂(1) = 100 e^(0.5) ≈ 164.9.
    At t = 10:
      P₁(10) = 100 e^(1.0) ≈ 271.8.
      P₂(10) = 100 e^(5.0) ≈ 14,841.
    The small difference in k becomes a massive difference in P over time
    the hallmark of exponential sensitivity to the rate constant.

  THE RELATIVE RATE:

    P′(t)/P(t) = k.

    In words: the *relative* rate of change (fractional growth rate) is
    constant and equal to k. This is the defining property of the
    exponential model the *absolute* rate grows, but the *fractional*
    rate stays fixed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. DOUBLING TIME GROWTH FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The *doubling time* is the time required for a growing quantity to reach twice its initial value.

  DERIVATION:

    Set P(t) = 2 P₀ in the growth model P(t) = P₀ e^(kt):

      2 P₀ = P₀ e^(kt)
      2 = e^(kt)
      ln 2 = kt
      t = (ln 2) / k.

  THE FORMULA:

    t_double = (ln 2) / k,   for k > 0.

  KEY PROPERTIES:

    • Independent of P₀ the doubling time depends only on k.
    • Independent of the current amount the time to go from 100 to 200
      equals the time to go from 10,000 to 20,000.
    • This is the signature property of exponential growth: the *relative*
      growth rate is constant, so every doubling takes the same time.

  WORKED EXAMPLE:

    k = 0.2 per year.
    t_double = ln 2 / 0.2 ≈ 0.693 / 0.2 = 3.47 years.

    A population with k = 0.2/year doubles every ~3.47 years, regardless
    of its size.

  NUMERICAL CHECK:

    Starting at P₀ = 100, with k = 0.2:
      P(3.47) = 100 e^(0.2 · 3.47) ≈ 100 · e^(0.693) ≈ 100 · 2 ≈ 200. ✓

  RELATION TO OTHER BASES:

    If P(t) = P₀ · 2^(t/T) for some doubling time T, then:
      P(t) = P₀ · e^(t ln 2 / T) = P₀ e^(kt),   with k = ln 2 / T.
    So the base-e form and the "doubling every T years" form are the same
    function the parameterisations are equivalent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. HALF-LIFE DECAY FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The *half-life* is the time required for a decaying quantity to reduce to half its initial value.

  DERIVATION:

    Set P(t) = P₀/2 in the decay model P(t) = P₀ e^(−kt) (with k > 0):

      P₀/2 = P₀ e^(−kt)
      1/2 = e^(−kt)
      ln(1/2) = −kt
      −ln 2 = −kt
      t = (ln 2)/k.

  THE FORMULA:

    t_half = (ln 2)/|k|.

  (For the decay model in the form P = P₀ e^(−kt) with k > 0, this is
  (ln 2)/k. For the form P = P₀ e^(kt) with k < 0, this is (ln 2)/(−k) =
  (ln 2)/|k|.)

  KEY PROPERTIES:

    • Independent of P₀.
    • Independent of the current amount the time to go from 100 g to 50 g
      equals the time to go from 4 g to 2 g.
    • *This is why half-life is used in radioactivity and nuclear physics*
      it is a constant, material-specific property.

  WORKED EXAMPLE:

    k = 0.05 per year (decay model: P(t) = P₀ e^(−0.05t)).
    t_half = ln 2 / 0.05 ≈ 0.693 / 0.05 ≈ 13.86 years.

  NUMERICAL CHECK:

    Starting at P₀ = 500, with k = 0.05/year:
      P(13.86) = 500 e^(−0.05 · 13.86) = 500 e^(−0.693) ≈ 500 · 0.5 = 250. ✓

  CARBON-14 EXAMPLE:

    Carbon-14 has a half-life of about 5730 years. The decay constant is:

      k = ln 2 / 5730 ≈ 1.21 × 10⁻⁴ per year.

    So P(t) = P₀ e^(−1.21×10⁻⁴ t). This is the basis for radiocarbon dating:
    measuring the residual carbon-14 in an organic sample tells us its age.

  RELATION TO OTHER BASES:

    If P(t) = P₀ · (1/2)^(t/T) for half-life T, then:
      P(t) = P₀ e^(−t ln 2 / T) = P₀ e^(−kt),   with k = ln 2 / T.
    So the "halving every T years" form and the base-e form are the same
    function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE POPULATION GROWTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a city's population is 100,000 and grows continuously at 3% per year. (a) Write the model. (b) Find the population in 10 years. (c) Find the doubling time.

  Step 1 Model.

    P₀ = 100,000.  k = 0.03 per year.

    P(t) = 100,000 e^(0.03t).

  Step 2 Population after 10 years.

    P(10) = 100,000 e^(0.3) ≈ 100,000 · 1.3499 ≈ 134,986.

    So after 10 years, the population is about 135,000.

  Step 3 Doubling time.

    t_double = ln 2 / 0.03 ≈ 0.693 / 0.03 ≈ 23.1 years.

    The city's population doubles roughly every 23 years.

  INTERPRETATION:

    "3% per year continuous growth" means the rate of growth is 3% of the
    current population per year a rate that grows as the population
    grows. After 10 years the growth rate is 0.03 · 134,986 ≈ 4,050 people
    per year, much larger than the 3,000/year it was at the start.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE BACTERIAL GROWTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a bacterial colony starts with 1,000 bacteria and doubles every 30 minutes. How many bacteria are there after 3 hours?

  Step 1 Determine k from the doubling time.

    T_double = 30 minutes = 0.5 hours.
    k = ln 2 / T_double = ln 2 / 0.5 = 2 ln 2 ≈ 1.386 per hour.

  Step 2 Model.

    P(t) = 1000 e^(1.386 t).

  Step 3 Population after 3 hours.

    t = 3 hours.
    P(3) = 1000 e^(1.386 · 3) = 1000 e^(4.159) ≈ 1000 · 64.0 ≈ 64,000.

  Result: about 64,000 bacteria after 3 hours.

  ALTERNATIVE SOLUTION (using doubling directly):

    3 hours = 6 half-hour intervals.
    Each interval doubles the population:
    P(3 hours) = 1000 · 2^6 = 1000 · 64 = 64,000. ✓

  The two methods agree as they must. The doubling-time method is
  simpler when the time interval is an exact multiple of the doubling
  time; the exponential method works for any time interval.

  STRUCTURAL OBSERVATION:

    The bacterial growth example illustrates the *explosive* nature of
    exponential growth: 1,000 → 64,000 in just 3 hours (a factor of 64),
    and each additional 30 minutes doubles the population again. In
    real bacterial cultures, this growth eventually slows as nutrients
    run out but the *ideal* exponential model captures the early phase
    accurately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE RADIOACTIVE DECAY AND CARBON DATING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: carbon-14 has a half-life of 5,730 years. A fossil has 30% of the original carbon-14 remaining. How old is the fossil?

  Step 1 Determine k.

    k = ln 2 / 5730 ≈ 0.693 / 5730 ≈ 1.21 × 10⁻⁴ per year.

  Step 2 Model.

    P(t) = P₀ e^(−kt)   with k ≈ 1.21 × 10⁻⁴.

  Step 3 Solve for t when P(t) = 0.30 P₀.

    0.30 P₀ = P₀ e^(−kt)
    0.30 = e^(−kt)
    ln(0.30) = −kt
    −1.204 = −k t
    t = 1.204 / k = 1.204 / (1.21 × 10⁻⁴) ≈ 9,950 years.

  Result: the fossil is about 9,950 years old.

  THE GENERAL CARBON-DATING FORMULA:

    t = −ln(remaining fraction) / k = −ln(P(t)/P₀) · (T_half / ln 2).

    This can be rearranged:

      t = T_half · log₂(P₀ / P(t)).

    In words: the age is the half-life times the base-2 logarithm of the
    ratio (initial activity / current activity). This is the operational
    form of radiocarbon dating.

  STRUCTURAL OBSERVATIONS:

    • The fossil has lost 70% of its carbon-14 enough to determine an
      age under 10,000 years. Beyond about 50,000 years, the residual
      carbon-14 is too low to measure reliably, and other isotopes
      (potassium-40, uranium-238) are used.
    • The mathematical model is *exact* for the decay process. The
      uncertainty in the age comes from measurement precision, not from
      the model.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE CONTINUOUS COMPOUND INTEREST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Continuous compound interest is the financial analogue of exponential growth, with the interest compounding infinitely often.

  THE MODEL:

    A(t) = P e^(rt),

    where:
      P = principal (initial amount).
      r = annual interest rate (as a decimal).
      t = time (in years).
      A(t) = amount at time t.

  DERIVATION FROM DISCRETE COMPOUNDING:

    If interest is compounded n times per year at annual rate r:

      A(t) = P (1 + r/n)^(nt).

    As n → ∞ (continuous compounding):

      A(t) = P · lim(n→∞) (1 + r/n)^(nt) = P · e^(rt).

    This is the definition of the constant e from compound interest.

  WORKED EXAMPLE:

    $1,000 invested at 5% continuous interest for 10 years:

      A(10) = 1000 e^(0.05 · 10) = 1000 e^(0.5) ≈ 1000 · 1.6487 ≈ $1,648.72.

    So the investment grows to about $1,648.72.

  COMPARE WITH ANNUAL COMPOUNDING:

    $1,000 at 5% compounded annually for 10 years:
      A = 1000 (1.05)^10 ≈ 1000 · 1.6289 ≈ $1,628.89.

    Continuous compounding gives $1,648.72 about $20 more over 10 years.
    The difference grows with larger rates and longer times.

  THE CONTINUOUS GROWTH RATE AS A COMPARISON TOOL:

    The "effective annual rate" of continuous compounding at rate r is
    e^r − 1. For r = 0.05: e^(0.05) − 1 ≈ 0.0513 about 5.13% effective.
    This is slightly higher than 5% nominal, because of continuous
    compounding.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. NEWTON'S LAW OF COOLING A VARIANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Newton's law of cooling describes how an object's temperature approaches ambient temperature. It is a variant of the growth/decay law.

  THE LAW:

    dT/dt = −k (T − T_env),

    where:
      T = current temperature.
      T_env = ambient temperature (constant).
      k > 0 = cooling constant.

  THE DIFFERENTIAL EQUATION IS NOT OF THE FORM dP/dt = kP it has an
  extra "shift" (T − T_env). But it reduces to the standard form via
  substitution:

    Let θ = T − T_env   (the "temperature excess" above ambient).

    Then dθ/dt = dT/dt = −k θ the standard decay equation!

    Solution: θ(t) = θ₀ e^(−kt).

    Therefore: T(t) = T_env + (T₀ − T_env) e^(−kt).

  THE MODEL:

    T(t) = T_env + (T₀ − T_env) e^(−kt).

  BEHAVIOUR:

    • T(0) = T₀ (initial temperature).
    • As t → ∞: T(t) → T_env (ambient temperature is the horizontal
      asymptote).
    • If T₀ > T_env, the object cools toward ambient.
    • If T₀ < T_env, the object warms toward ambient.
    • The rate of change is proportional to the temperature *difference*.

  WORKED EXAMPLE:

    A cup of coffee at 95°C is placed in a room at 20°C. After 5 minutes,
    the coffee cools to 70°C. Find the temperature after 15 minutes.

    Step 1 Find k.

      Using T(t) = T_env + (T₀ − T_env) e^(−kt):
      T(5) = 20 + (95 − 20) e^(−5k) = 20 + 75 e^(−5k).

      Set T(5) = 70:
        70 = 20 + 75 e^(−5k)
        50 = 75 e^(−5k)
        2/3 = e^(−5k)
        −5k = ln(2/3) ≈ −0.4055
        k ≈ 0.0811 per minute.

    Step 2 Find T(15).

      T(15) = 20 + 75 e^(−0.0811 · 15)
            = 20 + 75 e^(−1.2165)
            ≈ 20 + 75 · 0.2963
            ≈ 20 + 22.22
            ≈ 42.22°C.

    So after 15 minutes, the coffee is about 42°C.

  STRUCTURAL OBSERVATIONS:

    • Newton's law of cooling is a *shifted* exponential decay it is
      exponential decay of the temperature excess, not of the temperature.
    • The asymptote is T_env, not 0 the object approaches ambient
      temperature, not absolute zero.
    • The same mathematical technique (substitution to reduce to standard
      form) handles any "shifted exponential" the general pattern
      dP/dt = k(P − c) has solution P(t) = c + (P₀ − c) e^(kt).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE GRAPHS OF GROWTH AND DECAY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graphs of growth and decay have distinct shapes, both governed by the exponential function.

  GROWTH GRAPH P(t) = P₀ e^(kt), k > 0:

    • Starts at (0, P₀) the initial amount.
    • Strictly increasing.
    • Concave up (P″ = k² P > 0).
    • As t → ∞: P → ∞ (unbounded, exponential rise).
    • The graph looks nearly flat at first, then "takes off" the
      characteristic "J-shape" or "hockey stick."
    • The slope at (0, P₀) is kP₀ proportional to the initial amount
      and the rate constant.

  DECAY GRAPH P(t) = P₀ e^(−kt), k > 0:

    • Starts at (0, P₀).
    • Strictly decreasing.
    • Concave up (P″ = k² P > 0 the rate of decrease slows).
    • As t → ∞: P → 0⁺ (horizontal asymptote y = 0).
    • The graph drops quickly at first, then flattens toward the t-axis
      without crossing it the characteristic "L-shape" with a tail.
    • The slope at (0, P₀) is −kP₀.

  COMPARISON:

    Both graphs are concave up. The growth curve rises; the decay curve
    falls. Both are "exponential" in the sense that their rate of change
    is proportional to their current value. The growth curve looks like
    the decay curve reflected across the horizontal axis and shifted
    but this reflection would make a negative function, so the true
    relation is a reflection across the vertical axis combined with a
    sign change.

  THE HALF-LIFE ON THE DECAY GRAPH:

    Every half-life interval halves the vertical coordinate. On a linear
    plot, the graph "steps down" by a factor of 2 at each multiple of
    t_half. On a semi-log plot (log P vs. t), it becomes a straight line
    with slope −k.

  THE DOUBLING TIME ON THE GROWTH GRAPH:

    Every doubling-time interval doubles the vertical coordinate. On a
    linear plot, the graph "steps up" by a factor of 2 at each multiple
    of t_double. On a semi-log plot, it is a straight line with slope +k.

  THE SEMI-LOG PLOT:

    Taking the logarithm of P(t) = P₀ e^(kt) gives:

      ln P = ln P₀ + kt.

    This is a linear function of t with slope k and intercept ln P₀. The
    semi-log plot linearises exponential growth/decay a diagnostic tool
    for identifying exponential behaviour in data. If a plot of ln P vs. t
    is a straight line, the data is exponential; the slope gives k and the
    intercept gives ln P₀.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. GROWTH VS. DECAY STRUCTURAL COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  PROPERTY              GROWTH                 DECAY
  ─────────────────────────────────────────────────────────────────────
  Differential eq.      dP/dt = kP, k > 0      dP/dt = kP, k < 0
                                                 (or dP/dt = −kP, k > 0)
  General solution      P(t) = P₀ e^(kt)        P(t) = P₀ e^(−kt)
  Rate of change        Positive, growing       Negative, shrinking
  Long-term behaviour   P → ∞                   P → 0⁺ (asymptote)
  Concavity             Concave up              Concave up
  Monotonicity          Increasing              Decreasing
  Characteristic time   Doubling time           Half-life
                        t = (ln 2)/k             t = (ln 2)/k
  Initial-value role    P₀ = P(0)                P₀ = P(0)
  Sign of k             k > 0                   k < 0 (or −k with k > 0)
  Typical examples      Population, interest     Radioactivity, drug clearance
  Behaviour on semi-log Linear, slope k          Linear, slope −k
  (ln P vs t)

  THE ONE UNIFYING IDEA:

    Both growth and decay are instances of the same differential equation
    dP/dt = kP the only difference is the sign of k. The solution
    P(t) = P₀ e^(kt) works for both: k > 0 gives growth, k < 0 gives decay.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE GENERAL "SHIFTED" EXPONENTIAL MODEL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Many applications involve a quantity that approaches a *nonzero* asymptote (not 0). This generalises the growth/decay model to:

  dP/dt = k(P − c),

where c is the asymptote (the "equilibrium" value).

  SOLUTION:

    Let θ = P − c (the "excess above asymptote").
    Then dθ/dt = dP/dt = kθ.

    Solving: θ(t) = θ₀ e^(kt), θ₀ = P₀ − c.

    Therefore: P(t) = c + (P₀ − c) e^(kt).

  BEHAVIOUR:

    • P(0) = P₀.
    • As t → ∞: P(t) → c if k < 0 (approach asymptote), or P(t) → ∞
      if k > 0 (diverge away from asymptote).
    • The model approaches the asymptote c exponentially.

  APPLICATIONS:

    • NEWTON'S COOLING:  P = temperature, c = ambient temperature.
    • LOGISTIC GROWTH:  not quite this form (has a different nonlinearity),
      but the "carrying capacity" plays a similar role.
    • CHARGING A CAPACITOR:  voltage approaches the source voltage.
    • DRUG CONCENTRATION WITH A BACKGROUND LEVEL:  concentration approaches
      a baseline.

  THE NEWTON COOLING EXAMPLE (§12) IS THE ARCHETYPE the asymptote is the ambient temperature, and the temperature excess decays exponentially.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every growth/decay problem follows the same procedure.

  Step 1 Identify whether it is growth or decay.

    • "Growing at a rate proportional to the amount" → dP/dt = kP, k > 0.
    • "Decaying at a rate proportional to the amount" → dP/dt = −kP, k > 0.
    • "Cooling toward ambient temperature" → dT/dt = −k(T − T_env).

  Step 2 Identify the model.

    • Growth: P(t) = P₀ e^(kt).
    • Decay: P(t) = P₀ e^(−kt).
    • Shifted: P(t) = c + (P₀ − c) e^(±kt).

  Step 3 Determine the constants from the data.

    • P₀ = the initial value (at t = 0).
    • k = the rate constant, often determined from:
        - a doubling time: k = ln 2 / t_double.
        - a half-life: k = ln 2 / t_half.
        - two data points: solve P(t₁) = P₀ e^(k t₁) for k.
        - a stated rate: k = the stated continuous rate.

  Step 4 Answer the question.

    • Value at a given time: plug in t and evaluate.
    • Time to reach a given value: solve for t using logarithms.
    • Doubling time / half-life: use the formula.

  Step 5 Check the units and sign.

    • k has units of 1/time.
    • P has the same units as P₀.
    • t has units of time.
    • Growth → answer should be larger than P₀. Decay → answer should
      be smaller.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing growth and decay signs in k.
    k > 0 with dP/dt = kP gives growth. For decay, either k < 0 in the
    standard form, or write dP/dt = −kP with k > 0. Always check the sign.

  Mistake 2: Writing P(t) = P₀ e^(kt) for decay with k > 0.
    If k > 0, e^(kt) increases, so P(t) = P₀ e^(kt) grows. For decay, you
    need P(t) = P₀ e^(−kt) with k > 0, OR P(t) = P₀ e^(kt) with k < 0.

  Mistake 3: Using the discrete compounding formula for continuous.
    A = P(1 + r/n)^(nt) is for discrete compounding (n times per year).
    A = P e^(rt) is for continuous compounding. Mixing them gives wrong
    answers.

  Mistake 4: Using the doubling-time formula for decay.
    t_double = ln 2 / k only for growth (k > 0). For decay, use
    t_half = ln 2 / |k|. Using the doubling-time formula with a negative k
    gives a negative time nonsensical.

  Mistake 5: Using the half-life formula for growth.
    t_half = ln 2 / |k| only for decay. For growth, use t_double = ln 2 / k.

  Mistake 6: Forgetting that the half-life and doubling-time formulas
              depend only on |k|, not on P₀.
    The doubling time is *not* proportional to the initial population. It
    depends only on k. A population of 100 and a population of 10,000 with
    the same k double in the same time.

  Mistake 7: Forgetting the natural log in solving for t.
    To solve P₀ e^(kt) = C, take ln of both sides: ln(C/P₀) = kt, then
    t = ln(C/P₀) / k. Do not try to solve by algebra alone the exponential
    is not algebraically invertible.

  Mistake 8: Using log base 10 instead of natural log.
    The formula P(t) = P₀ e^(kt) uses the natural exponential e. Solving
    for t requires ln, not log₁₀. Using log₁₀ gives a factor-of-2.303 error.

  Mistake 9: Confusing the decay model P₀ e^(−kt) with P₀ e^(kt) for k < 0.
    Both give the same function, but the sign of k matters for interpreting
    whether k is "the decay rate" or "the growth rate (negative)." Be
    consistent.

  Mistake 10: Forgetting the ambient temperature in Newton's cooling.
    Newton's law of cooling gives T(t) = T_env + (T₀ − T_env) e^(−kt),
    not T₀ e^(−kt). The ambient temperature T_env is the asymptote, not
    zero. Forgetting this gives wrong answers.

  Mistake 11: Forgetting that the asymptote is T_env, not zero.
    In Newton's cooling, the object approaches ambient temperature, not
    absolute zero. The graph has a horizontal asymptote at T_env.

  Mistake 12: Treating the exponential model as valid indefinitely.
    In real systems, exponential growth eventually saturates (logistic
    growth), exponential decay eventually bottoms out (noise floor,
    minimum detectable concentration), and Newton's cooling loses accuracy
    as the object approaches ambient. The exponential model is a *local*
    approximation accurate for the regime where the proportionality holds.

  Mistake 13: Misinterpreting the rate k as a percentage.
    k = 0.05 is 5% *continuous* annual growth not 5% growth at the end
    of each year. The effective annual growth factor is e^(0.05) ≈ 1.0513,
    which is slightly more than 5% the difference is continuous vs.
    discrete compounding.

  Mistake 14: Using the wrong time units.
    If k is in per-year and t is in months, the units are inconsistent.
    Convert one to match the other: t = 12 months → t = 1 year.

  Mistake 15: Reporting the answer without units.
    The final answer should carry the units of P (e.g., "135,000 people"
    or "42°C") not just the numerical value.

  Mistake 16: Confusing the differential equation's proportionality
              constant with the discrete growth factor.
    The differential equation dP/dt = kP uses the *continuous* rate k.
    If you're told the population grows by 5% per year discretely, that's
    not k = 0.05 in the differential equation it's k = ln(1.05) ≈ 0.0488,
    because continuous compounding of 4.88% equals discrete 5% growth per
    year.

  Mistake 17: Assuming linear growth when the problem is exponential.
    "Grows by 3% per year" means exponential growth, not linear growth of
    3% of the initial amount. The growth is compound, not simple.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FUNDAMENTAL LAW:
    dP/dt = k P   ("rate is proportional to amount present").

  GENERAL SOLUTION:
    P(t) = P₀ e^(kt),   P₀ = P(0).

  GROWTH (k > 0):
    P(t) = P₀ e^(kt),   P increasing, P → ∞ as t → ∞.

  DECAY (k < 0 or explicit −k with k > 0):
    P(t) = P₀ e^(−kt),  P decreasing, P → 0⁺ as t → ∞.

  DOUBLING TIME:
    t_double = (ln 2) / k,   k > 0.

  HALF-LIFE:
    t_half = (ln 2) / |k|,   k ≠ 0.

  GROWTH RATE AT TIME t:
    P′(t) = k P(t).

  RELATIVE GROWTH RATE:
    P′(t) / P(t) = k  (constant).

  SOLVING FOR t:
    Given P(t) = C:   t = (1/k) ln(C / P₀).

  SHIFTED EXPONENTIAL (Newton's cooling):
    dP/dt = k(P − c)   →   P(t) = c + (P₀ − c) e^(kt).
    Newton's cooling:  T(t) = T_env + (T₀ − T_env) e^(−kt).

  CONTINUOUS COMPOUND INTEREST:
    A(t) = P e^(rt),   P = principal, r = annual rate.

  CARBON DATING:
    t = T_half · log₂(P₀ / P(t)),   or  t = −ln(P(t)/P₀) / k.

  STANDARD UNITS:
    k → 1/time (per year, per hour, per minute).
    P, P₀ → the quantity being modelled.
    t → time.

  STANDARD WORKED EXAMPLES:
    Population 100,000, k = 0.03/yr: P(10) ≈ 135,000; t_double ≈ 23.1 yr.
    Bacteria 1,000, doubling 30 min: k = ln 2 / 0.5 ≈ 1.386/hr; P(3 hr) ≈ 64,000.
    C-14 half-life 5730 yr; 30% remaining → age ≈ 9,950 yr.
    $1,000 at 5% continuous for 10 yr: $1,648.72.
    Coffee at 95°C, T_env 20°C, T(5 min) = 70°C → k ≈ 0.0811/min; T(15 min) ≈ 42°C.

  SEMI-LOG LINEARISATION:
    ln P = ln P₀ + kt  linear plot in (t, ln P); slope = k, intercept = ln P₀.

  GROWTH RATE COMPARISON:
    Larger |k| → faster growth/decay.
    For the same P₀, P₂(t) = P₀ e^(k₂ t) with k₂ > k₁ grows faster than
    P₁(t) = P₀ e^(k₁ t) for all t > 0.

  WHEN TO USE EACH FORM:
    - "Grows at rate r" → use P₀ e^(rt) directly (r = k).
    - "Doubles every T" → k = ln 2 / T; use P₀ e^(kt) or P₀ · 2^(t/T).
    - "Halves every T" → k = ln 2 / T; use P₀ e^(−kt) or P₀ · (1/2)^(t/T).
    - "Decreases by p% per year" → discrete growth factor 1 − p/100; continuous
      k = ln(1 − p/100) (negative).

  CONNECTIONS:
    • Exponential function (the solution of the ODE).
    • Logarithm (needed to solve for t).
    • Separation of variables (the derivation).
    • Differential equations (the ODE form).
    • Semi-log plots (the graphical check for exponential behaviour).
    • Logistic growth (the "saturated" version, for later study).
    • Newton's cooling (a shifted exponential).
    • Compound interest (the financial interpretation).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The laws of growth and decay describe any quantity whose rate of change
  is proportional to its current amount: dP/dt = kP. The solution is
  P(t) = P₀ e^(kt), where k > 0 gives growth and k < 0 gives decay. The
  characteristic timescales are the doubling time (for growth) and the
  half-life (for decay), both given by (ln 2)/|k|.

The five operational truths:

  1. The differential equation is the law; the exponential is its solution.
       dP/dt = kP is the *statement* of the law. P(t) = P₀ e^(kt) is the
       *consequence* the unique function whose derivative is k times
       itself. Every property of exponential growth/decay (self-similarity,
       doubling time, half-life, semi-log linearity) follows from this
       differential equation.

  2. The sign of k determines growth versus decay.
       k > 0: growth. k < 0: decay. There is no deeper distinction
       growth and decay are the same phenomenon, viewed with opposite signs
       of the rate constant.

  3. Doubling time and half-life depend only on |k|.
       t_double = (ln 2)/k for growth; t_half = (ln 2)/|k| for decay.
       Neither depends on P₀ this is the defining characteristic of
       exponential behaviour: constant *proportional* growth/decay, not
       constant absolute growth/decay.

  4. The natural logarithm is the tool for solving for time.
       Given a value, to find the time: t = (1/k) ln(P(t)/P₀). The ln
       "undoes" the exponential which is why ln x is the inverse of eˣ
       and why growth/decay problems are inseparable from logarithmic
       functions.

  5. The exponential model is universal but local.
       The differential equation dP/dt = kP appears in every field where
       rates are proportional to amounts: population biology, nuclear
       physics, finance, pharmacology, thermodynamics. But the model
       assumes the proportionality holds exactly in real systems, it
       holds *locally* (for a certain range), and the model breaks down
       at extremes (saturation, depletion, noise floor). The exponential
       model is the *local approximation* to any such phenomenon, and its
       accuracy depends on how well the proportionality condition is met.

The connection to the rest of calculus:

  The laws of growth and decay bring together:

    • Exponential functions: the solution is P(t) = P₀ e^(kt).
    • Differential equations: the ODE dP/dt = kP is a separable first-order
      ODE the simplest nontrivial example, and the template for all
      separable ODEs.
    • Separation of variables: the derivation is the prototype of this
      integration technique.
    • Logarithmic functions: solving for time requires ln; the inverse
      relationship between eˣ and ln x is essential.
    • Limits: P → ∞ (growth) or P → 0⁺ (decay) as t → ∞; the horizontal
      asymptote is the limit.
    • Graphing: the exponential growth curve (concave up, unbounded) and
      the decay curve (concave up, asymptotic to 0) are the two
      characteristic shapes.
    • Semi-log plots: the "linearisation" ln P = ln P₀ + kt is the standard
      diagnostic for exponential behaviour in data.
    • Newton's cooling: a shifted exponential model with ambient temperature
      as the asymptote a variant that reduces to the standard form by
      substitution.
    • Logistic growth: the nonlinear modification (dP/dt = kP(1 − P/K))
      that accounts for carrying capacity the next topic after pure
      exponential growth.

  The single most important formula:
    P(t) = P₀ e^(kt),   where P₀ = P(0) and k = proportionality constant.

  The single most important idea:
    When a quantity's rate of change is proportional to its current amount,
    the quantity grows or decays exponentially. This is the single most
    pervasive pattern in science: from populations to radioactive atoms to
    compounded money to cooling objects. The differential equation dP/dt = kP
    captures it exactly; the solution P(t) = P₀ e^(kt) makes it computable;
    the doubling time and half-life describe its characteristic timescales;
    and the logarithm lets you solve for any of the variables in terms of
    the others.
  `,
  examples: [
    "Basic law: dP/dt = kP → solution P(t) = P₀ e^(kt)",
    "Growth: P(t) = 100 e^(0.2t) → P(0) = 100, P(5) ≈ 271.8, doubling time ≈ 3.47",
    "Decay: P(t) = 500 e^(−0.1t) → P(0) = 500, P(10) ≈ 184.0, half-life ≈ 6.93",
    "Doubling time: t_double = (ln 2)/k; for k = 0.2/year, t_double ≈ 3.47 years",
    "Half-life: t_half = (ln 2)/k; for k = 0.05/year, t_half ≈ 13.86 years",
    "Population growth: 100,000 at 3%/year → P(10) ≈ 135,000; doubling time ≈ 23.1 years",
    "Bacterial growth: 1,000 bacteria, doubling every 30 min → P(3 hr) ≈ 64,000",
    "Radioactive decay: carbon-14 (half-life 5730 yr), 30% remaining → age ≈ 9,950 yr",
    "Continuous compound interest: $1,000 at 5% for 10 years → $1,648.72",
    "Newton's cooling: coffee at 95°C, room 20°C, T(5 min) = 70°C → k ≈ 0.0811/min, T(15 min) ≈ 42°C",
    "Separation of variables: (1/P) dP = k dt → ln|P| = kt + C → P = P₀ e^(kt)",
    "Growth rate: P′(t) = kP(t) the rate is proportional to the current amount",
    "Relative growth rate: P′(t)/P(t) = k constant",
    "Semi-log linearisation: ln P = ln P₀ + kt linear in (t, ln P); slope = k",
    "Comparison: P₁ = 100 e^(0.1t) vs. P₂ = 100 e^(0.5t) P₂ grows faster because k₂ > k₁",
    "Decay comparison: P₁ = 100 e^(−0.1t) vs. P₂ = 100 e^(−0.5t) P₂ decays faster because |k₂| > |k₁|",
    "Graph (growth): starts at (0, P₀), concave up, → ∞ as t → ∞",
    "Graph (decay): starts at (0, P₀), concave up, → 0⁺ as t → ∞, horizontal asymptote y = 0",
    "General shifted model: dP/dt = k(P − c) → P(t) = c + (P₀ − c) e^(kt)",
    "Newton's cooling is the shifted model with c = T_env: T(t) = T_env + (T₀ − T_env) e^(−kt)",
    "Carrying capacity (logistic) is not exponential it's the nonlinear modification dP/dt = kP(1 − P/K)",
    "k has units of 1/time; P has the units of the quantity; t has units of time",
    "Growth at 3% continuous per year ≠ 3% annual compounding: e^(0.03) − 1 ≈ 3.045% effective",
    "Carbon-14 dating formula: t = T_half · log₂(P₀ / P(t)) = −ln(P(t)/P₀) / k",
    "Doubling time independent of P₀: doubling from 100 to 200 takes the same time as 10,000 to 20,000",
    "Half-life independent of P₀: halving from 500 g to 250 g takes the same time as 4 g to 2 g",
    "Common error: using k > 0 with P₀ e^(kt) for decay must use k < 0 or explicit −kt",
    "Common error: using t_double = ln 2/k for decay must use t_half = ln 2/|k|",
    "Common error: forgetting ambient temperature in Newton's cooling T(t) = T_env + (T₀ − T_env) e^(−kt), not T₀ e^(−kt)",
    "Common error: using log₁₀ instead of ln to solve for t gives a factor-of-2.303 error",
    "Common error: using discrete compounding formula for continuous compounding must use P e^(rt)",
    "Common error: confusing discrete 5% annual growth with continuous k = 0.05 discrete k_continuous = ln(1.05) ≈ 0.0488",
    "Common error: assuming exponential growth indefinitely real systems saturate (logistic)",
    "Common error: mixing time units (k in per-year, t in months) convert to consistent units",
    "Procedure: identify growth/decay → write model → determine P₀ and k → answer the question → check units and sign",
  ],
};

export default topic;