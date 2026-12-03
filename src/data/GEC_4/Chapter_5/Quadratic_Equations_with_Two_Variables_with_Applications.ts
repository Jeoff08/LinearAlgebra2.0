// filename: quadratic-equations-with-two-variables-with-applications.ts

const topic = {
  id: "quadratic-equations-with-two-variables-with-applications",
  title: "Quadratic Equations with Two Variables with Applications",
  summary: "Analyze and graph parabolas of the form y = ax² + bx + c, find vertices and intercepts, solve quadratic equations, and apply them to projectile and optimization problems.",
  details: `
When a variable is squared, relationships become curved rather than straight. A quadratic equation in two variables, y = ax² + bx + c (with a ≠ 0), graphs as a U-shaped curve called a parabola, which models projectile motion, satellite dishes, and revenue optimization.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. STANDARD AND VERTEX FORMS OF A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Standard Form: y = ax² + bx + c  (a ≠ 0)
• Direction of Opening:
  - If a > 0, the parabola opens UPWARD (vertex is a minimum).
  - If a < 0, the parabola opens DOWNWARD (vertex is a maximum).
• y-intercept: Set x = 0 → (0, c).
• Axis of Symmetry: Vertical line x = -b / (2a).
• Vertex (h, k):
  h = -b / (2a),   and   k = a(h)² + b(h) + c.

Vertex Form: y = a(x - h)² + k
• The vertex is directly (h, k) and the axis of symmetry is x = h.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SOLVING QUADRATIC EQUATIONS (FINDING X-INTERCEPTS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To find the x-intercepts of y = ax² + bx + c, set y = 0 and solve ax² + bx + c = 0 using:

1. Factoring (Zero-Product Property):
   If A · B = 0, then A = 0 or B = 0.
   Example: x² - 5x + 6 = 0 → (x - 2)(x - 3) = 0 → x = 2 or x = 3.

2. Quadratic Formula (works for all quadratics):
   x = [-b ± √(b² - 4ac)] / (2a)

   The discriminant Δ = b² - 4ac tells how many real x-intercepts exist:
   • Δ > 0: 2 distinct real x-intercepts.
   • Δ = 0: 1 real x-intercept (vertex sits on the x-axis).
   • Δ < 0: 0 real x-intercepts (parabola does not cross the x-axis).

Worked Example 1: Find the vertex, y-intercept, and x-intercepts of y = x² - 4x - 5.
• Opens upward (a = 1 > 0).
• Vertex: h = -(-4)/(2·1) = 2;  k = (2)² - 4(2) - 5 = 4 - 8 - 5 = -9. Vertex is (2, -9).
• y-intercept: (0, -5).
• x-intercepts (set y = 0): x² - 4x - 5 = 0 → (x - 5)(x + 1) = 0 → (5, 0) and (-1, 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. APPLICATIONS: PROJECTILE MOTION & OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Because the vertex is the highest point (when a < 0) or lowest point (when a > 0), finding the vertex solves maximum/minimum problems!

Worked Example 2 (Projectile Height): A ball is thrown upward with height h(t) = -16t² + 64t + 5 (height in feet, time t in seconds).
1. When does it reach its maximum height?
   t = -b / (2a) = -64 / (2(-16)) = -64 / -32 = 2 seconds.
2. What is the maximum height?
   h(2) = -16(2)² + 64(2) + 5 = -64 + 128 + 5 = 69 feet.

Worked Example 3 (Maximum Area): A farmer has 120 meters of fencing to enclose a rectangular pen against a barn (3 sides fenced). Find the maximum area.
  Let x = width of two sides, so length = 120 - 2x.
  Area A(x) = x(120 - 2x) = -2x² + 120x.
  Vertex at x = -120 / (2(-2)) = 30 meters.
  Maximum Area = -2(30)² + 120(30) = 1,800 square meters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• y = ax² + bx + c graphs as a parabola opening up (a > 0) or down (a < 0).
• Vertex x-coordinate is h = -b / (2a); plug h back in to get k.
• x-intercepts are found by solving ax² + bx + c = 0 via factoring or the quadratic formula.
• Optimization and projectile peak problems are solved by finding the vertex.
`,
  examples: [
    "Vertex of y = 2x² - 8x + 3: h = 8/4 = 2, k = 2(4) - 16 + 3 = -5 → (2, -5).",
    "Solve by factoring: x² + 7x + 12 = 0 → (x + 3)(x + 4) = 0 → x = -3, -4.",
    "Quadratic formula on x² - 2x - 4 = 0: x = [2 ± √(4 + 16)]/2 = 1 ± √5.",
    "Discriminant of y = x² + 4x + 5: Δ = 16 - 20 = -4 < 0 → no x-intercepts.",
    "Minimum cost C(x) = x² - 10x + 40 occurs at x = 10/2 = 5 units, with C(5) = 15.",
    "Vertex form: y = -3(x - 1)² + 7 opens downward with maximum value 7 at x = 1.",
  ],
};

export default topic;
