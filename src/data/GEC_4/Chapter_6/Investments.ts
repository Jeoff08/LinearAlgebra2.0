// filename: investments.ts

const topic = {
  id: "investments",
  title: "Investments",
  summary: "Explore stocks, bonds, mutual funds, and retirement accounts, and calculate total return, dividend yield, and risk-return tradeoffs.",
  details: `
Investing puts your money to work in assets that have the potential to grow in value or generate income over time—helping you outpace inflation and build long-term wealth.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MAJOR INVESTMENT TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Stocks (Equities):
   - Represent partial ownership in a corporation.
   - Investors earn money through capital gains (selling at a higher price) and dividends (periodic profit distributions).
   - Higher potential returns, higher short-term volatility.

2. Bonds (Fixed Income):
   - Loans made by an investor to a government or corporation in exchange for periodic interest payments (coupons) and return of face value at maturity.
   - Generally lower risk and lower return than stocks.

3. Mutual Funds & Exchange-Traded Funds (ETFs):
   - Pool money from many investors to buy a diversified basket of stocks, bonds, or other assets.
   - Index funds/ETFs passively track a market index (like the S&P 500) with very low expense ratios.

4. Retirement Accounts (401(k), Traditional IRA, Roth IRA):
   - Tax-advantaged accounts designed for long-term retirement investing.
   - Traditional 401(k)/IRA: Contributions may be tax-deductible now; withdrawals in retirement are taxed.
   - Roth IRA: Contributions are after-tax; qualified withdrawals in retirement are 100% tax-free.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. MEASURING INVESTMENT RETURNS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total Dollar Return:
  Total Return ($) = (Ending Value - Beginning Value) + Dividends/Interest Received

Percentage Total Return:
  Total Return (%) = [ (Ending Value - Beginning Value + Income) / Beginning Value ] × 100%

Dividend Yield:
  Dividend Yield = Annual Dividend per Share / Current Share Price

Worked Example:
You buy 50 shares of a stock at $40 per share ($2,000 total). Over one year, the stock pays $1.20 per share in dividends ($60 total), and the price rises to $46 per share ($2,300 total).
- Capital Gain = $2,300 - $2,000 = $300
- Dividends = $60
- Total Return ($) = $300 + $60 = $360
- Total Return (%) = ($360 / $2,000) × 100% = 18%.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. RISK, DIVERSIFICATION, AND INFLATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Risk-Return Tradeoff: Higher expected returns require accepting greater risk (volatility).
- Diversification: Spreading investments across different asset classes, industries, and regions reduces company-specific risk ("don't put all your eggs in one basket").
- Real Rate of Return (adjusted for inflation):
  Real Return ≈ Nominal Return - Inflation Rate
  (Exact: (1 + Nominal) / (1 + Inflation) - 1)
  If your investment earns 7% and inflation is 3%, your real purchasing-power gain is roughly 4%.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Stocks offer ownership and growth; bonds offer steady income and stability; ETFs/mutual funds offer instant diversification.
- Total return includes both price appreciation (capital gains) and income (dividends/interest).
- Tax-advantaged accounts (401(k), Roth IRA) and low-fee index funds significantly boost long-term wealth.
- Always consider inflation when evaluating real investment growth.
`,
  examples: [
    "Buying 100 shares at $25 and selling at $31 with $1/share in dividends gives a total return of ($600 + $100) / $2,500 = 28%.",
    "A stock trading at $80 that pays a $2.40 annual dividend has a dividend yield of 2.40 / 80 = 3%.",
    "A $1,000 bond with a 5% coupon rate pays $50 in annual interest.",
    "If an ETF returns 9% in a year with 2.5% inflation, the approximate real return is 9% - 2.5% = 6.5%.",
    "A 401(k) employer match of 100% up to 4% of a $60,000 salary adds $2,400 in free retirement contributions per year."
  ],
};

export default topic;
