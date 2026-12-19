// filename: right-triangle-trigonometry.ts

const topic = {
  id: "right-triangle-trigonometry",
  title: "Right Triangle Trigonometry",
  summary:
    "Right triangle trigonometry uses the ratios sine, cosine, and tangent (SOH-CAH-TOA) to find unknown side lengths and angles in right triangles.",
  details: `
Trigonometry ("triangle measurement") connects the acute angles of a right triangle to the ratios of its side lengths. Because all right triangles with the same acute angle θ are similar, the ratios of their sides remain constant regardless of the triangle's overall size. That single fact the constancy of the side ratios for a given angle is the foundation of the entire subject, and it is what makes trigonometry possible. Without it, a triangle's angles and side lengths would be independent of one another, and there would be no way to compute one from the other. With it, a single known angle and a single known side are enough to determine the rest of the triangle, and the trigonometric ratios are the tools that do the determining.

The similarity argument is worth understanding because it explains why the ratios are well-defined. Two right triangles with the same acute angle are similar, which means their corresponding sides are proportional. If one triangle is twice as large as the other, every side is twice as long, but the ratio of any two sides is unchanged. The ratio is therefore a property of the angle, not of the triangle's size, and that is why the sine, cosine, and tangent can be tabulated as functions of the angle. The tables in calculators and textbooks are possible only because the ratios depend on the angle alone.

The three primary ratios sine, cosine, and tangent are the ones that appear in every right-triangle problem, and they are worth learning as a set rather than as three separate facts. Sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, and tangent is opposite over adjacent. The mnemonic SOH-CAH-TOA is the standard memory aid, and it is worth using because the ratios are easy to confuse and the mnemonic keeps them straight. The three ratios are not independent the tangent is the sine divided by the cosine, and the Pythagorean identity sin²θ + cos²θ = 1 connects the sine and cosine but the basic definitions are the ones that get used in problems, and the identities are refinements.

The labeling of the sides relative to the angle is the part of the topic that trips up more students than any other. The hypotenuse is always the longest side and is always opposite the right angle, so its label does not depend on which acute angle is chosen. The opposite and adjacent sides, by contrast, depend on which acute angle is chosen: the side across from the angle is the opposite, and the side next to the angle (other than the hypotenuse) is the adjacent. If the other acute angle is chosen, the opposite and adjacent labels swap. This is why the first step of every trigonometry problem is to identify which acute angle is being used and to label the sides relative to that angle.

The angles of elevation and depression are applications of the ratios to real-world problems, and they are worth understanding because they are how trigonometry is used in surveying, navigation, and engineering. The angle of elevation is measured upward from a horizontal line of sight, and the angle of depression is measured downward from a horizontal line of sight. The two angles are equal when measured between the same two points, because the horizontal lines are parallel and the line of sight is a transversal. This equality is the reason a problem that gives an angle of depression can be solved with an angle of elevation, and it is worth remembering because it often simplifies the setup.

This topic covers the labeling of sides relative to an acute angle, the three primary trigonometric ratios and the SOH-CAH-TOA mnemonic, the use of the ratios to find an unknown side when one side and one acute angle are given, the use of the inverse trigonometric functions to find an unknown angle when two sides are given, the angles of elevation and depression and their equality, the degree-mode requirement for calculators, and a set of common errors that produce wrong side lengths or wrong angles.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. LABELING SIDES AND SOH-CAH-TOA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Relative to a chosen acute angle θ in a right triangle:
- Hypotenuse (Hyp): The longest side, opposite the 90° right angle.
- Opposite (Opp): The leg directly across from angle θ.
- Adjacent (Adj): The leg next to angle θ (that is not the hypotenuse).

The three labels are worth understanding as a system rather than as three separate facts. The hypotenuse is determined by the right angle alone, so it does not change when the acute angle changes. The opposite and adjacent are determined by the acute angle, so they swap when the other acute angle is chosen. In a right triangle with acute angles A and B, the side opposite A is adjacent to B, and the side adjacent to A is opposite B. The hypotenuse is the same for both angles. This swap is the source of most labeling errors, and it is worth practicing until it is automatic.

The Three Primary Trigonometric Ratios (remember SOH-CAH-TOA):
- sin(θ) = Opposite / Hypotenuse     (SOH)
- cos(θ) = Adjacent / Hypotenuse     (CAH)
- tan(θ) = Opposite / Adjacent       (TOA)

The ratios are worth connecting to each other because the connections are useful in problems and in checking answers. The tangent is the sine divided by the cosine: tan(θ) = sin(θ)/cos(θ) = (Opp/Hyp)/(Adj/Hyp) = Opp/Adj. The Pythagorean identity sin²θ + cos²θ = 1 follows from the Pythagorean theorem applied to the triangle, and it is a useful check on computed values. The three ratios are also connected by the complementarity of the acute angles: sin(θ) = cos(90° − θ), and cos(θ) = sin(90° − θ). The complementarity is the reason the co- in "cosine" stands for "complement," and it is worth knowing because it lets you reduce any angle to one less than 45°.

The values of the ratios for the special angles (30°, 45°, 60°) are worth memorizing because they appear constantly and because they can be derived from simple triangles. For a 45-45-90 triangle, the legs are equal and the hypotenuse is √2 times a leg, so sin(45°) = cos(45°) = 1/√2 ≈ 0.707 and tan(45°) = 1. For a 30-60-90 triangle, the side opposite 30° is half the hypotenuse, so sin(30°) = 0.5, cos(30°) = √3/2 ≈ 0.866, tan(30°) = 1/√3 ≈ 0.577, and the values for 60° are the complements. The special-angle values are worth learning because they are the ones that appear in textbook problems and because they are the ones that can be computed without a calculator.

Worked Example 1 (Labeling sides relative to an angle): In a right triangle with a 37° angle, the side opposite the 37° angle is 3 cm, the side adjacent to the 37° angle is 4 cm, and the hypotenuse is 5 cm. Label the sides relative to the 37° angle and compute the three ratios.
- Opposite = 3 cm (the side across from the 37° angle).
- Adjacent = 4 cm (the side next to the 37° angle, other than the hypotenuse).
- Hypotenuse = 5 cm (the side opposite the right angle).
- sin(37°) = 3/5 = 0.6.
- cos(37°) = 4/5 = 0.8.
- tan(37°) = 3/4 = 0.75.

The example is the 3-4-5 right triangle, which is the simplest right triangle with integer sides. The labels are assigned relative to the 37° angle, and the three ratios are computed from the labels. The example is worth studying because the 3-4-5 triangle is the standard test case for trigonometry, and because the ratios (0.6, 0.8, 0.75) are easy to verify and easy to remember.

Worked Example 2 (Labeling relative to the other angle): In the same 3-4-5 right triangle, label the sides relative to the 53° angle (the other acute angle) and compute the three ratios.
- Opposite = 4 cm (the side across from the 53° angle).
- Adjacent = 3 cm (the side next to the 53° angle, other than the hypotenuse).
- Hypotenuse = 5 cm (unchanged, because it is opposite the right angle).
- sin(53°) = 4/5 = 0.8.
- cos(53°) = 3/5 = 0.6.
- tan(53°) = 4/3 ≈ 1.333.

The example shows the swap of the opposite and adjacent labels when the other acute angle is chosen. The hypotenuse is unchanged, but the opposite and adjacent are exchanged, and the sine and cosine are exchanged as a result. The example is worth studying because the swap is the most common source of labeling errors, and because the complementarity of the two angles (37° + 53° = 90°) is the reason sin(37°) = cos(53°) and cos(37°) = sin(53°).

Worked Example 3 (Computing a ratio): In a right triangle, the side opposite angle θ is 7 cm and the hypotenuse is 25 cm. Find sin(θ), cos(θ), and tan(θ).
- sin(θ) = Opp/Hyp = 7/25 = 0.28.
- Adjacent = √(25² − 7²) = √(625 − 49) = √576 = 24 cm (by the Pythagorean theorem).
- cos(θ) = Adj/Hyp = 24/25 = 0.96.
- tan(θ) = Opp/Adj = 7/24 ≈ 0.2917.

The example shows the computation of all three ratios from two given sides. The third side is found by the Pythagorean theorem, and the ratios are then computed. The example is worth studying because it shows how the Pythagorean theorem and the trigonometric ratios work together, and because the 7-24-25 triangle is a less familiar integer right triangle that appears in many problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FINDING AN UNKNOWN SIDE LENGTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To find a missing side when given one side and an acute angle:
Step 1: Label the given side and the unknown side relative to the given angle (Opp, Adj, or Hyp).
Step 2: Choose sin, cos, or tan based on which two sides are involved.
Step 3: Solve the equation for the unknown side (make sure your calculator is in DEGREE mode!).

The choice of ratio is determined entirely by which two sides are involved, and the choice is worth making systematically. If the problem involves the opposite and hypotenuse, use sine. If it involves the adjacent and hypotenuse, use cosine. If it involves the opposite and adjacent, use tangent. The mnemonic SOH-CAH-TOA encodes exactly this mapping, and the letters are worth reading as "which two sides" rather than as abstract formulas.

The solving step is a matter of algebra, and the algebra is worth doing carefully because the unknown is often in the numerator or the denominator of the ratio. If the unknown is in the numerator, multiply both sides by the denominator. If the unknown is in the denominator, multiply both sides by the unknown and then divide by the ratio. The two cases are different, and mixing them up produces an answer that is off by a factor of the ratio squared.

The degree-mode requirement is worth emphasizing because it is the most common technical error in the topic. Calculators can be set to degrees, radians, or grads, and the trigonometric functions return different values depending on the setting. A problem that gives angles in degrees must be solved in degree mode, and the setting should be checked before any computation is done. The error is easy to make and hard to notice, because the calculator gives a number without warning that the mode is wrong.

Worked Example 4 (Finding the opposite side using sine): A ramp rises at an angle of 18° with the ground. If the ramp is 15 meters long (along the slope), how high does it rise vertically?
- Step 1: Relative to 18°, the vertical height (h) is Opposite, and the 15 m ramp is the Hypotenuse.
- Step 2: Use sine (Opp/Hyp): sin(18°) = h/15.
- Step 3: Multiply both sides by 15: h = 15 × sin(18°) ≈ 15 × 0.3090 ≈ 4.64 meters.
- Interpretation: the ramp rises about 4.64 meters vertically.

The example is the standard ramp problem. The height is opposite the angle, the ramp length is the hypotenuse, and the sine ratio is the one that connects them. The example is worth studying because the ramp is a familiar real-world object, and because the computation (multiply the hypotenuse by the sine) is the pattern for all "find the opposite side" problems.

Worked Example 5 (Finding the adjacent side using cosine): A 20-foot ladder leans against a wall at an angle of 65° with the ground. How far is the base of the ladder from the wall?
- Step 1: Relative to 65°, the distance from the wall (d) is Adjacent, and the 20 ft ladder is the Hypotenuse.
- Step 2: Use cosine (Adj/Hyp): cos(65°) = d/20.
- Step 3: Multiply both sides by 20: d = 20 × cos(65°) ≈ 20 × 0.4226 ≈ 8.45 feet.
- Interpretation: the base of the ladder is about 8.45 feet from the wall.

The example is the standard ladder problem. The distance from the wall is adjacent to the angle, the ladder is the hypotenuse, and the cosine ratio is the one that connects them. The example is worth studying because the ladder problem is a classic application of right-triangle trigonometry, and because the computation (multiply the hypotenuse by the cosine) is the pattern for all "find the adjacent side" problems.

Worked Example 6 (Finding the opposite side using tangent): Standing 40 meters from the base of a building, a surveyor measures the angle of elevation to the roof as 52°. How tall is the building?
- Step 1: Relative to 52°, the building height (h) is Opposite, and the 40 m distance is Adjacent.
- Step 2: Use tangent (Opp/Adj): tan(52°) = h/40.
- Step 3: Multiply both sides by 40: h = 40 × tan(52°) ≈ 40 × 1.2799 ≈ 51.2 meters.
- Interpretation: the building is about 51.2 meters tall.

The example is the standard building-height problem. The height is opposite the angle of elevation, the distance from the building is adjacent, and the tangent ratio is the one that connects them. The example is worth studying because it introduces the angle of elevation, and because the computation (multiply the adjacent by the tangent) is the pattern for all "find the opposite side from the adjacent side" problems.

Worked Example 7 (Finding the hypotenuse using sine): In a right triangle, the side opposite a 40° angle is 12 cm. Find the hypotenuse.
- Step 1: Relative to 40°, the 12 cm side is Opposite, and the hypotenuse (h) is Hyp.
- Step 2: Use sine (Opp/Hyp): sin(40°) = 12/h.
- Step 3: Multiply both sides by h and divide by sin(40°): h = 12/sin(40°) ≈ 12/0.6428 ≈ 18.67 cm.
- Interpretation: the hypotenuse is about 18.67 centimeters.

The example shows a problem where the unknown is in the denominator of the ratio. The unknown is the hypotenuse, and the given side is the opposite. The sine ratio is used, and the unknown is solved for by multiplying both sides by h and dividing by sin(40°). The example is worth studying because the denominator case is where students most often make algebra errors, and because the result of about 18.67 cm is larger than the given side of 12 cm, which is the expected relationship (the hypotenuse is the longest side).

Worked Example 8 (Finding the adjacent side using tangent): In a right triangle, the side opposite a 35° angle is 8 inches. Find the adjacent side.
- Step 1: Relative to 35°, the 8 in. side is Opposite, and the adjacent side (a) is Adj.
- Step 2: Use tangent (Opp/Adj): tan(35°) = 8/a.
- Step 3: Multiply both sides by a and divide by tan(35°): a = 8/tan(35°) ≈ 8/0.7002 ≈ 11.43 inches.
- Interpretation: the adjacent side is about 11.43 inches.

The example shows another denominator case, this time with the tangent ratio. The unknown is the adjacent side, and the given side is the opposite. The tangent ratio is used, and the unknown is solved for by multiplying both sides by a and dividing by tan(35°). The example is worth studying because it reinforces the denominator algebra, and because the result of about 11.43 in. is larger than the given side of 8 in., which is the expected relationship for an angle less than 45°.

Worked Example 9 (Using the Pythagorean theorem as a check): In a right triangle, the opposite side is 9 cm and the hypotenuse is 15 cm. Find the adjacent side using trigonometry, and verify with the Pythagorean theorem.
- Step 1: sin(θ) = 9/15 = 0.6, so θ = sin⁻¹(0.6) ≈ 36.87°.
- Step 2: cos(36.87°) = Adj/15, so Adj = 15 × cos(36.87°) ≈ 15 × 0.8 = 12 cm.
- Step 3: Check with the Pythagorean theorem: 9² + 12² = 81 + 144 = 225 = 15². ✓
- Interpretation: the adjacent side is 12 cm, and the triangle is a 9-12-15 right triangle (a multiple of the 3-4-5).

The example shows the trigonometric computation verified by the Pythagorean theorem. The angle is found first using the inverse sine, then the adjacent side is found using the cosine, and the result is verified by the Pythagorean theorem. The example is worth studying because the two methods (trigonometry and the Pythagorean theorem) should agree, and because the check catches arithmetic errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ANGLES OF ELEVATION AND DEPRESSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Angle of Elevation: The angle measured UPWARD from a horizontal line of sight to an object above.
- Angle of Depression: The angle measured DOWNWARD from a horizontal line of sight to an object below.

Because horizontal lines are parallel, the angle of elevation from A to B equals the angle of depression from B to A (alternate interior angles). This equality is worth understanding because it often lets you work with the angle that is inside the triangle you are solving. The angle of depression is typically measured from a horizontal line at the top of the triangle, which is outside the triangle, while the angle of elevation is measured from a horizontal line at the bottom, which is inside the triangle. Since the two angles are equal, you can use either one in the trigonometric computation, and using the inside angle is usually easier.

The word "elevation" means "going up," and the word "depression" means "going down." The angle of elevation is the angle you look up to see an object above you, and the angle of depression is the angle you look down to see an object below you. Both angles are measured from the horizontal, not from the vertical, and the horizontal reference is what makes the two angles equal by alternate interior angles.

The equality of the two angles is a consequence of the parallel horizontal lines and the transversal line of sight. If you stand at the base of a building and look up at the roof, your angle of elevation is the angle between the horizontal ground and your line of sight. If someone at the roof looks down at you, their angle of depression is the angle between the horizontal roof line and their line of sight. The two horizontal lines are parallel, and the line of sight is a transversal, so the two angles are alternate interior angles and are therefore equal. The proof is a one-line application of the parallel-lines relationships from the angles topic, and it is worth remembering because it turns a problem with an outside angle into a problem with an inside angle.

Worked Example 10 (Angle of elevation): A surveyor stands 40 m from a building and measures the angle of elevation to the top of the building as 52°. Find the height of the building.
- The angle of elevation is 52°, measured upward from the horizontal ground.
- Relative to 52°, the height is Opposite and the 40 m distance is Adjacent.
- tan(52°) = h/40, so h = 40 × tan(52°) ≈ 51.2 m.
- Interpretation: the building is about 51.2 meters tall.

The example is the standard angle-of-elevation problem, and it is the same computation as Worked Example 6. The angle of elevation is measured from the horizontal ground, which is the base of the triangle, so the angle is inside the triangle and can be used directly. The example is worth studying because the angle of elevation is the most common angle in application problems, and because the setup (height is opposite, distance is adjacent) is the pattern for all such problems.

Worked Example 11 (Angle of depression): From the top of a 25 m cliff, the angle of depression to a boat is 30°. How far is the boat from the base of the cliff?
- The angle of depression is 30°, measured downward from the horizontal top of the cliff.
- By the equality of elevation and depression angles, the angle of elevation from the boat to the top of the cliff is also 30°.
- Relative to the 30° angle at the boat, the cliff height (25 m) is Opposite and the distance (d) is Adjacent.
- tan(30°) = 25/d, so d = 25/tan(30°) ≈ 25/0.5774 ≈ 43.3 m.
- Interpretation: the boat is about 43.3 meters from the base of the cliff.

The example is the standard angle-of-depression problem. The angle of depression is measured from the horizontal top of the cliff, which is outside the triangle, but the equality of elevation and depression angles lets you use the 30° angle at the boat, which is inside the triangle. The example is worth studying because the angle-of-depression setup is confusing at first, and because the equality of the two angles is what makes the problem solvable with the inside angle.

Worked Example 12 (Comparing elevation and depression): From the top of a lighthouse 60 m above sea level, the angle of depression to a ship is 25°. How far is the ship from the base of the lighthouse?
- The angle of depression is 25°, and the angle of elevation from the ship to the top of the lighthouse is also 25°.
- Relative to 25°, the height (60 m) is Opposite and the distance (d) is Adjacent.
- tan(25°) = 60/d, so d = 60/tan(25°) ≈ 60/0.4663 ≈ 128.7 m.
- Interpretation: the ship is about 128.7 meters from the base of the lighthouse.

The example shows another angle-of-depression problem, this time with a lighthouse. The computation is the same as the previous example, but the numbers are different. The example is worth studying because the lighthouse is a familiar real-world object, and because the computation (divide the height by the tangent) is the pattern for all "find the distance from the base" problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FINDING AN UNKNOWN ANGLE (INVERSE TRIGONOMETRY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When you know two side lengths and need to find an acute angle θ, use the inverse trigonometric functions (sin⁻¹, cos⁻¹, tan⁻¹). The inverse functions are the "undo" operations for the trigonometric functions: if sin(θ) = x, then θ = sin⁻¹(x). The inverse functions are sometimes written as arcsin, arccos, and arctan, and the two notations are equivalent.

The choice of inverse function is determined by which two sides are involved, just as the choice of the forward function is. If the opposite and hypotenuse are known, use sin⁻¹. If the adjacent and hypotenuse are known, use cos⁻¹. If the opposite and adjacent are known, use tan⁻¹. The mapping is the same as SOH-CAH-TOA, read in reverse, and the mnemonic works in both directions.

The inverse functions are where the calculator's degree mode matters most, because the output of the inverse function is an angle, and the angle is in degrees only if the calculator is in degree mode. If the calculator is in radian mode, the output is in radians, and the answer will be wrong by a factor of about 57.3. The degree-mode check is worth performing before any inverse function is used, and the setting should be verified at the start of every problem.

The inverse functions are also where the domain and range matter, because not every value is a valid input. The sine and cosine functions have outputs between −1 and 1, so their inverses are defined only for inputs between −1 and 1. An input outside that range is an error, and it usually signals that the sides were labeled incorrectly. The tangent function has outputs for all real numbers, so its inverse is defined everywhere, but the angle it returns is between −90° and 90°, which is fine for acute angles in right triangles.

Worked Example 13 (Finding an angle from opposite and adjacent): A right triangle has an opposite side of 7 cm and an adjacent side of 10 cm relative to angle θ. Find θ to the nearest tenth of a degree.
- Step 1: tan(θ) = Opp/Adj = 7/10 = 0.7.
- Step 2: θ = tan⁻¹(0.7) ≈ 34.99° ≈ 35.0°.
- Interpretation: the angle θ is about 35.0°.

The example is the standard inverse-tangent computation. The tangent ratio is formed from the two given sides, and the inverse tangent gives the angle. The example is worth studying because it is the simplest inverse-trig problem, and because the result of about 35° is a plausible acute angle for a right triangle.

Worked Example 14 (Finding an angle from opposite and hypotenuse): A right triangle has an opposite side of 5 cm and a hypotenuse of 13 cm. Find the angle θ.
- Step 1: sin(θ) = Opp/Hyp = 5/13 ≈ 0.3846.
- Step 2: θ = sin⁻¹(5/13) ≈ 22.62°.
- Interpretation: the angle θ is about 22.6°.

The example shows the inverse-sine computation. The sine ratio is formed from the two given sides, and the inverse sine gives the angle. The example is worth studying because the 5-12-13 triangle is a standard integer right triangle, and because the inverse-sine computation is the pattern for all "find the angle from opposite and hypotenuse" problems.

Worked Example 15 (Finding an angle from adjacent and hypotenuse): A right triangle has an adjacent side of 5 cm and a hypotenuse of 13 cm. Find the angle θ.
- Step 1: cos(θ) = Adj/Hyp = 5/13 ≈ 0.3846.
- Step 2: θ = cos⁻¹(5/13) ≈ 67.38°.
- Interpretation: the angle θ is about 67.4°.

The example shows the inverse-cosine computation. The cosine ratio is formed from the two given sides, and the inverse cosine gives the angle. The example is worth studying because it uses the same sides as the previous example but a different angle, and because the two angles (22.6° and 67.4°) are complementary, which is the expected relationship between the two acute angles of a right triangle.

Worked Example 16 (Finding an angle in a real-world problem): A 10 m flagpole casts a 10 m shadow. Find the sun's angle of elevation.
- Step 1: tan(θ) = Opp/Adj = 10/10 = 1.
- Step 2: θ = tan⁻¹(1) = 45°.
- Interpretation: the sun's angle of elevation is 45°.

The example is a real-world inverse-tangent problem. The flagpole height is opposite the angle of elevation, the shadow length is adjacent, and the tangent ratio is 1. The inverse tangent of 1 is 45°, which is a known special angle. The example is worth studying because the 45° answer is easy to verify (the two legs are equal), and because the flagpole-and-shadow setup is a classic application of trigonometry.

Worked Example 17 (Finding an angle with a complementarity check): A right triangle has legs of 8 cm and 15 cm. Find the two acute angles.
- The hypotenuse is √(8² + 15²) = √(64 + 225) = √289 = 17 cm.
- Angle opposite the 8 cm side: sin(θ₁) = 8/17 ≈ 0.4706, so θ₁ ≈ 28.07°.
- Angle opposite the 15 cm side: sin(θ₂) = 15/17 ≈ 0.8824, so θ₂ ≈ 61.93°.
- Check: θ₁ + θ₂ = 28.07° + 61.93° = 90°. ✓
- Interpretation: the two acute angles are about 28.1° and 61.9°.

The example shows the computation of both acute angles from the legs. The hypotenuse is found by the Pythagorean theorem, and each angle is found using the inverse sine. The complementarity check (the two angles sum to 90°) confirms the result. The example is worth studying because it shows the full computation for an 8-15-17 triangle (a standard integer right triangle), and because the complementarity check is a useful habit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CHOOSING THE RIGHT RATIO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The ratios are not interchangeable, and the choice among them depends on which two sides are involved in the problem. The following guidelines cover the most common situations.

• Use sine (SOH) when the problem involves the opposite side and the hypotenuse. The sine ratio is Opp/Hyp.

• Use cosine (CAH) when the problem involves the adjacent side and the hypotenuse. The cosine ratio is Adj/Hyp.

• Use tangent (TOA) when the problem involves the opposite side and the adjacent side. The tangent ratio is Opp/Adj.

• Use the inverse functions (sin⁻¹, cos⁻¹, tan⁻¹) when the problem gives two sides and asks for an angle. The choice of inverse function follows the same mapping as the forward functions.

• Use the Pythagorean theorem when the problem gives two sides and asks for the third side, and no angle is involved. The trigonometric ratios are for problems that involve an angle, and the Pythagorean theorem is for problems that do not.

The two tools the trigonometric ratios and the Pythagorean theorem are complementary, and knowing when to use each is part of the skill. The trigonometric ratios connect angles to sides, and the Pythagorean theorem connects sides to sides. If an angle is given or asked for, the trigonometric ratios are needed. If only sides are involved, the Pythagorean theorem is sufficient. Many problems use both, with one tool providing a side that the other tool needs.

Worked Example 18 (Choosing the ratio): For each situation, state which ratio or tool is appropriate and explain why.
- Given the opposite side and an angle, find the hypotenuse: use sine (SOH), because the sine connects opposite and hypotenuse.
- Given the adjacent side and an angle, find the opposite side: use tangent (TOA), because the tangent connects opposite and adjacent.
- Given the hypotenuse and an angle, find the adjacent side: use cosine (CAH), because the cosine connects adjacent and hypotenuse.
- Given the opposite and adjacent sides, find the angle: use tan⁻¹, because the tangent connects opposite and adjacent.
- Given two legs, find the hypotenuse: use the Pythagorean theorem, because no angle is involved.

The example shows the choice of ratio applied to five situations. In each case, the choice follows from the two sides that are involved in the problem. The example is worth studying because the choice is a decision, not a formula, and because the decision should be made before any computation is done.

Worked Example 19 (Combining trigonometry and the Pythagorean theorem): A right triangle has a 40° angle and a hypotenuse of 20 cm. Find both legs.
- The side opposite the 40° angle: sin(40°) = Opp/20, so Opp = 20 × sin(40°) ≈ 20 × 0.6428 ≈ 12.86 cm.
- The side adjacent to the 40° angle: cos(40°) = Adj/20, so Adj = 20 × cos(40°) ≈ 20 × 0.7660 ≈ 15.32 cm.
- Check with the Pythagorean theorem: 12.86² + 15.32² ≈ 165.4 + 234.7 ≈ 400.1 ≈ 20². ✓
- Interpretation: the legs are about 12.86 cm and 15.32 cm.

The example shows both legs computed from the hypotenuse and an angle, with a Pythagorean check. The sine gives the opposite side, the cosine gives the adjacent side, and the check confirms both. The example is worth studying because it shows the two ratios used together, and because the check demonstrates that the two computations are consistent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from mislabeling the sides or from using the wrong ratio.

• Mislabeling the opposite and adjacent sides. The opposite and adjacent labels depend on which acute angle is chosen, and they swap when the other angle is chosen. Labeling the sides relative to the wrong angle produces ratios that are reciprocals or complements of the correct ones.

• Using the wrong ratio. The ratio must match the two sides involved in the problem. Using sine when the problem involves the adjacent and hypotenuse, for example, gives an answer that is off by a factor of the tangent or cotangent.

• Forgetting to check the calculator's degree mode. The trigonometric functions return different values in degree mode and radian mode. A problem with angles in degrees must be solved in degree mode, and the mode should be checked before any computation is done.

• Solving the algebra incorrectly when the unknown is in the denominator. If the unknown is in the denominator of the ratio, multiply both sides by the unknown and then divide by the ratio. Multiplying both sides by the denominator without accounting for the unknown produces an equation that cannot be solved.

• Using the Pythagorean theorem when an angle is involved. The Pythagorean theorem connects sides to sides, not sides to angles. If an angle is given or asked for, the trigonometric ratios are needed, and the Pythagorean theorem alone is insufficient.

• Forgetting that the angles of elevation and depression are equal. The two angles are equal because the horizontal lines are parallel. Using the angle of depression directly, without converting it to the corresponding angle of elevation, produces a triangle that is upside down and a ratio that is inverted.

• Rounding too early in a multi-step problem. Rounding the intermediate trigonometric values can accumulate error, especially when the problem requires several steps. Carry extra digits through the intermediate steps and round only the final answer.

• Reporting the answer without units or with the wrong units. Side lengths should have linear units (cm, m, ft, in.), and angles should have degrees (°). An answer without units is incomplete, and an answer with the wrong units signals a computation error.

• Confusing sin(θ) with sin⁻¹(θ). The sine function returns a ratio, and the inverse sine returns an angle. Mixing them up produces an answer that is either a ratio when an angle is expected or an angle when a ratio is expected.

• Assuming the triangle is drawn to scale. Diagrams are often not drawn to scale, so the sides and angles should be taken from the given information, not from the visual appearance of the triangle.

Every one of these errors disappears if the sides are labeled relative to the chosen angle before the ratio is selected, the calculator's mode is checked, and the answer is verified against the triangle's expected proportions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• SOH-CAH-TOA: sin(θ) = Opp/Hyp, cos(θ) = Adj/Hyp, tan(θ) = Opp/Adj. The mnemonic encodes both the definitions and the choice of ratio for a given problem.

• Always identify sides relative to the specific acute angle θ being used. The hypotenuse is always opposite the right angle, but the opposite and adjacent sides depend on which acute angle is chosen, and they swap when the other angle is chosen.

• Use sin, cos, or tan to find missing sides; use sin⁻¹, cos⁻¹, or tan⁻¹ to find missing angles. The choice of function follows the same mapping in both directions.

• The trigonometric ratios are well-defined because all right triangles with the same acute angle are similar, so the ratios of their sides are constant regardless of the triangle's size.

• The angle of elevation is measured upward from a horizontal line of sight, and the angle of depression is measured downward from a horizontal line of sight. The two angles are equal when measured between the same two points, because the horizontal lines are parallel.

• Ensure calculators are set to Degree mode when working with angles in degrees. The mode check is the most important technical precaution in the topic.

• The Pythagorean theorem and the trigonometric ratios are complementary tools: the ratios connect angles to sides, and the theorem connects sides to sides. Use the ratios when an angle is involved, and the theorem when only sides are involved.

• The special-angle values (30°, 45°, 60°) are worth memorizing, because they appear constantly and can be derived from the 30-60-90 and 45-45-90 triangles.

• The complementarity of the acute angles (sin(θ) = cos(90° − θ)) is a useful check on computations and a way to reduce any angle to one less than 45°.

• The answer to a trigonometry problem should be checked against the triangle's expected proportions: the hypotenuse should be the longest side, the side opposite the larger angle should be longer than the side opposite the smaller angle, and the two acute angles should sum to 90°.

• Trigonometry is the bridge between the geometry of right triangles and the measurement of real-world objects heights of buildings, distances across rivers, angles of elevation and depression and the ratios are the tools that make the measurement possible.
`,
  examples: [
    "In a 3-4-5 right triangle, if Opp = 3, Adj = 4, Hyp = 5, then sin(θ) = 3/5 = 0.6, cos(θ) = 4/5 = 0.8, and tan(θ) = 3/4 = 0.75.",
    "In the same 3-4-5 triangle relative to the other acute angle, the opposite and adjacent labels swap, so sin(θ) = 4/5 = 0.8 and cos(θ) = 3/5 = 0.6.",
    "If sin(30°) = 0.5 and the hypotenuse is 20 cm, the opposite side is 20 × 0.5 = 10 cm.",
    "A 10 m flagpole casts a 10 m shadow: tan(θ) = 10/10 = 1, so the sun's angle of elevation is tan⁻¹(1) = 45°.",
    "If cos(θ) = 5/13, then θ = cos⁻¹(5/13) ≈ 67.4°.",
    "From a 25 m cliff, the angle of depression to a boat is 30°: distance from cliff base is 25 / tan(30°) ≈ 43.3 m.",
    "A ramp rises at 18° and is 15 m long: height = 15 × sin(18°) ≈ 4.64 m.",
    "A 20 ft ladder leans at 65° with the ground: distance from the wall is 20 × cos(65°) ≈ 8.45 ft.",
    "Standing 40 m from a building, the angle of elevation to the roof is 52°: height = 40 × tan(52°) ≈ 51.2 m.",
    "In a right triangle with opposite 12 cm and a 40° angle, the hypotenuse is 12 / sin(40°) ≈ 18.67 cm.",
    "In a right triangle with opposite 8 in. and a 35° angle, the adjacent side is 8 / tan(35°) ≈ 11.43 in.",
    "A right triangle with opposite 7 cm and adjacent 10 cm has tan(θ) = 0.7, so θ = tan⁻¹(0.7) ≈ 35.0°.",
    "A right triangle with opposite 5 cm and hypotenuse 13 cm has sin(θ) = 5/13, so θ = sin⁻¹(5/13) ≈ 22.6°.",
    "A right triangle with adjacent 5 cm and hypotenuse 13 cm has cos(θ) = 5/13, so θ = cos⁻¹(5/13) ≈ 67.4°.",
    "The two acute angles of a right triangle are complementary, so if one is 22.6°, the other is 67.4°.",
    "An 8-15-17 right triangle has hypotenuse 17 cm, and its acute angles are about 28.1° and 61.9°, which sum to 90°.",
    "A right triangle with hypotenuse 20 cm and a 40° angle has legs 20 × sin(40°) ≈ 12.86 cm and 20 × cos(40°) ≈ 15.32 cm.",
    "The sine of an angle is the ratio of the opposite side to the hypotenuse, and the inverse sine returns the angle from that ratio.",
    "The tangent of an angle is the sine divided by the cosine, and it equals the ratio of the opposite side to the adjacent side.",
    "The Pythagorean identity sin²θ + cos²θ = 1 is a consequence of the Pythagorean theorem applied to the right triangle.",
    "The special-angle values are sin(30°) = 0.5, cos(30°) = √3/2, tan(30°) = 1/√3, sin(45°) = cos(45°) = 1/√2, and tan(45°) = 1.",
    "A common error is using the sine when the problem involves the adjacent and hypotenuse; the correct ratio is the cosine.",
    "A common error is forgetting to check the calculator's degree mode, which produces an answer that is off by a factor of about 57.3.",
    "The angle of elevation from a boat to the top of a lighthouse equals the angle of depression from the lighthouse to the boat, because the horizontal lines are parallel.",
    "The hypotenuse is always the longest side, so a computed hypotenuse that is shorter than a leg signals an error.",
    "The side opposite the larger angle is longer than the side opposite the smaller angle, which is a useful check on a computed side length.",
  ],
};

export default topic;