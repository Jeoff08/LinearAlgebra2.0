// filename: converting-with-base-systems.ts

const topic = {
  id: "converting-with-base-systems",
  title: "Converting with Base Systems",
  summary: "Convert numbers between base 10 and other positional bases such as binary (base 2), octal (base 8), and hexadecimal (base 16).",
  details: `
There is nothing mathematically special about base 10—humans simply have 10 fingers. Computers use base 2 (binary), and programmers frequently use base 8 (octal) and base 16 (hexadecimal). Any integer b ≥ 2 can serve as the base of a positional system.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DIGITS AND PLACE VALUES IN BASE b
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A base-b system uses exactly b digits: 0, 1, 2, ..., (b - 1).
• Base 2 (Binary): digits 0, 1
• Base 5 (Quinary): digits 0, 1, 2, 3, 4
• Base 8 (Octal): digits 0, 1, 2, 3, 4, 5, 6, 7
• Base 16 (Hexadecimal): digits 0–9 and A=10, B=11, C=12, D=13, E=14, F=15.

Place values in base b (from right to left):
  ..., b⁴, b³, b², b¹, b⁰ (= 1)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONVERTING FROM BASE b TO BASE 10 (EXPANDED FORM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Multiply each digit by its corresponding power of b and sum the results.

Worked Example 1 (Binary to Base 10): Convert 11010₂ to base 10.
  11010₂ = (1 × 2⁴) + (1 × 2³) + (0 × 2²) + (1 × 2¹) + (0 × 2⁰)
         = 16 + 8 + 0 + 2 + 0
         = 26₁₀.

Worked Example 2 (Base 5 to Base 10): Convert 342₅ to base 10.
  342₅ = (3 × 5²) + (4 × 5¹) + (2 × 5⁰)
       = 3(25) + 4(5) + 2(1)
       = 75 + 20 + 2 = 97₁₀.

Worked Example 3 (Hexadecimal to Base 10): Convert 2A7₁₆ to base 10.
  Recall A = 10.
  2A7₁₆ = (2 × 16²) + (10 × 16¹) + (7 × 16⁰)
        = 2(256) + 10(16) + 7(1)
        = 512 + 160 + 7 = 679₁₀.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONVERTING FROM BASE 10 TO BASE b (REPEATED DIVISION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To convert a base-10 integer to base b:
1. Divide the number by b and record the quotient and remainder.
2. Repeatedly divide the new quotient by b until the quotient is 0.
3. Read the remainders from BOTTOM to TOP (last remainder is the leftmost digit).

Worked Example 4 (Base 10 to Binary): Convert 43₁₀ to base 2.
  43 ÷ 2 = 21  remainder 1  (least significant bit)
  21 ÷ 2 = 10  remainder 1
  10 ÷ 2 =  5  remainder 0
   5 ÷ 2 =  2  remainder 1
   2 ÷ 2 =  1  remainder 0
   1 ÷ 2 =  0  remainder 1  (most significant bit)
Reading remainders bottom-to-top: 43₁₀ = 101011₂.

Worked Example 5 (Base 10 to Hexadecimal): Convert 428₁₀ to base 16.
  428 ÷ 16 = 26  remainder 12 (C)
   26 ÷ 16 =  1  remainder 10 (A)
    1 ÷ 16 =  0  remainder  1 (1)
Reading remainders bottom-to-top: 428₁₀ = 1AC₁₆.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DIRECT CONVERSIONS: BINARY ↔ OCTAL ↔ HEXADECIMAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Because 8 = 2³ and 16 = 2⁴:
• Binary ↔ Octal: Group binary digits in 3s from right to left.
• Binary ↔ Hexadecimal: Group binary digits in 4s from right to left.

Example: Convert 11011110₂ to hexadecimal.
  Group in 4s: 1101 | 1110
  1101₂ = 13 = D,  1110₂ = 14 = E  →  DE₁₆.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Base b → Base 10: Use expanded form with powers of b.
• Base 10 → Base b: Repeatedly divide by b and read remainders from bottom to top.
• In hexadecimal, A=10, B=11, C=12, D=13, E=14, F=15.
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
