// filename: triangles.ts

const topic = {
  id: "triangles",
  title: "Triangles",
  summary:
    "Triangles are three-sided polygons whose interior angles always sum to 180°, classified by sides and angles and governed by congruence, similarity, and the Pythagorean Theorem.",
  details: `
A triangle is a closed three-sided polygon with three vertices and three interior angles. Triangles are the most rigid and structurally important shapes in geometry, engineering, and architecture. The word "rigid" is not a metaphor: a triangle is the only polygon that cannot be deformed without changing the lengths of its sides. A square can be pushed into a rhombus, and a pentagon can be pushed into a dozen different shapes, but a triangle with three fixed side lengths has exactly one shape (up to reflection). This rigidity is why bridges, cranes, roof trusses, and bicycle frames are built from triangles, and it is the first indication that triangles are special among polygons.

The angle-sum property is the other great fact about triangles, and it is the foundation for almost everything else in the topic. The three interior angles of any triangle, no matter how it is shaped or how large it is, always sum to exactly 180°. This is a stronger statement than it might first appear: it says that the three angles are not independent, and that knowing two of them determines the third. It also connects triangles to the parallel-lines topic, because the proof of the angle sum uses a line parallel to one side of the triangle, and it connects triangles to the tessellation topic, because the 180° sum is the reason two copies of any triangle can fill a vertex in a tessellation.

The classification of triangles by sides and by angles is worth learning as two independent classifications, not as a single list. By sides, a triangle is equilateral (all three sides equal), isosceles (at least two sides equal), or scalene (all three sides different). By angles, a triangle is acute (all three angles less than 90°), right (exactly one angle equal to 90°), or obtuse (exactly one angle greater than 90°). The two classifications are independent in the sense that they describe different features, but they are related in the sense that the side lengths determine the angle measures. An equilateral triangle is always acute, a right triangle can be isosceles or scalene but never equilateral, and an obtuse triangle can be isosceles or scalene but never equilateral.

The distinction between congruent and similar triangles is the conceptual core of the second half of the topic. Congruent triangles have the same size and shape, so all corresponding sides and angles are equal. Similar triangles have the same shape but not necessarily the same size, so corresponding angles are equal but corresponding sides are proportional. The two concepts are related congruent triangles are similar with a scale factor of 1 but they are not the same, and the distinction matters for the kinds of problems each one solves. Congruence is about exact duplication, and similarity is about scaling.

The Pythagorean theorem is the most famous theorem in all of mathematics, and it is worth understanding as a statement about right triangles specifically. In any right triangle, the squares of the two legs sum to the square of the hypotenuse: a² + b² = c². The theorem does not apply to acute or obtuse triangles for those, the relationship is an inequality (a² + b² > c² for acute, a² + b² < c² for obtuse) and the restriction to right triangles is worth emphasizing because it is the condition that makes the equation exact. The Pythagorean theorem is the bridge between the geometry of right triangles and the trigonometry of the next topic, and it is the tool that makes indirect measurement possible.

This topic covers the angle-sum theorem and its proof, the classification of triangles by sides and by angles, the properties of isosceles and equilateral triangles, the concepts of congruence and similarity and the AA similarity rule, the use of similar triangles for indirect measurement, the Pythagorean theorem and its converse, the common Pythagorean triples, the special right triangles (45-45-90 and 30-60-90), and a set of common errors that produce wrong angles, wrong side lengths, or wrong conclusions about similarity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CLASSIFYING TRIANGLES AND THE ANGLE-SUM PROPERTY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

By Side Lengths:
- Equilateral: All 3 sides are equal (and all 3 angles are 60°).
- Isosceles: At least 2 sides are equal (the angles opposite those sides, called base angles, are also equal).
- Scalene: All 3 sides have different lengths (and all 3 angles are different).

By Angle Measures:
- Acute Triangle: All 3 interior angles are less than 90°.
- Right Triangle: Has exactly one 90° angle.
- Obtuse Triangle: Has exactly one angle greater than 90°.

The two classifications are worth keeping separate because they answer different questions. The side classification asks "how many sides are equal?", and the angle classification asks "how large is the largest angle?" The answers are related the largest angle is opposite the longest side, and the smallest angle is opposite the shortest side but they are not the same question, and a triangle can be isosceles and right (a 45-45-90 triangle), isosceles and obtuse, or scalene and acute. The relationship between sides and angles is worth remembering as a general principle: in any triangle, the longest side is opposite the largest angle, and the shortest side is opposite the smallest angle.

The isosceles triangle deserves a note because its base-angle property is used constantly in problems. In an isosceles triangle, the two angles opposite the equal sides are equal, and they are called the base angles. The third angle, between the two equal sides, is called the vertex angle. The base-angle property is the "Isosceles Triangle Theorem," and its converse is also true: if two angles of a triangle are equal, then the sides opposite them are equal, so the triangle is isosceles. The theorem and its converse are worth knowing as a pair, because they let you move back and forth between side equality and angle equality.

The equilateral triangle is a special case of the isosceles triangle, and its properties follow from the angle-sum theorem. Since all three sides are equal, all three angles are equal; and since the three angles sum to 180°, each one must be 60°. The equilateral triangle is therefore always acute, and it is the only triangle that is both equilateral and equiangular. The 60° angles are worth remembering because they appear in the 30-60-90 special right triangle, in the tessellation of the plane by equilateral triangles, and in the geometry of regular hexagons.

Triangle Angle-Sum Theorem:
The sum of the three interior angles of ANY triangle is always 180°:
  A + B + C = 180°.

The proof of the angle-sum theorem is worth understanding because it connects the theorem to the parallel-lines topic. Given a triangle with vertices A, B, and C, draw a line through A parallel to the side BC. The angles that this line makes with the sides AB and AC are equal to the angles B and C of the triangle, by the alternate-interior-angle relationship. The three angles at vertex A the two exterior angles and the interior angle A form a straight line, so they sum to 180°. Substituting the equal angles gives A + B + C = 180°. The proof is a one-line application of the parallel-lines relationships, and it is the reason the angle-sum theorem is true for every triangle, not just the ones that can be drawn on a page.

Worked Example 1 (Finding a missing angle): Two angles of a triangle measure 52° and 73°. Find the third angle.
- Step 1: The three angles sum to 180°.
- Step 2: 180° − (52° + 73°) = 180° − 125° = 55°.
- Interpretation: the third angle measures 55°.

The example is the simplest application of the angle-sum theorem. Two angles are given, and the third is found by subtraction. The example is worth studying because the angle-sum theorem is the most-used fact in the topic, and because the subtraction is the pattern for every "find the missing angle" problem.

Worked Example 2 (Equilateral triangle): Find the measure of each angle of an equilateral triangle.
- Step 1: All three angles are equal, so let each angle be x.
- Step 2: x + x + x = 180°, so 3x = 180° and x = 60°.
- Interpretation: each angle of an equilateral triangle measures 60°.

The example shows the equilateral case. The three equal angles sum to 180°, so each is 60°. The example is worth studying because the 60° result is used throughout geometry, and because the algebraic pattern (3x = 180°) is the template for the isosceles case.

Worked Example 3 (Isosceles triangle): An isosceles triangle has a vertex angle of 44°. Find the measure of each base angle.
- Step 1: Let each base angle be x.
- Step 2: 44 + x + x = 180, so 2x = 136 and x = 68°.
- Interpretation: each base angle measures 68°.

The example is the standard isosceles problem. The vertex angle is given, the two base angles are equal, and the equation is solved for the base angle. The example is worth studying because the isosceles base-angle property is used constantly, and because the algebraic setup (vertex + 2 × base = 180) is the pattern for all isosceles problems.

Worked Example 4 (Isosceles triangle with a base angle given): An isosceles triangle has a base angle of 35°. Find the vertex angle.
- Step 1: The two base angles are equal, so both are 35°.
- Step 2: 35 + 35 + vertex = 180, so vertex = 180 − 70 = 110°.
- Interpretation: the vertex angle measures 110°.

The example shows the reverse isosceles problem: a base angle is given, and the vertex angle is found. The equation is the same as before, but the unknown is the vertex angle. The example is worth studying because the reverse problem is common, and because the result of 110° is an obtuse angle, which makes the triangle obtuse a useful reminder that isosceles triangles can be acute or obtuse.

Worked Example 5 (Classifying a triangle): A triangle has sides of 5 cm, 5 cm, and 8 cm. Classify it by sides and by angles.
- By sides: two sides are equal (5 cm and 5 cm), so the triangle is isosceles.
- By angles: the largest angle is opposite the longest side (8 cm). Using the law of cosines or the angle-sum relationship, the largest angle is greater than 90° (since 5² + 5² = 50 < 8² = 64), so the triangle is obtuse.
- Conclusion: the triangle is isosceles and obtuse.

The example classifies a triangle by both sides and angles. The side classification is direct (two equal sides), and the angle classification uses the relationship between the sides and the angles. The example is worth studying because the two classifications are independent, and because the "longest side opposite largest angle" principle is used to determine the angle classification.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SIMILAR AND CONGRUENT TRIANGLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Congruent Triangles: Have the exact same size and shape (all corresponding sides and angles are equal).
- Similar Triangles: Have the same shape but not necessarily the same size.
  - Corresponding angles are equal.
  - Corresponding sides are proportional (have the same scale ratio).
  - AA Similarity Rule: If two angles of one triangle equal two angles of another triangle, the triangles are similar.

The distinction between congruence and similarity is worth understanding as a distinction between "same size" and "same shape." Congruent triangles are identical in every respect, and they can be superimposed on each other by a rigid motion (translation, rotation, or reflection). Similar triangles have the same shape but can be different sizes, and they can be superimposed by a rigid motion combined with a dilation (a scaling). The two concepts are related congruent triangles are similar with a scale factor of 1 but the scale factor is the key: congruence requires a scale factor of exactly 1, while similarity allows any positive scale factor.

The AA similarity rule is the most useful of the similarity criteria, and it is worth understanding why it works. If two angles of one triangle equal two angles of another triangle, then the third angles must also be equal, because the angles of each triangle sum to 180°. So if two pairs of angles match, all three pairs match, and the triangles are similar. The AA rule is the simplest of the similarity criteria (the others are SSS, SAS, and ASA for congruence, and SSS and SAS for similarity), and it is the one that is used most often in problems.

The applications of similar triangles are worth emphasizing because they are the practical payoff of the topic. Similar triangles allow indirect measurement finding the height of a tree, the width of a river, or the distance to a star by comparing the shadows, reflections, or angles of a small known triangle to those of a large unknown one. The technique is ancient (Thales of Miletus is said to have used it to measure the height of the pyramids), and it is the reason similarity is one of the most useful ideas in geometry.

Worked Example 6 (Similar triangles with a scale factor): Triangle ABC is similar to Triangle DEF with a scale factor of 3. If AB = 5, find DE.
- The scale factor is 3, so every side of DEF is 3 times the corresponding side of ABC.
- DE = 3 × AB = 3 × 5 = 15.
- Interpretation: DE = 15.

The example is the simplest similarity computation. The scale factor is given, and the corresponding side is found by multiplication. The example is worth studying because the scale factor is the central quantity in similarity, and because the correspondence between the sides (AB ↔ DE) is the key to setting up the proportion.

Worked Example 7 (Indirect measurement): A 6-foot-tall person casts a 4-foot shadow at the same time a nearby tree casts a 22-foot shadow. How tall is the tree?
- Step 1: The sun's rays form similar right triangles, so heights and shadows are proportional: (Tree height)/22 = 6/4.
- Step 2: Cross-multiply: 4 × (Tree height) = 132, so Tree height = 132 ÷ 4 = 33 feet.
- Interpretation: the tree is 33 feet tall.

The example is the classic indirect-measurement problem. The person and the tree form similar right triangles (the person's height and shadow, and the tree's height and shadow), and the proportion is solved by cross-multiplication. The example is worth studying because it is the standard application of similar triangles to a real-world problem, and because the cross-multiplication is the pattern for all proportion problems.

Worked Example 8 (Similar triangles with a proportion): Triangle ABC has sides AB = 4, BC = 6, and AC = 8. Triangle DEF is similar to ABC, and DE = 10. Find EF and DF.
- The scale factor is DE/AB = 10/4 = 2.5.
- EF = 2.5 × BC = 2.5 × 6 = 15.
- DF = 2.5 × AC = 2.5 × 8 = 20.
- Interpretation: EF = 15 and DF = 20.

The example shows a similarity problem where the scale factor must be computed first. The corresponding sides AB and DE give the scale factor, and the other sides are found by multiplying. The example is worth studying because the scale factor is not always given explicitly, and because the correspondence between the sides (AB ↔ DE, BC ↔ EF, AC ↔ DF) must be correct for the computation to work.

Worked Example 9 (AA similarity): Two triangles each have angles of 40° and 60°. Are the triangles similar?
- The third angle of each triangle is 180° − 40° − 60° = 80°.
- So both triangles have angles 40°, 60°, and 80°.
- By the AA similarity rule, the triangles are similar.
- Interpretation: the two triangles have the same shape, though they may be different sizes.

The example shows the AA similarity rule in action. Two angles match, so the third must match, and the triangles are similar. The example is worth studying because the AA rule is the most common similarity criterion, and because the computation of the third angle confirms the similarity.

Worked Example 10 (Congruent triangles): Triangle ABC has sides AB = 5, BC = 7, and AC = 9. Triangle DEF has sides DE = 5, EF = 7, and DF = 9. Are the triangles congruent?
- All three pairs of corresponding sides are equal (AB = DE, BC = EF, AC = DF).
- By the SSS congruence criterion, the triangles are congruent.
- Interpretation: the two triangles have the same size and shape.

The example shows the SSS congruence criterion. All three sides match, so the triangles are congruent. The example is worth studying because the distinction between congruence and similarity is the key conceptual point, and because SSS is the simplest of the congruence criteria.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE PYTHAGOREAN THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In any RIGHT triangle, the two sides forming the 90° angle are called legs (a and b), and the longest side opposite the 90° angle is the hypotenuse (c).

Pythagorean Theorem:
  a² + b² = c²

The theorem is worth understanding as a statement about areas, not just side lengths. If you draw a square on each side of a right triangle, the areas of the two smaller squares sum to the area of the largest square. The area interpretation is the historical one (it appears in Chinese, Indian, and Greek sources), and it is the reason the theorem is stated in terms of squares. The algebraic form a² + b² = c² is a compact way of writing the area relationship, and the two forms are worth knowing because the area interpretation makes the theorem intuitive.

The converse of the Pythagorean theorem is also true and is worth knowing as a classification tool. If the sides of a triangle satisfy a² + b² = c², where c is the longest side, then the triangle is a right triangle. The converse lets you classify a triangle as right, acute, or obtuse from its side lengths: if a² + b² = c², the triangle is right; if a² + b² > c², the triangle is acute; if a² + b² < c², the triangle is obtuse. The classification is worth remembering because it connects the Pythagorean theorem to the angle classification of triangles.

Common Pythagorean Triples (whole-number right triangles):
- (3, 4, 5) and multiples like (6, 8, 10) and (9, 12, 15)
- (5, 12, 13)
- (8, 15, 17)
- (7, 24, 25)

The triples are worth memorizing because they appear constantly in problems, and because they let you avoid the square roots that non-triple problems require. The (3, 4, 5) triple is the most common, and its multiples (6, 8, 10), (9, 12, 15), and so on, are equally useful. The (5, 12, 13) and (8, 15, 17) triples are the next most common, and the (7, 24, 25) triple appears occasionally. Recognizing a triple is the fastest way to solve a right-triangle problem, and the recognition is worth practicing.

The special right triangles (45-45-90 and 30-60-90) are worth knowing because they appear constantly and because their side ratios can be derived from the Pythagorean theorem. A 45-45-90 triangle is an isosceles right triangle, and its sides are in the ratio 1 : 1 : √2, so the hypotenuse is √2 times a leg. A 30-60-90 triangle is half of an equilateral triangle, and its sides are in the ratio 1 : √3 : 2, so the side opposite 30° is half the hypotenuse, and the side opposite 60° is √3 times the shorter leg. The special triangles are worth memorizing because they are the ones that appear in trigonometry problems and because their ratios are exact.

Worked Example 11 (Finding the hypotenuse): A right triangle has legs of 6 cm and 8 cm. Find the hypotenuse.
- Step 1: a² + b² = c², so 6² + 8² = c².
- Step 2: 36 + 64 = 100, so c² = 100 and c = 10 cm.
- Interpretation: the hypotenuse is 10 cm.

The example is the simplest application of the Pythagorean theorem. The two legs are given, and the hypotenuse is found by adding their squares and taking the square root. The example is worth studying because the 6-8-10 triangle is a multiple of the 3-4-5 triple, and because the computation is the pattern for all "find the hypotenuse" problems.

Worked Example 12 (Finding a leg): A 13-foot ladder leans against a vertical wall with its base 5 feet from the wall. How high up the wall does the ladder reach?
- Step 1: a = 5, c = 13, and we need leg b: 5² + b² = 13².
- Step 2: 25 + b² = 169, so b² = 144 and b = 12 feet.
- Interpretation: the ladder reaches 12 feet up the wall.

The example shows the reverse Pythagorean problem: a leg is found from the hypotenuse and the other leg. The computation is a subtraction of squares followed by a square root. The example is worth studying because the 5-12-13 triangle is a standard triple, and because the ladder problem is a classic real-world application.

Worked Example 13 (Finding a leg with a non-triple): A right triangle has a hypotenuse of 20 m and one leg of 9 m. Find the other leg.
- Step 1: 9² + b² = 20², so 81 + b² = 400.
- Step 2: b² = 319, so b = √319 ≈ 17.86 m.
- Interpretation: the other leg is about 17.86 m.

The example shows a Pythagorean problem that does not involve a whole-number triple. The answer is a square root that does not simplify to an integer, so the result is rounded. The example is worth studying because most real-world right triangles are not triples, and because the decimal approximation is the standard way to report the answer.

Worked Example 14 (Classifying a triangle): A triangle has sides 7, 8, and 11. Is it acute, right, or obtuse?
- Step 1: The longest side is 11, so compare 7² + 8² with 11².
- Step 2: 49 + 64 = 113, and 11² = 121.
- Step 3: Since 113 < 121, the triangle is obtuse.
- Interpretation: the triangle is obtuse.

The example shows the converse of the Pythagorean theorem used to classify a triangle. The comparison of a² + b² with c² determines the classification: equal means right, greater means acute, less means obtuse. The example is worth studying because the classification is a useful application of the theorem, and because the comparison is easy to perform.

Worked Example 15 (45-45-90 special triangle): A 45-45-90 triangle has legs of length 5. Find the hypotenuse.
- Step 1: The legs are equal, so a = b = 5.
- Step 2: 5² + 5² = c², so 25 + 25 = 50 and c = √50 = 5√2 ≈ 7.07.
- Interpretation: the hypotenuse is 5√2 ≈ 7.07.

The example shows the 45-45-90 special triangle. The hypotenuse is √2 times the leg, and the computation confirms it. The example is worth studying because the 45-45-90 triangle is the isosceles right triangle, and because the ratio 1 : 1 : √2 is worth memorizing.

Worked Example 16 (30-60-90 special triangle): A 30-60-90 triangle has a hypotenuse of 10. Find the two legs.
- Step 1: The side opposite 30° is half the hypotenuse, so the shorter leg is 5.
- Step 2: The side opposite 60° is √3 times the shorter leg, so the longer leg is 5√3 ≈ 8.66.
- Interpretation: the legs are 5 and 5√3 ≈ 8.66.

The example shows the 30-60-90 special triangle. The shorter leg is half the hypotenuse, and the longer leg is √3 times the shorter leg. The example is worth studying because the 30-60-90 triangle is half of an equilateral triangle, and because the ratio 1 : √3 : 2 is worth memorizing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CHOOSING THE RIGHT APPROACH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tools in this topic are not interchangeable, and the choice among them depends on what is given and what is asked.

• Use the angle-sum theorem when the problem involves the angles of a triangle and one angle is missing. The three angles sum to 180°, so the missing angle is the difference.

• Use the isosceles base-angle property when the triangle has two equal sides and the problem involves the angles. The two base angles are equal, and the vertex angle is the remainder.

• Use similarity when the problem involves two triangles of the same shape but different sizes, or when indirect measurement is required. The corresponding sides are proportional, and the AA rule is the standard similarity criterion.

• Use congruence when the problem involves two triangles of the same size and shape, and the corresponding sides and angles are equal. SSS, SAS, ASA, and AAS are the standard congruence criteria.

• Use the Pythagorean theorem when the problem involves a right triangle and two of the three sides are given. The theorem relates the three sides, and the missing side is found by solving for it.

• Use the converse of the Pythagorean theorem when the problem asks whether a triangle is right, acute, or obtuse from its side lengths. The comparison of a² + b² with c² determines the classification.

• Use the special right triangles (45-45-90 and 30-60-90) when the angles are known to be 45°, 45°, 90° or 30°, 60°, 90°. The side ratios are exact and can be used instead of the Pythagorean theorem.

Worked Example 17 (Choosing the approach): For each situation, state which approach is most appropriate and explain why.
- Two angles of a triangle are 40° and 65°, and the third is missing: angle-sum theorem, because the three angles sum to 180°.
- An isosceles triangle has a vertex angle of 40°, and the base angles are missing: isosceles base-angle property, because the two base angles are equal.
- A 6-foot person casts a 4-foot shadow, and a tree casts a 22-foot shadow: similarity, because the sun's rays form similar triangles.
- A right triangle has legs 9 and 12, and the hypotenuse is missing: Pythagorean theorem, because the triangle is right and two sides are given.
- A triangle has sides 5, 6, and 9, and the question is whether it is acute, right, or obtuse: converse of the Pythagorean theorem, because the side lengths determine the classification.

The example shows the choice of approach applied to five situations. In each case, the choice follows from what is given and what is asked. The example is worth studying because the choice is a decision, not a formula, and because the decision should be made before the computation is performed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the angle-sum theorem or from confusing congruence and similarity.

• Forgetting that the angles of a triangle sum to 180°. The angle-sum theorem is the foundation of the topic, and using a different total (such as 360° for a quadrilateral) produces wrong answers.

• Assuming that an isosceles triangle's equal angles are the ones you expect. The equal angles are the base angles (opposite the equal sides), not the vertex angle. Identifying the wrong pair of angles as equal produces a wrong answer.

• Confusing congruent and similar triangles. Congruent triangles are the same size and shape, and similar triangles are the same shape but possibly different sizes. Using one concept when the other is intended produces wrong conclusions.

• Using the wrong correspondence in a similarity problem. The corresponding sides must be matched correctly (AB ↔ DE, BC ↔ EF, AC ↔ DF), or the scale factor will be wrong and every subsequent computation will be wrong.

• Forgetting to check the triangle inequality. Three lengths can form a triangle only if the sum of any two is greater than the third. A problem that gives lengths that violate the inequality has no valid triangle, and the correct answer is "no triangle."

• Using the Pythagorean theorem on a non-right triangle. The theorem applies only to right triangles. For acute or obtuse triangles, the relationship is an inequality, not an equation, and using the equation produces a wrong answer.

• Mixing up the legs and the hypotenuse in the Pythagorean theorem. The hypotenuse is always the longest side and is always opposite the right angle. Substituting a leg for the hypotenuse produces a wrong equation and a wrong answer.

• Forgetting to take the square root at the end. The Pythagorean theorem gives c², not c. Stopping at c² leaves the answer in squared units and is wrong.

• Rounding too early in a multi-step problem. Rounding the intermediate results can accumulate error, especially when square roots are involved. Carry extra digits through the intermediate steps and round only the final answer.

• Reporting the answer without units. A side length should have linear units (cm, m, ft, in.), and an angle should have degrees (°). A number without units is incomplete.

Every one of these errors disappears if the correct theorem or criterion is identified before the computation is performed, the correspondence between sides and angles is checked, and the answer is verified against the triangle's expected properties.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• The interior angles of any triangle always sum to 180°. This is the foundation of the topic, and it is the reason two angles determine the third.

• Triangles are classified by sides (equilateral, isosceles, scalene) and by angles (acute, right, obtuse). The two classifications are independent, and a triangle can be isosceles and right, isosceles and obtuse, or scalene and acute.

• In an isosceles triangle, the base angles (opposite the equal sides) are equal. This is the Isosceles Triangle Theorem, and its converse is also true.

• An equilateral triangle has three 60° angles, because all three sides are equal and the angles sum to 180°.

• Similar triangles have equal corresponding angles and proportional corresponding sides. The AA similarity rule (two equal angles) is the standard criterion.

• Congruent triangles have equal corresponding sides and angles. SSS, SAS, ASA, and AAS are the standard congruence criteria.

• Similar triangles allow indirect measurement: the height of a tree, the width of a river, or the distance to a star can be found by comparing a small known triangle to a large unknown one.

• For any right triangle with legs a, b and hypotenuse c: a² + b² = c². The theorem applies only to right triangles, and the converse (a² + b² = c² implies a right triangle) is also true.

• The converse of the Pythagorean theorem classifies a triangle as right (a² + b² = c²), acute (a² + b² > c²), or obtuse (a² + b² < c²).

• The common Pythagorean triples (3, 4, 5), (5, 12, 13), (8, 15, 17), and (7, 24, 25) are worth memorizing, along with their multiples.

• The special right triangles (45-45-90 with ratio 1 : 1 : √2, and 30-60-90 with ratio 1 : √3 : 2) are worth memorizing because they appear constantly and their ratios are exact.

• The triangle inequality (the sum of any two sides must exceed the third) is the condition for three lengths to form a triangle. A problem that violates the inequality has no valid triangle.

• Triangles are rigid: a triangle with three fixed side lengths has exactly one shape (up to reflection). This rigidity is why triangles are used in structures, and it is the geometric reason triangles are special among polygons.
`,
  examples: [
    "If two angles of a triangle are 52° and 73°, the third angle is 180° - (52° + 73°) = 55°.",
    "An equilateral triangle always has three 60° angles, because 3x = 180° gives x = 60°.",
    "An isosceles triangle with a vertex angle of 44° has base angles of (180° - 44°)/2 = 68°.",
    "An isosceles triangle with a base angle of 35° has a vertex angle of 180° - 2(35°) = 110°, so the triangle is obtuse.",
    "A right triangle with legs 6 cm and 8 cm has hypotenuse sqrt(6^2 + 8^2) = sqrt(100) = 10 cm.",
    "A right triangle with hypotenuse 17 m and one leg 8 m has other leg sqrt(17^2 - 8^2) = sqrt(225) = 15 m.",
    "A 13-foot ladder leaning 5 feet from a wall reaches 12 feet up the wall, because 5^2 + 12^2 = 13^2.",
    "If Triangle ABC is similar to Triangle DEF with scale factor 3, and AB = 5, then DE = 15.",
    "A 6-foot person casting a 4-foot shadow, and a tree casting a 22-foot shadow, gives tree height = 6 × (22/4) = 33 feet.",
    "Two triangles with angles 40°, 60°, and 80° are similar by the AA rule, because two angles match and the third is forced.",
    "Two triangles with all three pairs of corresponding sides equal are congruent by the SSS criterion.",
    "A triangle with sides 7, 8, and 11 is obtuse, because 7^2 + 8^2 = 113 < 11^2 = 121.",
    "A triangle with sides 5, 6, and 9 is obtuse, because 5^2 + 6^2 = 61 < 9^2 = 81.",
    "A triangle with sides 6, 8, and 10 is right, because 6^2 + 8^2 = 100 = 10^2.",
    "A triangle with sides 5, 5, and 6 is acute, because 5^2 + 5^2 = 50 > 6^2 = 36.",
    "A 45-45-90 triangle with legs of 5 has hypotenuse 5√2 ≈ 7.07.",
    "A 30-60-90 triangle with hypotenuse 10 has shorter leg 5 and longer leg 5√3 ≈ 8.66.",
    "The 3-4-5, 5-12-13, 8-15-17, and 7-24-25 triples are the most common Pythagorean triples, and their multiples are also triples.",
    "A triangle with sides 2, 3, and 6 is impossible, because 2 + 3 = 5 < 6, violating the triangle inequality.",
    "The angle-sum theorem is proved by drawing a line through a vertex parallel to the opposite side, and using alternate interior angles.",
    "In any triangle, the longest side is opposite the largest angle, and the shortest side is opposite the smallest angle.",
    "A triangle with sides 5, 5, and 8 is isosceles and obtuse, because the two equal sides are shorter than the longest side and 5^2 + 5^2 = 50 < 8^2 = 64.",
    "An equilateral triangle is always acute, because all three angles are 60°.",
    "A right triangle cannot be equilateral, because an equilateral triangle has three 60° angles and no right angle.",
    "The hypotenuse is always the longest side of a right triangle, so a computed hypotenuse shorter than a leg signals an error.",
    "Stopping at c² instead of taking the square root leaves the answer in squared units and is wrong.",
    "Using the Pythagorean theorem on an acute or obtuse triangle is a category error; the theorem applies only to right triangles.",
    "The triangle inequality (the sum of any two sides must exceed the third) is the condition for three lengths to form a triangle.",
    "Similar triangles preserve shape but not size; congruent triangles preserve both shape and size.",
  ],
};

export default topic;