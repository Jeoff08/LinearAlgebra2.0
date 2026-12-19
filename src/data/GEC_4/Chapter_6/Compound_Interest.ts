// filename: compound-interest.ts

const topic = {
  id: "compound-interest",
  title: "Compound Interest",
  summary:
    "Understand how interest compounds over time, use the compound interest formula A = P(1 + r/n)^(nt) and the continuous compounding formula A = Pe^(rt), solve for present value, compute effective annual yield (APY) to compare investments, and apply compounding to savings, loans, and long-term growth.",
  details: `
Unlike simple interest, compound interest calculates interest not only on the original principal, but also on all previously accumulated interest. This "interest on interest" creates exponential growth over time. The distinction between simple and compound interest is one of the most consequential ideas in all of finance, and it is the reason that money left alone for decades can grow to many times its original size. Simple interest grows linearly: a $5,000 investment at 6% earns exactly $300 every year, forever. Compound interest grows exponentially: the first year also earns $300, but the second year earns $300 on the original $5,000 plus interest on the $300 already earned, and the third year earns still more. The gap between the two starts small and widens relentlessly, and over long horizons it becomes enormous.

The concept is ancient  compound interest tables appear in Babylonian clay tablets and in medieval European merchant manuals  but its full power became visible only with the development of exponential functions and logarithms in the seventeenth century. Today it is the mathematical foundation of every savings account, certificate of deposit, bond, mortgage, auto loan, and retirement portfolio. It is also the reason debt can spiral: a credit card balance left unpaid compounds against the borrower at rates that can double the debt in a few years. Understanding compounding is therefore not just a financial skill but a form of self-defense.

The central formula, A = P(1 + r/n)^(nt), is a single expression that answers the question "how much will I have after t years?" for any principal, any nominal rate, any compounding frequency, and any time horizon. From it, three closely related tools follow: the continuous compounding formula A = Pe^(rt), which is the limit as compounding becomes infinitely frequent; the present value formula, which runs the calculation backwards to answer "how much do I need today?"; and the effective annual yield (APY), which converts any compounding schedule into an equivalent once-a-year rate so that different accounts can be compared fairly.

This topic covers the compound interest formula and the meaning of each of its variables, the limit process that produces continuous compounding, present value as the inverse of future value, and APY as the standard tool for comparing investments. Throughout, the emphasis is on understanding what the formula is doing  why more frequent compounding produces more money, why time is the most powerful variable, and why the nominal rate alone is never enough to compare two accounts.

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

The structure of the formula repays close reading, because every piece of it has a clear meaning. The quantity r/n is the interest rate per compounding period: if the annual rate is 6% and interest is compounded monthly, then each month earns 6%/12 = 0.5%. The quantity n × t is the total number of compounding periods: four years of monthly compounding is 48 periods. The expression (1 + r/n) is the growth factor for a single period  the factor by which the balance multiplies each period. Raising that growth factor to the power n × t compounds it over all the periods, and multiplying by P applies it to the starting principal.

The exponential character of the formula comes entirely from the exponent n × t. In simple interest, the growth is proportional to time; in compound interest, the growth is exponential in time, which means each additional year multiplies the balance by the same factor rather than adding the same amount. This is why compound growth is described as "exponential" and why it accelerates: the interest earned in later years is larger than the interest earned in earlier years, even at the same rate, because it is being computed on a larger balance.

The choice of n matters less than the choice of r, but it is not negligible. Increasing the compounding frequency from annually to monthly raises the effective growth rate by about half the square of the nominal rate  small for low rates, but visible over long horizons. The limiting case, in which n becomes infinite, is treated separately in the next section and produces the continuous compounding formula. Between them, these two formulas cover essentially every compound-interest situation that arises in practice.

Worked Example 1: You invest $5,000 at 6% annual interest compounded monthly for 4 years.
- P = 5,000, r = 0.06, n = 12, t = 4.
- r/n = 0.06 / 12 = 0.005.
- n×t = 12 × 4 = 48.
- A = 5,000 × (1.005)^48 ≈ 5,000 × 1.270489 = $6,352.45.
- Interest earned = $6,352.45 - $5,000 = $1,352.45.

Compare with simple interest: $5,000 × 0.06 × 4 = $1,200. The compound interest earns $152.45 more over four years  a modest advantage at this rate and horizon, but one that grows dramatically with time. Over forty years instead of four, the same principal at the same rate would grow to roughly $54,000 with monthly compounding, versus $17,000 with simple interest. The lesson is that compounding is not a small correction to simple interest; over long horizons it is an entirely different growth process.

Worked Example 2: Compare the same $5,000 at 6% for 4 years under different compounding frequencies.
- Annually (n = 1): A = 5,000(1.06)^4 ≈ $6,312.38.
- Semiannually (n = 2): A = 5,000(1.03)^8 ≈ $6,334.92.
- Quarterly (n = 4): A = 5,000(1.015)^16 ≈ $6,346.30.
- Monthly (n = 12): A = 5,000(1.005)^48 ≈ $6,352.45.
- Daily (n = 365): A = 5,000(1 + 0.06/365)^(1460) ≈ $6,356.05.

The progression is instructive: each increase in frequency raises the future value, but the increases shrink. The jump from annual to semiannual adds about $22, from semiannual to quarterly about $11, from quarterly to monthly about $6, and from monthly to daily less than $4. The values are converging toward the continuous-compounding limit of about $6,356.25, and the convergence is fast. This is why daily compounding is only trivially better than monthly compounding for most practical purposes, and why lenders and advertisers rarely need to go beyond daily.

Worked Example 3 (Loan side): A borrower takes a $20,000 loan at 8% APR compounded monthly for 5 years, with no payments until the end. What is owed at the end?
- A = 20,000(1 + 0.08/12)^(12×5) = 20,000(1.006667)^60 ≈ 20,000 × 1.48985 = $29,797.
- Interest accrued = $29,797 - $20,000 = $9,797.

This is the darker side of compounding: the same mechanism that grows savings grows debt. A borrower who defers payments for five years on a $20,000 loan at 8% will owe nearly $30,000 when the deferment ends  an increase of almost 50%. The example illustrates why deferred-payment loans and credit-card balances are so dangerous: the interest compounds against the borrower at the same exponential rate that makes savings attractive to the lender.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONTINUOUS COMPOUNDING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

As the number of compounding periods n approaches infinity, the formula approaches continuous compounding using Euler's number e ≈ 2.71828:

  A = P × e^(r × t)

Continuous compounding is the theoretical limit of compounding more and more frequently. To see where the formula comes from, rewrite the compound formula as A = P[(1 + r/n)^(n/r)]^(rt) and let n grow without bound. The inner expression (1 + r/n)^(n/r) approaches e as n → ∞, and the outer exponent rt is unaffected, so the whole expression approaches Pe^(rt). The appearance of e is not an accident of notation; it is the mathematical signature of exponential growth under continuous compounding, and it is why e appears throughout finance, biology, and physics.

In practice, continuous compounding is an idealization. No bank actually compounds interest at every instant, but the continuous formula is useful in three ways. First, it is the upper bound on what any compounding frequency can produce at a given nominal rate, so it lets you know the maximum possible growth. Second, it is far simpler to differentiate and manipulate than the discrete formula, so it is used throughout theoretical finance and in any model that treats time as continuous. Third, in many real applications  large numbers of small transactions, continuously varying asset prices, radioactive decay  the continuous model is more natural than any discrete approximation.

Worked Example 4: $5,000 invested at 6% compounded continuously for 4 years:
  A = 5,000 × e^(0.06 × 4) = 5,000 × e^(0.24) ≈ 5,000 × 1.271249 = $6,356.25.

Compare this with the monthly-compounding result of $6,352.45 and the daily-compounding result of $6,356.05. The continuous result is the largest of the three, as it must be, but it exceeds the daily result by only $0.20 over four years. The gap between daily and continuous compounding is so small that for practical purposes they are indistinguishable, and the gap between monthly and continuous is smaller than the gap between no compounding and annual compounding. This is a useful sanity check on the continuous formula and a reminder that the choice of compounding frequency matters less than the choice of rate and the length of the horizon.

Worked Example 5 (Doubling time): How long does it take an investment to double at 6% compounded continuously?
- Set A = 2P and solve 2 = e^(0.06t).
- Take natural logarithms: ln 2 = 0.06t.
- t = ln 2 / 0.06 ≈ 0.693147 / 0.06 ≈ 11.55 years.

This is a continuous version of the famous Rule of 72, which says that a sum doubles in approximately 72/r years at r% interest. Here 72/6 = 12, and the exact answer is 11.55 years, close enough for mental arithmetic. The Rule of 72 is worth remembering because it turns the compounding formula into a quick estimate: at 6%, money doubles in about 12 years; at 8%, in about 9; at 12%, in about 6. The rule is derived from the approximation ln(1 + r) ≈ r for small r, and it is accurate to within a few percent for rates between 4% and 15%.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. PRESENT VALUE (SOLVING FOR P)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To find how much you must invest today to reach a target future amount A:

  P = A / (1 + r / n)^(n × t) = A (1 + r / n)^(-n × t)

Present value is the compound interest formula run backwards. The forward formula answers "what will this become?"; the present value formula answers "what is it worth today?" The two are inverses of each other, and the relationship between them is the foundation of all discounted cash-flow analysis in finance. The present value of a future payment is always less than the payment itself  because money received today can be invested and grown  and the difference between the two is the "discount," which represents the time value of money.

The formula is a simple division: divide the target amount by the growth factor that would apply to a deposit made today. The division is equivalent to multiplying by the reciprocal, which is why the exponent becomes negative. Both forms are worth knowing: the division form is more intuitive, and the negative-exponent form is often easier to compute and to use in algebraic manipulations.

Worked Example 6: How much should you deposit today at 5% compounded quarterly to have $10,000 in 6 years?
  P = 10,000 / (1 + 0.05/4)^(4×6) = 10,000 / (1.0125)^24 ≈ 10,000 / 1.347351 ≈ $7,421.97.

The interpretation is that $7,421.97 invested today at 5% compounded quarterly will grow to exactly $10,000 in six years. The difference between the deposit and the target, $2,578.03, is the interest earned over the period. This kind of calculation is used constantly in retirement planning: given a target retirement balance, an assumed rate of return, and a number of years, the present value formula tells you the lump sum you would need to set aside today to hit the target.

Worked Example 7: A savings goal is $50,000 in 18 years at an assumed 7% annual return compounded monthly. What lump sum is needed today?
  P = 50,000 / (1 + 0.07/12)^(12×18) = 50,000 / (1.005833)^216 ≈ 50,000 / 3.50136 ≈ $14,280.

The result  a deposit of about $14,280 growing to $50,000 in 18 years  is a vivid illustration of the power of compounding over long horizons. The deposit is less than 30% of the target, and the remaining 70% is interest. The longer the horizon and the higher the rate, the smaller the fraction of the target that must be deposited today.

Worked Example 8 (Present value of a debt): A debt of $8,000 is due in 3 years at 9% compounded semiannually. What is its value today?
  P = 8,000 / (1 + 0.09/2)^(2×3) = 8,000 / (1.045)^6 ≈ 8,000 / 1.30226 ≈ $6,143.47.

Present value is not only for savings. It is also the correct way to compare a debt due in the future with a payment today. If a borrower is offered the choice between paying $8,000 in three years and paying a lump sum today, the fair amount today is the present value of the future payment  the amount that, if invested at the market rate, would grow to exactly $8,000 in three years. Offering to pay more than that is paying more than the debt is worth; offering less is offering a discount that the lender has no reason to accept.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EFFECTIVE ANNUAL YIELD (APY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because different accounts compound at different frequencies, Effective Annual Yield (APY) lets you compare them fairly by converting each rate to an equivalent simple annual rate:

  APY = (1 + r / n)^n - 1

The APY  also called the effective annual rate (EAR) or effective rate  is the single most useful number for comparing investments, because it neutralizes the effect of compounding frequency. Two accounts with the same nominal rate but different compounding schedules will have different APYs, and the account with the higher APY will produce more money after one year of investment. Conversely, two accounts with different nominal rates can have the same APY if the one with the lower nominal rate compounds more frequently.

The formula is simply the compound interest formula applied to a one-year horizon with P = 1: A = 1 × (1 + r/n)^n, and the APY is the amount by which that exceeds 1. The result is the percentage growth of a single dollar over one year, and it is directly comparable across accounts because every account is being measured on the same one-year basis.

Worked Example 9: Compare 6% compounded monthly vs. 6.1% compounded annually.
- 6% monthly: APY = (1 + 0.06/12)^12 - 1 = (1.005)^12 - 1 ≈ 0.061678 = 6.17%.
- 6.1% annually: APY = 6.10%.

Thus, 6% compounded monthly actually earns more than 6.1% compounded annually, despite the lower nominal rate. The difference is small in this case  about 0.07 percentage points  but it is real, and it grows with the nominal rate and with the frequency of compounding. At low rates, the difference between compounding frequencies is modest; at high rates, it can be substantial. This is why APY, not the nominal rate, is the correct number to compare when choosing between accounts.

Worked Example 10: Compare three accounts with nominal rates and compounding schedules:
- Account A: 4.00% compounded annually.
- Account B: 3.95% compounded monthly.
- Account C: 3.90% compounded daily.

Compute APY for each:
- Account A: (1 + 0.04/1)^1 - 1 = 4.000%.
- Account B: (1 + 0.0395/12)^12 - 1 ≈ 4.022%.
- Account C: (1 + 0.039/365)^365 - 1 ≈ 3.977%.

The ranking by APY is B > A > C, which is different from the ranking by nominal rate (A > B > C). Account B has the lowest nominal rate of the top two but the highest APY, because its monthly compounding more than compensates for its slightly lower nominal rate. Account C, despite daily compounding, has the lowest APY because its nominal rate is lowest by too large a margin. The lesson is that neither nominal rate nor compounding frequency alone determines which account is best; only the APY does.

Worked Example 11: What nominal rate compounded quarterly is required to achieve an APY of 5%?
- Set (1 + r/4)^4 - 1 = 0.05, so (1 + r/4)^4 = 1.05.
- Take the fourth root: 1 + r/4 = 1.05^(1/4) ≈ 1.012272.
- Solve: r/4 ≈ 0.012272, so r ≈ 0.049088 = 4.91%.

The nominal rate needed is less than the APY, because quarterly compounding provides some growth on its own. This kind of calculation is used when a borrower or investor is quoted a nominal rate but cares about the effective rate: a loan advertised at "4.91% compounded quarterly" actually costs 5% per year in effective terms, and that 5% is what matters for comparing it to a loan advertised at 5% compounded annually.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. APPLICATIONS AND INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Compound interest appears in a remarkable range of practical situations, and the same formula underlies all of them. A few of the most important are worth naming explicitly.

• Savings and investments: Every savings account, money-market fund, certificate of deposit, and bond pays compound interest, usually at a frequency stated in the account terms. The APY quoted by banks is the effective annual yield, computed from the nominal rate and the compounding frequency exactly as in the previous section.

• Loans and credit cards: A loan is compound interest working in reverse. Credit-card balances typically compound daily at rates of 18% to 30% APR, which is why unpaid balances can grow explosively. A $5,000 balance at 24% compounded daily grows to about $6,350 in a year if no payments are made  the same exponential process that makes savings attractive, working against the borrower.

• Retirement planning: The Rule of 72 and the present value formula are the two most important tools in retirement planning. The first tells you how fast a balance doubles; the second tells you the lump sum needed today to reach a target. For example, a 25-year-old who invests $10,000 at 7% compounded annually will have roughly $76,000 at age 65, and a 45-year-old would need about $19,000 to reach the same figure  the difference is the twenty extra years of compounding.

• Inflation: Inflation is compound growth in the general price level, and it can be modeled with the same formula. At 3% annual inflation, prices double in about 24 years, and $100 today has the purchasing power of about $55 in 20 years. The present value formula is therefore also the tool for comparing dollar amounts across time: $100 in 20 years is worth about $55 today at 3% inflation, and any financial decision that spans decades must account for this.

• Economic growth: National and corporate growth rates are usually quoted as annual compound rates, and the formula is used to project future GDP, revenue, or population. A country growing at 7% per year doubles its output in about 10 years; one growing at 2% per year doubles in about 35 years. The difference between 2% and 7% growth, which seems small in a single year, is the difference between one lifetime of stagnation and one lifetime of transformation.

Across all of these applications, the crucial interpretive point is the same: the future value depends on three variables  the rate, the frequency, and above all the time  and time is by far the most powerful. Doubling the rate roughly doubles the growth, but doubling the time more than doubles it, because growth is exponential. This is why starting to save early is so important: an investment made at age 25 has forty years to compound, while the same investment made at age 45 has only twenty, and the earlier investment will be worth several times the later one even if the later one is larger in nominal terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Compound interest grows exponentially: A = P(1 + r/n)^(nt). The exponent nt is what produces exponential growth, and it is why compound interest is fundamentally different from simple interest over long horizons.

• More frequent compounding yields a higher future value for the same nominal rate, but the gains diminish quickly. The jump from annual to monthly compounding is significant; the jump from monthly to daily is small; the jump from daily to continuous is negligible.

• Continuous compounding uses A = Pe^(rt), which is the limit of the discrete formula as n → ∞. It is useful as an upper bound, as a mathematical convenience, and as the natural model when time is treated as continuous.

• Present value is the compound formula run backwards: P = A / (1 + r/n)^(nt). It answers the question "how much do I need today?" and it is the basis of all discounted cash-flow analysis.

• Use APY = (1 + r/n)^n - 1 to compare investments with different compounding schedules. The nominal rate alone is never sufficient to compare two accounts; the APY is the correct number, because it neutralizes the effect of compounding frequency.

• Time is the most powerful variable in the formula. Doubling the time more than doubles the growth, because growth is exponential. This is why starting to save early matters more than saving a slightly larger amount later.

• The same formula that grows savings grows debts. A credit-card balance or a deferred-payment loan compounds against the borrower at the same exponential rate, which is why carrying a balance is so costly.

• The Rule of 72 gives a quick estimate of doubling time: 72/r years at r% annual interest. It is accurate to within a few percent for rates between 4% and 15%, and it is a useful tool for mental arithmetic.

• The compound interest formula also underlies inflation, economic growth, and any quantity that grows at a fixed percentage rate over time. Recognizing the formula in these contexts is a powerful conceptual transfer, because it turns a financial tool into a general model of exponential change.
`,
  examples: [
    "$2,000 at 4% compounded annually for 3 years: A = 2000(1.04)^3 = $2,249.73.",
    "$2,000 at 4% compounded quarterly for 3 years: A = 2000(1.01)^12 ≈ $2,253.65.",
    "$2,000 at 4% compounded continuously for 3 years: A = 2000 × e^(0.12) ≈ $2,254.99.",
    "Present value of $5,000 due in 5 years at 6% compounded semiannually: 5000 / (1.03)^10 ≈ $3,720.47.",
    "APY of 8% compounded quarterly: (1 + 0.08/4)^4 - 1 = (1.02)^4 - 1 ≈ 8.24%.",
    "6% compounded monthly: APY = (1.005)^12 - 1 ≈ 6.17%, which beats 6.1% compounded annually.",
    "Doubling time at 8% compounded continuously: t = ln 2 / 0.08 ≈ 8.66 years (Rule of 72 estimates 9 years).",
    "Credit-card debt: $5,000 at 24% APR compounded daily grows to about $6,350 in one year with no payments.",
    "Retirement: $10,000 invested at 7% compounded monthly for 40 years grows to 10,000(1.005833)^480 ≈ $163,300.",
    "Nominal rate for a 5% APY with quarterly compounding: r = 4((1.05)^(1/4) - 1) ≈ 4.91%.",
    "Inflation: at 3% per year, prices double in ln 2 / 0.03 ≈ 23.1 years.",
    "Loan deferment: $20,000 at 8% compounded monthly for 5 years grows to about $29,797 if no payments are made.",
  ],
};

export default topic;