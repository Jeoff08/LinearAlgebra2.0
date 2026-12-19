// filename: graphing-functions.ts

const topic = {
  id: "graphing-functions",
  title: "Graphing Functions",
  summary:
    "Recognize parent toolkit functions, apply vertical and horizontal shifts, reflections, and stretches, and graph piecewise-defined functions.",
  details: `
Knowing the shapes of a few basic "toolkit" functions and how algebraic changes transform their graphs allows you to sketch complex functions quickly without plotting dozens of points. Graphing is one of the most powerful ways to understand functions. A graph turns an abstract algebraic formula into a visual picture that reveals the function's behavior at a glance: where it increases or decreases, where it reaches its maximum or minimum, where it crosses the axes, and how it behaves for very large or very small inputs. But plotting dozens of points by hand is tedious and error-prone. The key insight of this topic is that most functions you will encounter are transformations of a small number of basic "parent" functions. Once you know the shapes of these parent functions and the rules for shifting, reflecting, and stretching them, you can sketch almost any function quickly and accurately. This approach is sometimes called "transformational graphing," and it is one of the most useful skills in algebra and precalculus. The parent functions constant, linear, quadratic, cubic, square root, absolute value, and reciprocal are the building blocks of all polynomial, rational, radical, and absolute value functions. Understanding their graphs and transformations gives you a visual intuition that will serve you throughout mathematics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. BASIC TOOLKIT (PARENT) FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The seven parent functions listed below are the foundation of graphing. Each has a distinctive shape, domain, and range, and each is the simplest member of a larger family of functions. By memorizing these shapes, you gain a "mental library" of graphs that you can use to quickly sketch transformed functions without plotting points.

1. Constant Function: f(x) = c → Horizontal line through (0, c).

The constant function assigns the same output c to every input x. Its graph is a horizontal line at height c. The domain is all real numbers, and the range is the single value {c}. The constant function is the simplest parent function, but it is important because it is the basis for horizontal asymptotes and because it shows that a function can have a range consisting of a single value.

2. Identity (Linear) Function: f(x) = x → Diagonal line through (0, 0) with slope 1.

The identity function returns its input unchanged: f(x) = x. Its graph is the diagonal line that passes through the origin with slope 1, bisecting the first and third quadrants. The domain and range are both all real numbers. The identity function is the parent of all linear functions, which have the form f(x) = mx + b. By stretching, compressing, and shifting the identity function, you can obtain any straight line.

3. Squaring (Quadratic) Function: f(x) = x² → U-shaped parabola opening up, vertex at (0, 0).

The squaring function is the parent of all quadratic functions. Its graph is a parabola that opens upward, with its lowest point (the vertex) at the origin. The domain is all real numbers, and the range is [0, ∞). The parabola is symmetric about the y-axis, which makes x² an even function. The squaring function appears everywhere in mathematics and physics in the area of a circle (A = πr²), in the distance traveled by a falling object (d = ½gt²), and in the definition of variance in statistics.

4. Cubing Function: f(x) = x³ → S-shaped curve passing through (-1, -1), (0, 0), (1, 1).

The cubing function is the parent of all cubic functions. Its graph is an S-shaped curve that passes through the origin and extends from the third quadrant to the first quadrant. The domain and range are both all real numbers. Unlike the parabola, the cubic curve is not symmetric about the y-axis it has origin symmetry, which makes x³ an odd function. The cubing function grows much faster than the squaring function for large positive x, and it decreases much faster for large negative x.

5. Square Root Function: f(x) = √x → Half-parabola starting at (0, 0) going right; Domain [0, ∞), Range [0, ∞).

The square root function is the inverse of the squaring function (restricted to x ≥ 0). Its graph is the right half of a parabola opening to the right, starting at the origin. The domain is [0, ∞) because the square root of a negative number is not a real number, and the range is also [0, ∞) because the principal square root is always non-negative. The square root function grows more slowly than the identity function, which is why its graph flattens out as x increases.

6. Absolute Value Function: f(x) = |x| → V-shaped graph with vertex at (0, 0).

The absolute value function returns the distance of x from zero, so it is always non-negative. Its graph is a V-shape with its vertex at the origin, opening upward. The domain is all real numbers, and the range is [0, ∞). The absolute value function is symmetric about the y-axis, making it an even function. It is the parent of all absolute value functions, which are used to model situations involving distance, error, or deviation.

7. Reciprocal Function: f(x) = 1/x → Hyperbola in Quadrants I and III with asymptotes x = 0 and y = 0.

The reciprocal function is the parent of all rational functions of the form f(x) = 1/x. Its graph is a hyperbola with two branches, one in the first quadrant and one in the third quadrant. The domain is all real numbers except 0, and the range is all real numbers except 0. The reciprocal function has vertical and horizontal asymptotes at x = 0 and y = 0, respectively. As x approaches 0 from the right, f(x) grows without bound; as x approaches 0 from the left, f(x) decreases without bound. As x grows large, f(x) approaches 0. The reciprocal function is odd (it has origin symmetry) and is used to model inverse relationships, such as the relationship between pressure and volume in a gas (Boyle's Law).

These seven functions are the "alphabet" of graphing. Just as you can form thousands of words from a small alphabet, you can form thousands of function graphs from these seven parent shapes by applying transformations. Memorizing their shapes, domains, and ranges is the first step toward mastering graphing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. TRANSFORMATIONS OF GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given a parent function y = f(x) and constants c > 0, a > 0:

Transformations are the rules that tell you how to modify a parent function's graph to produce a new function. There are four types of transformations: vertical shifts, horizontal shifts, reflections, and stretches/compressions. Each type corresponds to a specific algebraic change to the function's formula, and each has a predictable effect on the graph. Understanding these rules is the key to graphing complex functions quickly and accurately.

1. Vertical Shifts (affect y, intuitive direction):
   • y = f(x) + c : Shift UP c units.
   • y = f(x) - c : Shift DOWN c units.

Vertical shifts move the entire graph up or down without changing its shape. The direction is intuitive: adding a positive constant shifts the graph up, and subtracting a positive constant shifts it down. For example, the graph of y = x² + 3 is the parabola y = x² shifted up 3 units, with its vertex moving from (0, 0) to (0, 3). Vertical shifts affect the y-coordinates of all points on the graph every point (x, y) moves to (x, y + c). This is why the direction is intuitive: you are directly adding to the output, so the graph moves in the direction of the sign of c.

2. Horizontal Shifts (affect x, OPPOSITE direction):
   • y = f(x - c) : Shift RIGHT c units.
   • y = f(x + c) : Shift LEFT c units.

Horizontal shifts move the graph left or right without changing its shape. The direction is the opposite of what you might expect: subtracting a positive constant inside the function shifts the graph right, and adding a positive constant shifts it left. For example, the graph of y = (x - 3)² is the parabola y = x² shifted right 3 units, with its vertex moving from (0, 0) to (3, 0). This reversal is a common source of confusion, but it has a simple explanation: to get the same output as the parent function at x = 0, you now need to input x = 3. So the entire graph shifts right by 3. The rule is: inside changes are "backwards" f(x - c) shifts right, f(x + c) shifts left.

3. Reflections:
   • y = -f(x) : Reflect across the x-axis (flip upside down).
   • y = f(-x) : Reflect across the y-axis (flip left-to-right).

Reflections flip the graph across an axis. The reflection y = -f(x) negates the output, so every point (x, y) moves to (x, -y). This flips the graph upside down across the x-axis. For example, y = -x² is the parabola y = x² reflected across the x-axis, opening downward instead of upward. The reflection y = f(-x) negates the input, so every point (x, y) moves to (-x, y). This flips the graph left-to-right across the y-axis. For example, y = √(-x) is the square root function reflected across the y-axis, extending to the left instead of the right. Reflections are useful for modeling situations where the direction of a relationship is reversed.

4. Vertical Stretches and Compressions:
   • y = a · f(x) :
     - If a > 1: Vertical stretch (narrower/steeper).
     - If 0 < a < 1: Vertical compression (wider/flatter).

Vertical stretches and compressions change the steepness of the graph by multiplying the output by a constant factor a. If a > 1, the graph is stretched vertically it becomes taller and narrower. For example, y = 2x² is a parabola that rises twice as fast as y = x², making it narrower. If 0 < a < 1, the graph is compressed vertically it becomes shorter and wider. For example, y = 0.5x² is a parabola that rises half as fast as y = x², making it wider. The factor a is sometimes called the "vertical scale factor." It does not change the domain or the basic shape of the graph, only its steepness.

When multiple transformations are applied to a parent function, the order matters. The standard order is: (1) horizontal shifts, (2) stretches/compressions, (3) reflections, (4) vertical shifts. This order corresponds to the order of operations in the function's formula: inside changes (horizontal shifts and reflections) first, then outside changes (stretches and vertical shifts). Following this order ensures that the graph is transformed correctly. In practice, it is often easiest to identify the transformations from the formula and apply them step by step, as shown in the worked example below.

Worked Example 1: Describe how to graph g(x) = -2(x - 3)² + 4 starting from f(x) = x².
1. Shift RIGHT 3 units: (x - 3)²
2. Vertical stretch by factor 2: 2(x - 3)²
3. Reflect across the x-axis: -2(x - 3)²
4. Shift UP 4 units: -2(x - 3)² + 4
The vertex moves from (0, 0) to (3, 4), opening downward.

This example shows the full transformation process for a quadratic function. Starting from the parent function f(x) = x², we apply four transformations in sequence. First, the (x - 3) inside the function shifts the graph right 3 units, moving the vertex from (0, 0) to (3, 0). Second, the coefficient 2 stretches the graph vertically by a factor of 2, making it narrower. Third, the negative sign reflects the graph across the x-axis, so it opens downward instead of upward. Fourth, the +4 outside the function shifts the graph up 4 units, moving the vertex from (3, 0) to (3, 4). The final graph is a downward-opening parabola with its vertex at (3, 4). This step-by-step approach makes it easy to sketch the graph without plotting individual points.

A common mistake is to apply the transformations in the wrong order. For example, if you shift up before reflecting, you get a different graph. The standard order horizontal shifts, stretches, reflections, vertical shifts ensures consistency. Another common mistake is to confuse horizontal and vertical shifts. Remember: inside changes are horizontal and "backwards," outside changes are vertical and "intuitive." Keeping these rules in mind will help you graph accurately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. EVEN AND ODD FUNCTIONS (SYMMETRY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Even Function: f(-x) = f(x) for all x in the domain.
  Graph is symmetric with respect to the y-axis (e.g., f(x) = x², f(x) = |x|).

An even function is one that is unchanged when you replace x with -x. In other words, f(-x) = f(x) for every x in the domain. Geometrically, this means the graph is symmetric about the y-axis: the left half of the graph is a mirror image of the right half. The classic examples are the squaring function (f(x) = x²) and the absolute value function (f(x) = |x|). Both are symmetric about the y-axis if you fold the graph along the y-axis, the two halves coincide. Even functions are common in mathematics and physics, where symmetry plays an important role.

• Odd Function: f(-x) = -f(x) for all x in the domain.
  Graph is symmetric with respect to the origin (e.g., f(x) = x³, f(x) = 1/x).

An odd function is one that changes sign when you replace x with -x: f(-x) = -f(x). Geometrically, this means the graph is symmetric about the origin: if you rotate the graph 180° about the origin, it looks the same. The classic examples are the cubing function (f(x) = x³) and the reciprocal function (f(x) = 1/x). Both have origin symmetry if you rotate the graph 180°, the two halves coincide. Odd functions are also common in mathematics and physics, especially in the study of periodic phenomena and in Fourier analysis.

To test whether a function is even, odd, or neither, substitute -x for x and simplify. If you get the original function, it is even. If you get the negative of the original function, it is odd. If you get neither, the function is neither even nor odd (most functions are neither). For example, f(x) = x² + 3 is even because f(-x) = (-x)² + 3 = x² + 3 = f(x). f(x) = x³ - 5x is odd because f(-x) = (-x)³ - 5(-x) = -x³ + 5x = -(x³ - 5x) = -f(x). f(x) = x² + x is neither even nor odd because f(-x) = x² - x, which is neither f(x) nor -f(x).

The symmetry of even and odd functions is more than a curiosity it is a powerful tool for graphing and for simplifying calculations. If you know a function is even, you only need to graph it for x ≥ 0, then reflect the result across the y-axis to get the full graph. If you know a function is odd, you only need to graph it for x ≥ 0, then rotate the result 180° to get the full graph. This can cut your work in half. In calculus, even and odd functions have special properties that simplify integration and differentiation. And in physics, symmetry principles often lead to conservation laws, which are among the deepest results in the subject.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PIECEWISE-DEFINED FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A piecewise function uses different formulas for different intervals of the domain.

A piecewise function is a function that is defined by different formulas on different parts of its domain. Instead of a single rule that applies everywhere, a piecewise function has a "menu" of rules, each one valid for a specific interval. Piecewise functions are used to model situations where the relationship between input and output changes abruptly for example, tax brackets, shipping rates, and utility bills often have different rates for different ranges of usage. They are also used in mathematics to define functions like the absolute value (which is piecewise: x if x ≥ 0, -x if x < 0) and the floor function (which rounds down to the nearest integer).

Graphing a piecewise function requires graphing each piece separately on its specified interval. The key is to pay attention to the endpoints: an open circle (○) means the endpoint is not included, and a closed circle (●) means it is included. The boundary between two pieces is where the "action" happens you need to check whether the pieces meet at a point (continuous) or have a jump (discontinuous). This is why piecewise functions are often used to model discontinuities in real-world phenomena, such as the sudden jump in price when you cross a threshold.

Worked Example 2: Evaluate and describe the graph of:
  f(x) = { x + 2   if x < 1
         { 4       if x ≥ 1
• For x < 1: Graph the line y = x + 2 ending with an OPEN circle at (1, 3).
• For x ≥ 1: Graph the horizontal ray y = 4 starting with a CLOSED circle at (1, 4).
• Check: f(0) = 0 + 2 = 2;  f(1) = 4;  f(5) = 4.

This example shows how to evaluate and graph a simple piecewise function. The function has two pieces: a line y = x + 2 for x < 1, and a constant y = 4 for x ≥ 1. To evaluate f(0), we use the first piece because 0 < 1, giving f(0) = 0 + 2 = 2. To evaluate f(1), we use the second piece because 1 ≥ 1, giving f(1) = 4. To evaluate f(5), we again use the second piece because 5 ≥ 1, giving f(5) = 4. The graph consists of a line segment from the left ending at (1, 3) with an open circle, and a horizontal ray starting at (1, 4) with a closed circle. The open circle at (1, 3) indicates that the point (1, 3) is not part of the graph, while the closed circle at (1, 4) indicates that (1, 4) is part of the graph. This "jump" at x = 1 is what makes the function discontinuous.

Piecewise functions are common in real-world applications. For example, a tax bracket system might be defined piecewise: 10% on income up to $10,000, 15% on income between $10,000 and $40,000, and so on. A shipping rate might be piecewise: $5 for packages up to 1 pound, $8 for packages up to 5 pounds, and so on. A utility bill might be piecewise: a fixed rate for the first 100 kWh, a higher rate for usage beyond that. In each case, the piecewise structure captures the fact that the relationship changes at certain thresholds. Understanding piecewise functions is therefore essential for modeling real-world phenomena accurately.

When graphing a piecewise function, it is helpful to graph each piece separately and then combine them. Pay attention to the endpoints use open circles for "less than" or "greater than" and closed circles for "less than or equal to" or "greater than or equal to." Check the function's value at the boundary points to see whether the pieces connect or have a gap. And always label the axes and the key points so that the graph is clear and accurate. With practice, graphing piecewise functions becomes straightforward, and the skill is valuable for understanding more complex functions in calculus and beyond.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Memorize the 7 parent shapes: c, x, x², x³, √x, |x|, and 1/x. These are the building blocks of all graphing. Knowing their shapes, domains, and ranges gives you a mental library that you can use to quickly sketch transformed functions.

• Outside changes (+ c, -f(x), a·f(x)) affect y vertically; inside changes (f(x - c), f(-x)) affect x horizontally (with shifts reversed). This is the fundamental rule of transformations. Outside changes are intuitive (up for +, down for -), while inside changes are reversed (right for -, left for +). Keeping this rule in mind will prevent most graphing errors.

• Even functions have y-axis symmetry; odd functions have origin symmetry. Even functions satisfy f(-x) = f(x), and odd functions satisfy f(-x) = -f(x). Symmetry can cut your graphing work in half and is important in calculus and physics.

• The standard order of transformations is: horizontal shifts, stretches/compressions, reflections, vertical shifts. This order corresponds to the order of operations in the function's formula and ensures consistency. Following it will help you graph accurately.

• Piecewise functions use different formulas on different intervals. Graph each piece separately, paying attention to open and closed circles at the boundaries. Piecewise functions are used to model real-world situations with abrupt changes, such as tax brackets and shipping rates.

• The vertex of a transformed parabola f(x) = a(x - h)² + k is at (h, k). This is a useful shortcut for graphing quadratics you can identify the vertex directly from the formula without completing the square. The sign of a determines whether the parabola opens upward (a > 0) or downward (a < 0), and the magnitude of a determines how narrow or wide it is.

• Vertical asymptotes and horizontal asymptotes are key features of rational functions. For the reciprocal function f(x) = 1/x, the asymptotes are x = 0 and y = 0. Transformations shift the asymptotes along with the graph, so identifying them is essential for accurate graphing.

• Practice is the key to mastery. Graphing is a skill that improves with repetition. Start with simple transformations and gradually work up to more complex functions. Use the parent shapes as anchors, apply the transformations step by step, and check your work by evaluating a few points. With enough practice, you will be able to sketch complex functions quickly and accurately.
`,
  examples: [
    "Shift f(x) = |x| left 4 and down 2: g(x) = |x + 4| - 2, vertex at (-4, -2).",
    "Reflect f(x) = √x across the x-axis and shift up 5: g(x) = -√x + 5.",
    "Domain and range of y = (x - 2)² + 3: Domain (-∞, ∞), Range [3, ∞).",
    "Even/Odd test for f(x) = x³ - 5x: f(-x) = -x³ + 5x = -(x³ - 5x) = -f(x) → Odd.",
    "Reading transformations: y = 3|x - 1| is stretched vertically by 3 and shifted right 1.",
    "Piecewise evaluation: For f(x) = { 2x if x ≤ 0; x² if x > 0 }, f(-3) = -6 and f(3) = 9.",
  ],
};

export default topic;