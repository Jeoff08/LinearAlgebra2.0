// filename: angles.ts

const topic = {
  id: "angles",
  title: "Angles",
  summary:
    "An angle is formed by two rays sharing a common vertex, classified by its degree measure and its geometric relationships with adjacent, vertical, or parallel-line angles.",
  details: `
An angle is formed by two rays (the sides of the angle) that share a common endpoint called the vertex. Angles are commonly measured in degrees (°), where one full rotation around a point equals 360°. The degree is a historical unit it comes from the Babylonians, who divided the circle into 360 parts because 360 has many divisors but it remains the standard unit in geometry, navigation, and everyday measurement. Understanding angles is the foundation for the study of triangles, polygons, and circles, and it is the first place where geometric reasoning becomes quantitative.

The measurement of an angle is a measurement of rotation. To measure an angle, imagine fixing one ray in place and rotating the other ray around the vertex until it reaches the position of the second ray. The amount of rotation is the angle's measure, and it is measured in degrees, with a full rotation being 360°. This rotation interpretation is worth keeping in mind because it explains why angles add the way they do: if you rotate through one angle and then continue rotating through another angle, the total rotation is the sum of the two angles, provided the rotations are in the same direction and share the vertex.

The naming of angles is worth a note before the classifications. An angle is named by three points: a point on one ray, the vertex, and a point on the other ray, with the vertex in the middle. For example, angle ABC has its vertex at B, with rays BA and BC as its sides. When the context is clear, an angle can be named by its vertex alone (angle B) or by a lowercase letter or number placed inside the angle. The three-point naming is the most precise and is the standard in geometry texts, and it is worth using it when there is any chance of confusion.

This topic covers the classification of angles by measure (acute, right, obtuse, straight, and reflex), the special angle pairs (complementary, supplementary, linear pairs, and vertical angles), the relationships formed when a transversal cuts parallel lines (corresponding, alternate interior, alternate exterior, and same-side interior angles), the algebraic problems that arise from these relationships, and a set of common errors that produce wrong angle measures or wrong justifications.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CLASSIFYING ANGLES BY MEASURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Acute Angle: Measures greater than 0° and less than 90°.
- Right Angle: Measures exactly 90° (often marked with a small square at the vertex; formed by perpendicular lines).
- Obtuse Angle: Measures greater than 90° and less than 180°.
- Straight Angle: Measures exactly 180° (forms a straight line).
- Reflex Angle: Measures greater than 180° and less than 360°.

The classifications are exhaustive and mutually exclusive, which is worth stating precisely. Every angle with a measure between 0° and 360° falls into exactly one of the five categories, with the boundary cases (0°, 90°, 180°) being special. The zero angle (0°) and the full angle (360°) are sometimes included as additional categories, but they are degenerate cases and are rarely encountered in practice. The five categories above are the ones that appear in every geometry course, and they are worth memorizing in order from smallest to largest.

The right angle is the most important of the five, because it is the reference for perpendicularity and because it is the angle at the corner of every square and rectangle. A right angle is marked with a small square at the vertex rather than with a number, which is a convention worth knowing because the marking is the standard way to indicate perpendicularity in diagrams. When a diagram shows a small square at a vertex, the angle is 90° by definition, and no number is needed.

The straight angle is also worth emphasizing because it is the link between angles and lines. A straight angle measures exactly 180°, which is the measure of the angle formed by two rays that point in exactly opposite directions. A straight angle is the same thing as a line (when the two rays are considered as parts of a single line), and it is the reference for the supplementary relationship: two angles that together form a straight line are supplementary, because 180° is the total measure of the straight angle.

Worked Example 1 (Classifying angles): Classify each angle by measure: 35°, 90°, 120°, 180°, and 250°.
- 35°: acute (between 0° and 90°).
- 90°: right (exactly 90°).
- 120°: obtuse (between 90° and 180°).
- 180°: straight (exactly 180°).
- 250°: reflex (between 180° and 360°).

The example shows the classification of five angles, one from each category. The boundaries are checked explicitly (35° is between 0° and 90°, 120° is between 90° and 180°, and so on), and the classification follows directly. The example is worth studying because the classification is the most basic skill in the topic, and because the boundary cases (90° and 180°) are where errors are most likely to occur.

Worked Example 2 (Identifying a right angle): A diagram shows two lines meeting at a vertex, with a small square drawn at the vertex. What is the measure of the angle, and what does the square indicate?
- The small square indicates a right angle, so the angle measures 90°.
- The two lines are perpendicular, which means they meet at a right angle.
- The square marking is the standard convention for perpendicularity, and no numerical measure is needed when the square is present.

The example shows the right-angle convention in a diagram. The small square is the marker, and the angle is 90° by definition. The example is worth studying because diagrams in geometry often use the square instead of a number, and because recognizing the convention is essential for reading the diagram correctly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. ANGLE PAIRS: COMPLEMENTARY, SUPPLEMENTARY, AND VERTICAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Complementary Angles: Two angles whose measures add up to 90°.
  Example: 35° and 55° are complementary because 35° + 55° = 90°.
- Supplementary Angles: Two angles whose measures add up to 180°.
  Example: 110° and 70° are supplementary because 110° + 70° = 180°.
- Linear Pair: Two adjacent angles whose non-common sides form a straight line; they are always supplementary (sum = 180°).
- Vertical Angles: The opposite (non-adjacent) angles formed when two lines intersect. Vertical angles are ALWAYS equal in measure.

The complementary and supplementary relationships are worth distinguishing carefully, because they are the two most common angle-pair relationships and the two most commonly confused. Complementary angles sum to 90°, and supplementary angles sum to 180°. The mnemonic "C comes before S in the alphabet, and 90 comes before 180" is a useful way to keep the two straight. The relationships apply to any two angles, whether or not they are adjacent two angles that do not share a vertex can still be complementary or supplementary.

The linear-pair and vertical-angle relationships are the relationships that arise when angles are adjacent or when lines intersect. A linear pair is a pair of adjacent angles whose non-common sides form a straight line, which means the two angles together form a straight angle, so their measures sum to 180°. The linear pair is a special case of supplementary angles (the supplementary relationship plus the adjacency). Vertical angles are the angles opposite each other when two lines intersect, and they are always equal because they are both supplementary to the same adjacent angle.

The proof that vertical angles are equal is worth understanding, because it is the simplest example of a geometric argument and it shows why the relationship holds. When two lines intersect, they form four angles. The angle at the top and the angle at the bottom are vertical angles. Each of them is supplementary to the angle on its right (because together they form a straight line). So if the top angle is x, the right angle is 180° − x, and the bottom angle is also 180° − x (because it is supplementary to the right angle). Therefore, the top angle equals the bottom angle. The proof uses the same supplementary relationship twice, and it is the model for many other geometric arguments.

Worked Example 3 (Complementary angles): Find the complement of a 28° angle.
- Complement = 90° − 28° = 62°.
- Check: 28° + 62° = 90°.
- Interpretation: a 28° angle and a 62° angle are complementary.

The example is the standard complement computation. The complement is found by subtracting the angle from 90°, and the check confirms that the two angles sum to 90°. The example is worth studying because the complement computation is one of the two most basic operations in the topic, and because the check is a useful habit that catches subtraction errors.

Worked Example 4 (Supplementary angles): Find the supplement of a 115° angle.
- Supplement = 180° − 115° = 65°.
- Check: 115° + 65° = 180°.
- Interpretation: a 115° angle and a 65° angle are supplementary.

The example is the standard supplement computation. The supplement is found by subtracting the angle from 180°, and the check confirms that the two angles sum to 180°. The example is worth studying because the supplement computation is the other most basic operation in the topic, and because the two computations are easily confused students sometimes subtract from 90° when they should subtract from 180°, or vice versa.

Worked Example 5 (Algebraic complementary angles): Two angles are complementary. One angle measures (3x + 10)° and the other measures (2x − 5)°. Find both angles.
- Step 1: Set their sum equal to 90°: (3x + 10) + (2x − 5) = 90.
- Step 2: Simplify: 5x + 5 = 90.
- Step 3: Solve for x: 5x = 85, so x = 17.
- Step 4: Find each angle: 3(17) + 10 = 61° and 2(17) − 5 = 29°.
- Check: 61° + 29° = 90°.

The example shows the algebraic version of the complementary relationship. The sum of the two expressions is set equal to 90°, and the equation is solved for x. The example is worth studying because algebraic angle problems are the most common application of the complementary relationship, and because the check (61° + 29° = 90°) verifies both the solution and the substitution.

Worked Example 6 (Algebraic supplementary angles): Two angles are supplementary. One angle measures (4x − 15)° and the other measures (2x + 45)°. Find both angles.
- Step 1: Set their sum equal to 180°: (4x − 15) + (2x + 45) = 180.
- Step 2: Simplify: 6x + 30 = 180.
- Step 3: Solve for x: 6x = 150, so x = 25.
- Step 4: Find each angle: 4(25) − 15 = 85° and 2(25) + 45 = 95°.
- Check: 85° + 95° = 180°.

The example shows the algebraic version of the supplementary relationship. The procedure is the same as in the complementary case, but the sum is 180° instead of 90°. The example is worth studying because it shows the parallel structure between the two algebraic patterns, and because the check confirms both angles.

Worked Example 7 (Vertical angles): Two intersecting lines form an angle of 130°. Find the measures of the other three angles.
- The vertical angle opposite the 130° angle is also 130°.
- The two adjacent angles are supplementary to 130°, so each is 180° − 130° = 50°.
- So the four angles are 130°, 50°, 130°, and 50°.
- Check: the two vertical pairs are equal (130° = 130° and 50° = 50°), and each adjacent pair is supplementary (130° + 50° = 180°).

The example shows the vertical-angle relationship in a complete problem. The opposite angle is equal, and the adjacent angles are supplementary. The example is worth studying because vertical angles appear in every diagram with intersecting lines, and because the complete solution (all four angles) is what the relationship gives you.

Worked Example 8 (Linear pair): Two adjacent angles form a linear pair. One angle measures 73°. Find the other angle.
- Linear pairs are supplementary, so the other angle is 180° − 73° = 107°.
- The two angles are adjacent (share a vertex and a side), and their non-common sides form a straight line.

The example shows the linear-pair relationship. The two angles are adjacent and supplementary, so the unknown angle is the supplement of the known angle. The example is worth studying because the linear pair is the most common supplementary configuration in diagrams, and because it is the basis for the vertical-angle proof.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. PARALLEL LINES CUT BY A TRANSVERSAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A transversal is a line that intersects two or more lines. When a transversal crosses two PARALLEL lines, eight angles are formed with special equal or supplementary relationships:
- Corresponding Angles (same relative position at each intersection): EQUAL.
- Alternate Interior Angles (between the parallel lines, opposite sides of transversal): EQUAL.
- Alternate Exterior Angles (outside the parallel lines, opposite sides of transversal): EQUAL.
- Same-Side (Consecutive) Interior Angles (between the parallel lines, same side): SUPPLEMENTARY (sum = 180°).

The four relationships are the core of the parallel-lines topic, and they are worth learning as a set because they always appear together. The corresponding angles are the angles in the same position at each intersection (upper-left with upper-left, upper-right with upper-right, and so on). The alternate interior angles are the angles between the parallel lines, on opposite sides of the transversal. The alternate exterior angles are the angles outside the parallel lines, on opposite sides of the transversal. The same-side interior angles are the angles between the parallel lines, on the same side of the transversal.

The word "alternate" is the key to the alternate relationships: it means "on opposite sides of the transversal." The word "interior" means "between the parallel lines," and "exterior" means "outside the parallel lines." The word "corresponding" means "in the same position at each intersection." Once the vocabulary is clear, the relationships follow: the three "equal" relationships are corresponding, alternate interior, and alternate exterior, and the one "supplementary" relationship is same-side interior.

The equal relationships are the ones that make parallel lines so useful in geometry, because they allow an unknown angle to be found from a single known angle. If one angle is known, then three other angles are equal to it (by the equal relationships), and the remaining four are supplementary to it. In a diagram with two parallel lines cut by a transversal, there are really only two distinct angle measures: the acute measure and the obtuse measure (assuming the transversal is not perpendicular to the parallel lines), and every angle is either one or the other.

Worked Example 9 (Corresponding angles): Two parallel lines are cut by a transversal, and the upper-left angle at the top intersection measures 70°. What is the measure of the upper-left angle at the bottom intersection?
- Corresponding angles are equal, so the upper-left angle at the bottom intersection is also 70°.
- The two angles are in the same relative position at their respective intersections.

The example shows the corresponding-angle relationship. The two angles are in the same position at their intersections, so they are equal. The example is worth studying because corresponding angles are the easiest of the four relationships to identify (same position), and because the relationship is the basis for the other three.

Worked Example 10 (Alternate interior angles): Two parallel lines are cut by a transversal, and an interior angle on the left side measures 105°. What is the measure of the interior angle on the right side?
- Alternate interior angles are equal, so the alternate interior angle is also 105°.
- The two angles are between the parallel lines, on opposite sides of the transversal.

The example shows the alternate-interior relationship. The two angles are between the parallel lines and on opposite sides of the transversal, so they are equal. The example is worth studying because the alternate-interior relationship is the one most commonly used in problems, and because the location (between the parallel lines, opposite sides) is the key to identifying it.

Worked Example 11 (Same-side interior angles): Two parallel lines are cut by a transversal, and a same-side interior angle measures 75°. What is the measure of the other same-side interior angle?
- Same-side interior angles are supplementary, so the other angle is 180° − 75° = 105°.
- The two angles are between the parallel lines, on the same side of the transversal, and they sum to 180°.

The example shows the same-side-interior relationship. The two angles are on the same side of the transversal and between the parallel lines, so they are supplementary. The example is worth studying because the same-side relationship is the odd one out (supplementary rather than equal), and because it is easy to misidentify as an alternate relationship.

Worked Example 12 (Complete diagram): Two parallel lines are cut by a transversal. If one acute angle measures 48°, what are the measures of the remaining seven angles?
- Every angle formed is either 48° or its supplement 180° − 48° = 132°.
- All four acute angles (vertical, corresponding, alternate interior/exterior to the 48° angle) measure 48°.
- All four obtuse angles measure 132°.
- The complete diagram has four 48° angles and four 132° angles.

The example shows the complete solution for a parallel-lines diagram. Only two distinct measures appear, and the eight angles split evenly between them. The example is worth studying because the complete diagram is the standard problem in the topic, and because the split (four acute and four obtuse) is a useful check on the answer.

Worked Example 13 (Algebraic parallel-lines problem): Two parallel lines are cut by a transversal. A corresponding pair of angles measures (2x + 20)° and (3x − 10)°. Find x and the measure of each angle.
- Corresponding angles are equal, so 2x + 20 = 3x − 10.
- Solve: 20 + 10 = 3x − 2x, so x = 30.
- Find each angle: 2(30) + 20 = 80° and 3(30) − 10 = 80°.
- Check: both angles are 80°, which is consistent with the corresponding-angle relationship.

The example shows the algebraic version of the parallel-lines problem. The corresponding angles are set equal, and the equation is solved for x. The example is worth studying because the algebraic version is the most common form of the problem in textbooks, and because the check (both angles equal 80°) verifies the solution.

Worked Example 14 (Algebraic supplementary parallel-lines problem): Two parallel lines are cut by a transversal. A pair of same-side interior angles measures (3x + 15)° and (2x + 25)°. Find x and the measure of each angle.
- Same-side interior angles are supplementary, so (3x + 15) + (2x + 25) = 180.
- Simplify: 5x + 40 = 180, so 5x = 140 and x = 28.
- Find each angle: 3(28) + 15 = 99° and 2(28) + 25 = 81°.
- Check: 99° + 81° = 180°, which is consistent with the supplementary relationship.

The example shows the algebraic version of the same-side-interior problem. The two expressions are set to sum to 180°, and the equation is solved for x. The example is worth studying because the supplementary version is the algebraic counterpart of the equal version, and because the check confirms both the solution and the relationship.

Worked Example 15 (Real-world parallel-lines problem): Two parallel rails are crossed by a diagonal brace at a 60° angle. What is the measure of the alternate interior angle?
- Alternate interior angles are equal, so the alternate interior angle is also 60°.
- The two angles are between the parallel rails, on opposite sides of the brace.

The example shows the parallel-lines relationships in a real-world context. The rails are parallel and the brace is the transversal, so the alternate-interior relationship applies. The example is worth studying because the real-world framing makes the abstraction concrete, and because the relationship is the same regardless of the physical context.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CLOCK ANGLES (AN APPLICATION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An analog clock is a natural source of angle problems, because the hour and minute hands rotate around the clock face and the angle between them changes over time. The clock face is divided into 12 hours, so each hour mark is 360°/12 = 30° apart. The minute hand moves 360° in 60 minutes, which is 6° per minute. The hour hand moves 360° in 12 hours, which is 0.5° per minute. These rates are the basis for all clock-angle problems.

The clock angle at a given time is found by computing the position of each hand and taking the difference. The position of the minute hand is 6° times the number of minutes. The position of the hour hand is 30° times the hour plus 0.5° times the number of minutes (because the hour hand moves continuously). The angle between the hands is the absolute difference between the two positions, reduced to the range 0° to 180° (since the smaller angle is the one usually reported).

Worked Example 16 (Angle at 3:00): What is the angle between the hour and minute hands at 3:00?
- Minute hand position: 6° × 0 = 0°.
- Hour hand position: 30° × 3 = 90°.
- Angle between: |90° − 0°| = 90°.
- Interpretation: the hands form a right angle at 3:00.

The example shows the clock-angle computation at a simple time. The hands are 90° apart, which is the well-known right angle at 3:00. The example is worth studying because it is the simplest clock-angle problem, and because it confirms the 30°-per-hour rate.

Worked Example 17 (Angle at 3:30): What is the angle between the hour and minute hands at 3:30?
- Minute hand position: 6° × 30 = 180°.
- Hour hand position: 30° × 3 + 0.5° × 30 = 90° + 15° = 105°.
- Angle between: |180° − 105°| = 75°.
- Interpretation: the hands are 75° apart at 3:30.

The example shows a clock-angle computation where the hour hand has moved off the hour mark. The hour hand is at 105° (not 90°), because it has moved 15° in the 30 minutes. The example is worth studying because it shows the continuous motion of the hour hand, which is the feature that makes clock problems nontrivial.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from confusing the complementary and supplementary relationships or from misidentifying the parallel-lines relationships.

• Confusing complementary and supplementary. Complementary angles sum to 90°, and supplementary angles sum to 180°. The two are easy to mix up, and the mnemonic "C before S, 90 before 180" is a useful reminder.

• Subtracting from the wrong total. When finding the complement, subtract from 90°; when finding the supplement, subtract from 180°. Using the wrong total produces an answer that is off by 90°.

• Misidentifying the angle relationship in a diagram. The four parallel-lines relationships look similar, and identifying the correct one requires attention to whether the angles are interior or exterior, on the same side or opposite sides, and in the same position. The labels are the key, and reading them carefully prevents the error.

• Assuming angles are equal when they are supplementary. The three equal relationships (corresponding, alternate interior, alternate exterior) are equal, but the same-side interior relationship is supplementary. Assuming all four are equal is a common error.

• Forgetting that vertical angles are always equal. Vertical angles are equal regardless of the measures of the other angles, and this is true for any two intersecting lines parallel or not. The vertical-angle relationship does not require parallel lines.

• Not checking the answer. Every angle problem has a check: the two angles should sum to 90° (complementary), 180° (supplementary), or be equal (vertical, corresponding, alternate). Performing the check catches most errors.

• Using the wrong clock rate. The minute hand moves 6° per minute, and the hour hand moves 0.5° per minute. Using the wrong rate produces a wrong angle, especially for times that are not on the hour.

• Forgetting to reduce the clock angle to the smaller angle. The angle between the hands is the smaller of the two possible angles, so an answer greater than 180° should be subtracted from 360°.

Every one of these errors disappears if the relationship is identified before the arithmetic is performed, the correct total (90° or 180°) is used, and the answer is checked against the relationship.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Angles are classified as acute (< 90°), right (= 90°), obtuse (90° to 180°), straight (= 180°), or reflex (> 180°). Every angle between 0° and 360° falls into exactly one category.

• Complementary angles sum to 90°, and supplementary angles sum to 180°. The complement of an angle is 90° minus the angle, and the supplement is 180° minus the angle.

• A linear pair is two adjacent angles whose non-common sides form a straight line, so the pair is supplementary.

• Intersecting lines create vertical angles that are always congruent (equal). Vertical angles are equal regardless of whether the lines are parallel.

• When a transversal cuts parallel lines, corresponding, alternate interior, and alternate exterior angles are equal, while same-side (consecutive) interior angles sum to 180°.

• The four parallel-lines relationships are all variations of the same underlying fact: when the lines are parallel, the angles in the diagram take on only two distinct measures (an acute measure and an obtuse measure), and every angle is either one or the other.

• Algebraic angle problems set the sum of two expressions equal to 90° (complementary), 180° (supplementary), or each other (equal relationships), and then solve for the variable.

• Clock angles are computed from the rates of the hands: the minute hand moves 6° per minute and the hour hand moves 0.5° per minute. The angle between the hands is the absolute difference of their positions, reduced to the range 0° to 180°.

• The check on any angle problem is to verify that the two angles satisfy the relationship that was used to set up the equation they should sum to 90°, sum to 180°, or be equal.

• Angles are measured in degrees, with a full rotation being 360°. The degree is a historical unit, but it remains the standard in geometry, and the 360° full rotation is the basis for all angle classifications and relationships.
`,
  examples: [
    "The complement of a 28° angle is 90° - 28° = 62°.",
    "The supplement of a 115° angle is 180° - 115° = 65°.",
    "If two intersecting lines form an angle of 130°, the vertical angle opposite it is also 130°, and the two adjacent angles are each 50°.",
    "At 3:00 on an analog clock, the hour and minute hands form a 90° right angle.",
    "If two parallel rails are crossed by a diagonal brace at a 60° angle, the alternate interior angle is also 60°.",
    "Classify 35° as acute, 90° as right, 120° as obtuse, 180° as straight, and 250° as reflex.",
    "A 90° angle is marked with a small square at the vertex, indicating perpendicularity.",
    "Two complementary angles measure (3x + 10)° and (2x - 5)°: solving 5x + 5 = 90 gives x = 17, so the angles are 61° and 29°.",
    "Two supplementary angles measure (4x - 15)° and (2x + 45)°: solving 6x + 30 = 180 gives x = 25, so the angles are 85° and 95°.",
    "Two adjacent angles form a linear pair; one measures 73°, so the other is 180° - 73° = 107°.",
    "Two parallel lines cut by a transversal with one acute angle of 48°: four angles measure 48° and four measure 132°.",
    "Corresponding angles are equal, so if the upper-left angle at one intersection is 70°, the upper-left angle at the other intersection is also 70°.",
    "Alternate interior angles are equal, so an interior angle of 105° on the left means the alternate interior angle on the right is 105°.",
    "Same-side interior angles are supplementary, so a same-side interior angle of 75° means the other same-side interior angle is 105°.",
    "Algebraic corresponding angles (2x + 20)° and (3x - 10)°: setting them equal gives x = 30, and both angles are 80°.",
    "Algebraic same-side interior angles (3x + 15)° and (2x + 25)°: setting the sum to 180 gives x = 28, and the angles are 99° and 81°.",
    "The angle between clock hands at 3:00 is |30°(3) - 6°(0)| = 90°.",
    "The angle between clock hands at 3:30 is |30°(3) + 0.5°(30) - 6°(30)| = |105° - 180°| = 75°.",
    "The minute hand of a clock moves 6° per minute, and the hour hand moves 0.5° per minute.",
    "The vertical-angle relationship does not require parallel lines; it holds for any two intersecting lines.",
    "Confusing complementary and supplementary is the most common error; the mnemonic 'C before S, 90 before 180' prevents it.",
    "Assuming all four parallel-lines relationships are equal is a common error; the same-side interior relationship is supplementary.",
    "Every angle problem has a check: complementary angles should sum to 90°, supplementary angles to 180°, and equal relationships should give equal measures.",
  ],
};

export default topic;