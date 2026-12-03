// filename: functions.ts

const topic = {
  id: "functions",
  title: "Functions",
  summary: "Distinguish functions from general relations, determine domain and range, use function notation f(x), and evaluate compositions and operations on functions.",
  details: `
A function is one of the most central concepts in mathematics: a rule that assigns to each input exactly one output. Functions describe how one quantity depends on another—from temperature over time to compound interest.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. RELATIONS AND FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Relation: Any set of ordered pairs (x, y).
  - Domain: Set of all first coordinates (inputs, x-values).
  - Range: Set of all second coordinates (outputs, y-values).

• Function: A relation in which EVERY element x in the domain is paired with EXACTLY ONE element y in the range. (No x-value can repeat with two different y-values.)

Worked Example 1: Determine whether each relation is a function.
• A = {(1, 4), (2, 7), (3, 4)}: YES, it is a function (each x is unique; y-values are allowed to repeat).
• B = {(2, 5), (2, 9), (4, 1)}: NO, not a function (input x = 2 maps to both 5 and 9).

Vertical Line Test (for Graphs):
A graph represents a function if and only if NO vertical line intersects the graph at more than one point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FUNCTION NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
We write y = f(x), read "f of x," where:
• f is the name of the function (NOT a variable multiplying x!).
• x is the independent variable (input).
• f(x) is the dependent variable (output).

Worked Example 2: Given f(x) = 2x² - 3x + 1, find f(-2) and f(a + 1).
• f(-2) = 2(-2)² - 3(-2) + 1 = 2(4) + 6 + 1 = 15.
• f(a + 1) = 2(a + 1)² - 3(a + 1) + 1
           = 2(a² + 2a + 1) - 3a - 3 + 1
           = 2a² + 4a + 2 - 3a - 2
           = 2a² + a.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FINDING DOMAIN ALGEBRAICALLY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Unless restricted by context, the domain of a real-valued function is all real numbers EXCEPT values that cause:
1. Division by zero (set denominator ≠ 0).
2. Even roots of negative numbers (set radicand ≥ 0).

Worked Example 3: Find the domain of each function.
• g(x) = 5 / (x - 4): Denominator x - 4 ≠ 0 → x ≠ 4. Domain: (-∞, 4) ∪ (4, ∞).
• h(x) = √(x + 3): Radicand x + 3 ≥ 0 → x ≥ -3. Domain: [-3, ∞).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. OPERATIONS AND COMPOSITION OF FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Sum/Difference/Product/Quotient:
  (f + g)(x) = f(x) + g(x)
  (f - g)(x) = f(x) - g(x)
  (f · g)(x) = f(x) · g(x)
  (f / g)(x) = f(x) / g(x),  g(x) ≠ 0

• Function Composition:
  (f ∘ g)(x) = f(g(x))   ("apply g first, then apply f to the result")

Worked Example 4: Let f(x) = 3x - 2 and g(x) = x² + 1. Find (f ∘ g)(2) and (g ∘ f)(x).
• (f ∘ g)(2) = f(g(2)) = f(2² + 1) = f(5) = 3(5) - 2 = 13.
• (g ∘ f)(x) = g(f(x)) = g(3x - 2) = (3x - 2)² + 1 = 9x² - 12x + 5.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Every input x in a function has a unique output y (passes the Vertical Line Test).
• Domain = allowed inputs; Range = resulting outputs.
• Exclude values that make denominators 0 or square roots negative.
• Composition (f ∘ g)(x) = f(g(x)) evaluates the inner function first.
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
