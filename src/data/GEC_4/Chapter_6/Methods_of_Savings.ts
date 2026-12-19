// filename: methods-of-savings.ts

const topic = {
  id: "methods-of-savings",
  title: "Methods of Savings",
  summary:
    "Compare savings vehicles such as high-yield savings accounts, CDs, and money market accounts, use the future value of an ordinary annuity formula to project regular deposits, solve for the deposit needed to reach a savings goal, and apply the Rule of 72 to estimate doubling time.",
  details: `
Saving money consistently is the foundation of financial security. Beyond choosing where to keep your money, understanding how regular deposits grow through compound interest allows you to plan for emergencies, major purchases, and retirement. The act of saving is simple  spend less than you earn and put the difference aside  but the strategy of saving is more subtle. Where you keep the money, how often you add to it, and how long you leave it alone all have large effects on the final balance, and those effects compound in ways that are easy to underestimate.

The first decision is where to keep the money, and it is a decision about liquidity versus yield. Cash in a checking account is perfectly liquid  you can spend it instantly  but it earns essentially nothing. Cash in a certificate of deposit earns a higher rate but is locked up for a fixed term, and withdrawing early incurs a penalty. A high-yield savings account sits in between: it is liquid, insured, and pays a competitive rate. The right choice depends on the purpose of the money. An emergency fund, which must be available at any moment, belongs in a liquid account. A down payment on a house that will not be needed for three years can safely go into a CD that matures before the purchase. The general principle is to match the savings vehicle to the timeline of the goal.

The second decision is whether to save in a lump sum or in regular deposits. Most people save in regular deposits  a portion of each paycheck  and this is where the mathematics becomes interesting. A series of equal deposits made at regular intervals is called an annuity, and the future value of an annuity formula tells you how much the deposits will grow to. The formula is more complex than the compound interest formula, but it rests on the same principle: each deposit earns interest for the time it remains in the account, and the total is the sum of all those individual growth paths. The result is that regular deposits, even modest ones, can grow to substantial sums over long periods.

The third decision is how much to deposit each period to reach a specific goal. This is the reverse of the future value calculation: instead of asking "how much will I have?", you ask "how much must I save?" The formula for this  the sinking fund formula  is the future value formula rearranged to solve for the deposit. It is the practical tool for planning: given a target, a timeline, and an interest rate, it tells you exactly what you need to set aside each month.

This topic covers the major savings vehicles and their trade-offs, the future value of an ordinary annuity and how to compute it, the sinking fund formula for planning a savings goal, the Rule of 72 for estimating doubling time, and a set of worked examples showing how these tools answer practical questions. Throughout, the emphasis is on understanding what each formula is doing and how the pieces fit together, because the formulas are easier to remember when their structure is understood.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. COMMON SAVINGS VEHICLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Regular / High-Yield Savings Accounts (HYSA):
   - Liquid (easy to withdraw), FDIC/NCUA insured up to $250,000.
   - HYSAs offer much higher interest rates than traditional brick-and-mortar banks.

A savings account is the simplest savings vehicle: you deposit money, it earns interest, and you can withdraw it whenever you want. The key features are liquidity, safety, and yield. Liquidity means the money is available on short notice, usually within one business day. Safety means the account is insured by the federal government  FDIC for banks, NCUA for credit unions  up to $250,000 per depositor per institution, so even if the bank fails, the money is protected. Yield is the interest rate, and it varies widely: a traditional brick-and-mortar bank might pay 0.01%, while a high-yield online savings account might pay 4% or more for the same product. The difference is enormous over time, and it costs nothing to switch, which is why high-yield savings accounts are the default recommendation for emergency funds and short-term savings.

The "high-yield" designation exists because most traditional banks pay almost nothing on savings. This is not an accident: traditional banks have large branch networks and legacy costs, and they can attract deposits without paying competitive rates because many customers do not shop around. Online banks have no branches, lower overhead, and pass the savings on to customers in the form of higher rates. The lesson for savers is simple: the same money, in the same kind of account, can earn 100 times more interest at an online bank than at a traditional one, and the safety is identical because both are federally insured.

2. Certificates of Deposit (CDs):
   - You lock in your money for a fixed term (e.g., 6 months, 1 year, 5 years) in exchange for a guaranteed, usually higher interest rate.
   - Early withdrawal typically incurs a penalty.

A CD is a time deposit: you agree to leave the money in the account for a fixed term, and in exchange the bank guarantees a fixed interest rate for that term. The rate is usually higher than a savings account rate, especially for longer terms, because the bank knows it has the money for a predictable period and can lend it out accordingly. The trade-off is liquidity: if you need the money before the term ends, you must withdraw early, and early withdrawal typically incurs a penalty equal to several months of interest.

The CD's guarantee is its main advantage. Unlike a savings account, whose rate can change at any time, a CD's rate is locked in for the term. If interest rates fall, the CD continues to pay its original rate, which is a benefit. If rates rise, the CD is stuck at the lower rate, which is a cost. This is why CDs are appropriate for goals with a known timeline: if you know you will need the money in two years, a two-year CD guarantees a rate for exactly that period, and the interest rate risk is eliminated. If the timeline is uncertain, a savings account is more flexible.

3. Money Market Accounts (MMAs):
   - Combine features of savings and checking accounts (often include check-writing or debit access).
   - Usually require a higher minimum balance.

A money market account is a hybrid: it pays a competitive interest rate like a savings account, but it also offers some checking-account features, such as check-writing or a debit card. This makes it useful for people who want to earn interest on money they might need to access for occasional payments. The trade-off is that MMAs typically require a higher minimum balance than savings accounts, and they may limit the number of withdrawals per month. The rates are usually comparable to high-yield savings accounts, so the choice between the two often comes down to whether the checking features are worth the minimum-balance requirement.

Across all three vehicles, the common thread is federal insurance and the trade-off between liquidity and yield. The saver's task is to match the vehicle to the goal. Money needed at any moment belongs in a savings account or MMA. Money needed on a known future date can go into a CD with a matching term. Money that is not needed for years can go into a longer-term CD or into investments (the subject of a separate topic). The savings vehicles in this section are for safety and liquidity; they are not designed to produce high long-term growth.

Worked Example 1: A saver has $10,000 for an emergency fund and $5,000 for a car purchase in 18 months. Where should each amount go?
- The emergency fund must be liquid, so it belongs in a high-yield savings account (or an MMA). It is available on short notice and earns a competitive rate.
- The car money has a known timeline of 18 months, so it can go into an 18-month CD, which locks in a higher rate for exactly the period until it is needed.
- The division matches each amount to the liquidity its purpose requires.

The example shows the matching principle in action. The emergency fund cannot be locked up, because emergencies do not announce themselves in advance. The car money can be locked up for 18 months, because the purchase date is known, and locking it up earns a higher rate. If the car purchase were delayed or accelerated, the CD penalty would be a cost, but for a known timeline the guaranteed rate is worth it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FUTURE VALUE OF AN ANNUITY (REGULAR SAVINGS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When you make equal, regular deposits (PMT) at the end of each compounding period, you are building an ordinary annuity. Its future value is:

  A = PMT × [ ((1 + r / n)^(n × t) - 1) / (r / n) ]

Where:
- A = Future value of the savings plan
- PMT = Regular deposit amount per period
- r = Annual interest rate (as a decimal)
- n = Number of deposits/compounding periods per year
- t = Time in years

The formula looks intimidating, but its structure is logical. The numerator ((1 + r/n)^(n×t) - 1) is the growth of a single deposit compounded over the entire period, minus the original deposit  that is, the interest earned on a lump sum. The denominator (r/n) converts that interest into an equivalent number of deposits. The ratio of the two is the "annuity factor," which multiplies the deposit amount to give the future value. An easier way to remember it: the future value of an annuity is the deposit amount times the sum of the growth factors for each deposit. The first deposit grows for the entire period, the second grows for one period less, and so on, down to the last deposit, which grows for only one period. The formula computes that sum in closed form.

The key insight for savers is that the annuity formula is the compound interest formula applied to each deposit individually and then summed. This means that early deposits contribute disproportionately to the final balance, because they have the most time to grow. A deposit made in year 1 grows for the entire term; a deposit made in the final year grows for only a few months. The saver who starts early and stays consistent accumulates far more than the saver who starts late, even if the late saver deposits larger amounts. This is the same lesson as in the compound interest topic, applied to a series of deposits rather than a single one.

Worked Example 2: You deposit $200 at the end of each month into an account earning 6% compounded monthly for 5 years.
- PMT = 200, r = 0.06, n = 12, t = 5.
- r/n = 0.005, n×t = 60.
- A = 200 × [ ((1.005)^60 - 1) / 0.005 ].
- (1.005)^60 ≈ 1.348850.
- A = 200 × [ 0.348850 / 0.005 ] = 200 × 69.7700 = $13,954.01.

Note: Total out-of-pocket deposits = $200 × 60 = $12,000. Interest earned = $1,954.01.

The example shows the formula in action and highlights the contribution of interest. The saver deposits $12,000 over five years and ends with $13,954  about $1,954 more than the deposits, or 16% more. The interest is a meaningful addition but not yet dramatic, because five years is a short horizon. Over 30 years at the same rate, the same $200 monthly deposit would grow to about $200,000, with deposits of only $72,000  the interest would be nearly twice the deposits. The formula produces these results automatically, but the intuition is that time is the multiplier.

Worked Example 3 (Comparing start dates): Two savers each deposit $200 per month at 6% compounded monthly. Saver A starts at age 25 and saves for 10 years, then stops and lets the money grow until age 65. Saver B starts at age 35 and saves for 30 years until age 65. Who has more at 65?
- Saver A: $200/month for 120 months at 0.5% monthly → about $32,776 at age 35. Then grows for 30 more years at 6% → $32,776 × (1.005)^360 ≈ $32,776 × 6.023 ≈ $197,400.
- Saver B: $200/month for 360 months → 200 × ((1.005)^360 - 1) / 0.005 ≈ 200 × (6.023 - 1) / 0.005 ≈ 200 × 1004.5 ≈ $200,900.
- Saver A deposited $24,000 and ends with about $197,400. Saver B deposited $72,000 and ends with about $200,900.
- Saver A contributed one-third as much and ended with almost the same balance.

The comparison is one of the most striking illustrations of the power of early saving. Saver A saved for only ten years, then stopped contributing entirely, and still ended up roughly equal to Saver B, who saved for thirty years. The reason is compounding: Saver A's money had 40 years to grow, while Saver B's later contributions had only 30. The lesson is not that saving for 30 years is pointless  Saver B's larger contributions are real  but that the early years of saving matter far more than the later years. The annuity formula captures this, and the example makes it vivid.

Worked Example 4 (Deposit at beginning vs. end of period): What if the deposits are made at the beginning of each month rather than the end?
- An annuity with deposits at the beginning of each period is called an annuity due.
- Its future value is A × (1 + r/n), where A is the ordinary annuity value.
- For $200/month at 6% for 5 years: $13,954.01 × 1.005 ≈ $14,023.78.
- The difference is one extra month of interest on each deposit.

The distinction between ordinary annuity and annuity due is a small but real difference. Most savings plans involve deposits at the beginning of the period (e.g., on the first of the month, when you pay your bills), which makes them annuities due. The formula for an annuity due is the ordinary annuity formula multiplied by (1 + r/n), which accounts for the extra period of growth. For most practical purposes, the difference is small  about 0.5% in this example  but it is worth knowing that the two cases exist and that the ordinary annuity formula is the more conservative estimate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SINKING FUNDS (SOLVING FOR PMT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To find how much you must save each period to reach a specific goal A:

  PMT = A × (r / n) / [ (1 + r / n)^(n × t) - 1 ]

The sinking fund formula is the future value formula solved for the deposit. Its purpose is planning: given a target amount, a timeline, and an interest rate, it tells you the deposit required to reach the target. The name "sinking fund" comes from the accounting practice of setting aside money regularly to pay off a future obligation  a "sinking" fund because it gradually absorbs the liability. For a saver, the sinking fund is the tool for answering questions like "how much do I need to save each month to have $15,000 in three years?" It is the practical complement to the future value formula.

The formula is algebraically the future value formula rearranged: A = PMT × factor, so PMT = A / factor. The rearrangement is straightforward, but it is worth checking that the result is sensible: as the interest rate rises, the deposit required should fall, and as the timeline lengthens, the deposit required should also fall, because the money has more time to grow. Both of these behaviors are visible in the formula: a higher r increases the denominator and reduces the deposit, and a longer t increases (1 + r/n)^(n×t) and also reduces the deposit.

Worked Example 5: You want to save $15,000 for a car down payment in 3 years in an account paying 4.8% compounded monthly.
- A = 15,000, r/n = 0.048/12 = 0.004, n×t = 36.
- PMT = 15,000 × 0.004 / [ (1.004)^36 - 1 ].
- (1.004)^36 ≈ 1.154552.
- PMT = 60 / 0.154552 ≈ $388.22 per month.

The calculation gives the monthly deposit required to reach the goal. The total deposits over the period are $388.22 × 36 ≈ $13,975.92, which is less than the $15,000 goal  the difference of about $1,024 is the interest earned. The result is sensible: the deposit is smaller than the goal divided by 36 months ($416.67), because the interest contributes the rest. The check is that the future value of $388.22 per month for 36 months at 0.4% monthly is indeed $15,000.

Worked Example 6 (Adjusting the goal): If the goal is $20,000 instead of $15,000, with the same timeline and rate, what is the monthly deposit?
- PMT = 20,000 × 0.004 / 0.154552 ≈ $517.63 per month.
- The deposit is about 33% higher, proportionally to the goal.

The relationship is linear: doubling the goal doubles the required deposit, and so on. This is one of the advantages of the sinking fund formula  it is easy to adjust when the goal changes, because the deposit scales proportionally. The saver who decides to save for a more expensive car simply multiplies the monthly deposit by the ratio of the goals.

Worked Example 7 (Increasing the timeline): If the goal is $15,000 but the timeline is 5 years instead of 3, with the same 4.8% rate, what is the monthly deposit?
- n×t = 60, (1.004)^60 ≈ 1.270489.
- PMT = 15,000 × 0.004 / (1.270489 - 1) = 60 / 0.270489 ≈ $221.82 per month.
- The deposit falls from $388.22 to $221.82, a reduction of about 43%.

The longer timeline reduces the required deposit substantially, because the money has more time to grow. This is the same principle as in the compound interest topic: time is the most powerful variable. A saver who cannot afford $388 per month for three years might well be able to afford $222 per month for five years, and the goal is still reached. The trade-off is patience  the longer timeline requires waiting two more years for the car  but the affordability difference is large.

Worked Example 8 (Sinking fund for multiple goals): A saver has two goals: a $10,000 emergency fund in 2 years and a $25,000 house down payment in 5 years, both at 4% compounded monthly. What is the total monthly deposit required?
- Emergency fund: PMT = 10,000 × (0.04/12) / ((1 + 0.04/12)^24 - 1) ≈ 10,000 × 0.003333 / (1.08314 - 1) ≈ 33.33 / 0.08314 ≈ $400.89 per month.
- House down payment: PMT = 25,000 × 0.003333 / ((1.003333)^60 - 1) ≈ 83.33 / (1.2209 - 1) ≈ 83.33 / 0.2209 ≈ $377.20 per month.
- Total: $400.89 + $377.20 ≈ $778.09 per month.

The example shows how to combine multiple sinking funds into a single monthly savings plan. The key point is that each goal has its own timeline and its own required deposit, and the total deposit is the sum of the individual deposits. A saver with multiple goals does not need to compute a single complex formula; the goals can be handled separately and their deposits added.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE RULE OF 72
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quick mental math estimate for how many years it takes an investment to double at a fixed annual interest rate:

  Doubling Time ≈ 72 / (Annual Interest Rate in %)

Example: At 6% annual interest, money doubles in roughly 72 / 6 = 12 years.

The Rule of 72 is a shortcut for estimating doubling time without using logarithms. It works because, for small rates, the natural logarithm of (1 + r) is approximately r, and ln(2) is approximately 0.693. The exact doubling time is t = ln(2) / ln(1 + r) ≈ 0.693 / r, and the rule replaces 0.693 with 72/100 = 0.72, which is close enough for rates in the single digits. The rule is accurate to within a few percent for rates between 4% and 15%, and it is a useful tool for mental arithmetic and for building intuition about the power of compound growth.

The Rule of 72 is not just a curiosity; it is a way of thinking about the effects of different rates. At 3%, money doubles in about 24 years. At 6%, about 12 years. At 9%, about 8 years. At 12%, about 6 years. The pattern is that doubling the rate halves the doubling time, which is the intuitive content of the rule. Over a long horizon, the difference between a 3% rate and a 6% rate is the difference between doubling twice and doubling four times, which is a factor of four in the final balance. This is why even small differences in interest rates matter enormously over decades.

Worked Example 9: An account earns 8% annual interest. How long does it take the balance to double?
- Rule of 72: 72 / 8 = 9 years.
- Exact: ln(2) / ln(1.08) ≈ 0.6931 / 0.0770 ≈ 9.006 years.
- The rule is accurate to within a month.

The example confirms the rule's accuracy for a typical rate. At 8%, the rule and the exact calculation agree to within a fraction of a year. The rule becomes less accurate for very high rates (e.g., 20%) and for very low rates (e.g., 1%), but for the range of rates typical of savings accounts and conservative investments, it is reliable.

Worked Example 10 (Rule of 72 in reverse): How long does it take to double at 4% versus 2%?
- At 4%: 72/4 = 18 years.
- At 2%: 72/2 = 36 years.
- Doubling the rate halves the doubling time, and over 72 years the 4% account doubles four times while the 2% account doubles twice.

The comparison shows why the rate matters so much over long horizons. Over 72 years, the 4% account grows by a factor of 2^4 = 16, while the 2% account grows by a factor of 2^2 = 4. The difference is a factor of four, achieved entirely by the rate. A saver who can earn 4% instead of 2% will have four times as much money over a lifetime, which is why shopping for a competitive savings rate is worth the effort.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMPARING SAVINGS VEHICLES: A PRACTICAL SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three savings vehicles in this topic differ in liquidity, yield, and safety, and the right choice depends on the goal. The following comparison summarizes the trade-offs.

• Savings account: Highest liquidity, variable yield (can be high with a HYSA), federally insured. Best for emergency funds and money that may be needed at any time.

• CD: Lower liquidity (penalty for early withdrawal), fixed yield (usually higher than savings for longer terms), federally insured. Best for goals with a known date, such as a down payment or a planned purchase.

• Money market account: Moderate liquidity (check-writing or debit access, but limited withdrawals), competitive yield, federally insured. Best for savers who want interest plus occasional check-writing access.

A practical approach is to tier savings by timeline. Keep one to three months of expenses in a savings account for immediate needs. Keep three to six months of expenses in a high-yield savings account or MMA for emergencies. Put money for known future expenses in CDs that mature before the expense is due. This tiering matches each goal to the vehicle that best serves it, and it avoids the two common mistakes: locking up money that might be needed soon, and leaving long-term money in an account that earns nothing.

Worked Example 11 (Tiered savings plan): A saver has $30,000 to allocate. The goals are: $5,000 for immediate needs, $10,000 for an emergency fund, and $15,000 for a house down payment in 2 years. Where should each amount go?
- Immediate needs: $5,000 in a regular savings account, fully liquid.
- Emergency fund: $10,000 in a high-yield savings account, liquid but earning a competitive rate.
- Down payment: $15,000 in a 2-year CD, locked up at a guaranteed rate.
- Total allocated: $5,000 + $10,000 + $15,000 = $30,000.

The tiered plan shows the matching principle applied across a full portfolio of goals. Each amount goes to the vehicle that matches its liquidity requirement: immediate needs to the most liquid vehicle, emergency funds to a liquid but higher-yield vehicle, and known future expenses to a vehicle that locks in a rate for the appropriate term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from using the wrong formula or the wrong rate.

• Using the compound interest formula instead of the annuity formula. The compound interest formula A = P(1 + r/n)^(nt) applies to a single lump sum. The annuity formula applies to a series of deposits. Using the lump-sum formula for regular deposits understates the final balance dramatically.

• Confusing the ordinary annuity with the annuity due. The ordinary annuity assumes deposits at the end of each period; the annuity due assumes deposits at the beginning. The difference is a factor of (1 + r/n), which is small but real.

• Using an annual rate instead of a periodic rate. The formula uses r/n, the rate per period, not the annual rate. For monthly compounding, divide the annual rate by 12.

• Forgetting to convert the timeline to periods. The exponent is n × t, the total number of periods, not t alone. For monthly deposits over 5 years, n × t = 60.

• Using the sinking fund formula for the wrong variable. The sinking fund formula solves for the deposit; the future value formula solves for the balance. Using the wrong one produces an answer to the wrong question.

• Ignoring the effect of fees and taxes. The formulas assume the full return is credited to the account. Fees and taxes reduce the effective return, sometimes substantially. For long-term savings, low-cost accounts and tax-advantaged accounts make a large difference.

• Assuming a fixed rate will last forever. Savings account rates change with market conditions; CD rates are fixed only for the term. A plan based on a temporary promotional rate will be disappointed when the rate resets.

Every one of these errors disappears if the saver is clear about what is being calculated and which formula applies. The formulas are not interchangeable; each answers a specific question, and using the right one is the first step to a correct answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Match your savings tool to your timeline: HYSAs for emergency funds, CDs for fixed-timeline goals. The right vehicle is the one whose liquidity matches the purpose of the money.

• Regular deposits harness compound interest exponentially via the annuity formula: A = PMT × [((1 + r/n)^(n×t) - 1) / (r/n)]. Each deposit grows for the time it remains in the account, and the sum of those growth paths is the final balance.

• Use the sinking fund formula to determine the exact monthly savings needed to hit a target: PMT = A × (r/n) / [(1 + r/n)^(n×t) - 1]. It is the practical tool for planning, because it answers the question "how much must I save?"

• The Rule of 72 gives a fast estimate of doubling time: 72 / rate(%). It is accurate to within a few percent for rates between 4% and 15%, and it builds intuition for the power of compound growth.

• Time is the most powerful variable. A deposit made early grows for the entire term, while a deposit made late grows for only a short time. Starting early matters more than depositing more, as the comparison of two savers in Worked Example 3 shows.

• Liquidity and yield trade off against each other. Savings accounts are liquid but may pay less; CDs pay more but lock up the money. The right balance depends on when the money is needed.

• Federal insurance protects savings accounts, CDs, and money market accounts up to $250,000 per depositor per institution. This makes these vehicles appropriate for safety-focused savings, unlike investments, which are not insured.

• Tier your savings by timeline. Keep immediate needs in the most liquid account, emergency funds in a high-yield liquid account, and known future expenses in CDs that mature on time. This matching avoids both the error of locking up money that might be needed and the error of leaving long-term money idle.
`,
  examples: [
    "Depositing $100/month at 6% compounded monthly for 10 years grows to 100 × ((1.005)^120 - 1)/0.005 ≈ $16,387.93.",
    "To save $6,000 in 2 years at 3% compounded monthly, deposit 6000 × 0.0025 / ((1.0025)^24 - 1) ≈ $242.89/month.",
    "By the Rule of 72, an account earning 8% doubles in approximately 72 / 8 = 9 years.",
    "A $5,000 1-year CD at 4.5% compounded monthly matures to 5000(1 + 0.045/12)^12 ≈ $5,229.70.",
    "If you deposit $250/month for 4 years, your total principal contributed is $250 × 48 = $12,000.",
    "$200/month at 6% for 5 years grows to $13,954.01, of which only $12,000 is deposits  $1,954.01 is interest.",
    "Two savers at $200/month, 6%: Saver A saves for 10 years starting at 25 and ends with about $197,400 at 65; Saver B saves for 30 years starting at 35 and ends with about $200,900.",
    "Sinking fund for $20,000 in 3 years at 4.8% monthly: PMT = 20,000 × 0.004 / 0.154552 ≈ $517.63/month.",
    "Sinking fund for $15,000 in 5 years at 4.8% monthly: PMT = 60 / 0.270489 ≈ $221.82/month, about 43% less than the 3-year deposit.",
    "Two goals at 4% monthly: $10,000 in 2 years needs $400.89/month; $25,000 in 5 years needs $377.20/month; total $778.09/month.",
    "Rule of 72 at 4% versus 2%: doubling in 18 years versus 36 years; over 72 years the 4% account grows 16× and the 2% account grows 4×.",
    "Annuity due adjustment: $13,954.01 ordinary annuity becomes $13,954.01 × 1.005 ≈ $14,023.78 if deposits are made at the beginning of each month.",
    "Tiered savings: $5,000 immediate needs in a savings account, $10,000 emergency fund in a HYSA, $15,000 down payment in a 2-year CD.",
    "A $5,000 CD at 4% for 3 years grows to 5000 × (1 + 0.04/12)^36 ≈ $5,635.85.",
    "Rule of 72 reverse: to double in 10 years, the required rate is about 72/10 = 7.2%.",
  ],
};

export default topic;