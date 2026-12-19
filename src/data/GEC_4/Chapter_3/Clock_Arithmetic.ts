// filename: clock-arithmetic.ts

const topic = {
  id: "clock-arithmetic",
  title: "Clock Arithmetic",
  summary:
    "Perform addition, subtraction, and multiplication in modular (clock) arithmetic systems and apply congruences to calendar and cyclic problems.",
  details: `
When you look at a standard 12-hour clock, 3 hours after 10 o'clock is not 13 o'clock it wraps around to 1 o'clock. This "wrap-around" arithmetic is called clock arithmetic or modular arithmetic, a foundational concept in number theory, cryptography, and computer science. The idea is simple but profound: instead of working on an infinite number line, we work on a circle, where numbers eventually "wrap around" back to the beginning. This kind of arithmetic appears everywhere in daily life in telling time, in scheduling days of the week, in reading calendars, and even in the way computers store and process data. Modular arithmetic is also the foundation of modern cryptography, including the RSA algorithm that secures online transactions, and it is used in checksums, hash functions, and error-correcting codes. Understanding clock arithmetic gives you a window into a whole branch of mathematics that studies cycles, remainders, and repeating patterns.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MODULAR ARITHMETIC AND CONGRUENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In a 12-hour clock system (modulo 12), numbers wrap around after 12 (or 0).
More generally, for a positive integer n (called the modulus):

• Modulo n (mod n): Two integers a and b are congruent modulo n, written:
    a ≡ b (mod n)
  if and only if (a - b) is divisible by n (equivalently, a and b leave the same remainder when divided by n).

The symbol ≡ is read as "is congruent to," and it behaves much like an equals sign in modular arithmetic. The key idea is that two numbers are congruent mod n if they differ by a multiple of n. For example, 17 and 5 are congruent mod 12 because 17 - 5 = 12, which is divisible by 12. Similarly, 25 and 4 are congruent mod 7 because 25 - 4 = 21, which is divisible by 7. And -3 and 9 are congruent mod 12 because -3 - 9 = -12, which is divisible by 12. This definition is symmetric: if a ≡ b (mod n), then b ≡ a (mod n). It is also transitive: if a ≡ b (mod n) and b ≡ c (mod n), then a ≡ c (mod n). These properties make congruence a true equivalence relation, which is why it behaves so much like equality.

The "same remainder" interpretation is often the most intuitive. When you divide an integer a by n, you get a quotient q and a remainder r, where 0 ≤ r < n. The remainder r is unique, and it is the standard representative of the congruence class of a modulo n. For example, 17 divided by 12 gives quotient 1 and remainder 5, so 17 ≡ 5 (mod 12). The remainder 5 is the "clock value" of 17 on a 12-hour clock. Every integer has exactly one remainder mod n, so every congruence class has exactly one representative in the standard range {0, 1, 2, ..., n - 1}. This is why modular arithmetic is sometimes called "remainder arithmetic" you are always working with remainders.

• Standard Residues (Clock Values):
  - On a standard 12-hour clock: {1, 2, 3, ..., 11, 12} (where 12 acts like 0).
  - In formal mod n arithmetic: {0, 1, 2, ..., n - 1}.

The choice of standard residues is a convention. On a 12-hour clock, we use 1 through 12, with 12 acting as the "zero" position (the top of the clock). In formal modular arithmetic, we use 0 through n - 1, with 0 as the standard representative. Both conventions describe the same underlying mathematics they are just different ways of labeling the positions on the circle. When you are solving a problem about clocks, use the clock convention (1–12). When you are doing formal modular arithmetic, use the standard residues (0 to n - 1). Be consistent, and be aware of which convention you are using, because mixing them can lead to errors.

The connection between congruence and remainders is the key to all of modular arithmetic. Every integer can be written in the form a = qn + r, where q is the quotient, r is the remainder, and 0 ≤ r < n. This is called the Division Algorithm, and it is the foundation of modular arithmetic. The remainder r is the "residue" of a modulo n, and it is the value that appears on the clock face. When you do arithmetic mod n, you are really doing arithmetic with these residues.

Worked Example 1: Find the remainder (mod n):
• 17 ≡ 5 (mod 12), because 17 = 1(12) + 5.
• 25 ≡ 4 (mod 7), because 25 = 3(7) + 4.
• -3 ≡ 9 (mod 12), because -3 + 12 = 9.

These examples show the three typical cases: a number larger than the modulus, a number larger than the modulus with a different remainder, and a negative number. For negative numbers, the rule is to add multiples of the modulus until the result is in the standard range. For -3 mod 12, adding 12 once gives 9, which is in the range {0, 1, ..., 11}. So -3 ≡ 9 (mod 12). This is consistent with the clock interpretation: 3 hours before 12 o'clock is 9 o'clock. On a clock, going backward 3 hours from 12 lands you on 9, so -3 and 9 represent the same position. This is why negative numbers "wrap around" to positive values in modular arithmetic.

A subtle point: the remainder is always non-negative and strictly less than the modulus. When you compute a mod n, you should always reduce to the standard range. For example, if you get -5 as a result, you add 12 to get 7, because -5 is not in the standard range but 7 is. This is not just a convention it is essential for the arithmetic to be well-defined. Every congruence class has exactly one standard representative, so reducing to the standard range ensures that each class is represented by a unique number.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. OPERATIONS IN CLOCK ARITHMETIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Once you understand congruence, you can perform arithmetic operations modulo n. The basic idea is to perform the operation as usual (with ordinary integers) and then reduce the result modulo n. This works for addition, subtraction, and multiplication. Division is more complicated and is not always possible, so we will focus on the three basic operations.

1. Clock Addition:
   Add the numbers normally, then divide by the modulus n and take the remainder (on a 12-hour clock, replace 0 with 12).
   Example (12-hour clock): 9 ⊕ 7 = 16 ≡ 4 (mod 12).

The symbol ⊕ is sometimes used to emphasize that the addition is being done modulo n, but it is often written simply as + with the understanding that the result is taken mod n. The procedure is straightforward: add the two numbers as you normally would, then subtract multiples of n until the result is in the standard range. In the example, 9 + 7 = 16, and 16 - 12 = 4, so 9 ⊕ 7 = 4 on a 12-hour clock. This matches the clock interpretation: 7 hours after 9 o'clock is 4 o'clock. The addition "wraps around" the clock face, passing 12 and continuing to 4.

2. Clock Subtraction:
   Subtract normally. If the result is negative, add multiples of the modulus n until the result is in the standard range.
   Example (12-hour clock): 3 ⊖ 8 = -5. Add 12: -5 + 12 = 7. So 3 ⊖ 8 = 7 (mod 12).

Subtraction is just addition with a negative number, but the "wrap-around" can be confusing. The safest procedure is to subtract normally, and if the result is negative, add the modulus until it is non-negative. In the example, 3 - 8 = -5, and -5 + 12 = 7, so the result is 7. This matches the clock interpretation: 8 hours before 3 o'clock is 7 o'clock (going backward from 3, you pass 12 and land on 7). The subtraction "wraps around" the clock face in the opposite direction.

3. Clock Multiplication:
   Multiply normally, then reduce modulo n by finding the remainder when divided by n.
   Example (mod 7): 5 ⊗ 6 = 30. Since 30 = 4(7) + 2, 5 ⊗ 6 ≡ 2 (mod 7).

Multiplication works the same way: multiply the numbers, then reduce mod n. In the example, 5 × 6 = 30, and 30 divided by 7 gives quotient 4 and remainder 2, so the result is 2. The symbol ⊗ is sometimes used for modular multiplication, but again, it is often written simply as × with the understanding that the result is taken mod n. The procedure is always the same: perform the operation, then reduce.

4. Modular Reduction Property:
   You can reduce numbers mod n BEFORE or AFTER adding/multiplying:
   If a ≡ a' (mod n) and b ≡ b' (mod n), then:
   • a + b ≡ a' + b' (mod n)
   • a - b ≡ a' - b' (mod n)
   • a × b ≡ a' × b' (mod n)

This property is one of the most useful features of modular arithmetic. It says that if you replace a number with a congruent number, the result of an addition, subtraction, or multiplication remains congruent. This means you can reduce intermediate results at any point, which is often a huge simplification. For example, if you want to compute 17 × 25 (mod 12), you can first reduce 17 to 5 and 25 to 1, then multiply to get 5 × 1 = 5. The result is the same as if you had computed 17 × 25 = 425 and then reduced: 425 = 35 × 12 + 5, so 425 ≡ 5 (mod 12). Reducing early saves time and reduces the risk of arithmetic errors, especially when the numbers are large.

This property is the reason modular arithmetic is so useful in computer science. When you are working with large numbers in a computer, you can reduce modulo n at each step to keep the numbers small and avoid overflow. This is how cryptography algorithms like RSA work: they perform many multiplications with large numbers, reducing modulo n at each step to keep the numbers manageable. Without the modular reduction property, these algorithms would be impractical.

It is important to note that division is NOT always allowed in modular arithmetic. For example, in mod 12, you cannot divide by 2 in the usual sense because 2 has no multiplicative inverse mod 12. (There is no integer x such that 2x ≡ 1 (mod 12).) Division is only possible when the divisor is coprime to the modulus, meaning it shares no common factors with n. This is why modular arithmetic is sometimes more subtle than ordinary arithmetic not every operation is always defined. For the purposes of this topic, we focus on addition, subtraction, and multiplication, which are always defined.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. APPLICATIONS: DAYS OF THE WEEK & CYCLIC EVENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Days of the week repeat every 7 days, making them a modulo 7 system:
  0 = Sunday, 1 = Monday, 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday, 6 = Saturday.

The days of the week are a perfect everyday example of modular arithmetic. There are 7 days in a week, and after Saturday, the cycle repeats with Sunday. This is exactly a modulo 7 system, where the "numbers" are the days of the week. To find the day of the week after a certain number of days, you just add that number to the current day modulo 7. The labeling convention (0 = Sunday, etc.) is arbitrary but convenient it gives each day a numerical value that you can use in calculations.

Worked Example 2: If today is Wednesday (day 3), what day of the week will it be 100 days from now?
Step 1: Divide 100 by 7:
  100 = 14 × 7 + 2, so 100 ≡ 2 (mod 7).
Step 2: Add 2 to Wednesday (day 3):
  3 + 2 = 5 (mod 7).
Step 3: Day 5 corresponds to Friday.

This example shows how modular arithmetic simplifies a problem that would otherwise require counting 100 days one by one. Instead of counting, you divide 100 by 7 to find the remainder, which tells you how many extra days beyond a whole number of weeks. Since 100 = 14 full weeks plus 2 extra days, the day of the week advances by 2. Starting from Wednesday (day 3), adding 2 gives day 5, which is Friday. The 14 full weeks are irrelevant because they bring you back to the same day of the week. This is the power of modular arithmetic: it lets you ignore the "full cycles" and focus only on the remainder.

Worked Example 3 (12-Hour Clock): A flight departs at 10:00 AM and lasts 17 hours. What time does it arrive?
  10 + 17 = 27.
  27 = 2(12) + 3, so 27 ≡ 3 (mod 12).
  Since 17 hours is 12 hours (10:00 PM) plus 5 hours, it arrives at 3:00 AM.

This example shows the same principle applied to time. The flight lasts 17 hours, which is 12 hours plus 5 hours. The 12 hours bring you around the clock exactly once, from 10:00 AM to 10:00 PM, and the remaining 5 hours bring you to 3:00 AM. In modular arithmetic, 10 + 17 = 27 ≡ 3 (mod 12), so the arrival time is 3:00. The calculation automatically handles the AM/PM transition and the wrap-around at 12, which is why modular arithmetic is so convenient for time problems.

These two examples illustrate the general pattern for solving cyclic problems:
1. Identify the modulus (7 for days of the week, 12 for a 12-hour clock, 24 for a 24-hour clock, etc.).
2. Reduce the elapsed time modulo the modulus.
3. Add the reduced time to the starting point (or subtract, for past events).
4. Reduce the result to the standard range.
5. Interpret the result in the original context.

This procedure works for any cyclic problem, whether it is days of the week, hours on a clock, months of the year, or any other repeating cycle. The key is to identify the modulus and then use modular arithmetic to "wrap around" the cycle. Once you are comfortable with this procedure, you can solve a wide range of practical problems quickly and accurately.

Other applications of modular arithmetic include:
- Calendars: Months repeat every 12 months, so month calculations are mod 12. Leap years follow a more complex cycle (mod 4, with exceptions mod 100 and mod 400).
- Music: Notes repeat every octave (12 semitones), so transposition is modular arithmetic mod 12.
- Computer science: Hash functions, checksums, and cryptography all rely heavily on modular arithmetic.
- Scheduling: Recurring events (weekly meetings, monthly bills) are naturally modeled with modular arithmetic.
- Number theory: Modular arithmetic is the foundation for studying prime numbers, divisibility, and Diophantine equations.

The unifying theme is that modular arithmetic provides a mathematical framework for reasoning about cycles and repetitions. Whenever a process repeats after a fixed period, modular arithmetic gives you the tools to predict when things will happen without having to simulate the entire process step by step.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Clock arithmetic wraps numbers around a fixed modulus n. The numbers form a cycle, and after reaching the modulus, they start over at 0 (or 1 on a clock). This is the fundamental idea behind all of modular arithmetic.

• a ≡ b (mod n) means a and b have the same remainder when divided by n. This is equivalent to saying that a - b is divisible by n. Congruence behaves like equality: it is symmetric, transitive, and reflexive.

• For negative results in subtraction, add multiples of n until you reach {0, 1, ..., n - 1}. The standard range ensures that every congruence class has a unique representative. Never leave a result outside the standard range always reduce it.

• Days of the week use mod 7; 12-hour clocks use mod 12; 24-hour clocks use mod 24. Identifying the correct modulus is the first step in solving any cyclic problem.

• The modular reduction property says you can reduce numbers before or after adding, subtracting, or multiplying. This is a powerful simplification tool, especially for large numbers. It is the reason modular arithmetic is efficient in computer science.

• Division is not always possible in modular arithmetic. You can only divide by a number that is coprime to the modulus. This is why modular arithmetic is sometimes more subtle than ordinary arithmetic.

• Modular arithmetic is used in cryptography (RSA, Diffie-Hellman), computer science (hashing, checksums, error correction), number theory (divisibility, primes), and everyday life (clocks, calendars, schedules). It is one of the most widely applied branches of mathematics.

• The procedure for cyclic problems: identify the modulus, reduce the elapsed time mod n, add to the starting point, reduce, and interpret. This procedure works for any repeating cycle and is the key to solving practical problems efficiently.

• The connection between congruence and remainders is the foundation of modular arithmetic. Every integer has exactly one remainder mod n, and this remainder is the "clock value" of the integer. Understanding this connection is essential for mastering the topic.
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