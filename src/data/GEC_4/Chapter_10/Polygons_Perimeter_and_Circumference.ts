const topic = {
  id: "polygons-perimeter-and-circumference",
  title: "Polygons, Perimeter, and Circumference",
  summary:
    "Polygons are closed straight-sided shapes whose interior angles follow a predictable sum formula, while perimeter and circumference measure the total distance around polygons and circles.",
  details: `
A polygon is a closed, two-dimensional figure made up of three or more straight line segments (sides) that meet only at their endpoints (vertices). Understanding polygon angle sums, perimeter, and circle circumference is essential for fencing, framing, and design.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. NAMING AND CLASSIFYING POLYGONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Polygons are named by their number of sides (n):
• 3 sides: Triangle
• 4 sides: Quadrilateral
• 5 sides: Pentagon
• 6 sides: Hexagon
• 7 sides: Heptagon
• 8 sides: Octagon
• 10 sides: Decagon
• 12 sides: Dodecagon

A Regular Polygon is both equilateral (all sides equal) and equiangular (all interior angles equal). Examples include an equilateral triangle, a square, and a regular stop-sign octagon.

Sum of Interior Angles of an n-gon:
Any n-sided polygon can be divided into (n - 2) triangles, so:
  Sum of interior angles = (n - 2) × 180°

For a REGULAR n-gon, each interior angle measures:
  Each angle = [(n - 2) × 180°] / n

Worked Example 1:
Find the sum of the interior angles of a regular hexagon (n = 6), and find the measure of each angle.
Step 1: Sum = (6 - 2) × 180° = 4 × 180° = 720°.
Step 2: Each angle = 720° ÷ 6 = 120°.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. QUADRILATERALS AND PERIMETER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Special Quadrilaterals (4-sided polygons, angle sum = 360°):
• Parallelogram: Opposite sides parallel and equal.
• Rectangle: Parallelogram with four 90° angles.
• Rhombus: Parallelogram with four equal sides.
• Square: Both a rectangle and a rhombus (four equal sides, four 90° angles).
• Trapezoid: At least one pair of parallel sides.

Perimeter (P): The total distance around the outside boundary of a polygon, found by summing all side lengths.
• Rectangle (length l, width w): P = 2l + 2w
• Square (side s): P = 4s
• Regular n-gon (side s): P = n × s

Worked Example 2:
A rectangular garden is 14 meters long and 9 meters wide. How much fencing is needed to enclose it?
Step 1: P = 2(14) + 2(9) = 28 + 18 = 46 meters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CIRCLES AND CIRCUMFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A circle is the set of all points in a plane at a fixed distance (the radius, r) from a center point. The diameter (d) passes through the center and equals twice the radius: d = 2r.

The ratio of any circle's circumference (C, the distance around it) to its diameter is the constant pi (π ≈ 3.14159):
  C = πd   or   C = 2πr

Worked Example 3:
A circular bicycle wheel has a diameter of 26 inches. How far does the bicycle travel in one full rotation of the wheel? (Use π ≈ 3.14.)
Step 1: C = πd ≈ 3.14 × 26 = 81.64 inches.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• The interior angles of an n-sided polygon always sum to (n - 2) × 180°.
• In a regular polygon, all sides and all angles are equal: each angle is [(n - 2) × 180°] / n.
• Perimeter is the sum of all exterior side lengths of a polygon, measured in linear units.
• Circumference is the perimeter of a circle: C = πd = 2πr.
`,
  examples: [
    "An octagon (n = 8) has interior angle sum (8 - 2) × 180° = 1,080°; each angle of a regular octagon is 135°.",
    "A square with side 7.5 cm has perimeter 4 × 7.5 = 30 cm.",
    "A triangle with sides 5 m, 8 m, and 10 m has perimeter 5 + 8 + 10 = 23 m.",
    "A circle with radius 5 cm has diameter 10 cm and circumference 2π(5) = 10π ≈ 31.42 cm.",
    "If a circle has circumference 62.8 m, its diameter is approximately 62.8 ÷ 3.14 = 20 m.",
  ],
};

export default topic;
