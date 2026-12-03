const topic = {
  id: "triangles",
  title: "Triangles",
  summary:
    "Triangles are three-sided polygons whose interior angles always sum to 180°, classified by sides and angles and governed by congruence, similarity, and the Pythagorean Theorem.",
  details: `
A triangle is a closed three-sided polygon with three vertices and three interior angles. Triangles are the most rigid and structurally important shapes in geometry, engineering, and architecture.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CLASSIFYING TRIANGLES AND THE ANGLE-SUM PROPERTY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
By Side Lengths:
• Equilateral: All 3 sides are equal (and all 3 angles are 60°).
• Isosceles: At least 2 sides are equal (the angles opposite those sides, called base angles, are also equal).
• Scalene: All 3 sides have different lengths (and all 3 angles are different).

By Angle Measures:
• Acute Triangle: All 3 interior angles are less than 90°.
• Right Triangle: Has exactly one 90° angle.
• Obtuse Triangle: Has exactly one angle greater than 90°.

Triangle Angle-Sum Theorem:
The sum of the three interior angles of ANY triangle is always 180°:
  A + B + C = 180°.

Worked Example 1:
An isosceles triangle has a vertex angle of 44°. Find the measure of each base angle.
Step 1: Let each base angle be x.
Step 2: 44 + x + x = 180  =>  2x = 136  =>  x = 68°.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SIMILAR AND CONGRUENT TRIANGLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Congruent Triangles: Have the exact same size and shape (all corresponding sides and angles are equal).
• Similar Triangles: Have the same shape but not necessarily the same size.
  - Corresponding angles are equal.
  - Corresponding sides are proportional (have the same scale ratio).
  - AA Similarity Rule: If two angles of one triangle equal two angles of another triangle, the triangles are similar.

Worked Example 2 (Indirect Measurement):
A 6-foot-tall person casts a 4-foot shadow at the same time a nearby tree casts a 22-foot shadow. How tall is the tree?
Step 1: The sun's rays form similar right triangles, so heights and shadows are proportional:
  (Tree height) / 22 = 6 / 4
Step 2: Cross-multiply and solve:
  4 × (Tree height) = 132  =>  Tree height = 132 ÷ 4 = 33 feet.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE PYTHAGOREAN THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In any RIGHT triangle, the two sides forming the 90° angle are called legs (a and b), and the longest side opposite the 90° angle is the hypotenuse (c).

Pythagorean Theorem:
  a^2 + b^2 = c^2

Common Pythagorean Triples (whole-number right triangles):
• (3, 4, 5) and multiples like (6, 8, 10)
• (5, 12, 13)
• (8, 15, 17)

Worked Example 3:
A 13-foot ladder leans against a vertical wall with its base 5 feet from the wall. How high up the wall does the ladder reach?
Step 1: Here, a = 5, c = 13, and we need leg b:
  5^2 + b^2 = 13^2
  25 + b^2 = 169
Step 2: Solve for b:
  b^2 = 169 - 25 = 144  =>  b = sqrt(144) = 12 feet.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• The interior angles of any triangle always sum to 180°.
• Triangles are classified by sides (equilateral, isosceles, scalene) and by angles (acute, right, obtuse).
• Similar triangles have equal corresponding angles and proportional corresponding sides.
• For any right triangle with legs a, b and hypotenuse c: a^2 + b^2 = c^2.
`,
  examples: [
    "If two angles of a triangle are 52° and 73°, the third angle is 180° - (52° + 73°) = 55°.",
    "An equilateral triangle always has three 60° angles.",
    "A right triangle with legs 6 cm and 8 cm has hypotenuse sqrt(6^2 + 8^2) = sqrt(100) = 10 cm.",
    "A right triangle with hypotenuse 17 m and one leg 8 m has other leg sqrt(17^2 - 8^2) = sqrt(225) = 15 m.",
    "If Triangle ABC is similar to Triangle DEF with scale factor 3, and AB = 5, then DE = 15.",
  ],
};

export default topic;
