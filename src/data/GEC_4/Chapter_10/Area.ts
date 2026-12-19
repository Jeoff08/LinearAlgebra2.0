// filename: area.ts

const topic = {
  id: "area",
  title: "Area",
  summary:
    "Area formulas calculate the two-dimensional space inside rectangles, parallelograms, triangles, trapezoids, circles, and composite figures.",
  details: `
Area measures the number of unit squares that fit inside a closed two-dimensional figure. Every polygon area formula builds logically from the area of a rectangle. That sentence is the organizing idea of the whole topic: the rectangle is the fundamental unit of area, and every other formula parallelogram, triangle, trapezoid, even the circle can be derived from the rectangle by rearranging, doubling, or halving.

The tiling interpretation is the reason the formulas work. A rectangle that is 5 units long and 3 units wide can be tiled by a grid of unit squares: 5 squares across and 3 squares down, for a total of 15 squares. Each square has area 1 square unit, so the rectangle has area 15 square units. The formula A = l × w is simply a shortcut for counting the squares in the grid. Every other polygon formula is a variation on this counting idea a parallelogram is a rectangle that has been "sheared," a triangle is half of a parallelogram, and a trapezoid is the average of two rectangles.

The perpendicular height is the concept that trips up more students than any other in this topic. In a parallelogram, the height is the perpendicular distance between the bases, not the length of the slanted side. In a triangle, the height is the perpendicular distance from the vertex to the base line, not the length of either side. In a trapezoid, the height is the perpendicular distance between the parallel bases. The reason is that area is a measure of coverage, and the perpendicular distance is what determines how many unit squares fit; a slanted side overstates the actual coverage. Getting the height right is the single most important skill in this topic.

The circle is the one formula that does not follow directly from the rectangle, and it deserves separate attention. The area of a circle is A = πr^2, where r is the radius, not the diameter. The π in the formula is the constant ratio of a circle's circumference to its diameter (approximately 3.14159), and the r^2 in the formula reflects the fact that area scales with the square of the linear dimension. Doubling the radius quadruples the area, and tripling the radius multiplies the area by nine. This scaling behavior is worth understanding because it explains why a 14-inch pizza has four times the area of a 7-inch pizza, not twice.

Composite figures are the practical application of the topic. Most real-world shapes are not simple rectangles or circles they are combinations of them. A running track is a rectangle with two semicircles on the ends. A house plan is a rectangle with a triangular roof. A shaded region is a square with a circular hole. The standard approach is to decompose the figure into basic shapes (addition) or to find a larger shape and subtract the unwanted parts (subtraction), and the choice between the two methods depends on which is simpler for the figure at hand.

This topic covers the meaning of area and square units, the area formula for rectangles and squares, the area formula for parallelograms and the role of the perpendicular height, the area formula for triangles and its derivation from the parallelogram, the area formula for trapezoids and its interpretation as an average, the area of a circle and the radius-versus-diameter distinction, the two methods for composite figures, and a set of common errors that produce wrong areas or wrong units.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. AREA FORMULAS FOR POLYGONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Rectangle (length l, width w):
  A = l × w

- Square (side s):
  A = s^2

- Parallelogram (base b, perpendicular height h):
  A = b × h
  (Note: h is the perpendicular height, NOT the slanted side!)

- Triangle (base b, perpendicular height h):
  A = (1/2) × b × h
  (Every triangle is half of a parallelogram with the same base and height.)

- Trapezoid (parallel bases b1 and b2, perpendicular height h):
  A = (1/2) × (b1 + b2) × h

The formulas are worth learning as a family rather than as five separate facts. The rectangle is the anchor: A = l × w. The square is a rectangle with l = w = s, so A = s × s = s^2. The parallelogram is a rectangle whose slanted side has been pushed over, but whose base and perpendicular height are unchanged, so A = b × h. The triangle is half of a parallelogram (two congruent triangles tile a parallelogram), so A = (1/2) × b × h. The trapezoid is the average of two parallel bases times the height, which is the parallelogram formula applied to the average base. Each formula follows from the previous one, and seeing the chain is more useful than memorizing the formulas independently.

The parallelogram formula deserves a note about why the slanted side is not used. If you take a parallelogram and cut off a triangular piece from one end, you can slide it to the other end to form a rectangle. The rectangle has the same base and the same perpendicular height as the parallelogram, so the area is unchanged. The slanted side, by contrast, is longer than the height, and using it would overstate the area. The cut-and-slide argument is the standard derivation, and it is worth understanding because it shows that the parallelogram formula is really the rectangle formula in disguise.

The triangle formula follows from the parallelogram by a similar argument. Two congruent triangles can be placed together to form a parallelogram with the same base and height, so each triangle is half of that parallelogram. The (1/2) factor is not arbitrary it is the result of the two-triangles-to-one-parallelogram relationship. The formula is worth remembering as "half of base times height," and the reason is worth remembering as "half of a parallelogram."

The trapezoid formula is the least intuitive of the five, but it has a clean interpretation: A = (1/2)(b1 + b2)h is the parallelogram formula with the base taken as the average of the two parallel bases. If b1 = b2, the trapezoid becomes a parallelogram and the formula reduces to A = b × h. If one base shrinks to zero, the trapezoid becomes a triangle and the formula reduces to A = (1/2) × b × h. The two reductions are checks that the formula is correct, and they show that the trapezoid formula contains the parallelogram and triangle formulas as special cases.

Worked Example 1 (Rectangle): A rectangle is 12 m by 5 m. Find its area.
- A = l × w = 12 × 5 = 60 m^2.
- Interpretation: the rectangle covers 60 square meters.

The example is the simplest area computation. The length and width are multiplied, and the result is in square meters. The example is worth studying because every other formula in the topic reduces to this one, and because the units (m^2) are part of the answer a number without units is incomplete.

Worked Example 2 (Square): A square has a side length of 9 cm. Find its area.
- A = s^2 = 9^2 = 81 cm^2.
- Interpretation: the square covers 81 square centimeters.

The example shows the square formula as a special case of the rectangle formula. The side is squared, and the result is in square centimeters. The example is worth studying because the square formula is the only one that uses a single measurement, and because squaring the side is the geometric meaning of "area scales with the square of the linear dimension."

Worked Example 3 (Parallelogram): A parallelogram has a base of 11 ft and a perpendicular height of 6 ft. Find its area.
- A = b × h = 11 × 6 = 66 ft^2.
- Interpretation: the parallelogram covers 66 square feet.

The example shows the parallelogram formula with the perpendicular height. The base and height are multiplied, and the result is in square feet. The example is worth studying because it is the first formula where the perpendicular height matters, and because the slanted side is not used even though it might be given in a diagram.

Worked Example 4 (Triangle): A triangle has a base of 9 cm and a perpendicular height of 8 cm. Find its area.
- A = (1/2) × b × h = (1/2)(9)(8) = 36 cm^2.
- Interpretation: the triangle covers 36 square centimeters, which is half of the 72 cm^2 parallelogram with the same base and height.

The example shows the triangle formula and its relationship to the parallelogram. The base and height are multiplied and halved, and the result is half of the corresponding parallelogram area. The example is worth studying because the (1/2) factor is the most common source of error in triangle problems (students sometimes forget it), and because the comparison with the parallelogram makes the factor meaningful.

Worked Example 5 (Trapezoid): A trapezoid has parallel bases of 10 cm and 16 cm, and a height of 7 cm. Find its area.
- Step 1: Substitute into A = (1/2)(b1 + b2)h: A = (1/2)(10 + 16)(7).
- Step 2: Simplify: (1/2)(26)(7) = 13 × 7 = 91 cm^2.
- Interpretation: the trapezoid covers 91 square centimeters.

The example is the standard trapezoid computation. The bases are added, the sum is halved, and the result is multiplied by the height. The example is worth studying because the order of operations matters the bases are added before halving and because 91 cm^2 is a plausible area for a trapezoid with those dimensions.

Worked Example 6 (Trapezoid with a check): Verify the trapezoid formula by checking that it reduces to the parallelogram and triangle formulas.
- If b1 = b2 = b, then A = (1/2)(b + b)h = (1/2)(2b)h = bh, which is the parallelogram formula.
- If b2 = 0, then A = (1/2)(b1 + 0)h = (1/2)b1h, which is the triangle formula.
- The trapezoid formula contains both the parallelogram and triangle formulas as special cases.

The example shows the trapezoid formula's two reductions. The reductions are a check on the formula and a way to see that the trapezoid formula is the most general of the three. The example is worth studying because the reductions make the formula memorable if you forget it, you can reconstruct it from the parallelogram and triangle cases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. AREA OF A CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a circle with radius r (where r = d / 2):
  A = πr^2

Always be careful to use the RADIUS, not the diameter! If given the diameter d, divide by 2 first.

The circle formula is the one formula that does not follow directly from the rectangle, and it is worth understanding where it comes from. The standard derivation is a limiting argument: if you cut a circle into many thin sectors and rearrange them, the sectors approximate a parallelogram whose base is half the circumference (πr) and whose height is the radius (r). The area of that parallelogram is (πr)(r) = πr^2. The derivation is worth knowing because it explains both the π and the r^2 in the formula, and because it shows that the circle formula is not an arbitrary fact but a consequence of the same tiling idea that underlies every other formula.

The distinction between radius and diameter is the most common error in circle problems, and it is worth stating explicitly: the radius is the distance from the center to the edge, and the diameter is the distance across the circle through the center. The diameter is twice the radius, so r = d / 2. Using the diameter in place of the radius gives an area that is four times too large (because (d/2)^2 = d^2/4, and using d^2 instead of (d/2)^2 multiplies by 4). The error is common and the factor is large, which is why the radius-versus-diameter check is worth performing on every circle problem.

The scaling behavior of the circle formula is worth emphasizing. Because area scales with the square of the linear dimension, doubling the radius quadruples the area, tripling the radius multiplies the area by nine, and halving the radius divides the area by four. This is why a 14-inch pizza has four times the area of a 7-inch pizza, not twice, and why a larger pizza is often a better deal per square inch. The scaling behavior applies to every shape, not just circles doubling every dimension of any figure multiplies its area by four and it is one of the most useful facts in geometry.

Worked Example 7 (Circle with radius given): A circle has a radius of 10 m. Find its area, using π ≈ 3.1416.
- A = πr^2 = π(10^2) = 100π ≈ 314.16 m^2.
- Interpretation: the circle covers about 314 square meters.

The example is the simplest circle computation. The radius is given directly, so it is squared and multiplied by π. The example is worth studying because it shows the formula in its most direct form, and because the answer of about 314 m^2 is a useful benchmark (a circle of radius 10 has area a little more than 300).

Worked Example 8 (Circle with diameter given): A circular pizza has a diameter of 14 inches. What is its area? (Use π ≈ 3.14.)
- Step 1: Find the radius: r = 14 ÷ 2 = 7 inches.
- Step 2: Apply A = πr^2: A = π(7^2) = 49π ≈ 49 × 3.14 = 153.86 in.^2.
- Interpretation: the pizza covers about 154 square inches.

The example is the standard diameter-to-area computation. The diameter must be halved first, and then the radius is squared and multiplied by π. The example is worth studying because the diameter-to-radius conversion is the most common error in circle problems using 14 instead of 7 would give an area of about 615 in.^2, which is four times too large.

Worked Example 9 (Doubling the radius): A circle has a radius of 5 cm. Find its area, and find the area of a circle with twice the radius.
- Original area: A = π(5^2) = 25π ≈ 78.54 cm^2.
- Doubled radius: r = 10 cm, so A = π(10^2) = 100π ≈ 314.16 cm^2.
- The doubled radius gives four times the area (100π ÷ 25π = 4), because area scales with the square of the radius.

The example shows the scaling behavior of the circle formula. Doubling the radius quadruples the area, and the example makes the factor explicit. The example is worth studying because the scaling behavior is counterintuitive (students often expect the area to double), and because it applies to every shape, not just circles.

Worked Example 10 (Circle area with π left in the answer): A circle has a radius of 6 inches. Find its area in exact form and as a decimal approximation.
- Exact: A = π(6^2) = 36π in.^2.
- Approximate: 36 × 3.14159 ≈ 113.10 in.^2.
- Interpretation: the exact area is 36π square inches, which is about 113 square inches.

The example shows the exact form of the circle area. Leaving the answer as 36π is sometimes preferred because it is exact and because the π can cancel in later computations. The example is worth studying because exact answers are common in geometry and calculus, and because the decimal approximation should be given to a reasonable number of places.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. AREA OF COMPOSITE FIGURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A composite figure is made up of two or more basic shapes. To find its area:
- Method A (Addition): Split the figure into non-overlapping basic shapes and add their areas.
- Method B (Subtraction): Find the area of a larger enclosing shape and subtract any cut-out or unshaded regions.

The two methods are worth understanding as two ways of applying the same idea. Addition builds up the figure from smaller pieces, and subtraction starts with a larger piece and removes the unwanted parts. The choice between them depends on which is simpler for the figure at hand. A figure that is clearly composed of a rectangle and a triangle is easier to handle by addition; a figure that is clearly a square with a circular hole is easier to handle by subtraction.

The addition method requires that the pieces do not overlap, because overlapping pieces would be counted twice. The decomposition should be chosen so that the pieces share only edges, not areas. A common mistake is to split a figure into pieces that overlap, which inflates the total area. Checking that the pieces are non-overlapping is part of setting up the problem.

The subtraction method requires that the larger shape fully contains the cut-out, and that the cut-out's area is computed correctly. The method is powerful when the cut-out is a simple shape (a circle, a smaller rectangle) and the enclosing shape is also simple. A common mistake is to subtract the wrong area for example, subtracting the circumference of a circle instead of its area and the units are a warning sign: a subtraction of a length from an area is dimensionally wrong.

Worked Example 11 (Composite figure by addition): A running track consists of a 100 m × 60 m rectangle with a semicircle attached at each 60 m end. Find the total area enclosed by the track. (Use π ≈ 3.14.)
- Step 1: Area of the central rectangle = 100 × 60 = 6,000 m^2.
- Step 2: The two semicircles together form one full circle with diameter 60 m, so radius r = 30 m.
- Step 3: Area of the circle = π(30^2) = 900π ≈ 900 × 3.14 = 2,826 m^2.
- Step 4: Total area = 6,000 + 2,826 = 8,826 m^2.
- Interpretation: the track encloses about 8,826 square meters.

The example is the standard composite-figure problem by addition. The figure is decomposed into a rectangle and a circle (the two semicircles combine into one full circle), and the areas are added. The example is worth studying because the semicircles-to-circle combination is a common simplification, and because the total area is a plausible size for a running track.

Worked Example 12 (Composite figure by subtraction): A square has a side length of 10 cm, and a circle of radius 3 cm is cut out of its center. Find the area of the remaining shaded region. (Use π ≈ 3.14.)
- Step 1: Area of the square = 10^2 = 100 cm^2.
- Step 2: Area of the circle = π(3^2) = 9π ≈ 28.26 cm^2.
- Step 3: Shaded area = 100 − 28.26 = 71.74 cm^2.
- Interpretation: the shaded region covers about 71.74 square centimeters.

The example is the standard composite-figure problem by subtraction. The square's area is computed first, the circle's area is computed second, and the circle is subtracted from the square. The example is worth studying because the subtraction method is the natural choice for a hole in a larger shape, and because the result should be less than the square's area (a useful check: 71.74 < 100).

Worked Example 13 (Composite figure by subtraction, with a rectangle): A rectangle is 20 m by 15 m, and a smaller rectangle of 8 m by 5 m is cut out of one corner. Find the area of the remaining region.
- Step 1: Area of the large rectangle = 20 × 15 = 300 m^2.
- Step 2: Area of the cut-out rectangle = 8 × 5 = 40 m^2.
- Step 3: Remaining area = 300 − 40 = 260 m^2.
- Interpretation: the remaining region covers 260 square meters.

The example shows the subtraction method with a rectangular cut-out. Both shapes are rectangles, so the computation is straightforward, and the subtraction gives the remaining area. The example is worth studying because it is the simplest composite-figure subtraction, and because it shows that the subtraction method works with any pair of shapes, not just circles.

Worked Example 14 (Composite figure with a triangle): A house-shaped figure consists of a 12 m × 10 m rectangle with a triangular roof whose base is 12 m and whose height is 4 m. Find the total area.
- Step 1: Area of the rectangle = 12 × 10 = 120 m^2.
- Step 2: Area of the triangle = (1/2)(12)(4) = 24 m^2.
- Step 3: Total area = 120 + 24 = 144 m^2.
- Interpretation: the house-shaped figure covers 144 square meters.

The example shows the addition method with a rectangle and a triangle. The two shapes are stacked, and their areas are added. The example is worth studying because it combines two of the polygon formulas in a single problem, and because the house shape is a familiar composite figure.

Worked Example 15 (Choosing between addition and subtraction): A figure is a square of side 12 cm with a semicircle removed from one side. Which method is simpler, and what is the area? (Use π ≈ 3.14.)
- Subtraction is simpler: compute the square's area and subtract the semicircle's area.
- Square area = 12^2 = 144 cm^2.
- Semicircle area = (1/2)π(6^2) = 18π ≈ 56.52 cm^2.
- Remaining area = 144 − 56.52 ≈ 87.48 cm^2.
- Addition would require decomposing the remaining region into several pieces, which is more work.

The example shows the choice between the two methods. Subtraction is clearly simpler here, because the figure is a large shape with a piece removed. The example is worth studying because the choice of method is a judgment call, and because subtraction is usually simpler when the figure is a shape with a hole or a notch.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CHOOSING THE RIGHT FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The area formulas are not interchangeable, and the choice among them depends on the shape of the figure and the measurements that are given.

• Use A = lw when the figure is a rectangle, and the length and width are given (or can be found).

• Use A = s^2 when the figure is a square, and the side length is given. The square formula is a shortcut for the rectangle formula, and either can be used.

• Use A = bh when the figure is a parallelogram, and the base and perpendicular height are given. The slanted side should not be used.

• Use A = (1/2)bh when the figure is a triangle, and the base and perpendicular height are given. The (1/2) factor is essential.

• Use A = (1/2)(b1 + b2)h when the figure is a trapezoid, and both parallel bases and the height are given.

• Use A = πr^2 when the figure is a circle, and the radius is given (or the diameter, which must be halved first).

• Use addition or subtraction when the figure is a composite of basic shapes. The choice between the two methods depends on which is simpler for the figure at hand.

Worked Example 16 (Choosing the formula): For each situation, state which formula is appropriate and explain why.
- A rectangular garden 8 m by 5 m: A = lw = 8 × 5 = 40 m^2, because the figure is a rectangle.
- A triangular sail with base 6 m and height 4 m: A = (1/2)bh = (1/2)(6)(4) = 12 m^2, because the figure is a triangle.
- A circular tabletop with radius 2 ft: A = πr^2 = π(2^2) = 4π ≈ 12.57 ft^2, because the figure is a circle.
- A trapezoidal flower bed with bases 3 m and 5 m and height 2 m: A = (1/2)(3 + 5)(2) = 8 m^2, because the figure is a trapezoid.
- A square courtyard with a circular fountain in the center: subtraction, because the figure is a square with a circle removed.

The example shows the choice of formula applied to five situations. In each case, the choice follows from the shape of the figure and the measurements that are given. The example is worth studying because the choice is a decision, not a formula, and because the decision should be made before the arithmetic is performed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from using the wrong height, forgetting the (1/2) factor, or confusing the radius with the diameter.

• Using the slanted side instead of the perpendicular height in a parallelogram, triangle, or trapezoid. The slanted side is longer than the height, so using it overstates the area. The height must be perpendicular to the base.

• Forgetting the (1/2) factor in the triangle formula. The triangle area is half the parallelogram area, and omitting the (1/2) doubles the answer. The check is to compare the triangle's area with the parallelogram of the same base and height.

• Using the diameter instead of the radius in the circle formula. The area is A = πr^2, not πd^2. Using the diameter gives an area that is four times too large, and the error is common enough to warrant a check on every circle problem.

• Confusing the trapezoid formula with the parallelogram formula. The trapezoid formula has the average of the bases, (1/2)(b1 + b2), and the parallelogram formula has a single base. Using a single base for a trapezoid gives a wrong answer unless the bases are equal.

• Using the wrong total when subtracting a cut-out. The cut-out's area (not its perimeter or its circumference) should be subtracted, and the result should be less than the enclosing shape's area. The units are a warning sign: subtracting a length from an area is dimensionally wrong.

• Forgetting to convert units before computing. A rectangle with one side in meters and one side in centimeters must have the units converted to a common unit before the area is computed, or the result will be in mixed units and will be wrong.

• Reporting the answer without square units. An area answer must have square units (cm^2, m^2, ft^2, in.^2). A number without units is incomplete and can be misinterpreted as a length.

• Rounding too early in a composite-figure problem. Rounding the intermediate areas can accumulate error, especially when π is involved. Carry extra digits through the intermediate steps and round only the final answer.

• Assuming the figure is to scale in a diagram. Diagrams are often not drawn to scale, so the height and base should be taken from the given measurements, not from the visual appearance of the figure.

Every one of these errors disappears if the perpendicular height is identified before the formula is applied, the (1/2) factor is included where required, the radius is used instead of the diameter, and the answer is checked against the figure's approximate size.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Rectangle: A = lw; Parallelogram: A = bh; Triangle: A = (1/2)bh; Trapezoid: A = (1/2)(b1 + b2)h.

• Always use the perpendicular height h, never a slanted edge. The perpendicular height is the perpendicular distance between the bases (or from the vertex to the base line), and it is what determines the number of unit squares that fit.

• Circle: A = πr^2 (convert diameter to radius first using r = d / 2). Using the diameter instead of the radius gives an area that is four times too large.

• Every polygon formula follows from the rectangle formula. The parallelogram is a rectangle in disguise, the triangle is half a parallelogram, and the trapezoid is the average of two parallel bases times the height.

• The trapezoid formula contains the parallelogram formula (when b1 = b2) and the triangle formula (when b2 = 0) as special cases.

• Area scales with the square of the linear dimension: doubling every dimension of a figure multiplies its area by four, and tripling multiplies it by nine.

• Complex shapes can be solved by decomposing them into simpler shapes (addition) or by subtracting cut-outs from a larger shape (subtraction). The choice between the two methods depends on which is simpler for the figure at hand.

• The units of area are square units (cm^2, m^2, ft^2, in.^2), and they are part of the answer. A number without units is incomplete.

• The check on any area problem is to compare the result with the figure's approximate size, and to verify that the units are square units and that the (1/2) factors and radius-versus-diameter conversions are correct.

• The tiling interpretation of area counting the unit squares that fit inside the figure is the conceptual foundation of every formula in the topic. The formulas are shortcuts for the counting, and understanding the counting makes the formulas memorable.
`,
  examples: [
    "A rectangle 12 m by 5 m has area 12 × 5 = 60 m^2.",
    "A square with side 9 cm has area 9^2 = 81 cm^2.",
    "A triangle with base 9 cm and height 8 cm has area (1/2)(9)(8) = 36 cm^2.",
    "A parallelogram with base 11 ft and height 6 ft has area 11 × 6 = 66 ft^2.",
    "A trapezoid with bases 10 cm and 16 cm and height 7 cm has area (1/2)(10 + 16)(7) = 91 cm^2.",
    "A circle with radius 10 m has area π(10^2) = 100π ≈ 314.16 m^2.",
    "A circular pizza with diameter 14 in. has radius 7 in. and area π(7^2) = 49π ≈ 153.86 in.^2.",
    "Using the diameter instead of the radius for the 14-inch pizza would give π(14^2) ≈ 615.75 in.^2, which is four times too large.",
    "A square with a circular hole: subtract πr^2 from s^2 to get the shaded region's area.",
    "A 10 cm square with a 3 cm-radius circle cut out has shaded area 100 − 9π ≈ 71.74 cm^2.",
    "A 20 m × 15 m rectangle with an 8 m × 5 m cut-out has remaining area 300 − 40 = 260 m^2.",
    "A running track of a 100 m × 60 m rectangle plus two semicircles of diameter 60 m has area 6,000 + 900π ≈ 8,826 m^2.",
    "A house shape of a 12 m × 10 m rectangle plus a triangular roof of base 12 m and height 4 m has area 120 + 24 = 144 m^2.",
    "A square of side 12 cm with a semicircle of radius 6 cm removed has area 144 − 18π ≈ 87.48 cm^2.",
    "Doubling the radius of a circle multiplies its area by 4; tripling the radius multiplies it by 9.",
    "The trapezoid formula reduces to A = bh when b1 = b2 (parallelogram) and to A = (1/2)bh when b2 = 0 (triangle).",
    "A 14-inch pizza has four times the area of a 7-inch pizza, not twice, because area scales with the square of the diameter.",
    "The perpendicular height of a triangle is the perpendicular distance from the vertex to the base line, not the length of either side.",
    "The slanted side of a parallelogram is longer than its perpendicular height, so using the slanted side overstates the area.",
    "The units of an area answer are square units (cm^2, m^2, ft^2, in.^2); a number without units is incomplete.",
    "Mixing units before computing gives a wrong area: convert one side from cm to m (or vice versa) before multiplying.",
    "The (1/2) factor in the triangle formula comes from the fact that two congruent triangles form a parallelogram with the same base and height.",
    "The composite-figure addition method requires non-overlapping pieces; overlapping pieces would be counted twice.",
    "Diagrams are often not drawn to scale, so the measurements in the problem, not the visual appearance, determine the area.",
  ],
};

export default topic;