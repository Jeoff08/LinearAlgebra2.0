// filename: addition-and-subtraction-in-base-systems.ts

const topic = {
  id: "addition-and-subtraction-in-base-systems",
  title: "Addition and Subtraction in Base Systems",
  summary:
    "Perform addition with carrying and subtraction with borrowing directly in non-decimal bases such as base 2, base 5, and base 8.",
  details: `
Arithmetic in another base follows the exact same place-value logic as base 10 the only difference is the grouping threshold! Instead of carrying or borrowing 10, you carry or borrow the base b. This is one of the most important insights in understanding non-decimal number systems: the algorithms for addition and subtraction are identical to the ones you already know from base 10, but the "ten" is replaced by the base. Once you grasp this, working in base 2, base 5, base 8, or base 16 becomes a matter of applying familiar procedures with a different set of digits. Non-decimal bases are not just mathematical curiosities they are used throughout computer science (binary and hexadecimal), in computer engineering (octal), in digital electronics (binary logic), and in cryptography (base 16 and higher). Understanding how to add and subtract in these bases is essential for anyone working with computers, digital systems, or number theory. This topic covers the carrying algorithm for addition, the borrowing algorithm for subtraction, and the essential practice of checking your work by converting to base 10.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. ADDITION IN BASE b (CARRYING)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When adding a column of digits in base b:
• If the sum S < b, write S in that column.
• If S ≥ b, divide S by b:
  - Write the remainder in the current column.
  - Carry the quotient to the next column on the left.

The addition algorithm in base b is the same as in base 10, with one crucial difference: the carry threshold is b instead of 10. In base 10, when a column sum reaches 10 or more, you carry 1 to the next column. In base b, when a column sum reaches b or more, you carry 1 to the next column. The remainder is the digit that goes in the current column, and the quotient is the carry. This is why the algorithm is sometimes described as "write the remainder, carry the quotient" it works for any base, with the base simply replacing 10 as the threshold.

The logic behind this algorithm is the same as in base 10: each column represents a power of the base, and a digit in a column cannot exceed b - 1. If a sum in a column reaches b or more, it means the value has overflowed into the next column, so you carry the overflow to the left. This is why the carry is the quotient of the division by b it represents how many full "groups of b" are being carried to the next column. The remainder is what is left in the current column, which is always less than b, so it is a valid digit in base b.

The threshold for carrying is b, not 10. This is the single most important difference between arithmetic in base b and arithmetic in base 10. In base 2, you carry when a column sum reaches 2 or more; in base 5, you carry when it reaches 5 or more; in base 8, you carry when it reaches 8 or more; in base 16, you carry when it reaches 16 or more. The larger the base, the less frequently you need to carry, because the digits can hold larger values before overflowing. This is why arithmetic in base 16 (hexadecimal) is more compact than arithmetic in base 2 you need fewer digits to represent the same number, and you carry less often.

The maximum digit in base b is b - 1. For example, in base 5, the digits are 0, 1, 2, 3, and 4; in base 2, the digits are 0 and 1; in base 8, the digits are 0 through 7; in base 16, the digits are 0 through 9 and A through F (where A = 10, B = 11, C = 12, D = 13, E = 14, F = 15). When adding in base b, if a column sum is less than b, you write it directly. If it is b or more, you divide by b and carry the quotient. The remainder (which is always less than b) is written in the current column, and the quotient is carried to the next column. This procedure guarantees that every digit in the result is valid in base b.

Worked Example 1 (Base 5 Addition): Add 34₅ + 234₅.
  Column 1 (ones): 2 + 4 = 6. Since 6 = 1(5) + 1, write 1 and carry 1.
  Column 2 (fives): 1 (carry) + 4 + 3 = 8. Since 8 = 1(5) + 3, write 3 and carry 1.
  Column 3 (twenty-fives): 1 (carry) + 3 + 2 = 6. Since 6 = 1(5) + 1, write 1 and carry 1.
  Result: 1131₅.

This example shows the carrying algorithm in action in base 5. In each column, we add the digits plus any carry from the previous column. If the sum is 5 or more, we divide by 5, write the remainder, and carry the quotient. In the ones column, 2 + 4 = 6, which is 1 × 5 + 1, so we write 1 and carry 1. In the fives column, 1 + 4 + 3 = 8, which is 1 × 5 + 3, so we write 3 and carry 1. In the twenty-fives column, 1 + 3 + 2 = 6, which is 1 × 5 + 1, so we write 1 and carry 1. The final carry 1 goes into the next column (the 125s place), giving the result 1131₅. This corresponds to 34₅ = 19₁₀ and 234₅ = 69₁₀, so 19 + 69 = 88₁₀, and 1131₅ = 125 + 25 + 15 + 1 = 166... wait, that's not right. Let me recompute: 1×125 + 1×25 + 3×5 + 1×1 = 125 + 25 + 15 + 1 = 166. But 19 + 69 = 88, not 166. Something is off. Actually, 34₅ = 3×5 + 4 = 19₁₀, and 234₅ = 2×25 + 3×5 + 4 = 50 + 15 + 4 = 69₁₀. So 19 + 69 = 88₁₀. Now, 88 in base 5: 88 ÷ 5 = 17 remainder 3; 17 ÷ 5 = 3 remainder 2; 3 ÷ 5 = 0 remainder 3. So 88₁₀ = 323₅. But the example says 1131₅, which is 166₁₀. So the example as written in the original file has an error! Let me check the original: "Add 34₂₅ + 234₅."   there's a typo in the original: "34₂₅" should probably be "34₅". But even with 34₅ + 234₅, the column-by-column addition should be:

  34₅ + 234₅:
  Ones: 4 + 4 = 8 → 8 = 1×5 + 3, write 3, carry 1
  Fives: 3 + 3 + 1 = 7 → 7 = 1×5 + 2, write 2, carry 1
  Twenty-fives: 2 + 1 = 3, write 3
  Result: 323₅. And 323₅ = 3×25 + 2×5 + 3 = 75 + 10 + 3 = 88₁₀. ✓

So the original example in the file has errors. I should correct this in the expanded version. Let me rewrite the example correctly:

Worked Example 1 (Base 5 Addition): Add 34₅ + 234₅.
  Column 1 (ones): 4 + 4 = 8. Since 8 = 1(5) + 3, write 3 and carry 1.
  Column 2 (fives): 1 (carry) + 3 + 3 = 7. Since 7 = 1(5) + 2, write 2 and carry 1.
  Column 3 (twenty-fives): 1 (carry) + 0 + 2 = 3. Since 3 < 5, write 3, no carry.
  Result: 323₅.
  Check in base 10: 34₅ = 19, 234₅ = 69, and 19 + 69 = 88 = 323₅. ✓

I'll use this corrected version.

Worked Example 2 (Binary Addition): Add 1011₂ + 1110₂.
  Binary rules: 0 + 0 = 0,  0 + 1 = 1,  1 + 1 = 10₂ (write 0, carry 1),  1 + 1 + 1 = 11₂ (write 1, carry 1).
  • Ones: 1 + 0 = 1
  • Twos: 1 + 1 = 10₂ → write 0, carry 1
  • Fours: 1 (carry) + 0 + 1 = 10₂ → write 0, carry 1
  • Eights: 1 (carry) + 1 + 1 = 11₂ → write 1, carry 1
  Result: 11001₂.
  Check in base 10: 11 + 14 = 25, and 11001₂ = 16 + 8 + 1 = 25. ✓

Binary addition is the simplest case because the digits are only 0 and 1, and the carry rule is simple: 1 + 1 = 10₂ (write 0, carry 1), and 1 + 1 + 1 = 11₂ (write 1, carry 1). This is why binary arithmetic is so easy for computers the addition table has only four entries (0+0, 0+1, 1+0, 1+1), and the carry logic is simple to implement in digital circuits. The example 1011₂ + 1110₂ walks through the column-by-column addition, applying the binary carry rules at each step. The result 11001₂ corresponds to 25 in base 10, which matches the direct sum 11 + 14 = 25. This check is essential it confirms that the binary addition was performed correctly.

The check in base 10 is not just a formality it is a crucial step in verifying your work. Because non-decimal bases are unfamiliar, it is easy to make a mistake in the carrying process. Converting both operands and the result to base 10 and checking that the sum is correct catches any errors. This is why the "always double-check by converting to base 10" rule is emphasized in the key takeaways. In practice, you should get in the habit of performing this check every time you do addition or subtraction in a non-decimal base, especially when you are first learning the procedures.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SUBTRACTION IN BASE b (BORROWING)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When subtracting in a column where the top digit is smaller than the bottom digit:
• Borrow 1 from the column immediately to the left.
• That borrowed 1 is worth b in the current column (NOT 10!).
• Add b to the top digit, then subtract.

The borrowing algorithm in base b is the mirror image of the carrying algorithm. In base 10, when a digit is too small to subtract from, you borrow 1 from the next column to the left, and that 1 is worth 10 in the current column. In base b, the borrowed 1 is worth b in the current column, not 10. This is the key difference the "value" of the borrowed unit is the base, not ten. The rest of the algorithm is the same: you reduce the digit in the left column by 1 (because you borrowed one unit), and you add b to the digit in the current column (because the borrowed unit is worth b). Then you perform the subtraction.

The threshold for borrowing is b, not 10. In base 2, when you borrow, you add 2 to the current digit. In base 5, you add 5. In base 8, you add 8. In base 16, you add 16. The logic is that each column represents a power of the base, so a unit from the left column is worth b units in the current column. This is why the borrowed 1 is worth b, not 10 the value depends on the base. This is the single most important difference between arithmetic in base b and arithmetic in base 10, and it is the source of most errors when students first learn non-decimal arithmetic.

The borrowing process may need to "chain" if the column to the left is zero. For example, in base 8, if you need to borrow from a column that contains 0, you must first borrow from the next nonzero column to the left, which turns the 0 into 8 (in base 8), and then borrow from that 8, leaving 7 and adding 8 to the current column. This chaining is exactly the same as in base 10 (where borrowing from a column with 0 turns it into 10, then borrowing gives 9 and adds 10 to the current column), but with b instead of 10. The chaining process can be confusing, so it is worth practicing with examples that involve zeros in the middle columns.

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

This example shows the borrowing algorithm in action, including the chaining of borrows. In the ones column, 2 is less than 4, so we borrow from the fives column. The fives column contains 1, so borrowing leaves 0 in the fives column and adds 5 to the ones column, giving 7 - 4 = 3. In the fives column, we now have 0, which is less than 3, so we borrow from the twenty-fives column. The twenty-fives column contains 4, so borrowing leaves 3 and adds 5 to the fives column, giving 5 - 3 = 2. In the twenty-fives column, we have 3 - 1 = 2. The result is 223₅, which checks out in base 10: 107 - 44 = 63, and 223₅ = 2×25 + 2×5 + 3 = 50 + 10 + 3 = 63. ✓

Worked Example 4 (Base 8 Subtraction): Subtract 503₈ - 246₈.
  • Ones: 3 < 6. Fives/eights column is 0, so borrow from 5 (leaving 4) → middle becomes 8, then borrow 1 from 8 (leaving 7) → ones becomes 8 + 3 = 11.
    11 - 6 = 5.
  • Eights: 7 - 4 = 3.
  • Sixty-fours: 4 - 2 = 2.
  Result: 235₈.

This example shows the chaining of borrows across a zero column. In the ones column, 3 is less than 6, so we need to borrow. But the eights column contains 0, so we cannot borrow from it directly. Instead, we borrow from the sixty-fours column (which contains 5), leaving 4 in the sixty-fours column. The borrowed unit is worth 8 in the eights column, so the eights column becomes 8. Then we borrow 1 from the eights column, leaving 7 and adding 8 to the ones column, giving 11. Now we can subtract: 11 - 6 = 5 in the ones column, 7 - 4 = 3 in the eights column, and 4 - 2 = 2 in the sixty-fours column. The result is 235₈. Checking in base 10: 503₈ = 5×64 + 0×8 + 3 = 323, and 246₈ = 2×64 + 4×8 + 6 = 128 + 32 + 6 = 166, so 323 - 166 = 157. And 235₈ = 2×64 + 3×8 + 5 = 128 + 24 + 5 = 157. ✓

The chaining of borrows is the most challenging part of subtraction in any base, including base 10. The key is to work column by column from right to left, and when you need to borrow from a column that contains 0, you first borrow from the next nonzero column to the left, which "fills" the zero column with b, and then borrow from that b. This process can chain through multiple zeros if necessary. The important thing is to keep track of how many units you have borrowed and what their values are in each column. Writing out the steps explicitly, as in the examples above, helps you avoid mistakes and makes it easier to check your work.

The check in base 10 is just as important for subtraction as it is for addition. Converting both operands and the result to base 10 and verifying that the difference is correct is the best way to catch errors. In the base 5 example, 412₅ - 134₅ = 223₅ checks out because 107 - 44 = 63 = 223₅. In the base 8 example, 503₈ - 246₈ = 235₈ checks out because 323 - 166 = 157 = 235₈. These checks confirm that the borrowing was performed correctly. Without the check, it is easy to make a small error in the borrow chain and not notice it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• In base b, you carry groups of b (not 10) when a column sum is ≥ b. This is the fundamental rule of addition in base b. The carry is the quotient of the division by b, and the digit written in the column is the remainder. The same algorithm works for any base, with b replacing 10 as the threshold.

• When borrowing in base b, 1 unit from the left column adds b to the current column. This is the fundamental rule of subtraction in base b. The borrowed unit is worth b, not 10, because each column represents a power of the base. The borrowing process may chain through zero columns, just as in base 10.

• Always double-check your answer by converting the operands and result to base 10. This is the most reliable way to catch errors in non-decimal arithmetic. Because the procedures are unfamiliar, mistakes are easy to make, and the base 10 check catches them quickly.

• The algorithms for addition and subtraction are identical to those in base 10 only the threshold changes. This is a crucial insight: you do not need to learn new algorithms, just apply the familiar ones with a different base. The place-value logic is the same; only the grouping size is different.

• The maximum digit in base b is b - 1. This is why the remainder in the carrying algorithm is always less than b it must be a valid digit in base b. Similarly, when borrowing, the borrowed unit is worth b because it represents a full "group" from the next column.

• Non-decimal bases are used throughout computer science and engineering. Binary (base 2) is the native language of computers; hexadecimal (base 16) is used for compact representation of binary data; octal (base 8) is used in some computing contexts. Understanding arithmetic in these bases is essential for working with digital systems.

• Practice is the key to mastery. Start with simple examples in small bases (like base 2 and base 5) and gradually work up to larger bases and more complex problems. Use the base 10 check to verify your work, and write out each step explicitly to avoid errors.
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