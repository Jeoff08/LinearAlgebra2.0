// filename: making-a-personal-budget.ts

const topic = {
  id: "making-a-personal-budget",
  title: "Making a Personal Budget",
  summary:
    "Learn how to track gross and net income, convert weekly, biweekly, and semimonthly pay to monthly amounts, categorize fixed, variable, and periodic expenses, prorate irregular costs, apply the 50/30/20 guideline, compute monthly cash flow, and build a balanced zero-based budget.",
  details: `
A personal budget is a financial plan that compares your income against your expenses over a given period (usually monthly). A well-structured budget ensures you live within your means, cover essential obligations, and consistently save for future goals. It is one of the simplest and most powerful financial tools available to an individual, and it is also one of the most frequently avoided. Many people believe a budget is restrictive  a list of things they are not allowed to buy  but a good budget is the opposite: it is a plan that tells your money where to go, so that you are not wondering at the end of the month where it went. The difference between a budget and no budget is not the difference between spending less and spending more; it is the difference between spending deliberately and spending accidentally.

The foundation of every budget is a simple comparison: income on one side, expenses on the other, and the difference between them. If the difference is positive, you have a surplus, which can be saved, invested, or used to pay down debt. If the difference is negative, you have a deficit, which must be corrected by cutting expenses or increasing income. The arithmetic is trivial; the discipline is not. The value of a budget lies in forcing the comparison to be made explicitly, with real numbers, rather than vaguely in the back of one's mind.

The most important thing to get right is the income side, and specifically the distinction between gross income and net income. Gross income is what you earn before taxes and deductions; net income is what actually lands in your bank account. A budget built on gross income is guaranteed to fail, because it assumes money you do not have. This is the single most common budgeting error, and it is entirely avoidable: use the net amount from your pay stub or bank statement, and convert it to a monthly figure using the correct pay-period conversion.

On the expense side, the key skill is categorization. Fixed expenses  rent, car payments, insurance  are easy to budget because they do not change. Variable expenses  groceries, utilities, dining out  require estimation and tracking, because they fluctuate. Periodic expenses  annual insurance, holiday gifts, car registration  are the ones that wreck budgets, because they are large, infrequent, and easy to forget. The solution is to prorate them: divide the annual or semiannual cost by the number of months in the period, and set aside that amount every month. A $720 semiannual insurance bill is a $120 monthly expense, whether or not you write a check that month.

Beyond the arithmetic, there are frameworks that help allocate income sensibly. The 50/30/20 rule is the most widely known: 50% of net income to needs, 30% to wants, and 20% to savings and extra debt repayment. It is a guideline, not a law, and it does not fit every situation  a high-cost city, a low income, or a period of aggressive debt payoff may require different proportions. But it is a useful starting point, and it encodes a valuable principle: savings should be treated as a fixed obligation, not as whatever is left over at the end of the month.

This topic covers income and its conversion to monthly net amounts, the three categories of expenses and how to prorate periodic costs, the 50/30/20 guideline, the computation of monthly cash flow, a step-by-step procedure for building a budget, and the common errors that cause budgets to fail.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. INCOME: GROSS VS. NET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Gross Income: Total earnings before any deductions (taxes, Social Security, health insurance, retirement contributions).
- Net Income (Take-Home Pay): The actual amount deposited into your bank account after deductions.

Gross income is the number on the job offer, and it is the number most people think of when they think about their salary. But it is not the number they can spend. Between gross and net, a series of deductions is taken: federal income tax, state income tax, Social Security and Medicare (FICA), health insurance premiums, retirement contributions, and possibly union dues, life insurance, or other benefits. For a typical worker, these deductions total 20% to 35% of gross income, which means the take-home amount is substantially smaller than the salary suggests.

Always build your budget using NET income, not gross income!

This is the most important rule in the entire topic, and it is stated as an imperative because violating it is the most common cause of a failed budget. A budget built on gross income will systematically overestimate the money available, leading to planned spending that cannot actually be afforded. The budget will look balanced on paper and then fail in practice. The fix is simple: look at the actual deposit amount on your pay stub or bank statement, and use that number.

Converting Pay Periods to Monthly Income:
- Weekly pay: Monthly = Weekly × 52 / 12
- Biweekly pay (every 2 weeks, 26 paychecks/year): Monthly = Biweekly × 26 / 12
- Semimonthly pay (twice a month, 24 paychecks/year): Monthly = Semimonthly × 2

The conversion formulas exist because pay periods do not divide evenly into months. A month is not four weeks; it is about 4.33 weeks. So a worker paid weekly receives 52 paychecks per year, not 48, and the monthly equivalent is not simply four times the weekly paycheck. The correct conversion multiplies by the annual number of paychecks and divides by 12, which spreads the annual total evenly across the months. This matters for accuracy: a worker paid $500 weekly who budgets $2,000 per month (4 × $500) will overestimate their income by about $167 per month, because the true monthly average is $500 × 52 / 12 ≈ $2,167.

The distinction between biweekly and semimonthly is worth emphasizing, because the two are often confused. Biweekly means every two weeks, which produces 26 paychecks per year, with two months in most years containing three paychecks. Semimonthly means twice a month (for example, the 1st and the 15th), which produces exactly 24 paychecks per year. The monthly conversions are different: biweekly is × 26 / 12, and semimonthly is × 2. Using the wrong formula produces a small but persistent error.

Worked Example 1: If your biweekly net paycheck is $1,500, what is your monthly net income?
- Monthly Net Income = ($1,500 × 26) / 12 = $39,000 / 12 = $3,250.

The calculation confirms that the monthly figure is not $3,000 (which would be 2 × $1,500) and not $3,250 in the sense of "four paychecks per month." It is the annual total of $39,000 spread evenly across twelve months. The two months in the year with three paychecks will feel like windfalls, but the budget should treat them as part of the annual average, not as extra money. Some budgeters prefer to budget on the two-paycheck baseline and treat the extra paychecks as a bonus for savings or debt payoff; that is a legitimate approach, but it requires discipline to avoid spending the windfall.

Worked Example 2 (Weekly pay): A worker is paid $720 net per week. What is the monthly net income?
- Monthly = $720 × 52 / 12 = $37,440 / 12 = $3,120.
- Compare with the naive 4-week estimate: 4 × $720 = $2,880, which understates the true monthly average by $240.

The weekly case shows the conversion formula producing a higher number than the naive estimate, which is the opposite of the biweekly case. The reason is that there are more than four weeks in a month on average. A worker who budgets $2,880 per month will be pleasantly surprised by the extra money, but a worker who needs exactly $3,120 to cover expenses will be in trouble if they budget the naive amount. The annual-total method is always the correct one.

Worked Example 3 (Semimonthly pay): A worker is paid $1,600 net on the 1st and 15th of each month. What is the monthly net income?
- Monthly = $1,600 × 2 = $3,200.

Semimonthly is the easiest case, because the paychecks divide evenly into months: exactly two per month, every month. No conversion is needed beyond multiplying by 2, and there are no three-paycheck months. This is why some employers prefer semimonthly payroll: it makes budgeting simpler for employees and accounting simpler for the employer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CATEGORIZING EXPENSES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Expenses generally fall into three categories, and the categories matter because each requires a different budgeting approach.

1. Fixed Expenses: Stay the same each month (rent/mortgage, car payment, internet, insurance premiums).

Fixed expenses are the easiest to budget because they are predictable. You know the rent is $1,400 every month, the car payment is $350, and the internet bill is $70. These amounts can be entered into the budget once and left alone. The only complication is that some "fixed" expenses are fixed only for a period  a rent that increases annually, an insurance premium that renews every six months  so it is worth reviewing them periodically to make sure the budget still reflects reality.

2. Variable Expenses: Change from month to month based on usage or choices (groceries, electricity, gas, dining out, entertainment).

Variable expenses are the ones that require active management. Groceries, utilities, gasoline, and discretionary spending fluctuate with usage, prices, and choices, and they are the expenses that most often cause a budget to overshoot. The solution is to estimate a monthly amount based on past records, track actual spending against the estimate, and adjust either the estimate or the behavior when the two diverge. Tracking is essential here: a budget that sets $400 for groceries but never checks actual spending is not a budget, it is a hope.

3. Periodic (Irregular) Expenses: Occur only a few times a year (annual car registration, holiday gifts, semiannual tuition).

Periodic expenses are the ones that break budgets for people who forget them. Car insurance every six months, car registration once a year, holiday gifts in December, back-to-school expenses in August, an annual subscription renewal  these are real costs that arrive as lump sums. If they are not budgeted, they either produce a deficit in the month they occur or get put on a credit card, which creates a new expense (interest) that persists long after the original bill is paid.

To budget for periodic expenses, prorate them into a monthly amount:
  Monthly Allocation = Annual Cost / 12.

Prorating is the technique of converting a lump-sum cost into an equivalent monthly amount. A $720 semiannual insurance bill is $120 per month ($720 / 6), not $720 in the month it is due. A $360 annual registration is $30 per month ($360 / 12). The monthly allocation is set aside every month, either in a dedicated savings account or in a line item of the budget, so that the money is available when the bill arrives. This is one of the most useful habits in personal finance, because it converts unpredictable lump sums into predictable monthly costs.

Worked Example 4: You pay $720 every 6 months for car insurance and $360 once a year for car registration.
- Car insurance per month = $720 / 6 = $120/month.
- Registration per month = $360 / 12 = $30/month.
- Total monthly set-aside = $150/month.

The example shows the prorating calculation for both a semiannual and an annual expense. The total set-aside of $150 per month means that the $1,080 in annual periodic costs ($720 + $360) is fully covered by $150 × 12 = $1,800? No  $150 × 12 = $1,800 is too much. Let me recompute: $720 every 6 months means $1,440 per year, so monthly is $1,440 / 12 = $120. And $360 annual is $360 / 12 = $30. Total annual is $1,440 + $360 = $1,800, and monthly is $150. The check confirms it: $150 × 12 = $1,800, which matches the annual total. The example is consistent.

Worked Example 5 (Combining categories): A household has the following monthly expenses: rent $1,400 (fixed), car payment $350 (fixed), internet $70 (fixed), groceries $500 (variable), utilities $180 (variable), gas $120 (variable), dining out $200 (variable), and periodic expenses of $150 per month (prorated). What is the total monthly expense?
- Fixed: $1,400 + $350 + $70 = $1,820.
- Variable: $500 + $180 + $120 + $200 = $1,000.
- Periodic (prorated): $150.
- Total: $1,820 + $1,000 + $150 = $2,970.

The example shows how the three categories combine into a total monthly expense figure. The periodic category is already prorated, so it can be added directly. This total is then compared to net income to determine the cash flow. The categorization is useful not just for the total but for understanding the structure of spending: the fixed expenses are 61% of the total, which means they are the largest and least flexible component, and any effort to reduce spending must eventually confront them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE 50/30/20 BUDGETING RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A popular guideline for allocating net (after-tax) income is the 50/30/20 rule:
- 50% Needs: Housing, utilities, groceries, transportation, minimum debt payments, healthcare.
- 30% Wants: Dining out, streaming services, hobbies, travel, upgrades.
- 20% Savings & Extra Debt Repayment: Emergency fund, retirement, investments, paying down high-interest debt.

The 50/30/20 rule is a starting framework, not a rigid law. Its value is that it encodes three important principles. First, it treats needs as the largest category, acknowledging that housing, food, and transportation are non-negotiable. Second, it carves out a meaningful category for wants, acknowledging that a budget with no room for enjoyment is unlikely to be sustained. Third, it treats savings as a fixed obligation, not as whatever is left over. That third principle is the most important: many people save only what remains after spending, which is often nothing. The 50/30/20 rule reverses the order, making savings a planned expense.

The rule is best understood as a diagnostic tool rather than a straitjacket. If your actual spending is close to the 50/30/20 proportions, your budget is probably balanced. If your needs are 70% of income, you are likely in a high-cost housing market or a low-income situation, and the 30% wants category may need to shrink. If your wants are 45% of income, you may be overspending on discretionary items. The rule does not tell you what to do; it tells you where to look.

The distinction between needs and wants is not always clean. A car is a need if it is required for work; a luxury car is partly a want. A phone is a need in most modern contexts; the latest model is partly a want. Groceries are a need; dining out is a want. The boundary is a matter of judgment, and reasonable people draw it differently. What matters is that the distinction is made deliberately, because it is the basis for deciding where to cut if the budget requires it.

Worked Example 6: With $3,250 monthly net income, apply the 50/30/20 rule.
- Needs (50%): $3,250 × 0.50 = $1,625.
- Wants (30%): $3,250 × 0.30 = $975.
- Savings/Debt (20%): $3,250 × 0.20 = $650.

The allocation is a target, not a prediction. The household's actual needs might be $1,800 (more than 50%), in which case the wants category must shrink to keep the total at 100%. The rule is useful precisely because it makes the trade-off explicit: if needs exceed 50%, something else must give. A budget that does not make this trade-off explicit tends to resolve it implicitly, by reducing savings to zero or by borrowing, which is not a resolution at all.

Worked Example 7 (When the rule does not fit): A household has $2,400 net monthly income and pays $1,500 in rent. The rent alone is 62.5% of income, well above the 50% needs target. What does the 50/30/20 rule suggest, and what should the household actually do?
- The rule would allocate $1,200 to needs, but rent alone is $1,500, so needs are already over budget.
- The household cannot apply the rule as stated. It must either reduce housing costs, increase income, or accept a lower savings rate in the short term.
- A realistic budget might allocate 62.5% to needs, 17.5% to wants, and 20% to savings  or it might prioritize savings over wants, depending on the household's goals.

This example is important because it shows the limits of the 50/30/20 rule. The rule assumes that needs can be kept to 50% of income, which is not always true. In expensive housing markets, in low-income situations, or during periods of temporary hardship, the proportions may be impossible. The rule is a guideline for the typical case, not a universal prescription, and a household that cannot meet it should not conclude that budgeting has failed  it should conclude that the rule needs to be adapted to the situation. The principles behind the rule (cover needs, allow some wants, save deliberately) remain valid even when the percentages do not.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CASH FLOW: SURPLUS VS. DEFICIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Net Monthly Cash Flow = Total Monthly Net Income - Total Monthly Expenses

- Surplus (> 0): You have money left over to save, invest, or pay off debt faster.
- Deficit (< 0): You are spending more than you earn and must either cut expenses or increase income.

Cash flow is the bottom line of the budget  the single number that summarizes whether the plan works. A positive cash flow means the household is living within its means and has money available for savings or debt reduction. A negative cash flow means the household is spending more than it earns, which can only be sustained temporarily by borrowing (credit cards, loans, drawing down savings) and is unsustainable in the long run.

The response to a deficit is always one of three things: cut expenses, increase income, or both. There is no fourth option. Borrowing does not resolve a deficit; it postpones it and makes it larger, because the borrowed money must eventually be repaid with interest. This is why a deficit is a warning sign that must be addressed rather than ignored. The earlier it is addressed, the smaller the adjustment required.

Worked Example 8: If monthly net income is $3,100 and total expenses are $2,850, what is the monthly cash flow?
- Cash flow = $3,100 - $2,850 = $250 surplus.

The surplus of $250 is money available for savings, investing, or extra debt repayment. The household is living within its means, but the margin is modest  about 8% of income. A single unexpected expense, such as a car repair or a medical bill, could wipe out the surplus and create a deficit. This is why an emergency fund is important: it absorbs the shocks that would otherwise disrupt the budget. The surplus is also an opportunity: directing it to savings or high-interest debt consistently over time produces significant results.

Worked Example 9 (Deficit): A household has net income of $2,800 and expenses of $3,050. What is the cash flow, and what are the options?
- Cash flow = $2,800 - $3,050 = -$250 deficit.
- Options: cut $250 of expenses (from wants first, then variable needs), increase income by $250, or some combination.
- Borrowing is not a solution; it converts a $250 monthly deficit into a growing debt.

The deficit example is the more important one, because it is the situation that requires action. The first place to look is the wants category, because discretionary spending is the easiest to reduce. If the wants category is already small, the next place is variable needs  groceries, utilities, transportation  where efficiency improvements can help. If those are exhausted, the household must confront fixed expenses, which may mean renegotiating a bill, moving to a cheaper home, or selling a car. Increasing income is the other option, either through a raise, a side job, or additional hours. The point is that the deficit must be closed deliberately, with a specific plan, not by hoping it will resolve itself.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. BUILDING THE BUDGET STEP BY STEP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The following procedure produces a complete, balanced monthly budget. It is worth following in order, because each step depends on the previous one.

1. Determine net monthly income. Use the actual take-home amount from a pay stub or bank statement, and convert to monthly using the correct formula for the pay period.

2. List all fixed expenses. Rent or mortgage, car payment, insurance premiums, internet, phone, subscriptions. Enter the exact monthly amount for each.

3. Estimate variable expenses. Use past bank statements to estimate average monthly spending on groceries, utilities, gas, dining out, and other variable categories. If no records exist, start with a conservative estimate and refine it after a month or two of tracking.

4. Prorate periodic expenses. List every annual, semiannual, or quarterly expense, divide by the number of months in the period, and add the monthly allocation to the budget.

5. Total the expenses and compare to income. This is the cash flow calculation.

6. Adjust to balance. If there is a surplus, decide where it goes (savings, investing, extra debt repayment). If there is a deficit, identify specific cuts or income increases until the budget balances.

7. Track and revise. A budget is a living document. Track actual spending against the plan each month, and revise the estimates as reality becomes clearer.

The final step is the one that distinguishes a real budget from a theoretical one. A budget that is created once and never revisited will drift out of alignment with reality within a few months, because incomes change, prices change, and life changes. The monthly review  comparing what was planned to what actually happened  is what keeps the budget useful. It is also the step where the most learning occurs, because the gaps between plan and reality reveal where the estimates were wrong and where the spending habits need attention.

Worked Example 10 (Complete budget): A household has biweekly net pay of $1,700. Its monthly expenses are: rent $1,300, car payment $320, insurance (prorated) $140, internet $60, groceries $480, utilities $170, gas $110, dining out $180, and periodic expenses (prorated) $90. Build the budget and compute cash flow.
- Monthly net income: $1,700 × 26 / 12 ≈ $3,683.
- Fixed: $1,300 + $320 + $140 + $60 = $1,820.
- Variable: $480 + $170 + $110 + $180 = $940.
- Periodic: $90.
- Total expenses: $1,820 + $940 + $90 = $2,850.
- Cash flow: $3,683 - $2,850 = $833 surplus.

The budget shows a healthy surplus of $833 per month, about 23% of net income. That surplus could be directed to an emergency fund (typically three to six months of expenses, or about $8,550 to $17,100 in this case), to retirement contributions, or to extra debt repayment. The example also shows the 50/30/20 check: needs are roughly $1,820 + $480 + $170 + $110 = $2,580, or 70% of income; wants are about $180 + part of the periodic, or roughly 7%; savings is the $833 surplus, or 23%. The household is above the 50% needs target but is saving more than 20%, which is a reasonable trade-off.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors that cause budgets to fail are consistent and predictable, and most of them come from using the wrong income figure or forgetting a category of expense.

• Budgeting on gross income instead of net income. This is the most common error and the most damaging, because it overstates available money by 20% to 35%. Always use the take-home amount.

• Using the wrong pay-period conversion. A biweekly paycheck is not half of a monthly income; it is one of 26 annual paychecks. Use × 26 / 12 for biweekly, × 52 / 12 for weekly, and × 2 for semimonthly.

• Forgetting periodic expenses. Annual insurance, car registration, holiday gifts, and similar costs are real and predictable, but they are easy to overlook because they do not appear every month. Prorate them.

• Underestimating variable expenses. Groceries, utilities, and dining out are usually higher than people think. Use actual bank statements rather than memory.

• Treating savings as whatever is left over. Savings should be a planned line item, not a residual. The 50/30/20 rule and the zero-based budget both make this explicit.

• Failing to track actual spending. A budget that is not compared to reality each month is not a budget; it is a guess. The monthly review is what keeps the plan honest.

• Ignoring irregular income. For freelancers, gig workers, and commission earners, income varies. The budget should use a conservative average (based on the lowest typical month, not the best) and treat surpluses as savings.

Every one of these errors disappears if the budget is built from actual records rather than estimates, and if it is reviewed monthly rather than set and forgotten.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Base your budget on net (take-home) income, converting weekly or biweekly pay accurately using 52/12 or 26/12. Gross income is not spendable income, and a budget built on it will fail.

• Prorate irregular annual or semiannual expenses by dividing by 12 or 6. A $720 semiannual insurance bill is a $120 monthly expense, and budgeting it that way prevents the lump-sum shock.

• Categorize expenses as fixed, variable, or periodic. Fixed expenses are predictable; variable expenses require tracking; periodic expenses require prorating. Each category needs a different budgeting approach.

• Use frameworks like 50/30/20 to balance needs, wants, and savings. The rule is a diagnostic and a starting point, not a law; adapt it to your situation when the proportions do not fit.

• Treat savings as a planned expense, not as whatever is left over. The most important principle in budgeting is that savings comes off the top, not from the residual.

• Aim for a zero-based budget or positive cash flow where every dollar has a purpose. A surplus is good, but an unassigned surplus tends to be spent; assigning it to savings or debt repayment gives it a purpose.

• Compute net monthly cash flow as income minus expenses. A surplus means you are living within your means; a deficit means you must cut expenses, increase income, or both. Borrowing does not resolve a deficit; it postpones and enlarges it.

• Track actual spending against the plan each month, and revise the budget as reality becomes clearer. A budget is a living document, not a one-time exercise.

• An emergency fund of three to six months of expenses is the buffer that protects the budget from unexpected shocks. Without it, a single car repair or medical bill can turn a surplus into a deficit.

• Budgeting is a skill, not a restriction. The goal is not to spend less for its own sake, but to spend deliberately, so that money goes where you actually want it to go.
`,
  examples: [
    "Biweekly net pay of $1,800 equals ($1,800 × 26) / 12 = $3,900 per month.",
    "An annual $900 insurance bill should be budgeted as $900 / 12 = $75 per month.",
    "Using 50/30/20 on $4,000 net monthly income allocates $2,000 to needs, $1,200 to wants, and $800 to savings.",
    "If monthly net income is $3,100 and total expenses are $2,850, the monthly surplus is $250.",
    "If you spend $150/month on coffee, cutting it by 40% saves $60/month or $720/year.",
    "Weekly pay of $720 converts to $720 × 52 / 12 = $3,120 per month, not the naive 4 × $720 = $2,880.",
    "Semimonthly pay of $1,600 on the 1st and 15th equals $1,600 × 2 = $3,200 per month.",
    "Prorating: $720 every 6 months is $120/month; $360 annually is $30/month; together $150/month.",
    "Combined budget: fixed $1,820 + variable $1,000 + periodic $150 = $2,970 in monthly expenses.",
    "Deficit: income $2,800 and expenses $3,050 gives -$250 cash flow, requiring $250 of cuts or additional income.",
    "50/30/20 shortfall: $2,400 net income with $1,500 rent means needs are 62.5% of income, so the rule must be adapted.",
    "Full budget: biweekly $1,700 → $3,683 monthly; expenses $2,850; surplus $833, about 23% of income.",
    "Emergency fund target: three to six months of $2,850 expenses is $8,550 to $17,100.",
    "Gross vs. net: a $60,000 salary with 25% deductions has net income of $45,000, or $3,750 per month.",
    "Zero-based check: every dollar of the $833 surplus should be assigned to savings, investing, or debt repayment.",
  ],
};

export default topic;