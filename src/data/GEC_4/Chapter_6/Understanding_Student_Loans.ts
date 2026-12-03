// filename: understanding-student-loans.ts

const topic = {
  id: "understanding-student-loans",
  title: "Understanding Student Loans",
  summary: "Compare federal subsidized, unsubsidized, and private student loans, calculate interest accrued during school, and evaluate repayment plans.",
  details: `
Student loans help finance higher education, but because interest can accumulate while you are still in school, understanding loan types and repayment options is essential before borrowing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. TYPES OF STUDENT LOANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Federal Direct Subsidized Loans:
   - Based on financial need.
   - The government pays the interest while you are enrolled at least half-time, during the 6-month grace period after graduation, and during approved deferment.

2. Federal Direct Unsubsidized Loans:
   - Available regardless of financial need.
   - Interest accrues from the day the loan is disbursed—even while you are in school.
   - If you do not pay the interest while in school, it is capitalized (added to your principal) when repayment begins.

3. Private Student Loans:
   - Issued by banks or credit unions.
   - Often have variable rates, require a cosigner, and lack federal protections like income-driven repayment or loan forgiveness.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. INTEREST ACCRUAL AND CAPITALIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Federal student loans accrue simple daily interest while in school:

  Daily Interest = Principal × (Annual Interest Rate / 365.25)

Worked Example (Unsubsidized vs. Subsidized):
You borrow $10,000 at 5.5% APR for 4 years of college plus a 6-month grace period (4.5 years total before repayment).
- If Subsidized:
  Balance at repayment = $10,000 (government paid the interest).
- If Unsubsidized (no payments made during school):
  Accrued Interest = $10,000 × 0.055 × 4.5 = $2,475.
  When repayment starts, the interest capitalizes:
  New Principal = $10,000 + $2,475 = $12,475.
  Now you pay interest on $12,475 for the next 10 years!

Tip: Paying just the interest while in school ($45.83/month in this example) prevents capitalization and saves thousands over the life of the loan.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. REPAYMENT PLANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Standard Repayment Plan (10 years):
  Fixed monthly payments; lowest total interest cost.
- Graduated Repayment Plan:
  Payments start lower and increase every 2 years; costs more in total interest.
- Extended Repayment Plan (up to 25 years):
  Lower monthly payments, but much higher total interest.
- Income-Driven Repayment (IDR) Plans:
  Caps monthly payments at a percentage of your discretionary income (e.g., 5%–10%), with remaining balance forgiven after 20–25 years of qualifying payments.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Always exhaust scholarships, grants, and federal subsidized loans before taking unsubsidized or private loans.
- Unsubsidized loans accrue interest in school; unpaid interest capitalizes onto your principal.
- Making small interest-only payments during school prevents loan balances from ballooning.
- Choose the shortest repayment term you can comfortably afford to minimize total interest.
`,
  examples: [
    "A $6,000 subsidized loan at 5% has a balance of $6,000 at the end of the 6-month grace period.",
    "A $6,000 unsubsidized loan at 5% held for 4.5 years accrues 6000 × 0.05 × 4.5 = $1,350 in interest.",
    "After capitalization, the new principal is $6,000 + $1,350 = $7,350.",
    "On a 10-year standard plan at 5%, a $7,350 balance requires $78.00/month vs. $63.64/month on $6,000.",
    "Daily interest on a $15,000 loan at 6% APR is 15000 × 0.06 / 365.25 ≈ $2.46 per day."
  ],
};

export default topic;
