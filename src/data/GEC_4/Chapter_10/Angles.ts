const topic = {
  id: "angles",
  title: "Angles",
  summary:
    "An angle is formed by two rays sharing a common vertex, classified by its degree measure and its geometric relationships with adjacent, vertical, or parallel-line angles.",
  details: `
An angle is formed by two rays (the sides of the angle) that share a common endpoint called the vertex. Angles are commonly measured in degrees (°), where one full rotation around a point equals 360°.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CLASSIFYING ANGLES BY MEASURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Acute Angle: Measures greater than 0° and less than 90°.
• Right Angle: Measures exactly 90° (often marked with a small square at the vertex; formed by perpendicular lines).
• Obtuse Angle: Measures greater than 90° and less than 180°.
• Straight Angle: Measures exactly 180° (forms a straight line).
• Reflex Angle: Measures greater than 180° and less than 360°.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. ANGLE PAIRS: COMPLEMENTARY, SUPPLEMENTARY, AND VERTICAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Complementary Angles: Two angles whose measures add up to 90°.
  Example: 35° and 55° are complementary because 35° + 55° = 90°.
• Supplementary Angles: Two angles whose measures add up to 180°.
  Example: 110° and 70° are supplementary because 110° + 70° = 180°.
• Linear Pair: Two adjacent angles whose non-common sides form a straight line; they are always supplementary (sum = 180°).
• Vertical Angles: The opposite (non-adjacent) angles formed when two lines intersect. Vertical angles are ALWAYS equal in measure.

Worked Example 1:
Two angles are complementary. One angle measures (3x + 10)° and the other measures (2x - 5)°. Find both angles.
Step 1: Set their sum equal to 90°:
  (3x + 10) + (2x - 5) = 90
  5x + 5 = 90
Step 2: Solve for x:
  5x = 85  =>  x = 17.
Step 3: Find each angle:
  3(17) + 10 = 61°  and  2(17) - 5 = 29°. (Check: 61° + 29° = 90°.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. PARALLEL LINES CUT BY A TRANSVERSAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A transversal is a line that intersects two or more lines. When a transversal crosses two PARALLEL lines, eight angles are formed with special equal or supplementary relationships:
• Corresponding Angles (same relative position at each intersection): EQUAL.
• Alternate Interior Angles (between the parallel lines, opposite sides of transversal): EQUAL.
• Alternate Exterior Angles (outside the parallel lines, opposite sides of transversal): EQUAL.
• Same-Side (Consecutive) Interior Angles (between the parallel lines, same side): SUPPLEMENTARY (sum = 180°).

Worked Example 2:
Two parallel lines are cut by a transversal. If one acute angle measures 48°, what are the measures of the remaining seven angles?
Step 1: Every angle formed is either 48° or its supplement 180° - 48° = 132°.
Step 2: All four acute angles (vertical, corresponding, alternate interior/exterior to the 48° angle) measure 48°.
Step 3: All four obtuse angles measure 132°.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Angles are classified as acute (< 90°), right (= 90°), obtuse (90° to 180°), straight (= 180°), or reflex (> 180°).
• Complementary angles sum to 90°; supplementary angles sum to 180°.
• Intersecting lines create vertical angles that are always congruent (equal).
• When a transversal cuts parallel lines, corresponding, alternate interior, and alternate exterior angles are equal, while consecutive interior angles sum to 180°.
`,
  examples: [
    "The complement of a 28° angle is 90° - 28° = 62°.",
    "The supplement of a 115° angle is 180° - 115° = 65°.",
    "If two intersecting lines form an angle of 130°, the vertical angle opposite it is also 130°, and the two adjacent angles are each 50°.",
    "At 3:00 on an analog clock, the hour and minute hands form a 90° right angle.",
    "If two parallel rails are crossed by a diagonal brace at a 60° angle, the alternate interior angle is also 60°.",
  ],
};

export default topic;
