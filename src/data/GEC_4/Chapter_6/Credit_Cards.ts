// filename: credit-cards.ts

const topic = {
  id: "credit-cards",
  title: "Credit Cards",
  summary: "Understand credit card APRs, average daily balance interest calculations, grace periods, and the true cost of making only minimum payments.",
  details: `
Credit cards offer convenience, fraud protection, and rewards, but they are revolving lines of unsecured credit with some of the highest interest rates in consumer finance (often 18% to 29% APR).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. HOW CREDIT CARD INTEREST WORKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Grace Period: If you pay your entire statement balance in full by the due date each month, you pay ZERO interest on purchases.
- Revolving Balance: If you carry even $1 past the due date, you lose the grace period and pay interest on your Average Daily Balance (ADB).

Average Daily Balance Method:
1. Multiply each day's balance by the number of days it remained at that balance.
2. Sum those products and divide by the number of days in the billing cycle.
3. Calculate monthly interest:
   Interest = Average Daily Balance × (APR / 365) × Days in Cycle

Worked Example:
A 30-day billing cycle starts with a $1,000 balance. On Day 16, you make a $400 payment, leaving $600 for the remaining 15 days. The APR is 24%.
- Days 1–15 (15 days): $1,000 × 15 = $15,000
- Days 16–30 (15 days): $600 × 15 = $9,000
- Average Daily Balance = ($15,000 + $9,000) / 30 = $24,000 / 30 = $800
- Daily Periodic Rate = 0.24 / 365 ≈ 0.0006575
- Monthly Interest = $800 × (0.24 / 365) × 30 ≈ $15.78.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE MINIMUM PAYMENT TRAP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Credit card companies typically set minimum payments very low—for example, 2% of the balance or $25, whichever is greater.

Suppose you owe $3,000 on a card with 21% APR and make only a fixed $65/month payment:
- Month 1 interest = $3,000 × (0.21 / 12) = $52.50.
- Only $65 - $52.50 = $12.50 goes to principal!
- At $65/month, it takes over 8.5 years (103 months) to pay off and costs over $3,690 in interest—more than the original debt!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SMART CREDIT CARD STRATEGIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Pay the statement balance in full every month to avoid all interest.
- Keep credit utilization (Balance / Credit Limit) below 30% (ideally under 10%) to maintain a strong credit score.
- Avoid cash advances—they have no grace period, charge immediate fees (3%–5%), and carry even higher APRs.
- To pay off multiple cards, use the Debt Avalanche (pay highest APR first to save the most money) or Debt Snowball (pay smallest balance first for quick psychological wins).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Paying the full statement balance by the due date triggers the grace period and avoids interest.
- Carrying a balance incurs interest calculated via the Average Daily Balance method.
- Minimum payments keep you in debt for years and multiply total interest paid.
- Cash advances and late payments trigger immediate fees and penalty APRs.
`,
  examples: [
    "With a 20% APR, a $2,400 average daily balance over 30 days incurs 2400 × (0.20/365) × 30 ≈ $39.45 in interest.",
    "A card with a $1,200 balance for 10 days and $1,800 for 20 days has an ADB of (1200×10 + 1800×20)/30 = $1,600.",
    "If your credit limit is $5,000 and your balance is $1,000, your credit utilization is 1000 / 5000 = 20%.",
    "Paying $150/month instead of $65/month on a $3,000 balance at 21% APR cuts payoff time from 103 months to 25 months.",
    "A 2% cash-back card on $1,500 of monthly spending earns $30/month ($360/year)—only worthwhile if you pay $0 in interest."
  ],
};

export default topic;
