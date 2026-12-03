// filename: addition-and-subtraction-in-base-systems.ts

const topic = {
  id: "addition-and-subtraction-in-base-systems",
  title: "Addition and Subtraction in Base Systems",
  summary: "Perform addition with carrying and subtraction with borrowing directly in non-decimal bases such as base 2, base 5, and base 8.",
  details: `
Arithmetic in another base follows the exact same place-value logic as base 10—the only difference is the grouping threshold! Instead of carrying or borrowing 10, you carry or borrow the base b.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. ADDITION IN BASE b (CARRYING)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When adding a column of digits in base b:
• If the sum S < b, write S in that column.
• If S ≥ b, divide S by b:
  - Write the remainder in the current column.
  - Carry the quotient to the next column on the left.

Worked Example 1 (Base 5 Addition): Add 34₂₅ + 234₅.
  Column 1 (ones): 2 + 4 = 6. Since 6 = 1(5) + 1, write 1 and carry 1.
  Column 2 (fives): 1 (carry) + 4 + 3 = 8. Since 8 = 1(5) + 3, write 3 and carry 1.
  Column 3 (twenty-fives): 1 (carry) + 3 + 2 = 6. Since 6 = 1(5) + 1, write 1 and carry 1.
  Result: 1131₅.

Worked Example 2 (Binary Addition): Add 1011₂ + 1110₂.
  Binary rules: 0 + 0 = 0,  0 + 1 = 1,  1 + 1 = 10₂ (write 0, carry 1),  1 + 1 + 1 = 11₂ (write 1, carry 1).
  • Ones: 1 + 0 = 1
  • Twos: 1 + 1 = 10₂ → write 0, carry 1
  • Fours: 1 (carry) + 0 + 1 = 10₂ → write 0, carry 1
  • Eights: 1 (carry) + 1 + 1 = 11₂ → write 1, carry 1
  Result: 11001₂.
  Check in base 10: 11 + 14 = 25, and 11001₂ = 16 + 8 + 1 = 25. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SUBTRACTION IN BASE b (BORROWING)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When subtracting in a column where the top digit is smaller than the bottom digit:
• Borrow 1 from the column immediately to the left.
• That borrowed 1 is worth b in the current column (NOT 10!).
• Add b to the top digit, then subtract.

Worked Example 3 (Base 5 Subtraction): Subtract 412₅ - 134₅.
  • Ones column: 2 < 4, so borrow 1 from the 1 in the fives column (leaving 0).
    The borrowed 1 adds 5 to 2: 5 + 2 = 7.
    7 - 4 = 3.
  • Fives column: Now we have 0 < 3, so borrow 1 from the 4 in the twenty-fives column (leaving 3).
    The borrowed 1 adds 5 to 0: 5 + 0 = 5.
    5 - 3 = 2.
  • Twenty-fives column: 3 - 1 = 2.
  Result: 223₅.
  Check in base 10: 412₅ = 107, 134₅ = 44, and 107 - 44 = 63 = 223₅. ✓

Worked Example 4 (Base 8 Subtraction): Subtract 503₈ - 246₈.
  • Ones: 3 < 6. Fives/eights column is 0, so borrow from 5 (leaving 4) → middle becomes 8, then borrow 1 from 8 (leaving 7) → ones becomes 8 + 3 = 11.
    11 - 6 = 5.
  • Eights: 7 - 4 = 3.
  • Sixty-fours: 4 - 2 = 2.
  Result: 235₈.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• In base b, you carry groups of b (not 10) when a column sum is ≥ b.
• When borrowing in base b, 1 unit from the left column adds b to the current column.
• Always double-check your answer by converting the operands and result to base 10.
`,
  examples: [
    "Base 2 addition: 1101₂ + 1011₂ = 11000₂ (13 + 11 = 24).",
    "Base 5 addition: 24₅ + 33₅ = 112₅ (4+3=7=12₅, carry 1; 1+2+3=6=11₅).",
    "Base 8 addition: 47₈ + 56₈ = 125₈ (7+6=13=15₈, carry 1; 1+4+5=10=12₈).",
    "Base 2 subtraction: 1010₂ - 111₂ = 11₂ (10 - 7 = 3).",
    "Base 5 subtraction: 302₅ - 124₅ = 123₅ (77 - 39 = 38).",
    "Base 16 addition: 3A₁₆ + 28₁₆ = 62₁₆ (10+8=18=12₁₆, write 2 carry 1; 1+3+2=6).",
  ],
};

export default topic;
