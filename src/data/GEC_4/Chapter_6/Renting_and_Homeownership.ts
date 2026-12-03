// filename: renting-and-homeownership.ts

const topic = {
  id: "renting-and-homeownership",
  title: "Renting and Homeownership",
  summary: "Compare renting versus buying a home, calculate mortgage payments and down payments, and understand PITI, closing costs, and amortization.",
  details: `
Housing is typically the single largest item in a household budget. Deciding whether to rent or buy involves analyzing upfront cash requirements, monthly obligations, and how long you plan to stay.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MORTGAGES AND DOWN PAYMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A mortgage is a long-term secured loan (commonly 15 or 30 years) used to purchase real estate.
- Down Payment: Upfront cash paid toward the purchase price (often 5%–20%).
  Loan Principal (P) = Home Price - Down Payment.
- PMI (Private Mortgage Insurance): Required on conventional loans if the down payment is less than 20%, adding 0.5%–1% of the loan amount annually.
- Points: Prepaid interest paid at closing; 1 point = 1% of the loan amount, used to lower the mortgage interest rate.

Worked Example:
You buy a $300,000 home with a 20% down payment ($60,000), borrowing $240,000 at 6.5% APR for 30 years.
- P = 240,000, r/12 = 0.065/12 ≈ 0.0054167, n×t = 360
- Monthly Principal & Interest (P&I):
  PMT = 240,000 × 0.0054167 / [ 1 - (1.0054167)^(-360) ] ≈ $1,516.96/month.
- Total Paid over 30 years = $1,516.96 × 360 = $546,105.60
- Total Interest = $546,105.60 - $240,000 = $306,105.60!

Compare with a 15-year mortgage at 6.0% APR:
- PMT ≈ $2,025.26/month (about $508 more per month)
- Total Paid = $364,546.80 -> Total Interest = $124,546.80 (saves over $181,000 in interest!).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PITI: THE TRUE MONTHLY COST OF OWNING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A homeowner's monthly housing cost is more than just the mortgage payment. It is PITI:
- P: Principal
- I: Interest
- T: Property Taxes (annual tax / 12)
- I: Homeowners Insurance (annual premium / 12)
Plus HOA fees (if applicable) and ongoing maintenance (budget ~1% of home value per year).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. RENTING VS. BUYING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Affordability Guideline (28% Rule):
Total monthly housing costs (rent or PITI) should generally not exceed 28% of gross monthly income.

When Renting Makes More Sense:
- You plan to move within 3–5 years (closing costs of 2%–5% when buying and 6%–8% when selling eat up short-term equity).
- You want predictable monthly costs with no surprise repair bills.

When Buying Makes More Sense:
- You plan to stay 5+ years, have a stable income, and have saved a down payment + emergency fund.
- You want to lock in fixed P&I payments and build long-term home equity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Loan principal = Home Price - Down Payment; putting 20% down avoids PMI.
- A 15-year mortgage has higher monthly payments than a 30-year mortgage, but saves massive amounts of interest.
- True homeownership cost includes PITI (Principal, Interest, Taxes, Insurance) plus maintenance and closing costs.
- Keep housing costs around or below 28% of gross monthly income.
`,
  examples: [
    "A 15% down payment on a $250,000 home is $37,500, leaving a mortgage principal of $212,500.",
    "2 mortgage points on a $200,000 loan cost 2% × $200,000 = $4,000 upfront at closing.",
    "If P&I is $1,400/mo, annual property tax is $3,600 ($300/mo), and insurance is $1,200/yr ($100/mo), total PITI is $1,800/mo.",
    "With a gross monthly income of $6,000, the 28% housing guideline suggests a maximum housing cost of $1,680/mo.",
    "On a $200,000 mortgage at 6% APR, Month 1 interest is $200,000 × (0.06/12) = $1,000."
  ],
};

export default topic;
