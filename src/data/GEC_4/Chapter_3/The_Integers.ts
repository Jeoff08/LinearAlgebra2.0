// filename: the-integers.ts

const topic = {
  id: "the-integers",
  title: "The Integers",
  summary: "Understand the set of integers, number line representation, absolute value, and the rules for adding, subtracting, multiplying, and dividing signed numbers.",
  details: `
Whole numbers allow us to count objects, but they cannot represent temperatures below zero, debts, or elevations below sea level. Extending the whole numbers to include negative numbers gives us the set of integers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE SET OF INTEGERS AND THE NUMBER LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Whole Numbers: W = {0, 1, 2, 3, ...}
• Integers: Z = {..., -4, -3, -2, -1, 0, 1, 2, 3, 4, ...}
  - Positive Integers: {1, 2, 3, ...} (to the right of 0 on the number line)
  - Zero: 0 (neither positive nor negative)
  - Negative Integers: {-1, -2, -3, ...} (to the left of 0 on the number line)

Ordering on the Number Line:
• A number a is less than b (a < b) if a lies to the left of b on the number line.
• A number a is greater than b (a > b) if a lies to the right of b.
  Example: -8 < -3 because -8 is farther to the left than -3.

Opposites (Additive Inverses):
• Two numbers at the same distance from 0 on opposite sides are opposites.
• The opposite of a is -a, and a + (-a) = 0.
• Example: The opposite of 7 is -7; the opposite of -5 is -(-5) = 5.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. ABSOLUTE VALUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The absolute value of an integer a, written |a|, is its distance from 0 on the number line. Distance is always non-negative.
• |a| = a if a ≥ 0
• |a| = -a if a < 0

Examples:
  |6| = 6
  |-6| = 6
  |0| = 0
  -| -9 | = -(9) = -9

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ADDITION AND SUBTRACTION OF INTEGERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Addition Rules:
1. Same Signs: Add their absolute values and keep the common sign.
   Example: (-4) + (-7) = -(4 + 7) = -11
2. Different Signs: Subtract the smaller absolute value from the larger absolute value, and keep the sign of the number with the larger absolute value.
   Example: (-9) + 5 = -(9 - 5) = -4
   Example: 12 + (-7) = +(12 - 7) = 5

Subtraction Rule (Add the Opposite):
To subtract an integer, add its opposite:
  a - b = a + (-b)
Worked Example 1:
  -8 - 5 = -8 + (-5) = -13
  6 - (-4) = 6 + 4 = 10
  -3 - (-10) = -3 + 10 = 7

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. MULTIPLICATION AND DIVISION OF INTEGERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Sign Rules for Multiplication and Division:
• Same Signs → Positive Result:
  (+) × (+) = (+)     and     (-) × (-) = (+)
  (+) ÷ (+) = (+)     and     (-) ÷ (-) = (+)
• Different Signs → Negative Result:
  (+) × (-) = (-)     and     (-) × (+) = (-)
  (+) ÷ (-) = (-)     and     (-) ÷ (+) = (-)

Properties of Zero:
• a × 0 = 0
• 0 ÷ a = 0 (for a ≠ 0)
• a ÷ 0 is UNDEFINED (division by zero is never allowed).

Worked Example 2:
  (-6) × (-8) = 48
  (-7) × 4 = -28
  (-36) ÷ 9 = -4
  (-45) ÷ (-5) = 9

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Integers consist of positive whole numbers, negative whole numbers, and zero.
• Absolute value |a| measures distance from zero and is always ≥ 0.
• Subtracting b is identical to adding -b.
• Multiplying or dividing two numbers with the same sign gives a positive result; different signs give a negative result.
`,
  examples: [
    "Compare -12 and -5: -12 < -5 because -12 is to the left of -5 on the number line.",
    "Evaluate |-15| + |4| - |-3| = 15 + 4 - 3 = 16.",
    "Add: (-14) + 9 = -5 (different signs: 14 - 9 = 5, keep negative sign).",
    "Subtract: -7 - (-12) = -7 + 12 = 5.",
    "Multiply: (-3) × (-4) × (-2) = 12 × (-2) = -24.",
    "Divide: (-72) ÷ (-8) = 9.",
  ],
};

export default topic;
