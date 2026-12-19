// filename: algebraic-expressions.ts

const topic = {
  id: "algebraic-expressions",
  title: "Algebraic Expressions",
  summary:
    "Translate verbal phrases into algebraic expressions, evaluate expressions for given variable values, and simplify by combining like terms and distributing.",
  details: `
Algebraic expressions use letters (variables) alongside numbers and operations to represent general relationships and unknown quantities. Learning to translate, evaluate, and simplify them is the foundation of all algebra. The transition from arithmetic to algebra is one of the most important steps in a student's mathematical journey. In arithmetic, you work with specific numbers and compute specific results. In algebra, you work with variables symbols that stand for unknown or changing quantities and you manipulate expressions rather than just computing values. This shift from the specific to the general is what gives algebra its power: a single algebraic expression like 2x + 3 can represent infinitely many numerical situations, and a single simplification like 3x + 5x = 8x can be applied to any value of x. Algebraic expressions are the language in which equations, functions, and mathematical models are written. They appear in every branch of mathematics and in every quantitative field physics, engineering, economics, computer science, and statistics. Mastering the basic skills of translating, evaluating, and simplifying expressions is therefore essential for everything that follows in algebra. This topic covers the components of an algebraic expression (variables, constants, terms, coefficients, and like terms), the process of evaluating expressions for given variable values, the techniques of simplifying expressions using the distributive property and combining like terms, and the translation of verbal phrases into algebraic notation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. COMPONENTS OF AN ALGEBRAIC EXPRESSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Variable: A symbol (usually a letter like x, y, n) representing an unknown or varying number.

A variable is a symbol that stands for a number that is either unknown or can change. The most common variables are letters like x, y, z, a, b, c, and n, but any symbol can be used. The choice of letter is a matter of convention x and y are standard for unknowns, n is common for integers, t is common for time, and so on. The key idea is that a variable is a placeholder for a number, and the expression can be evaluated once the value of the variable is known. Variables are what make algebra general: instead of saying "5 + 3 = 8," algebra says "x + 3" and then allows you to substitute any value for x. This generality is the source of algebra's power, and it is why variables are the central concept in the subject.

• Constant: A fixed numerical value (e.g., 7, -3, π).

A constant is a number that does not change. It has a fixed value, regardless of what happens to the variables in the expression. For example, in the expression 3x + 5, the number 5 is a constant it is always 5, no matter what x is. Constants can be positive, negative, or zero, and they can be integers, fractions, decimals, or irrational numbers like π. The distinction between constants and variables is fundamental: variables can change, constants cannot. This distinction is what allows you to separate the "fixed part" of an expression from the "variable part," which is useful for simplifying and evaluating expressions.

• Term: A number, a variable, or a product/quotient of numbers and variables separated by + or - signs.
  Example: In 5x² - 3x + 8, the terms are 5x², -3x, and 8.

A term is a single "chunk" of an algebraic expression a piece that is separated from the rest by addition or subtraction signs. In the expression 5x² - 3x + 8, there are three terms: 5x², -3x, and 8. Notice that the sign in front of each term is part of the term: the second term is -3x, not 3x, because the minus sign belongs to it. This is an important convention in algebra: when you list the terms of an expression, include the sign that precedes each term (except the first, which is positive by default unless there is a minus sign). The concept of a term is essential for combining like terms and for understanding the structure of an expression it is the basic unit of algebraic manipulation.

• Coefficient: The numerical factor multiplying a variable in a term.
  In -3x, the coefficient is -3. In x, the coefficient is 1.

The coefficient is the number that multiplies the variable part of a term. In the term -3x, the coefficient is -3, and the variable part is x. In the term 5x², the coefficient is 5, and the variable part is x². In the term x, the coefficient is 1 (since x = 1x), and in the term -x, the coefficient is -1. The coefficient tells you "how many" of the variable part you have. For example, 7y means "seven y's," and -3y means "negative three y's." Understanding coefficients is essential for combining like terms, because when you combine like terms, you add or subtract their coefficients while keeping the variable part the same. This is why 4x + 3x = 7x: you have 4 x's plus 3 x's, which is 7 x's.

• Like Terms: Terms with the exact same variable(s) raised to the exact same exponent(s).
  - Like terms: 4x² and -7x²;  5xy and xy.
  - Unlike terms: 3x and 3x² (different exponents); 2x and 2y (different variables).

Like terms are terms that have the same variable part the same variables raised to the same exponents. The coefficients can be different, but the variable parts must be identical. For example, 4x² and -7x² are like terms because both have the variable part x²; 5xy and xy are like terms because both have the variable part xy (remember that xy = 1xy, so the coefficient of the second term is 1). On the other hand, 3x and 3x² are not like terms because the exponents of x are different (1 vs. 2), and 2x and 2y are not like terms because the variables are different. The concept of like terms is the key to simplifying expressions: you can only combine terms that are like, just as you can only add apples to apples and oranges to oranges.

The distinction between like and unlike terms is one of the most important ideas in elementary algebra. It is what allows you to simplify expressions like 4x + 3x = 7x (because the terms are like) but prevents you from simplifying 4x + 3x² (because the terms are unlike the result is just 4x + 3x², which cannot be simplified further). Understanding this distinction is essential for avoiding common errors, such as incorrectly adding 2x + 3y to get 5xy (which is wrong 2x and 3y are unlike terms and cannot be combined). The rule is simple: you can only combine terms that have exactly the same variable part. If the variable parts differ in any way different variables, different exponents, or both the terms are unlike and cannot be combined.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EVALUATING ALGEBRAIC EXPRESSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To evaluate an expression, substitute the given numerical values for the variables (using parentheses around negative numbers!) and follow the Order of Operations (PEMDAS).

Evaluating an algebraic expression means finding its numerical value for specific values of the variables. This is the most basic operation in algebra it connects the abstract world of variables to the concrete world of numbers. The procedure is straightforward: replace each variable with its given value, perform the arithmetic operations according to the order of operations, and simplify to get a single number. The result is the value of the expression for those particular values of the variables. If you evaluate the same expression for different values of the variables, you get different results this is what it means for an expression to be "variable." The ability to evaluate expressions is essential for checking your work, for plugging values into formulas, and for understanding functions (which are essentially expressions that take inputs and produce outputs).

The most important rule when evaluating is to use parentheses around negative numbers. This is not just a matter of style it prevents sign errors that can completely change the answer. For example, if you substitute x = -2 into the expression x², you must write (-2)², not -2². The first gives 4 (since (-2)(-2) = 4), but the second gives -4 (since the exponent applies only to 2, not to the negative sign). This is a common source of errors, and it is easily avoided by always using parentheses when substituting negative numbers. The parentheses make it clear that the negative sign is part of the number being substituted, and they ensure that the exponent applies to the entire number, not just the digit.

The order of operations (PEMDAS) must be followed strictly when evaluating. This means: evaluate expressions inside parentheses first, then exponents, then multiplication and division (left to right), and finally addition and subtraction (left to right). The order of operations is the same as in arithmetic, but it becomes more important in algebra because expressions often contain multiple operations and multiple variables. Following the order of operations ensures that everyone gets the same answer for the same expression, regardless of how they choose to evaluate it. A common mistake is to perform operations in the wrong order for example, adding before multiplying which leads to incorrect results. The best way to avoid this is to write out each step explicitly and check your work.

Worked Example 1: Evaluate 3x² - 2xy + y when x = -2 and y = 5.
  = 3(-2)² - 2(-2)(5) + 5
  = 3(4) - (-20) + 5
  = 12 + 20 + 5 = 37.

This example illustrates the full evaluation process. We substitute x = -2 and y = 5 into the expression, using parentheses around the negative number. Then we follow the order of operations: first the exponent (-2)² = 4, then the multiplications 3(4) = 12 and -2(-2)(5) = -2(-10) = 20, and finally the additions 12 + 20 + 5 = 37. Notice how the negative signs are handled carefully: the term -2(-2)(5) simplifies to -2(-10) = 20, which is positive. If we had made a sign error for example, writing -2(-2)(5) = -20 instead of 20 the final answer would be wrong. This is why careful substitution and step-by-step work are essential when evaluating expressions.

A useful strategy for evaluating expressions is to replace the variables with their values first, then perform the arithmetic. This is sometimes called the "substitute and simplify" approach. It is more reliable than trying to mentally evaluate the expression, because it makes each step explicit and easy to check. Another useful strategy is to work from the inside out evaluate the innermost parentheses first, then the exponents, then the multiplications and divisions, and finally the additions and subtractions. This is the same as the order of operations, applied step by step. With practice, you will be able to evaluate expressions quickly and accurately, but in the beginning, it is best to write out each step explicitly.

Evaluating expressions is not just a mechanical skill it is a way of understanding what an expression means. When you evaluate an expression for different values of the variables, you can see how the expression behaves whether it increases or decreases, whether it is positive or negative, and so on. This kind of exploration is the foundation for understanding functions and graphs, which are central to algebra and calculus. So evaluation is not just a computational exercise it is a way of connecting algebraic expressions to the real world.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SIMPLIFYING EXPRESSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Simplifying an algebraic expression means rewriting it in a simpler, more compact form without changing its value. The goal is to combine terms, eliminate unnecessary parentheses, and write the expression in the standard form (usually with the terms arranged in descending order of the variable's exponents). Simplification is one of the most important skills in algebra, because it makes expressions easier to work with, easier to compare, and easier to use in equations and other manipulations. The two main techniques for simplifying are the distributive property and combining like terms.

1. Distributive Property: a(b + c) = ab + ac
   Watch negative signs: -(a - b) = -1(a - b) = -a + b.

The distributive property is the rule that allows you to multiply a single term by a sum or difference inside parentheses. It says that a(b + c) = ab + ac: the factor outside the parentheses is distributed to each term inside. This property is essential for simplifying expressions that contain parentheses, because it allows you to "remove" the parentheses and write the expression as a sum of terms. For example, 3(x + 4) = 3x + 12, because 3 is distributed to both x and 4. The distributive property is also the basis for factoring, which is the reverse process writing a sum as a product. So the distributive property is a two-way street: it lets you expand (go from a product to a sum) or factor (go from a sum to a product), depending on what is convenient.

The most common mistake with the distributive property is mishandling negative signs. When the factor outside the parentheses is negative, you must distribute the negative sign to every term inside. For example, -(a - b) = -1(a - b) = -a + b. Notice that the negative sign changes the sign of both terms: -a and +b, not -a and -b. This is because subtracting a negative is the same as adding a positive. Another common mistake is to distribute only to the first term inside the parentheses and forget the rest. For example, 3(x + 4) is not 3x + 4 it is 3x + 12. The distributive property requires that the factor be multiplied by every term inside the parentheses, not just the first one. Being careful with these two issues negative signs and distributing to all terms will prevent most errors with the distributive property.

2. Combining Like Terms: Add or subtract the coefficients of like terms while keeping the variable part unchanged.

Combining like terms is the process of adding or subtracting terms that have the same variable part. It is based on the distributive property in reverse: ab + ac = a(b + c). For example, 4x + 3x = (4 + 3)x = 7x, because both terms have the variable part x. The coefficient of the combined term is the sum (or difference) of the coefficients of the original terms, and the variable part stays the same. This is why you can combine 4x and 3x but not 4x and 3x² the variable parts are different, so the distributive property does not apply. The rule is: you can only combine terms that are like. If the terms are unlike, they must be left as separate terms.

Combining like terms is usually the last step in simplifying an expression. After you have distributed and removed all parentheses, you look for terms with the same variable part and combine them. For example, in the expression 8x - 12 - 3x + 15, the like terms are 8x and -3x (which combine to 5x) and -12 and 15 (which combine to 3). The simplified expression is 5x + 3. Notice that the constant terms are also like terms they have the same variable part (none), so they can be combined. This is why you can add -12 and 15 to get 3. The key is to identify all the like terms, group them together, and combine their coefficients. This process is sometimes called "collecting like terms," and it is one of the most fundamental skills in algebra.

Worked Example 2: Simplify 4(2x - 3) - 3(x - 5).
Step 1: Distribute:
  = 8x - 12 - 3x + 15
Step 2: Group and combine like terms:
  = (8x - 3x) + (-12 + 15)
  = 5x + 3.

This example shows the full simplification process. First, we apply the distributive property to both sets of parentheses: 4(2x - 3) = 8x - 12, and -3(x - 5) = -3x + 15 (notice that the negative sign is distributed to both terms, giving -3x and +15). Then we combine like terms: 8x - 3x = 5x, and -12 + 15 = 3. The simplified expression is 5x + 3. This expression cannot be simplified further because 5x and 3 are unlike terms (one has a variable, the other does not). The result is in standard form: the variable term comes first, followed by the constant term. This is the conventional way to write a simplified expression, and it makes the expression easy to read and compare with other expressions.

Simplification is not just about making expressions shorter it is about making them clearer and easier to work with. A simplified expression reveals the underlying structure of the problem, making it easier to see relationships and patterns. For example, the simplified expression 5x + 3 tells you immediately that the expression is linear (the highest power of x is 1) and that it has a slope of 5 and a y-intercept of 3. The original expression 4(2x - 3) - 3(x - 5) does not reveal these properties as clearly. This is why simplification is such a valuable skill it transforms a complicated expression into a form that is easier to understand and analyze.

Another important aspect of simplification is that it can reveal whether an expression is equivalent to another expression. Two expressions are equivalent if they simplify to the same form. For example, 4(2x - 3) - 3(x - 5) simplifies to 5x + 3, and 2(x + 1) + 3x + 1 also simplifies to 5x + 3. So these two expressions are equivalent, even though they look different. Simplification is the process of finding the "canonical form" of an expression the simplest form that reveals its true structure. This is why simplification is so important in algebra: it allows you to compare expressions, solve equations, and prove identities by reducing both sides to the same simplified form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. TRANSLATING VERBAL PHRASES INTO ALGEBRA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Translating verbal phrases into algebraic expressions is one of the most important skills in algebra. It is the bridge between the real world (where problems are stated in words) and the mathematical world (where problems are solved using symbols). The ability to translate accurately is essential for solving word problems, which are the main application of algebra in everyday life. The translation process involves identifying the key words and phrases that correspond to mathematical operations, and then assembling them into an expression that captures the meaning of the original phrase.

The key words for each operation are worth memorizing, because they provide a reliable guide for translation. For addition, the common words are "sum," "more than," "increased by," "added to," and "total." For subtraction, the common words are "difference," "less than," "decreased by," "minus," and "fewer than." For multiplication, the common words are "product," "times," "twice," "of," and "per." For division, the common words are "quotient," "divided by," "ratio of," and "per." These words are not exhaustive there are many other ways to express the same operations but they cover the most common cases and provide a good starting point for translation.

• Addition (+): sum, more than, increased by, added to, total
• Subtraction (-): difference, less than, decreased by, minus, fewer than
  Caution on order: "5 less than a number x" translates to x - 5 (NOT 5 - x).
• Multiplication (×): product, times, twice (2x), of (especially with fractions/percents)
• Division (÷): quotient, divided by, ratio of, per

The most important caution in translation is the order of subtraction. The phrase "5 less than a number x" does not translate to 5 - x; it translates to x - 5. The reason is that "less than" reverses the order: "5 less than x" means "start with x and subtract 5," which is x - 5. Similarly, "a number decreased by 7" translates to x - 7, and "7 subtracted from a number" translates to x - 7. The key is to identify which quantity is being acted upon (the one that comes after "than" or "from") and which quantity is doing the acting. This reversal is a common source of errors, so pay close attention to the wording. A good strategy is to rephrase the phrase in your mind: "5 less than x" means "x minus 5," and "7 subtracted from x" means "x minus 7." This rephrasing makes the order clear.

Worked Example 3:
• "Seven more than twice a number n" → 2n + 7.
• "Four less than the square of a number x" → x² - 4.
• "Three times the sum of y and 6" → 3(y + 6).

These examples illustrate the translation process for a variety of phrases. In the first example, "twice a number n" translates to 2n, and "seven more than" translates to adding 7, so the result is 2n + 7. In the second example, "the square of a number x" translates to x², and "four less than" translates to subtracting 4, so the result is x² - 4. Notice the reversal: it is x² - 4, not 4 - x². In the third example, "the sum of y and 6" translates to y + 6, and "three times" translates to multiplying by 3, so the result is 3(y + 6). Notice the parentheses: they are essential to indicate that the 3 multiplies the entire sum, not just y or just 6. This is a common point of confusion without parentheses, 3y + 6 would mean "three times y, plus 6," which is different from "three times the sum of y and 6." Parentheses are the key to capturing the correct grouping in translation.

Translation is not just about matching words to operations it is about understanding the meaning of the phrase and expressing it in symbols. Sometimes a phrase can be translated in more than one way, and you need to choose the one that best captures the intended meaning. For example, "the sum of a number and its reciprocal" can be translated as x + 1/x, which is a single expression that captures both the number and its reciprocal. "The product of a number and 3 more than the number" can be translated as x(x + 3), which uses parentheses to indicate that both x and x + 3 are factors. The more you practice translation, the more fluent you will become at recognizing the underlying structure of verbal phrases and expressing it in algebraic notation.

Translation is also a two-way street: just as you translate from words to symbols, you can also translate from symbols to words. This is useful for explaining your work, for checking your understanding, and for interpreting the results of algebraic manipulations. For example, the expression 2(x + 5) can be read as "twice the sum of x and 5" or "two times the quantity x plus five." Being able to go back and forth between words and symbols is a sign of deep understanding, and it is a valuable skill for communicating mathematical ideas clearly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Terms are separated by + and -; like terms have identical variable parts. This is the most fundamental distinction in algebraic expressions. Like terms can be combined; unlike terms cannot. Understanding this distinction is essential for simplifying expressions correctly.

• Always use parentheses when substituting negative values into expressions. This prevents sign errors, especially with exponents. For example, (-2)² = 4, but -2² = -4. The parentheses ensure that the exponent applies to the entire negative number, not just the digit.

• Simplify by distributing first, then combining like terms. This is the standard order of operations for simplification. Distributing removes parentheses and exposes the individual terms, and combining like terms reduces the expression to its simplest form. Following this order prevents errors and makes the process systematic.

• Be careful with "less than" and "subtracted from" they reverse the order of the two quantities. "5 less than x" is x - 5, not 5 - x. "7 subtracted from x" is x - 7, not 7 - x. This reversal is a common source of errors in translation, so pay close attention to the wording.

• The distributive property is a two-way street: it lets you expand (remove parentheses) or factor (create parentheses). Both directions are useful in algebra, depending on what you are trying to accomplish. Expanding is useful for simplifying and combining terms; factoring is useful for solving equations and simplifying fractions.

• Variables can represent unknown or changing quantities, and constants are fixed values. The distinction between variables and constants is fundamental to algebra it is what allows expressions to be general and to represent families of numerical situations.

• Evaluation is the process of substituting values for variables and computing the result. It is essential for checking your work, for plugging values into formulas, and for understanding functions. Always follow the order of operations and use parentheses around negative numbers.

• Translation is the bridge between words and symbols. It is essential for solving word problems, which are the main application of algebra in everyday life. The key words for each operation provide a reliable guide, but understanding the meaning of the phrase is more important than memorizing a list of words.

• Practice is the key to mastery. Algebraic expressions are a foundational topic, and the skills you develop here translating, evaluating, and simplifying will be used throughout algebra and beyond. The more you practice, the more fluent you will become, and the easier the rest of algebra will be.
`,
  examples: [
    "Identify terms and coefficients in 6a - b + 9: terms are 6a, -b, 9; coefficients are 6 and -1.",
    "Evaluate 2x + 5y when x = 3 and y = -4: 2(3) + 5(-4) = 6 - 20 = -14.",
    "Combine like terms: 7x - 3y + 2x + 8y = 9x + 5y.",
    "Distribute and simplify: 5(x + 2) - (2x - 7) = 5x + 10 - 2x + 7 = 3x + 17.",
    "Translate 'nine less than three times a number': 3n - 9.",
    "Translate 'half the sum of a and b': (a + b)/2.",
  ],
};

export default topic;