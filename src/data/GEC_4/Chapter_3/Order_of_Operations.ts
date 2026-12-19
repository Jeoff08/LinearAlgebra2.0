// filename: order-of-operations.ts

const topic = {
  id: "order-of-operations",
  title: "Order of Operations",
  summary:
    "Apply the standard PEMDAS/GEMDAS hierarchy to evaluate arithmetic expressions consistently, including nested grouping symbols and exponents.",
  details: `
Without an agreed-upon order for performing arithmetic operations, an expression like 2 + 3 × 4 could yield two different answers (20 or 14). The Order of Operations establishes a universal convention so that every numerical expression has a single, unambiguous value. This convention is one of the first things students learn in mathematics, but it is also one of the most frequently misunderstood even by adults. The reason is that the rules are deceptively simple, yet they interact in subtle ways with negative signs, exponents, fraction bars, and nested grouping symbols. Mastering the order of operations is not just about memorizing an acronym; it is about understanding why the rules exist and how to apply them consistently to expressions of any complexity. Every branch of mathematics algebra, calculus, statistics, computer programming depends on the consistent evaluation of expressions. A single mistake in the order of operations can change an answer completely, so this topic deserves careful attention.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE PEMDAS / GEMDAS HIERARCHY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Operations are performed in the following order from top to bottom:

The order of operations is a hierarchy a ranking of operations from highest priority to lowest priority. When an expression contains multiple operations, you always perform the higher-priority operations first. If two operations have the same priority, you perform them from left to right. This two-part rule (hierarchy plus left-to-right) is all you need to evaluate any arithmetic expression. The acronym PEMDAS (or GEMDAS, depending on whether you call parentheses "parentheses" or "grouping symbols") is a memory aid for the hierarchy. But the acronym can be misleading if you interpret it too literally it does not mean "multiplication always before division" or "addition always before subtraction." It means "multiplication and division have the same priority, and addition and subtraction have the same priority, and within each priority level you go left to right." Understanding this nuance is essential for avoiding the most common errors.

1. G / P   Grouping Symbols (Parentheses):
   Evaluate expressions inside parentheses ( ), brackets [ ], braces { }, absolute value bars | |, or above/below a fraction bar first. Work from the innermost grouping symbol outward.

Grouping symbols have the highest priority because they explicitly tell you which parts of the expression to evaluate first. They are the mathematician's way of overriding the default order of operations. Whenever you see parentheses, brackets, braces, absolute value bars, or a fraction bar, you must evaluate the contents of that grouping symbol before doing anything else. If there are nested grouping symbols symbols inside other symbols you work from the innermost pair outward. For example, in the expression 5 + 2[18 - 3(4 - 1)²], the innermost grouping symbol is (4 - 1), so you evaluate that first. Then you evaluate the brackets, which contain the result of the inner parentheses. The rule "innermost first" is essential for handling nested expressions correctly. The fraction bar is a special kind of grouping symbol because it groups the entire numerator and the entire denominator separately, even though it does not use parentheses. This is why expressions like (4² + 8) / (2 × 5 - 4) are evaluated by first computing the numerator and denominator as separate expressions.

2. E   Exponents (and Roots):
   Evaluate all powers and roots from left to right.
   Watch out for signs:
   • (-3)² = (-3)(-3) = 9
   • -3² = -(3²) = -9 (the exponent applies only to 3, not the negative sign)

Exponents have the second-highest priority, after grouping symbols but before multiplication, division, addition, and subtraction. When you see an exponent, you evaluate it before doing any multiplication or division that surrounds it. For example, in 3 + 4², you evaluate 4² = 16 first, then add 3 to get 19. The tricky part is the interaction between exponents and negative signs. The exponent applies only to the base immediately to its left. In -3², the exponent applies only to the 3, not to the negative sign, so the result is -(3²) = -9. But in (-3)², the parentheses make the entire -3 the base, so the result is (-3)(-3) = 9. This is one of the most common sources of errors in the order of operations, so pay close attention to the placement of parentheses and negative signs. Roots (square roots, cube roots, etc.) have the same priority as exponents, so they are evaluated at the same stage, from left to right.

3. MD   Multiplication and Division:
   Perform all multiplications and divisions in order from LEFT TO RIGHT.
   Important: Multiplication does NOT always come before division; they have equal priority.

Multiplication and division have the third-highest priority. They are evaluated after grouping symbols and exponents, but before addition and subtraction. The crucial point is that multiplication and division have equal priority neither comes before the other. When an expression contains both, you perform them from left to right, exactly as they appear. This is where the acronym PEMDAS can mislead you: the "M" comes before the "D" in the acronym, which suggests that multiplication always comes before division. But this is not true they have equal priority, and you go left to right. For example, in 16 ÷ 4 × 2, you perform the division first (because it is on the left), then the multiplication: 16 ÷ 4 = 4, then 4 × 2 = 8. If you did multiplication first, you would get 16 ÷ 8 = 2, which is wrong. The left-to-right rule ensures that the expression is evaluated consistently, regardless of the specific numbers involved.

4. AS   Addition and Subtraction:
   Perform all additions and subtractions in order from LEFT TO RIGHT.
   Important: Addition does NOT always come before subtraction; they have equal priority.

Addition and subtraction have the lowest priority. They are evaluated after all grouping symbols, exponents, multiplications, and divisions have been resolved. Like multiplication and division, addition and subtraction have equal priority neither comes before the other. When an expression contains both, you perform them from left to right. Again, the acronym can mislead you: the "A" comes before the "S" in PEMDAS, but this does not mean addition always comes before subtraction. For example, in 10 - 3 + 2, you perform the subtraction first (because it is on the left), then the addition: 10 - 3 = 7, then 7 + 2 = 9. If you did addition first, you would get 10 - 5 = 5, which is wrong. The left-to-right rule is the key to getting the right answer when addition and subtraction are mixed.

The full hierarchy can be summarized as: Grouping → Exponents → Multiplication/Division → Addition/Subtraction, with left-to-right evaluation within each level. This rule is universal it applies to every arithmetic expression, no matter how simple or complex. Once you internalize it, you can evaluate any expression with confidence, knowing that you are following the same convention that mathematicians, scientists, engineers, and computer programmers use around the world.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WORKED EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The best way to master the order of operations is to work through examples carefully, one step at a time. The following examples illustrate the most important patterns: the left-to-right rule for multiplication and division, the left-to-right rule for addition and subtraction, nested grouping symbols, exponents with signs, and fraction bars as grouping symbols. Each example is broken down into steps so you can see exactly how the rules apply.

Worked Example 1 (Left-to-Right Rule):
Evaluate 24 ÷ 4 × 3 - 5 + 2.
Step 1: Division and Multiplication from left to right:
  24 ÷ 4 = 6  →  6 × 3 = 18
  Expression becomes: 18 - 5 + 2
Step 2: Addition and Subtraction from left to right:
  18 - 5 = 13  →  13 + 2 = 15.

This example illustrates the left-to-right rule for both pairs of operations. In the first step, the expression contains both division and multiplication. Since division comes first from the left, you perform it first: 24 ÷ 4 = 6. Then you perform the multiplication: 6 × 3 = 18. In the second step, the expression contains both subtraction and addition. Since subtraction comes first from the left, you perform it first: 18 - 5 = 13. Then you perform the addition: 13 + 2 = 15. The final answer is 15. If you had done the operations in the wrong order multiplication before division, or addition before subtraction you would have gotten a different answer. This is why the left-to-right rule is essential.

Worked Example 2 (Exponents and Grouping Symbols):
Evaluate 5 + 2[18 - 3(4 - 1)²].
Step 1: Innermost parentheses: (4 - 1) = 3
  = 5 + 2[18 - 3(3)²]
Step 2: Exponent inside brackets: 3² = 9
  = 5 + 2[18 - 3(9)]
Step 3: Multiplication inside brackets: 3(9) = 27
  = 5 + 2[18 - 27]
Step 4: Subtraction inside brackets: 18 - 27 = -9
  = 5 + 2(-9)
Step 5: Multiplication: 2(-9) = -18
  = 5 + (-18)
Step 6: Addition: 5 - 18 = -13.

This example is more complex because it involves nested grouping symbols and an exponent. The key is to work from the innermost grouping symbol outward. The innermost symbol is (4 - 1), which evaluates to 3. Then you move to the exponent 3² = 9, which is inside the brackets. Then you perform the multiplication 3(9) = 27, which is also inside the brackets. Then you perform the subtraction inside the brackets: 18 - 27 = -9. Now the brackets are resolved, and the expression becomes 5 + 2(-9). The multiplication 2(-9) = -18 is performed next, and finally the addition gives 5 - 18 = -13. Each step follows the hierarchy: innermost grouping first, then exponents, then multiplication, then subtraction, then multiplication, then addition. The result is -13.

Worked Example 3 (Fraction Bar as a Grouping Symbol):
Evaluate (4² + 8) / (2 × 5 - 4).
Treat numerator and denominator as separate grouped expressions:
  Numerator: 4² + 8 = 16 + 8 = 24
  Denominator: 2 × 5 - 4 = 10 - 4 = 6
  Divide: 24 / 6 = 4.

This example shows how the fraction bar acts as a grouping symbol. The numerator (4² + 8) and the denominator (2 × 5 - 4) are each evaluated separately before the division is performed. In the numerator, the exponent 4² = 16 is evaluated first, then the addition 16 + 8 = 24. In the denominator, the multiplication 2 × 5 = 10 is evaluated first, then the subtraction 10 - 4 = 6. Finally, the division 24 / 6 = 4 is performed. The fraction bar groups the entire numerator and the entire denominator, so the operations inside each part are performed before the division. This is why the parentheses around the numerator and denominator are often omitted the fraction bar itself serves as the grouping symbol.

A common variation of this example is when the fraction bar is written without parentheses, like 4² + 8 / 2 × 5 - 4. In this case, the fraction bar only applies to the 8 and the 2 × 5, not to the entire numerator and denominator. This is why parentheses are important when writing expressions they make the intended grouping explicit. The convention is that the fraction bar groups the entire numerator and the entire denominator, so 4² + 8 / 2 × 5 - 4 would be interpreted as (4² + 8) / (2 × 5 - 4) only if the fraction bar is written as a horizontal line that extends over both the numerator and the denominator. When in doubt, use parentheses to make your intention clear.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. COMMON PITFALLS TO AVOID
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Even students who understand the order of operations can make mistakes if they are not careful. The following pitfalls are the most common sources of errors. Recognizing them and knowing how to avoid them is the key to consistently getting the right answer.

• Pitfall 1: Doing multiplication before division when division comes first.
  Incorrect: 16 ÷ 4 × 2 = 16 ÷ 8 = 2.
  Correct:   16 ÷ 4 × 2 = 4 × 2 = 8.

This is the most common pitfall. The acronym PEMDAS puts the "M" before the "D," which leads many students to believe that multiplication always comes before division. But this is not true they have equal priority, and you evaluate them from left to right. In 16 ÷ 4 × 2, the division comes first from the left, so you perform it first: 16 ÷ 4 = 4. Then you perform the multiplication: 4 × 2 = 8. The incorrect version does the multiplication first, which gives 16 ÷ 8 = 2. The difference is significant 8 is not the same as 2. To avoid this pitfall, always scan the expression from left to right and perform whichever operation (multiplication or division) comes first.

• Pitfall 2: Doing addition before subtraction when subtraction comes first.
  Incorrect: 10 - 3 + 2 = 10 - 5 = 5.
  Correct:   10 - 3 + 2 = 7 + 2 = 9.

This is the same kind of error as Pitfall 1, but for addition and subtraction. The acronym PEMDAS puts the "A" before the "S," which suggests that addition always comes before subtraction. But again, they have equal priority, and you evaluate them from left to right. In 10 - 3 + 2, the subtraction comes first from the left, so you perform it first: 10 - 3 = 7. Then you perform the addition: 7 + 2 = 9. The incorrect version does the addition first, which gives 10 - 5 = 5. Again, the difference is significant. To avoid this pitfall, always scan the expression from left to right and perform whichever operation (addition or subtraction) comes first.

• Pitfall 3: Confusing -aⁿ with (-a)ⁿ.
  -2⁴ = -16, whereas (-2)⁴ = 16.

This pitfall is about the interaction between negative signs and exponents. The rule is that the exponent applies only to the base immediately to its left. In -2⁴, the exponent applies only to the 2, not to the negative sign, so the expression means -(2⁴) = -16. In (-2)⁴, the parentheses make the entire -2 the base, so the expression means (-2)(-2)(-2)(-2) = 16. The difference is the parentheses they change what the exponent applies to. To avoid this pitfall, always check whether the negative sign is inside or outside the exponent. If it is outside, the result is negative (for even powers) or positive (for odd powers) depending on the sign; if it is inside, the result is positive for even powers and negative for odd powers. The safest approach is to use parentheses whenever you want the exponent to apply to a negative number.

These three pitfalls account for the vast majority of order-of-operations errors. If you can recognize them and remember the correct procedure, you will avoid most mistakes. The general strategy is to slow down, write out each step, and check your work. The order of operations is not difficult once you understand the rules the challenge is applying them carefully and consistently, especially when negative signs, exponents, and grouping symbols are involved.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Follow PEMDAS: Grouping symbols → Exponents → Multiplication/Division (left to right) → Addition/Subtraction (left to right). This hierarchy is universal it applies to every arithmetic expression, no matter how simple or complex. Memorizing the acronym is helpful, but understanding the hierarchy and the left-to-right rule is essential.

• Work from the innermost grouping symbols outward. Grouping symbols can be parentheses, brackets, braces, absolute value bars, or fraction bars. When they are nested, the innermost symbol is evaluated first, then the next one outward, and so on. This "inside-out" approach ensures that the expression is evaluated in the correct order.

• A fraction bar groups the entire numerator and the entire denominator separately. This is why (4² + 8) / (2 × 5 - 4) is evaluated by first computing the numerator and denominator as separate expressions. The fraction bar is a grouping symbol even though it does not use parentheses, so it has the highest priority.

• Multiplication and division have equal priority; addition and subtraction have equal priority. Within each pair, evaluate from left to right. This is the most important nuance of the order of operations, and it is the source of the most common errors. The acronym PEMDAS can mislead you if you interpret it too literally, so always remember that the left-to-right rule applies within each priority level.

• The exponent applies only to the base immediately to its left. In -2⁴, the exponent applies only to the 2, giving -16. In (-2)⁴, the parentheses make -2 the base, giving 16. Always check whether the negative sign is inside or outside the exponent, and use parentheses to make your intention clear.

• The order of operations is a convention, not a mathematical truth. It is a convention that allows everyone to agree on the value of an expression. Without it, the same expression could have different values depending on who is evaluating it. The convention is universal in mathematics, science, engineering, and computer programming, so mastering it is essential for communicating and working with others.

• Practice is the key to mastery. The rules are simple, but applying them correctly requires care and attention. Work through many examples, especially ones that involve negative signs, exponents, and nested grouping symbols. Check your work by re-evaluating the expression with a calculator or by working backward from the answer. With enough practice, the order of operations will become second nature.
`,
  examples: [
    "Evaluate 3 + 4 × 5 = 3 + 20 = 23 (multiply before adding).",
    "Evaluate 36 ÷ 6 × 2 = 6 × 2 = 12 (left to right for division and multiplication).",
    "Evaluate 15 - 7 + 3 = 8 + 3 = 11 (left to right for subtraction and addition).",
    "Evaluate -4² + (-4)² = -16 + 16 = 0.",
    "Evaluate 2(3 + 5)² - 10 = 2(8)² - 10 = 2(64) - 10 = 128 - 10 = 118.",
    "Evaluate (3 × 6 - 2) / (2³) = (18 - 2) / 8 = 16 / 8 = 2.",
  ],
};

export default topic;