// filename: understanding-student-loans.ts

const topic = {
  id: "understanding-student-loans",
  title: "Understanding Student Loans",
  summary:
    "Compare federal subsidized, unsubsidized, and private student loans, calculate simple daily interest accrued during school, understand capitalization and its long-term cost, evaluate standard, graduated, extended, and income-driven repayment plans, and apply strategies that minimize the total cost of borrowing.",
  details: `
Student loans help finance higher education, but because interest can accumulate while you are still in school, understanding loan types and repayment options is essential before borrowing. A student loan is unusual among consumer loans in that the borrower typically has no income, no credit history, and no collateral at the time of borrowing. The lender is therefore relying heavily on the future earning power that the education is expected to produce, and the structure of the loan reflects that: repayment is deferred until after graduation, interest may or may not accrue during school depending on the loan type, and the repayment plans are designed to accommodate a borrower whose income starts low and rises over time.

The single most important distinction in this topic is between subsidized and unsubsidized loans, and it is a distinction that can cost or save thousands of dollars. A subsidized loan is one in which the government pays the interest while the borrower is in school, during the grace period, and during approved deferment. The borrower's balance stays at the original principal until repayment begins. An unsubsidized loan is one in which the borrower is responsible for the interest from the day the loan is disbursed, even while in school. If the borrower does not pay it, the interest is added to the principal at repayment  a process called capitalization  and the borrower then pays interest on that larger principal for the entire repayment period. Two loans with the same face amount and the same interest rate can therefore cost very different amounts, because one accumulates interest during school and the other does not.

The second key concept is that federal student loans use simple daily interest, computed on the outstanding principal. This makes the interest easy to calculate and easy to understand: it accrues at a constant daily rate, and it does not compound during school (though it does capitalize at repayment, which has a compounding-like effect). The daily interest formula is a direct application of the simple interest formula from earlier topics, and it is worth understanding because it allows the borrower to estimate the cost of deferral, the benefit of paying interest during school, and the effect of capitalization.

The third key concept is the repayment plan. The standard plan is a 10-year fixed-payment plan with the lowest total interest. The graduated plan starts with lower payments that increase over time, which costs more in total interest. The extended plan stretches repayment to as long as 25 years, which lowers the monthly payment but raises the total interest substantially. The income-driven plans cap the monthly payment at a percentage of discretionary income and forgive the remaining balance after 20 to 25 years of qualifying payments, which can be valuable for borrowers with high debt relative to income but can also result in a large tax bill on the forgiven amount. Choosing among these plans is a trade-off between monthly affordability and total cost, and the right choice depends on the borrower's income trajectory and career plans.

This topic covers the three main types of student loans and their characteristics, the daily interest accrual formula and the mechanics of capitalization, the four main repayment plans and their trade-offs, the strategies that minimize total cost, and the common errors that make student borrowing more expensive than it needs to be.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. TYPES OF STUDENT LOANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Federal Direct Subsidized Loans:
   - Based on financial need.
   - The government pays the interest while you are enrolled at least half-time, during the 6-month grace period after graduation, and during approved deferment.

Subsidized loans are the most favorable student loans available, and they are reserved for students with demonstrated financial need. Their defining feature is that the government pays the interest during the periods when the borrower is not expected to be able to pay it  while enrolled at least half-time, during the six-month grace period after leaving school, and during approved deferment. The borrower's balance therefore does not grow during those periods; it stays at the original principal until repayment begins.

The value of the subsidy is easy to underestimate. On a $10,000 loan at 5.5% over four and a half years of school plus grace, the government pays about $2,475 of interest that an unsubsidized borrower would have owed. That is not a discount on the loan; it is a payment of interest on the borrower's behalf, and it is worth the full amount. This is why financial aid advisors consistently recommend exhausting subsidized loans before taking any other kind, and why the subsidized/unsubsidized distinction is the first thing to check when reviewing a financial aid award letter.

2. Federal Direct Unsubsidized Loans:
   - Available regardless of financial need.
   - Interest accrues from the day the loan is disbursed  even while you are in school.
   - If you do not pay the interest while in school, it is capitalized (added to your principal) when repayment begins.

Unsubsidized loans are available to any eligible student regardless of financial need, which makes them far more widely available than subsidized loans. The trade-off is that the borrower is responsible for the interest from the moment the loan is disbursed, including while in school. The interest accrues daily on the outstanding principal, and if it is not paid during school, it is capitalized at repayment  added to the principal so that the borrower then pays interest on the larger amount.

Capitalization is the mechanism that makes unsubsidized loans more expensive than they first appear. A $10,000 unsubsidized loan at 5.5% over four and a half years accrues about $2,475 of interest, which capitalizes to a new principal of $12,475. The borrower then repays $12,475 rather than $10,000, and pays interest on the larger amount for the entire repayment period. The extra cost is not just the $2,475 of accrued interest; it is also the interest that accrues on that $2,475 during repayment. This is why the tip in the next section  paying interest while in school  is so valuable.

3. Private Student Loans:
   - Issued by banks or credit unions.
   - Often have variable rates, require a cosigner, and lack federal protections like income-driven repayment or loan forgiveness.

Private student loans are issued by banks, credit unions, and other financial institutions rather than by the federal government. They typically have higher interest rates than federal loans, often have variable rates that can rise over time, and usually require a cosigner because the student has no credit history. They also lack the federal protections that make federal loans more flexible: there is no income-driven repayment, no public service loan forgiveness, no deferment or forbearance on the same terms, and no death or disability discharge in the same way.

The general advice is to exhaust federal loans before considering private loans, because the federal protections are valuable and the rates are usually lower. Private loans may be appropriate in specific situations  for example, for a graduate program where federal loan limits are insufficient  but they should be a last resort rather than a first choice. The comparison is not just about the interest rate; it is about the flexibility and protections that come with the federal program, which can be worth more than a small rate difference.

Worked Example 1 (Comparing loan types): A student needs $10,000 per year for four years. The financial aid package offers $3,500 in subsidized loans, $2,000 in unsubsidized loans, and $4,500 in private loans. What is the priority order for minimizing cost?
- First, exhaust the subsidized loans ($3,500), because the government pays the interest during school.
- Second, use the unsubsidized loans ($2,000), because they have federal protections even though interest accrues.
- Third, consider the private loans ($4,500), because they have the least favorable terms and fewest protections.
- The priority order is subsidized → unsubsidized → private, which is the standard recommendation.

The example shows the priority order in practice. The subsidized loans are cheapest, the unsubsidized loans are next, and the private loans are the most expensive and least protected. A student who follows this order minimizes both the interest cost and the risk of unfavorable terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. INTEREST ACCRUAL AND CAPITALIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Federal student loans accrue simple daily interest while in school:

  Daily Interest = Principal × (Annual Interest Rate / 365.25)

The daily interest formula is a direct application of the simple interest formula, adjusted for daily accrual. The principal is multiplied by the annual rate and divided by 365.25, the average number of days in a year including leap years. The result is the amount of interest that accrues each day. For a $10,000 loan at 5.5%, the daily interest is $10,000 × 0.055 / 365.25 ≈ $1.51 per day, or about $45.83 per month.

The simplicity of the formula is its advantage: it is easy to compute, easy to understand, and easy to use for planning. A borrower can estimate the interest that will accrue over any period by multiplying the daily interest by the number of days in the period. Over four and a half years (about 1,644 days), the interest on $10,000 at 5.5% is about $2,475, which matches the simpler annual calculation of $10,000 × 0.055 × 4.5. The daily formula is useful for precision, but the annual approximation is usually accurate enough for planning.

Worked Example 2 (Unsubsidized vs. subsidized): You borrow $10,000 at 5.5% APR for 4 years of college plus a 6-month grace period (4.5 years total before repayment).
- If Subsidized:
  Balance at repayment = $10,000 (government paid the interest).
- If Unsubsidized (no payments made during school):
  Accrued Interest = $10,000 × 0.055 × 4.5 = $2,475.
  When repayment starts, the interest capitalizes:
  New Principal = $10,000 + $2,475 = $12,475.
  Now you pay interest on $12,475 for the next 10 years.

The comparison shows the full cost of the unsubsidized structure. The subsidized borrower starts repayment with a $10,000 balance; the unsubsidized borrower starts with $12,475. Over a 10-year repayment at 5.5%, the subsidized borrower pays about $130 per month and about $5,600 in total interest, while the unsubsidized borrower pays about $162 per month and about $7,000 in total interest. The difference  about $32 per month and $1,400 in total interest  is the cost of the subsidy, and it is entirely attributable to the interest that accrued during school and was capitalized.

Tip: Paying just the interest while in school ($45.83/month in this example) prevents capitalization and saves thousands over the life of the loan.

The tip is the single most valuable piece of advice in the topic. Paying the interest while in school costs $45.83 per month for a $10,000 loan, which is a manageable amount for many students. The benefit is that the principal stays at $10,000 rather than growing to $12,475, which reduces the monthly payment and the total interest over the entire repayment period. The saving is substantial  often thousands of dollars  and it is one of the highest-return financial moves available to a student.

Worked Example 3 (The value of paying interest in school): For the $10,000 unsubsidized loan above, compare total interest paid over a 10-year repayment with and without paying interest during school.
- Without paying during school: principal at repayment is $12,475; at 5.5% over 10 years, payment is about $162/month and total interest is about $7,000.
- With paying during school: principal at repayment is $10,000; payment is about $130/month and total interest is about $5,600.
- Saving from paying $45.83/month during school: about $1,400 in total interest and $32 per month in repayment.

The comparison shows the leverage of the interest-only payment during school. The student pays about $2,475 during school ($45.83 × 54 months), which is exactly the amount that would have capitalized. But the saving is larger than $2,475, because the capitalized amount would itself have accrued interest during repayment. The total saving is about $1,400 in interest beyond the amount paid  a return of about 57% on the money paid during school, which is far better than any savings account.

Worked Example 4 (Daily interest computation): A $15,000 loan at 6% APR. Compute the daily interest and the interest accrued over a 120-day semester.
- Daily interest: $15,000 × 0.06 / 365.25 ≈ $2.46 per day.
- Semester interest: $2.46 × 120 ≈ $295.20.
- If unpaid, this amount capitalizes at repayment, adding to the principal.

The example shows how the daily formula is used in practice. The daily interest of $2.46 is small in absolute terms, but over a semester it accumulates to about $295, and over four years to about $2,360. The accumulation is gradual but relentless, and it is the reason that unsubsidized loans grow even when the borrower is not making payments.

Worked Example 5 (Capitalization's compounding effect): An unsubsidized loan of $20,000 at 6% accrues interest for 4.5 years and capitalizes. Compare the total interest paid over a 10-year repayment with the interest that would have been paid if the loan had been subsidized.
- Unsubsidized: accrued interest $20,000 × 0.06 × 4.5 = $5,400; new principal $25,400; 10-year payment ≈ $282; total interest ≈ $8,440.
- Subsidized: principal $20,000; 10-year payment ≈ $222; total interest ≈ $6,640.
- Difference: about $1,800 in total interest, entirely due to capitalization.

The example shows the compounding-like effect of capitalization on a larger loan. The accrued interest of $5,400 is added to the principal, and the borrower then pays interest on that $5,400 for the entire repayment period. The extra interest is about $1,800, which is roughly a third of the capitalized amount. The larger the loan and the longer the period before repayment, the larger the effect.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. REPAYMENT PLANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Standard Repayment Plan (10 years):
  Fixed monthly payments; lowest total interest cost.

The standard plan is the default and the benchmark against which other plans are compared. It is a 10-year fixed-payment plan, with equal monthly payments over 120 months. It has the lowest total interest of any plan because the loan is paid off quickly, which minimizes the time over which interest accrues. The monthly payment is higher than under the graduated or extended plans, which is the trade-off: lower total cost in exchange for higher monthly payments.

- Graduated Repayment Plan:
  Payments start lower and increase every 2 years; costs more in total interest.

The graduated plan is designed for borrowers whose income is expected to rise over time. Payments start lower  often much lower than the standard plan  and increase every two years, typically for a total of 10 years. The total interest is higher than the standard plan because the early payments are smaller, which means the balance declines more slowly and accrues more interest. The plan is appropriate for borrowers in low-paying early-career jobs who expect their income to grow substantially.

- Extended Repayment Plan (up to 25 years):
  Lower monthly payments, but much higher total interest.

The extended plan stretches repayment to as long as 25 years, which lowers the monthly payment substantially but raises the total interest dramatically. On a $30,000 loan at 6%, the standard 10-year payment is about $333 per month with about $10,000 in total interest, while the 25-year payment is about $193 per month with about $28,000 in total interest. The monthly saving of about $140 per month costs about $18,000 in additional interest over the life of the loan. The extended plan is appropriate only when the monthly payment under a shorter plan is genuinely unaffordable.

- Income-Driven Repayment (IDR) Plans:
  Caps monthly payments at a percentage of your discretionary income (e.g., 5%–10%), with remaining balance forgiven after 20–25 years of qualifying payments.

Income-driven repayment plans are designed for borrowers whose debt is large relative to their income. The monthly payment is set as a percentage of discretionary income rather than as a fixed amount, so it adjusts automatically as income changes. If the borrower's income is low, the payment can be very low  sometimes as low as $0. After 20 or 25 years of qualifying payments, the remaining balance is forgiven.

The IDR plans have two important features that are easy to overlook. First, the forgiven balance may be taxable as income in the year it is forgiven, which can produce a large tax bill that the borrower may not be prepared for. (Some forgiveness programs, such as Public Service Loan Forgiveness, are tax-free, but most IDR forgiveness is not.) Second, the total amount paid over the life of the plan can be much larger than under the standard plan, because the loan is stretched over 20 or 25 years and the balance may even grow if the payments are smaller than the interest. The IDR plans are a safety net rather than a cost-minimizing strategy, and they should be chosen when the alternative is default or unaffordable payments.

Worked Example 6 (Comparing repayment plans): A borrower has a $30,000 balance at 6% APR. Compare the standard, graduated (approximated as a 15-year plan for simplicity), extended (25-year), and a simplified IDR plan (payment of $150/month for 20 years, balance forgiven).
- Standard (10 years): payment ≈ $333/month; total paid ≈ $39,960; total interest ≈ $9,960.
- Graduated (15 years): payment ≈ $253/month; total paid ≈ $45,540; total interest ≈ $15,540.
- Extended (25 years): payment ≈ $193/month; total paid ≈ $57,900; total interest ≈ $27,900.
- IDR (20 years at $150): total paid ≈ $36,000, with the remaining balance forgiven (and potentially taxed).

The comparison shows the trade-off clearly. The standard plan has the highest monthly payment and the lowest total cost. The extended plan has the lowest monthly payment and the highest total cost. The IDR plan has the lowest total paid in this simplified example because of forgiveness, but the forgiven amount may be taxed, and the actual cost depends on the borrower's income over the 20 years. The choice among these plans is not purely arithmetic; it depends on the borrower's income, career plans, and tolerance for risk.

Worked Example 7 (Choosing a plan based on income): A borrower has a $40,000 balance at 6% and expects to earn $35,000 per year for the first five years, then $60,000 thereafter. Which plan is most appropriate?
- Standard: about $444/month, which may be unaffordable on $35,000.
- Extended: about $258/month, which is affordable on $35,000 but costs much more in total interest.
- IDR: payment based on discretionary income, likely lower than $258 in the early years and rising with income.
- The IDR plan is likely the best fit, because it accommodates the low early income and adjusts as income rises.

The example shows that the choice of plan depends on the income trajectory, not just the balance. A borrower with a low starting income and a high expected future income is a good candidate for an IDR plan, because it prevents the early payments from being unaffordable while still allowing the borrower to pay more later if desired. A borrower with a stable, high income is better served by the standard plan, because it minimizes total interest.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. STRATEGIES TO MINIMIZE TOTAL COST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The following strategies, taken together, can reduce the total cost of student loans substantially.

• Exhaust free money first. Scholarships, grants, and work-study are not repaid, so they are always preferable to loans. Apply for every scholarship for which you are eligible, and complete the FAFSA on time to maximize grant eligibility.

• Prefer subsidized loans over unsubsidized, and federal over private. The priority order is grants → subsidized federal loans → unsubsidized federal loans → private loans. Each step down the list costs more in interest or protections.

• Pay the interest on unsubsidized loans while in school if possible. This prevents capitalization and can save thousands over the life of the loan. Even partial payments reduce the capitalized amount.

• Avoid borrowing more than necessary. Every dollar borrowed becomes a dollar plus interest repaid. Work part-time, choose a less expensive school, or reduce living expenses rather than borrowing to cover them.

• Pay extra toward the highest-rate loan first. If you have multiple loans with different rates, directing extra payments to the highest-rate loan minimizes total interest, the same debt-avalanche strategy used for credit cards.

• Choose the shortest repayment term you can comfortably afford. The standard 10-year plan has the lowest total interest; longer plans cost more. If an IDR plan is necessary, consider switching to the standard plan once income rises.

• Understand the tax consequences of forgiveness. IDR forgiveness is usually taxable income, while Public Service Loan Forgiveness is not. Plan for the tax bill if you expect a large forgiven balance.

Worked Example 8 (The effect of extra payments): A borrower has a $30,000 balance at 6% on the standard 10-year plan and can afford to pay $100 extra per month. How much interest is saved and how much sooner is the loan paid off?
- Standard payment: about $333/month; total interest about $9,960.
- With $100 extra: payment about $433/month; loan paid off in about 7 years and 4 months; total interest about $7,000.
- Saving: about $2,960 in interest and about 2.5 years of payments.

The example shows the leverage of extra payments. The borrower pays $100 more per month, which is a 30% increase in the payment, but the loan is paid off about 2.5 years earlier and the total interest is reduced by about 30%. The saving is largest when the extra payments are made early, because they reduce the balance over the longest period.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and expensive, and most of them come from ignoring the long-term cost of deferral and capitalization.

• Assuming subsidized and unsubsidized loans cost the same. They do not. The subsidy is worth the interest that the government pays on the borrower's behalf, which can be thousands of dollars on a single loan.

• Ignoring capitalization. Unpaid interest on an unsubsidized loan is added to the principal at repayment, and the borrower then pays interest on that larger amount. The cost of capitalization is larger than the accrued interest itself.

• Choosing the lowest monthly payment without considering total cost. The extended and IDR plans have lower monthly payments but can cost far more in total interest. The monthly payment is an affordability measure, not a cost measure.

• Forgetting that IDR forgiveness is usually taxable. A forgiven balance can produce a large tax bill in the year of forgiveness. Public Service Loan Forgiveness is tax-free, but most IDR forgiveness is not.

• Borrowing for living expenses that could be reduced. Every dollar borrowed for discretionary spending becomes a dollar plus interest repaid. Working part-time or reducing expenses is often a better financial decision than borrowing more.

• Taking private loans before exhausting federal options. Federal loans have protections  income-driven repayment, forgiveness, deferment  that private loans do not. Exhaust federal options first.

• Failing to pay interest during school when it is affordable. Paying even part of the interest prevents some capitalization and reduces the long-term cost. The earlier the payment, the larger the benefit.

• Not checking the loan servicer and the repayment terms. Loans are serviced by companies that may change, and the terms of repayment  grace period, capitalization rules, eligible plans  depend on the loan type. Reading the terms is essential.

Every one of these errors disappears if the borrower understands the difference between the loan types, computes the cost of capitalization, and chooses a repayment plan based on total cost rather than monthly payment alone.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Always exhaust scholarships, grants, and federal subsidized loans before taking unsubsidized or private loans. The priority order is grants → subsidized federal loans → unsubsidized federal loans → private loans, and each step down the list costs more in interest or protections.

• Unsubsidized loans accrue interest in school; unpaid interest capitalizes onto your principal. The capitalized interest then generates additional interest during repayment, which is why the cost of an unsubsidized loan is larger than the accrued interest alone suggests.

• Making small interest-only payments during school prevents loan balances from ballooning. On a $10,000 loan at 5.5%, the interest-only payment is about $46 per month, and paying it can save thousands over the life of the loan.

• Choose the shortest repayment term you can comfortably afford to minimize total interest. The standard 10-year plan has the lowest total interest; the extended and IDR plans cost more but provide affordability for borrowers with lower incomes.

• Income-driven repayment plans are a safety net, not a cost-minimizing strategy. They cap payments at a percentage of discretionary income and forgive the remaining balance after 20–25 years, but the forgiven amount is usually taxable, and the total paid over the life of the plan can be large.

• Understand the difference between the three loan types. Subsidized loans are the cheapest because the government pays the interest in school; unsubsidized loans are more expensive because the borrower pays the interest in school; private loans are the most expensive and least protected.

• Paying extra toward the highest-rate loan minimizes total interest, the same debt-avalanche strategy used for credit cards. The saving is largest when the extra payments are made early.

• Student loans are a long-term commitment, and the decisions made at the time of borrowing  which loans to take, how much to borrow, whether to pay interest in school  have effects that last for a decade or more. Understanding the mechanics before borrowing is the best way to keep the total cost as low as possible.
`,
  examples: [
    "A $6,000 subsidized loan at 5% has a balance of $6,000 at the end of the 6-month grace period.",
    "A $6,000 unsubsidized loan at 5% held for 4.5 years accrues 6000 × 0.05 × 4.5 = $1,350 in interest.",
    "After capitalization, the new principal is $6,000 + $1,350 = $7,350.",
    "On a 10-year standard plan at 5%, a $7,350 balance requires $78.00/month vs. $63.64/month on $6,000.",
    "Daily interest on a $15,000 loan at 6% APR is 15000 × 0.06 / 365.25 ≈ $2.46 per day.",
    "$10,000 unsubsidized at 5.5% for 4.5 years accrues about $2,475 in interest, capitalizing to a $12,475 principal.",
    "Paying $45.83/month in interest during school on a $10,000 unsubsidized loan prevents $2,475 of capitalization and saves about $1,400 in total interest.",
    "A $20,000 unsubsidized loan at 6% for 4.5 years capitalizes $5,400 of interest, adding about $1,800 in total interest over a 10-year repayment.",
    "Standard plan on $30,000 at 6%: about $333/month and $9,960 in total interest over 10 years.",
    "Extended plan on $30,000 at 6%: about $193/month and $27,900 in total interest over 25 years.",
    "Graduated plan on $30,000 at 6% over 15 years: about $253/month and $15,540 in total interest.",
    "Extra $100/month on $30,000 at 6%: paid off in about 7 years 4 months, saving about $2,960 in interest.",
    "Priority order for a $10,000 need: $3,500 subsidized, $2,000 unsubsidized, $4,500 private, taken in that order.",
    "Daily interest on a $10,000 loan at 5.5%: 10,000 × 0.055 / 365.25 ≈ $1.51 per day, about $45.83 per month.",
    "IDR forgiveness: a forgiven balance is usually taxable income, while Public Service Loan Forgiveness is tax-free.",
  ],
};

export default topic;