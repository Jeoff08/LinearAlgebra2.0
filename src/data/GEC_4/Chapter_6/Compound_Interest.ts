// filename: compound-interest.ts

const topic = {
  id: "compound-interest",
  title: "Compound Interest",
  summary: "Understand how interest compounds over time, use the compound interest and continuous compounding formulas, and compute effective annual yield (APY).",
  details: `
Unlike simple interest, compound interest calculates interest not only on the original principal, but also on all previously accumulated interest. This "interest on interest" creates exponential growth over time.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE COMPOUND INTEREST FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  A = P (1 + r / n)^(n × t)

Where:
- A = Future value (total amount after t years)
- P = Principal (initial deposit or loan)
- r = Annual nominal interest rate (as a decimal)
- n = Number of compounding periods per year
  - Annually: n = 1
  - Semiannually: n = 2
  - Quarterly: n = 4
  - Monthly: n = 12
  - Daily: n = 365
- t = Time in years

Total Compound Interest Earned:
  I = A - P

Worked Example:
You invest $5,000 at 6% annual interest compounded monthly for 4 years.
- P = 5,000, r = 0.06, n = 12, t = 4
- r/n = 0.06 / 12 = 0.005
- n×t = 12 × 4 = 48
- A = 5,000 × (1.005)^48 ≈ 5,000 × 1.270489 = $6,352.45
- Interest earned = $6,352.45 - $5,000 = $1,352.45.
(Compare with simple interest: $5,000 × 0.06 × 4 = $1,200.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONTINUOUS COMPOUNDING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
As the number of compounding periods n approaches infinity, the formula approaches continuous compounding using Euler's number e ≈ 2.71828:

  A = P × e^(r × t)

Worked Example:
$5,000 invested at 6% compounded continuously for 4 years:
  A = 5,000 × e^(0.06 × 4) = 5,000 × e^(0.24) ≈ 5,000 × 1.271249 = $6,356.25.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. PRESENT VALUE (SOLVING FOR P)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To find how much you must invest today to reach a target future amount A:

  P = A / (1 + r / n)^(n × t) = A (1 + r / n)^(-n × t)

Worked Example:
How much should you deposit today at 5% compounded quarterly to have $10,000 in 6 years?
  P = 10,000 / (1 + 0.05/4)^(4×6) = 10,000 / (1.0125)^24 ≈ $7,421.97.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EFFECTIVE ANNUAL YIELD (APY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Because different accounts compound at different frequencies, Effective Annual Yield (APY) lets you compare them fairly by converting each rate to an equivalent simple annual rate:

  APY = (1 + r / n)^n - 1

Worked Example:
Compare 6% compounded monthly vs. 6.1% compounded annually:
- 6% monthly: APY = (1 + 0.06/12)^12 - 1 = (1.005)^12 - 1 ≈ 0.061678 = 6.17%.
- 6.1% annually: APY = 6.10%.
Thus, 6% compounded monthly actually earns more!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Compound interest grows exponentially: A = P(1 + r/n)^(nt).
- More frequent compounding yields a higher future value for the same nominal rate.
- Continuous compounding uses A = Pe^(rt).
- Use APY = (1 + r/n)^n - 1 to compare investments with different compounding schedules.
`,
  examples: [
    "$2,000 at 4% compounded annually for 3 years: A = 2000(1.04)^3 = $2,249.73.",
    "$2,000 at 4% compounded quarterly for 3 years: A = 2000(1.01)^12 ≈ $2,253.65.",
    "$2,000 at 4% compounded continuously for 3 years: A = 2000 × e^(0.12) ≈ $2,254.99.",
    "Present value of $5,000 due in 5 years at 6% compounded semiannually: 5000 / (1.03)^10 ≈ $3,720.47.",
    "APY of 8% compounded quarterly: (1 + 0.08/4)^4 - 1 = (1.02)^4 - 1 ≈ 8.24%."
  ],
};

export default topic;
