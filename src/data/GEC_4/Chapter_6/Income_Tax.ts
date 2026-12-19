// filename: income-tax.ts

const topic = {
  id: "income-tax",
  title: "Income Tax",
  summary:
    "Calculate Adjusted Gross Income (AGI), taxable income using standard or itemized deductions, progressive marginal taxes with bracket-by-bracket computation, marginal versus effective tax rates, the distinction between deductions and credits, and FICA payroll taxes.",
  details: `
Income tax systems like the U.S. federal income tax are progressive  meaning higher portions of your income are taxed at higher rates, NOT your entire income at your top bracket. This distinction is the single most misunderstood feature of the tax system, and it is the source of a great deal of confusion and bad advice. A taxpayer in the 22% bracket does not pay 22% of their income in tax; they pay 10% on the first slice, 12% on the next slice, and 22% only on the portion that falls within the 22% bracket. The "top bracket" rate applies only to the last dollar earned, not to the whole income. Understanding this is essential not only for computing one's own tax but for evaluating the many claims about taxes that circulate in public discussion.

The tax system is also a sequence of stages, each of which transforms income from one form into another. Gross income is the total of all taxable earnings. Adjustments  pre-tax retirement contributions, HSA contributions, student loan interest  reduce gross income to adjusted gross income (AGI). Deductions  either a standard amount or an itemized sum  reduce AGI to taxable income. The tax brackets are then applied to taxable income to produce the tax before credits, and credits reduce that amount dollar-for-dollar to produce the final tax owed. Each stage is a distinct subtraction or calculation, and confusing the stages is the second most common error in the topic after the bracket misunderstanding. A deduction applied at the wrong stage, or a credit treated as a deduction, produces an answer that is not merely inaccurate but wrong in kind.

Beyond income tax, employees also pay FICA payroll taxes  Social Security and Medicare  which are calculated separately, on gross wages, and are not reduced by deductions or adjustments. FICA is a flat percentage up to a wage cap for Social Security and a flat percentage with no cap for Medicare, and it is usually matched by the employer. A complete picture of what a worker pays requires both the income tax computation and the FICA computation, because they use different bases and different rates.

This topic covers the progression from gross income to taxable income through adjustments and deductions, the progressive bracket system and the difference between marginal and effective rates, the crucial distinction between deductions and credits, and FICA payroll taxes. Throughout, the emphasis is on understanding the structure of the calculation  which base each step uses, and why  because that structure is what makes the arithmetic reliable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. FROM GROSS INCOME TO TAXABLE INCOME
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Step 1: Gross Income
  All taxable income earned (wages, salaries, tips, interest, dividends, business income).

Gross income is the starting point of every tax calculation, and it includes essentially everything a person receives as income: wages and salaries from employment, tips, bonuses, commissions, interest from bank accounts, dividends from investments, capital gains, rental income, and business profits. It does not include gifts, inheritances, or most retirement account distributions (which are taxed under separate rules), and it does not include the portion of Social Security benefits that falls below the taxable threshold. For most wage earners, gross income is simply the sum of their W-2 wages plus any interest or investment income, and the W-2 form reports it directly.

The word "gross" is important: gross income is the total before any subtractions. It is the number a worker sees on their pay stub as annual salary, plus any additional income. It is not the amount that is taxed  that comes later  but it is the base from which every subsequent step is computed.

Step 2: Adjusted Gross Income (AGI)
  AGI = Gross Income - Adjustments

Adjustments (also called "above-the-line" deductions) include pre-tax retirement contributions like Traditional 401(k) and IRA contributions, HSA contributions, student loan interest, and a few other items. They are called "above-the-line" because they appear above the line on the tax form that separates AGI from the deductions below it. Their distinguishing feature is that they reduce income before the standard-or-itemized decision, so they benefit the taxpayer regardless of which deduction method is chosen.

The 401(k) contribution is the most common adjustment for most workers, and it is worth understanding how it works. When an employee contributes to a Traditional 401(k), the contribution comes out of their paycheck before income tax is computed, so it reduces both gross income and taxable income by the same amount. The money is not tax-free forever  it will be taxed when it is withdrawn in retirement  but it is not taxed in the year it is contributed. This is the primary tax advantage of a Traditional 401(k), and it is why the adjustment appears so prominently on the form.

AGI is also an important number in its own right, because many tax provisions are keyed to it. Eligibility for Roth IRA contributions, certain education credits, and some deductions all depend on AGI, so it functions as a gateway number for the rest of the tax calculation. This is why the line is named and given prominence on the tax form: it is the single most important intermediate quantity in the system.

Step 3: Taxable Income
  Taxable Income = AGI - Deductions

You choose whichever is LARGER:
  - Standard Deduction (a flat amount based on filing status), OR
  - Itemized Deductions (sum of eligible expenses like mortgage interest, state/local taxes, charitable donations).

The standard deduction is a flat amount set by Congress and adjusted annually for inflation, and it varies by filing status (single, married filing jointly, head of household). It is the default: every taxpayer is entitled to it, and it requires no documentation or record-keeping. The itemized deductions are a list of specific expenses  mortgage interest, state and local taxes (subject to a cap), charitable contributions, and a few others  that a taxpayer may sum and deduct instead of the standard amount. The rule is that the taxpayer chooses whichever produces the larger total deduction, because a larger deduction means less taxable income and less tax.

The choice between standard and itemized is one of the few genuine decisions in the tax calculation, and it has a simple logic: itemizing is worthwhile only if the sum of the eligible expenses exceeds the standard deduction. For most wage earners, the standard deduction is larger, so most taxpayers take it. Homeowners with significant mortgage interest, taxpayers with large charitable contributions, and residents of high-tax states are the most likely to benefit from itemizing. The choice is made each year and can vary from year to year, so it is not a permanent commitment.

Worked Example 1: A single filer has $60,000 gross income, contributes $4,000 to a pre-tax 401(k), and takes a $14,000 standard deduction.
- AGI = $60,000 - $4,000 = $56,000.
- Taxable Income = $56,000 - $14,000 = $42,000.

The two subtractions are the entire structure of the section, and the example makes them concrete. The 401(k) contribution is an adjustment, so it reduces gross income to AGI. The standard deduction is a deduction, so it reduces AGI to taxable income. The final taxable income of $42,000 is the number that will be fed into the brackets in the next section. It is worth noting that the $4,000 contribution saved tax at the taxpayer's marginal rate, not at their average rate  a point developed in the next section.

Worked Example 2 (Itemized vs. standard): A homeowner has $80,000 gross income, $3,000 in 401(k) contributions, and itemized deductions totaling $18,000 (mortgage interest of $11,000, state and local taxes of $5,000, and charitable contributions of $2,000). The standard deduction is $14,000.

- AGI = $80,000 - $3,000 = $77,000.
- Itemized deductions ($18,000) exceed the standard deduction ($14,000), so the taxpayer itemizes.
- Taxable Income = $77,000 - $18,000 = $59,000.

Had the taxpayer taken the standard deduction, taxable income would have been $77,000 - $14,000 = $63,000, which is $4,000 more. The extra $4,000 of taxable income, at the taxpayer's marginal rate, would have cost several hundred dollars in additional tax. The example shows why the choice matters: the standard-versus-itemized decision is not a formality, it can change the tax bill by a meaningful amount.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROGRESSIVE TAX BRACKETS (MARGINAL VS. EFFECTIVE RATE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose a simplified tax table for single filers is:
- 10% on income from $0 to $11,000
- 12% on income from $11,000 to $44,725
- 22% on income from $44,725 to $95,375

The structure of the table is worth reading carefully. The brackets are ranges of taxable income, and each range has its own rate. The rates are marginal: each rate applies only to the income that falls within its bracket. The first $11,000 of taxable income is taxed at 10%, the next $33,725 is taxed at 12%, the next $50,650 is taxed at 22%, and so on. The income is "sliced" by the bracket boundaries, and each slice is taxed at its own rate.

The most common misunderstanding in the entire topic is to think that a taxpayer in the 22% bracket pays 22% on all their income. This is not true and has never been true of the U.S. federal income tax. A taxpayer with $42,000 of taxable income is in the 12% bracket, but only the income above $11,000 is taxed at 12%; the first $11,000 is taxed at 10%. The 22% bracket does not apply to them at all, because their income does not reach $44,725. This "sliced" structure is what the word "progressive" means: the more income a taxpayer has, the higher the rate on the additional income, but the lower rates still apply to the earlier slices.

Worked Example 3: A single filer has $60,000 gross income, contributes $4,000 to a pre-tax 401(k), and takes a $14,000 standard deduction.
- AGI = $60,000 - $4,000 = $56,000.
- Taxable Income = $56,000 - $14,000 = $42,000.

Now apply the brackets to $42,000:
- First $11,000 at 10%: $11,000 × 0.10 = $1,100.
- Remaining ($42,000 - $11,000 = $31,000) at 12%: $31,000 × 0.12 = $3,720.
- Total Tax = $1,100 + $3,720 = $4,820.

The computation is a sequence of slices: the first $11,000 is taxed at 10%, and everything above that (up to the next boundary) is taxed at 12%. Because the taxable income of $42,000 does not reach the 22% bracket, the 22% rate is never used. The total tax is the sum of the two slice taxes, $1,100 and $3,720, giving $4,820.

Marginal Tax Rate = 12% (the rate on the last dollar earned).

The marginal rate is the rate on the next dollar of income  the rate that applies to the bracket in which the last dollar falls. For this taxpayer, the last dollar of taxable income is in the 12% bracket, so the marginal rate is 12%. The marginal rate is the rate that matters for decisions: an additional $1,000 of income would be taxed at 12%, so the taxpayer keeps $880 of it, and a $1,000 deduction would save $120 in tax. The marginal rate is also the rate that people are referring to when they say "I'm in the 22% bracket"  the bracket is defined by the marginal rate, not by the average rate.

Effective Tax Rate (on Gross Income) = $4,820 / $60,000 ≈ 8.03%.

The effective tax rate is the total tax divided by gross income  the average rate actually paid across all the income. It is always lower than the marginal rate for a progressive tax, and often much lower: in this example, the marginal rate is 12% but the effective rate is about 8%. The gap exists because part of the income is taxed at 10%, part at 12%, and none at 22%. The effective rate is the number that matters for understanding the actual burden of the tax, and the marginal rate is the number that matters for understanding the effect of a small change in income or deductions. Confusing the two is the source of much of the confusion about taxes.

Worked Example 4 (Effective rate on taxable income): For the same taxpayer, what is the effective tax rate on taxable income (rather than on gross income)?
- Effective rate on taxable income = $4,820 / $42,000 ≈ 11.48%.

The choice of denominator matters. The effective rate on gross income (8.03%) is lower than the effective rate on taxable income (11.48%), because gross income includes the $4,000 401(k) contribution and the $14,000 standard deduction, neither of which is taxed. Both versions of the effective rate are legitimate, but they answer different questions: the rate on gross income describes the burden relative to total earnings, and the rate on taxable income describes the burden relative to the income that is actually subject to the brackets. When comparing two taxpayers, it is essential to use the same denominator.

Worked Example 5 (Crossing a bracket boundary): A single filer has taxable income of $50,000. Using the same table, compute the tax.
- First $11,000 at 10%: $1,100.
- Next $33,725 at 12%: $33,725 × 0.12 = $4,047.
- Remaining ($50,000 - $44,725 = $5,275) at 22%: $5,275 × 0.22 = $1,160.50.
- Total tax = $1,100 + $4,047 + $1,160.50 = $6,307.50.
- Marginal rate = 22% (the last dollar is in the 22% bracket).
- Effective rate on taxable income = $6,307.50 / $50,000 ≈ 12.62%.

This example shows the bracket boundaries in action. The taxpayer's taxable income of $50,000 spans all three brackets: the first $11,000 at 10%, the next $33,725 at 12%, and the final $5,275 at 22%. The marginal rate is 22%, because the last dollar falls in the 22% bracket, but the effective rate on taxable income is only about 12.62%, because most of the income is in the lower brackets. The gap between the marginal and effective rates is larger here than in the previous example, which is typical as income rises: the higher the income, the greater the difference between the rate on the last dollar and the average rate.

Worked Example 6 (A raise and its effect): The same taxpayer receives a $10,000 raise, taking taxable income to $60,000. How much additional tax is owed?
- Additional tax at 22%: $10,000 × 0.22 = $2,200.
- New total tax = $6,307.50 + $2,200 = $8,507.50.
- New effective rate on taxable income = $8,507.50 / $60,000 ≈ 14.18%.

The raise is taxed entirely at the marginal rate of 22%, because the taxpayer was already in the 22% bracket before the raise. The additional tax is $2,200, so the taxpayer keeps $7,800 of the $10,000 raise. The effective rate rises from 12.62% to 14.18% because the raise is taxed at a higher rate than the average, which is exactly what "progressive" means. A common misconception is that a raise can push a taxpayer into a higher bracket and leave them with less after-tax income  this is false, because only the additional income is taxed at the higher rate, and the earlier income continues to be taxed at the earlier rates.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. TAX DEDUCTIONS VS. TAX CREDITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The distinction between deductions and credits is one of the most important practical facts about the tax system, and it is frequently confused.

• Tax Deduction: Reduces your TAXABLE INCOME.
  If you are in the 22% bracket, a $1,000 deduction saves $1,000 × 0.22 = $220 in taxes.

A deduction works by shrinking the base on which tax is computed. Its value to the taxpayer depends on the marginal tax rate: the higher the bracket, the more a deduction is worth. A $1,000 deduction is worth $220 to a taxpayer in the 22% bracket, $120 to a taxpayer in the 12% bracket, and $100 to a taxpayer in the 10% bracket. This is why deductions are more valuable to higher-income taxpayers, and why the value of a deduction is always stated at a particular marginal rate. The deduction itself is a fixed dollar amount, but its tax value is rate-dependent.

• Tax Credit: Reduces your TAX BILL dollar-for-dollar!
  A $1,000 tax credit saves the full $1,000 in taxes  much more valuable than a $1,000 deduction.

A credit works by subtracting directly from the tax owed, not from the income on which the tax is computed. Its value to the taxpayer is the full amount of the credit, regardless of the taxpayer's bracket. A $1,000 credit saves $1,000 in tax for a taxpayer in the 10% bracket and $1,000 for a taxpayer in the 37% bracket  the same dollar amount in both cases. This is why credits are described as "dollar-for-dollar" and why they are more valuable than deductions of the same face amount. For a taxpayer in the 22% bracket, a $1,000 credit is worth about 4.5 times as much as a $1,000 deduction.

The distinction becomes vivid when comparing the two at the same face value. A $2,000 deduction in the 22% bracket saves $440 in tax, while a $2,000 credit saves the full $2,000. The credit is more than four times as valuable. This is why tax policy debates often focus on credits: they deliver more benefit per dollar of face value, especially to lower-income taxpayers whose marginal rates are lower and for whom deductions are worth little.

Worked Example 7: A taxpayer in the 22% bracket has a choice between a $2,000 deduction and a $2,000 credit. How much does each save?
- Deduction: $2,000 × 0.22 = $440 in tax saved.
- Credit: $2,000 in tax saved (dollar-for-dollar).
- The credit is worth $2,000 - $440 = $1,560 more than the deduction.

The comparison makes the point directly: the credit saves more than four times as much as the deduction of the same face value. The reason is structural  the deduction reduces the base, while the credit reduces the tax itself. When evaluating a tax benefit, therefore, the first question to ask is whether it is a deduction or a credit, because the answer determines its value by a factor of several.

Worked Example 8 (Credits and refundability): A taxpayer owes $1,500 in tax before credits and has a $2,000 refundable credit. What happens?
- Tax before credits: $1,500.
- Credit applied: $2,000.
- Since the credit exceeds the tax owed, the taxpayer receives a refund of $2,000 - $1,500 = $500.

Some credits are refundable, meaning that if the credit exceeds the tax owed, the excess is paid to the taxpayer as a refund. Others are nonrefundable, meaning the credit can reduce the tax to zero but no further. The distinction matters for low-income taxpayers in particular, for whom a refundable credit can be the difference between owing nothing and receiving a payment. The example illustrates the refundable case: the taxpayer owes $1,500, applies a $2,000 credit, and receives $500 back.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FICA TAXES (PAYROLL TAXES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In addition to income tax, employees pay FICA taxes on earned wages:
- Social Security: 6.2% (up to an annual wage cap)
- Medicare: 1.45% (on all earned income)
Total FICA = 7.65% (matched by your employer).

FICA stands for the Federal Insurance Contributions Act, and the taxes fund Social Security and Medicare. They are calculated separately from income tax, on a different base, and are not affected by deductions or adjustments. This is a crucial structural point: a taxpayer can reduce their income tax to zero through deductions and credits, but they will still owe FICA on their wages, because FICA is computed on gross wages before any subtractions.

The Social Security portion is capped: in a given year, only wages up to a specified amount are subject to the 6.2% tax. Wages above the cap are not subject to Social Security tax at all. The Medicare portion has no cap: the 1.45% applies to all earned income, no matter how large. This is why very high earners pay a smaller effective FICA rate than middle-income earners  the Social Security portion drops out above the cap, while the Medicare portion continues.

The employer matches the employee's contribution. The employee pays 7.65% of wages, and the employer pays an equal 7.65%, so the total contribution to the system is 15.3% of wages (up to the Social Security cap). Self-employed workers pay both halves themselves, which is why the self-employment tax rate is 15.3% rather than 7.65%. The employer match is not visible in the employee's paycheck, but it is a real cost of employing a worker, and it is one reason that the true cost of a worker to an employer is higher than the worker's salary.

Worked Example 9: A worker earns $50,000 in wages. How much FICA does the employee pay?
- Social Security: $50,000 × 0.062 = $3,100.
- Medicare: $50,000 × 0.0145 = $725.
- Total FICA: $3,100 + $725 = $3,825 (which equals $50,000 × 0.0765).

The calculation is a straightforward application of the two rates. The worker pays $3,825 in FICA, and the employer pays an additional $3,825 as the match, for a total contribution of $7,650 to Social Security and Medicare on this worker's wages. The employee never sees the employer's half, but it is part of the cost of employment and is sometimes described as part of the worker's total compensation.

Worked Example 10 (FICA with the Social Security cap): A worker earns $200,000 in wages. The Social Security wage cap is $168,600. How much FICA does the employee pay?
- Social Security: $168,600 × 0.062 = $10,453.20 (only wages up to the cap are taxed).
- Medicare: $200,000 × 0.0145 = $2,900.
- Total FICA: $10,453.20 + $2,900 = $13,353.20.
- Effective FICA rate: $13,353.20 / $200,000 ≈ 6.68%, which is lower than the nominal 7.65% because of the cap.

This example shows the effect of the Social Security cap. The worker's wages of $200,000 exceed the cap of $168,600, so only the first $168,600 is subject to Social Security tax. The Medicare tax continues on the full $200,000, because Medicare has no cap. The effective FICA rate of about 6.68% is lower than the nominal 7.65%, because the Social Security portion is spread over a larger income than the amount on which it is actually charged. For very high earners, the effective FICA rate continues to decline as the Social Security portion becomes a smaller fraction of total wages.

Worked Example 11 (Total tax burden): A single filer has $60,000 in wages, contributes $4,000 to a 401(k), takes the standard deduction of $14,000, and uses the simplified brackets above. What is their total tax burden, including FICA?
- AGI = $60,000 - $4,000 = $56,000.
- Taxable income = $56,000 - $14,000 = $42,000.
- Income tax = $1,100 + 0.12($31,000) = $1,100 + $3,720 = $4,820.
- FICA = $60,000 × 0.0765 = $4,590 (computed on gross wages, not reduced by the 401(k) contribution).
- Total tax = $4,820 + $4,590 = $9,410.
- Effective total rate on gross income = $9,410 / $60,000 ≈ 15.68%.

This example combines the two tax systems and shows the complete burden. The income tax is $4,820 and FICA is $4,590, for a total of $9,410  nearly double the income tax alone. The effective total rate is about 15.68%, much higher than the income tax's effective rate of 8.03%. This is a useful corrective to the common practice of looking only at income tax when assessing the burden. Note also that the 401(k) contribution reduced income tax but did not reduce FICA, because FICA is computed on gross wages before the contribution. This is one of the structural differences between the two systems, and it matters when evaluating the tax benefit of retirement contributions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most come from applying a rate to the wrong base or confusing the stages of the calculation.

• Taxing all income at the marginal rate: a taxpayer in the 22% bracket does not pay 22% on all their income. Each bracket applies only to the slice of income within it, and the effective rate is much lower than the marginal rate.

• Confusing AGI with taxable income: AGI is after adjustments but before deductions; taxable income is after both. The brackets apply to taxable income, not to AGI.

• Treating a credit as a deduction: a $1,000 credit saves $1,000, not $1,000 × the marginal rate. Credits are worth several times more than deductions of the same face value.

• Applying deductions to FICA: FICA is computed on gross wages, unaffected by deductions or 401(k) contributions. Deductions reduce income tax only.

• Forgetting the standard-versus-itemized choice: the taxpayer takes whichever is larger, and choosing the smaller one overstates taxable income.

• Ignoring the Social Security wage cap: for high earners, only wages up to the cap are subject to the 6.2% Social Security tax.

• Using gross income as the base for the effective rate without saying so: the effective rate on gross income and the effective rate on taxable income are different numbers, and comparisons require the same base.

Every one of these errors disappears if you keep track of which base each step uses and apply the brackets slice by slice. The structure of the calculation is the discipline that prevents the mistakes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Taxable Income = Gross Income - Adjustments - (Standard or Itemized Deduction). The three stages are sequential, and each uses a different base. AGI is the intermediate number, and it is keyed to eligibility for many tax provisions.

• Progressive tax brackets apply each rate only to the slice of income within that bracket. The bracket structure is what makes the tax progressive, and it is why the effective rate is always lower than the marginal rate.

• The marginal rate is the rate on the last dollar of income; the effective rate is the total tax divided by income. The marginal rate governs decisions about additional income or deductions; the effective rate describes the actual burden. They are both useful, but they are not the same number, and neither should be substituted for the other.

• Tax credits reduce your tax bill dollar-for-dollar; tax deductions only reduce taxable income. A credit is worth its full face value; a deduction is worth its face value times the marginal rate, which is usually much less. Credits are therefore more valuable per dollar of face value, and the difference is a factor of several.

• FICA taxes are separate from income tax, computed on gross wages, and unaffected by deductions. The employee pays 7.65% (6.2% Social Security up to the wage cap, plus 1.45% Medicare with no cap), and the employer matches it.

• The Social Security portion of FICA is capped; the Medicare portion is not. This is why very high earners pay a lower effective FICA rate than middle-income earners.

• Deductions and adjustments reduce income tax but not FICA, so a 401(k) contribution reduces the income tax burden while leaving the FICA burden unchanged. The total tax burden includes both taxes, and looking only at income tax understates it substantially.

• The effective total rate  income tax plus FICA divided by gross income  is the most complete single measure of a worker's tax burden. It is always higher than the income tax effective rate alone, often by a wide margin.
`,
  examples: [
    "With $55,000 gross income, $3,000 401(k) contribution, and $14,000 standard deduction, taxable income is $38,000.",
    "Tax on $38,000 (10% up to $11,000, 12% above): $1,100 + 0.12($27,000) = $1,100 + $3,240 = $4,340.",
    "A $2,000 tax deduction in the 22% marginal bracket saves $2,000 × 0.22 = $440 in taxes.",
    "A $2,000 tax credit reduces your tax owed by the full $2,000.",
    "FICA taxes (7.65%) on $50,000 of wages equal $50,000 × 0.0765 = $3,825.",
    "AGI vs. taxable income: $60,000 gross, $4,000 401(k), $14,000 standard deduction → AGI $56,000, taxable income $42,000.",
    "Bracket slicing: $50,000 taxable income → $11,000 at 10% ($1,100) + $33,725 at 12% ($4,047) + $5,275 at 22% ($1,160.50) = $6,307.50.",
    "Marginal vs. effective: tax of $6,307.50 on $50,000 taxable income is a 22% marginal rate but a 12.62% effective rate on taxable income.",
    "A $10,000 raise for a taxpayer in the 22% bracket adds $2,200 in tax, keeping $7,800 of the raise.",
    "Credit vs. deduction: a $2,000 deduction in the 22% bracket saves $440; a $2,000 credit saves $2,000.",
    "Refundable credit: tax of $1,500 before credits with a $2,000 refundable credit yields a $500 refund.",
    "Social Security cap: $200,000 wages with a $168,600 cap → Social Security $10,453.20 + Medicare $2,900 = $13,353.20 FICA.",
    "Effective FICA rate above the cap: $13,353.20 / $200,000 ≈ 6.68%, below the nominal 7.65%.",
    "Total burden: $60,000 wages with $4,820 income tax and $4,590 FICA totals $9,410, about 15.68% of gross income.",
    "Itemizing beats standard: $18,000 itemized vs. $14,000 standard on $77,000 AGI → taxable income $59,000 instead of $63,000.",
  ],
};

export default topic;