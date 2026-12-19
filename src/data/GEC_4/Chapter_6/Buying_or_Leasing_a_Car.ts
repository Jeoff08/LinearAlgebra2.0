// filename: buying-or-leasing-a-car.ts

const topic = {
  id: "buying-or-leasing-a-car",
  title: "Buying or Leasing a Car",
  summary:
    "Compare the total costs of buying a vehicle (with cash or an auto loan) versus leasing, including loan amortization, depreciation, residual values, mileage limits, disposition fees, and ownership equity, and evaluate both options over the same time horizon using net out-of-pocket cost.",
  details: `
A vehicle is one of the largest purchases most people make, and unlike a home, a car is a depreciating asset. Deciding whether to buy or lease requires comparing monthly cash flow, total cost over time, and end-of-term value. This is one of the most consequential financial decisions many households face, and it is frequently made on the basis of the monthly payment alone  which is exactly the wrong way to decide. The monthly payment tells you about cash flow this month; it tells you nothing about what the car will cost you over five or ten years, and nothing about what you will own at the end. The right comparison is the total out-of-pocket cost over a defined time horizon, minus the value of whatever you still own when the horizon ends. Everything in this topic is a way of computing that number honestly.

The two options differ in a fundamental way that is easy to miss. When you buy, you are purchasing an asset: you take on a large debt, you make payments for years, and at the end you own a car that has some resale value. When you lease, you are renting: you make smaller payments, you never take ownership, and at the end you return the car and walk away with nothing. Buying concentrates the cost in the early years and then pays you back through ownership; leasing spreads a smaller cost across every year and never pays you back. Neither option is universally better  the right choice depends on how long you keep the car, how much you drive, how much cash you have available, and how much you value always having a new car under warranty. But the comparison itself is arithmetic, and it can be done carefully.

This topic covers the two options in detail, the installment loan formula for computing monthly payments, the structure of a lease and its hidden costs (mileage limits, wear charges, disposition fees), a side-by-side comparison of the two options, and a set of worked examples showing how to compute the true cost of each. The emphasis throughout is on comparing like with like: both options must be evaluated over the same number of years, and both must include the value of the vehicle at the end of that period.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. BUYING A CAR (FINANCING WITH AN AUTO LOAN)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When you buy a car, you own it once the loan is paid off. That ownership is the key economic feature of buying: at the end of the loan term, you have an asset that can be sold, traded in, or driven for many more years at essentially no cost beyond maintenance. A purchased car is not a cost that disappears  it is a cost that converts into an asset.

Steps to calculate auto loan cost:
1. Negotiated Price + Sales Tax + Title/Fees - Down Payment - Trade-In = Loan Principal (P).
2. Use the installment loan formula to find the monthly payment (PMT).
3. Total Cost = Down Payment + (PMT × Number of Months).
4. Net Cost after resale = Total Cost - Resale (Equity) Value.

Step 1 is the step that people most often underestimate. The loan principal is not the sticker price of the car. Sales tax, title fees, registration, and dealer documentation fees are all added to the amount financed, and the down payment and trade-in value are subtracted. On a $28,000 car with 7% sales tax, the loan can easily be $2,000 larger than the price suggests, and a small down payment can leave the buyer "underwater"  owing more than the car is worth  from the very first month. Computing the true principal is therefore the foundation of every accurate cost estimate in this topic.

Step 2 uses the installment loan formula, which is the standard amortization formula for any fixed-rate loan:

  PMT = P · i / (1 - (1 + i)^(-n))

where P is the loan principal, i is the monthly interest rate (the APR divided by 12), and n is the total number of monthly payments. The formula produces the level payment that exactly pays off the loan, including interest, in n months. It is the same formula used for mortgages and student loans, and it is worth understanding rather than just using: the numerator P · i is the first month's interest (the principal times the monthly rate), and the denominator is a correction that amortizes the principal over the term. When the term is long or the rate is low, the denominator is close to 1 and the payment is close to P · i plus a little principal; when the rate is higher, the denominator shrinks and the payment rises.

Steps 3 and 4 are where the comparison actually becomes meaningful. Total cost is the sum of everything you pay  down payment plus all monthly payments  and net cost after resale subtracts the value of the car you still own. That subtraction is the entire economic advantage of buying, and it is why a purchased car can be far cheaper over a long horizon than a lease, even though the monthly payment is higher.

Worked Example 1 (Buying): You buy a $28,000 car with $3,000 down (ignoring tax/fees for simplicity), financing $25,000 at 6% APR for 5 years (60 months).

• Monthly interest rate: i = 0.06 / 12 = 0.005.
• Monthly Payment = 25,000 × 0.005 / (1 - 1.005^(-60)) ≈ $483.32/month.
• Total Paid = $3,000 + ($483.32 × 60) = $3,000 + $28,999.20 = $31,999.20.
• After 5 years, you own the car outright. If it is worth $12,000, your net cost is $31,999.20 - $12,000 = $19,999.20.

The net cost of $19,999.20 is the number that matters, and it is much smaller than the gross $31,999.20 that the buyer actually handed over. The difference  $12,000  is the equity the buyer still holds at the end. This is the reason buying is often cheaper in the long run: a large fraction of the money paid is not lost, it is stored in an asset that can be recovered. It is also the reason the comparison with leasing must be done over the same horizon: a five-year buy must be compared with a five-year equivalent of leasing, not with a single three-year lease.

Worked Example 2 (Buying with tax and fees): A car priced at $28,000 is purchased with 7% sales tax, $800 in title and documentation fees, a $3,000 down payment, and no trade-in, financed at 6% APR for 60 months.

• Sales tax: 0.07 × 28,000 = $1,960.
• Loan principal: 28,000 + 1,960 + 800 - 3,000 = $27,760.
• Monthly payment: 27,760 × 0.005 / (1 - 1.005^(-60)) ≈ $536.61.
• Total paid: 3,000 + (536.61 × 60) = 3,000 + 32,196.60 = $35,196.60.
• If the car is worth $12,000 after five years, net cost = 35,196.60 - 12,000 = $23,196.60.

The difference between this example and the previous one is instructive: the same car, purchased on the same terms, costs $3,197 more in net terms once tax and fees are included. Ignoring tax and fees is a common simplification in textbook problems, and it is fine for illustrating the method, but any real comparison must include them. The rule of thumb is that the true principal is usually several percent higher than the negotiated price, and the net cost inherits that increase.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. LEASING A CAR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Leasing is essentially long-term renting: you pay for the car's depreciation during the lease term (typically 36 months), plus a financing charge (money factor) and fees. The lessor (the leasing company) buys the car and owns it throughout; you pay for the right to drive it for a fixed period, and at the end you return it. Because you are only paying for the portion of the car's value that is consumed during the lease, the monthly payment is much lower than a loan payment on the same car  often 30% to 50% lower.

Key Lease Terms:

• Capitalized Cost (Cap Cost): The negotiated price of the car. This is the lease's equivalent of the purchase price, and it is negotiable in exactly the same way. A lower cap cost lowers the depreciation you pay for and therefore lowers the monthly payment. Lease advertisements often quote a cap cost that assumes a large down payment, so it is worth checking what the "due at signing" figure actually includes.

• Residual Value: Expected value of the car at the end of the lease. The residual is set by the lessor at the start of the lease, usually as a percentage of the manufacturer's suggested retail price. It is not negotiable in most cases, and it is the single largest factor in the monthly payment: a car with a high residual (a model that holds its value well) will have a much lower depreciation charge and therefore a much lower lease payment.

• Depreciation Fee: (Cap Cost - Residual Value) / Lease Term. This is the portion of the monthly payment that pays for the car's loss in value. The remainder of the payment is the financing charge (rent charge), which compensates the lessor for the money tied up in the car. The full monthly payment is therefore depreciation plus rent charge plus any taxes and fees.

• Mileage Limit: Typically 10,000–12,000 miles/year; excess miles cost $0.15–$0.30 per mile. This is one of the most important hidden costs of leasing. A lease is priced on the assumption that the car will be driven a certain number of miles, because mileage directly affects the car's resale value. Drive more than the limit and you pay a per-mile penalty at the end of the lease; drive far more and the penalty can run into thousands of dollars. The penalty is not a fine for wrongdoing  it is a payment for depreciation the lessor did not anticipate.

• Wear and Tear: At lease end, the car is inspected and you are charged for damage beyond normal wear. Scratches, dents, stained upholstery, worn tires, and cracked glass can all produce charges. Normal wear (minor scuffs, light tire wear) is expected and not charged, but the boundary is defined by the lessor, and it is worth reading the lease's wear-and-tear guidelines before signing.

• Disposition Fee: A fee charged at the end of the lease to cover the cost of preparing the car for resale. It is typically a few hundred dollars and is easy to overlook when comparing options. It applies whether you return the car or buy it out in some leases, so it should be included in the total cost.

• At lease end, you return the car (and own nothing) or buy it for the residual value. The buyout option is worth understanding: if the car is worth more than the residual at lease end, buying it out and reselling it can recover some value; if it is worth less, you can simply return it and let the lessor absorb the loss. This optionality is a genuine advantage of leasing, though it rarely compensates for the lack of equity over a long horizon.

Worked Example 3 (Leasing): You lease the same $28,000 car for 36 months with $3,000 due at signing and $320/month.
• Total 3-year lease cost = $3,000 + ($320 × 36) = $3,000 + $11,520 = $14,520.
• If you lease a second car for another 3 years under similar terms, your 6-year cost is $29,040  and you still own nothing.

The comparison is striking. The three-year lease costs $14,520, which is less than half the $31,999.20 that the five-year purchase costs  but the lease covers three years and the purchase covers five, so the comparison is not yet fair. Over six years, two consecutive leases cost $29,040 and leave you with no car, while the purchase costs $31,999.20 but leaves you with a car worth $12,000, for a net cost of $19,999.20. The purchase is roughly $9,000 cheaper over the same horizon, and the buyer still has a vehicle at the end. This is the arithmetic behind the standard advice that keeping a purchased car for many years is usually cheaper than leasing repeatedly.

Worked Example 4 (Lease with mileage penalty): A 36-month lease allows 12,000 miles per year at $0.25 per excess mile. The driver actually drives 14,000 miles per year.
• Excess miles per year: 14,000 - 12,000 = 2,000.
• Total excess miles over the lease: 2,000 × 3 = 6,000 miles.
• Excess mileage charge: 6,000 × $0.25 = $1,500.

The $1,500 charge is added at lease end, and it is often a surprise to lessees who did not track their mileage. A driver who commutes long distances, takes frequent road trips, or uses the car for work is a poor candidate for a standard low-mileage lease. Higher-mileage leases are available, but they come with higher monthly payments that erode the lease's cost advantage. The honest way to evaluate a lease is to estimate your actual annual mileage first and choose a lease whose allowance matches it, rather than choosing the cheapest advertised payment and hoping to stay under the cap.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. BUYING VS. LEASING COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Monthly Payment: Leasing is usually lower; buying is higher. The lease payment covers only depreciation plus rent charge, while the loan payment must also repay the entire principal. This is the most visible difference between the two options, and it is the one that lease advertising emphasizes.

• Ownership Equity: Buying builds equity (no payments once paid off); leasing builds zero equity. At the end of a loan, the car is an asset worth thousands of dollars; at the end of a lease, the car is gone. Over a long horizon this is the decisive difference, because the buyer's asset can be driven for years after the loan ends, at a cost of only maintenance and insurance.

• Mileage & Wear: Buying has no restrictions; leasing penalizes excess miles and wear-and-tear. A purchased car can be driven as far as its owner likes, modified, and used for rideshare or delivery work. A leased car typically cannot be used for commercial purposes, must be maintained according to the manufacturer's schedule, and is inspected for damage at return.

• Long-Term Cost: Keeping a purchased car for 7–10 years is almost always far cheaper than consecutive leases. The reason is straightforward: a purchased car, once paid off, costs essentially nothing except maintenance, while a leased car costs a new lease payment every month forever. The longer the horizon, the larger the buyer's advantage becomes.

• Cash Flow: Leasing requires less cash up front and lower monthly payments, which can free up money for other uses. For a buyer with limited cash or a strong need for predictable, low monthly outflows, the lease's cash-flow profile is genuinely attractive  but the lower payment is not a saving, it is a postponement of the cost of ownership that never arrives.

• Warranty and Maintenance: A leased car is usually under full warranty for the entire lease term, and many leases include scheduled maintenance. A purchased car is under warranty only for the first few years, after which repairs become the owner's responsibility. This is a real advantage of leasing, though it is partially offset by the fact that a purchased car's repair costs in later years are usually much smaller than the lease payments that would replace them.

• Flexibility and Optionality: Leasing gives you a new car every few years, automatic access to new technology, and the option to walk away at the end. Buying ties up capital and requires you to sell the car yourself when you want to move on. The lease's flexibility is real, but it is priced into the deal, and the buyer's long-term savings are the compensation for giving it up.

• Risk of Depreciation: When you buy, you bear the risk that the car will lose value faster than expected; when you lease, the lessor bears that risk. If used-car values fall sharply, the lessee is protected and the buyer suffers. If values hold up, the buyer benefits and the lessee's payments were unnecessarily high. This is the hidden financial option embedded in a lease, and it is worth remembering when comparing the two options on paper.

The correct way to compare the two options is to choose a time horizon  say, six years  and compute the net cost of each over that horizon:

  Net cost of buying = total payments + down payment + fees - resale value at the end of the horizon.
  Net cost of leasing = total payments + down payment + fees + end-of-lease charges.

Whichever number is smaller is the cheaper option on a purely financial basis. But the decision also involves non-financial factors  cash flow, flexibility, warranty coverage, and how much you drive  and those are legitimate parts of the choice. The point of the arithmetic is not to dictate the answer but to make the trade-off explicit, so the decision is made with open eyes rather than on the basis of a monthly payment.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE TRUE COST OF OWNERSHIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The loan or lease payment is only one component of the cost of a car. The total cost of ownership also includes insurance, fuel, maintenance, repairs, registration, and depreciation, and these can easily add 50% or more to the payment figure. A fair comparison of buying and leasing must include them, and it must include them for both options over the same period.

• Insurance: Leased cars typically require higher coverage than purchased cars, because the lessor requires comprehensive and collision coverage and often higher liability limits. This can add significantly to the monthly cost of a lease and is a real disadvantage of leasing that is easy to overlook.

• Fuel: Depends on miles driven and the car's efficiency, so it is roughly the same for both options if the same car is driven the same number of miles. It is not a differentiator, but it belongs in the total.

• Maintenance and Repairs: A new car under warranty has low maintenance costs in its first few years; an older purchased car has higher repair costs later. This is the one area where buying can cost more in the early years, and the area where leasing's warranty advantage is strongest.

• Registration and Taxes: Vary by state, and can differ between buying and leasing depending on how the state taxes leases. In some states, leases are taxed on the monthly payment rather than the full purchase price, which is a genuine advantage; in others, the tax treatment is similar.

• Depreciation: For a purchased car, depreciation is a real but invisible cost  it is the difference between what you paid and what the car is worth. For a leased car, depreciation is already included in the monthly payment. Including depreciation explicitly in a purchase comparison is what the "net cost after resale" calculation does, and it is the only honest way to compare the two options.

The practical rule is to compare total cost of ownership, not payments. Compute the net cost of each option over the same horizon, including every fee and every ownership cost, and subtract the value of any asset you still hold at the end. That number  not the monthly payment  is the true cost of the decision.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Buying costs more per month initially but builds equity and eliminates payments once the loan ends. The car becomes an asset that can be sold, traded, or driven for years at low additional cost.

• Leasing offers lower monthly payments and a new car under warranty every 3 years, but you never own an asset. The lower payment is not a saving; it is a payment for depreciation that produces nothing at the end.

• The installment loan formula PMT = P · i / (1 - (1 + i)^(-n)) computes the monthly payment for any fixed-rate loan, where i is the monthly rate and n is the number of months. The true principal includes tax, title, and fees, and is reduced by the down payment and trade-in.

• The lease payment covers depreciation plus a rent charge. The depreciation portion is (cap cost - residual) / lease term, and the residual value is the single largest factor in the payment  a car that holds its value is cheaper to lease.

• Watch out for lease mileage caps, disposition fees, and excessive wear charges. These are real costs that appear at lease end and are easy to overlook when comparing monthly payments. Estimate your annual mileage honestly before choosing a lease.

• Compare like with like. Both options must be evaluated over the same number of years, and both must include the value of the vehicle at the end of that period. The correct comparison is net cost, not monthly payment.

• Always compare total out-of-pocket cost minus ending vehicle value over the same time horizon. Over a long horizon, keeping a purchased car for 7–10 years is almost always far cheaper than a sequence of leases, because the purchased car eventually stops costing money while the lease never does.

• The decision also involves non-financial factors  cash flow, flexibility, warranty coverage, insurance requirements, and driving habits  and these are legitimate parts of the choice. The arithmetic makes the trade-off explicit; it does not dictate the answer.
`,
  examples: [
    "Financing $20,000 at 5% APR for 48 months gives a monthly payment of $460.59 and total interest of $2,108.32.",
    "A 36-month lease with $2,500 due at signing and $350/month costs $2,500 + $12,600 = $15,100 over 3 years.",
    "Driving 14,000 miles/year on a 12,000-mile/year 3-year lease at $0.25/mile incurs 6,000 × $0.25 = $1,500 in excess mileage fees.",
    "If a $30,000 car has a 55% residual value after 3 years, its 3-year depreciation is $30,000 × 0.45 = $13,500.",
    "Total cost of ownership includes not just loan payments, but also insurance, fuel, maintenance, and depreciation.",
    "Buying a $28,000 car with $3,000 down at 6% for 60 months: payment ≈ $483.32, total paid ≈ $31,999, net cost after $12,000 resale ≈ $19,999.",
    "Six-year comparison: two 3-year leases cost about $29,040 and leave nothing; one 5-year purchase costs about $31,999 but leaves a $12,000 car, net $19,999.",
    "Depreciation fee on a lease: cap cost $28,000, residual $15,400, 36 months → ($28,000 - $15,400)/36 ≈ $350/month before rent charge.",
    "Same car with 7% sales tax and $800 fees: principal rises from $25,000 to $27,760, raising the monthly payment from $483.32 to about $536.61.",
    "A lease with $2,500 due at signing, $350/month, a $400 disposition fee, and $1,500 in excess miles costs $2,500 + $12,600 + $400 + $1,500 = $17,000 over 3 years.",
    "Residual percentage: a 3-year residual of 55% on a $30,000 car means the buyout price at lease end is $16,500.",
    "Cash-flow view: leasing lowers the monthly outflow but never reduces the number of months you pay; buying has a higher payment but ends after the loan term.",
  ],
};

export default topic;