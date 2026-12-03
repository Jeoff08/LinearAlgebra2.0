// filename: clock-arithmetic.ts

const topic = {
  id: "clock-arithmetic",
  title: "Clock Arithmetic",
  summary: "Perform addition, subtraction, and multiplication in modular (clock) arithmetic systems and apply congruences to calendar and cyclic problems.",
  details: `
When you look at a standard 12-hour clock, 3 hours after 10 o'clock is not 13 o'clock—it wraps around to 1 o'clock. This "wrap-around" arithmetic is called clock arithmetic or modular arithmetic, a foundational concept in number theory, cryptography, and computer science.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MODULAR ARITHMETIC AND CONGRUENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In a 12-hour clock system (modulo 12), numbers wrap around after 12 (or 0).
More generally, for a positive integer n (called the modulus):

• Modulo n (mod n): Two integers a and b are congruent modulo n, written:
    a ≡ b (mod n)
  if and only if (a - b) is divisible by n (equivalently, a and b leave the same remainder when divided by n).

• Standard Residues (Clock Values):
  - On a standard 12-hour clock: {1, 2, 3, ..., 11, 12} (where 12 acts like 0).
  - In formal mod n arithmetic: {0, 1, 2, ..., n - 1}.

Worked Example 1: Find the remainder (mod n):
• 17 ≡ 5 (mod 12), because 17 = 1(12) + 5.
• 25 ≡ 4 (mod 7), because 25 = 3(7) + 4.
• -3 ≡ 9 (mod 12), because -3 + 12 = 9.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. OPERATIONS IN CLOCK ARITHMETIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Clock Addition:
   Add the numbers normally, then divide by the modulus n and take the remainder (on a 12-hour clock, replace 0 with 12).
   Example (12-hour clock): 9 ⊕ 7 = 16 ≡ 4 (mod 12).

2. Clock Subtraction:
   Subtract normally. If the result is negative, add multiples of the modulus n until the result is in the standard range.
   Example (12-hour clock): 3 ⊖ 8 = -5. Add 12: -5 + 12 = 7. So 3 ⊖ 8 = 7 (mod 12).

3. Clock Multiplication:
   Multiply normally, then reduce modulo n by finding the remainder when divided by n.
   Example (mod 7): 5 ⊗ 6 = 30. Since 30 = 4(7) + 2, 5 ⊗ 6 ≡ 2 (mod 7).

4. Modular Reduction Property:
   You can reduce numbers mod n BEFORE or AFTER adding/multiplying:
   If a ≡ a' (mod n) and b ≡ b' (mod n), then:
   • a + b ≡ a' + b' (mod n)
   • a - b ≡ a' - b' (mod n)
   • a × b ≡ a' × b' (mod n)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. APPLICATIONS: DAYS OF THE WEEK & CYCLIC EVENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Days of the week repeat every 7 days, making them a modulo 7 system:
  0 = Sunday, 1 = Monday, 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday, 6 = Saturday.

Worked Example 2: If today is Wednesday (day 3), what day of the week will it be 100 days from now?
Step 1: Divide 100 by 7:
  100 = 14 × 7 + 2, so 100 ≡ 2 (mod 7).
Step 2: Add 2 to Wednesday (day 3):
  3 + 2 = 5 (mod 7).
Step 3: Day 5 corresponds to Friday.

Worked Example 3 (12-Hour Clock): A flight departs at 10:00 AM and lasts 17 hours. What time does it arrive?
  10 + 17 = 27.
  27 = 2(12) + 3, so 27 ≡ 3 (mod 12).
  Since 17 hours is 12 hours (10:00 PM) plus 5 hours, it arrives at 3:00 AM.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Clock arithmetic wraps numbers around a fixed modulus n.
• a ≡ b (mod n) means a and b have the same remainder when divided by n.
• For negative results in subtraction, add multiples of n until you reach {0, 1, ..., n - 1}.
• Days of the week use mod 7; 12-hour clocks use mod 12; 24-hour clocks use mod 24.
`,
  examples: [
    "12-hour clock addition: 8 + 9 = 17 ≡ 5 (mod 12), so 9 hours after 8 o'clock is 5 o'clock.",
    "12-hour clock subtraction: 2 - 7 = -5 ≡ 7 (mod 12) because -5 + 12 = 7.",
    "Modulo 5 multiplication: 4 × 3 = 12 ≡ 2 (mod 5).",
    "Check congruence: Is 43 ≡ 15 (mod 7)? Yes, 43 - 15 = 28, which is divisible by 7.",
    "Calendar problem: If today is Monday (1), 50 days later is 1 + 50 = 51 ≡ 2 (mod 7), which is Tuesday.",
    "24-hour military time: 18:00 + 11 hours = 29 ≡ 5 (mod 24), which is 05:00.",
  ],
};

export default topic;
