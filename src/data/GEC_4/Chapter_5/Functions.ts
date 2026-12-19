// filename: functions.ts

const topic = {
  id: "functions",
  title: "Functions",
  summary:
    "Distinguish functions from general relations, determine domain and range, use function notation f(x), and evaluate compositions and operations on functions.",
  details: `
A function is one of the most central concepts in mathematics: a rule that assigns to each input exactly one output. Functions describe how one quantity depends on another from temperature over time to compound interest. The concept of a function is the backbone of algebra, calculus, and virtually every branch of mathematics and science. It is the mathematical way of expressing cause and effect: you give the function an input, and it produces exactly one output. This "exactly one" requirement is what distinguishes functions from general relations, and it is what makes functions predictable and usable for modeling real-world phenomena. Functions appear everywhere: the area of a circle is a function of its radius (A = πr²), the cost of a taxi ride is a function of the distance traveled, the temperature of a cooling cup of coffee is a function of time, and the balance in a savings account is a function of the interest rate and the number of years. Understanding functions their definition, notation, domain and range, and the operations that can be performed on them is therefore essential for understanding how mathematics describes the world. This topic covers the distinction between relations and functions, the vertical line test, function notation f(x), finding domains algebraically, and the operations and composition of functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. RELATIONS AND FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Relation: Any set of ordered pairs (x, y).
  - Domain: Set of all first coordinates (inputs, x-values).
  - Range: Set of all second coordinates (outputs, y-values).

A relation is the most general way to pair up two sets of numbers. It is simply any collection of ordered pairs, where each pair consists of an input (the first coordinate, or x-value) and an output (the second coordinate, or y-value). For example, the set {(1, 2), (3, 4), (5, 6)} is a relation it pairs 1 with 2, 3 with 4, and 5 with 6. The domain of a relation is the set of all its inputs (the x-values), and the range is the set of all its outputs (the y-values). In the example, the domain is {1, 3, 5} and the range is {2, 4, 6}. The domain and range are fundamental properties of a relation they tell you what inputs the relation accepts and what outputs it can produce.

Relations are the broader category, and functions are a special kind of relation. Not every relation is a function only those relations that satisfy the "exactly one" requirement. This is why understanding relations is the first step toward understanding functions: a function is a relation with an additional restriction, and the restriction is what gives functions their special properties. The distinction between relations and functions is one of the most important ideas in algebra, and it is the foundation for understanding functions and their applications.

• Function: A relation in which EVERY element x in the domain is paired with EXACTLY ONE element y in the range. (No x-value can repeat with two different y-values.)

The defining property of a function is that each input is paired with exactly one output. This means that if you know the input, you can predict the output with certainty there is no ambiguity, no "maybe this, maybe that." For example, the relation {(1, 4), (2, 7), (3, 4)} is a function because each x-value (1, 2, 3) appears exactly once. The fact that the output 4 appears twice (paired with both 1 and 3) does not violate the definition functions are allowed to have repeated outputs. What is not allowed is for a single input to be paired with two different outputs. So {(2, 5), (2, 9), (4, 1)} is not a function, because the input 2 is paired with both 5 and 9. Given the input 2, you cannot predict a unique output it could be 5 or 9. This ambiguity is what disqualifies the relation from being a function.

The "exactly one" requirement is the heart of the function concept. It is what makes functions useful for modeling, because it guarantees that the model will produce a unique, predictable result for each input. If a relation allowed multiple outputs for the same input, it would not be a reliable model you could not use it to predict the future or to compute a result. This is why functions are so important in science and engineering: they provide a deterministic relationship between inputs and outputs, which is the basis for prediction and control. The "exactly one" requirement is sometimes called the "vertical line test" in graphical terms (see below), and it is the single most important property that distinguishes functions from general relations.

Worked Example 1: Determine whether each relation is a function.
• A = {(1, 4), (2, 7), (3, 4)}: YES, it is a function (each x is unique; y-values are allowed to repeat).
• B = {(2, 5), (2, 9), (4, 1)}: NO, not a function (input x = 2 maps to both 5 and 9).

This example illustrates the distinction between a function and a non-function. In relation A, each x-value (1, 2, 3) appears exactly once, so each input is paired with exactly one output. The fact that the output 4 is repeated (paired with 1 and 3) is fine the function requirement is about inputs, not outputs. In relation B, the input 2 appears twice, paired with different outputs (5 and 9). This violates the "exactly one" requirement, so relation B is not a function. The key is to check the x-values: if any x-value repeats with a different y-value, the relation is not a function. If all x-values are unique (or if repeated x-values have the same y-value, though this is usually not how relations are presented), the relation is a function.

Vertical Line Test (for Graphs):
A graph represents a function if and only if NO vertical line intersects the graph at more than one point.

The vertical line test is the graphical version of the "exactly one" requirement. If a graph represents a function, then for each x-value there is exactly one y-value. On a graph, this means that a vertical line drawn at any x-value can intersect the graph at most once. If a vertical line intersects the graph more than once, then the graph has multiple y-values for the same x-value, which violates the definition of a function. For example, a parabola opening upward (like y = x²) passes the vertical line test because every vertical line intersects it at most once. But a circle (like x² + y² = 9) fails the test because a vertical line through the center intersects the circle at two points (top and bottom). This is why a circle is not a function it does not assign a unique output to each input.

The vertical line test is a quick and intuitive way to check whether a graph represents a function. It is especially useful when you are given a graph rather than a set of ordered pairs. The test is based on the same principle as the "exactly one" requirement: a function must have a unique output for each input. If you can find even one vertical line that intersects the graph more than once, the graph is not a function. If every vertical line intersects the graph at most once, the graph is a function. This test is one of the most useful tools in algebra and calculus, and it is worth mastering.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FUNCTION NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

We write y = f(x), read "f of x," where:
• f is the name of the function (NOT a variable multiplying x!).
• x is the independent variable (input).
• f(x) is the dependent variable (output).

Function notation is one of the most important notational conventions in mathematics, and it is also one of the most misunderstood. The symbol f(x) does not mean "f times x" it means "the output of the function f when the input is x." The f is the name of the function, not a variable, and the parentheses do not indicate multiplication they indicate the application of the function to the input. This is a crucial distinction: f(x) is a single entity, the value of the function at x, not a product of two quantities. Confusing f(x) with f × x is a common error, and it can lead to serious misunderstandings in algebra and calculus.

The independent variable is the input the quantity you choose or control. The dependent variable is the output the quantity that depends on the input. For example, in the function f(x) = 2x + 3, x is the independent variable and f(x) is the dependent variable. If you choose x = 4, then f(4) = 2(4) + 3 = 11, so the output is 11. The output depends on the input, which is why it is called the dependent variable. This terminology is standard in mathematics and science: the independent variable is the cause, and the dependent variable is the effect. Understanding this relationship is essential for interpreting functions and for using them to model real-world phenomena.

Function notation has several advantages over the older y = ... notation. First, it makes the name of the function explicit, so you can work with multiple functions at once (f, g, h, etc.) without confusion. Second, it makes it easy to specify the input: f(3) clearly means "the value of f when the input is 3," whereas y = 3 could be ambiguous. Third, it makes composition and operations on functions easier to express: (f + g)(x) is clearer than writing out both functions separately. Fourth, it emphasizes that a function is a rule or process, not just an equation the notation f(x) captures the idea that you are applying the function f to the input x. For these reasons, function notation is the standard in modern mathematics, and it is worth becoming comfortable with it.

Worked Example 2: Given f(x) = 2x² - 3x + 1, find f(-2) and f(a + 1).
• f(-2) = 2(-2)² - 3(-2) + 1 = 2(4) + 6 + 1 = 15.
• f(a + 1) = 2(a + 1)² - 3(a + 1) + 1
           = 2(a² + 2a + 1) - 3a - 3 + 1
           = 2a² + 4a + 2 - 3a - 2
           = 2a² + a.

This example shows how to evaluate a function for a specific numerical input and for a symbolic input. In the first part, we substitute x = -2 into the formula and compute the result, being careful with the negative sign and the exponent. The result is 15. In the second part, we substitute x = a + 1, which is an expression rather than a number. This requires expanding (a + 1)² and then simplifying. The result is 2a² + a, which is a new expression in terms of a. This kind of symbolic substitution is essential for understanding function composition and for working with functions in algebra and calculus. The key is to treat the input as a single entity and to substitute it carefully, using parentheses to avoid errors.

The symbolic substitution f(a + 1) illustrates an important point: the input to a function can be any expression, not just a number. This is why function notation is so powerful it allows you to apply a function to an entire expression, not just to a single value. For example, if f(x) = x², then f(a + b) = (a + b)², which is a² + 2ab + b². This ability to substitute expressions is the basis for composition, for solving equations, and for many other algebraic techniques. It is one of the reasons function notation is superior to the older y = ... notation: it makes the substitution process explicit and unambiguous.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FINDING DOMAIN ALGEBRAICALLY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Unless restricted by context, the domain of a real-valued function is all real numbers EXCEPT values that cause:
1. Division by zero (set denominator ≠ 0).
2. Even roots of negative numbers (set radicand ≥ 0).

The domain of a function is the set of all inputs for which the function is defined. For many functions, the domain is all real numbers for example, polynomials like f(x) = x² + 3x - 5 are defined for every real number. But some functions have restrictions, and finding the domain requires identifying the values that are not allowed. The two most common restrictions are division by zero and even roots of negative numbers. Division by zero is undefined in mathematics, so any input that makes a denominator zero must be excluded from the domain. Even roots (like square roots) of negative numbers are not real numbers, so any input that makes a radicand (the expression under the root) negative must be excluded. These two restrictions cover most of the functions you will encounter in algebra, and identifying them is the key to finding the domain algebraically.

The domain is typically expressed in interval notation or set-builder notation. Interval notation uses parentheses and brackets to indicate whether endpoints are included. A parenthesis ( or ) means the endpoint is not included, and a bracket [ or ] means it is included. For example, the interval (-∞, 4) ∪ (4, ∞) means all real numbers except 4 the parentheses around 4 indicate that 4 is not included, and the union symbol ∪ combines the two intervals on either side of 4. The symbol ∞ (infinity) is always paired with a parenthesis, because infinity is not a number and cannot be included. Set-builder notation is an alternative: {x | x ≠ 4} means "the set of all x such that x is not equal to 4." Both notations are acceptable, and the choice depends on context and preference.

Worked Example 3: Find the domain of each function.
• g(x) = 5 / (x - 4): Denominator x - 4 ≠ 0 → x ≠ 4. Domain: (-∞, 4) ∪ (4, ∞).
• h(x) = √(x + 3): Radicand x + 3 ≥ 0 → x ≥ -3. Domain: [-3, ∞).

This example illustrates the two most common domain restrictions. In the first function, g(x) = 5/(x - 4), the denominator is x - 4, which is zero when x = 4. So 4 must be excluded from the domain. The domain is all real numbers except 4, which is written as (-∞, 4) ∪ (4, ∞). In the second function, h(x) = √(x + 3), the radicand is x + 3, which must be non-negative for the square root to be a real number. So x + 3 ≥ 0, which means x ≥ -3. The domain is all real numbers greater than or equal to -3, which is written as [-3, ∞). The bracket at -3 indicates that -3 is included (since √0 = 0 is defined), while the parenthesis at ∞ indicates that infinity is not a number.

A common mistake is to forget to exclude values that make the denominator zero, or to include values that make the radicand negative. These mistakes can lead to incorrect domains and to errors in graphing and evaluating functions. To avoid them, always check for denominators and even roots when finding the domain. If there are no denominators and no even roots, the domain is usually all real numbers (unless there are other restrictions, such as those imposed by the context of a word problem). If there are denominators, set each denominator equal to zero and exclude those values. If there are even roots, set each radicand greater than or equal to zero and solve the inequality. This systematic approach will help you find the domain correctly every time.

The domain is not just a technical detail it has important implications for the function's behavior and for its applications. For example, if a function models the population of a species over time, the domain might be restricted to non-negative values of time (since negative time does not make sense). If a function models the cost of producing x items, the domain might be restricted to non-negative integers (since you cannot produce a negative or fractional number of items). These contextual restrictions are just as important as the algebraic ones, and they should always be considered when finding the domain of a function in a real-world application.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. OPERATIONS AND COMPOSITION OF FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Just as you can add, subtract, multiply, and divide numbers, you can also add, subtract, multiply, and divide functions. These operations create new functions from existing ones, and they are defined pointwise that is, the value of the new function at x is obtained by performing the operation on the values of the original functions at x.

• Sum/Difference/Product/Quotient:
  (f + g)(x) = f(x) + g(x)
  (f - g)(x) = f(x) - g(x)
  (f · g)(x) = f(x) · g(x)
  (f / g)(x) = f(x) / g(x),  g(x) ≠ 0

These operations are straightforward: to add two functions, you add their outputs for each input; to multiply them, you multiply their outputs. The domain of the new function is the intersection of the domains of the original functions (since both must be defined for the operation to make sense), with the additional restriction that for the quotient, the denominator cannot be zero. For example, if f(x) = x + 1 and g(x) = x - 1, then (f + g)(x) = (x + 1) + (x - 1) = 2x, (f - g)(x) = (x + 1) - (x - 1) = 2, (f · g)(x) = (x + 1)(x - 1) = x² - 1, and (f / g)(x) = (x + 1)/(x - 1) for x ≠ 1. These operations are used frequently in algebra and calculus, especially in the study of polynomials and rational functions.

• Function Composition:
  (f ∘ g)(x) = f(g(x))   ("apply g first, then apply f to the result")

Function composition is a more sophisticated operation. It combines two functions by using the output of one as the input of the other. The notation (f ∘ g)(x) is read as "f composed with g of x" or "f of g of x," and it means f(g(x)). The key idea is that you apply the inner function g first, and then apply the outer function f to the result. This is different from multiplication: (f ∘ g)(x) is not the same as f(x) · g(x). Composition is a way of chaining functions together, and it is one of the most important operations in mathematics it is the basis for the chain rule in calculus, for function transformations in algebra, and for many other techniques.

The order of composition matters: (f ∘ g)(x) is generally not the same as (g ∘ f)(x). This is because the inner function is applied first, and different functions produce different results when applied in different orders. For example, if f(x) = x² and g(x) = x + 1, then (f ∘ g)(x) = f(g(x)) = f(x + 1) = (x + 1)², while (g ∘ f)(x) = g(f(x)) = g(x²) = x² + 1. These are different functions (x + 1)² = x² + 2x + 1 is not the same as x² + 1. So composition is not commutative, and the order of the functions must be carefully tracked. This is a common source of errors, so always pay attention to which function is inner and which is outer.

Worked Example 4: Let f(x) = 3x - 2 and g(x) = x² + 1. Find (f ∘ g)(2) and (g ∘ f)(x).
• (f ∘ g)(2) = f(g(2)) = f(2² + 1) = f(5) = 3(5) - 2 = 13.
• (g ∘ f)(x) = g(f(x)) = g(3x - 2) = (3x - 2)² + 1 = 9x² - 12x + 5.

This example shows how to evaluate a composition and how to find the formula for a composition. In the first part, we evaluate (f ∘ g)(2) by first computing g(2) = 2² + 1 = 5, then applying f to the result: f(5) = 3(5) - 2 = 13. This is a numerical evaluation we are plugging in a specific value and computing the result step by step. In the second part, we find the formula for (g ∘ f)(x) by substituting f(x) into g. We replace every x in g(x) with f(x) = 3x - 2, giving (3x - 2)² + 1. Then we expand and simplify: (3x - 2)² = 9x² - 12x + 4, so the result is 9x² - 12x + 5. This is a symbolic composition we are finding a new function that represents the composition of f and g. Both skills are essential for working with compositions in algebra and calculus.

Composition is used throughout mathematics to build complex functions from simpler ones. For example, the function h(x) = √(x² + 1) is the composition of f(x) = √x and g(x) = x² + 1: h(x) = f(g(x)). The function k(x) = sin(2x) is the composition of f(x) = sin(x) and g(x) = 2x: k(x) = f(g(x)). Understanding composition allows you to decompose complex functions into simpler parts, which is essential for differentiation, integration, and solving equations. It is one of the most powerful tools in the mathematician's toolkit, and it is worth mastering.

A common mistake with composition is to confuse it with multiplication. (f ∘ g)(x) is not f(x) · g(x) it is f(g(x)). Another common mistake is to apply the functions in the wrong order. Remember: in (f ∘ g)(x), g is applied first, then f. The notation reads from the inside out: f(g(x)) means "g of x, then f of that result." Keeping this order straight is essential for getting the right answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Every input x in a function has a unique output y (passes the Vertical Line Test). This is the defining property of a function. If a relation has an input with two different outputs, it is not a function. The vertical line test is the graphical version of this requirement if any vertical line intersects the graph more than once, the graph is not a function.

• Domain = allowed inputs; Range = resulting outputs. The domain is the set of all inputs for which the function is defined, and the range is the set of all outputs the function can produce. Understanding both is essential for understanding the function's behavior and for graphing it.

• Exclude values that make denominators 0 or square roots negative. These are the two most common domain restrictions. Division by zero is undefined, and even roots of negative numbers are not real. Always check for these restrictions when finding the domain algebraically.

• Composition (f ∘ g)(x) = f(g(x)) evaluates the inner function first. Composition is a way of chaining functions together, and the order matters: (f ∘ g)(x) is generally not the same as (g ∘ f)(x). To evaluate a composition, work from the inside out: compute g(x) first, then apply f to the result.

• Function notation f(x) means "the value of f at x," not "f times x." The f is the name of the function, not a variable, and the parentheses indicate application, not multiplication. This is a common source of confusion, so always remember that f(x) is a single entity, not a product.

• Functions can be added, subtracted, multiplied, and divided, just like numbers. These operations are performed pointwise, and the domain of the resulting function is the intersection of the domains of the original functions (with additional restrictions for division).

• The domain of a function can be restricted by context as well as by algebra. In real-world applications, the domain may be limited by physical constraints (such as time being non-negative) even if the algebraic formula would allow other values. Always consider the context when finding the domain of a function in an application.

• Functions are the central objects of algebra and calculus. They describe relationships between quantities, they model real-world phenomena, and they are the foundation for equations, graphs, and derivatives. Mastering the concepts in this topic is essential for everything that follows in mathematics.
`,
  examples: [
    "Function check: {(0, 1), (1, 1), (2, 1)} is a function; {(1, 0), (1, 2)} is not.",
    "Evaluate f(x) = 4x - 7 at x = 3: f(3) = 4(3) - 7 = 5.",
    "Domain of f(x) = 1 / (x² - 9): x ≠ 3 and x ≠ -3.",
    "Domain of g(x) = √(6 - 2x): 6 - 2x ≥ 0 → x ≤ 3, or (-∞, 3].",
    "Vertical Line Test: A circle x² + y² = 9 fails the test, so it is not a function.",
    "Composition: If f(x) = x + 4 and g(x) = 2x, then (f ∘ g)(3) = f(6) = 10.",
  ],
};

export default topic;