// filename: tessellations.ts

const topic = {
  id: "tessellations",
  title: "Tessellations",
  summary:
    "A tessellation is a gap-free, overlap-free tiling of a plane using repeating geometric shapes whose vertex angles always sum to 360°.",
  details: `
A tessellation (or tiling) is a pattern of one or more shapes fitted together to cover a flat surface completely with NO gaps and NO overlaps. Tessellations appear everywhere in tile floors, brick walls, honeycombs, Islamic geometric art, and the famous woodcuts of M.C. Escher. The concept is deceptively simple cover a plane with shapes but it opens onto a rich mathematical theory that connects angle sums, regular polygons, and symmetry, and it is one of the few areas of geometry where the answer to a natural question is both surprising and completely determined.

The two defining conditions of a tessellation no gaps and no overlaps are worth stating precisely, because they are what separate a tessellation from a mere arrangement of shapes. A gap is an uncovered region between the shapes, and an overlap is a region covered by more than one shape. A tessellation must have neither, which means the shapes must fit together exactly along their edges. This "edge-to-edge" requirement is the standard definition, though some tessellations (like a brick wall) allow shapes to meet partway along their edges; those are called non-edge-to-edge tessellations and are a separate category. In this course, the default assumption is edge-to-edge tessellation unless stated otherwise.

The vertex condition is the central idea of the topic, and it is worth understanding both why it holds and what it implies. At any vertex where the corners of several polygons meet, the interior angles of those polygons must fill the full 360° around the point. If the angles sum to less than 360°, a wedge-shaped gap remains, and the pattern is not a tessellation. If the angles sum to more than 360°, the shapes overlap, which is also not allowed. The condition is exact the sum must be precisely 360° and it is a consequence of the fact that a full turn around a point is 360°.

The vertex condition immediately restricts which polygons can appear in a regular tessellation, and the restriction is the source of the remarkable theorem that only three regular polygons tessellate. The interior angle of a regular n-gon is (n − 2) × 180° / n, and for the polygon to tessellate by itself, that angle must divide 360° evenly. The equilateral triangle (60°) divides 360° into six copies, the square (90°) divides it into four, and the regular hexagon (120°) divides it into three. The regular pentagon (108°) does not divide 360° evenly (it gives 3.33...), and the regular heptagon and higher polygons have angles larger than 120°, so their angles divide into 360° fewer than three times, and the result is never a whole number. The complete classification follows from a single divisibility check, and it is one of the most striking results in elementary geometry.

Semiregular tessellations relax the "one polygon" condition to "two or more polygons with the same vertex arrangement," and the relaxation produces eight additional tessellations. The octagon-and-square tiling is the classic example: two octagons (135° each) plus one square (90°) sum to 360°, and the arrangement repeats identically at every vertex. The semiregular tessellations are classified by their vertex configuration, which lists the number of sides of the polygons meeting at each vertex in order, so the octagon-and-square tiling is written 4.8.8 (a square and two octagons). The eight semiregular tessellations are the complete classification, and they are worth knowing as a set because they are the natural next step after the three regular tessellations.

The irregular tessellations are the final category, and they are the most general. Every triangle, even a scalene one, tessellates the plane, because two copies of each angle can be arranged to sum to 360° (since the triangle's angles sum to 180°, two copies sum to 360°). Every quadrilateral, even a non-convex one, also tessellates, because its angles sum to 360°, so one copy of each angle fills the vertex. The result is that triangles and quadrilaterals are the "universal tessellators" any triangle or quadrilateral, no matter how irregular, can tile the plane. The pentagons and higher polygons are more restrictive, and the classification of which pentagons tessellate was only completed in the 20th century. The irregular tessellations connect to the art of M.C. Escher, who created interlocking bird, fish, and lizard patterns by modifying regular shapes and applying translations, rotations, and reflections.

This topic covers the definition of a tessellation and its two conditions, the 360° vertex condition, the classification of regular tessellations and the remarkable theorem that only three exist, the interior-angle computations that drive the classification, the semiregular tessellations and their vertex configurations, the irregular tessellations of triangles and quadrilaterals, the transformation-based tessellations of Escher, and a set of common errors that produce wrong classifications or wrong angle sums.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE 360° VERTEX CONDITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For polygons to meet cleanly at a vertex (corner point) without leaving an empty wedge or overlapping, the interior angles of all polygons meeting at that vertex MUST sum to exactly 360°.

- If the sum is less than 360°, a gap remains.
- If the sum is greater than 360°, the shapes overlap.

The vertex condition is worth understanding in terms of the full turn. A full rotation around a point is 360°, so the angles that meet at a point in a tessellation must cover the full rotation. Each polygon contributes its interior angle to the total, and the total must be 360° for the point to be completely surrounded. The condition is not an approximation or a guideline it is an exact requirement that follows from the definition of a full turn.

The condition also explains why some arrangements that look plausible do not work. Three regular pentagons meeting at a vertex contribute 3 × 108° = 324°, leaving a 36° gap, so the arrangement fails. Four regular pentagons would contribute 4 × 108° = 432°, which overlaps, so that arrangement also fails. Five regular pentagons would overlap even more. The only way to fill the vertex with regular pentagons would be to have a non-whole number of them, which is impossible. The vertex condition is what rules out the pentagon, and it is worth working through the pentagon case because it is the most common "almost works" example.

The condition is also worth checking in a complete tessellation, not just at a single vertex. A tessellation requires the same vertex condition at every vertex, not just at one. An arrangement that satisfies the vertex condition at one point but not at another is not a tessellation it is a local pattern that fails to extend. The semiregular tessellations are defined by the requirement that the same vertex configuration appears at every vertex, and the regular tessellations satisfy this automatically because every vertex has the same arrangement.

Worked Example 1 (Vertex condition with triangles): Six equilateral triangles meet at a vertex. Do they satisfy the vertex condition?
- Each equilateral triangle has an interior angle of 60°.
- Six triangles contribute 6 × 60° = 360°.
- The sum is exactly 360°, so the vertex condition is satisfied, and the arrangement tessellates.

The example is the simplest case of the vertex condition. Six triangles fill the full turn around the point, and the sum is exactly 360°. The example is worth studying because it is the base case for the regular tessellations, and because it shows the arithmetic that the vertex condition requires.

Worked Example 2 (Vertex condition with squares): Four squares meet at a vertex. Do they satisfy the vertex condition?
- Each square has an interior angle of 90°.
- Four squares contribute 4 × 90° = 360°.
- The sum is exactly 360°, so the vertex condition is satisfied.

The example shows the square case. Four squares fill the full turn, and the sum is exactly 360°. The example is worth studying because the square is the most familiar tessellating polygon, and because the arithmetic (4 × 90° = 360°) is easy to verify.

Worked Example 3 (Vertex condition with hexagons): Three regular hexagons meet at a vertex. Do they satisfy the vertex condition?
- Each regular hexagon has an interior angle of 120°.
- Three hexagons contribute 3 × 120° = 360°.
- The sum is exactly 360°, so the vertex condition is satisfied.

The example shows the hexagon case. Three hexagons fill the full turn, and the sum is exactly 360°. The example is worth studying because the hexagon is the third regular tessellating polygon, and because the honeycomb is the most famous natural example of a tessellation.

Worked Example 4 (Vertex condition fails for pentagons): Three regular pentagons meet at a vertex. Do they satisfy the vertex condition?
- Each regular pentagon has an interior angle of 108°.
- Three pentagons contribute 3 × 108° = 324°, which is less than 360°.
- A 36° gap remains, so the arrangement does not tessellate.

The example shows the pentagon failing the vertex condition. The sum is 324°, which leaves a gap, so the arrangement does not tessellate. The example is worth studying because the pentagon is the most common "almost works" polygon, and because the gap of 36° is a useful quantity to know (it is the gap that no arrangement of pentagons can fill).

Worked Example 5 (Vertex condition fails for heptagons): Two regular heptagons meet at a vertex. Do they satisfy the vertex condition?
- Each regular heptagon has an interior angle of about 128.57°.
- Two heptagons contribute about 257.14°, which is less than 360°.
- Three heptagons would contribute about 385.71°, which exceeds 360°.
- So no whole number of heptagons satisfies the vertex condition, and heptagons cannot tessellate.

The example shows the heptagon failing the vertex condition. Two heptagons leave a gap, and three heptagons overlap, so no arrangement works. The example is worth studying because the heptagon is the first polygon beyond the hexagon, and because the "two leave a gap, three overlap" argument generalizes to all higher polygons.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. REGULAR TESSELLATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A regular tessellation uses only ONE type of regular polygon, arranged edge-to-edge. Which regular polygons can tessellate the plane by themselves? We need each interior angle to divide 360° evenly:

- Equilateral Triangle (n = 3): interior angle = 60°. 360° ÷ 60° = 6 triangles at each vertex. (YES!)
- Square (n = 4): interior angle = 90°. 360° ÷ 90° = 4 squares at each vertex. (YES!)
- Regular Pentagon (n = 5): interior angle = 108°. 360° ÷ 108° = 3.33... (NOT a whole number → NO!)
- Regular Hexagon (n = 6): interior angle = 120°. 360° ÷ 120° = 3 hexagons at each vertex. (YES   like a beehive honeycomb!)
- Regular Heptagon or higher (n ≥ 7): interior angle > 128.5°, so 360° ÷ angle is between 2 and 3 (never a whole number → NO!).

Remarkable Theorem:
There are ONLY THREE regular tessellations in the entire universe: equilateral triangles, squares, and regular hexagons!

The theorem is worth understanding as a complete classification, not just as a list. The three polygons that work are the triangle, the square, and the hexagon, and the reason there are only three is the divisibility condition. The interior angle of a regular n-gon is (n − 2) × 180° / n, and for the polygon to tessellate by itself, this angle must divide 360° evenly. The check for each n from 3 upward is:

- n = 3: 60° divides 360° into 6.
- n = 4: 90° divides 360° into 4.
- n = 5: 108° divides 360° into 3.33, not a whole number.
- n = 6: 120° divides 360° into 3.
- n ≥ 7: the interior angle is greater than 128.5°, so 360° divided by the angle is between 2 and 3, which is never a whole number.

The classification is complete because every n has been checked, and the pattern for n ≥ 7 is uniform: the angle is too large for three copies to fit and too small for two copies to fill the vertex, so no whole number of copies works. The three working polygons are the only ones, and the theorem is a genuine classification, not a partial list.

The interior angle formula is worth connecting to the previous topic on polygons. The interior angle of a regular n-gon is [(n − 2) × 180°] / n, which comes from the angle-sum formula (n − 2) × 180° divided by n. The tessellation condition is that this angle divides 360° evenly, which is equivalent to saying that 360° divided by the interior angle is a whole number. The connection is worth seeing because it shows that the tessellation classification is a direct consequence of the polygon angle formula, not a separate fact.

Worked Example 6 (Equilateral triangle tessellation): Verify that equilateral triangles tessellate by checking the vertex condition.
- Each equilateral triangle has an interior angle of 60°.
- Six triangles at a vertex: 6 × 60° = 360°.
- The vertex condition is satisfied, so equilateral triangles tessellate.

The example verifies the triangle tessellation. The computation is 6 × 60° = 360°, which is exactly a full turn. The example is worth studying because it is the first of the three regular tessellations, and because the six-triangle arrangement is the standard triangular tiling.

Worked Example 7 (Square tessellation): Verify that squares tessellate by checking the vertex condition.
- Each square has an interior angle of 90°.
- Four squares at a vertex: 4 × 90° = 360°.
- The vertex condition is satisfied, so squares tessellate.

The example verifies the square tessellation. The computation is 4 × 90° = 360°, which is exactly a full turn. The example is worth studying because it is the most familiar of the three regular tessellations (checkerboard, tile floor, graph paper), and because the four-square arrangement is the standard square tiling.

Worked Example 8 (Regular hexagon tessellation): Verify that regular hexagons tessellate by checking the vertex condition.
- Each regular hexagon has an interior angle of 120°.
- Three hexagons at a vertex: 3 × 120° = 360°.
- The vertex condition is satisfied, so regular hexagons tessellate.

The example verifies the hexagon tessellation. The computation is 3 × 120° = 360°, which is exactly a full turn. The example is worth studying because the hexagon tessellation is the honeycomb pattern, and because the three-hexagon arrangement is the most efficient way to tile the plane (it uses the least perimeter for a given area, which is why bees use it).

Worked Example 9 (Regular pentagon fails): Verify that regular pentagons do not tessellate by checking the vertex condition.
- Each regular pentagon has an interior angle of 108°.
- Three pentagons: 3 × 108° = 324°, which is less than 360° (gap of 36°).
- Four pentagons: 4 × 108° = 432°, which is greater than 360° (overlap of 72°).
- No whole number of pentagons gives exactly 360°, so pentagons do not tessellate.

The example shows the pentagon failing the classification. The three-pentagon and four-pentagon cases bracket the 360° target, and neither hits it exactly. The example is worth studying because the pentagon is the most common "almost works" polygon, and because the bracketing argument (three is too few, four is too many) is the general argument for all n ≥ 5.

Worked Example 10 (Regular heptagon fails): Verify that regular heptagons do not tessellate by checking the vertex condition.
- Each regular heptagon has an interior angle of about 128.57°.
- Two heptagons: about 257.14°, which is less than 360°.
- Three heptagons: about 385.71°, which is greater than 360°.
- No whole number of heptagons gives exactly 360°, so heptagons do not tessellate.

The example shows the heptagon failing the classification. The two-heptagon and three-heptagon cases bracket the 360° target, and neither hits it exactly. The example is worth studying because the argument generalizes to all polygons with n ≥ 7, and because it shows that the failure is not a coincidence but a consequence of the interior angle being too large for three copies to fit.

Worked Example 11 (Regular octagon fails): Verify that regular octagons do not tessellate by themselves.
- Each regular octagon has an interior angle of 135°.
- Two octagons: 270°, which is less than 360°.
- Three octagons: 405°, which is greater than 360°.
- No whole number of octagons gives exactly 360°, so octagons do not tessellate alone.
- (But octagons and squares together do tessellate, as shown in the semiregular section.)

The example shows the octagon failing the regular classification. The octagon is worth studying because it is the polygon that almost works two octagons leave a 90° gap, which is exactly the angle of a square, so adding a square fills the gap. The octagon-and-square tessellation is the semiregular example, and it is worth seeing how the "gap" from the octagon's failure is filled by the square.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SEMIREGULAR TESSELLATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A semiregular tessellation uses TWO OR MORE different regular polygons, arranged so that the exact same sequence of polygons meets at every vertex. There are 8 semiregular tessellations.

The definition requires two things: the tessellation uses more than one type of regular polygon, and the vertex arrangement is the same at every vertex. The first condition distinguishes semiregular from regular tessellations, and the second condition distinguishes them from the many irregular arrangements that use multiple polygons but do not repeat uniformly. The eight semiregular tessellations are the complete classification of the edge-to-edge arrangements that satisfy both conditions, and they are worth knowing as a set because they are the natural extension of the regular tessellations.

The vertex configuration is the standard notation for a semiregular tessellation. It lists the number of sides of the polygons meeting at each vertex, in order around the vertex, separated by periods. For example, 4.8.8 means a square (4 sides) and two octagons (8 sides each) meet at each vertex. The notation is worth learning because it is the standard way to identify the semiregular tessellations, and because it makes the vertex condition easy to check: the interior angles of the polygons in the configuration must sum to 360°.

The octagon-and-square tessellation (4.8.8) is the standard example, and it is worth working through in detail. Each octagon has an interior angle of 135°, and each square has an interior angle of 90°. At a vertex, two octagons and one square meet: 135° + 135° + 90° = 360°. The configuration is 4.8.8 because the square has 4 sides and the two octagons have 8 sides each. The tessellation is the classic bathroom-floor pattern, and it is the most recognizable of the eight semiregular tessellations.

Worked Example 12 (Octagons and squares): Can regular octagons and squares form a semiregular tessellation?
- Step 1: Each interior angle of a regular octagon is 135°.
- Step 2: Each interior angle of a square is 90°.
- Step 3: At a vertex, try two octagons and one square: 135° + 135° + 90° = 360°.
- Conclusion: YES! This is the classic bathroom-floor octagon-and-square tiling (written 4.8.8).

The example is the standard semiregular tessellation. The vertex condition is checked, and the sum is exactly 360°. The example is worth studying because it is the most familiar semiregular tessellation, and because the configuration 4.8.8 is easy to verify.

Worked Example 13 (Pentagons and decagons, local only): Can regular pentagons and regular decagons (10-sided) meet at a vertex?
- Step 1: Regular pentagon angle = 108°; regular decagon angle = 144°.
- Step 2: Check combinations: 108° + 108° + 144° = 360°!
- Note: While 2 pentagons + 1 decagon sum to 360° at a single vertex, extending it uniformly across the plane requires additional shapes so it is not one of the 8 semiregular tessellations, though it works locally.

The example shows a local arrangement that satisfies the vertex condition but does not extend to a full tessellation. The sum is 360°, so the single vertex is fine, but the pattern cannot be repeated uniformly across the plane without additional shapes. The example is worth studying because it shows that the vertex condition is necessary but not sufficient a local arrangement can satisfy it and still fail to be a tessellation.

Worked Example 14 (Hexagons and triangles): Can regular hexagons and equilateral triangles form a semiregular tessellation?
- Hexagon interior angle = 120°; triangle interior angle = 60°.
- Try two hexagons and two triangles: 120° + 120° + 60° + 60° = 360°.
- The configuration is 3.3.6.6 (two triangles and two hexagons), and it is one of the 8 semiregular tessellations.
- The pattern alternates triangles and hexagons at each vertex.

The example shows the 3.3.6.6 semiregular tessellation. Two hexagons and two triangles meet at each vertex, and the sum is 360°. The example is worth studying because it is one of the eight semiregular tessellations, and because the 3.3.6.6 configuration is a nice complement to the 4.8.8 example.

Worked Example 15 (Triangles and squares): Can equilateral triangles and squares form a semiregular tessellation?
- Triangle interior angle = 60°; square interior angle = 90°.
- Try three triangles and two squares: 3 × 60° + 2 × 90° = 180° + 180° = 360°.
- The configuration is 3.3.3.4.4, and it is one of the 8 semiregular tessellations.
- The pattern alternates three triangles and two squares at each vertex.

The example shows the 3.3.3.4.4 semiregular tessellation. Three triangles and two squares meet at each vertex, and the sum is 360°. The example is worth studying because it is one of the eight semiregular tessellations, and because the 3.3.3.4.4 configuration is a nice illustration of how multiple polygons can be combined.

Worked Example 16 (Triangles and hexagons, alternative): Can equilateral triangles and regular hexagons form a semiregular tessellation with a different configuration?
- Try one hexagon and four triangles: 120° + 4 × 60° = 120° + 240° = 360°.
- The configuration is 3.3.3.3.6 (four triangles and one hexagon), and it is another of the 8 semiregular tessellations.
- Together with 3.3.6.6, this gives two distinct semiregular tessellations using triangles and hexagons.

The example shows a second semiregular tessellation using triangles and hexagons. The configuration 3.3.3.3.6 uses four triangles and one hexagon, and the sum is 360°. The example is worth studying because it shows that the same pair of polygons can produce multiple semiregular tessellations with different vertex configurations, and because it rounds out the set of triangle-hexagon examples.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. IRREGULAR AND TRANSFORMATION-BASED TESSELLATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Every triangle (even scalene) and every quadrilateral (even non-convex) can tessellate the plane! Why? Because the angles of any triangle sum to 180° (two copies of each angle make 360°), and the angles of any quadrilateral sum to 360°.
- Artists like M.C. Escher created interlocking bird, fish, and lizard tessellations by modifying squares, triangles, or hexagons using translations (slides), rotations (turns), and reflections (flips).

The universal tessellation of triangles and quadrilaterals is worth understanding because it is the most general tessellation result in the topic. For a triangle, the three interior angles sum to 180°, so two copies of the triangle can be arranged so that each angle appears twice at a vertex, giving 2 × 180° = 360°. For a quadrilateral, the four interior angles sum to 360°, so one copy of each angle fills the vertex. The results are universal: they hold for any triangle and any quadrilateral, not just the regular ones. The scalene triangle and the non-convex quadrilateral tessellate just as well as the equilateral triangle and the square.

The transformation-based tessellations are the artistic side of the topic, and they are worth understanding because they connect the mathematics to the art. Escher's technique was to start with a regular tessellating shape (a square, triangle, or hexagon) and modify its edges by cutting a piece from one side and translating it to the opposite side. The modified shape still tessellates, because the cut piece on one side fits exactly into the missing piece on the other side. By repeating this modification on all sides, Escher created interlocking shapes that look like birds, fish, or lizards. The technique is a direct application of the fact that the regular shapes tessellate, and it is one of the most beautiful connections between mathematics and art.

The three transformations translation, rotation, and reflection are the standard ways to modify a tessellating shape while preserving its ability to tessellate. A translation moves a piece from one side to the opposite side; a rotation turns a piece around a vertex; and a reflection flips a piece across an axis. Each transformation preserves the area and the angles of the modified shape, so the modified shape still satisfies the vertex condition. Escher used all three, often combining them to create complex interlocking patterns.

Worked Example 17 (Triangle tessellation): Explain why every triangle, even a scalene one, tessellates the plane.
- The three interior angles of any triangle sum to 180°.
- Two copies of the triangle can be arranged so that each angle appears twice at a vertex: 2 × 180° = 360°.
- Therefore, the vertex condition is satisfied, and the triangle tessellates.

The example shows the universal triangle tessellation. The angle sum of 180° is the key, and doubling it to 360° satisfies the vertex condition. The example is worth studying because it shows that the regularity of the triangle is not needed for tessellation only the angle sum matters.

Worked Example 18 (Quadrilateral tessellation): Explain why every quadrilateral, even a non-convex one, tessellates the plane.
- The four interior angles of any quadrilateral sum to 360°.
- One copy of each angle fills the vertex: the sum is exactly 360°.
- Therefore, the vertex condition is satisfied, and the quadrilateral tessellates.

The example shows the universal quadrilateral tessellation. The angle sum of 360° is the key, and it exactly matches the vertex condition. The example is worth studying because it is even simpler than the triangle case no doubling is needed and because it shows that any quadrilateral, no matter how irregular, can tile the plane.

Worked Example 19 (Escher-style transformation): Starting with a square, cut a piece from the left side and translate it to the right side. Does the modified shape still tessellate?
- The modified shape has the same area as the square, because the cut piece is moved, not removed.
- The modified shape's edges still fit together with copies of itself, because the cut piece on one side matches the missing piece on the other side.
- Therefore, the modified shape tessellates, and the pattern is an Escher-style interlocking tessellation.

The example shows the translation technique that Escher used. The modification preserves the tessellation because the cut piece and the missing piece match exactly. The example is worth studying because it shows the mathematical basis of Escher's art, and because the technique is easy to try by hand.

Worked Example 20 (Escher-style rotation): Starting with a regular hexagon, modify one edge by cutting a piece and rotating it about a vertex. Does the modified shape still tessellate?
- The rotation preserves the angles at the vertex, so the vertex condition is still satisfied.
- The modified edge fits together with the corresponding modified edge of the neighboring copy, because the rotation matches the pieces.
- Therefore, the modified shape tessellates, and the pattern is an Escher-style interlocking tessellation.

The example shows the rotation technique that Escher used. The rotation preserves the vertex angles, and the modified edges fit together with the neighboring copies. The example is worth studying because it shows a second transformation technique, and because the hexagon is the natural starting point for many of Escher's patterns.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CHOOSING THE RIGHT CLASSIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tessellation categories are not interchangeable, and the choice among them depends on which polygons are used and how they are arranged.

• Use the regular tessellation classification when the pattern uses only one type of regular polygon. Check whether the interior angle divides 360° evenly.

• Use the semiregular tessellation classification when the pattern uses two or more types of regular polygons, and the vertex arrangement is the same at every vertex. Check whether the vertex configuration sums to 360°.

• Use the irregular tessellation classification when the pattern uses non-regular polygons, or when the vertex arrangement is not uniform. Every triangle and every quadrilateral tessellates, so the check is a matter of confirming the shape and the arrangement.

• Use the transformation-based classification when the pattern is created by modifying a regular tessellating shape. The modification preserves the tessellation as long as the cut pieces match the missing pieces.

The choice of classification is a decision, not a formula, and the decision should be made before the analysis begins. The classification determines what needs to be checked the interior angle for regular tessellations, the vertex configuration for semiregular tessellations, the angle sum for irregular tessellations, and the transformation for Escher-style tessellations and the check is the substance of the classification.

Worked Example 21 (Classifying a tessellation): For each pattern, state which classification applies and explain why.
- A checkerboard of alternating black and white squares: regular tessellation, because it uses only squares and the vertex condition is 4 × 90° = 360°.
- A bathroom floor of octagons and squares: semiregular tessellation, because it uses two regular polygons and the vertex configuration 4.8.8 sums to 360°.
- A tiling of scalene triangles: irregular tessellation, because the triangles are not regular, even though every triangle tessellates.
- An Escher-style pattern of interlocking birds based on a hexagon: transformation-based tessellation, because the birds are modified hexagons.
- A tiling of regular pentagons and gaps: not a tessellation, because the pentagons leave gaps and the vertex condition is not satisfied.

The example shows the classification applied to five patterns. In each case, the classification follows from the polygons used and the arrangement. The example is worth studying because the choice of classification determines what needs to be checked, and because the last pattern is a useful reminder that not every arrangement is a tessellation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the vertex condition or from assuming that a shape tessellates when it does not.

• Assuming a regular polygon tessellates because it looks like it should. The regular pentagon, heptagon, octagon, and higher polygons do not tessellate by themselves, even though they are regular. The vertex condition must be checked, not assumed.

• Forgetting to divide 360° by the interior angle. The classification of regular tessellations requires computing 360° ÷ interior angle and checking whether the result is a whole number. Skipping the division and assuming the shape works is the most common error.

• Confusing the interior angle with the exterior angle. The vertex condition uses the interior angle, not the exterior angle. The exterior angle of a regular n-gon is 360°/n, and using it in the vertex condition gives a wrong answer.

• Assuming that a local arrangement that sums to 360° extends to a full tessellation. The pentagon-and-decagon example shows that a single vertex can sum to 360° without the pattern extending uniformly. The semiregular classification requires the same vertex configuration at every vertex.

• Confusing regular and semiregular tessellations. Regular tessellations use one polygon, and semiregular tessellations use two or more. The distinction matters for the classification and for the counting (three regular, eight semiregular).

• Assuming that only regular polygons tessellate. Every triangle and every quadrilateral tessellates, even the scalene and non-convex ones. The irregular tessellations are a large category, and they are not limited to regular shapes.

• Forgetting that the vertex angles must sum to exactly 360°. A sum less than 360° leaves a gap, and a sum greater than 360° overlaps. Both fail the vertex condition, and the exactness of the requirement is what makes the classification restrictive.

• Miscalculating the interior angle of a regular polygon. The interior angle is (n − 2) × 180° / n, and an arithmetic error in this formula propagates to the tessellation check. The special angles (60°, 90°, 108°, 120°, 135°) are worth verifying independently.

• Assuming that a tessellation must be edge-to-edge. A brick wall is a tessellation, but the bricks do not meet edge-to-edge. The edge-to-edge condition is a convention for the classification, not a requirement for being a tessellation.

• Assuming that every arrangement of polygons is a tessellation. A random pile of tiles is not a tessellation, even if the tiles are the right shapes, because the gaps and overlaps must be absent. The vertex condition must be checked at every vertex.

Every one of these errors disappears if the vertex condition is checked explicitly, the interior angle is computed correctly, and the classification is applied deliberately rather than assumed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A tessellation covers a plane completely with no gaps and no overlaps. The two conditions no gaps, no overlaps are the definition, and they are what separate a tessellation from a mere arrangement of shapes.

• At every vertex in a tessellation, the meeting interior angles must sum to exactly 360°. A sum less than 360° leaves a gap, and a sum greater than 360° overlaps.

• Only three regular polygons tessellate by themselves: equilateral triangles (6 at a vertex), squares (4 at a vertex), and regular hexagons (3 at a vertex). The classification follows from the requirement that the interior angle divide 360° evenly.

• The regular pentagon (108°), heptagon (≈128.57°), octagon (135°), and higher polygons do not tessellate by themselves, because their interior angles do not divide 360° evenly.

• Semiregular tessellations combine two or more regular polygons with identical vertex arrangements, such as octagons and squares (135° + 135° + 90° = 360°, written 4.8.8). There are 8 semiregular tessellations, and they are the complete classification of the edge-to-edge uniform arrangements.

• The vertex configuration notation (such as 4.8.8 or 3.3.6.6) lists the number of sides of the polygons meeting at each vertex, and it makes the vertex condition easy to check.

• Every triangle, even a scalene one, tessellates the plane, because its angles sum to 180° and two copies sum to 360°. Every quadrilateral, even a non-convex one, tessellates, because its angles sum to 360° and one copy of each angle fills the vertex.

• The universal tessellation of triangles and quadrilaterals is the most general tessellation result in the topic, and it shows that regularity is not required for tessellation.

• Escher-style tessellations are created by modifying a regular tessellating shape with translations, rotations, and reflections. The modification preserves the tessellation because the cut pieces match the missing pieces.

• The three transformations translation, rotation, and reflection are the standard ways to modify a tessellating shape, and each preserves the vertex condition and the area.

• A local arrangement that sums to 360° at a single vertex does not necessarily extend to a full tessellation. The semiregular classification requires the same vertex configuration at every vertex, and the pentagon-and-decagon example shows that local success is not enough.

• The tessellation classification is a decision, not a formula: regular for one regular polygon, semiregular for two or more with a uniform vertex arrangement, irregular for non-regular shapes, and transformation-based for modified regular shapes. The choice of classification determines what needs to be checked, and the check is the substance of the analysis.
`,
  examples: [
    "Six equilateral triangles meet at a point: 6 × 60° = 360°.",
    "Four squares meet at a point: 4 × 90° = 360°.",
    "Three regular hexagons meet at a point: 3 × 120° = 360°.",
    "Regular pentagons cannot tessellate alone because 108° does not divide 360° evenly (3 × 108° = 324°, leaving a 36° gap).",
    "Two regular hexagons and two equilateral triangles at a vertex: 120° + 120° + 60° + 60° = 360°, giving the 3.3.6.6 semiregular tessellation.",
    "A standard brick wall uses rectangles in a staggered pattern, which is a non-edge-to-edge tessellation.",
    "Only three regular polygons tessellate: equilateral triangles (6 at a vertex), squares (4 at a vertex), and regular hexagons (3 at a vertex).",
    "The regular pentagon fails because 3 × 108° = 324° (gap) and 4 × 108° = 432° (overlap), so no whole number gives exactly 360°.",
    "The regular heptagon fails because 2 × 128.57° = 257.14° (gap) and 3 × 128.57° = 385.71° (overlap).",
    "The regular octagon fails alone because 2 × 135° = 270° (gap of 90°) and 3 × 135° = 405° (overlap of 45°).",
    "Two regular octagons and one square sum to 135° + 135° + 90° = 360°, giving the 4.8.8 semiregular tessellation.",
    "Two regular pentagons and one regular decagon sum to 108° + 108° + 144° = 360° at a single vertex, but the arrangement does not extend uniformly to a tessellation.",
    "Two regular hexagons and two equilateral triangles give the 3.3.6.6 semiregular tessellation.",
    "Three equilateral triangles and two squares give the 3.3.3.4.4 semiregular tessellation, with 3 × 60° + 2 × 90° = 360°.",
    "Four equilateral triangles and one regular hexagon give the 3.3.3.3.6 semiregular tessellation, with 4 × 60° + 120° = 360°.",
    "Every triangle tessellates because its angles sum to 180°, and two copies at a vertex give 360°.",
    "Every quadrilateral tessellates because its angles sum to 360°, and one copy of each angle fills the vertex.",
    "An Escher-style bird pattern based on a hexagon uses rotation and translation to modify the hexagon's edges while preserving the tessellation.",
    "A translation moves a cut piece from one side of a square to the opposite side, producing a modified shape that still tessellates.",
    "A rotation turns a cut piece around a vertex, preserving the vertex angles and the tessellation.",
    "A reflection flips a cut piece across an axis, also preserving the tessellation.",
    "The three regular tessellations are the triangle, square, and hexagon; the eight semiregular tessellations include 4.8.8, 3.3.6.6, 3.3.3.4.4, and 3.3.3.3.6.",
    "The vertex configuration notation (e.g., 4.8.8) lists the number of sides of the polygons at each vertex, making the vertex condition easy to check.",
    "A local vertex sum of 360° is necessary but not sufficient for a full tessellation; the arrangement must extend uniformly across the plane.",
    "A tessellation requires both no gaps and no overlaps; an arrangement with either fails the definition.",
    "The interior angle formula (n − 2) × 180° / n gives the angles that drive the tessellation classification: 60°, 90°, 108°, 120°, 135°, and so on.",
    "The regular octagon's failure (a 90° gap) is exactly filled by a square, which is the reason the octagon-and-square tessellation works.",
  ],
};

export default topic;