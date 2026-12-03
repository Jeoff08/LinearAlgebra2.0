// filename: simple-interest.ts

const topic = {
  id: "simple-interest",
  title: "Simple Interest",
  summary: "Calculate interest earned or owed using the simple interest formula I = Prt, and determine future value and maturity amounts.",
  details: `
Interest is the fee paid for borrowing money, or the reward earned for lending or depositing money. In simple interest, interest is calculated only on the original principal throughout the entire term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE SIMPLE INTEREST FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  I = P × r × t

Where:
- I = Simple interest earned or paid (in dollars)
- P = Principal (the initial amount invested or borrowed)
- r = Annual interest rate (expressed as a decimal)
- t = Time (in years)

Future Value (Maturity Value), A:
  A = P + I = P + Prt = P(1 + rt)

Important: Because r is an ANNUAL rate, t MUST be in years!
- Months to years: t = months / 12  (e.g., 9 months = 9/12 = 0.75 years)
- Weeks to years: t = weeks / 52
- Days to years:
  - Exact interest: t = days / 365
  - Ordinary (banker's) interest: t = days / 360

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SOLVING FOR I, P, r, OR t
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
We can rearrange I = Prt to solve for any missing variable:
- P = I / (r × t)
- r = I / (P × t)
- t = I / (P × r)

Worked Examples:
1. Finding Interest and Future Value:
   You deposit $2,500 in an account paying 4% simple interest for 3 years.
   I = 2,500 × 0.04 × 3 = $300.
   Future Value A = $2,500 + $300 = $2,800.

2. Time in Months:
   You borrow $1,800 at 6% simple interest for 8 months.
   t = 8 / 12 = 2/3 year.
   I = 1,800 × 0.06 × (2/3) = $72.
   Total to repay = $1,800 + $72 = $1,872.

3. Finding the Rate:
   A $4,000 investment earns $540 in simple interest over 3 years. Find r.
   r = 540 / (4,000 × 3) = 540 / 12,000 = 0.045 = 4.5%.

4. Finding the Principal:
   How much must you invest at 5% simple interest to earn $600 in 4 years?
   P = 600 / (0.05 × 4) = 600 / 0.20 = $3,000.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DISCOUNTED LOANS (T-BILLS AND SHORT-TERM NOTES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In a simple discount note, the interest (bank discount) is subtracted upfront from the face value, and the borrower receives the proceeds.
- Bank Discount: D = M × d × t  (M = maturity value, d = discount rate)
- Proceeds: P = M - D

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Simple interest formula: I = Prt, and future value A = P(1 + rt).
- Always convert the interest rate to a decimal and the time to years.
- Simple interest grows linearly over time because interest is never added to the principal to earn additional interest.
`,
  examples: [
    "$1,000 at 5% simple interest for 2 years earns I = 1000 × 0.05 × 2 = $100.",
    "Future value of $1,500 at 4% simple interest for 6 months: A = 1500(1 + 0.04 × 0.5) = $1,530.",
    "To earn $360 in 3 years at 6% simple interest, invest P = 360 / (0.06 × 3) = $2,000.",
    "If $5,000 grows to $5,750 in 3 years, I = $750 and r = 750 / (5000 × 3) = 5%.",
    "How long for $2,000 at 4% simple interest to earn $240? t = 240 / (2000 × 0.04) = 3 years."
  ],
};

export default topic;
