// filename: investments.ts

const topic = {
  id: "investments",
  title: "Investments",
  summary:
    "Explore stocks, bonds, mutual funds, and retirement accounts, calculate total return, dividend yield, capital gains, and real returns adjusted for inflation, understand the risk-return tradeoff and diversification, and evaluate the long-term impact of fees, taxes, and employer matching.",
  details: `
Investing puts your money to work in assets that have the potential to grow in value or generate income over time  helping you outpace inflation and build long-term wealth. This is the fundamental difference between saving and investing. Saving preserves money; investing grows it. A savings account earns a small, safe interest rate, but that rate is often below inflation, which means the money in a savings account can lose purchasing power over time. Investing accepts the risk of short-term loss in exchange for the possibility of long-term growth that exceeds inflation. The entire discipline of investing is about managing that trade-off intelligently: taking enough risk to grow your money, but not more risk than you can tolerate or than your goals require.

The financial system offers a remarkable variety of assets to invest in, each with its own risk profile, return potential, tax treatment, and liquidity. Stocks offer the highest long-term returns but with the most volatility. Bonds offer steadier income and lower risk but with lower long-term returns. Mutual funds and ETFs package hundreds or thousands of individual securities into a single investment, giving instant diversification. Retirement accounts wrap these investments in tax advantages that can be worth tens of thousands of dollars over a career. Understanding what each of these is, and how they fit together, is the foundation of financial literacy. The investor who understands the difference between a stock and a bond, or between a Traditional IRA and a Roth IRA, is in a fundamentally different position from the one who does not.

The numbers in investing are deceptively simple. Total return is the change in value plus any income received, divided by the starting value. Dividend yield is the annual dividend divided by the share price. Real return is the nominal return adjusted for inflation. But behind these simple formulas lie powerful ideas. Compounding means that a 1% difference in annual return, sustained over decades, produces a dramatically different ending balance. Fees that seem tiny  1% of assets per year  can consume a quarter or more of a lifetime's investment gains. Taxes on investment income can reduce the effective return by 15% to 30% or more, and tax-advantaged accounts can shelter that income entirely. Inflation, the silent erosion of purchasing power, means that a return that looks positive in nominal terms can be negative in real terms. Every one of these effects compounds, and every one of them matters enormously over a long horizon.

This topic covers the major asset classes and their characteristics, the measurement of investment returns in dollars and percentages, the risk-return tradeoff and diversification, the effect of inflation on real returns, the tax treatment of different account types, the impact of fees, and the long-term arithmetic of compounding that makes all of these considerations so important.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MAJOR INVESTMENT TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Stocks (Equities):
   - Represent partial ownership in a corporation.
   - Investors earn money through capital gains (selling at a higher price) and dividends (periodic profit distributions).
   - Higher potential returns, higher short-term volatility.

A stock is a share of ownership in a company. When you buy a share of stock, you become a part-owner of the business, entitled to a proportional share of its future profits. That ownership is expressed in two ways. The first is the share price, which fluctuates with the market's assessment of the company's prospects and can rise or fall dramatically over short periods. The second is dividends, which are periodic cash payments made by some companies out of their profits. Over long periods, stock returns have been significantly higher than bond returns, because the stockholder is a residual claimant: after all the company's obligations are paid, the stockholder gets whatever is left. That residual position is riskier  in a bankruptcy, stockholders are paid last, after bondholders and other creditors  but it is also the position with the most upside.

The key feature of stocks is volatility. Over a single year, a stock can easily rise 30% or fall 30%, and a broad stock market index can fall 20% or more in a bear market. Over periods of twenty years or longer, however, the stock market has historically produced positive returns, and the volatility averages out. This is why stocks are appropriate for long-term goals  retirement, a child's education fund  but not for money that will be needed in the next few years.

2. Bonds (Fixed Income):
   - Loans made by an investor to a government or corporation in exchange for periodic interest payments (coupons) and return of face value at maturity.
   - Generally lower risk and lower return than stocks.

A bond is a loan. When you buy a bond, you are lending money to a government or a corporation, which agrees to pay you a fixed rate of interest (the coupon) at regular intervals and to return the face value of the bond at maturity. The coupon payments are contractual, which means the bondholder is entitled to them regardless of how the issuer is doing  up to the point of default. This makes bonds fundamentally less risky than stocks, because the bondholder is paid before the stockholder and the payments are fixed rather than dependent on profits.

The trade-off is that bond returns are lower, especially over long periods, and they do not participate in the growth of the issuer. A bondholder receives the coupon and the face value, nothing more. There is also a subtler risk: interest rate risk. When market interest rates rise, the price of existing bonds falls, because their fixed coupons become less attractive relative to new bonds issued at higher rates. A bondholder who needs to sell before maturity may take a loss even if the issuer never defaults. This is why bond prices and interest rates move in opposite directions, and why the "risk-free" characterization of government bonds is only true for the specific case of holding to maturity with no default.

3. Mutual Funds & Exchange-Traded Funds (ETFs):
   - Pool money from many investors to buy a diversified basket of stocks, bonds, or other assets.
   - Index funds/ETFs passively track a market index (like the S&P 500) with very low expense ratios.

A mutual fund is a pooled investment. Many investors contribute money, and a professional manager (or an index-tracking computer) uses that money to buy a diversified portfolio of stocks or bonds. Each investor owns a proportional share of the fund. The advantage of a mutual fund is diversification: a single share of a mutual fund can represent ownership in hundreds or thousands of individual securities, which no individual investor could replicate with a small amount of money. The disadvantage is that most actively managed mutual funds charge significant fees and, historically, underperform simple index funds.

An ETF is similar to a mutual fund in that it pools money and holds a diversified portfolio, but it trades on an exchange like a stock, which means it can be bought and sold throughout the day. Index funds and index ETFs passively track a market index  they hold the same securities in the same proportions as the index  and they charge very low expense ratios, often 0.03% to 0.20% per year. For most individual investors, a low-cost index fund is the single most important building block of a portfolio, because it provides broad diversification at minimal cost. The fee savings compound over decades: a fund charging 1% per year instead of 0.05% can consume a quarter or more of an investor's lifetime gains.

4. Retirement Accounts (401(k), Traditional IRA, Roth IRA):
   - Tax-advantaged accounts designed for long-term retirement investing.
   - Traditional 401(k)/IRA: Contributions may be tax-deductible now; withdrawals in retirement are taxed.
   - Roth IRA: Contributions are after-tax; qualified withdrawals in retirement are 100% tax-free.

Retirement accounts are wrappers  they are containers for investments, not investments themselves. The advantage of a retirement account is tax treatment. A Traditional 401(k) or Traditional IRA allows contributions to be made with pre-tax dollars, which means the contribution reduces current taxable income, and the money grows tax-deferred until withdrawal in retirement, when it is taxed at ordinary income rates. A Roth IRA works the other way: contributions are made with after-tax dollars, but qualified withdrawals in retirement are entirely tax-free. The choice between the two depends on the investor's current tax rate versus their expected retirement tax rate: if rates are higher now than they will be in retirement, pre-tax (Traditional) contributions are better; if rates are lower now, after-tax (Roth) contributions are better.

The 401(k) is the employer-sponsored version, and it often includes a matching contribution from the employer. A typical match is 50% or 100% of the employee's contribution up to some percentage of salary. An employer match is effectively free money  an immediate 50% or 100% return on the employee's contribution  and it is almost always the highest-return investment available. The general advice is therefore to contribute at least enough to the 401(k) to receive the full employer match, before considering other investments.

Worked Example 1 (Account comparison): An investor contributes $6,000 to a Traditional IRA and is in the 22% tax bracket. How much does the contribution save in current tax?
- Current tax saving: $6,000 × 0.22 = $1,320.
- The contribution costs $6,000 of cash flow but reduces taxes by $1,320, so the net current cost is $4,680.
- In retirement, the contribution and all its growth will be taxed at the investor's then-current rate.

Had the investor used a Roth IRA instead, the $6,000 would be contributed with after-tax dollars, so there would be no current tax saving. But all future withdrawals would be tax-free. The comparison is essentially a bet on whether the investor's tax rate will be higher or lower in retirement. For an investor at a low current rate who expects higher rates later, the Roth is better; for one at a high current rate who expects lower rates later, the Traditional is better.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. MEASURING INVESTMENT RETURNS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total Dollar Return:
  Total Return ($) = (Ending Value - Beginning Value) + Dividends/Interest Received

Percentage Total Return:
  Total Return (%) = [ (Ending Value - Beginning Value + Income) / Beginning Value ] × 100%

Dividend Yield:
  Dividend Yield = Annual Dividend per Share / Current Share Price

The total return of an investment has two components: the change in price (capital gain or loss) and the income received (dividends or interest). Most inexperienced investors focus only on the price change, because that is what they see quoted in the news. But for long-term investors in dividend-paying stocks and bonds, the income component can be a large fraction of the total return, sometimes more than half. A stock that rises 5% in price and pays a 3% dividend has an 8% total return, and ignoring the dividend would understate the return by 60%.

The percentage total return is the dollar return divided by the beginning value, expressed as a percentage. It is the standard measure of investment performance, because it allows comparison across investments of different sizes. A $1,000 gain on a $10,000 investment (10%) is a better performance than a $5,000 gain on a $100,000 investment (5%), even though the dollar gain is smaller.

Dividend yield is a different measure. It is the annual dividend per share divided by the current share price, and it measures the income return of a stock independent of its price change. A stock trading at $80 that pays a $2.40 annual dividend has a 3% dividend yield. Dividend yield is useful for income-oriented investors  retirees who need cash flow, for example  and for comparing the income component of different stocks. It is not the same as total return, because it ignores price changes, and a high dividend yield can sometimes signal a stock whose price has fallen because the company is in trouble (the "dividend trap").

Worked Example 2: You buy 50 shares of a stock at $40 per share ($2,000 total). Over one year, the stock pays $1.20 per share in dividends ($60 total), and the price rises to $46 per share ($2,300 total).
- Capital Gain = $2,300 - $2,000 = $300.
- Dividends = $60.
- Total Return ($) = $300 + $60 = $360.
- Total Return (%) = ($360 / $2,000) × 100% = 18%.

The example shows both components of total return in action. The capital gain of $300 is the change in price, and the dividends of $60 are the income. Together they produce a total return of $360, which is 18% of the $2,000 invested. The check is to compute each component separately as a percentage: the capital gain is 15% of the investment ($300 / $2,000), and the dividends are 3% ($60 / $2,000), for a total of 18%. Breaking the return into its components is useful because the two components have different tax treatment  capital gains are taxed differently from dividends  and different implications for the investor's future expectations.

Worked Example 3 (Dividend yield): A stock trades at $80 and pays a $2.40 annual dividend. What is the dividend yield?
- Dividend yield = $2.40 / $80 = 0.03 = 3%.

The dividend yield is 3%, which is a reasonable yield for a large, established company. A yield of 8% or more would be unusual and might signal that the market expects the dividend to be cut, which is the dividend trap. A yield of 1% might indicate a fast-growing company that retains most of its earnings for reinvestment. The yield alone does not tell you whether a stock is a good investment  it is one piece of information, and it must be interpreted in the context of the company's financial health and growth prospects.

Worked Example 4 (Bond return): A $1,000 bond with a 5% coupon rate is held for one year. What is the total return?
- Annual coupon: $1,000 × 0.05 = $50.
- If the bond's price is unchanged at $1,000, the capital gain is $0.
- Total return: $50 / $1,000 = 5%.

The bond's return is entirely income in this example, which is characteristic of bonds held to maturity. If the bond's price had changed during the year  because market interest rates moved  the total return would include a capital gain or loss as well. A bond that pays a 5% coupon but falls in price from $1,000 to $950 has a total return of ($50 - $50) / $1,000 = 0%, and a bond that rises to $1,050 has a total return of ($50 + $50) / $1,000 = 10%. The price change can dominate the coupon for short holding periods, which is why bond investors watch interest rates carefully.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. RISK, DIVERSIFICATION, AND INFLATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Risk-Return Tradeoff: Higher expected returns require accepting greater risk (volatility).

The risk-return tradeoff is the central principle of investing. It says that you cannot get higher expected returns without accepting greater risk. A savings account is safe but earns very little; a stock portfolio is volatile but has historically earned much more over long periods. There is no investment that offers high returns with no risk, and any product that claims to do so is either misrepresented or fraudulent. The tradeoff is not a suggestion but a law of financial markets: if a higher-return investment were also safer, investors would flock to it and drive its price up until its return fell to compensate for its risk. The market equilibrates so that higher returns always come with higher risk.

The practical implication is that the right amount of risk depends on the investor's time horizon and temperament. An investor with thirty years until retirement can afford to hold a high proportion of stocks, because the short-term volatility will average out over three decades. An investor who needs the money in two years cannot afford that volatility, because a 20% market decline in the year before withdrawal would be catastrophic. This is why target-date funds automatically shift from stocks to bonds as the retirement date approaches  they are adjusting the risk level to match the shrinking time horizon.

- Diversification: Spreading investments across different asset classes, industries, and regions reduces company-specific risk ("don't put all your eggs in one basket").

Diversification is the practice of holding a variety of investments rather than concentrating in a single one. The reason is that different investments do not move together. When one company's stock falls, another company's stock might rise or stay flat, so the total portfolio's value is less volatile than the value of any single holding. This is not just a matter of intuition; it is a mathematical result. The volatility of a portfolio of imperfectly correlated assets is less than the weighted average volatility of the individual assets, and the reduction is larger the lower the correlation.

The classic illustration is a portfolio of a single stock versus a portfolio of 500 stocks. A single stock might swing 5% in a day for company-specific reasons  an earnings miss, a lawsuit, a product recall. A broad index of 500 stocks averages out these individual events, so the index's daily swings are much smaller. The investor who holds the index is exposed to market risk (the possibility that the whole market falls) but not to company-specific risk (the possibility that one company fails). Diversification eliminates the second kind of risk, which is why index funds are the standard recommendation for individual investors: they deliver maximum diversification at minimum cost.

- Real Rate of Return (adjusted for inflation):
  Real Return ≈ Nominal Return - Inflation Rate
  (Exact: (1 + Nominal) / (1 + Inflation) - 1)
  If your investment earns 7% and inflation is 3%, your real purchasing-power gain is roughly 4%.

The real rate of return is the return after adjusting for inflation  the rate at which purchasing power actually grows. It is the number that matters for long-term planning, because a nominal return that looks positive can be negative in real terms if inflation is higher. A savings account earning 1% with inflation at 3% has a real return of about -2%, which means the money is losing purchasing power even though the nominal balance is rising. A stock portfolio earning 7% with inflation at 3% has a real return of about 4%, which means purchasing power is growing at 4% per year.

The approximate formula (nominal minus inflation) is accurate for small rates and is the standard rule of thumb. The exact formula, (1 + nominal) / (1 + inflation) - 1, is more precise when rates are large. For most planning purposes the approximation is sufficient, but it is worth knowing that the exact formula exists and why it differs: the approximation ignores the cross term (nominal × inflation), which is small when both rates are small but becomes significant when either is large.

Worked Example 5: An ETF returns 9% in a year with 2.5% inflation. What is the approximate real return?
- Approximate real return = 9% - 2.5% = 6.5%.
- Exact real return = (1.09 / 1.025) - 1 ≈ 0.0634 = 6.34%.
- The approximation overstates the real return by about 0.16 percentage points, which is small but grows with larger rates.

The comparison between the approximate and exact formulas is instructive. For rates in the single digits, the approximation is close enough for most purposes. For rates in the double digits, the difference can be meaningful. The exact formula is the safer choice for any careful calculation, and it is worth understanding why it is more accurate: the nominal return is a growth factor applied to a dollar, and the inflation rate is a growth factor applied to prices, so the real return is the ratio of the two growth factors. The approximation works because the cross term is negligible for small rates, but it is still an approximation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE IMPACT OF FEES AND TAXES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two factors that are invisible in the return formula can dominate long-term outcomes: fees and taxes. Both compound against the investor, and both are frequently overlooked.

• Fees: Investment funds charge an expense ratio  an annual fee expressed as a percentage of assets. A fund with a 1% expense ratio charges $100 per year on a $10,000 balance. The fee is deducted from the fund's assets, so the investor never writes a check for it, which makes it easy to ignore. But over decades, the fee compounds. A 1% fee on a portfolio earning 7% gross reduces the net return to about 6%, and over 40 years that difference is enormous. A $10,000 investment growing at 7% for 40 years becomes about $149,700; at 6% it becomes about $102,900  a difference of nearly $47,000, or about a third of the final balance. This is why low-cost index funds are so strongly recommended: they typically charge 0.03% to 0.20% per year, which is a fraction of the cost of an actively managed fund.

• Taxes: Investment income is taxed, and the tax treatment depends on the type of income. Long-term capital gains (gains on assets held more than one year) are typically taxed at preferential rates of 15% or 20%, while short-term capital gains and dividends are taxed at ordinary income rates. Interest income is taxed at ordinary rates. These taxes reduce the effective return, and they compound against the investor in the same way fees do. Tax-advantaged accounts  401(k)s, IRAs, HSAs  shelter investment income from taxes, which is why they are so valuable for long-term investing. An investor in the 22% bracket who shelters $10,000 of income from tax each year effectively earns a 22% return on that amount, which no investment can match.

Worked Example 6 (Fee impact): Two funds invest in the same index. Fund A charges 0.05% per year; Fund B charges 1.05% per year. Both earn 7% gross before fees. An investor puts $10,000 into each for 30 years. What is the difference in ending balance?
- Fund A: $10,000 × (1.0695)^30 ≈ $73,800 (net return 6.95%).
- Fund B: $10,000 × (1.0595)^30 ≈ $57,700 (net return 5.95%).
- Difference: about $16,100, or 22% of Fund B's ending balance.

The example shows how a 1% fee difference compounds into a six-figure difference over a working lifetime. The investor in Fund B does not feel the fee as a cost, because it is deducted from the fund's assets rather than billed separately. But over 30 years, the fee has consumed about 22% of the final balance. The moral is that fees are not a minor consideration  they are one of the largest controllable factors in long-term investment outcomes, and low-cost funds are almost always the better choice.

Worked Example 7 (Tax impact): An investor earns $5,000 of long-term capital gains and is in the 15% long-term capital gains bracket. How much tax is owed?
- Tax: $5,000 × 0.15 = $750.
- Net gain after tax: $4,250.

The tax reduces the gain by 15%, which is a significant haircut. Had the investment been held in a tax-advantaged account, the full $5,000 would have been retained (in a Roth IRA) or deferred (in a Traditional IRA). Over a lifetime of investing, the difference between taxable and tax-advantaged accounts can be substantial. This is why financial advisors routinely recommend maximizing contributions to tax-advantaged accounts before investing in taxable accounts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE ARITHMETIC OF COMPOUNDING AND LONG-TERM GROWTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The returns discussed in the previous sections are annual, but the ending balance of an investment depends on how those annual returns compound over time. Compounding is the process by which returns are earned on returns, so that the balance grows exponentially rather than linearly. A single year's return is applied to the starting balance; the next year's return is applied to the starting balance plus the first year's return; and so on. Over many years, the difference between linear and exponential growth becomes enormous.

The formula for compound growth is:

  Ending Balance = Beginning Balance × (1 + r)^t

where r is the annual return and t is the number of years. The exponent t is what produces the exponential growth, and it is why time is the most powerful variable in investing. Doubling the return roughly doubles the ending balance, but doubling the time more than doubles it  because the exponent is in the time, not the return. This is the reason that starting to invest early is so important: an investor who starts at age 25 and invests $5,000 per year for 40 years at 7% will end with about $1,000,000, while an investor who starts at age 45 and invests $5,000 per year for 20 years at 7% will end with about $205,000. The early investor contributes twice as much money, but ends with five times the balance, because of the extra twenty years of compounding.

Worked Example 8 (Compounding over time): An investor contributes $5,000 per year to an index fund earning 7% annually, starting at age 25 and ending at age 65 (40 years). How much is the account worth at age 65?
- Using the future value of an annuity formula: FV = P × [(1 + r)^t - 1] / r
- FV = $5,000 × [(1.07)^40 - 1] / 0.07 ≈ $5,000 × 199.6 ≈ $998,000.
- Total contributions: $5,000 × 40 = $200,000.
- The difference, about $798,000, is the compounded return.

The example shows that the majority of the ending balance is compounding, not contributions. The investor contributed $200,000 and ended with nearly $1,000,000, which is a ratio of five to one. The same investor who started ten years later would have contributed $150,000 and ended with about $500,000  still a substantial gain, but half of the early investor's total. The reason is that the early investor's first contributions had forty years to compound, while the late investor's first contributions had only thirty. The lesson is that starting early matters more than contributing more.

Worked Example 9 (The Rule of 72): How long does it take an investment to double at 8% annual return?
- Using the Rule of 72: t ≈ 72 / 8 = 9 years.
- Using the exact formula: t = ln(2) / ln(1.08) ≈ 0.693 / 0.0770 ≈ 9.0 years.

The Rule of 72 is a convenient mental shortcut for estimating doubling time. It says that an investment doubling in t years at r% annual return approximately satisfies r × t ≈ 72. At 8%, the rule gives 9 years, which matches the exact calculation. The rule is accurate to within a few percent for rates between 4% and 15%, and it is a good way to build intuition for compound growth. At 7%, money doubles in about 10 years; at 10%, in about 7 years; at 12%, in about 6 years. Over a 40-year career, a 7% return doubles the money roughly four times, which is why long-term investing is so powerful.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Stocks offer ownership and growth; bonds offer steady income and stability; ETFs/mutual funds offer instant diversification. The three asset classes serve different purposes in a portfolio, and the right mix depends on the investor's goals, time horizon, and risk tolerance.

• Total return includes both price appreciation (capital gains) and income (dividends/interest). Ignoring the income component understates the return, sometimes by a large fraction, especially for bonds and dividend-paying stocks.

• Dividend yield is annual dividend per share divided by share price. It measures the income component of a stock's return, but it does not include price changes, and a very high yield can be a warning sign.

• The risk-return tradeoff is a law of financial markets: higher expected returns always come with greater risk. There is no investment that offers high returns with no risk, and any product claiming to do so should be treated with suspicion.

• Diversification reduces company-specific risk by spreading investments across many assets. A low-cost index fund provides maximum diversification at minimum cost, which is why it is the standard building block for individual investors.

• The real rate of return is the nominal return adjusted for inflation, and it is the rate that matters for long-term planning. An investment earning 7% with 3% inflation has a real return of about 4%, and a savings account earning 1% with 3% inflation has a real return of about -2%.

• Tax-advantaged accounts (401(k), Roth IRA) and low-fee index funds significantly boost long-term wealth. A 1% fee difference compounds into a six-figure difference over a working lifetime, and tax-advantaged accounts shelter investment income from taxes that would otherwise compound against the investor.

• Always consider inflation when evaluating real investment growth. A nominal return that looks positive can be negative in real terms, and the difference between nominal and real returns is the difference between a growing and a shrinking purchasing power.

• Time is the most powerful variable in investing. The compound growth formula (1 + r)^t shows that doubling the time more than doubles the ending balance, which is why starting early is more important than contributing more.

• The Rule of 72 is a useful mental shortcut: an investment doubles in approximately 72/r years at r% annual return. It is accurate to within a few percent for rates between 4% and 15%.

• Investing is a long-term discipline, not a short-term gamble. The investor who stays the course through market volatility, keeps costs low, diversifies broadly, and takes advantage of tax-advantaged accounts will build wealth over time; the investor who chases returns, concentrates in single stocks, and pays high fees will not.
`,
  examples: [
    "Buying 100 shares at $25 and selling at $31 with $1/share in dividends gives a total return of ($600 + $100) / $2,500 = 28%.",
    "A stock trading at $80 that pays a $2.40 annual dividend has a dividend yield of 2.40 / 80 = 3%.",
    "A $1,000 bond with a 5% coupon rate pays $50 in annual interest.",
    "If an ETF returns 9% in a year with 2.5% inflation, the approximate real return is 9% - 2.5% = 6.5% (exact: 6.34%).",
    "A 401(k) employer match of 100% up to 4% of a $60,000 salary adds $2,400 in free retirement contributions per year.",
    "A $6,000 Traditional IRA contribution in the 22% bracket saves $6,000 × 0.22 = $1,320 in current tax.",
    "Fee impact: $10,000 at 7% for 30 years grows to about $76,100 with a 0.05% fee, but only about $57,700 with a 1.05% fee.",
    "Tax impact: $5,000 of long-term capital gains at 15% owes $750 in tax, leaving $4,250.",
    "Compounding: $5,000 per year at 7% for 40 years grows to about $998,000, versus about $205,000 for 20 years.",
    "Rule of 72: money doubles in about 72/8 = 9 years at 8% annual return.",
    "Risk-return: a stock portfolio might return 10% per year on average but can fall 20% or more in a single year; a savings account returns 1% but never falls in nominal value.",
    "Diversification: a single stock can lose 50% of its value in a year, while a 500-stock index is unlikely to lose more than 20% even in a bad market.",
    "Inflation erosion: $10,000 held for 20 years at 3% inflation has the purchasing power of about $5,540.",
    "Total return components: a stock with a 10% price gain and a 2% dividend has a 12% total return, not a 10% return.",
    "Index fund cost: an S&P 500 index fund charging 0.05% per year on $50,000 costs only $25 annually, compared to $500 for a 1% fund.",
  ],
};

export default topic;