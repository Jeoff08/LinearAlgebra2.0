// filename: polygons-perimeter-and-circumference.ts

const topic = {
  id: "polygons-perimeter-and-circumference",
  title: "Polygons, Perimeter, and Circumference",
  summary:
    "Polygons are closed straight-sided shapes whose interior angles follow a predictable sum formula, while perimeter and circumference measure the total distance around polygons and circles.",
  details: `
A polygon is a closed, two-dimensional figure made up of three or more straight line segments (sides) that meet only at their endpoints (vertices). Understanding polygon angle sums, perimeter, and circle circumference is essential for fencing, framing, and design. This topic is the bridge between the foundational objects of geometry points, lines, and planes and the quantitative formulas that describe shapes. It is where geometry becomes measurable: the shapes are classified by their number of sides, the angles inside them follow a formula, and the distance around them can be computed exactly.

The defining properties of a polygon are worth stating carefully, because the definition excludes many shapes that look polygonal at first glance. A polygon must be closed (its sides must form a complete loop with no gaps), it must be made of straight line segments (no curves), and its sides must meet only at endpoints (no crossing sides). A circle is not a polygon because its boundary is curved. A star shape is not a simple polygon because its sides cross. A figure with a gap in its boundary is not a polygon because it is not closed. The three conditions closed, straight-sided, non-crossing are the definition, and they are worth checking before applying any of the formulas in this topic.

The angle-sum formula is the first quantitative result in the topic, and it is worth understanding where it comes from rather than memorizing it. Any n-sided polygon can be divided into (n − 2) triangles by drawing diagonals from a single vertex. Since the interior angles of each triangle sum to 180°, the interior angles of the polygon must sum to (n − 2) × 180°. The triangulation argument is the standard derivation, and it is the reason the formula works for every polygon, not just the regular ones. The formula is the same for a lopsided heptagon and a regular heptagon; the regularity affects only how the total is distributed among the individual angles.

The distinction between regular and irregular polygons is worth emphasizing because it determines whether the angle sum can be divided evenly. A regular polygon is both equilateral (all sides equal) and equiangular (all interior angles equal), and for a regular polygon, each interior angle is the angle sum divided by n. An irregular polygon has the same angle sum, but the individual angles are not equal, so the sum cannot be divided evenly. The formula for each angle of a regular polygon is a special case of the angle-sum formula, and it is worth understanding it that way rather than as a separate fact.

Perimeter is the one-dimensional analogue of area: it measures the distance around the boundary of a shape, in linear units. The perimeter of any polygon is the sum of its side lengths, and for special polygons (rectangles, squares, regular n-gons), the sum simplifies to a formula. Circumference is the perimeter of a circle, and it is computed from the radius or diameter using the constant π. The connection between perimeter and circumference is worth noting: both measure the distance around a shape, and the only difference is whether the boundary is made of straight segments or a curve.

This topic covers the definition and classification of polygons, the naming of polygons by number of sides, the distinction between regular and irregular polygons, the interior-angle-sum formula and its derivation by triangulation, the formula for each angle of a regular polygon, the special quadrilaterals and their properties, the perimeter formulas for rectangles, squares, and regular n-gons, the circumference formulas for circles, the relationship between diameter and radius, and a set of common errors that produce wrong angle sums or wrong perimeters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. NAMING AND CLASSIFYING POLYGONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Polygons are named by their number of sides (n):
- 3 sides: Triangle
- 4 sides: Quadrilateral
- 5 sides: Pentagon
- 6 sides: Hexagon
- 7 sides: Heptagon
- 8 sides: Octagon
- 9 sides: Nonagon
- 10 sides: Decagon
- 12 sides: Dodecagon

The names are worth learning because they are the standard vocabulary of geometry, and because they appear in contexts outside mathematics (a pentagon is a building in Washington, an octagon is a stop sign, and a hexagon is a bolt head or a honeycomb cell). The Greek prefixes are systematic: penta- means five, hexa- means six, hepta- means seven, okto- means eight, ennea- means nine, deka- means ten, and dodeka- means twelve. The systematic prefixes make the names easier to remember than they might first appear.

A Regular Polygon is both equilateral (all sides equal) and equiangular (all interior angles equal). Examples include an equilateral triangle, a square, and a regular stop-sign octagon.

The regularity condition is worth reading carefully because it requires both properties, not just one. A rhombus is equilateral (all sides equal) but not equiangular (its angles are not all equal), so it is not a regular polygon. A rectangle is equiangular (all angles equal to 90°) but not equilateral (its sides are not all equal unless it is a square), so it is not a regular polygon. A square has both properties, so it is regular. The two conditions together are what make the regular polygons special, and they are what make the "each angle" formula valid.

Sum of Interior Angles of an n-gon:
Any n-sided polygon can be divided into (n − 2) triangles, so:
  Sum of interior angles = (n − 2) × 180°

For a REGULAR n-gon, each interior angle measures:
  Each angle = [(n − 2) × 180°] / n

The triangulation derivation is worth understanding because it explains both the (n − 2) and the 180°. Pick any vertex of the polygon and draw diagonals from it to all the non-adjacent vertices. The polygon is divided into triangles, and counting the triangles gives (n − 2) of them. Each triangle's interior angles sum to 180°, so the polygon's interior angles sum to (n − 2) × 180°. The derivation is a one-line argument once the triangulation is seen, and it is much more memorable than the formula alone.

The angle-sum formula is worth checking against the shapes you already know. For a triangle (n = 3), the sum is (3 − 2) × 180° = 180°, which is the familiar triangle angle sum. For a quadrilateral (n = 4), the sum is (4 − 2) × 180° = 360°, which is the familiar quadrilateral angle sum. For a pentagon (n = 5), the sum is (5 − 2) × 180° = 540°; for a hexagon (n = 6), it is 720°; and for a decagon (n = 10), it is 1,440°. The pattern is that the sum increases by 180° for each additional side, which makes sense because each new side adds one more triangle to the triangulation.

Worked Example 1 (Triangle angle sum): Find the sum of the interior angles of a triangle.
- Sum = (3 − 2) × 180° = 1 × 180° = 180°.
- Interpretation: the interior angles of any triangle sum to 180°.

The example is the simplest case of the angle-sum formula. The formula gives 180°, which is the familiar triangle angle sum. The example is worth studying because it is the base case of the formula, and because the triangle angle sum is one of the most important facts in all of geometry.

Worked Example 2 (Quadrilateral angle sum): Find the sum of the interior angles of a quadrilateral.
- Sum = (4 − 2) × 180° = 2 × 180° = 360°.
- Interpretation: the interior angles of any quadrilateral sum to 360°.

The example shows the quadrilateral case. The sum is 360°, which is the familiar quadrilateral angle sum. The example is worth studying because the quadrilateral angle sum is used constantly in problems about rectangles, squares, and trapezoids, and because the formula's step from n = 3 to n = 4 adds exactly 180°.

Worked Example 3 (Pentagon angle sum): Find the sum of the interior angles of a pentagon.
- Sum = (5 − 2) × 180° = 3 × 180° = 540°.
- Interpretation: the interior angles of any pentagon sum to 540°.

The example shows the pentagon case. The sum is 540°, which is 180° more than the quadrilateral's 360°. The example is worth studying because the pattern (each additional side adds 180°) is visible, and because 540° is a common answer in polygon problems.

Worked Example 4 (Regular hexagon): Find the sum of the interior angles of a regular hexagon (n = 6), and find the measure of each angle.
- Step 1: Sum = (6 − 2) × 180° = 4 × 180° = 720°.
- Step 2: Each angle = 720° ÷ 6 = 120°.
- Interpretation: each interior angle of a regular hexagon is 120°.

The example is the standard regular-polygon computation. The sum is computed first, and then divided by the number of angles. The example is worth studying because it shows the two-step process for regular polygons: compute the sum, then divide. The answer of 120° is a useful benchmark because it is the angle of a honeycomb cell and a common bolt head.

Worked Example 5 (Regular octagon): Find the sum of the interior angles of a regular octagon (n = 8), and find the measure of each angle.
- Step 1: Sum = (8 − 2) × 180° = 6 × 180° = 1,080°.
- Step 2: Each angle = 1,080° ÷ 8 = 135°.
- Interpretation: each interior angle of a regular octagon is 135°.

The example shows the regular octagon computation. The sum is 1,080°, and each angle is 135°. The example is worth studying because the regular octagon is the shape of a stop sign, and because 135° is a useful benchmark for the regular-polygon angles.

Worked Example 6 (Regular decagon): Find the sum of the interior angles of a regular decagon (n = 10), and find the measure of each angle.
- Step 1: Sum = (10 − 2) × 180° = 8 × 180° = 1,440°.
- Step 2: Each angle = 1,440° ÷ 10 = 144°.
- Interpretation: each interior angle of a regular decagon is 144°.

The example shows the regular decagon computation. The sum is 1,440°, and each angle is 144°. The example is worth studying because the regular decagon is a less familiar shape, and because the computation is the same as the other regular-polygon examples only the number of sides changes.

Worked Example 7 (Irregular polygon): A pentagon has four angles of 100°, 110°, 120°, and 130°. Find the fifth angle.
- Step 1: The sum of the interior angles of a pentagon is 540°.
- Step 2: The sum of the four known angles is 100° + 110° + 120° + 130° = 460°.
- Step 3: The fifth angle is 540° − 460° = 80°.
- Interpretation: the fifth angle measures 80°.

The example shows an irregular polygon problem. The angle sum is used to find the missing angle, which is the standard application of the formula for irregular polygons. The example is worth studying because it shows that the angle-sum formula is useful even when the angles are not all equal, and because it is the most common type of problem involving irregular polygons.

Worked Example 8 (Finding the number of sides from the angle sum): A polygon has an interior angle sum of 1,260°. How many sides does it have?
- Step 1: Set (n − 2) × 180° = 1,260°.
- Step 2: Divide by 180°: n − 2 = 7.
- Step 3: Add 2: n = 9.
- Interpretation: the polygon has 9 sides (it is a nonagon).

The example shows the reverse computation: given the angle sum, find the number of sides. The formula is rearranged to solve for n, and the result is 9. The example is worth studying because the reverse computation is a common exam problem, and because it requires solving a linear equation rather than just evaluating a formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. QUADRILATERALS AND PERIMETER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Special Quadrilaterals (4-sided polygons, angle sum = 360°):
- Parallelogram: Opposite sides parallel and equal.
- Rectangle: Parallelogram with four 90° angles.
- Rhombus: Parallelogram with four equal sides.
- Square: Both a rectangle and a rhombus (four equal sides, four 90° angles).
- Trapezoid: At least one pair of parallel sides.

The hierarchy of quadrilaterals is worth understanding because the properties of the more general shapes carry over to the more specific ones. A parallelogram has opposite sides parallel and equal, and opposite angles equal. A rectangle adds the condition that all four angles are 90°, and it inherits all the parallelogram properties. A rhombus adds the condition that all four sides are equal, and it also inherits the parallelogram properties. A square is both a rectangle and a rhombus, so it has all the properties of both. The hierarchy is a set of nested conditions, and the inheritance of properties is what makes the hierarchy useful.

The trapezoid is the odd one out in the hierarchy, because it is not a special case of a parallelogram (it has only one pair of parallel sides, not two). The definition varies across textbooks some require exactly one pair of parallel sides, and others require at least one but the "at least one" version is more common in modern texts, because it makes the parallelogram a special case of the trapezoid. The definitional variation is worth noting, and the convention in this course is "at least one pair of parallel sides."

Perimeter (P): The total distance around the outside boundary of a polygon, found by summing all side lengths.
- Rectangle (length l, width w): P = 2l + 2w
- Square (side s): P = 4s
- Regular n-gon (side s): P = n × s

The perimeter formulas are all special cases of the general rule "sum all the side lengths." The rectangle formula is 2l + 2w because a rectangle has two sides of length l and two sides of length w. The square formula is 4s because a square has four sides of length s. The regular n-gon formula is n × s because a regular n-gon has n sides of length s. The general rule is the definition, and the formulas are shortcuts for the special cases, which is worth remembering so that the formulas do not need to be memorized independently.

Perimeter is measured in linear units (cm, m, ft, in.), not square units, because it is a distance rather than a coverage. The distinction from area is worth emphasizing: a shape can have a large perimeter and a small area (a long, thin rectangle), or a small perimeter and a large area (a square). The perimeter and the area are independent properties, and the units make the distinction visible linear units for perimeter, square units for area.

Worked Example 9 (Rectangle perimeter): A rectangular garden is 14 meters long and 9 meters wide. How much fencing is needed to enclose it?
- Step 1: P = 2(14) + 2(9) = 28 + 18 = 46 meters.
- Interpretation: 46 meters of fencing is needed.

The example is the standard rectangle perimeter computation. The length and width are substituted into the formula, and the result is in linear units. The example is worth studying because fencing problems are the most common real-world application of perimeter, and because the result of 46 meters is a plausible amount of fencing for a garden.

Worked Example 10 (Square perimeter): A square has a side length of 7.5 cm. Find its perimeter.
- P = 4s = 4 × 7.5 = 30 cm.
- Interpretation: the perimeter of the square is 30 centimeters.

The example shows the square perimeter formula as a special case of the general rule. The side is multiplied by 4, and the result is in centimeters. The example is worth studying because the square is the simplest polygon, and because the perimeter formula is the simplest of the special-case formulas.

Worked Example 11 (Triangle perimeter): A triangle has sides of 5 m, 8 m, and 10 m. Find its perimeter.
- P = 5 + 8 + 10 = 23 m.
- Interpretation: the perimeter of the triangle is 23 meters.

The example shows the triangle perimeter computation. The three sides are added, and the result is in meters. The example is worth studying because the triangle is the simplest polygon, and because the computation is a direct application of the definition (sum all the sides) without any formula shortcut.

Worked Example 12 (Regular hexagon perimeter): A regular hexagon has a side length of 6 inches. Find its perimeter.
- P = n × s = 6 × 6 = 36 inches.
- Interpretation: the perimeter of the regular hexagon is 36 inches.

The example shows the regular n-gon perimeter formula. The number of sides is multiplied by the side length, and the result is in inches. The example is worth studying because the regular n-gon formula is the most general of the perimeter formulas, and because the hexagon (honeycomb cell) is a common real-world shape.

Worked Example 13 (Finding a missing side): A rectangle has a perimeter of 50 cm and a length of 16 cm. Find its width.
- Step 1: P = 2l + 2w, so 50 = 2(16) + 2w = 32 + 2w.
- Step 2: Subtract 32: 2w = 18, so w = 9 cm.
- Interpretation: the width of the rectangle is 9 centimeters.

The example shows the reverse computation for a rectangle perimeter. The formula is rearranged to solve for the width, and the result is 9 cm. The example is worth studying because the reverse computation is a common exam problem, and because it requires solving a linear equation rather than just evaluating a formula.

Worked Example 14 (Comparing perimeters): A square and a rectangle have the same area of 36 cm². Compare their perimeters.
- Square: side = 6 cm (since 6² = 36), so P = 4(6) = 24 cm.
- Rectangle: possible dimensions include 3 cm × 12 cm, so P = 2(3) + 2(12) = 30 cm.
- The square has a smaller perimeter than the rectangle with the same area.
- In fact, for a given area, the square has the smallest perimeter of any rectangle.

The example shows that the perimeter depends on the shape, not just the area. The square and the rectangle have the same area but different perimeters. The example is worth studying because it illustrates the independence of perimeter and area, and because it shows that the square is the most "efficient" rectangle in terms of perimeter.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CIRCLES AND CIRCUMFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A circle is the set of all points in a plane at a fixed distance (the radius, r) from a center point. The diameter (d) passes through the center and equals twice the radius: d = 2r.

The ratio of any circle's circumference (C, the distance around it) to its diameter is the constant pi (π ≈ 3.14159):
  C = πd   or   C = 2πr

The number π is the defining constant of the circle, and it is worth understanding what it means. It is the ratio of the circumference to the diameter, and it is the same for every circle, regardless of size. The constancy of the ratio is the surprising fact it is not obvious that the ratio of a circle's circumference to its diameter should be the same for a coin and a planet and it is the fact on which the formula depends. The value of π is approximately 3.14159, and it is irrational, meaning it cannot be written as a fraction of integers and its decimal expansion never terminates or repeats.

The two formulas C = πd and C = 2πr are equivalent, because d = 2r. The choice between them depends on whether the diameter or the radius is given. If the diameter is given, use C = πd; if the radius is given, use C = 2πr. The formulas are worth knowing in both forms because different problems give different quantities, and using the wrong form produces a factor-of-2 error.

The circumference is the perimeter of a circle, and the connection between the two concepts is worth noting. The perimeter of a polygon is the sum of its side lengths; the circumference of a circle is the length of its curved boundary. Both measure the distance around a shape, and the only difference is whether the boundary is straight or curved. The circumference is measured in linear units, just like the perimeter of a polygon, and the units are a reminder that the circumference is a distance, not an area.

Worked Example 15 (Circumference from diameter): A circular bicycle wheel has a diameter of 26 inches. How far does the bicycle travel in one full rotation of the wheel? (Use π ≈ 3.14.)
- Step 1: C = πd ≈ 3.14 × 26 = 81.64 inches.
- Interpretation: the bicycle travels about 81.64 inches in one full rotation of the wheel.

The example is the standard circumference computation from the diameter. The diameter is multiplied by π, and the result is the distance traveled in one rotation. The example is worth studying because the bicycle wheel is a classic real-world application of circumference, and because the result of 81.64 inches is a plausible distance for a 26-inch wheel.

Worked Example 16 (Circumference from radius): A circle has a radius of 5 cm. Find its circumference. (Use π ≈ 3.14.)
- Step 1: d = 2r = 2(5) = 10 cm.
- Step 2: C = πd = π(10) = 10π ≈ 31.4 cm.
- Interpretation: the circumference of the circle is about 31.4 centimeters.

The example shows the circumference computation from the radius. The radius is doubled to find the diameter, and then the diameter is multiplied by π. The example is worth studying because the radius-to-diameter step is a common source of error using the radius directly in C = πd gives half the correct circumference and because the result of 31.4 cm is a useful benchmark for a circle of radius 5.

Worked Example 17 (Finding diameter from circumference): A circle has a circumference of 62.8 m. Find its diameter. (Use π ≈ 3.14.)
- Step 1: C = πd, so d = C / π ≈ 62.8 / 3.14 = 20 m.
- Interpretation: the diameter of the circle is about 20 meters.

The example shows the reverse computation: given the circumference, find the diameter. The formula is rearranged to solve for d, and the result is 20 m. The example is worth studying because the reverse computation is a common exam problem, and because it shows that the same formula can be used in both directions.

Worked Example 18 (Finding radius from circumference): A circle has a circumference of 31.4 cm. Find its radius. (Use π ≈ 3.14.)
- Step 1: C = 2πr, so r = C / (2π) ≈ 31.4 / 6.28 = 5 cm.
- Step 2: Check: d = 2r = 10 cm, and C = πd = π(10) ≈ 31.4 cm. ✓
- Interpretation: the radius of the circle is about 5 centimeters.

The example shows the reverse computation for the radius. The formula C = 2πr is rearranged to solve for r, and the result is 5 cm. The example is worth studying because the reverse computation for the radius is slightly more involved than the reverse computation for the diameter, and because the check confirms the result.

Worked Example 19 (Circumference with exact π): A circle has a radius of 7 inches. Find its circumference in exact form and as a decimal approximation.
- Exact: C = 2πr = 2π(7) = 14π inches.
- Approximate: 14 × 3.14159 ≈ 43.98 inches.
- Interpretation: the exact circumference is 14π inches, which is about 44 inches.

The example shows the exact form of the circumference. Leaving the answer as 14π is sometimes preferred because it is exact and because the π can cancel in later computations. The example is worth studying because exact answers are common in geometry, and because the decimal approximation should be given to a reasonable number of places.

Worked Example 20 (Comparing circumference and perimeter): A circle has a radius of 5 cm, and a square has a side of 10 cm. Compare their circumferences/perimeters.
- Circle: C = 2π(5) = 10π ≈ 31.4 cm.
- Square: P = 4(10) = 40 cm.
- The square has a larger perimeter than the circle, even though the circle's diameter (10 cm) equals the square's side (10 cm).

The example compares the circumference of a circle with the perimeter of a square. The square's perimeter is larger, even though the circle's diameter equals the square's side. The example is worth studying because it shows that the circle is the most "efficient" shape in terms of enclosing area for a given perimeter a fact that is used in optimization problems and in nature (bubbles, cells, and planets are round for this reason).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CHOOSING THE RIGHT FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The formulas in this topic are not interchangeable, and the choice among them depends on the shape of the figure and the quantities that are given.

• Use the angle-sum formula (n − 2) × 180° when the shape is a polygon, and the sum of the interior angles is needed. The formula works for any polygon, regular or irregular.

• Use the each-angle formula [(n − 2) × 180°] / n when the shape is a regular polygon, and the measure of a single interior angle is needed. The formula is a special case of the angle-sum formula.

• Use the perimeter formulas (P = 2l + 2w, P = 4s, P = n × s) when the shape is a polygon, and the distance around it is needed. The formulas are shortcuts for summing the side lengths.

• Use the circumference formulas (C = πd, C = 2πr) when the shape is a circle, and the distance around it is needed. Choose the form based on whether the diameter or the radius is given.

• Use the general rule (sum all side lengths) when the polygon is irregular, and no formula shortcut applies. The general rule always works, and the formulas are just shortcuts for special cases.

Worked Example 21 (Choosing the formula): For each situation, state which formula is appropriate and explain why.
- A regular pentagon with side 8 cm: perimeter P = n × s = 5 × 8 = 40 cm, because the polygon is regular.
- A circle with radius 3 m: circumference C = 2πr = 2π(3) = 6π ≈ 18.85 m, because the radius is given.
- A quadrilateral with angles 80°, 90°, 100°, and an unknown fourth angle: angle sum = 360°, so the fourth angle is 360° − 270° = 90°, because the shape is a quadrilateral.
- An irregular hexagon with sides 3, 4, 5, 6, 7, and 8 cm: perimeter = 3 + 4 + 5 + 6 + 7 + 8 = 33 cm, because the hexagon is irregular and the general rule applies.
- A regular octagon: each angle = [(8 − 2) × 180°] / 8 = 135°, because the polygon is regular and the each-angle formula applies.

The example shows the choice of formula applied to five situations. In each case, the choice follows from the shape of the figure (polygon or circle), the regularity (regular or irregular), and the quantities that are given. The example is worth studying because the choice is a decision, not a formula, and because the decision should be made before the arithmetic is performed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the angle-sum formula or from confusing the perimeter and area formulas.

• Forgetting to subtract 2 in the angle-sum formula. The formula is (n − 2) × 180°, not n × 180°. Using n × 180° overstates the sum by 360°, and the error is common enough to warrant a check: a triangle should give 180°, and a quadrilateral should give 360°.

• Dividing the angle sum by n for an irregular polygon. The each-angle formula [(n − 2) × 180°] / n applies only to regular polygons. For an irregular polygon, the individual angles are not equal, so the sum cannot be divided evenly.

• Confusing the perimeter and area formulas. Perimeter is the distance around a shape (linear units), and area is the coverage inside a shape (square units). The formulas are different, and the units are the warning sign: an answer in square units is an area, and an answer in linear units is a perimeter.

• Using the radius instead of the diameter in C = πd. The formula C = πd requires the diameter, not the radius. If the radius is given, use C = 2πr, or double the radius first. Using the radius directly in C = πd gives half the correct circumference.

• Using the diameter instead of the radius in C = 2πr. The formula C = 2πr requires the radius, not the diameter. If the diameter is given, use C = πd, or halve the diameter first. Using the diameter directly in C = 2πr gives twice the correct circumference.

• Forgetting to convert units before computing. A rectangle with one side in meters and one side in centimeters must have the units converted to a common unit before the perimeter is computed, or the result will be in mixed units and will be wrong.

• Reporting the answer without units. A perimeter or circumference answer must have linear units (cm, m, ft, in.), and an angle-sum answer must have degrees (°). A number without units is incomplete.

• Rounding π too aggressively. Using π ≈ 3 gives a result that is off by about 4.5%, which can be significant for large circles. Use π ≈ 3.14 or π ≈ 3.14159 depending on the precision required, and state the value used.

• Assuming the figure is to scale in a diagram. Diagrams are often not drawn to scale, so the side lengths and angles should be taken from the given measurements, not from the visual appearance of the figure.

• Forgetting that a square is a special case of both a rectangle and a rhombus. The properties of the square include all the properties of the rectangle and the rhombus, and forgetting the inheritance can lead to missed properties or wrong conclusions.

Every one of these errors disappears if the correct formula is chosen before the arithmetic is performed, the units are checked, and the answer is compared with the expected magnitude.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A polygon is a closed, straight-sided, non-self-intersecting figure. Polygons are named by their number of sides: triangle (3), quadrilateral (4), pentagon (5), hexagon (6), heptagon (7), octagon (8), nonagon (9), decagon (10), dodecagon (12).

• A regular polygon is both equilateral and equiangular. A rhombus and a rectangle are not regular because they satisfy only one of the two conditions.

• The interior angles of an n-sided polygon always sum to (n − 2) × 180°. The formula follows from dividing the polygon into (n − 2) triangles by drawing diagonals from one vertex.

• In a regular polygon, each angle is [(n − 2) × 180°] / n. The each-angle formula applies only to regular polygons, not to irregular ones.

• The special quadrilaterals are the parallelogram, rectangle, rhombus, square, and trapezoid. The square is both a rectangle and a rhombus, and it inherits the properties of both.

• Perimeter is the sum of all exterior side lengths of a polygon, measured in linear units. The formulas are P = 2l + 2w for a rectangle, P = 4s for a square, and P = n × s for a regular n-gon.

• Circumference is the perimeter of a circle: C = πd = 2πr. Choose the form based on whether the diameter or the radius is given, and be careful not to mix them up.

• π is the ratio of a circle's circumference to its diameter, and it is the same for every circle. Its value is approximately 3.14159, and it is irrational.

• Perimeter and area are independent properties of a shape. A shape can have a large perimeter and a small area (a long, thin rectangle), or a small perimeter and a large area (a square). The units linear for perimeter, square for area make the distinction visible.

• For a given area, the square has the smallest perimeter of any rectangle, and the circle has the smallest circumference of any shape. This "efficiency" is why circles appear so often in nature and in design.

• The choice among the angle-sum formula, the each-angle formula, the perimeter formulas, and the circumference formulas depends on the shape of the figure, the regularity of the polygon, and the quantities that are given. The choice is a decision, not a formula, and the decision determines whether the answer is in degrees, linear units, or square units.
`,
  examples: [
    "An octagon (n = 8) has interior angle sum (8 - 2) × 180° = 1,080°; each angle of a regular octagon is 135°.",
    "A regular hexagon (n = 6) has interior angle sum 720°, and each angle is 120°.",
    "A regular pentagon (n = 5) has interior angle sum 540°, and each angle is 108°.",
    "A regular decagon (n = 10) has interior angle sum 1,440°, and each angle is 144°.",
    "A triangle has angle sum 180°, and a quadrilateral has angle sum 360°.",
    "A pentagon has four angles of 100°, 110°, 120°, and 130°; the fifth angle is 540° - 460° = 80°.",
    "A polygon with interior angle sum 1,260° has (n - 2) × 180° = 1,260°, so n - 2 = 7 and n = 9 sides.",
    "A square with side 7.5 cm has perimeter 4 × 7.5 = 30 cm.",
    "A rectangle 14 m by 9 m has perimeter 2(14) + 2(9) = 46 m.",
    "A triangle with sides 5 m, 8 m, and 10 m has perimeter 5 + 8 + 10 = 23 m.",
    "A regular hexagon with side 6 in. has perimeter 6 × 6 = 36 in.",
    "A rectangle with perimeter 50 cm and length 16 cm has width 9 cm: 50 = 32 + 2w gives w = 9.",
    "A circle with radius 5 cm has diameter 10 cm and circumference 2π(5) = 10π ≈ 31.42 cm.",
    "A circle with diameter 26 in. has circumference π(26) ≈ 81.64 in., which is the distance the bicycle travels in one rotation.",
    "A circle with circumference 62.8 m has diameter 62.8 ÷ 3.14 = 20 m.",
    "A circle with circumference 31.4 cm has radius 31.4 ÷ (2π) ≈ 5 cm.",
    "A circle with radius 7 in. has exact circumference 14π in. ≈ 43.98 in.",
    "A square of side 10 cm has perimeter 40 cm, while a circle of diameter 10 cm has circumference 10π ≈ 31.4 cm; the square has the larger perimeter.",
    "A square and a rectangle can have the same area but different perimeters; for a given area, the square has the smallest perimeter.",
    "A rhombus is equilateral but not equiangular, so it is not a regular polygon.",
    "A rectangle is equiangular but not equilateral, so it is not a regular polygon.",
    "A square is both equilateral and equiangular, so it is a regular polygon.",
    "The formula (n - 2) × 180° gives 180° for n = 3 and 360° for n = 4, which are the familiar triangle and quadrilateral angle sums.",
    "Each additional side of a polygon adds 180° to the interior angle sum, because each new side adds one more triangle to the triangulation.",
    "The π in the circumference formula is the same for every circle, which is why the formula works regardless of the circle's size.",
    "Reporting a perimeter in square units or an area in linear units is a units error; the units are the warning sign.",
    "Using π ≈ 3 instead of π ≈ 3.14159 gives a result that is off by about 4.5%, which matters for large circles.",
  ],
};

export default topic;