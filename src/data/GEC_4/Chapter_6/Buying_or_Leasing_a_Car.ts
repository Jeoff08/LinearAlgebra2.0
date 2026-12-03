// filename: buying-or-leasing-a-car.ts

const topic = {
  id: "buying-or-leasing-a-car",
  title: "Buying or Leasing a Car",
  summary: "Compare the total costs of buying a vehicle (with cash or an auto loan) versus leasing, including depreciation, mileage limits, and ownership equity.",
  details: `
A vehicle is one of the largest purchases most people make, and unlike a home, a car is a depreciating asset. Deciding whether to buy or lease requires comparing monthly cash flow, total cost over time, and end-of-term value.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. BUYING A CAR (FINANCING WITH AN AUTO LOAN)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When you buy a car, you own it once the loan is paid off.

Steps to calculate auto loan cost:
1. Negotiated Price + Sales Tax + Title/Fees - Down Payment - Trade-In = Loan Principal (P).
2. Use the installment loan formula to find the monthly payment (PMT).
3. Total Cost = Down Payment + (PMT × Number of Months).
4. Net Cost after resale = Total Cost - Resale (Equity) Value.

Worked Example (Buying):
You buy a $28,000 car with $3,000 down (ignoring tax/fees for simplicity), financing $25,000 at 6% APR for 5 years (60 months).
- Monthly Payment = 25,000 × 0.005 / (1 - 1.005^(-60)) ≈ $483.32/month.
- Total Paid = $3,000 + ($483.32 × 60) = $31,999.20.
- After 5 years, you own the car outright. If it is worth $12,000, your net cost is $31,999.20 - $12,000 = $19,999.20.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. LEASING A CAR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Leasing is essentially long-term renting: you pay for the car's depreciation during the lease term (typically 36 months), plus a financing charge (money factor) and fees.

Key Lease Terms:
- Capitalized Cost (Cap Cost): The negotiated price of the car.
- Residual Value: Expected value of the car at the end of the lease.
- Depreciation Fee: (Cap Cost - Residual Value) / Lease Term.
- Mileage Limit: Typically 10,000–12,000 miles/year; excess miles cost $0.15–$0.30 per mile!
- At lease end, you return the car (and own nothing) or buy it for the residual value.

Worked Example (Leasing):
You lease the same $28,000 car for 36 months with $3,000 due at signing and $320/month.
- Total 3-year lease cost = $3,000 + ($320 × 36) = $14,520.
- If you lease a second car for another 3 years under similar terms, your 6-year cost is $29,040—and you still own nothing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. BUYING VS. LEASING COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Monthly Payment: Leasing is usually lower; buying is higher.
- Ownership Equity: Buying builds equity (no payments once paid off); leasing builds zero equity.
- Mileage & Wear: Buying has no restrictions; leasing penalizes excess miles and wear-and-tear.
- Long-Term Cost: Keeping a purchased car for 7–10 years is almost always far cheaper than consecutive leases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Buying costs more per month initially but builds equity and eliminates payments once the loan ends.
- Leasing offers lower monthly payments and a new car under warranty every 3 years, but you never own an asset.
- Watch out for lease mileage caps, disposition fees, and excessive wear charges.
- Always compare total out-of-pocket cost minus ending vehicle value over the same time horizon.
`,
  examples: [
    "Financing $20,000 at 5% APR for 48 months gives a monthly payment of $460.59 and total interest of $2,108.32.",
    "A 36-month lease with $2,500 due at signing and $350/month costs $2,500 + $12,600 = $15,100 over 3 years.",
    "Driving 14,000 miles/year on a 12,000-mile/year 3-year lease at $0.25/mile incurs 6,000 × $0.25 = $1,500 in excess mileage fees.",
    "If a $30,000 car has a 55% residual value after 3 years, its 3-year depreciation is $30,000 × 0.45 = $13,500.",
    "Total cost of ownership includes not just loan payments, but also insurance, fuel, maintenance, and depreciation."
  ],
};

export default topic;
