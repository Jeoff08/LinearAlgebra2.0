// filename: discounts-markups-and-sales-tax.ts

const topic = {
  id: "discounts-markups-and-sales-tax",
  title: "Discounts, Markups, and Sales Tax",
  summary: "Apply percent calculations to retail pricing, including sale discounts, store markups, successive discounts, and sales tax.",
  details: `
In everyday commerce, prices are constantly adjusted up or down by percentages. Understanding discounts, markups, and sales tax helps you verify receipts, compare deals, and budget accurately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DISCOUNTS AND SALE PRICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A discount is a reduction from the original (list) price of an item.

  Discount Amount = Discount Rate × Original Price
  Sale Price = Original Price - Discount Amount
  Shortcut: Sale Price = Original Price × (1 - Discount Rate)

Worked Example:
A jacket originally costs $120 and is on sale for 25% off.
- Discount Amount = 0.25 × $120 = $30
- Sale Price = $120 - $30 = $90
- Using the shortcut: $120 × (1 - 0.25) = $120 × 0.75 = $90.

Finding the Original Price from a Sale Price:
If a pair of shoes is on sale for $68 after a 20% discount, what was the original price?
  Sale Price = Original Price × (1 - 0.20)
  68 = Original Price × 0.80
  Original Price = 68 / 0.80 = $85.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SUCCESSIVE (CHAIN) DISCOUNTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Stores sometimes offer an extra discount on top of an already-reduced price. You CANNOT simply add the two percentages together. Each discount applies to the current price.

Worked Example:
A $200 coat is 30% off, with an additional 10% off at the register.
- After first discount: $200 × (1 - 0.30) = $140
- After second discount: $140 × (1 - 0.10) = $126
Notice that the combined discount is ($200 - $126) / $200 = 37%, NOT 40%!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. MARKUPS AND PROFIT MARGINS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Retailers buy goods at wholesale cost and add a markup to cover expenses and earn a profit.

  Markup Amount = Markup Rate × Wholesale Cost
  Selling Price = Wholesale Cost + Markup Amount
  Shortcut: Selling Price = Wholesale Cost × (1 + Markup Rate)

Worked Example:
A bookstore buys a novel for $12 and applies a 45% markup.
- Markup Amount = 0.45 × $12 = $5.40
- Selling Price = $12 + $5.40 = $17.40.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. SALES TAX AND TOTAL COST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Sales tax is a percentage added to the purchase price (after discounts, before tax).

  Sales Tax = Tax Rate × Taxable Price
  Total Cost = Taxable Price + Sales Tax = Taxable Price × (1 + Tax Rate)

Worked Example:
You buy a $90 jacket (after discount) in a city with an 8.25% sales tax.
- Sales Tax = 0.0825 × $90 = $7.425 ≈ $7.43
- Total Cost = $90 + $7.43 = $97.43.

Finding the Pre-Tax Price from a Total:
If your total receipt is $54.00 including 8% sales tax:
  Pre-Tax Price = $54.00 / 1.08 = $50.00.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Discounted price = Original × (1 - d).
- Markup price = Cost × (1 + m).
- Total with tax = Price × (1 + t).
- Apply successive discounts one step at a time—never add the percentages directly.
- To reverse a discount or tax, divide by (1 - d) or (1 + t), respectively.
`,
  examples: [
    "A $60 sweater at 30% off costs $60 × 0.70 = $42.",
    "A $50 wholesale item with a 60% markup sells for $50 × 1.60 = $80.",
    "A $40 meal with 7% sales tax costs $40 × 1.07 = $42.80.",
    "Successive discounts of 20% then 10% on $100 yield $100 × 0.80 × 0.90 = $72 (a 28% total discount).",
    "If a $75 item is on sale for $60, the discount rate is ($75 - $60) / $75 = 20%.",
    "If a total bill with 6% tax is $106, the pre-tax price is $106 / 1.06 = $100."
  ],
};

export default topic;
