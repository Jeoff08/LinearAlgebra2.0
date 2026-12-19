// filename: linear-inequalities-in-one-variable-with-applications.ts

const topic = {
  id: "linear-inequalities-in-one-variable-with-applications",
  title: "Linear Inequalities in One Variable with Applications",
  summary:
    "Solve linear and compound inequalities, express solutions using interval notation and number line graphs, and model real-world constraints.",
  details: `
While equations express exact equality (=), many real-world situations involve limits, budgets, or minimum requirements such as "at most $50" or "at least 75%." These are modeled using linear inequalities. Inequalities are one of the most practical topics in algebra because they describe the constraints and boundaries that govern everyday life: speed limits, budgets, minimum requirements, maximum capacities, temperature ranges, and quality-control thresholds. An equation tells you exactly where something is; an inequality tells you where it can be, which is often more useful. For example, a budget of "at most $500" is an inequality, a test requirement of "at least 85%" is an inequality, and a safe temperature range of "between 60°F and 80°F" is a compound inequality. Learning to solve and graph linear inequalities gives you the tools to model these constraints mathematically, solve for the allowed values, and communicate the results clearly using interval notation. This topic covers the inequality symbols and interval notation, the crucial sign-flip rule for negative multipliers, the solution of compound (three-part) inequalities, and the application of these skills to real-world constraint problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. INEQUALITY SYMBOLS AND INTERVAL NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inequalities use four main symbols to describe the relationship between two quantities. Each symbol has a precise meaning, and each corresponds to a specific notation on the number line and in interval notation. Mastering these symbols and their notations is the first step toward working with inequalities.

• <  (less than): strict; open circle ○ on number line; parenthesis ( or ) in interval notation.
• >  (greater than): strict; open circle ○; parenthesis ( or ).
• ≤  (less than or equal to): inclusive; closed circle ●; bracket [ or ].
• ≥  (greater than or equal to): inclusive; closed circle ●; bracket [ or ].

The distinction between strict (<, >) and inclusive (≤, ≥) inequalities is crucial. A strict inequality excludes the boundary value x > 3 means x can be any number greater than 3, but not 3 itself. An inclusive inequality includes the boundary value x ≥ 3 means x can be 3 or any number greater than 3. On a number line, strict inequalities are shown with an open circle (○), which indicates that the endpoint is not part of the solution, while inclusive inequalities are shown with a closed circle (●), which indicates that the endpoint is part of the solution. In interval notation, strict inequalities use parentheses (which visually resemble the open circle), and inclusive inequalities use brackets (which visually resemble the closed circle). This correspondence between the symbols, the circles, and the brackets is deliberate it helps you remember which notation to use.

• Infinity (-∞ and ∞) ALWAYS use parentheses, never brackets.

The symbols -∞ and ∞ (negative infinity and infinity) are not numbers they are concepts that represent unboundedness. Since infinity is not a real number, it cannot be included in a solution set, so it is always paired with a parenthesis, never a bracket. For example, the interval (3, ∞) means all real numbers greater than 3, extending indefinitely to the right. The parenthesis at ∞ indicates that infinity is not included (which is always true, since infinity is not a number). The parenthesis at 3 indicates that 3 is not included (since the inequality is strict). Similarly, (-∞, -2] means all real numbers less than or equal to -2, extending indefinitely to the left. The bracket at -2 indicates that -2 is included (since the inequality is inclusive), and the parenthesis at -∞ indicates that negative infinity is not included. This convention is universal in mathematics, so it is worth remembering.

Examples:
• x > 3   →  (3, ∞)
• x ≤ -2  →  (-∞, -2]
• -1 ≤ x < 5  →  [-1, 5)

These examples illustrate the three main types of intervals. The first is an unbounded interval extending to the right: x > 3 is all numbers greater than 3, written as (3, ∞). The second is an unbounded interval extending to the left: x ≤ -2 is all numbers less than or equal to -2, written as (-∞, -2]. The third is a bounded interval: -1 ≤ x < 5 is all numbers between -1 and 5, including -1 but not 5, written as [-1, 5). Notice the bracket at -1 (included) and the parenthesis at 5 (not included). This mixed notation is common in compound inequalities, where one endpoint is included and the other is not.

Interval notation is a compact and precise way to express the solution set of an inequality. It is widely used in algebra, calculus, and higher mathematics, so it is worth mastering. The notation is always written with the smaller number (or -∞) on the left and the larger number (or ∞) on the right, just as the number line goes from left to right. The type of bracket (parenthesis or bracket) at each endpoint indicates whether that endpoint is included or excluded. Reading interval notation correctly is essential for interpreting solutions and for communicating them to others.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SOLVING LINEAR INEQUALITIES (THE SIGN-FLIP RULE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Solving a linear inequality follows the same steps as solving a linear equation, with ONE crucial exception:

THE GOLDEN RULE OF INEQUALITIES:
When you multiply or divide both sides of an inequality by a NEGATIVE number, you MUST REVERSE (flip) the inequality sign!
  Example: If -3x < 12, dividing by -3 gives x > -4.

The sign-flip rule is the single most important difference between solving equations and solving inequalities, and it is also the most common source of errors. The reason for the rule is that multiplying or dividing by a negative number reverses the order of the numbers on the number line. For example, 2 < 5 is true, but if you multiply both sides by -1, you get -2 and -5, and -2 > -5, so the inequality must be reversed to remain true. In general, if a < b and c < 0, then ac > bc. This is a fundamental property of inequalities, and it is why the sign must be flipped whenever you multiply or divide by a negative number.

The sign-flip rule applies only to multiplication and division by a negative number. Adding or subtracting a negative number does not require flipping the sign. For example, if x < 5, then x - 3 < 2 is still true subtracting 3 from both sides does not reverse the inequality. Similarly, if x > -2, then x + 4 > 2 is still true adding 4 to both sides does not reverse the inequality. The rule is specific to multiplication and division by negative numbers, so you need to be careful to identify when the rule applies. A good habit is to note in your work whenever you are multiplying or dividing by a negative number, and to explicitly flip the sign at that step.

The sign-flip rule has an important consequence: the solution set of an inequality can be an interval that "points" in the opposite direction from what you might expect. For example, the inequality -3x < 12 has the solution x > -4, which is an interval extending to the right, even though the original inequality had a "<" sign (which usually suggests an interval extending to the left). This reversal is not a mistake it is the correct result of applying the sign-flip rule. Understanding why the rule works and applying it consistently is the key to solving inequalities correctly.

Worked Example 1: Solve 4 - 2x ≥ 10.
Step 1: Subtract 4 from both sides:
  -2x ≥ 6
Step 2: Divide both sides by -2 (FLIP the ≥ to ≤):
  x ≤ -3.
Interval notation: (-∞, -3].

This example shows the sign-flip rule in action. The original inequality is 4 - 2x ≥ 10. Subtracting 4 from both sides gives -2x ≥ 6. Now we need to divide both sides by -2 to isolate x. Since we are dividing by a negative number, we must flip the inequality sign from ≥ to ≤. This gives x ≤ -3, which in interval notation is (-∞, -3]. Notice that the solution is an interval extending to the left, even though the original inequality had a "≥" sign. This is the correct result the sign-flip rule has reversed the direction of the inequality, as it must. You can check the solution by testing a value in the interval, such as x = -4: 4 - 2(-4) = 4 + 8 = 12 ≥ 10, which is true. ✓

Worked Example 2: Solve 3(x - 2) < 5x + 4.
Step 1: Distribute: 3x - 6 < 5x + 4
Step 2: Subtract 5x: -2x - 6 < 4
Step 3: Add 6: -2x < 10
Step 4: Divide by -2 (FLIP sign): x > -5.
Interval notation: (-5, ∞).

This example shows a more complex inequality that requires several steps, including distribution and the sign-flip rule. We start by distributing the 3 to get 3x - 6 < 5x + 4. Then we subtract 5x from both sides to collect the variable terms on the left: -2x - 6 < 4. Then we add 6 to both sides to collect the constants on the right: -2x < 10. Finally, we divide both sides by -2, and since we are dividing by a negative number, we flip the inequality sign from < to >, giving x > -5. The solution is (-5, ∞). You can check by testing x = 0: 3(0 - 2) = -6 < 5(0) + 4 = 4, which is true. ✓ Testing x = -6: 3(-6 - 2) = -24 < 5(-6) + 4 = -26, which is false. ✓ This confirms that the solution is correct.

A common mistake in solving inequalities is to forget to flip the sign when multiplying or dividing by a negative number. This is the single most common error in inequality-solving, and it can lead to completely wrong answers. To avoid this mistake, always note when you are multiplying or dividing by a negative number, and explicitly flip the sign at that step. Another common mistake is to apply the sign-flip rule when it does not apply for example, when adding or subtracting a negative number. The rule only applies to multiplication and division, so be careful to distinguish these operations from addition and subtraction. Finally, some students forget to write the solution in interval notation or on a number line, which is often required in homework and exams. Always express the solution in the requested form, and check that the notation matches the inequality (parentheses for strict, brackets for inclusive).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. COMPOUND INEQUALITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A three-part ("and") inequality like a < bx + c ≤ d can be solved by performing the same operations to ALL THREE parts simultaneously.

A compound inequality is an inequality that combines two inequalities using "and" or "or." The most common type is the three-part inequality, which has the form a < expression < b. This is read as "a is less than the expression, and the expression is less than b," which means the expression must be between a and b. A three-part inequality is really a compact way of writing two inequalities at once: a < expression AND expression < b. The solution is the set of values that satisfy both inequalities simultaneously, which corresponds to the overlap (intersection) of the two individual solution sets.

The key to solving a three-part inequality is to perform the same operation on all three parts simultaneously. This is similar to solving a regular inequality, but with three parts instead of two. The goal is to isolate the variable in the middle part, while keeping the three parts in the same relative order. For example, to solve -3 ≤ 2x + 1 < 9, you would first subtract 1 from all three parts (giving -4 ≤ 2x < 8), and then divide all three parts by 2 (giving -2 ≤ x < 4). The result is a compound inequality that directly gives the solution interval: [-2, 4). Notice that the operations are applied to all three parts, not just the middle one this is essential for keeping the inequality balanced.

The sign-flip rule also applies to three-part inequalities when you multiply or divide all three parts by a negative number. For example, if you have -6 < -2x < 4 and you divide by -2, you must flip both inequality signs: 3 > x > -2, which can be rewritten in standard form as -2 < x < 3. This is a common source of errors, so be careful to flip both signs when dividing by a negative number. The result is still a valid compound inequality, just with the signs reversed. Rewriting it in the standard form (smaller number on the left, larger on the right) is usually the final step.

Worked Example 3: Solve -3 ≤ 2x + 1 < 9.
Step 1: Subtract 1 from all three parts:
  -4 ≤ 2x < 8
Step 2: Divide all three parts by 2:
  -2 ≤ x < 4.
Interval notation: [-2, 4).

This example shows the standard procedure for solving a three-part inequality. We start with -3 ≤ 2x + 1 < 9. Subtracting 1 from all three parts gives -4 ≤ 2x < 8. Dividing all three parts by 2 gives -2 ≤ x < 4. The solution is the interval [-2, 4), which includes -2 but not 4. This matches the original inequality: -3 ≤ 2x + 1 < 9. You can check by testing the endpoints and a value in the middle. For x = -2: 2(-2) + 1 = -3, and -3 ≤ -3 < 9 is true. For x = 4: 2(4) + 1 = 9, and -3 ≤ 9 < 9 is false (since 9 < 9 is false), which is consistent with 4 not being included. For x = 0: 2(0) + 1 = 1, and -3 ≤ 1 < 9 is true. ✓ This confirms that the solution is correct.

Compound inequalities can also be written with "or," which means the solution is the union of the two individual solution sets. For example, x < -2 or x > 3 means x can be any number less than -2 or any number greater than 3. In interval notation, this is (-∞, -2) ∪ (3, ∞). The "or" case is less common in basic algebra but appears frequently in more advanced contexts. The key difference is that "and" requires both inequalities to be true simultaneously (intersection), while "or" requires at least one to be true (union). Understanding this distinction is important for interpreting and solving compound inequalities correctly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. APPLICATIONS OF INEQUALITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inequalities are the natural language for expressing constraints, limits, and requirements in real-world situations. Where equations describe exact relationships, inequalities describe ranges of allowed values which is often what we actually care about in practice. For example, a budget is not an exact amount but a maximum; a speed limit is not an exact speed but an upper bound; a minimum wage is not an exact wage but a lower bound. Understanding how to translate these real-world constraints into inequalities, solve them, and interpret the results is one of the most practical applications of algebra.

Key Phrases:
• "At least", "no less than", "minimum of" → ≥
• "At most", "no more than", "maximum of" → ≤
• "More than", "exceeds", "above" → >
• "Less than", "fewer than", "below" → <

These key phrases are the bridge between English and mathematical inequalities. When you see "at least," you know the inequality is ≥ (greater than or equal to). When you see "at most," you know it is ≤ (less than or equal to). When you see "more than" or "exceeds," you know it is > (strictly greater than). When you see "less than" or "fewer than," you know it is < (strictly less than). These phrases appear constantly in word problems, so memorizing them is essential for accurate translation. Note the distinction between "at least" (inclusive, ≥) and "more than" (strict, >) this is a common source of errors, so pay close attention to the wording.

Worked Example 4 (Test Average): A student scored 78, 84, and 80 on three exams. What score x on the fourth exam is needed to achieve an average of at least 85?
  (78 + 84 + 80 + x) / 4 ≥ 85
  242 + x ≥ 340
  x ≥ 98.
  The student needs at least 98 on the fourth exam.

This example shows a typical application of inequalities to a grading problem. The student wants an average of at least 85, which translates to the inequality (78 + 84 + 80 + x)/4 ≥ 85. Multiplying both sides by 4 gives 242 + x ≥ 340, and subtracting 242 gives x ≥ 98. So the student needs a score of at least 98 on the fourth exam. This is a demanding requirement it means the student needs a near-perfect score. The inequality makes this clear: the student's current scores are not high enough to reach an 85 average without an excellent performance on the final exam. This kind of analysis is valuable for planning and decision-making, and it is exactly the kind of problem that inequalities are designed to solve.

Inequalities appear in a wide variety of real-world contexts:

- Budget problems: "You have at most $200 to spend. How many items costing $15 each can you buy?" → 15x ≤ 200.
- Speed and distance problems: "You must average at least 60 mph to arrive on time." → distance/time ≥ 60.
- Test score problems: "What score do you need to maintain a B average?" → (sum + x)/n ≥ 80.
- Production problems: "The factory must produce at least 500 units per day." → x ≥ 500.
- Temperature problems: "The chemical reaction requires a temperature between 20°C and 30°C." → 20 ≤ T ≤ 30.
- Age problems: "You must be at least 16 years old to drive." → age ≥ 16.
- Mixture problems: "How much water must be added to dilute the solution to at most 10% acid?" → concentration ≤ 0.10.
- Profit problems: "How many units must be sold to make a profit of at least $1,000?" → revenue - cost ≥ 1000.

In each case, the problem is modeled with a linear inequality, solved using the techniques from this topic, and interpreted in the context of the problem. The key steps are the same as for word problems with equations: identify the unknown, translate the constraint into an inequality, solve, and check that the answer makes sense. The only difference is that the solution is a range of values rather than a single value, which is often more realistic and more useful.

A common mistake in applications is to mistranslate "at least" or "at most." "At least 85" means ≥ 85, not > 85. If the student scores exactly 85, they have still achieved an average of at least 85, so the inequality should include 85. Similarly, "at most $50" means ≤ 50, not < 50. If you spend exactly $50, you have not exceeded your budget, so the inequality should include 50. Careful reading and translation are essential for accurate modeling. Another common mistake is to forget to check that the answer makes sense in context for example, a negative number of items produced is impossible, so if the solution includes negative values, you should restrict the domain to non-negative values. This kind of contextual checking is an important part of applied problem-solving.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Flip the inequality sign whenever you multiply or divide both sides by a negative number. This is the golden rule of inequalities, and it is the most common source of errors. The rule does not apply to addition or subtraction only to multiplication and division by a negative number.

• Use ( ) for <, >, -∞, ∞; use [ ] for ≤ and ≥. This is the standard convention for interval notation. The parenthesis indicates that the endpoint is not included (strict inequality), and the bracket indicates that it is included (inclusive inequality). Infinity always uses a parenthesis, because infinity is not a number.

• "At least" means ≥; "at most" means ≤. These key phrases are the bridge between English and mathematical inequalities. "At least" is inclusive (the value is allowed), and "at most" is also inclusive. "More than" and "less than" are strict (the value is not allowed). Careful translation is essential for accurate modeling.

• Compound inequalities are solved by applying the same operation to all three parts simultaneously. This keeps the inequality balanced and isolates the variable in the middle. The sign-flip rule applies to compound inequalities too, so if you multiply or divide all three parts by a negative number, flip both inequality signs.

• Inequalities model real-world constraints, limits, and requirements. They are more natural than equations for describing situations like budgets, speed limits, minimum requirements, and safe ranges. The solution to an inequality is a range of values, which is often more useful than a single value.

• The solution to an inequality can be expressed in three equivalent ways: as an inequality (x > 3), as an interval ((3, ∞)), and as a graph on a number line (open circle at 3, shading to the right). Being able to convert between these forms is an essential skill, and it helps you check your work and communicate your results clearly.

• Check your solution by testing a value in the solution set and a value outside it. This is a simple but powerful way to catch errors. If the test value in the solution set makes the original inequality true, and the test value outside makes it false, your solution is likely correct.

• Practice is the key to mastery. Solving inequalities is a skill that improves with repetition. Start with simple one-step inequalities and gradually work up to multi-step, compound, and application problems. Pay close attention to the sign-flip rule, and always check your work. With enough practice, solving inequalities becomes second nature.
`,
  examples: [
    "Solve 5x - 3 > 17: 5x > 20 → x > 4, or (4, ∞).",
    "Solve -4x ≤ 28: divide by -4 and flip sign → x ≥ -7, or [-7, ∞).",
    "Solve 7 - 3x < 1: -3x < -6 → x > 2, or (2, ∞).",
    "Compound inequality: 1 < 3x - 2 ≤ 10 → 3 < 3x ≤ 12 → 1 < x ≤ 4, or (1, 4].",
    "Budget problem: $15 base fee + $2 per mile ≤ $45 → 15 + 2m ≤ 45 → m ≤ 15 miles.",
    "Interval to inequality: [-3, 5) represents -3 ≤ x < 5.",
  ],
};

export default topic;