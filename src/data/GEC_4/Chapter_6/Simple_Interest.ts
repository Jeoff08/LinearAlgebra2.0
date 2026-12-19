// filename: simple-interest.ts

const topic = {
  id: "simple-interest",
  title: "Simple Interest",
  summary:
    "Calculate interest earned or owed using the simple interest formula I = Prt, solve for principal, rate, or time, compute future value and maturity amounts, convert time to years using exact and ordinary interest, and analyze simple discount notes such as T-bills.",
  details: `
Interest is the fee paid for borrowing money, or the reward earned for lending or depositing money. In simple interest, interest is calculated only on the original principal throughout the entire term. This is the cleanest and most elementary interest model, and it is the foundation on which the more complex models  compound interest, annuities, and amortized loans  are built. Understanding simple interest thoroughly makes the later topics far easier, because every more complex formula is a modification of the same basic idea: interest equals principal times rate times time.

The defining feature of simple interest is that the interest is never added back to the principal to earn additional interest. If you deposit $1,000 at 5% simple interest, you earn $50 every year, year after year, regardless of how long the money stays in the account. The interest grows linearly: after 10 years you have earned $500, after 20 years $1,000, and so on. This is different from compound interest, where the interest is added to the principal each period and earns interest itself, producing exponential growth. Simple interest is linear; compound interest is exponential. The distinction is small at first and enormous over long horizons, and it is the single most important conceptual point in the topic.

Simple interest appears in a narrower range of real-world situations than compound interest, but the situations where it does appear are important. Short-term loans  car title loans, payday-style advances, and some personal loans  are often quoted in simple interest terms. Treasury bills and other short-term government securities are sold at a discount, which is a simple interest calculation run in reverse. Some savings bonds and certificates of deposit pay simple interest for short terms. And the simple interest formula is the conceptual basis for the more complex formulas, so understanding it is a prerequisite for understanding them.

The formula itself is deceptively simple: I = P × r × t. The three variables are principal, rate, and time, and the only real difficulty in applying the formula is unit consistency. The rate is annual, so the time must be in years. A loan of 9 months must be converted to t = 9/12 = 0.75 years; a loan of 90 days must be converted using either the exact convention (90/365) or the ordinary convention (90/360). Failing to convert the time is the most common error in the entire topic, and it produces answers that are off by a factor of 12 or more.

This topic covers the simple interest formula and the future value formula, the process of solving for any of the four variables, the conversion of time from months, weeks, and days to years, the difference between exact and ordinary interest, the treatment of simple discount notes, and a set of worked examples showing how the formula answers practical questions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE SIMPLE INTEREST FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  I = P × r × t

Where:
- I = Simple interest earned or paid (in dollars)
- P = Principal (the initial amount invested or borrowed)
- r = Annual interest rate (expressed as a decimal)
- t = Time (in years)

The formula is a product of three quantities, and each has a clear interpretation. The principal is the amount of money involved; the rate is the fraction of that principal charged or earned per year; and the time is the number of years the money is held. Multiplying them gives the total interest. The structure is intuitive: doubling the principal doubles the interest, doubling the rate doubles the interest, and doubling the time doubles the interest. Every relationship is proportional, which is what makes simple interest linear.

The rate must be expressed as a decimal, not as a percentage. A rate of 5% is r = 0.05, not r = 5. This seems trivial but is the second most common error in the topic after failing to convert the time. A quick check catches it: an interest calculation that produces a result 100 times too large or too small usually has the rate in the wrong form.

Future Value (Maturity Value), A:
  A = P + I = P + Prt = P(1 + rt)

The future value is the total amount at the end of the term  the principal plus the interest. It is also called the maturity value, especially in the context of loans and notes, because it is the amount that is due at maturity. The formula A = P(1 + rt) is the simplest of the many future value formulas in finance; the compound interest formula A = P(1 + r/n)^(nt) reduces to it when there is no compounding (or equivalently, when the interest is withdrawn each period rather than reinvested).

Important: Because r is an ANNUAL rate, t MUST be in years!
- Months to years: t = months / 12  (e.g., 9 months = 9/12 = 0.75 years)
- Weeks to years: t = weeks / 52
- Days to years:
  - Exact interest: t = days / 365
  - Ordinary (banker's) interest: t = days / 360

The unit conversion is where most errors occur, and it deserves careful attention. The rate is stated as an annual rate, so the time must be stated in years to make the units consistent. A loan of 8 months at 6% annual interest does not earn 8 times the interest of a one-year loan; it earns 8/12 of it, because 8 months is 8/12 of a year. The conversion from months to years is the most common, and it is straightforward: divide by 12.

The conversion from days involves a choice. The exact interest convention uses 365 days in a year, which is the actual number of days in a non-leap year. The ordinary (banker's) interest convention uses 360 days in a year, which is a historical simplification that makes hand calculations easier. The two conventions produce slightly different results: a 90-day loan at 6% earns 90/365 of the annual interest under the exact convention and 90/360 under the ordinary convention. The ordinary convention produces slightly more interest, because it divides by a smaller denominator, and it is the convention used by most banks for short-term loans and by the U.S. government for some securities. The difference is small  about 1.4%  but it matters in commercial contexts where short-term interest amounts can be large.

Worked Example 1: You deposit $2,500 in an account paying 4% simple interest for 3 years. Find the interest and the future value.
- I = 2,500 × 0.04 × 3 = $300.
- A = $2,500 + $300 = $2,800.

The example is the simplest possible application of the formula. The deposit earns $100 per year for three years, for a total of $300, and the future value is the original $2,500 plus the $300. The annual interest of $100 is 4% of $2,500, which is a useful sanity check: the first year's interest should always equal P × r, and here it does.

Worked Example 2 (Time in months): You borrow $1,800 at 6% simple interest for 8 months. Find the interest and the total repayment.
- t = 8 / 12 = 2/3 year.
- I = 1,800 × 0.06 × (2/3) = $72.
- Total to repay = $1,800 + $72 = $1,872.

The critical step in this example is the time conversion. If the borrower had used t = 8 instead of t = 2/3, the interest would have been $864  twelve times too large. The conversion to years is not optional; it is what makes the units consistent. The result of $72 is the correct answer: 6% of $1,800 is $108 per year, and 8 months is two-thirds of a year, so the interest is two-thirds of $108, or $72.

Worked Example 3 (Time in days, exact vs. ordinary): A 90-day loan of $5,000 at 7% simple interest. Compute the interest under both conventions.
- Exact interest: t = 90 / 365 ≈ 0.246575, I = 5,000 × 0.07 × 0.246575 ≈ $86.30.
- Ordinary interest: t = 90 / 360 = 0.25, I = 5,000 × 0.07 × 0.25 = $87.50.
- The ordinary convention produces $1.20 more interest, about 1.4% higher.

The comparison shows the small but real difference between the two conventions. The ordinary convention is more favorable to the lender, because it charges slightly more interest for the same nominal rate and term. The exact convention is more favorable to the borrower. In practice, the choice is determined by the terms of the loan or security, not by the parties' preferences, but it is worth knowing that the difference exists and why.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SOLVING FOR I, P, r, OR t
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

We can rearrange I = Prt to solve for any missing variable:
- P = I / (r × t)
- r = I / (P × t)
- t = I / (P × r)

The formula is a single equation in four variables, so if any three are known, the fourth can be found by simple algebra. The rearrangements are all straightforward divisions, and they follow the same logic: to isolate a variable, divide both sides by the product of the other two. The ability to solve for each variable is what makes the formula useful in practice, because different problems give you different information. A saver might know the interest earned and the rate and want the principal; a lender might know the interest, the principal, and the time and want the rate; a borrower might know the interest, the principal, and the rate and want the time.

Worked Example 4 (Finding the rate): A $4,000 investment earns $540 in simple interest over 3 years. Find the rate.
- r = I / (P × t) = 540 / (4,000 × 3) = 540 / 12,000 = 0.045 = 4.5%.

The rate calculation is a common practical task: given the interest you actually earned, what rate does it represent? The answer of 4.5% is the annual rate, which is directly comparable to the rates advertised by other accounts. The check is straightforward: 4.5% of $4,000 is $180 per year, and over three years that is $540, as required.

Worked Example 5 (Finding the principal): How much must you invest at 5% simple interest to earn $600 in 4 years?
- P = I / (r × t) = 600 / (0.05 × 4) = 600 / 0.20 = $3,000.

This is the reverse of the usual calculation: instead of starting with the principal and finding the interest, you start with the desired interest and find the principal. The answer of $3,000 is the amount that, at 5% simple interest for four years, produces exactly $600 of interest. A saver who needs a certain amount of interest income  to cover a specific expense, for example  can use this calculation to determine how much to deposit.

Worked Example 6 (Finding the time): How long will it take $2,000 at 4% simple interest to earn $240?
- t = I / (P × r) = 240 / (2,000 × 0.04) = 240 / 80 = 3 years.

The time calculation is useful for planning: given a target amount of interest, a principal, and a rate, how long must the money stay invested? The answer here is three years, which means the saver will reach the target in three years without any additional deposits. The result can also be converted to months or days using the reverse of the earlier conversions, if a more precise answer is needed.

Worked Example 7 (Finding the maturity value directly): A $2,500 deposit at 4% simple interest for 3 years. Find the maturity value using A = P(1 + rt) directly, without computing I first.
- A = 2,500 × (1 + 0.04 × 3) = 2,500 × 1.12 = $2,800.
- This matches the earlier calculation of $2,500 + $300 = $2,800.

The direct calculation is a useful shortcut. It combines the principal and the interest into a single multiplication, which is faster and less error-prone than computing the interest separately and then adding it. The factor (1 + rt) is the growth factor for simple interest, and it plays the same role that (1 + r/n)^(nt) plays in the compound interest formula. Recognizing this parallel makes the two topics easier to keep straight.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SIMPLE INTEREST VERSUS COMPOUND INTEREST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most important conceptual point in this topic is the difference between simple and compound interest. In simple interest, the interest is computed only on the original principal. In compound interest, the interest is added to the principal each period and earns interest itself. The difference is small over short periods and enormous over long ones.

A comparison makes the point vivid. Suppose you invest $1,000 at 5% for 30 years. Under simple interest, you earn $50 per year for 30 years, for a total of $1,500 in interest and a final balance of $2,500. Under annual compound interest, the balance grows to $1,000 × (1.05)^30 ≈ $4,321.94  more than $1,800 more than the simple interest result. The compound result is larger because the interest is itself earning interest, and over 30 years that compounding effect is enormous.

The reason simple interest is still worth studying is that it is the foundation of the more complex models. The compound interest formula A = P(1 + r/n)^(nt) reduces to the simple interest formula A = P(1 + rt) when n = 1 and the interest is not reinvested, which is the simple interest case. The simple discount formula for T-bills is a simple interest calculation in reverse. The present value formula for a single future payment is the simple interest formula solved for P. Every one of these more complex tools is a variation on the simple interest idea, and understanding simple interest thoroughly makes them all easier to learn.

Worked Example 8 (Simple vs. compound over time): Compare $1,000 at 5% simple interest and at 5% annual compound interest over 10, 20, and 30 years.
- At 10 years: simple A = $1,000 × (1 + 0.05 × 10) = $1,500; compound A = $1,000 × (1.05)^10 ≈ $1,628.89.
- At 20 years: simple A = $2,000; compound A ≈ $2,653.30.
- At 30 years: simple A = $2,500; compound A ≈ $4,321.94.

The comparison shows the gap widening over time. At 10 years, the compound result is about $129 higher than the simple result. At 20 years, the gap is about $653. At 30 years, it is about $1,822. The gap grows because compound interest is exponential and simple interest is linear, and exponential growth eventually overwhelms linear growth. This is why compound interest is the more important model for long-term savings and investments, and why simple interest is more relevant for short-term loans and notes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DISCOUNTED LOANS (T-BILLS AND SHORT-TERM NOTES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In a simple discount note, the interest (bank discount) is subtracted upfront from the face value, and the borrower receives the proceeds.
- Bank Discount: D = M × d × t  (M = maturity value, d = discount rate)
- Proceeds: P = M - D

A discount note is a loan or security in which the interest is deducted at the start rather than paid at the end. The borrower receives less than the face value of the note, and repays the face value at maturity. Treasury bills are the most familiar example: an investor buys a T-bill at a price below its face value and receives the face value at maturity, and the difference is the interest. The formula is a simple interest calculation, but with the interest computed on the maturity value rather than the principal, which is the reverse of the usual convention.

The structure has an important implication: the effective interest rate on a discount note is higher than the stated discount rate. If you borrow $1,000 for one year at a 5% discount rate, you receive $950 and repay $1,000. The interest is $50, but you only had the use of $950, so the effective rate is $50 / $950 ≈ 5.26%, not 5%. This is why discount notes are slightly more expensive than they appear from the quoted rate, and why comparing discount rates to ordinary interest rates requires care.

The bank discount formula uses M (maturity value) as the base, which is different from the ordinary simple interest formula, which uses P (principal) as the base. This is a subtle but important difference: a discount rate of d applied to M is not equivalent to a simple interest rate of d applied to P. The relationship between the two is d_effective = d / (1 - d × t), which shows that the effective rate is always higher than the stated discount rate for positive t.

Worked Example 9 (T-bill): A 90-day T-bill with a face value of $10,000 is sold at a discount rate of 4%. What is the purchase price (proceeds), and what is the effective annual return?
- Bank discount: D = $10,000 × 0.04 × (90/360) = $100.
- Proceeds: P = $10,000 - $100 = $9,900.
- The investor pays $9,900 and receives $10,000 in 90 days, earning $100.
- Effective annual return: $100 / $9,900 × (360/90) ≈ 0.0404 = 4.04%.

The example shows the discount calculation and the effective return. The investor's actual return is 4.04%, slightly higher than the stated 4% discount rate, because the discount is computed on the maturity value and the investor's outlay is the smaller proceeds. The 360-day convention is used because T-bills are quoted on a bank-discount basis with a 360-day year, which is the standard convention for U.S. Treasury bills.

Worked Example 10 (Short-term note): A borrower signs a 6-month note for $5,000 at a 6% discount rate. What are the proceeds, and what is the effective annual rate?
- Bank discount: D = $5,000 × 0.06 × (6/12) = $150.
- Proceeds: P = $5,000 - $150 = $4,850.
- The borrower receives $4,850 and repays $5,000 in six months.
- Effective annual rate: $150 / $4,850 × 2 ≈ 0.0619 = 6.19%.

The borrower's effective cost is 6.19%, higher than the stated 6% discount rate, because the interest of $150 is charged on the full $5,000 while the borrower only receives $4,850. This is the discount-note equivalent of the difference between APR and the stated rate on a loan with upfront fees: the stated rate understates the true cost when fees or discounts are deducted from the principal.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and they come from unit inconsistencies and from using the wrong formula for the situation.

• Forgetting to convert time to years. The rate is annual, so time must be in years. A 9-month loan is t = 0.75, not t = 9. This is the most common error in the topic, and it produces answers that are off by a factor of 12.

• Using the percentage rate instead of the decimal. A 5% rate is r = 0.05, not r = 5. An answer that is 100 times too large usually means the rate was not converted to a decimal.

• Using the wrong day-count convention. Exact interest uses 365 days; ordinary interest uses 360. The choice should match the terms of the problem, and the difference is small but real.

• Mixing up the discount formula with the ordinary formula. In a discount note, the discount is computed on the maturity value (M), not the principal (P). Using P instead of M understates the discount and overstates the proceeds.

• Forgetting that simple interest does not compound. If you are asked for the future value of a long-term investment and the interest is not reinvested, use the simple interest formula. If the interest is reinvested, use the compound interest formula.

• Assuming a discount rate equals the effective rate. The effective rate on a discount note is higher than the stated discount rate, because the discount is computed on the maturity value and the borrower receives only the proceeds.

Every one of these errors disappears if you are explicit about the units, write down the formula before substituting, and check that the answer is reasonable. A quick mental estimate  the interest should be a small fraction of the principal, comparable to the rate times the time  catches most of the errors immediately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Simple interest formula: I = Prt, and future value A = P(1 + rt). The interest is computed only on the original principal and is never added to it to earn additional interest.

• Always convert the interest rate to a decimal and the time to years. The rate is annual, so a loan of 9 months is t = 9/12 = 0.75 years, and a loan of 90 days is t = 90/365 or 90/360 depending on the convention.

• Simple interest grows linearly over time because interest is never added to the principal to earn additional interest. Compound interest grows exponentially because the interest is added to the principal each period. The difference is small at first and enormous over long horizons.

• The formula can be rearranged to solve for any of the four variables: P = I/(rt), r = I/(Pt), t = I/(Pr). Different problems give different information, and the ability to solve for each variable is what makes the formula useful.

• Exact interest uses 365 days in a year; ordinary (banker's) interest uses 360. The ordinary convention produces slightly more interest because it divides by a smaller denominator, and it is the standard for short-term commercial loans and T-bills.

• In a simple discount note, the interest (bank discount) is subtracted upfront: D = M × d × t, and the proceeds are P = M - D. The discount is computed on the maturity value, not the principal, which is the reverse of the ordinary simple interest convention.

• The effective rate on a discount note is higher than the stated discount rate, because the discount is computed on the maturity value while the borrower receives only the proceeds. A 5% discount rate produces an effective rate of about 5.26% for a one-year note.

• Simple interest is the foundation of the more complex interest models. The compound interest formula, the present value formula, and the discount formulas all reduce to or derive from the simple interest formula in special cases, so understanding simple interest thoroughly makes the later topics much easier.
`,
  examples: [
    "$1,000 at 5% simple interest for 2 years earns I = 1000 × 0.05 × 2 = $100.",
    "Future value of $1,500 at 4% simple interest for 6 months: A = 1500(1 + 0.04 × 0.5) = $1,530.",
    "To earn $360 in 3 years at 6% simple interest, invest P = 360 / (0.06 × 3) = $2,000.",
    "If $5,000 grows to $5,750 in 3 years, I = $750 and r = 750 / (5000 × 3) = 5%.",
    "How long for $2,000 at 4% simple interest to earn $240? t = 240 / (2000 × 0.04) = 3 years.",
    "$2,500 at 4% for 3 years: I = $300, A = $2,800.",
    "$1,800 at 6% for 8 months: t = 8/12, I = $72, total repayment $1,872.",
    "$4,000 earning $540 in 3 years implies r = 540 / 12,000 = 4.5%.",
    "To earn $600 in 4 years at 5%, invest P = 600 / (0.05 × 4) = $3,000.",
    "90-day loan of $5,000 at 7%: exact interest $86.30, ordinary interest $87.50.",
    "$1,000 at 5% for 30 years: simple gives $2,500; annual compound gives about $4,321.94.",
    "T-bill: $10,000 face value, 90 days, 4% discount → D = $100, proceeds $9,900, effective annual return about 4.04%.",
    "Discount note: $5,000 face value, 6 months, 6% discount → D = $150, proceeds $4,850, effective annual rate about 6.19%.",
    "Time conversion: 18 months = 18/12 = 1.5 years; 45 days exact = 45/365 ≈ 0.1233 years; 45 days ordinary = 45/360 = 0.125 years.",
    "Maturity value direct: $1,200 at 3.5% for 2.5 years → A = 1,200(1 + 0.035 × 2.5) = $1,305.",
  ],
};

export default topic;