// filename: income-tax.ts

const topic = {
  id: "income-tax",
  title: "Income Tax",
  summary: "Calculate Adjusted Gross Income (AGI), taxable income using standard or itemized deductions, progressive marginal taxes, and effective tax rates.",
  details: `
Income tax systems like the U.S. federal income tax are progressive—meaning higher portions of your income are taxed at higher rates, NOT your entire income at your top bracket.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. FROM GROSS INCOME TO TAXABLE INCOME
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Step 1: Gross Income
  All taxable income earned (wages, salaries, tips, interest, dividends, business income).

Step 2: Adjusted Gross Income (AGI)
  AGI = Gross Income - Adjustments
  (Adjustments include pre-tax retirement contributions like Traditional 401(k)/IRA, HSA contributions, and student loan interest.)

Step 3: Taxable Income
  Taxable Income = AGI - Deductions
  You choose whichever is LARGER:
  - Standard Deduction (a flat amount based on filing status), OR
  - Itemized Deductions (sum of eligible expenses like mortgage interest, state/local taxes, charitable donations).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROGRESSIVE TAX BRACKETS (MARGINAL VS. EFFECTIVE RATE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Suppose a simplified tax table for single filers is:
- 10% on income from $0 to $11,000
- 12% on income from $11,000 to $44,725
- 22% on income from $44,725 to $95,375

Worked Example:
A single filer has $60,000 gross income, contributes $4,000 to a pre-tax 401(k), and takes a $14,000 standard deduction.
- AGI = $60,000 - $4,000 = $56,000
- Taxable Income = $56,000 - $14,000 = $42,000
Now apply the brackets to $42,000:
- First $11,000 at 10%: $11,000 × 0.10 = $1,100
- Remaining ($42,000 - $11,000 = $31,000) at 12%: $31,000 × 0.12 = $3,720
- Total Tax = $1,100 + $3,720 = $4,820.

Marginal Tax Rate = 12% (the rate on the last dollar earned).
Effective Tax Rate (on Gross Income) = $4,820 / $60,000 ≈ 8.03%.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. TAX DEDUCTIONS VS. TAX CREDITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Tax Deduction: Reduces your TAXABLE INCOME.
  If you are in the 22% bracket, a $1,000 deduction saves $1,000 × 0.22 = $220 in taxes.
- Tax Credit: Reduces your TAX BILL dollar-for-dollar!
  A $1,000 tax credit saves the full $1,000 in taxes—much more valuable than a $1,000 deduction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FICA TAXES (PAYROLL TAXES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In addition to income tax, employees pay FICA taxes on earned wages:
- Social Security: 6.2% (up to an annual wage cap)
- Medicare: 1.45% (on all earned income)
Total FICA = 7.65% (matched by your employer).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Taxable Income = Gross Income - Adjustments - (Standard or Itemized Deduction).
- Progressive tax brackets apply each rate only to the slice of income within that bracket.
- Tax credits reduce your tax bill dollar-for-dollar; tax deductions only reduce taxable income.
- Effective tax rate = Total Tax / Income, which is always lower than your top marginal bracket.
`,
  examples: [
    "With $55,000 gross income, $3,000 401(k) contribution, and $14,000 standard deduction, taxable income is $38,000.",
    "Tax on $38,000 (10% up to $11,000, 12% above): $1,100 + 0.12($27,000) = $1,100 + $3,240 = $4,340.",
    "A $2,000 tax deduction in the 22% marginal bracket saves $2,000 × 0.22 = $440 in taxes.",
    "A $2,000 tax credit reduces your tax owed by the full $2,000.",
    "FICA taxes (7.65%) on $50,000 of wages equal $50,000 × 0.0765 = $3,825."
  ],
};

export default topic;
