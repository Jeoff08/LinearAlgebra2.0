// filename: renting-and-homeownership.ts

const topic = {
  id: "renting-and-homeownership",
  title: "Renting and Homeownership",
  summary:
    "Compare renting versus buying a home, calculate mortgage payments and down payments, understand PITI, PMI, discount points, closing costs, amortization, the 28% affordability guideline, and the break-even horizon that determines when buying beats renting.",
  details: `
Housing is typically the single largest item in a household budget. Deciding whether to rent or buy involves analyzing upfront cash requirements, monthly obligations, and how long you plan to stay. It is also one of the most consequential financial decisions most people make, because it commits a large fraction of income for decades and because the two options have fundamentally different economic structures. Renting is a pure expense: you pay for the use of a home and you own nothing at the end. Buying is a combination of expense and investment: you pay for the use of a home, but you also acquire an asset that can appreciate, be sold, or be lived in rent-free once the mortgage is paid off. Neither option is universally better, and the right choice depends on time horizon, cash availability, income stability, and the local market.

The comparison is complicated by the fact that the two options have very different cash-flow profiles and very different risk profiles. Renting requires a modest upfront deposit  first month's rent plus a security deposit  and a predictable monthly payment that includes maintenance. Buying requires a large upfront payment  down payment plus closing costs  and a monthly payment that includes principal, interest, property taxes, insurance, and often maintenance and HOA fees. But part of the buyer's monthly payment builds equity, and the buyer's housing cost is largely fixed for the life of the mortgage, while the renter's rent rises with the market. Over a long horizon, the buyer's equity and fixed payment often outweigh the renter's flexibility, but over a short horizon the transaction costs of buying and selling can easily exceed any equity gained.

The mathematics of the decision has three main components. The first is the mortgage calculation: how much is borrowed, at what rate, for what term, and what is the monthly payment. The second is the total monthly cost of ownership: the mortgage payment plus property taxes, insurance, maintenance, and any HOA fees. The third is the comparison over time: how much does each option cost over the expected holding period, and at what point does buying become cheaper than renting? This topic covers all three, along with the crucial distinction between the interest portion of a mortgage payment (which is an expense) and the principal portion (which builds equity), and the closing costs that are easy to overlook but can be large.

This topic covers mortgages and down payments, PMI and discount points, the PITI framework for total monthly cost, closing costs, amortization and the split between principal and interest, the 28% affordability guideline, the conditions under which renting or buying makes more sense, and a break-even analysis for comparing the two options over time.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MORTGAGES AND DOWN PAYMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A mortgage is a long-term secured loan (commonly 15 or 30 years) used to purchase real estate. The word "secured" is important: the loan is secured by the property itself, which means the lender can foreclose and take the home if the borrower fails to pay. This is why mortgage rates are much lower than unsecured loan rates  the lender has collateral, so the risk of loss is lower. The two standard terms are 15 years and 30 years, though other terms (10, 20, 25 years) are available. The choice of term is a trade-off between monthly payment and total interest: a shorter term has a higher monthly payment but much lower total interest, because the loan is paid off faster and less interest accrues.

- Down Payment: Upfront cash paid toward the purchase price (often 5%–20%).
  Loan Principal (P) = Home Price - Down Payment.

The down payment is the buyer's own cash contribution to the purchase. It reduces the loan principal, which reduces the monthly payment and the total interest. It also affects the lender's risk assessment: a larger down payment means the borrower has more equity in the home from the start, which makes the loan safer for the lender and typically earns a lower interest rate. The conventional threshold is 20%: a 20% down payment avoids private mortgage insurance (PMI) and is often the point at which lenders offer their best rates. Down payments as low as 3% or 3.5% are available through some programs, but they come with PMI and higher rates.

The down payment also has an opportunity cost. The cash used for the down payment cannot be invested elsewhere, so the buyer gives up the return that cash could have earned. In a period of high investment returns, this opportunity cost can be substantial. The comparison is not simply "down payment versus no down payment" but "down payment versus the return that money could earn in the market." For most buyers, the home equity is itself a form of forced savings, and the comparison is close enough that the decision usually turns on other factors  PMI avoidance, monthly payment affordability, and the psychological value of owning.

- PMI (Private Mortgage Insurance): Required on conventional loans if the down payment is less than 20%, adding 0.5%–1% of the loan amount annually.

PMI is insurance that protects the lender, not the borrower, in case the borrower defaults. It is required on conventional loans when the down payment is less than 20%, because the lender's risk is higher. The cost is typically 0.5% to 1% of the loan amount per year, paid as part of the monthly payment. On a $240,000 loan, PMI at 0.75% is $1,800 per year, or $150 per month  a substantial addition to the payment. PMI is not permanent: it can usually be removed once the borrower's equity reaches 20% of the home value, either through paying down the loan or through appreciation. This is why the 20% down payment threshold is so important: it avoids PMI entirely from the start.

- Points: Prepaid interest paid at closing; 1 point = 1% of the loan amount, used to lower the mortgage interest rate.

Discount points are an upfront payment that buys down the interest rate. One point costs 1% of the loan amount and typically reduces the rate by 0.25% to 0.5%, depending on the market. On a $240,000 loan, one point costs $2,400 and might reduce the rate from 6.5% to 6.25%. Whether points are worth it depends on how long the buyer keeps the loan: the upfront cost must be recovered through lower monthly payments, and the break-even period is typically several years. A buyer who plans to stay in the home for a long time may benefit from points; a buyer who plans to move in a few years usually will not.

Worked Example 1: You buy a $300,000 home with a 20% down payment ($60,000), borrowing $240,000 at 6.5% APR for 30 years.
- P = 240,000, r/12 = 0.065/12 ≈ 0.0054167, n×t = 360.
- Monthly Principal & Interest (P&I):
  PMT = 240,000 × 0.0054167 / [ 1 - (1.0054167)^(-360) ] ≈ $1,516.96/month.
- Total Paid over 30 years = $1,516.96 × 360 = $546,105.60.
- Total Interest = $546,105.60 - $240,000 = $306,105.60.

The total interest figure is the most striking number in the example. The buyer pays $306,105.60 in interest on a $240,000 loan  more than the amount borrowed. This is not a flaw in the loan; it is the mathematical consequence of borrowing a large sum for a long time at a positive interest rate. The 30-year mortgage is designed to keep the monthly payment affordable, and the price of that affordability is a large total interest. The buyer who can afford a higher payment can save enormously by choosing a shorter term, as the next example shows.

Worked Example 2 (15-year comparison): Compare the 30-year mortgage above with a 15-year mortgage at 6.0% APR.
- P = 240,000, r/12 = 0.06/12 = 0.005, n×t = 180.
- PMT = 240,000 × 0.005 / [ 1 - (1.005)^(-180) ] ≈ $2,025.26/month.
- Total Paid = $2,025.26 × 180 = $364,546.80.
- Total Interest = $364,546.80 - $240,000 = $124,546.80.
- The 15-year mortgage costs about $508 more per month but saves $306,105.60 - $124,546.80 = $181,558.80 in interest.

The comparison is one of the most powerful in personal finance. The 15-year payment is about 33% higher, but the total interest is less than half, and the loan is paid off in half the time. The buyer who can afford the higher payment is rewarded with a savings of more than $180,000  a sum that dwarfs the extra monthly cost. The trade-off is cash flow: the higher payment reduces the buyer's monthly flexibility, and the money could alternatively be invested. But for buyers who can comfortably afford it, the 15-year mortgage is often the better financial choice.

Worked Example 3 (PMI cost): A buyer purchases a $300,000 home with a 10% down payment, borrowing $270,000. PMI is 0.8% of the loan amount annually. What is the monthly PMI cost, and how much is paid over five years?
- Annual PMI: $270,000 × 0.008 = $2,160.
- Monthly PMI: $2,160 / 12 = $180.
- Five-year cost: $2,160 × 5 = $10,800.
- The buyer could have avoided this by saving an additional $30,000 for a 20% down payment.

The PMI calculation shows the real cost of a smaller down payment. The buyer who puts 10% down instead of 20% pays $180 per month in PMI  money that provides no benefit to the buyer and does not build equity. Over five years, that is $10,800, which is a meaningful fraction of the additional $30,000 that would have been needed for a 20% down payment. The comparison is not always clear-cut  saving $30,000 takes time, and the buyer may value owning sooner  but the PMI cost is a real and often overlooked part of the decision.

Worked Example 4 (Discount points): A buyer is offered a $240,000 loan at 6.5% with no points, or at 6.25% with 1 point. Should the buyer pay the point?
- Cost of 1 point: $240,000 × 0.01 = $2,400.
- Monthly payment at 6.5%: $1,516.96.
- Monthly payment at 6.25%: 240,000 × (0.0625/12) / [1 - (1 + 0.0625/12)^(-360)] ≈ $1,477.72.
- Monthly savings: $1,516.96 - $1,477.72 = $39.24.
- Break-even: $2,400 / $39.24 ≈ 61 months ≈ 5.1 years.

The break-even period is the key number. If the buyer stays in the home for more than about five years, the point pays for itself and then some; if the buyer sells or refinances before then, the point is a loss. The decision therefore depends on the buyer's expected holding period, which is exactly the same factor that determines whether buying beats renting in the first place.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PITI: THE TRUE MONTHLY COST OF OWNING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A homeowner's monthly housing cost is more than just the mortgage payment. It is PITI:
- P: Principal
- I: Interest
- T: Property Taxes (annual tax / 12)
- I: Homeowners Insurance (annual premium / 12)
Plus HOA fees (if applicable) and ongoing maintenance (budget ~1% of home value per year).

The PITI framework is the standard way to estimate the true monthly cost of owning a home. The principal and interest are the mortgage payment; the taxes and insurance are separate costs that are often escrowed (collected monthly by the lender and paid annually on the borrower's behalf). The two "I"s in PITI stand for different things  interest and insurance  which is why the acronym is sometimes written with a subscript, but the standard form is simply PITI.

Property taxes are usually the largest component after the mortgage payment. They are assessed by the local government, typically as a percentage of the home's assessed value, and they vary widely by location  from less than 0.5% in some states to more than 2% in others. On a $300,000 home, a 1% tax rate is $3,000 per year, or $250 per month. This is a real cost of ownership that renters do not see directly, although it is embedded in their rent. Property taxes also tend to rise over time as home values appreciate, which is a cost that the fixed-rate mortgage does not protect against.

Homeowners insurance is required by the lender and covers damage to the home and liability. The premium depends on the home's value, location, age, and construction, and typically ranges from $800 to $2,000 per year for a median-priced home. On a $300,000 home, a $1,200 annual premium is $100 per month. Insurance premiums have been rising in many areas due to climate-related risks, so it is worth getting quotes before buying.

Maintenance is the cost that buyers most often underestimate. A home requires ongoing repairs and upkeep  roof replacement, HVAC servicing, painting, plumbing, landscaping  and the standard rule of thumb is to budget about 1% of the home's value per year. On a $300,000 home, that is $3,000 per year, or $250 per month. This cost is not optional; deferred maintenance eventually becomes a large repair bill. Renters avoid this cost directly, because the landlord is responsible for maintenance, though it is built into the rent.

HOA fees apply to homes in homeowners associations  condos, townhouses, and many single-family developments. They cover shared amenities and common-area maintenance, and they can range from $50 to $500 or more per month. HOA fees are a real cost of ownership and can rise over time, which is another reason the true monthly cost is higher than the mortgage payment alone.

Worked Example 5: A homeowner has P&I of $1,400/month, annual property tax of $3,600, annual insurance of $1,200, and budgets 1% of a $300,000 home value for maintenance. What is the total monthly cost?
- P&I: $1,400.
- Property tax: $3,600 / 12 = $300.
- Insurance: $1,200 / 12 = $100.
- Maintenance: 1% of $300,000 = $3,000 per year = $250 per month.
- Total monthly cost: $1,400 + $300 + $100 + $250 = $2,050.
- If there is an HOA fee of $75/month, the total is $2,125.

The comparison between the P&I payment of $1,400 and the total monthly cost of $2,050 is the most important lesson in this section. The mortgage payment is only about 68% of the true cost of ownership. A buyer who budgets only for the mortgage payment will be surprised by the other costs, and a renter comparing rent to a mortgage payment is comparing apples to oranges. The correct comparison is rent to PITI-plus-maintenance, and that comparison often makes renting look more competitive than it first appears.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. AMORTIZATION: HOW PAYMENTS SPLIT BETWEEN PRINCIPAL AND INTEREST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A mortgage payment is fixed, but the split between principal and interest changes over the life of the loan. In the early years, most of the payment goes to interest; in the later years, most goes to principal. This is called amortization, and understanding it is essential for evaluating the true cost of a mortgage and the equity a buyer builds.

The mechanics are simple. Each month, interest is computed on the outstanding balance: interest = balance × monthly rate. The payment is fixed, so whatever is left after paying interest goes to principal. In the first month of a $240,000 loan at 6.5%, the interest is $240,000 × 0.0054167 = $1,300, and the payment of $1,516.96 leaves $216.96 for principal. In the last month, the balance is small, the interest is small, and almost all of the payment goes to principal.

The practical implication is that the buyer's equity builds slowly at first and then accelerates. In the first year of the 30-year mortgage above, the buyer pays about $18,203 in payments, of which about $15,570 goes to interest and only about $2,633 goes to principal. After one year, the buyer's equity from principal payments is only about 1% of the original loan. This is why selling a home in the first few years is often a financial loss: the transaction costs of buying and selling exceed the equity built.

Worked Example 6: For the $240,000 loan at 6.5% for 30 years, compute the first month's split between interest and principal.
- Monthly rate: 0.065 / 12 ≈ 0.0054167.
- First month's interest: $240,000 × 0.0054167 ≈ $1,300.
- Payment: $1,516.96.
- First month's principal: $1,516.96 - $1,300 = $216.96.
- New balance: $240,000 - $216.96 = $239,783.04.
- First-year principal: about $2,633; first-year interest: about $15,570.

The first-month calculation makes the amortization structure concrete. Of the $1,516.96 payment, $1,300  nearly 86%  goes to interest, and only $216.96 goes to principal. The buyer is paying mostly interest in the early years, which is why the loan balance declines slowly at first. This is not a trick or a flaw; it is the arithmetic of a fixed payment applied to a large balance at a positive interest rate. Understanding it is what allows a buyer to evaluate refinancing, extra payments, and the timing of a sale.

Worked Example 7 (Extra payments): If the buyer adds $200 per month to the payment, how much faster is the loan paid off?
- Extra $200 per month reduces the principal faster, which reduces future interest.
- Payoff time with $1,716.96 per month on $240,000 at 6.5%: about 25 years and 4 months.
- Interest saved: roughly $70,000.
- The $200 extra payment saves far more than $200 × the number of months, because it eliminates interest that would have accrued.

Extra payments are one of the most powerful tools available to a homeowner, because every dollar of extra principal eliminates all future interest on that dollar. The savings compound over the life of the loan, and they can be substantial even for modest extra payments. The example shows a $200 monthly extra payment cutting nearly five years off the loan and saving about $70,000 in interest  a return that is difficult to match with other investments, especially on a risk-adjusted basis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CLOSING COSTS AND THE TOTAL COST OF BUYING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Buying a home involves a set of one-time costs collectively called closing costs. They typically total 2% to 5% of the purchase price, and they are paid at the closing of the transaction. The largest components are lender fees (origination, underwriting, appraisal), title insurance and title search, recording fees, prepaid property taxes and insurance, and attorney fees in some states. The buyer should expect to pay these costs in addition to the down payment, and they should be budgeted from the start.

The seller also pays closing costs, typically 6% to 8% of the sale price, which covers the real estate agent commissions, title insurance, transfer taxes, and other fees. This is why selling a home shortly after buying it is often a loss: the buyer pays 2%–5% to buy, the seller pays 6%–8% to sell, and the round-trip transaction cost of 8%–13% can easily exceed any equity built in a short holding period. A home that is bought for $300,000 and sold for $300,000 a year later might net the seller only about $276,000 after selling costs  a loss of $24,000 before counting the closing costs paid at purchase.

Worked Example 8 (Closing costs): A buyer purchases a $300,000 home with closing costs of 3%. What is the total cash needed at closing, assuming a 20% down payment?
- Down payment: $300,000 × 0.20 = $60,000.
- Closing costs: $300,000 × 0.03 = $9,000.
- Total cash needed: $60,000 + $9,000 = $69,000.
- This is $9,000 more than the down payment alone, which is a common surprise for first-time buyers.

The example shows why the down payment is not the only cash requirement. The buyer needs the down payment plus closing costs, and in some cases also prepaid taxes and insurance, an emergency fund, and moving costs. The total cash needed at closing can easily be 25% to 30% of the purchase price, not just the 20% down payment. A buyer who has saved exactly 20% and no more may not be able to close the transaction.

Worked Example 9 (Round-trip transaction cost): A buyer purchases a $300,000 home, pays 3% in closing costs, and sells it two years later for $310,000, paying 7% in selling costs. What is the net gain or loss, ignoring mortgage payments and equity?
- Purchase total: $300,000 + $9,000 = $309,000.
- Sale proceeds: $310,000 × (1 - 0.07) = $288,300.
- Net loss: $309,000 - $288,300 = $20,700.
- Despite the home appreciating $10,000, the buyer lost $20,700 because of transaction costs.

The example makes the transaction-cost point vividly. The home appreciated, but the buyer still lost money because the round-trip transaction costs (10% of the purchase price) exceeded the appreciation. This is why the standard advice is that buying makes sense only if you plan to stay for at least five years: the transaction costs need to be amortized over a longer holding period, and the equity built through principal payments needs time to accumulate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE 28% AFFORDABILITY GUIDELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Affordability Guideline (28% Rule):
Total monthly housing costs (rent or PITI) should generally not exceed 28% of gross monthly income.

The 28% rule is a standard guideline used by lenders and financial planners to estimate how much housing a household can afford. It is based on the idea that housing should consume a manageable fraction of income, leaving room for other necessities (food, transportation, healthcare), savings, and discretionary spending. The rule is applied to gross income, not net income, which means the actual burden on take-home pay is somewhat higher than 28%.

The rule is a guideline, not a law. In high-cost housing markets  San Francisco, New York, Boston  many households spend 40% or more of income on housing, because the alternative is not living there. In low-cost markets, households may spend less than 28% and have more room for other goals. The rule is most useful as a sanity check: a household spending 50% of income on housing is in a precarious position, with little margin for unexpected expenses, while a household spending 20% has significant flexibility.

Lenders use a related metric called the debt-to-income ratio (DTI), which includes housing costs plus other debt payments (car loans, student loans, credit cards) and is typically capped at 36% to 43% for mortgage approval. The 28% rule focuses only on housing, while DTI includes all debt. Both are useful, and both should be checked before committing to a mortgage.

Worked Example 10: A household has a gross monthly income of $6,000. What is the maximum housing cost under the 28% rule?
- Maximum housing cost: $6,000 × 0.28 = $1,680.
- If the household's net income is $4,500, the housing cost is 37% of take-home pay, which feels more burdensome than the 28% of gross income suggests.

The example shows how the rule is applied and why the gross-versus-net distinction matters. The 28% of gross income is a reasonable upper limit, but the same housing cost is a larger fraction of take-home pay, and it is take-home pay that actually pays the bills. A household that is at the 28% limit of gross income may feel stretched if its tax and deduction burden is high. The rule is therefore a starting point, not a final answer, and the household's actual budget should be the ultimate test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. RENTING VS. BUYING: WHEN EACH MAKES SENSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The decision between renting and buying is not about which is universally better; it is about which fits the household's circumstances. The following conditions are the most important determinants.

When Renting Makes More Sense:
- You plan to move within 3–5 years (closing costs of 2%–5% when buying and 6%–8% when selling eat up short-term equity).
- You want predictable monthly costs with no surprise repair bills.
- You value flexibility to change jobs, cities, or living situations.
- You have limited savings for a down payment and closing costs.
- The local market has high home prices relative to rents, making the rent-versus-buy math unfavorable.

The short-horizon case is the most important. If you plan to move within a few years, the transaction costs of buying and selling will almost certainly exceed any equity you build, and you may end up losing money on the transaction even if the home appreciates. The flexibility of renting  the ability to move without selling  is worth a great deal in a period of career change, relationship change, or uncertainty about location.

When Buying Makes More Sense:
- You plan to stay 5+ years, have a stable income, and have saved a down payment + emergency fund.
- You want to lock in fixed P&I payments and build long-term home equity.
- You value the stability and control of owning your home.
- The local market has reasonable prices relative to rents, and you can afford the full PITI-plus-maintenance cost.
- You are prepared for the responsibility of maintenance and the possibility of unexpected repairs.

The long-horizon case is the most important for buying. Over 5+ years, the transaction costs are amortized, the equity builds, and the fixed-rate mortgage payment becomes a hedge against rising rents. The stability of owning  no landlord can raise the rent or sell the property out from under you  is a genuine benefit that does not appear in the spreadsheets. And over decades, the combination of equity and appreciation can be a substantial source of wealth.

A break-even analysis can formalize the comparison. The idea is to find the number of years after which the total cost of buying (including transaction costs, mortgage payments, taxes, insurance, maintenance, and the opportunity cost of the down payment) equals the total cost of renting. This break-even point is typically in the 4–7 year range, depending on the local market, the size of the down payment, and the assumptions about rent growth and home appreciation. If the household expects to stay longer than the break-even point, buying is likely better; if shorter, renting is likely better.

Worked Example 11 (Simplified break-even): A household is choosing between renting at $1,800 per month and buying a $300,000 home with 20% down at 6.5% for 30 years, PITI-plus-maintenance of $2,050 per month, and closing costs of $9,000. Assume rents and home values both stay flat for simplicity, and ignore the opportunity cost of the down payment. How many years until buying catches up?
- Monthly difference: $2,050 - $1,800 = $250 more for buying.
- Upfront difference: $69,000 (down payment + closing) - $0 (rental deposit) = $69,000, but the down payment is equity, so only the closing costs ($9,000) are a true loss.
- Break-even: $9,000 / $250 ≈ 36 months = 3 years.

The break-even calculation is approximate but useful. It says that after about three years, the closing costs are recovered by the monthly savings of renting versus buying (in this case, buying is more expensive monthly, so the comparison actually depends on the equity built). A more complete analysis would include the principal portion of the mortgage payment as equity, the opportunity cost of the down payment, and the expected rent growth. The point of the simplified version is to show that the break-even is not infinite and not zero  it is a specific number of years that can be estimated and compared to the household's expected holding period.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and costly, and most of them come from underestimating the full cost of ownership or from misunderstanding the structure of a mortgage.

• Comparing rent to the mortgage payment only. The true cost of ownership is PITI plus maintenance, which can be 30%–50% higher than the mortgage payment. Comparing rent to P&I alone makes buying look cheaper than it is.

• Forgetting closing costs. The down payment is not the only upfront cash needed. Closing costs of 2%–5% of the purchase price can add tens of thousands of dollars, and a buyer who has saved exactly 20% may not be able to close.

• Underestimating maintenance. The 1% rule of thumb is a minimum, and older homes can require much more. A buyer who budgets nothing for maintenance will face surprise bills that can destabilize the budget.

• Assuming home prices always rise. Homes can lose value, and a buyer who needs to sell in a down market may lose money even after years of ownership. The transaction costs make the loss worse.

• Ignoring the opportunity cost of the down payment. The cash used for the down payment could have been invested. The return on that cash is a real cost of buying, even though it does not appear in any bill.

• Choosing a 30-year mortgage without considering a 15-year. The 30-year payment is lower, but the total interest is much higher. The buyer who can afford the 15-year payment saves enormous amounts over the life of the loan.

• Forgetting about PMI. A down payment of less than 20% adds PMI, which is a real cost that does not build equity. The cost of PMI should be included in the comparison.

• Selling too soon. The round-trip transaction costs of 8%–13% can exceed the equity built in the first several years, turning an appreciating home into a financial loss.

Every one of these errors disappears if the full cost of ownership is calculated honestly and the holding period is considered carefully. The comparison is not "monthly payment versus rent" but "total cost of buying over the expected holding period versus total cost of renting over the same period."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Loan principal = Home Price - Down Payment; putting 20% down avoids PMI. The down payment reduces the monthly payment and the total interest, and it avoids the extra cost of PMI.

• A 15-year mortgage has higher monthly payments than a 30-year mortgage, but saves massive amounts of interest. The 15-year payment on a $240,000 loan is about 33% higher, but the total interest is less than half.

• True homeownership cost includes PITI (Principal, Interest, Taxes, Insurance) plus maintenance and closing costs. The mortgage payment is only about two-thirds of the true monthly cost, and the upfront costs can add 25%–30% to the purchase price.

• Keep housing costs around or below 28% of gross monthly income. The rule is a guideline, not a law, and the actual budget should be the ultimate test.

• Amortization means most of the early payment goes to interest, not principal. Equity builds slowly at first and then accelerates, which is why selling too soon often results in a loss.

• Closing costs of 2%–5% when buying and 6%–8% when selling make the round-trip transaction cost 8%–13% of the purchase price. This is the reason buying makes sense only if you plan to stay for at least five years.

• Renting and buying each have conditions under which they make more sense. Renting is better for short horizons, flexibility, and limited savings; buying is better for long horizons, stability, and the ability to build equity.

• The break-even horizon is typically 4–7 years, depending on the market, the down payment, and the assumptions about rent growth and home appreciation. If you expect to stay longer than the break-even, buying is likely better.

• PMI and discount points are real costs that affect the comparison. A smaller down payment adds PMI, and points buy down the rate in exchange for an upfront payment that takes years to recover.

• Housing is the largest item in most household budgets, and the decision to rent or buy is one of the most consequential financial decisions a household makes. The arithmetic does not dictate the answer, but it makes the trade-offs explicit, which is the best basis for a good decision.
`,
  examples: [
    "A 15% down payment on a $250,000 home is $37,500, leaving a mortgage principal of $212,500.",
    "2 mortgage points on a $200,000 loan cost 2% × $200,000 = $4,000 upfront at closing.",
    "If P&I is $1,400/mo, annual property tax is $3,600 ($300/mo), and insurance is $1,200/yr ($100/mo), total PITI is $1,800/mo.",
    "With a gross monthly income of $6,000, the 28% housing guideline suggests a maximum housing cost of $1,680/mo.",
    "On a $200,000 mortgage at 6% APR, Month 1 interest is $200,000 × (0.06/12) = $1,000.",
    "30-year vs. 15-year: $240,000 at 6.5% for 30 years costs $1,516.96/mo and $306,105.60 in interest; at 6.0% for 15 years it costs $2,025.26/mo and $124,546.80 in interest.",
    "PMI cost: $270,000 loan at 0.8% annual PMI is $2,160/year, or $180/month, $10,800 over five years.",
    "Closing costs: 3% of a $300,000 home is $9,000, so a 20% down payment plus closing costs requires $69,000 cash.",
    "Round-trip loss: buy at $300,000 with 3% closing, sell at $310,000 with 7% selling costs → net loss of about $20,700.",
    "Amortization: first-month interest on $240,000 at 6.5% is $1,300, leaving only $216.96 of the $1,516.96 payment for principal.",
    "Extra payments: adding $200/month to a $240,000 loan at 6.5% pays it off about 4.5 years early and saves roughly $70,000 in interest.",
    "Discount points: 1 point ($2,400) to cut the rate from 6.5% to 6.25% saves $39.24/month and breaks even in about 61 months.",
    "28% rule on $6,000 gross income: $1,680 maximum housing cost, which is about 37% of $4,500 take-home pay.",
    "True cost of ownership: P&I of $1,400 plus tax $300, insurance $100, and maintenance $250 totals $2,050/month.",
    "Down payment plus closing costs on a $300,000 home with 20% down and 3% closing: $60,000 + $9,000 = $69,000 cash.",
  ],
};

export default topic;