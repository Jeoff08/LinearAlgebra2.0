const topic = {
  id: "right-triangle-trigonometry",
  title: "Right Triangle Trigonometry",
  summary:
    "Right triangle trigonometry uses the ratios sine, cosine, and tangent (SOH-CAH-TOA) to find unknown side lengths and angles in right triangles.",
  details: `
Trigonometry ("triangle measurement") connects the acute angles of a right triangle to the ratios of its side lengths. Because all right triangles with the same acute angle theta (θ) are similar, the ratios of their sides remain constant regardless of the triangle's overall size.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. LABELING SIDES AND SOH-CAH-TOA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Relative to a chosen acute angle θ in a right triangle:
• Hypotenuse (Hyp): The longest side, opposite the 90° right angle.
• Opposite (Opp): The leg directly across from angle θ.
• Adjacent (Adj): The leg next to angle θ (that is not the hypotenuse).

The Three Primary Trigonometric Ratios (remember SOH-CAH-TOA):
• sin(θ) = Opposite / Hypotenuse     (SOH)
• cos(θ) = Adjacent / Hypotenuse     (CAH)
• tan(θ) = Opposite / Adjacent       (TOA)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FINDING AN UNKNOWN SIDE LENGTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To find a missing side when given one side and an acute angle:
Step 1: Label the given side and the unknown side relative to the given angle (Opp, Adj, or Hyp).
Step 2: Choose sin, cos, or tan based on which two sides are involved.
Step 3: Solve the equation for the unknown side (make sure your calculator is in DEGREE mode!).

Worked Example 1:
A ramp rises at an angle of 18° with the ground. If the ramp is 15 meters long (along the slope), how high does it rise vertically?
Step 1: Relative to 18°, the vertical height (h) is Opposite, and the 15 m ramp is the Hypotenuse.
Step 2: Use sine (Opp / Hyp):
  sin(18°) = h / 15
Step 3: Multiply both sides by 15:
  h = 15 × sin(18°) ≈ 15 × 0.3090 ≈ 4.64 meters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ANGLES OF ELEVATION AND DEPRESSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Angle of Elevation: The angle measured UPWARD from a horizontal line of sight to an object above.
• Angle of Depression: The angle measured DOWNWARD from a horizontal line of sight to an object below.
Because horizontal lines are parallel, the angle of elevation from A to B equals the angle of depression from B to A (alternate interior angles).

Worked Example 2:
Standing 40 meters from the base of a building, a surveyor measures the angle of elevation to the roof as 52°. How tall is the building?
Step 1: Relative to 52°, the building height (h) is Opposite and the 40 m distance is Adjacent.
Step 2: Use tangent (Opp / Adj):
  tan(52°) = h / 40
Step 3: Solve:
  h = 40 × tan(52°) ≈ 40 × 1.2799 ≈ 51.2 meters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FINDING AN UNKNOWN ANGLE (INVERSE TRIGONOMETRY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When you know two side lengths and need to find an acute angle θ, use the inverse trigonometric functions (sin^-1, cos^-1, tan^-1):

Worked Example 3:
A right triangle has an opposite side of 7 cm and an adjacent side of 10 cm relative to angle θ. Find θ to the nearest tenth of a degree.
Step 1: tan(θ) = 7 / 10 = 0.7
Step 2: θ = tan^-1(0.7) ≈ 34.99° ≈ 35.0°.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• SOH-CAH-TOA: sin(θ) = Opp/Hyp, cos(θ) = Adj/Hyp, tan(θ) = Opp/Adj.
• Always identify sides relative to the specific acute angle θ being used.
• Use sin, cos, or tan to find missing sides; use sin^-1, cos^-1, or tan^-1 to find missing angles.
• Ensure calculators are set to Degree mode when working with angles in degrees.
`,
  examples: [
    "In a 3-4-5 right triangle, if Opp = 3, Adj = 4, Hyp = 5, then sin(θ) = 3/5 = 0.6, cos(θ) = 4/5 = 0.8, and tan(θ) = 3/4 = 0.75.",
    "If sin(30°) = 0.5 and the hypotenuse is 20 cm, the opposite side is 20 × 0.5 = 10 cm.",
    "A 10 m flagpole casts a 10 m shadow: tan(θ) = 10/10 = 1, so the sun's angle of elevation is tan^-1(1) = 45°.",
    "If cos(θ) = 5/13, then θ = cos^-1(5/13) ≈ 67.4°.",
    "From a 25 m cliff, the angle of depression to a boat is 30°: distance from cliff base is 25 / tan(30°) ≈ 43.3 m.",
  ],
};

export default topic;
