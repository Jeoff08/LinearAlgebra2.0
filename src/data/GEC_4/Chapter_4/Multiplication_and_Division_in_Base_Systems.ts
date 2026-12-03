// filename: multiplication-and-division-in-base-systems.ts

const topic = {
  id: "multiplication-and-division-in-base-systems",
  title: "Multiplication and Division in Base Systems",
  summary: "Perform multiplication and long division in non-decimal bases using base-b multiplication tables, carrying, and repeated subtraction.",
  details: `
Multiplication and division in other bases work just like standard long multiplication and long division—except every partial product, carry, and subtraction is performed in base b.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MULTIPLICATION IN BASE b
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To multiply two numbers in base b:
1. Multiply digit by digit.
2. Whenever a product P ≥ b, convert P to base b: write the remainder (P mod b) and carry the quotient (⌊P / b⌋).
3. Add the partial products in base b.

Worked Example 1 (Base 5 Multiplication): Multiply 34₅ × 23₅.
First, multiply 34₅ by 3₅:
  • 3 × 4 = 12₁₀ = 2(5) + 2 → write 2, carry 2.
  • 3 × 3 + 2 (carry) = 11₁₀ = 2(5) + 1 → write 21.
  First partial product: 212₅.

Next, multiply 34₅ by 20₅ (shift one place left, i.e., append 0):
  • 2 × 4 = 8₁₀ = 1(5) + 3 → write 3, carry 1.
  • 2 × 3 + 1 (carry) = 7₁₀ = 1(5) + 2 → write 12.
  Second partial product: 1230₅.

Add partial products in base 5:
    212₅
  + 1230₅
  -------
  • Ones: 2 + 0 = 2
  • Fives: 1 + 3 = 4
  • 25s: 2 + 2 = 4
  • 125s: 1
  Result: 1442₅.
  Check in base 10: 19 × 13 = 247, and 1(125) + 4(25) + 4(5) + 2 = 125 + 100 + 20 + 2 = 247. ✓

Worked Example 2 (Binary Multiplication): Multiply 1011₂ × 101₂.
  • 1011₂ × 1 = 1011₂
  • 1011₂ × 00 = 00000₂
  • 1011₂ × 100 = 101100₂
  Add in base 2: 1011₂ + 101100₂ = 110111₂.
  Check: 11 × 5 = 55 = 32 + 16 + 4 + 2 + 1 = 110111₂. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DIVISION IN BASE b
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Long division in base b follows the standard Divide → Multiply → Subtract → Bring Down cycle, with all products and subtractions done in base b.

Worked Example 3 (Base 5 Division): Divide 423₅ ÷ 3₅.
  • Divide 4₅ by 3₅: 3 goes into 4 once (1).
    Multiply: 1 × 3 = 3. Subtract: 4 - 3 = 1.
  • Bring down 2 → 12₅.
    Note: 12₅ = 1(5) + 2 = 7₁₀.
    3 goes into 7 twice (2).
    Multiply: 2₅ × 3₅ = 6₁₀ = 11₅.
    Subtract in base 5: 12₅ - 11₅ = 1.
  • Bring down 3 → 13₅.
    Note: 13₅ = 1(5) + 3 = 8₁₀.
    3 goes into 8 twice (2), with remainder 2.
    Multiply: 2₅ × 3₅ = 11₅.
    Subtract: 13₅ - 11₅ = 2.
  Result: 122₅ with remainder 2₅.
  Check in base 10: 423₅ = 113, and 113 ÷ 3 = 37 R 2. Indeed, 122₅ = 25 + 10 + 2 = 37. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ALTERNATIVE CHECK METHOD (CONVERT TO BASE 10)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When verifying base-b arithmetic:
1. Convert both operands to base 10.
2. Perform the multiplication or division in base 10.
3. Convert the base-10 result (quotient and remainder) back to base b.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Convert any single-digit product ≥ b into base b before writing and carrying.
• In binary multiplication, partial products are simply shifted copies of the multiplicand (for 1) or zeros (for 0).
• In base-b long division, remember that a two-digit partial dividend like 12₅ equals b + 2 in base 10.
`,
  examples: [
    "Binary multiplication: 110₂ × 11₂ = 110₂ + 1100₂ = 10010₂ (6 × 3 = 18).",
    "Base 5 single-digit product: 4₅ × 4₅ = 16₁₀ = 31₅.",
    "Base 8 multiplication: 23₈ × 4₈ → 4×3=12=14₈ (write 4, carry 1); 4×2+1=9=11₈ → 114₈.",
    "Binary division: 1100₂ ÷ 10₂ = 110₂ (12 ÷ 2 = 6).",
    "Base 5 division: 134₅ ÷ 2₅ = 42₅ (44 ÷ 2 = 22 = 42₅).",
    "Base 6 multiplication: 15₆ × 3₆ → 3×5=15=23₆ (write 3, carry 2); 3×1+2=5 → 53₆.",
  ],
};

export default topic;
