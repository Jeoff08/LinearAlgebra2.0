// filename: multiplication-and-division-in-base-systems.ts

const topic = {
  id: "multiplication-and-division-in-base-systems",
  title: "Multiplication and Division in Base Systems",
  summary:
    "Perform multiplication and long division in non-decimal bases using base-b multiplication tables, carrying, and repeated subtraction.",
  details: `
Multiplication and division in other bases work just like standard long multiplication and long division except every partial product, carry, and subtraction is performed in base b. This is one of the most important ideas in non-decimal arithmetic: the algorithms themselves do not change, only the number system in which the intermediate calculations are performed. Once you understand this, multiplication and division in base 2, base 5, base 8, or base 16 become a matter of applying familiar procedures with unfamiliar digits. Non-decimal multiplication and division are essential in computer science, where binary arithmetic is the foundation of all digital computation, and in computer engineering, where hexadecimal and octal are used to represent binary data compactly. They also appear in cryptography, where arithmetic in various bases is used to implement encryption algorithms. This topic covers the multiplication algorithm in base b, including the construction of partial products and the carrying process; the long division algorithm in base b, including the Divide-Multiply-Subtract-Bring Down cycle; and the essential practice of verifying your work by converting to base 10. The key to mastery is patience and systematic step-by-step work non-decimal arithmetic is not harder than decimal arithmetic, but it requires careful attention to the base at every step.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MULTIPLICATION IN BASE b
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To multiply two numbers in base b:
1. Multiply digit by digit.
2. Whenever a product P ≥ b, convert P to base b: write the remainder (P mod b) and carry the quotient (⌊P / b⌋).
3. Add the partial products in base b.

The multiplication algorithm in base b is the same as the standard long multiplication algorithm you learned in base 10, with one crucial difference: every intermediate product and every carry is computed in base b, not base 10. In base 10, when you multiply two digits and get a product of 12, you write 2 and carry 1 (because 12 = 1 × 10 + 2). In base b, when you multiply two digits and get a product P, you divide P by b to get a quotient q and a remainder r (where 0 ≤ r < b), write r in the current position, and carry q to the next position. The quotient q is the carry, and the remainder r is the digit that goes in the current column. This is exactly the same procedure as in base 10, with b replacing 10 as the threshold.

The partial products method is the standard way to organize long multiplication. You multiply the multiplicand by each digit of the multiplier separately, producing a partial product for each digit. Then you add all the partial products together, shifting each one left by the appropriate number of places (because each digit of the multiplier represents a different power of b). For example, when you multiply by the digit in the b¹ place, the partial product is shifted one place to the left (equivalent to appending a zero); when you multiply by the digit in the b² place, the partial product is shifted two places to the left (equivalent to appending two zeros); and so on. This shifting is the same as in base 10, and it reflects the fact that each digit of the multiplier contributes a different power of b to the final product.

The carrying process in base b is the most error-prone part of the algorithm, because it requires you to convert products to base b on the fly. For example, in base 5, if you multiply 4 × 3 = 12, you must recognize that 12 in base 10 is 2 × 5 + 2, so you write 2 and carry 2. This is different from base 10, where 4 × 3 = 12 would be written as 2 with a carry of 1. The key is to remember that the carry is the quotient of the division by b, and the digit written is the remainder. Practicing with small bases (like base 2, base 5, and base 8) helps you internalize this process, so that it becomes automatic when you work with larger bases.

The final step is to add the partial products in base b. This is just addition in base b, which you have already learned. The partial products must be aligned by place value (shifted appropriately), and then added column by column, with carrying as needed. The result is the product in base b. To check your work, you can convert the operands and the result to base 10 and verify that the product is correct. This check is essential it catches errors in the carrying or addition steps that might otherwise go unnoticed.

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

This example shows the full multiplication algorithm in base 5. The first partial product (212₅) comes from multiplying 34₅ by the ones digit of the multiplier (3₅). The carrying process is done in base 5: 3 × 4 = 12₁₀ = 2 × 5 + 2, so we write 2 and carry 2; then 3 × 3 + 2 = 11₁₀ = 2 × 5 + 1, so we write 21. The second partial product (1230₅) comes from multiplying 34₅ by the fives digit of the multiplier (2₅), with a trailing zero to account for the place value. Again, the carrying is done in base 5: 2 × 4 = 8₁₀ = 1 × 5 + 3, so we write 3 and carry 1; then 2 × 3 + 1 = 7₁₀ = 1 × 5 + 2, so we write 12. Adding the partial products in base 5 gives 1442₅. The base-10 check confirms the result: 19 × 13 = 247, and 1442₅ = 1×125 + 4×25 + 4×5 + 2 = 125 + 100 + 20 + 2 = 247. ✓

Worked Example 2 (Binary Multiplication): Multiply 1011₂ × 101₂.
  • 1011₂ × 1 = 1011₂
  • 1011₂ × 00 = 00000₂
  • 1011₂ × 100 = 101100₂
  Add in base 2: 1011₂ + 101100₂ = 110111₂.
  Check: 11 × 5 = 55 = 32 + 16 + 4 + 2 + 1 = 110111₂. ✓

Binary multiplication is the simplest case because the only digits are 0 and 1, and the partial products are either zero (when the multiplier digit is 0) or a shifted copy of the multiplicand (when the multiplier digit is 1). There is no carrying in the digit-by-digit multiplication step, because 1 × 1 = 1 and 1 × 0 = 0 no product ever exceeds 1, so no carry is needed. The carrying only happens when adding the partial products, which is binary addition. This is why binary multiplication is so easy to implement in digital circuits it reduces to a series of shifts and additions, both of which are simple to perform electronically. The example shows 1011₂ × 101₂: the first partial product is 1011₂ (multiplying by the ones digit 1), the second partial product is 0000₂ (multiplying by the twos digit 0), and the third partial product is 101100₂ (multiplying by the fours digit 1, shifted two places). Adding these gives 110111₂, which corresponds to 55 in base 10. The check confirms that 11 × 5 = 55, so the binary multiplication is correct.

A common mistake in base-b multiplication is to perform the carrying in base 10 instead of base b. For example, in base 5, if you compute 3 × 4 = 12 and write 2 with a carry of 1 (as you would in base 10), you get the wrong answer the correct carry is 2, because 12 = 2 × 5 + 2. To avoid this mistake, always divide the product by b and use the quotient as the carry and the remainder as the digit. Another common mistake is to forget the place-value shift when writing the partial products. Each partial product must be shifted left by the number of places corresponding to the multiplier digit's position. In the example, the second partial product is shifted one place left (ending in 0), because it comes from the fives digit of the multiplier. Forgetting this shift leads to incorrect alignment and a wrong final answer.

The partial products method is not the only way to multiply in base b you can also use the lattice method, the Russian peasant method, or other algorithms but it is the most familiar and the easiest to adapt from base 10. The key insight is that the algorithm is base-independent: it works the same way in any base, with b replacing 10 as the threshold for carrying. Once you understand this, you can multiply in any base with confidence, as long as you are careful with the base-b arithmetic at each step.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DIVISION IN BASE b
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Long division in base b follows the standard Divide → Multiply → Subtract → Bring Down cycle, with all products and subtractions done in base b.

The long division algorithm in base b is the same as the standard long division algorithm you learned in base 10, with one crucial difference: every intermediate product, subtraction, and comparison is performed in base b. The cycle consists of four steps: (1) Divide the current partial dividend by the divisor to find the next quotient digit, (2) Multiply the quotient digit by the divisor to get the product to subtract, (3) Subtract the product from the partial dividend, and (4) Bring down the next digit of the dividend to form a new partial dividend. This cycle repeats until all digits of the dividend have been processed, and the final remainder is the remainder of the division.

The most challenging part of base-b division is step (1): determining how many times the divisor goes into the current partial dividend. In base 10, this is usually easy because you have memorized the multiplication tables up to 9 × 9. In base b, you need to know the multiplication table in base b, or you need to convert the partial dividend and divisor to base 10, perform the division in base 10, and convert the quotient digit back to base b. The latter approach is often easier for students who are not yet fluent in base-b multiplication tables. For example, in base 5, if the partial dividend is 12₅ and the divisor is 3₅, you can convert to base 10: 12₅ = 7, 3₅ = 3, and 7 ÷ 3 = 2 with remainder 1. So the quotient digit is 2. This conversion approach is reliable and works for any base, although it is slower than direct base-b division once you are fluent.

The subtraction step (3) must also be performed in base b. This is important because the subtraction may require borrowing, and the borrow is worth b (not 10) in the current column. For example, in base 5, if you need to subtract 11₅ from 12₅, you get 1 (no borrowing needed). But if you need to subtract 11₅ from 10₅, you would need to borrow, because 0 < 1 in the ones column. The borrow would add 5 to the ones column, giving 10 - 1 = 4 in the ones column and 0 - 1 = -1 in the fives column... but that would be negative, so you would need to borrow again from the next column. This kind of borrowing is the same as in base 10, with b replacing 10 as the value of the borrowed unit.

The bring-down step (4) is the easiest: you simply bring down the next digit of the dividend to form a new partial dividend. This digit is appended to the right of the remainder from the previous step. The process continues until all digits of the dividend have been brought down. At the end, the quotient is the sequence of quotient digits, and the remainder is the final remainder. The division is complete when there are no more digits to bring down.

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

This example shows the full long division algorithm in base 5. The first step divides 4₅ by 3₅, giving quotient digit 1 and remainder 1. The next step brings down 2 to form 12₅, which is 7 in base 10; 3 goes into 7 twice, so the quotient digit is 2, and the product 2 × 3 = 6₁₀ = 11₅ is subtracted from 12₅ to give remainder 1. The final step brings down 3 to form 13₅, which is 8 in base 10; 3 goes into 8 twice, so the quotient digit is 2, and the product 11₅ is subtracted from 13₅ to give remainder 2. The final quotient is 122₅, with remainder 2₅. The base-10 check confirms: 113 ÷ 3 = 37 R 2, and 122₅ = 37. ✓

A common mistake in base-b division is to perform the multiplication or subtraction in base 10 instead of base b. For example, in the second step, the product 2₅ × 3₅ is 6₁₀, which must be converted to 11₅ before subtracting. If you subtracted 6 (base 10) from 12 (base 5), you would get the wrong answer you must subtract in base 5, using 11₅, not 6. Another common mistake is to determine the quotient digit incorrectly, especially when the partial dividend and divisor are close in value. Converting to base 10 to determine the quotient digit is a reliable way to avoid this mistake. Finally, forgetting to bring down the next digit is a common error that leads to an incomplete quotient.

The long division algorithm in base b is more complex than multiplication because it requires several skills at once: base-b multiplication, base-b subtraction, and the ability to estimate quotient digits. But like any algorithm, it becomes easier with practice. The key is to work systematically, one digit at a time, and to check your work by converting to base 10. With enough practice, you will be able to perform long division in any base with confidence and accuracy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ALTERNATIVE CHECK METHOD (CONVERT TO BASE 10)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When verifying base-b arithmetic:
1. Convert both operands to base 10.
2. Perform the multiplication or division in base 10.
3. Convert the base-10 result (quotient and remainder) back to base b.

The convert-to-base-10 check is the most reliable way to verify your work in non-decimal arithmetic. Because non-decimal arithmetic is unfamiliar and error-prone, it is easy to make a small mistake in the carrying or subtraction that leads to a completely wrong answer. Converting to base 10 catches these errors because base-10 arithmetic is familiar and less error-prone. The check also confirms that you have used the correct algorithm and that your understanding of the base-b operations is correct.

The check works for both multiplication and division. For multiplication, you convert both operands to base 10, multiply them, and then convert the result back to base b. If the result matches your base-b product, your work is correct. For division, you convert the dividend and divisor to base 10, perform the division to get a quotient and remainder, and then convert both back to base b. If the quotient and remainder match your base-b result, your work is correct. This check is especially important for division, because division is more complex and more prone to errors than multiplication.

The convert-to-base-10 check is not just a verification tool it is also a learning tool. By converting back and forth between bases, you deepen your understanding of both the base-b system and the base-10 system. You also develop a feel for how numbers in different bases relate to each other, which is valuable in computer science and number theory. Many students find that the check becomes faster and more intuitive with practice, and eventually they can perform it mentally for small numbers.

There are other checks you can use, such as casting out nines (in base 10) or casting out b-1s (in base b), but the convert-to-base-10 check is the most straightforward and the most reliable. It requires no special tricks just the ability to convert between bases, which you have already learned. So make it a habit: whenever you do multiplication or division in a non-decimal base, convert to base 10 to check your work. This simple habit will save you from countless errors and will build your confidence in non-decimal arithmetic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Convert any single-digit product ≥ b into base b before writing and carrying. This is the most important rule of multiplication in base b. The carry is the quotient of the division by b, and the digit written is the remainder. This rule is the same as in base 10, with b replacing 10 as the threshold.

• In binary multiplication, partial products are simply shifted copies of the multiplicand (for 1) or zeros (for 0). This is why binary multiplication is so simple there is no carrying in the digit-by-digit step, only in the addition of partial products. This simplicity is what makes binary multiplication easy to implement in digital circuits.

• In base-b long division, remember that a two-digit partial dividend like 12₅ equals b + 2 in base 10. The partial dividend is not a base-10 number it is a base-b number, and it must be converted to base 10 (or handled in base b) when determining the quotient digit. This is the most common source of errors in base-b division.

• The multiplication and division algorithms are base-independent. They work the same way in any base, with b replacing 10 as the threshold for carrying and borrowing. Once you understand this, you can multiply and divide in any base with confidence.

• Always check your work by converting to base 10. This is the most reliable way to catch errors in non-decimal arithmetic. Because non-decimal arithmetic is unfamiliar, mistakes are easy to make, and the base-10 check catches them quickly.

• Practice is the key to mastery. Start with simple examples in small bases (like base 2 and base 5) and gradually work up to larger bases and more complex problems. Use the base-10 check to verify your work, and write out each step explicitly to avoid errors.

• Non-decimal multiplication and division are essential in computer science and engineering. Binary arithmetic is the foundation of all digital computation, and hexadecimal and octal are used to represent binary data compactly. Understanding these operations is essential for anyone working with computers or digital systems.

• The long division algorithm in base b is more complex than multiplication because it combines several skills: base-b multiplication, base-b subtraction, and quotient-digit estimation. But like any algorithm, it becomes easier with practice. The key is to work systematically and check your work.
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