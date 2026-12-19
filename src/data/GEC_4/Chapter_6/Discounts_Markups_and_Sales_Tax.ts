// filename: discounts-markups-and-sales-tax.ts

const topic = {
  id: "discounts-markups-and-sales-tax",
  title: "Discounts, Markups, and Sales Tax",
  summary:
    "Apply percent calculations to retail pricing, including sale discounts, store markups and profit margins, successive (chain) discounts, sales tax, and the reverse calculations needed to recover an original price from a sale price or a total from a pre-tax price.",
  details: `
In everyday commerce, prices are constantly adjusted up or down by percentages. Understanding discounts, markups, and sales tax helps you verify receipts, compare deals, and budget accurately. These are among the most practical applications of percent in the entire mathematics curriculum, and they are also among the most frequently misunderstood. A shopper who sees "25% off" and assumes the price drops by a quarter of the final price, a retailer who confuses markup with profit margin, or a customer who adds two successive discounts together and expects 40% off when the store is offering 30% plus 10%  these are not exotic errors. They are everyday ones, and they cost real money. The point of this topic is to make the arithmetic reliable so that the deal you think you are getting is the deal you are actually getting.

The unifying idea is that every one of these adjustments is a percent change applied to a price, and every percent change can be written as a single multiplication by a factor. A 25% discount is a multiplication by 0.75. A 45% markup is a multiplication by 1.45. An 8.25% sales tax is a multiplication by 1.0825. Once you see each step as a multiplication, the entire topic becomes a matter of chaining the right factors together in the right order, and every shortcut in the topic follows from that one insight. The factor view is also what makes the reverse calculations possible: to undo a multiplication, you divide by the same factor, which is why recovering an original price from a sale price is a division rather than a subtraction.

The order of operations matters, and it is the source of most real-world confusion. Discounts are applied to the price, then tax is applied to the discounted price  not the other way around. Successive discounts are applied one at a time, each to the price produced by the one before it, which is why two 20% discounts do not equal a 40% discount. Markups are applied to wholesale cost to produce selling price, and the profit margin the retailer actually earns is a different percentage from the markup, because the two percentages are computed on different bases. All of these distinctions become obvious once you write each step as a multiplication and keep track of which price is being multiplied.

This topic covers discounts and sale prices, the reverse problem of finding an original price from a sale price, successive discounts and why they cannot be added, markups and their relationship to profit margin, sales tax and total cost, and the reverse problem of finding a pre-tax price from a total. Throughout, the emphasis is on the factor method  writing every percent change as a single multiplication  because it makes the calculations shorter, the reasoning clearer, and the common errors easier to spot.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DISCOUNTS AND SALE PRICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A discount is a reduction from the original (list) price of an item. Discounts are usually stated as a percentage of the original price  "25% off" means the discount is 25% of the list price  but they can also be stated as a flat dollar amount, in which case the arithmetic is a simple subtraction. The percent case is the one that requires care, because the percentage is always taken of the original price, not of the sale price.

  Discount Amount = Discount Rate × Original Price
  Sale Price = Original Price - Discount Amount
  Shortcut: Sale Price = Original Price × (1 - Discount Rate)

The shortcut is the factor method in its simplest form, and it is worth adopting as the default. A 25% discount means you keep 75% of the original price, so the sale price is 0.75 times the original. The subtraction form and the multiplication form always agree, but the multiplication form is shorter, less error-prone, and generalizes directly to successive discounts. The discount amount itself is still useful to know, because it tells you how much you saved in dollars, but the sale price is what you actually pay.

Worked Example 1: A jacket originally costs $120 and is on sale for 25% off.
- Discount Amount = 0.25 × $120 = $30.
- Sale Price = $120 - $30 = $90.
- Using the shortcut: $120 × (1 - 0.25) = $120 × 0.75 = $90.

The two methods agree, as they must. The factor method is slightly faster and is the better habit to build, because it scales directly to the more complicated problems later in the topic. The check on this kind of calculation is a quick mental estimate: 25% of $120 is $30, so the price should drop by about $30 to about $90, and it does.

Worked Example 2 (Finding the discount rate): A $75 item is on sale for $60. What is the discount rate?
- Discount amount = $75 - $60 = $15.
- Discount rate = $15 / $75 = 0.20 = 20%.

This is the reverse direction  given the original price and the sale price, find the percentage discount. The division is always the discount amount divided by the original price, because the discount rate is defined as a percentage of the original price. A common error is to divide by the sale price instead, which gives 25% and is wrong: the $15 discount is 20% of $75, not 25% of $60. The original price is the base of every discount calculation, and keeping that straight is the key to this direction of the problem.

Finding the Original Price from a Sale Price:

If a pair of shoes is on sale for $68 after a 20% discount, what was the original price?
  Sale Price = Original Price × (1 - 0.20)
  68 = Original Price × 0.80
  Original Price = 68 / 0.80 = $85.

This is the reverse problem, and it is the one that trips people up most often. The instinct is to add 20% of $68 to $68, which gives $81.60  a wrong answer. The reason it is wrong is that the 20% was taken off the original price, not off the sale price, so adding 20% of the sale price restores only 20% of a smaller number. The correct operation is division by the factor (1 - 0.20) = 0.80, which undoes the multiplication that produced the sale price. The check confirms it: 20% of $85 is $17, and $85 - $17 = $68, as required.

The general principle is worth stating explicitly, because it applies to every reverse calculation in this topic: to undo a percent increase or decrease, divide by the factor, do not apply the opposite percent. The opposite percent is applied to a different base, so it never exactly undoes the original change. This is the same principle that underlies the sales tax reverse calculation in Section 4, and recognizing it as one idea rather than two separate tricks makes the whole topic cohere.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SUCCESSIVE (CHAIN) DISCOUNTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Stores sometimes offer an extra discount on top of an already-reduced price. You CANNOT simply add the two percentages together. Each discount applies to the current price  that is, to the price produced by the previous discount, not to the original list price.

The reason the percentages cannot be added is that they are taken of different bases. The first discount is a percentage of the original price; the second discount is a percentage of the already-discounted price, which is smaller. So the second discount, even at the same percentage, removes fewer dollars than the first. Adding the two percentages would be correct only if both were taken of the original price, which is not what a chain discount means. The factor method makes the correct procedure transparent: multiply the original price by the first factor, then multiply the result by the second factor, and so on.

Worked Example 3: A $200 coat is 30% off, with an additional 10% off at the register.
- After first discount: $200 × (1 - 0.30) = $200 × 0.70 = $140.
- After second discount: $140 × (1 - 0.10) = $140 × 0.90 = $126.
- Notice that the combined discount is ($200 - $126) / $200 = 74 / 200 = 0.37 = 37%, NOT 40%!

The 37% combined discount is the key number to understand. It is the product of the two factors subtracted from 1: 1 - (0.70 × 0.90) = 1 - 0.63 = 0.37. This multiplication of factors is the general rule for chain discounts, and it explains why the combined discount is always less than the sum of the individual discounts. Two 20% discounts combine to 1 - (0.80 × 0.80) = 1 - 0.64 = 36%, not 40%. Two 25% discounts combine to 1 - (0.75 × 0.75) = 1 - 0.5625 = 43.75%, not 50%. The gap between the sum and the true combined discount grows as the individual discounts get larger, and it is the reason "extra 10% off" is worth less than it sounds.

Worked Example 4: A $150 item is marked 40% off, then an additional 20% off at checkout.
- After first discount: $150 × 0.60 = $90.
- After second discount: $90 × 0.80 = $72.
- Combined discount: (150 - 72) / 150 = 78 / 150 = 52%, not 60%.
- Combined factor: 0.60 × 0.80 = 0.48, so the customer pays 48% of the original price.

The combined factor of 0.48 is the single number that captures the whole chain, and it is worth computing directly: 0.60 × 0.80 = 0.48, so the final price is 0.48 × $150 = $72. This is faster than working through the intermediate prices and just as reliable. The customer pays 48% of the original price, which means the combined discount is 52%  noticeably less than the 60% that adding the percentages would suggest. In practical terms, the shopper who expects 60% off and gets 52% off has been misled by the arithmetic, and understanding chain discounts is the defense against that misreading.

Worked Example 5 (Successive discounts in the other order): What if the same $150 item is first marked 20% off and then an additional 40% off?
- After first discount: $150 × 0.80 = $120.
- After second discount: $120 × 0.60 = $72.

The final price is the same $72, because multiplication is commutative: 0.80 × 0.60 = 0.60 × 0.80 = 0.48. This is a useful reassurance: the order of successive discounts does not affect the final price, even though it affects the intermediate prices. The general rule is that a chain of discounts multiplies to a single combined factor, and that factor is the product of the individual factors regardless of their order.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. MARKUPS AND PROFIT MARGINS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Retailers buy goods at wholesale cost and add a markup to cover expenses and earn a profit. The markup is the retailer's version of a price adjustment, and it works in the opposite direction from a discount: instead of subtracting a percentage of the price, the retailer adds a percentage of the cost.

  Markup Amount = Markup Rate × Wholesale Cost
  Selling Price = Wholesale Cost + Markup Amount
  Shortcut: Selling Price = Wholesale Cost × (1 + Markup Rate)

The markup rate is always a percentage of the wholesale cost, not of the selling price. This is the single most important fact about markups, and it is where the topic connects to the concept of profit margin. Markup is computed on cost; margin is computed on selling price. The two percentages are different even when they describe the same dollar profit, and confusing them is a common error in business and in business courses.

Worked Example 6: A bookstore buys a novel for $12 and applies a 45% markup.
- Markup Amount = 0.45 × $12 = $5.40.
- Selling Price = $12 + $5.40 = $17.40.
- Using the shortcut: $12 × 1.45 = $17.40.

The factor 1.45 is the markup factor, and it is the retail analogue of the discount factor. A 45% markup means the selling price is 145% of the cost. The profit in dollars is $5.40, and the selling price is $17.40. Both the dollar amount and the price are useful to know: the dollar amount tells the retailer how much profit each sale generates, and the price tells the customer what they will pay.

Worked Example 7 (Markup vs. margin): For the same book, what is the profit margin?
- Profit = $17.40 - $12.00 = $5.40.
- Margin = Profit / Selling Price = $5.40 / $17.40 ≈ 0.3103 = 31.03%.
- Markup = $5.40 / $12.00 = 0.45 = 45%.

The same $5.40 profit is a 45% markup but a 31% margin, because the two percentages are computed on different bases. The markup is 45% of the cost; the margin is 31% of the selling price. This distinction matters enormously in business: a retailer who targets a 30% margin and mistakenly uses a 30% markup will earn less profit than intended, and a retailer who reports a 45% markup to a supplier who thinks in margins will be misunderstood. The relationship between the two is fixed by the formula margin = markup / (1 + markup), which is worth deriving once and remembering.

Worked Example 8 (Finding the cost from a selling price): A retailer sells an item for $80 at a 60% markup. What was the wholesale cost?
- Selling Price = Cost × (1 + 0.60) = Cost × 1.60.
- $80 = Cost × 1.60.
- Cost = 80 / 1.60 = $50.

This is the reverse markup problem, and it uses the same division principle as the reverse discount problem. To undo a 60% markup, divide by 1.60 rather than subtracting 60% of the selling price. The check confirms it: 60% of $50 is $30, and $50 + $30 = $80. A retailer who needs to know the maximum cost they can pay to achieve a target selling price at a given markup uses exactly this calculation.

Worked Example 9 (Setting a price to hit a target margin): A retailer wants a 40% profit margin on an item that costs $30. What should the selling price be?
- Margin = Profit / Selling Price = 0.40, so Profit = 0.40 × Selling Price.
- Selling Price = Cost + Profit = 30 + 0.40 × Selling Price.
- Selling Price - 0.40 × Selling Price = 30.
- 0.60 × Selling Price = 30.
- Selling Price = 30 / 0.60 = $50.

This example is worth studying because it uses the margin definition rather than the markup definition, and the answer is different from what a 40% markup would produce. A 40% markup on $30 would give $30 × 1.40 = $42, which produces a profit of $12 and a margin of $12/$42 ≈ 28.6%  well short of the target 40%. To hit a 40% margin, the price must be $50, which is a 66.7% markup. The lesson is that margin targets require larger markups than the margin percentage itself, and the conversion between the two is essential for anyone setting retail prices.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. SALES TAX AND TOTAL COST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sales tax is a percentage added to the purchase price. It is applied to the price after all discounts, and before any additional fees, so the sequence is: discount the price, then apply tax to the discounted price. Getting this order right matters, because applying tax to the pre-discount price would overcharge the customer.

  Sales Tax = Tax Rate × Taxable Price
  Total Cost = Taxable Price + Sales Tax = Taxable Price × (1 + Tax Rate)

The factor method works here too: a tax rate of t is a multiplication by (1 + t). An 8.25% tax is a multiplication by 1.0825. This is convenient because it combines the tax and the pre-tax price into a single step, and it makes the reverse calculation  recovering the pre-tax price from a total  a simple division.

Worked Example 10: You buy a $90 jacket (after discount) in a city with an 8.25% sales tax.
- Sales Tax = 0.0825 × $90 = $7.425 ≈ $7.43.
- Total Cost = $90 + $7.43 = $97.43.
- Using the shortcut: $90 × 1.0825 = $97.425 ≈ $97.43.

The rounding is worth a note. Sales tax is usually rounded to the nearest cent, and the rounding convention is to round half up. The exact product 7.425 rounds to 7.43, so the total is $97.43. When you are checking a receipt, the tax line should match this calculation to the penny; if it does not, either the tax rate or the taxable price is different from what you assumed.

Worked Example 11 (Discount then tax): A $200 coat is 30% off, and the local sales tax is 7%. What is the total cost?
- Sale price: $200 × 0.70 = $140.
- Tax: $140 × 0.07 = $9.80.
- Total: $140 + $9.80 = $149.80.
- Combined factor: 0.70 × 1.07 = 0.749, so the total is 0.749 × $200 = $149.80.

The combined factor of 0.749 shows the whole sequence as a single multiplication, and it confirms that the tax is applied to the discounted price. If the tax had been applied to the original price instead, the result would be $200 × 1.07 × 0.70 = $149.80  which, because multiplication is commutative, gives the same answer! This is a subtle point worth pausing on. Multiplication is commutative, so as long as the tax is applied to the discounted price and the discount is applied to the pre-tax price, the order does not matter numerically. What does matter is that both factors are applied to the same base price, rather than applying the tax to one base and the discount to a different one.

Finding the Pre-Tax Price from a Total:

If your total receipt is $54.00 including 8% sales tax:
  Pre-Tax Price = $54.00 / 1.08 = $50.00.

This is the reverse tax problem, and it follows exactly the same division principle as the reverse discount problem. To undo an 8% tax, divide by 1.08  do not subtract 8% of the total. Subtracting 8% of $54 would give $49.68, which is wrong, because the 8% was taken of the pre-tax price ($50), not of the total. The check confirms the division: 8% of $50 is $4, and $50 + $4 = $54. The principle is worth stating once more because it recurs throughout the topic: to undo a percent change, divide by the factor, never apply the opposite percent.

Worked Example 12 (Recovering both the discount and the tax): A shopper pays $129.60 for an item that was 20% off with 8% sales tax. What was the original price?
- Combined factor: (1 - 0.20) × (1 + 0.08) = 0.80 × 1.08 = 0.864.
- Original price: $129.60 / 0.864 = $150.00.
- Check: $150 × 0.80 = $120; $120 × 1.08 = $129.60 ✓.

This example combines both reverse operations into one, and it shows how the factor method handles them together. The combined factor 0.864 captures the discount and the tax in a single multiplication, and dividing by it recovers the original price. The check confirms the whole chain: original $150, discounted to $120, taxed to $129.60. An example like this is the strongest test of whether the factor method has been understood, because it requires computing the factors correctly, combining them correctly, and reversing the combination correctly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are remarkably consistent from person to person, and most of them come from applying a percentage to the wrong base. Naming them explicitly is the best defense.

• Adding successive discounts: 30% off then 10% off is not 40% off. The combined factor is 0.70 × 0.90 = 0.63, so the combined discount is 37%. Always multiply the factors.

• Reversing a discount by adding the same percent: a 20% discount is undone by dividing by 0.80, not by adding 20%. The 20% was taken off the original price, so adding 20% of the sale price restores only 20% of a smaller number.

• Reversing a tax by subtracting the same percent: an 8% tax is undone by dividing by 1.08, not by subtracting 8% of the total. The 8% was taken of the pre-tax price, not of the total.

• Applying tax before the discount: tax is applied to the discounted price. Applying it to the original price overcharges the customer. (As noted above, the final number may coincidentally match if both factors are applied to the same base, but the reasoning must still be correct.)

• Confusing markup with margin: markup is a percentage of cost; margin is a percentage of selling price. A 45% markup is a 31% margin, not a 45% margin.

• Computing discount rate on the sale price: the discount rate is the discount amount divided by the original price, never by the sale price.

• Forgetting to round money to the nearest cent: sales tax and final prices should be rounded to two decimal places, and a receipt that does not match to the penny usually reflects a rounding convention rather than an error.

Every one of these errors disappears if you write each step as a multiplication by a factor and keep track of the base. The factor view is not just a shortcut; it is a discipline that prevents the most common mistakes in the topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Discounted price = Original × (1 - d). The discount rate is always a percentage of the original price, so the factor (1 - d) gives the fraction of the original price you actually pay.

• Markup price = Cost × (1 + m). The markup rate is always a percentage of wholesale cost, not of the selling price, which is why markup and margin are different numbers.

• Total with tax = Price × (1 + t). Sales tax is applied to the discounted price, after all discounts, and the factor (1 + t) combines the tax and the price into a single multiplication.

• Apply successive discounts one step at a time  never add the percentages directly. The combined factor is the product of the individual factors, so 30% off then 10% off gives 0.70 × 0.90 = 0.63, a 37% combined discount, not 40%.

• To reverse a discount or tax, divide by (1 - d) or (1 + t), respectively. Do not apply the opposite percent, because the opposite percent would be computed on a different base.

• The order of successive discounts does not affect the final price, because multiplication is commutative. What matters is that each discount is applied to the price produced by the previous one, not to the original price.

• Markup and margin measure the same dollar profit against different bases: markup is profit divided by cost, margin is profit divided by selling price. A 45% markup is roughly a 31% margin, and a 40% margin requires about a 66.7% markup.

• The factor method  writing every percent change as a single multiplication  is the unifying technique of the topic. It makes the calculations shorter, the reasoning clearer, and the common errors easy to spot.
`,
  examples: [
    "A $60 sweater at 30% off costs $60 × 0.70 = $42.",
    "A $50 wholesale item with a 60% markup sells for $50 × 1.60 = $80.",
    "A $40 meal with 7% sales tax costs $40 × 1.07 = $42.80.",
    "Successive discounts of 20% then 10% on $100 yield $100 × 0.80 × 0.90 = $72 (a 28% total discount).",
    "If a $75 item is on sale for $60, the discount rate is ($75 - $60) / $75 = 20%.",
    "If a total bill with 6% tax is $106, the pre-tax price is $106 / 1.06 = $100.",
    "A $120 jacket at 25% off: discount = $30, sale price = $120 × 0.75 = $90.",
    "Original price from a sale price: $68 after 20% off → $68 / 0.80 = $85.",
    "Successive discounts of 40% then 20% on $150: $150 × 0.60 × 0.80 = $72, a 52% combined discount.",
    "Markup vs. margin: a $12 book sold at $17.40 is a 45% markup but only a 31.03% margin.",
    "Cost from selling price: a $80 item sold at a 60% markup cost $80 / 1.60 = $50.",
    "Target margin pricing: to earn a 40% margin on a $30 cost, sell at $30 / 0.60 = $50.",
    "Discount then tax: $200 at 30% off with 7% tax totals $200 × 0.70 × 1.07 = $149.80.",
    "Recovering the original from a taxed sale price: $129.60 after 20% off and 8% tax → $129.60 / (0.80 × 1.08) = $150.",
    "Rounding sales tax: 8.25% of $90 is $7.425, which rounds to $7.43, for a total of $97.43.",
  ],
};

export default topic;