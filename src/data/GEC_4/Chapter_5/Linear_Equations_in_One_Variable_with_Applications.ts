// filename: linear-equations-in-one-variable-with-applications.ts

const topic = {
  id: "linear-equations-in-one-variable-with-applications",
  title: "Linear Equations in One Variable with Applications",
  summary:
    "Solve linear equations in one variable, classify equations as conditional, identities, or contradictions, and model real-world word problems.",
  details: `
A linear equation in one variable is an equation that can be written in the form ax + b = 0 (with a ≠ 0). Solving it means finding the value(s) of x that make the equation true. Linear equations are the most fundamental type of equation in algebra, and they appear in virtually every branch of mathematics and its applications. They model situations where one quantity changes at a constant rate relative to another distance traveled at a constant speed, cost accumulating at a fixed rate, temperature changing uniformly, and so on. The ability to solve linear equations is therefore one of the most practical skills you can develop: it allows you to find unknown quantities from known information, which is the essence of problem-solving in science, engineering, business, and everyday life. The key insight of this topic is that solving a linear equation is a process of "undoing" operations to isolate the variable. Each operation you apply to both sides of the equation is the inverse of an operation that was originally applied to the variable. By applying the inverses in the reverse order, you can "peel away" the operations one by one until the variable stands alone. This process is called "isolating the variable," and it is the foundation for solving all equations, not just linear ones. This topic covers the general strategy for solving linear equations, the classification of equations into conditional equations, identities, and contradictions, and the application of these skills to real-world word problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. GENERAL STRATEGY FOR SOLVING LINEAR EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Solving a linear equation means finding the value of the variable that makes the equation true. The general strategy is systematic: you simplify both sides of the equation, collect all the variable terms on one side and all the constant terms on the other, and then divide by the coefficient of the variable. Each step is justified by the properties of equality you can add, subtract, multiply, or divide both sides of an equation by the same nonzero quantity without changing the solution. This is the fundamental principle of equation-solving: whatever you do to one side, you must do to the other. The goal is to transform the equation step by step into the form x = [number], which directly gives the solution.

1. Clear fractions or decimals (optional but helpful): Multiply both sides by the LCD (for fractions) or a power of 10 (for decimals).

Fractions and decimals make equations harder to work with, so it is often helpful to clear them as the first step. To clear fractions, multiply every term on both sides of the equation by the least common denominator (LCD) of all the fractions. This eliminates the fractions and leaves you with an equivalent equation with integer coefficients. To clear decimals, multiply every term by a power of 10 that is large enough to eliminate all the decimal places for example, multiply by 100 if the equation has hundredths, or by 1000 if it has thousandths. This step is optional you can solve the equation without clearing fractions but it often reduces the chance of errors and makes the arithmetic easier.

2. Simplify each side separately: Remove parentheses using the distributive property and combine like terms.

Once the fractions or decimals are cleared, the next step is to simplify each side of the equation separately. This means removing parentheses using the distributive property and combining like terms. The distributive property allows you to multiply a factor by each term inside parentheses: a(b + c) = ab + ac. This step is essential because it exposes the individual terms of the equation, making it easier to collect them later. Combining like terms simplifies the equation further by reducing the number of terms on each side. For example, 3(x + 2) - 4 becomes 3x + 6 - 4, which simplifies to 3x + 2. The goal is to get each side into the form ax + b, with as few terms as possible.

3. Collect variable terms on one side and constant terms on the other using the addition/subtraction properties of equality.

After simplifying both sides, the next step is to collect all the variable terms on one side of the equation and all the constant terms on the other side. This is done using the addition and subtraction properties of equality: you can add or subtract the same quantity from both sides of the equation without changing the solution. For example, if the equation is 6x - 7 = 4x - 1, you can subtract 4x from both sides to get 2x - 7 = -1, and then add 7 to both sides to get 2x = 6. The goal is to isolate the variable term on one side and the constant on the other, so that the equation takes the form ax = b.

4. Isolate the variable by dividing or multiplying both sides by the variable's coefficient.

Once the equation is in the form ax = b, the final step is to isolate the variable by dividing both sides by the coefficient a (or multiplying by its reciprocal). This gives x = b/a, which is the solution. For example, if the equation is 2x = 6, divide both sides by 2 to get x = 3. If the coefficient is a fraction, multiply both sides by its reciprocal: if (2/3)x = 4, multiply both sides by 3/2 to get x = 6. This step is the final "undo" operation it removes the coefficient and leaves the variable alone on one side of the equation.

5. Check your solution in the original equation.

The final step is to check your solution by substituting it back into the original equation. This is essential because it catches errors in the solving process if the solution does not make the original equation true, then there is a mistake somewhere. Checking is especially important for word problems, because the solution must also make sense in the context of the problem. For example, if the solution is a negative number of items produced, or a fractional number of people, then something is wrong. The check is a simple but powerful habit that will save you from countless errors and build your confidence in your solutions.

Worked Example 1: Solve 3(2x - 4) + 5 = 4x - 1.
Step 1: Distribute: 6x - 12 + 5 = 4x - 1
Step 2: Combine like terms: 6x - 7 = 4x - 1
Step 3: Subtract 4x from both sides: 2x - 7 = -1
Step 4: Add 7 to both sides: 2x = 6
Step 5: Divide by 2: x = 3.
Check: 3(2(3) - 4) + 5 = 3(2) + 5 = 11;  4(3) - 1 = 11. ✓

This example illustrates the full solving process. First, we distribute the 3 to get 6x - 12 + 5. Then we combine the constants -12 and 5 to get -7, giving 6x - 7. Next, we subtract 4x from both sides to collect the variable terms on the left: 2x - 7 = -1. Then we add 7 to both sides to collect the constants on the right: 2x = 6. Finally, we divide by 2 to isolate x: x = 3. The check confirms that x = 3 makes the original equation true: both sides equal 11. This step-by-step approach is reliable and can be applied to any linear equation.

Worked Example 2 (With Fractions): Solve (x / 3) + (1 / 2) = (5 / 6).
Multiply every term by LCD = 6:
  6(x / 3) + 6(1 / 2) = 6(5 / 6)
  2x + 3 = 5
  2x = 2  →  x = 1.

This example shows the technique of clearing fractions. The least common denominator of 3, 2, and 6 is 6. Multiplying every term by 6 eliminates the fractions: 6(x/3) = 2x, 6(1/2) = 3, and 6(5/6) = 5. The resulting equation, 2x + 3 = 5, has no fractions and is easy to solve. Subtracting 3 from both sides gives 2x = 2, and dividing by 2 gives x = 1. The check: (1/3) + (1/2) = 2/6 + 3/6 = 5/6. ✓ This confirms that x = 1 is correct. Clearing fractions is not required, but it often makes the equation easier to solve and reduces the risk of arithmetic errors.

A common mistake in solving linear equations is to perform an operation on only one side of the equation. Remember: whatever you do to one side, you must do to the other. This is the fundamental rule of equation-solving, and violating it will give you the wrong answer. Another common mistake is to mishandle negative signs, especially when distributing a negative number through parentheses: -(a - b) = -a + b, not -a - b. A third common mistake is to forget to check the solution. Checking catches errors and confirms that the solution is correct, so make it a habit. With practice and careful attention to these details, solving linear equations becomes a straightforward and reliable skill.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. TYPES OF LINEAR EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Not every linear equation has exactly one solution. Depending on the coefficients, a linear equation can have one solution, infinitely many solutions, or no solution at all. Understanding these three cases is essential for interpreting equations correctly and for solving problems where the number of solutions matters.

• Conditional Equation: True for exactly one value of x (e.g., 2x = 10 → x = 5).

A conditional equation is true for some values of the variable and false for others. Most linear equations you encounter are conditional they have exactly one solution. For example, 2x = 10 is true only when x = 5, and false for every other value of x. The term "conditional" reflects the fact that the equation's truth depends on the value of the variable it is true on the condition that x has a particular value. When you solve a linear equation and get a single numerical answer, you have a conditional equation, and the solution set is a single number.

• Identity: Simplifies to a true statement like 5 = 5 or 0 = 0. Solution set: All real numbers (infinitely many solutions).

An identity is an equation that is true for every value of the variable. When you simplify an identity, the variable cancels out and you are left with a true statement like 5 = 5 or 0 = 0. For example, the equation 2(x + 3) = 2x + 6 simplifies to 2x + 6 = 2x + 6, and then to 6 = 6, which is true regardless of x. This means every real number is a solution the solution set is all real numbers. Identities are important because they express algebraic laws and relationships (like the distributive property itself), and they are used in simplifying expressions and proving theorems. Recognizing an identity is easy: if the variable cancels out and you are left with a true statement, the equation is an identity.

• Contradiction (Inconsistent): Simplifies to a false statement like 3 = 7. Solution set: Empty set ∅ (no solution).

A contradiction is an equation that is false for every value of the variable. When you simplify a contradiction, the variable cancels out and you are left with a false statement like 3 = 7 or -1 = 5. For example, the equation 4x - 1 = 4x + 5 simplifies to -1 = 5, which is false regardless of x. This means there is no solution the solution set is the empty set ∅. Contradictions are important because they signal that a problem has no solution, which is a meaningful result in many contexts (for example, two lines that are parallel and never intersect). Recognizing a contradiction is easy: if the variable cancels out and you are left with a false statement, the equation is a contradiction.

The distinction between these three cases is fundamental to understanding equations. A conditional equation has one solution; an identity has infinitely many; a contradiction has none. When solving an equation, you do not know in advance which case you are in you discover it as you simplify. If the variable remains and you can solve for a single value, the equation is conditional. If the variable cancels and you get a true statement, it is an identity. If the variable cancels and you get a false statement, it is a contradiction. This classification is not just an academic exercise it tells you how many solutions to expect and helps you interpret the results in context. In applications, an identity might mean that a relationship holds universally, while a contradiction might mean that a set of conditions is impossible to satisfy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. APPLICATIONS (WORD PROBLEMS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Linear equations are the workhorses of applied mathematics. They model situations where one quantity is related to another by a constant rate of change, and they allow you to find unknown quantities from known information. Word problems are the bridge between abstract equations and real-world situations, and learning to translate words into equations is one of the most valuable skills in algebra.

Five-Step Problem-Solving Strategy:
1. Read and identify what is unknown; assign a variable (e.g., let x = ...).
2. Express other quantities in terms of x.
3. Set up an equation from the problem statement.
4. Solve the equation.
5. Check that the answer makes sense in the context of the problem.

The five-step strategy is a systematic approach to solving word problems. The first step is to read the problem carefully and identify what you are trying to find. Assign a variable to this unknown quantity for example, "let x = the width of the rectangle" or "let p = the original price of the jacket." The second step is to express any other unknown quantities in terms of x, using the relationships described in the problem. For example, if the length is 4 more than twice the width, then length = 2x + 4. The third step is to set up an equation using the information given in the problem this often involves a formula (like perimeter, area, or distance) or a relationship (like "the sum is 72"). The fourth step is to solve the equation using the techniques from the previous sections. The fifth step is to check that the answer makes sense for example, a length cannot be negative, a probability cannot exceed 1, and a time cannot be negative. This final step is essential because it catches errors that are mathematically correct but physically impossible.

Worked Example 3 (Perimeter): The length of a rectangle is 4 meters more than twice its width. If the perimeter is 44 meters, find the dimensions.
  Let w = width. Then length L = 2w + 4.
  Perimeter formula: P = 2L + 2w
  44 = 2(2w + 4) + 2w
  44 = 4w + 8 + 2w
  44 = 6w + 8
  36 = 6w  →  w = 6 meters.
  Length L = 2(6) + 4 = 16 meters.

This example shows the five-step strategy in action. We let w be the width and express the length as 2w + 4. We use the perimeter formula P = 2L + 2w to set up the equation 44 = 2(2w + 4) + 2w. Solving gives w = 6, and then L = 16. The check: the perimeter is 2(16) + 2(6) = 32 + 12 = 44, which matches the given information. ✓ The dimensions are 6 meters by 16 meters, which are reasonable values (both positive and consistent with the description). This example illustrates how a word problem is translated into an equation, solved, and checked the three essential steps of applied problem-solving.

Worked Example 4 (Percent/Discount): A jacket is on sale for 25% off, and the sale price is $60. What was the original price?
  Let p = original price.
  p - 0.25p = 60  →  0.75p = 60  →  p = 60 / 0.75 = $80.

This example shows a percent problem, which is a common type of linear equation application. The sale price is the original price minus 25% of the original price, so the equation is p - 0.25p = 60. Combining like terms gives 0.75p = 60, and dividing by 0.75 gives p = 80. The original price was $80. The check: 25% of $80 is $20, so the sale price is $80 - $20 = $60, which matches the given information. ✓ This example illustrates how percentages are handled in equations: "25% off" means "subtract 0.25 times the original price," and the resulting equation can be solved using the standard techniques.

Word problems can take many forms, but they all follow the same general pattern: identify the unknown, express the relationships, set up an equation, solve, and check. Common types of word problems include:

- Number problems: "The sum of two numbers is 20, and one is 4 more than the other. Find the numbers."
- Age problems: "Maria is 5 years older than Juan. The sum of their ages is 31. How old is each?"
- Geometry problems: "The perimeter of a rectangle is 44 meters, and the length is 4 more than twice the width. Find the dimensions."
- Percent problems: "A jacket is on sale for 25% off, and the sale price is $60. What was the original price?"
- Distance-rate-time problems: "Two trains leave at 60 mph and 40 mph in opposite directions. After how long are they 350 miles apart?"
- Mixture problems: "How many liters of a 20% acid solution must be mixed with 10 liters of a 50% acid solution to get a 30% solution?"

Each of these problem types can be modeled with a linear equation, and the five-step strategy applies to all of them. The more you practice, the more fluent you will become at recognizing the structure of word problems and translating them into equations. This skill is one of the most valuable outcomes of studying algebra, because it applies directly to real-world situations in science, business, engineering, and everyday life.

A common mistake in word problems is to set up the equation incorrectly because of a misunderstanding of the relationships. For example, "5 less than a number" is x - 5, not 5 - x. "Twice the sum of x and 3" is 2(x + 3), not 2x + 3. Carefully translating the words into symbols is essential. Another common mistake is to forget to check the answer in the context of the problem. A mathematically correct answer can be physically impossible (like a negative length), so the check is essential. Finally, some students forget to define the variable clearly, which leads to confusion later. Always write down "let x = ..." before setting up the equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Clear fractions by multiplying every term on both sides by the LCD. This is an optional but often helpful first step that eliminates fractions and makes the equation easier to solve. The same technique works for decimals multiply by a power of 10 to eliminate the decimal places.

• Always perform the same operation to both sides to maintain equality. This is the fundamental principle of equation-solving. Whatever you do to one side, you must do to the other. Violating this rule will give you the wrong answer.

• If variables cancel leaving a true statement → infinitely many solutions; false statement → no solution. This is how you distinguish identities from contradictions. An identity is true for all values of the variable; a contradiction is true for none. Recognizing these cases is important for interpreting equations correctly.

• The five-step strategy for word problems: identify the unknown, express other quantities, set up the equation, solve, and check. This systematic approach works for all types of word problems, from number problems to mixture problems. Following it carefully will help you avoid common mistakes and arrive at correct answers.

• Check your solution in the original equation. This is the single most important habit in equation-solving. It catches errors, confirms that the solution is correct, and (for word problems) ensures that the answer makes sense in context.

• Linear equations model constant-rate relationships. They appear in distance-rate-time problems, percent problems, geometry problems, age problems, and countless other applications. Mastering them is essential for further study in algebra and for solving real-world problems.

• Understanding the three types of linear equations (conditional, identity, contradiction) is essential for interpreting results. A conditional equation has one solution; an identity has infinitely many; a contradiction has none. This classification tells you how many solutions to expect and helps you interpret the results in context.

• Practice is the key to mastery. Solving linear equations is a skill that improves with repetition. Start with simple equations and gradually work up to more complex ones. Practice word problems of various types, and always check your work. With enough practice, solving linear equations becomes second nature.
`,
  examples: [
    "Solve 5x - 9 = 2x + 12: 3x = 21 → x = 7.",
    "Solve 2(x + 3) = 2x + 6: 2x + 6 = 2x + 6 → 6 = 6 (Identity: all real numbers).",
    "Solve 4x - 1 = 4x + 5: -1 = 5 (Contradiction: no solution).",
    "Consecutive integers: Three consecutive integers sum to 72. x + (x+1) + (x+2) = 72 → 3x + 3 = 72 → x = 23 (23, 24, 25).",
    "Age problem: Maria is 5 years older than Juan. Sum of ages is 31. j + (j + 5) = 31 → j = 13, Maria = 18.",
    "Distance = Rate × Time: Two trains leave at 60 mph and 40 mph in opposite directions. Distance is 350 mi after 60t + 40t = 350 → t = 3.5 hours.",
  ],
};

export default topic;