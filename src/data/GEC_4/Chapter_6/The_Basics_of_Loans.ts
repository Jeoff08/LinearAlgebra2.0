// filename: the-basics-of-loans.ts

const topic = {
  id: "the-basics-of-loans",
  title: "The Basics of Loans",
  summary: "Understand loan terminology, calculate fixed monthly payments using the installment loan formula, and read an amortization schedule.",
  details: `
Whether borrowing for a car, education, or a home, understanding how installment loans work helps you evaluate true borrowing costs and avoid predatory terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. KEY LOAN TERMINOLOGY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Principal (P): The amount borrowed.
- Term (t): The length of time to repay the loan (usually in years).
- APR (Annual Percentage Rate): The annual cost of borrowing, including interest and certain fees.
- Secured vs. Unsecured Loan:
  - Secured loans (mortgages, auto loans) are backed by collateral; if you default, the lender can seize the asset.
  - Unsecured loans (personal loans, credit cards) have no collateral and usually carry higher interest rates.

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

Total Amount Paid and Total Interest:
  Total Paid = PMT × n × t
  Total Interest = Total Paid - P

Worked Example:
You borrow $12,000 at 6% APR for 4 years (monthly payments).
- P = 12,000, r/n = 0.06/12 = 0.005, n×t = 48
- PMT = 12,000 × 0.005 / [ 1 - (1.005)^(-48) ]
- (1.005)^(-48) ≈ 0.787098
- 1 - 0.787098 = 0.212902
- PMT = 60 / 0.212902 ≈ $281.82 per month.
- Total Paid = $281.82 × 48 = $13,527.36
- Total Interest = $13,527.36 - $12,000 = $1,527.36.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. AMORTIZATION: HOW EACH PAYMENT IS SPLIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Each monthly payment covers:
1. Interest for that month: Month's Interest = Current Balance × (r / 12)
2. Principal reduction: Principal Paid = PMT - Month's Interest
3. New Balance = Current Balance - Principal Paid

For the $12,000 loan above (PMT = $281.82):
- Month 1:
  - Interest = $12,000 × 0.005 = $60.00
  - Principal = $281.82 - $60.00 = $221.82
  - New Balance = $12,000 - $221.82 = $11,778.18
- Month 2:
  - Interest = $11,778.18 × 0.005 = $58.89
  - Principal = $281.82 - $58.89 = $222.93
  - New Balance = $11,778.18 - $222.93 = $11,555.25

Notice that early payments go more toward interest, and over time, a larger share goes toward principal.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Use the installment loan formula PMT = P(r/n) / [1 - (1 + r/n)^(-nt)] to find fixed monthly payments.
- Shorter loan terms mean higher monthly payments, but dramatically less total interest paid.
- Amortization shifts each payment from mostly interest early on to mostly principal near the end.
- Making extra payments toward principal reduces total interest and shortens the loan term.
`,
  examples: [
    "Monthly payment on a $10,000 loan at 6% for 3 years: 10000(0.005) / (1 - 1.005^-36) ≈ $304.22.",
    "For that $10,000 loan, total paid is $304.22 × 36 = $10,951.92, so total interest is $951.92.",
    "Month 1 interest on a $10,000 loan at 6% APR is $10,000 × (0.06/12) = $50.00.",
    "If Month 1 payment is $304.22 and interest is $50.00, principal paid is $254.22.",
    "Extending a loan from 3 years to 6 years lowers the monthly payment but roughly doubles total interest."
  ],
};

export default topic;
