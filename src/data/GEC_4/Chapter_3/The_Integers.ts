// filename: the-integers.ts

const topic = {
  id: "the-integers",
  title: "The Integers",
  summary:
    "Understand the set of integers, number line representation, absolute value, and the rules for adding, subtracting, multiplying, and dividing signed numbers.",
  details: `
Whole numbers allow us to count objects, but they cannot represent temperatures below zero, debts, or elevations below sea level. Extending the whole numbers to include negative numbers gives us the set of integers. The integers are one of the most important number systems in mathematics they are the first number system that is closed under subtraction, meaning that you can always subtract one integer from another and get another integer. This closure property makes the integers the natural setting for solving equations like x + 5 = 3, which has no solution in the whole numbers but has the solution x = -2 in the integers. The integers are used everywhere: in banking (deposits and withdrawals), in meteorology (temperatures above and below zero), in geography (elevations above and below sea level), in physics (positive and negative charges), and in computer science (signed integer representations). Understanding the integers their representation on the number line, their absolute values, and the rules for arithmetic with signed numbers is essential for algebra, number theory, and virtually every branch of mathematics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE SET OF INTEGERS AND THE NUMBER LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Whole Numbers: W = {0, 1, 2, 3, ...}
• Integers: Z = {..., -4, -3, -2, -1, 0, 1, 2, 3, 4, ...}
  - Positive Integers: {1, 2, 3, ...} (to the right of 0 on the number line)
  - Zero: 0 (neither positive nor negative)
  - Negative Integers: {-1, -2, -3, ...} (to the left of 0 on the number line)

The integers extend the whole numbers by adding the negatives of the natural numbers. This extension is motivated by the need to represent quantities that can go below zero temperatures below freezing, bank balances after withdrawals, elevations below sea level, and so on. The set of integers is denoted by the symbol Z, which comes from the German word "Zahlen" (meaning "numbers"). The integers include zero, which is neither positive nor negative it is the neutral element that separates the positive integers from the negative integers.

The number line is a visual representation of the integers (and, more generally, of all real numbers). It is a horizontal line with zero in the middle, positive numbers to the right, and negative numbers to the left. Each integer corresponds to a point on the line, and the distance between consecutive integers is always the same. The number line is one of the most important tools in mathematics because it turns abstract numerical relationships into visual ones. For example, you can see at a glance that -8 is less than -3 because -8 is farther to the left on the number line. This visual intuition is invaluable for understanding inequalities and for performing arithmetic with signed numbers.

Ordering on the Number Line:
• A number a is less than b (a < b) if a lies to the left of b on the number line.
• A number a is greater than b (a > b) if a lies to the right of b.
  Example: -8 < -3 because -8 is farther to the left than -3.

The ordering of integers on the number line is intuitive once you understand the layout. The further to the right a number is, the greater it is. This means that positive numbers are greater than zero, and negative numbers are less than zero. It also means that among negative numbers, the one with the larger absolute value is actually smaller for example, -8 is less than -3 because -8 is farther to the left. This is a common source of confusion for students who are used to positive numbers, where "larger" usually means "farther to the right." With negative numbers, the direction reverses: the more negative a number is, the smaller it is. The number line makes this reversal visually obvious, which is why it is such a valuable tool for teaching and understanding integers.

Opposites (Additive Inverses):
• Two numbers at the same distance from 0 on opposite sides are opposites.
• The opposite of a is -a, and a + (-a) = 0.
• Example: The opposite of 7 is -7; the opposite of -5 is -(-5) = 5.

The concept of opposites is fundamental to the integers. Every integer has an opposite a number that is the same distance from zero but on the opposite side of the number line. The opposite of a is written -a, and the defining property is that a + (-a) = 0. This property is called the additive inverse property, and it is one of the key axioms of the integers. The opposite of a positive number is negative, and the opposite of a negative number is positive. The opposite of zero is zero (since 0 + 0 = 0). The concept of opposites is what allows subtraction to be defined in terms of addition: subtracting a number is the same as adding its opposite. This equivalence is the foundation for all arithmetic with signed numbers, and it is one of the reasons the integers are such a powerful number system.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. ABSOLUTE VALUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The absolute value of an integer a, written |a|, is its distance from 0 on the number line. Distance is always non-negative.
• |a| = a if a ≥ 0
• |a| = -a if a < 0

The absolute value is a measure of magnitude without regard to sign. It tells you how far a number is from zero, regardless of whether the number is positive or negative. For example, both 6 and -6 are 6 units away from zero, so |6| = 6 and |-6| = 6. The absolute value is always non-negative because distance cannot be negative you cannot be a negative distance away from something. This is why the definition uses two cases: if a is already non-negative, its absolute value is just a; if a is negative, its absolute value is -a (which is positive, since a is negative). The absolute value function "strips away" the sign and leaves only the magnitude.

Examples:
  |6| = 6
  |-6| = 6
  |0| = 0
  -| -9 | = -(9) = -9

The last example, -| -9 |, is worth examining carefully. The absolute value of -9 is 9, so -| -9 | = -(9) = -9. This shows that the negative sign outside the absolute value bars is not affected by the absolute value it applies after the absolute value is computed. This is a common source of confusion: the absolute value only affects what is inside the bars, not what is outside. So -| -9 | is -9, not 9. Understanding this distinction is important for evaluating expressions that combine absolute values with other operations.

The absolute value has many important properties and applications. It is used to define distance between numbers (the distance between a and b is |a - b|), to measure error or deviation (the absolute error of a measurement is the absolute value of the difference between the measured value and the true value), and to define the magnitude of a number in many mathematical contexts. In algebra, absolute value equations and inequalities are a standard topic. In calculus, the absolute value function is used to define limits and continuity. In complex analysis, the absolute value (or modulus) of a complex number is its distance from the origin in the complex plane. The concept of absolute value is therefore one of the most widely used ideas in mathematics, and it all starts with the simple idea of distance from zero on the number line.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ADDITION AND SUBTRACTION OF INTEGERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Addition Rules:
1. Same Signs: Add their absolute values and keep the common sign.
   Example: (-4) + (-7) = -(4 + 7) = -11
2. Different Signs: Subtract the smaller absolute value from the larger absolute value, and keep the sign of the number with the larger absolute value.
   Example: (-9) + 5 = -(9 - 5) = -4
   Example: 12 + (-7) = +(12 - 7) = 5

The rules for adding integers may seem complicated at first, but they follow a simple logic. When two numbers have the same sign, they are "pulling in the same direction," so you add their magnitudes and keep the common sign. For example, if you have a debt of $4 and then incur another debt of $7, your total debt is $11, so (-4) + (-7) = -11. When two numbers have different signs, they are "pulling in opposite directions," so you subtract the smaller magnitude from the larger one and keep the sign of the larger magnitude. For example, if you have $12 and then spend $7, you have $5 left, so 12 + (-7) = 5. If you have a debt of $9 and then earn $5, you still have a debt of $4, so (-9) + 5 = -4. These rules are intuitive once you think of positive numbers as "gains" and negative numbers as "losses" the sign of the result tells you whether the net effect is a gain or a loss.

Subtraction Rule (Add the Opposite):
To subtract an integer, add its opposite:
  a - b = a + (-b)

The subtraction rule is one of the most important ideas in arithmetic with integers. It says that subtracting a number is the same as adding its opposite. This equivalence is what allows you to turn every subtraction problem into an addition problem, which means you only need to know the addition rules to handle both operations. For example, to compute 5 - 8, you rewrite it as 5 + (-8), which is -3. To compute -3 - (-10), you rewrite it as -3 + 10, which is 7. This rule is sometimes called "adding the opposite" or "keep-change-change" keep the first number, change the subtraction to addition, and change the second number to its opposite. The rule works for every subtraction problem, no matter what the signs are, and it is the key to mastering integer arithmetic.

Worked Example 1:
  -8 - 5 = -8 + (-5) = -13
  6 - (-4) = 6 + 4 = 10
  -3 - (-10) = -3 + 10 = 7

These examples show the subtraction rule in action. In the first example, -8 - 5 becomes -8 + (-5), which is -13. In the second example, 6 - (-4) becomes 6 + 4, which is 10. Notice that subtracting a negative number is the same as adding a positive number this is a direct consequence of the rule. In the third example, -3 - (-10) becomes -3 + 10, which is 7. These examples illustrate the power of the subtraction rule: every subtraction problem can be turned into an addition problem, and the addition rules can then be applied. This is why the subtraction rule is sometimes called the "universal key" to integer arithmetic it unlocks every subtraction problem and reduces it to a familiar addition problem.

A common mistake is to forget to change both the operation and the sign of the second number. For example, in -8 - 5, some students write -8 + 5 instead of -8 + (-5). This gives -3 instead of the correct -13. The rule is "keep-change-change": keep the first number, change the subtraction to addition, and change the second number to its opposite. Both changes are necessary if you change only one, you will get the wrong answer. Practicing this rule until it becomes automatic is the key to mastering integer subtraction.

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

The sign rules for multiplication and division are simpler than the rules for addition and subtraction. The key idea is that the product or quotient of two numbers with the same sign is positive, and the product or quotient of two numbers with different signs is negative. This can be summarized as "same signs give positive, different signs give negative." The rules are the same for multiplication and division, which is one of the reasons these two operations are often treated together. The logic behind the rules is that multiplying or dividing by a negative number "flips" the sign of the result. So one negative flips a positive to negative, two negatives flip it back to positive, three negatives flip it to negative, and so on. This is why an even number of negative factors gives a positive result, and an odd number gives a negative result.

The sign rules are easy to remember if you think of negative signs as "flips." Multiplying by a positive number does not flip the sign; multiplying by a negative number flips the sign. So (+) × (+) is positive (no flips), (+) × (-) is negative (one flip), (-) × (+) is negative (one flip), and (-) × (-) is positive (two flips, which cancel). The same logic applies to division, because division is just multiplication by the reciprocal. This "flip" interpretation is intuitive and helps you remember the rules without having to memorize them separately.

Properties of Zero:
• a × 0 = 0
• 0 ÷ a = 0 (for a ≠ 0)
• a ÷ 0 is UNDEFINED (division by zero is never allowed).

The properties of zero in multiplication and division are special cases that require their own rules. Multiplying any number by zero gives zero this is a fundamental property of zero, and it follows from the definition of multiplication as repeated addition. Dividing zero by any nonzero number gives zero, because zero divided into any number of parts is still zero. But dividing any number by zero is undefined there is no number that, when multiplied by zero, gives the original number. (For example, if 6 ÷ 0 = x, then x × 0 = 6, but x × 0 = 0 for any x, so there is no solution.) Division by zero is one of the few operations in arithmetic that is truly undefined, and it is important to recognize it and avoid it in calculations. Expressions like 1/0 or 5 ÷ 0 do not have a value in the real number system, and attempting to evaluate them leads to contradictions. This is why the denominator of a fraction can never be zero, and why division by zero is a common source of errors in algebra.

Worked Example 2:
  (-6) × (-8) = 48
  (-7) × 4 = -28
  (-36) ÷ 9 = -4
  (-45) ÷ (-5) = 9

These examples show the sign rules in action. In the first example, both factors are negative, so the product is positive: (-6) × (-8) = 48. In the second example, one factor is negative and the other is positive, so the product is negative: (-7) × 4 = -28. In the third example, the dividend is negative and the divisor is positive, so the quotient is negative: (-36) ÷ 9 = -4. In the fourth example, both the dividend and the divisor are negative, so the quotient is positive: (-45) ÷ (-5) = 9. These examples illustrate the "same signs give positive, different signs give negative" rule, which is the key to multiplication and division of integers.

When multiplying or dividing more than two integers, you can determine the sign of the result by counting the number of negative factors. If there is an even number of negative factors, the result is positive; if there is an odd number, the result is negative. For example, (-3) × (-4) × (-2) has three negative factors, so the result is negative: (-3) × (-4) = 12, then 12 × (-2) = -24. This "counting negatives" technique is a useful shortcut for evaluating products and quotients with many factors, and it follows directly from the sign rules for two numbers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Integers consist of positive whole numbers, negative whole numbers, and zero. The integers are denoted by Z and include all the whole numbers and their negatives. They are the first number system that is closed under subtraction, which makes them the natural setting for solving many equations.

• Absolute value |a| measures distance from zero and is always ≥ 0. The absolute value strips away the sign and leaves only the magnitude. It is used to define distance, error, and magnitude in many mathematical contexts.

• Subtracting b is identical to adding -b. This "add the opposite" rule is the key to integer subtraction it turns every subtraction problem into an addition problem, which can then be solved using the addition rules.

• Multiplying or dividing two numbers with the same sign gives a positive result; different signs give a negative result. This is the "same signs positive, different signs negative" rule. For more than two numbers, count the negatives: even → positive, odd → negative.

• The number line is a visual tool for understanding integers. It shows the ordering of integers (left to right), the concept of opposites (same distance from zero), and the effect of addition and subtraction (moving right for addition, left for subtraction).

• Zero is neither positive nor negative, and it has special properties in multiplication and division. Multiplying by zero gives zero; dividing zero by a nonzero number gives zero; dividing by zero is undefined.

• The concept of opposites (additive inverses) is fundamental to the integers. Every integer a has an opposite -a such that a + (-a) = 0. This property is what allows subtraction to be defined in terms of addition, and it is one of the key axioms of the integers.

• Integers are used throughout mathematics and its applications in banking, meteorology, geography, physics, computer science, and countless other fields. They are the foundation for algebra and number theory, and mastering their properties is essential for further study in mathematics.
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