// filename: algebraic-expressions.ts

const topic = {
  id: "algebraic-expressions",
  title: "Algebraic Expressions",
  summary: "Translate verbal phrases into algebraic expressions, evaluate expressions for given variable values, and simplify by combining like terms and distributing.",
  details: `
Algebraic expressions use letters (variables) alongside numbers and operations to represent general relationships and unknown quantities. Learning to translate, evaluate, and simplify them is the foundation of all algebra.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. COMPONENTS OF AN ALGEBRAIC EXPRESSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Variable: A symbol (usually a letter like x, y, n) representing an unknown or varying number.
• Constant: A fixed numerical value (e.g., 7, -3, π).
• Term: A number, a variable, or a product/quotient of numbers and variables separated by + or - signs.
  Example: In 5x² - 3x + 8, the terms are 5x², -3x, and 8.
• Coefficient: The numerical factor multiplying a variable in a term.
  In -3x, the coefficient is -3. In x, the coefficient is 1.
• Like Terms: Terms with the exact same variable(s) raised to the exact same exponent(s).
  - Like terms: 4x² and -7x²;  5xy and xy.
  - Unlike terms: 3x and 3x² (different exponents); 2x and 2y (different variables).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EVALUATING ALGEBRAIC EXPRESSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To evaluate an expression, substitute the given numerical values for the variables (using parentheses around negative numbers!) and follow the Order of Operations (PEMDAS).

Worked Example 1: Evaluate 3x² - 2xy + y when x = -2 and y = 5.
  = 3(-2)² - 2(-2)(5) + 5
  = 3(4) - (-20) + 5
  = 12 + 20 + 5 = 37.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SIMPLIFYING EXPRESSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Distributive Property: a(b + c) = ab + ac
   Watch negative signs: -(a - b) = -1(a - b) = -a + b.

2. Combining Like Terms: Add or subtract the coefficients of like terms while keeping the variable part unchanged.

Worked Example 2: Simplify 4(2x - 3) - 3(x - 5).
Step 1: Distribute:
  = 8x - 12 - 3x + 15
Step 2: Group and combine like terms:
  = (8x - 3x) + (-12 + 15)
  = 5x + 3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. TRANSLATING VERBAL PHRASES INTO ALGEBRA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Addition (+): sum, more than, increased by, added to, total
• Subtraction (-): difference, less than, decreased by, minus, fewer than
  Caution on order: "5 less than a number x" translates to x - 5 (NOT 5 - x).
• Multiplication (×): product, times, twice (2x), of (especially with fractions/percents)
• Division (÷): quotient, divided by, ratio of, per

Worked Example 3:
• "Seven more than twice a number n" → 2n + 7.
• "Four less than the square of a number x" → x² - 4.
• "Three times the sum of y and 6" → 3(y + 6).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Terms are separated by + and -; like terms have identical variable parts.
• Always use parentheses when substituting negative values into expressions.
• Simplify by distributing first, then combining like terms.
• Be careful with "less than" and "subtracted from"—they reverse the order of the two quantities.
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
