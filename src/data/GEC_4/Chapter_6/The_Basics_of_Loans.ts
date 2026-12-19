// filename: the-basics-of-loans.ts

const topic = {
  id: "the-basics-of-loans",
  title: "The Basics of Loans",
  summary:
    "Understand loan terminology including principal, term, APR, and secured versus unsecured loans, calculate fixed monthly payments with the installment loan formula, compute total paid and total interest, read and construct an amortization schedule, and evaluate how term length and extra payments change the true cost of borrowing.",
  details: `
Whether borrowing for a car, education, or a home, understanding how installment loans work helps you evaluate true borrowing costs and avoid predatory terms. A loan is one of the most common financial commitments a person makes, and it is also one of the most frequently misunderstood. The advertised monthly payment tells you very little about what a loan will actually cost; two loans with the same monthly payment can differ by thousands of dollars in total interest, and two loans with the same interest rate can differ by years in payoff time. The purpose of this topic is to make the structure of an installment loan visible, so that the true cost can be computed rather than guessed.

The central idea is that an installment loan is a fixed payment applied to a declining balance. The payment is level  the same every month  but the composition of the payment changes: early payments are mostly interest, and later payments are mostly principal. This is called amortization, and it is the key to understanding why paying extra early saves so much, why refinancing at a lower rate helps, and why a longer term is not actually cheaper even though the monthly payment is lower. The lender's profit comes from the interest, and the interest is computed on the outstanding balance, so the faster the balance falls, the less interest accrues.

The mathematics has two parts. The first is the payment formula, which answers "what will my monthly payment be?" given the principal, the rate, and the term. It is derived from the same compound interest principles used in savings, applied in reverse: the loan balance grows at the interest rate, and the payments must exactly offset that growth over the term, leaving a zero balance at the end. The second is the amortization schedule, which breaks the payment into its interest and principal components month by month. The schedule is the practical tool for understanding a loan, because it shows exactly how much of each payment goes to the lender and how much goes to reducing the debt.

This topic covers the essential loan terminology and the distinction between secured and unsecured loans, the installment loan payment formula and the computation of total paid and total interest, the construction and interpretation of an amortization schedule, the effect of changing the term, and the effect of extra payments. Throughout, the emphasis is on understanding the mechanics, because a borrower who understands the mechanics can compare offers intelligently and avoid the terms that quietly cost the most.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. KEY LOAN TERMINOLOGY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Principal (P): The amount borrowed.

The principal is the amount of money the borrower actually receives from the lender, and it is the base on which interest is computed. It is not necessarily the purchase price of the item being financed: if you buy a $25,000 car with a $5,000 down payment, the principal is $20,000, not $25,000. It may also include fees that are rolled into the loan, such as origination fees or taxes, which is why the principal can be larger than the price you negotiated. Understanding what is included in the principal is the first step in evaluating a loan, because every dollar of principal generates interest for the life of the loan.

- Term (t): The length of time to repay the loan (usually in years).

The term is the period over which the loan is repaid. Common terms are 3 to 7 years for auto loans, 10 to 25 years for student loans, and 15 or 30 years for mortgages. The term has a large effect on both the monthly payment and the total interest: a longer term lowers the monthly payment but raises the total interest, because the borrower pays interest for more months. The term is therefore the most important variable for the borrower to choose deliberately, because it is the one that determines the trade-off between affordability now and cost over time.

- APR (Annual Percentage Rate): The annual cost of borrowing, including interest and certain fees.

The APR is the standardized measure of the cost of borrowing. It includes the nominal interest rate plus certain fees, expressed as an annual percentage, so that different loan offers can be compared on a like-for-like basis. The APR is required by law to be disclosed for most consumer loans, precisely because it lets borrowers compare offers that may have different fee structures or different rate conventions. A loan with a lower nominal rate but high fees can have a higher APR than a loan with a slightly higher nominal rate but low fees, and the APR is the number that reveals this. When comparing loan offers, the APR is the first number to look at.

- Secured vs. Unsecured Loan:
  - Secured loans (mortgages, auto loans) are backed by collateral; if you default, the lender can seize the asset.
  - Unsecured loans (personal loans, credit cards) have no collateral and usually carry higher interest rates.

The distinction between secured and unsecured loans is fundamental to understanding interest rates. A secured loan is backed by an asset  the car, the house  that the lender can repossess if the borrower defaults. This collateral reduces the lender's risk, because even if the borrower stops paying, the lender can recover some of the money by selling the asset. The reduced risk is passed on to the borrower in the form of a lower interest rate. An unsecured loan has no such collateral, so the lender's only recourse is to pursue the borrower through collections or the courts, which is expensive and uncertain. The higher risk is reflected in a higher interest rate.

This is why credit card interest rates are so much higher than mortgage rates: a credit card is an unsecured revolving loan with no collateral, while a mortgage is a secured loan backed by a valuable asset. The difference in rates  often 20% or more for credit cards versus 6% or 7% for mortgages  is the price of that difference in risk. Understanding this helps borrowers make sense of why some forms of debt are much more expensive than others, and why it is worth avoiding unsecured debt whenever possible.

Worked Example 1 (Secured vs. unsecured): A borrower is comparing a $20,000 auto loan at 7% APR for 5 years with a $20,000 personal loan at 14% APR for 5 years. How much more does the unsecured loan cost?
- Auto loan payment: 20,000 × (0.07/12) / [1 - (1 + 0.07/12)^(-60)] ≈ $396.02/month; total paid ≈ $23,761.
- Personal loan payment: 20,000 × (0.14/12) / [1 - (1 + 0.14/12)^(-60)] ≈ $465.37/month; total paid ≈ $27,922.
- The unsecured loan costs about $4,161 more in total interest.

The comparison shows the real cost of the secured/unsecured distinction. The personal loan's higher rate adds about $4,161 over five years, which is a substantial premium for the convenience of not pledging collateral. The secured loan is cheaper because the lender's risk is lower, and the borrower benefits from that lower risk through a lower rate. This is why it is generally better to use secured financing when a large purchase is involved and the asset can serve as collateral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE INSTALLMENT LOAN PAYMENT FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a fixed-rate loan repaid in equal monthly installments:

  PMT = P × (r / n) / [ 1 - (1 + r / n)^(-n × t) ]

Where:
- PMT = Monthly payment
- P = Loan principal
- r = Annual interest rate (as a decimal)
- n = 12 (monthly payments per year)
- t = Loan term in years

The formula looks complex, but its structure is logical. The numerator P × (r/n) is the first month's interest on the full principal  what the payment would be if the loan were interest-only. The denominator 1 - (1 + r/n)^(-n×t) is a correction that amortizes the principal over the term. When the term is very long, the denominator is close to 1 and the payment is close to the interest-only amount plus a small principal component. When the term is short, the denominator is small and the payment is much larger than the interest-only amount, because the principal must be repaid quickly.

The intuition behind the formula is that the loan balance grows by the monthly interest rate each month, and the payment must exactly offset that growth over the term so that the balance reaches zero at the end. The formula is the solution to that requirement: it is the level payment that makes the balance zero after n×t months. An alternative way to see it is to think of the loan as a series of future payments, each of which is discounted back to the present at the monthly interest rate. The sum of the discounted payments equals the principal, and the formula is the solution for the payment amount.

Total Amount Paid and Total Interest:
  Total Paid = PMT × n × t
  Total Interest = Total Paid - P

These two formulas are simple but important. The total paid is the monthly payment multiplied by the total number of payments, and the total interest is the difference between the total paid and the principal. The total interest is the true cost of borrowing  the amount the borrower pays for the privilege of using the lender's money  and it is often much larger than borrowers expect. A loan that looks affordable on a monthly basis can cost tens of thousands of dollars in interest over its life, and the total interest calculation is what makes that visible.

Worked Example 2: You borrow $12,000 at 6% APR for 4 years (monthly payments). Find the monthly payment, total paid, and total interest.
- P = 12,000, r/n = 0.06/12 = 0.005, n×t = 48.
- PMT = 12,000 × 0.005 / [ 1 - (1.005)^(-48) ].
- (1.005)^(-48) ≈ 0.787098.
- 1 - 0.787098 = 0.212902.
- PMT = 60 / 0.212902 ≈ $281.82 per month.
- Total Paid = $281.82 × 48 = $13,527.36.
- Total Interest = $13,527.36 - $12,000 = $1,527.36.

The total interest of $1,527.36 is about 12.7% of the principal, which is a useful way to express the cost: the borrower pays about 12.7% of the loan amount in interest over four years, even though the annual rate is 6%. The gap between the rate and the total interest percentage exists because the interest is paid over four years, not one, and because the balance declines slowly at first. The check is to verify that the payment is larger than the first month's interest: $281.82 is greater than $60, so the loan is amortizing, as it must.

Worked Example 3 (The effect of term): Compare the $12,000 loan at 6% for 3 years, 4 years, and 6 years.
- 3 years (36 months): PMT = 12,000 × 0.005 / [1 - (1.005)^(-36)] ≈ $365.06; total paid ≈ $13,142.16; interest ≈ $1,142.16.
- 4 years (48 months): PMT ≈ $281.82; total paid ≈ $13,527.36; interest ≈ $1,527.36.
- 6 years (72 months): PMT = 12,000 × 0.005 / [1 - (1.005)^(-72)] ≈ $199.29; total paid ≈ $14,348.88; interest ≈ $2,348.88.

The comparison shows the central trade-off of loan terms. The 6-year loan has the lowest monthly payment  $199.29 versus $365.06 for the 3-year loan  but the total interest is more than double: $2,348.88 versus $1,142.16. The borrower who chooses the longer term for affordability pays for that affordability with a much larger total cost. This is the single most important lesson in the topic: a lower monthly payment is not a cheaper loan, and the two should never be confused.

Worked Example 4 (Rate sensitivity): Compare the $12,000 loan at 6% and at 9% for 4 years.
- At 6%: PMT ≈ $281.82; total interest ≈ $1,527.36.
- At 9%: PMT = 12,000 × 0.0075 / [1 - (1.0075)^(-48)] ≈ $298.62; total interest ≈ $2,333.76.
- The 3-point rate increase adds about $806 in total interest.

The rate sensitivity is smaller than the term sensitivity for a loan of this size, but it is still meaningful. A 3-point rate difference adds about $806 over four years  enough to matter, especially on larger loans or longer terms. This is why shopping for a lower rate is worthwhile, and why a better credit score (which earns lower rates) has real financial value. On a mortgage, where the principal and term are much larger, a 3-point rate difference can mean tens of thousands of dollars.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. AMORTIZATION: HOW EACH PAYMENT IS SPLIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each monthly payment covers:
1. Interest for that month: Month's Interest = Current Balance × (r / 12)
2. Principal reduction: Principal Paid = PMT - Month's Interest
3. New Balance = Current Balance - Principal Paid

The amortization schedule is the month-by-month record of how each payment is divided between interest and principal. It is the most revealing document in a loan, because it shows exactly where the money goes. The mechanism is simple: the lender computes the interest for the month on the outstanding balance, takes that amount from the payment, and applies the remainder to the principal. The new balance is then the old balance minus the principal paid, and the process repeats the next month.

The consequence of this mechanism is that the interest portion is largest at the start, when the balance is largest, and smallest at the end, when the balance is nearly zero. The principal portion does the opposite: it is smallest at the start and largest at the end. The payment itself is constant, so the split shifts gradually over the life of the loan, with the crossover point depending on the rate and term. For a 30-year mortgage at 6%, the crossover  the point at which more than half the payment goes to principal  does not occur until roughly the 19th year. For a 4-year auto loan, it occurs much earlier.

For the $12,000 loan above (PMT = $281.82):
- Month 1:
  - Interest = $12,000 × 0.005 = $60.00.
  - Principal = $281.82 - $60.00 = $221.82.
  - New Balance = $12,000 - $221.82 = $11,778.18.
- Month 2:
  - Interest = $11,778.18 × 0.005 = $58.89.
  - Principal = $281.82 - $58.89 = $222.93.
  - New Balance = $11,778.18 - $222.93 = $11,555.25.

Notice that early payments go more toward interest, and over time, a larger share goes toward principal.

The two-month example makes the pattern visible. In month 1, the interest is $60.00 and the principal is $221.82  about 21% of the payment goes to interest. In month 2, the interest has fallen to $58.89 and the principal has risen to $222.93, because the balance is smaller. The changes are small month to month, but they compound over the life of the loan. By the final months, the interest is a few dollars and nearly the entire payment goes to principal.

Worked Example 5 (Building a partial amortization schedule): For the $12,000 loan at 6% for 4 years, complete the first three months of the schedule.
- Month 1: interest $60.00, principal $221.82, balance $11,778.18.
- Month 2: interest $11,778.18 × 0.005 = $58.89, principal $281.82 - $58.89 = $222.93, balance $11,555.25.
- Month 3: interest $11,555.25 × 0.005 = $57.78, principal $281.82 - $57.78 = $224.04, balance $11,331.21.

The three-month schedule shows the gradual shift in composition. The interest falls by about $1.11 per month and the principal rises by the same amount, because the payment is fixed. Over 48 months, this gradual shift accumulates to the full repayment of the loan. The schedule is tedious to build by hand for a full term, but a spreadsheet or financial calculator produces it instantly, and the first few months are enough to understand the pattern.

Worked Example 6 (Early versus late payments): Compare the split in month 1 and month 47 of the $12,000 loan.
- Month 1: interest $60.00, principal $221.82.
- Month 47: the balance before the payment is about $280.42, so interest is $280.42 × 0.005 = $1.40, and principal is $281.82 - $1.40 = $280.42.
- Month 48: the balance is zero after the payment, so the final payment is almost entirely principal.

The comparison is dramatic: in month 1, 21% of the payment goes to interest; in month 47, only about 0.5% does. The borrower who looks only at the early payments sees mostly interest, and the borrower who looks only at the late payments sees mostly principal. The full picture, which the amortization schedule provides, is that the loan is gradually converting from an interest-heavy obligation to a principal-heavy one, and the total interest is the sum of all those monthly interest amounts.

Worked Example 7 (The cost of extra payments): If the borrower adds $50 per month to the payment, how much interest is saved and how much sooner is the loan paid off?
- With $50 extra, the payment becomes $331.82.
- The loan is paid off in about 42 months instead of 48, saving about 6 months.
- Total interest falls from about $1,527 to about $1,330, a saving of about $197.

The extra payment is small  $50 per month  but the saving is meaningful. The reason is that every extra dollar of principal eliminates all future interest on that dollar, and the earlier in the loan the extra payment is made, the more future interest is eliminated. The effect is largest for long-term loans with high balances, such as mortgages, where a modest extra payment can save tens of thousands of dollars and cut years off the term. This is the practical payoff of understanding amortization: it reveals where the leverage is.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. COMPARING LOAN OFFERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The practical purpose of this topic is to help borrowers compare loan offers intelligently. Three numbers matter most: the monthly payment, the total interest, and the APR. Each answers a different question, and a complete comparison uses all three.

• The monthly payment answers "can I afford this?" It is the cash-flow number, and it is the one that lenders and borrowers focus on. But it is the least informative number for comparing offers, because a lower payment can always be achieved by lengthening the term, which raises the total cost.

• The total interest answers "what will this cost me?" It is the sum of all the interest payments over the life of the loan, and it is the number that reveals the true cost. Two loans with the same monthly payment can have very different total interest if their terms differ, and two loans with the same term can have different total interest if their rates differ.

• The APR answers "how expensive is this loan relative to others?" It normalizes for fees and rate conventions, so that offers can be compared on a like-for-like basis. The APR is the number to use when comparing offers from different lenders, because it is the only number that accounts for fees as well as rate.

A complete comparison also considers the term, the fees, the prepayment penalties, and the flexibility of the loan. A loan with a slightly higher APR but no prepayment penalty may be better for a borrower who plans to pay it off early, because the penalty would erase the advantage of the lower rate. A loan with a slightly higher monthly payment but a shorter term may be better for a borrower who can afford it, because the total interest is lower. The numbers do not make the decision alone; they inform it.

Worked Example 8 (Comparing two offers): A borrower is offered two loans for $15,000:
- Offer A: 7% APR for 5 years, no fees.
- Offer B: 6.5% APR for 5 years, with a $300 origination fee rolled into the loan.
Which is better?
- Offer A: PMT = 15,000 × (0.07/12) / [1 - (1 + 0.07/12)^(-60)] ≈ $297.02; total paid ≈ $17,821.20.
- Offer B: principal becomes $15,300; PMT = 15,300 × (0.065/12) / [1 - (1 + 0.065/12)^(-60)] ≈ $299.34; total paid ≈ $17,960.40.
- Offer A is better by about $139 in total cost, despite the higher nominal rate, because Offer B's fee raises the principal.

The comparison shows why the nominal rate is not the only number to consider. Offer B has a lower rate but a higher effective cost, because the fee is rolled into the principal and generates interest over the life of the loan. The APR would reveal this: Offer B's APR would be higher than 6.5% because of the fee, and likely higher than Offer A's 7%. The lesson is to compare APRs and total costs, not just nominal rates.

Worked Example 9 (Refinancing): A borrower has a $200,000 mortgage at 7% for 30 years and is considering refinancing to 5.5% for 30 years. Ignoring closing costs, how much is saved?
- Original payment: 200,000 × (0.07/12) / [1 - (1 + 0.07/12)^(-360)] ≈ $1,330.60/month; total paid ≈ $479,016.
- Refinanced payment: 200,000 × (0.055/12) / [1 - (1 + 0.055/12)^(-360)] ≈ $1,135.58/month; total paid ≈ $408,809.
- Saving: about $70,207 in total interest, plus $195 per month in cash flow.

The refinancing example shows the power of a rate reduction on a large, long-term loan. A 1.5-point reduction saves about $70,000 over the life of the mortgage and reduces the monthly payment by about $195. The saving is much larger than it would be on a small auto loan because the principal and term are much larger. This is why homeowners watch mortgage rates closely and refinance when the reduction is large enough to justify the closing costs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and costly, and most of them come from focusing on the monthly payment at the expense of the total cost.

• Comparing loans by monthly payment only. A lower payment can always be achieved by lengthening the term, which raises the total interest. The monthly payment is a cash-flow number, not a cost number.

• Using the annual rate instead of the monthly rate. The formula uses r/n, where n = 12 for monthly payments. Using r instead of r/12 produces a payment that is much too large.

• Forgetting to multiply the term by 12. The exponent is n × t, the total number of payments, not t alone. A 5-year loan has 60 monthly payments, not 5.

• Ignoring fees and the APR. A lower nominal rate with a high fee can be more expensive than a slightly higher rate with no fee. The APR is the number that accounts for this.

• Assuming the interest portion is constant. The interest portion declines each month as the balance falls, and the principal portion rises. A borrower who budgets for a constant interest portion will be confused by the actual schedule.

• Not checking for prepayment penalties. A loan with a prepayment penalty can cost more than expected if the borrower pays it off early, which erases the benefit of a lower rate.

• Overlooking the total interest. The total interest is the true cost of borrowing, and it can be much larger than borrowers expect, especially on long-term loans. The monthly payment does not reveal it.

Every one of these errors disappears if the borrower computes the total interest and the APR, and reads the amortization schedule for the first few months. The numbers are all disclosed by the lender, and the borrower who reads them has a much better basis for comparison.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Use the installment loan formula PMT = P(r/n) / [1 - (1 + r/n)^(-nt)] to find fixed monthly payments. It is the level payment that pays off the loan, including interest, in exactly n × t months.

• Shorter loan terms mean higher monthly payments, but dramatically less total interest paid. A 6-year loan on $12,000 at 6% has a lower payment than a 3-year loan, but more than double the total interest.

• Total paid = PMT × n × t, and total interest = total paid - P. These two numbers reveal the true cost of a loan, which the monthly payment alone does not.

• Amortization shifts each payment from mostly interest early on to mostly principal near the end. The interest portion is computed on the outstanding balance, so it is largest at the start and smallest at the end.

• Making extra payments toward principal reduces total interest and shortens the loan term. The earlier the extra payment, the more future interest it eliminates, which is why extra payments early in a long-term loan are so powerful.

• Secured loans are backed by collateral and carry lower rates; unsecured loans have no collateral and carry higher rates. The difference in rates reflects the difference in the lender's risk.

• The APR is the standardized measure of the cost of borrowing, including fees, and it is the number to use when comparing offers from different lenders. The nominal rate alone can be misleading.

• Comparing loans requires three numbers: the monthly payment (affordability), the total interest (cost), and the APR (comparability). A complete comparison uses all three, and also considers the term, fees, and prepayment penalties.

• Refinancing at a lower rate can save substantial amounts on large, long-term loans. The saving is proportional to the principal and the term, which is why refinancing matters most for mortgages.

• A borrower who understands the mechanics of a loan can compare offers intelligently, avoid the terms that quietly cost the most, and use extra payments to reduce the total cost. The mechanics are not difficult; they are just rarely explained clearly.
`,
  examples: [
    "Monthly payment on a $10,000 loan at 6% for 3 years: 10000(0.005) / (1 - 1.005^-36) ≈ $304.22.",
    "For that $10,000 loan, total paid is $304.22 × 36 = $10,951.92, so total interest is $951.92.",
    "Month 1 interest on a $10,000 loan at 6% APR is $10,000 × (0.06/12) = $50.00.",
    "If Month 1 payment is $304.22 and interest is $50.00, principal paid is $254.22.",
    "Extending a loan from 3 years to 6 years lowers the monthly payment but roughly doubles total interest.",
    "$12,000 at 6% for 4 years: PMT ≈ $281.82, total paid ≈ $13,527.36, total interest ≈ $1,527.36.",
    "$12,000 at 6% for 3, 4, and 6 years: interest of $1,142.16, $1,527.36, and $2,348.88  the longer term costs more than double.",
    "$12,000 at 6% for 4 years: month 1 interest $60.00, principal $221.82, balance $11,778.18; month 2 interest $58.89, principal $222.93.",
    "Secured vs. unsecured: $20,000 at 7% for 5 years costs about $23,761; at 14% it costs about $27,922  $4,161 more.",
    "Extra payments: adding $50/month to a $12,000 loan at 6% for 4 years pays it off about 6 months early and saves about $197.",
    "Fee comparison: $15,000 at 7% with no fee costs about $17,821; at 6.5% with a $300 fee costs about $17,960  the lower rate is not cheaper.",
    "Refinancing: $200,000 at 7% for 30 years costs about $479,016; at 5.5% it costs about $408,809  a saving of about $70,207.",
    "Rate sensitivity: $12,000 at 6% for 4 years costs $1,527 in interest; at 9% it costs $2,334  $806 more.",
    "APR vs. nominal rate: a loan with a low nominal rate but high fees can have a higher APR than a loan with a slightly higher rate and no fees.",
    "Amortization shift: in month 1 of the $12,000 loan, 21% of the payment goes to interest; in month 47, less than 1%.",
  ],
};

export default topic;