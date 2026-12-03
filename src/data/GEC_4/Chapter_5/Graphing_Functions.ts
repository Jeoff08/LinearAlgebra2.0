// filename: graphing-functions.ts

const topic = {
  id: "graphing-functions",
  title: "Graphing Functions",
  summary: "Recognize parent toolkit functions, apply vertical and horizontal shifts, reflections, and stretches, and graph piecewise-defined functions.",
  details: `
Knowing the shapes of a few basic "toolkit" functions—and how algebraic changes transform their graphs—allows you to sketch complex functions quickly without plotting dozens of points.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. BASIC TOOLKIT (PARENT) FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Constant Function: f(x) = c → Horizontal line through (0, c).
2. Identity (Linear) Function: f(x) = x → Diagonal line through (0, 0) with slope 1.
3. Squaring (Quadratic) Function: f(x) = x² → U-shaped parabola opening up, vertex at (0, 0).
4. Cubing Function: f(x) = x³ → S-shaped curve passing through (-1, -1), (0, 0), (1, 1).
5. Square Root Function: f(x) = √x → Half-parabola starting at (0, 0) going right; Domain [0, ∞), Range [0, ∞).
6. Absolute Value Function: f(x) = |x| → V-shaped graph with vertex at (0, 0).
7. Reciprocal Function: f(x) = 1/x → Hyperbola in Quadrants I and III with asymptotes x = 0 and y = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. TRANSFORMATIONS OF GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Given a parent function y = f(x) and constants c > 0, a > 0:

1. Vertical Shifts (affect y, intuitive direction):
   • y = f(x) + c : Shift UP c units.
   • y = f(x) - c : Shift DOWN c units.

2. Horizontal Shifts (affect x, OPPOSITE direction):
   • y = f(x - c) : Shift RIGHT c units.
   • y = f(x + c) : Shift LEFT c units.

3. Reflections:
   • y = -f(x) : Reflect across the x-axis (flip upside down).
   • y = f(-x) : Reflect across the y-axis (flip left-to-right).

4. Vertical Stretches and Compressions:
   • y = a · f(x) :
     - If a > 1: Vertical stretch (narrower/steeper).
     - If 0 < a < 1: Vertical compression (wider/flatter).

Worked Example 1: Describe how to graph g(x) = -2(x - 3)² + 4 starting from f(x) = x².
1. Shift RIGHT 3 units: (x - 3)²
2. Vertical stretch by factor 2: 2(x - 3)²
3. Reflect across the x-axis: -2(x - 3)²
4. Shift UP 4 units: -2(x - 3)² + 4
The vertex moves from (0, 0) to (3, 4), opening downward.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. EVEN AND ODD FUNCTIONS (SYMMETRY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Even Function: f(-x) = f(x) for all x in the domain.
  Graph is symmetric with respect to the y-axis (e.g., f(x) = x², f(x) = |x|).
• Odd Function: f(-x) = -f(x) for all x in the domain.
  Graph is symmetric with respect to the origin (e.g., f(x) = x³, f(x) = 1/x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PIECEWISE-DEFINED FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A piecewise function uses different formulas for different intervals of the domain.
Worked Example 2: Evaluate and describe the graph of:
  f(x) = { x + 2   if x < 1
         { 4       if x ≥ 1
• For x < 1: Graph the line y = x + 2 ending with an OPEN circle at (1, 3).
• For x ≥ 1: Graph the horizontal ray y = 4 starting with a CLOSED circle at (1, 4).
• Check: f(0) = 0 + 2 = 2;  f(1) = 4;  f(5) = 4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Memorize the 7 parent shapes: c, x, x², x³, √x, |x|, and 1/x.
• Outside changes (+ c, -f(x), a·f(x)) affect y vertically; inside changes (f(x - c), f(-x)) affect x horizontally (with shifts reversed).
• Even functions have y-axis symmetry; odd functions have origin symmetry.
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
