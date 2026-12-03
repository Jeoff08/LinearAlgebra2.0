// filename: methods-of-savings.ts

const topic = {
  id: "methods-of-savings",
  title: "Methods of Savings",
  summary: "Compare savings vehicles such as savings accounts, CDs, and money market accounts, and use the future value of an annuity formula to plan regular savings.",
  details: `
Saving money consistently is the foundation of financial security. Beyond choosing where to keep your money, understanding how regular deposits grow through compound interest allows you to plan for emergencies, major purchases, and retirement.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. COMMON SAVINGS VEHICLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Regular / High-Yield Savings Accounts (HYSA):
   - Liquid (easy to withdraw), FDIC/NCUA insured up to $250,000.
   - HYSAs offer much higher interest rates than traditional brick-and-mortar banks.

2. Certificates of Deposit (CDs):
   - You lock in your money for a fixed term (e.g., 6 months, 1 year, 5 years) in exchange for a guaranteed, usually higher interest rate.
   - Early withdrawal typically incurs a penalty.

3. Money Market Accounts (MMAs):
   - Combine features of savings and checking accounts (often include check-writing or debit access).
   - Usually require a higher minimum balance.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FUTURE VALUE OF AN ANNUITY (REGULAR SAVINGS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When you make equal, regular deposits (PMT) at the end of each compounding period, you are building an ordinary annuity. Its future value is:

  A = PMT × [ ((1 + r / n)^(n × t) - 1) / (r / n) ]

Where:
- A = Future value of the savings plan
- PMT = Regular deposit amount per period
- r = Annual interest rate (as a decimal)
- n = Number of deposits/compounding periods per year
- t = Time in years

Worked Example:
You deposit $200 at the end of each month into an account earning 6% compounded monthly for 5 years.
- PMT = 200, r = 0.06, n = 12, t = 5
- r/n = 0.005,  n×t = 60
- A = 200 × [ ((1.005)^60 - 1) / 0.005 ]
- (1.005)^60 ≈ 1.348850
- A = 200 × [ 0.348850 / 0.005 ] = 200 × 69.7700 = $13,954.01.
Note: Total out-of-pocket deposits = $200 × 60 = $12,000. Interest earned = $1,954.01!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SINKING FUNDS (SOLVING FOR PMT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To find how much you must save each period to reach a specific goal A:

  PMT = A × (r / n) / [ (1 + r / n)^(n × t) - 1 ]

Worked Example:
You want to save $15,000 for a car down payment in 3 years in an account paying 4.8% compounded monthly.
- A = 15,000, r/n = 0.048/12 = 0.004, n×t = 36
- PMT = 15,000 × 0.004 / [ (1.004)^36 - 1 ]
- (1.004)^36 ≈ 1.154552
- PMT = 60 / 0.154552 ≈ $388.22 per month.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE RULE OF 72
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A quick mental math estimate for how many years it takes an investment to double at a fixed annual interest rate:

  Doubling Time ≈ 72 / (Annual Interest Rate in %)

Example: At 6% annual interest, money doubles in roughly 72 / 6 = 12 years.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Match your savings tool to your timeline: HYSAs for emergency funds, CDs for fixed-timeline goals.
- Regular deposits harness compound interest exponentially via the annuity formula.
- Use the sinking fund formula to determine the exact monthly savings needed to hit a target.
- The Rule of 72 gives a fast estimate of doubling time: 72 / rate(%).
`,
  examples: [
    "Depositing $100/month at 6% compounded monthly for 10 years grows to 100 × ((1.005)^120 - 1)/0.005 ≈ $16,387.93.",
    "To save $6,000 in 2 years at 3% compounded monthly, deposit 6000 × 0.0025 / ((1.0025)^24 - 1) ≈ $242.89/month.",
    "By the Rule of 72, an account earning 8% doubles in approximately 72 / 8 = 9 years.",
    "A $5,000 1-year CD at 4.5% compounded monthly matures to 5000(1 + 0.045/12)^12 ≈ $5,229.70.",
    "If you deposit $250/month for 4 years, your total principal contributed is $250 × 48 = $12,000."
  ],
};

export default topic;
