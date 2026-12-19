// filename: converting-with-base-systems.ts

const topic = {
  id: "converting-with-base-systems",
  title: "Converting with Base Systems",
  summary:
    "Convert numbers between base 10 and other positional bases such as binary (base 2), octal (base 8), and hexadecimal (base 16).",
  details: `
There is nothing mathematically special about base 10 humans simply have 10 fingers. Computers use base 2 (binary), and programmers frequently use base 8 (octal) and base 16 (hexadecimal). Any integer b ≥ 2 can serve as the base of a positional system. The concept of positional notation where the value of a digit depends on its position is one of the most important ideas in all of mathematics. It is what allows us to represent arbitrarily large numbers with a small set of symbols. The base-10 system that we use every day is just one example of a positional system; the same principles apply to any base. Understanding base systems is essential for computer science, where binary and hexadecimal are used to represent data, and for number theory, where different bases reveal different patterns in numbers. This topic covers the structure of base-b systems, the two fundamental conversion algorithms (expanded form and repeated division), and the shortcut conversions between binary, octal, and hexadecimal that exploit the fact that 8 and 16 are powers of 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DIGITS AND PLACE VALUES IN BASE b
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A base-b system uses exactly b digits: 0, 1, 2, ..., (b - 1).

The number of digits in a base-b system is exactly b, and they range from 0 to b - 1. This is a fundamental property of positional notation: in a base-b system, each digit represents a value from 0 to b - 1, and the digit b (or anything larger) cannot be used because it would overflow into the next place. For example, in base 10, the digits are 0 through 9; in base 2, the digits are 0 and 1; in base 5, the digits are 0 through 4; in base 8, the digits are 0 through 7; and in base 16, the digits are 0 through 15, which are represented by 0-9 and A-F. The choice of digits is not arbitrary it is forced by the requirement that each place in the number can hold a value from 0 to b - 1, and no more.

• Base 2 (Binary): digits 0, 1
• Base 5 (Quinary): digits 0, 1, 2, 3, 4
• Base 8 (Octal): digits 0, 1, 2, 3, 4, 5, 6, 7
• Base 16 (Hexadecimal): digits 0–9 and A=10, B=11, C=12, D=13, E=14, F=15.

The use of letters in hexadecimal is a convenience, not a necessity. In base 16, there are 16 digits, so we need 16 distinct symbols. The digits 0-9 give us 10 symbols, and we need 6 more. The letters A-F provide these symbols, with A representing 10, B representing 11, and so on up to F representing 15. This convention is widely used in computer science and is the standard for hexadecimal notation. Without the letters, we would need some other way to represent the values 10-15, which would be cumbersome and error-prone. The letters make hexadecimal numbers compact and easy to read, which is why hexadecimal is so popular in programming.

Place values in base b (from right to left):
  ..., b⁴, b³, b², b¹, b⁰ (= 1)

The place values in a base-b system are the powers of b: the rightmost place is b⁰ = 1, the next place to the left is b¹ = b, the next is b², and so on. Each place is worth b times the place to its right. This is the same pattern as in base 10, where the place values are 1, 10, 100, 1000, and so on. The place value of a digit tells you what to multiply the digit by to get its contribution to the total value of the number. For example, in 342₅, the digit 3 is in the b² place (worth 25), the digit 4 is in the b¹ place (worth 5), and the digit 2 is in the b⁰ place (worth 1). So the value is 3×25 + 4×5 + 2×1 = 75 + 20 + 2 = 97. This is the essence of positional notation: the value of the number is the sum of each digit times its place value.

The number of digits in a base-b representation tells you the magnitude of the number. Specifically, a number with k digits in base b is at least b^(k-1) and less than b^k. For example, a 3-digit number in base 10 is at least 100 and less than 1000; a 4-digit number in base 2 is at least 8 and less than 16; a 2-digit number in base 16 is at least 16 and less than 256. This relationship is useful for estimating the size of a number and for checking that a conversion is reasonable. It also explains why numbers in smaller bases require more digits: base 2 requires about 3.32 times as many digits as base 10 for the same number, because log₂(10) ≈ 3.32.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONVERTING FROM BASE b TO BASE 10 (EXPANDED FORM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Multiply each digit by its corresponding power of b and sum the results.

The expanded form method is the most direct way to convert a number from base b to base 10. The idea is to write out the number as a sum of each digit times its place value, then evaluate the sum using ordinary arithmetic. This method works for any base and any number of digits, and it is the foundation for understanding what a base-b representation actually means. The expanded form is sometimes called the "polynomial form" because the number is written as a polynomial in b, with the digits as coefficients. For example, the base-5 number 342₅ is the polynomial 3b² + 4b + 2 evaluated at b = 5. This polynomial interpretation is useful for proving properties of base representations and for understanding why the conversion algorithm works.

The expanded form method is straightforward but can be tedious for long numbers. For a number with k digits, you need to compute k powers of b and k multiplications, then sum the results. For small bases and short numbers, this is easy to do by hand. For large bases and long numbers, it is better to use a calculator or a computer. But regardless of the size of the number, the principle is the same: multiply each digit by its place value and sum. This is the definition of what a base-b number means, so the expanded form method is really just applying the definition.

Worked Example 1 (Binary to Base 10): Convert 11010₂ to base 10.
  11010₂ = (1 × 2⁴) + (1 × 2³) + (0 × 2²) + (1 × 2¹) + (0 × 2⁰)
         = 16 + 8 + 0 + 2 + 0
         = 26₁₀.

This example shows the expanded form method for a binary number. The binary number 11010₂ has five digits, so it involves powers of 2 from 2⁴ down to 2⁰. We multiply each digit by its corresponding power of 2 and sum the results. The digit 1 in the 2⁴ place contributes 16, the digit 1 in the 2³ place contributes 8, the digit 0 in the 2² place contributes 0, the digit 1 in the 2¹ place contributes 2, and the digit 0 in the 2⁰ place contributes 0. The sum is 26, so 11010₂ = 26₁₀. This is a typical binary-to-decimal conversion, and it illustrates why binary numbers can be converted by simply adding the place values where the digit is 1 (and ignoring the places where the digit is 0).

Worked Example 2 (Base 5 to Base 10): Convert 342₅ to base 10.
  342₅ = (3 × 5²) + (4 × 5¹) + (2 × 5⁰)
       = 3(25) + 4(5) + 2(1)
       = 75 + 20 + 2 = 97₁₀.

This example shows the expanded form method for a base-5 number. The number 342₅ has three digits, so it involves powers of 5 from 5² down to 5⁰. We multiply each digit by its corresponding power of 5 and sum the results. The digit 3 in the 5² place contributes 3 × 25 = 75, the digit 4 in the 5¹ place contributes 4 × 5 = 20, and the digit 2 in the 5⁰ place contributes 2 × 1 = 2. The sum is 97, so 342₅ = 97₁₀. This is a typical base-5-to-decimal conversion, and it illustrates how the expanded form method works for any base.

Worked Example 3 (Hexadecimal to Base 10): Convert 2A7₁₆ to base 10.
  Recall A = 10.
  2A7₁₆ = (2 × 16²) + (10 × 16¹) + (7 × 16⁰)
        = 2(256) + 10(16) + 7(1)
        = 512 + 160 + 7 = 679₁₀.

This example shows the expanded form method for a hexadecimal number. The key is to remember that the letter A represents the value 10. The number 2A7₁₆ has three digits, so it involves powers of 16 from 16² down to 16⁰. We multiply each digit by its corresponding power of 16 and sum the results. The digit 2 in the 16² place contributes 2 × 256 = 512, the digit A (10) in the 16¹ place contributes 10 × 16 = 160, and the digit 7 in the 16⁰ place contributes 7 × 1 = 7. The sum is 679, so 2A7₁₆ = 679₁₀. This is a typical hexadecimal-to-decimal conversion, and it illustrates the importance of remembering the letter values in hexadecimal.

The expanded form method is the most reliable way to convert from any base to base 10. It is also the easiest to understand, because it directly applies the definition of positional notation. Once you are comfortable with the expanded form method, you can use it to convert from any base to any other base by first converting to base 10 and then converting from base 10 to the target base. This two-step process is the general method for converting between arbitrary bases, and it works for any pair of bases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONVERTING FROM BASE 10 TO BASE b (REPEATED DIVISION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To convert a base-10 integer to base b:
1. Divide the number by b and record the quotient and remainder.
2. Repeatedly divide the new quotient by b until the quotient is 0.
3. Read the remainders from BOTTOM to TOP (last remainder is the leftmost digit).

The repeated division method is the reverse of the expanded form method. Instead of multiplying each digit by its place value and summing, you repeatedly divide by the base and collect the remainders. The remainders, read from bottom to top, give the digits of the number in base b. The reason this works is that each division by b extracts one digit of the base-b representation specifically, the least significant digit (the digit in the b⁰ place). The quotient is the number with that digit removed, so repeating the process extracts the next digit, and so on until the quotient is 0. The remainders are collected in reverse order (bottom to top) because the first remainder is the least significant digit and the last remainder is the most significant digit.

The repeated division method is sometimes called the "division algorithm" or the "remainder method." It works for any base b ≥ 2 and any positive integer. The process is guaranteed to terminate because the quotient decreases with each division (since b ≥ 2), and eventually reaches 0. The number of divisions required is the number of digits in the base-b representation, which is approximately log_b(n) for a number n. This is why converting to a smaller base requires more divisions (and produces more digits) than converting to a larger base.

Worked Example 4 (Base 10 to Binary): Convert 43₁₀ to base 2.
  43 ÷ 2 = 21  remainder 1  (least significant bit)
  21 ÷ 2 = 10  remainder 1
  10 ÷ 2 =  5  remainder 0
   5 ÷ 2 =  2  remainder 1
   2 ÷ 2 =  1  remainder 0
   1 ÷ 2 =  0  remainder 1  (most significant bit)
Reading remainders bottom-to-top: 43₁₀ = 101011₂.

This example shows the repeated division method for converting a decimal number to binary. We divide 43 by 2, getting quotient 21 and remainder 1. We divide 21 by 2, getting quotient 10 and remainder 1. We continue until the quotient is 0. The remainders, read from bottom to top, are 1, 0, 1, 0, 1, 1, which gives the binary representation 101011₂. We can check this by converting back using the expanded form method: 1×32 + 0×16 + 1×8 + 0×4 + 1×2 + 1×1 = 32 + 8 + 2 + 1 = 43. ✓ This confirms that the conversion is correct.

Worked Example 5 (Base 10 to Hexadecimal): Convert 428₁₀ to base 16.
  428 ÷ 16 = 26  remainder 12 (C)
   26 ÷ 16 =  1  remainder 10 (A)
    1 ÷ 16 =  0  remainder  1 (1)
Reading remainders bottom-to-top: 428₁₀ = 1AC₁₆.

This example shows the repeated division method for converting a decimal number to hexadecimal. We divide 428 by 16, getting quotient 26 and remainder 12. Since 12 is represented by the letter C in hexadecimal, the first remainder is C. We divide 26 by 16, getting quotient 1 and remainder 10, which is represented by A. We divide 1 by 16, getting quotient 0 and remainder 1, which is 1. The remainders, read from bottom to top, are 1, A, C, which gives the hexadecimal representation 1AC₁₆. We can check this by converting back using the expanded form method: 1×256 + 10×16 + 12×1 = 256 + 160 + 12 = 428. ✓ This confirms that the conversion is correct.

A common mistake in the repeated division method is to read the remainders in the wrong order. The first remainder is the least significant digit (the rightmost digit), and the last remainder is the most significant digit (the leftmost digit). So you must read the remainders from bottom to top, not top to bottom. Another common mistake is to forget to convert remainders greater than 9 to their corresponding letters in hexadecimal. For example, a remainder of 12 must be written as C, not 12. These mistakes are easy to avoid if you are careful and double-check your work by converting back to base 10.

The repeated division method is the standard way to convert from base 10 to any other base. It is efficient, reliable, and easy to remember. Once you have mastered it, you can convert between any two bases by first converting to base 10 (using the expanded form method) and then converting from base 10 to the target base (using the repeated division method). This two-step process is the general method for base conversion, and it works for any pair of bases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DIRECT CONVERSIONS: BINARY ↔ OCTAL ↔ HEXADECIMAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because 8 = 2³ and 16 = 2⁴:
• Binary ↔ Octal: Group binary digits in 3s from right to left.
• Binary ↔ Hexadecimal: Group binary digits in 4s from right to left.

The direct conversions between binary, octal, and hexadecimal are possible because 8 and 16 are powers of 2. This means that each octal digit corresponds to exactly three binary digits, and each hexadecimal digit corresponds to exactly four binary digits. This correspondence allows you to convert between these bases directly, without going through base 10. The process is simple: group the binary digits into sets of 3 (for octal) or 4 (for hexadecimal), starting from the right, and then convert each group to its corresponding digit. If the leftmost group has fewer than 3 or 4 digits, pad it with leading zeros.

The direct conversions are much faster than the two-step method for these particular bases, and they are widely used in computer science. For example, a programmer working with binary data might use hexadecimal as a shorthand, because each hexadecimal digit represents exactly four binary digits. This makes it easy to read and write binary data in a compact form. Similarly, octal was used in early computing because it provides a compact representation of binary data, although it is less common today. Understanding the direct conversions is therefore valuable for anyone working with computers or digital systems.

Example: Convert 11011110₂ to hexadecimal.
  Group in 4s: 1101 | 1110
  1101₂ = 13 = D,  1110₂ = 14 = E  →  DE₁₆.

This example shows the direct conversion from binary to hexadecimal. The binary number 11011110₂ is grouped into sets of 4 digits from the right: 1101 and 1110. Each group is then converted to its hexadecimal equivalent: 1101₂ = 13 = D, and 1110₂ = 14 = E. The result is DE₁₆. We can check this by converting to base 10: 11011110₂ = 128 + 64 + 16 + 8 + 4 + 2 = 222, and DE₁₆ = 13×16 + 14 = 208 + 14 = 222. ✓ This confirms that the direct conversion is correct.

The direct conversion from binary to octal works the same way, except that the binary digits are grouped in sets of 3 instead of 4. For example, to convert 101110₂ to octal, group the digits as 101 | 110, giving 5 | 6, so the result is 56₈. To convert from octal or hexadecimal to binary, you reverse the process: convert each digit to its 3-digit or 4-digit binary equivalent, then concatenate. For example, to convert 56₈ to binary, convert 5 to 101 and 6 to 110, giving 101110₂. This direct conversion is one of the most useful shortcuts in base arithmetic, and it is widely used in computer science.

The direct conversions are possible only when the bases are powers of each other. Binary (base 2), octal (base 8), and hexadecimal (base 16) form a family of related bases because 8 = 2³ and 16 = 2⁴. This means you can convert between any two of these bases directly, without going through base 10. However, converting between, say, base 5 and base 7 requires the two-step method, because 5 and 7 are not powers of each other. The general rule is: if one base is a power of the other, you can use direct grouping; otherwise, you must go through base 10. This rule is a useful guide for choosing the most efficient conversion method.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Base b → Base 10: Use expanded form with powers of b. Multiply each digit by its place value and sum the results. This method works for any base and is the foundation for understanding what a base-b representation means.

• Base 10 → Base b: Repeatedly divide by b and read remainders from bottom to top. The first remainder is the least significant digit, and the last remainder is the most significant digit. This method works for any base and is the standard way to convert from base 10 to any other base.

• In hexadecimal, A=10, B=11, C=12, D=13, E=14, F=15. These letter values are essential for working with hexadecimal numbers. Without them, it would be difficult to represent the digits 10-15 in a compact and readable way.

• Direct conversions between binary, octal, and hexadecimal are possible because 8 = 2³ and 16 = 2⁴. Group binary digits in sets of 3 (for octal) or 4 (for hexadecimal), and convert each group to its corresponding digit. This is much faster than the two-step method and is widely used in computer science.

• The two-step method (through base 10) works for any pair of bases. First convert the number to base 10 using the expanded form method, then convert from base 10 to the target base using the repeated division method. This is the general method for base conversion.

• A number with k digits in base b is at least b^(k-1) and less than b^k. This relationship is useful for estimating the size of a number and for checking that a conversion is reasonable. It also explains why numbers in smaller bases require more digits than the same numbers in larger bases.

• Practice is the key to mastery. Start with simple examples in small bases (like base 2 and base 5) and gradually work up to larger bases and more complex numbers. Use the conversion checks (converting back to base 10) to verify your work, and write out each step explicitly to avoid errors.

• Base systems are not just a mathematical curiosity they are essential for computer science, digital electronics, and cryptography. Binary is the native language of computers, hexadecimal is used for compact representation of binary data, and other bases appear in specialized applications. Understanding base conversion is therefore a valuable skill for anyone working with computers or digital systems.
`,
  examples: [
    "Binary to base 10: 101101₂ = 32 + 0 + 8 + 4 + 0 + 1 = 45₁₀.",
    "Base 10 to binary: 25₁₀ = 11001₂ (16 + 8 + 1).",
    "Base 8 to base 10: 53₈ = 5(8) + 3(1) = 43₁₀.",
    "Base 10 to base 5: 89₁₀ → 89÷5=17 R4, 17÷5=3 R2, 3÷5=0 R3 → 324₅.",
    "Hexadecimal to base 10: F4₁₆ = 15(16) + 4(1) = 244₁₀.",
    "Binary to octal: 101110₂ → (101)(110)₂ = 56₈.",
  ],
};

export default topic;