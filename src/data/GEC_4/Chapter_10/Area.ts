const topic = {
  id: "area",
  title: "Area",
  summary:
    "Area formulas calculate the two-dimensional space inside rectangles, parallelograms, triangles, trapezoids, circles, and composite figures.",
  details: `
Area measures the number of unit squares that fit inside a closed two-dimensional figure. Every polygon area formula builds logically from the area of a rectangle.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. AREA FORMULAS FOR POLYGONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Rectangle (length l, width w):
  A = l × w

• Square (side s):
  A = s^2

• Parallelogram (base b, perpendicular height h):
  A = b × h
  (Note: h is the perpendicular height, NOT the slanted side!)

• Triangle (base b, perpendicular height h):
  A = (1/2) × b × h
  (Every triangle is half of a parallelogram with the same base and height.)

• Trapezoid (parallel bases b1 and b2, perpendicular height h):
  A = (1/2) × (b1 + b2) × h

Worked Example 1:
A trapezoid has parallel bases of 10 cm and 16 cm, and a height of 7 cm. Find its area.
Step 1: Substitute into A = (1/2)(b1 + b2)h:
  A = (1/2)(10 + 16)(7) = (1/2)(26)(7) = 13 × 7 = 91 cm^2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. AREA OF A CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For a circle with radius r (where r = d / 2):
  A = πr^2

Always be careful to use the RADIUS, not the diameter! If given the diameter d, divide by 2 first.

Worked Example 2:
A circular pizza has a diameter of 14 inches. What is its area? (Use π ≈ 3.14.)
Step 1: Find the radius: r = 14 ÷ 2 = 7 inches.
Step 2: Apply A = πr^2:
  A = π(7^2) = 49π ≈ 49 × 3.14 = 153.86 in.^2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. AREA OF COMPOSITE FIGURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A composite figure is made up of two or more basic shapes. To find its area:
• Method A (Addition): Split the figure into non-overlapping basic shapes and add their areas.
• Method B (Subtraction): Find the area of a larger enclosing shape and subtract any cut-out or unshaded regions.

Worked Example 3:
A running track consists of a 100 m × 60 m rectangle with a semicircle attached at each 60 m end. Find the total area enclosed by the track. (Use π ≈ 3.14.)
Step 1: Area of the central rectangle = 100 × 60 = 6,000 m^2.
Step 2: The two semicircles together form one full circle with diameter 60 m, so radius r = 30 m.
Step 3: Area of the circle = π(30^2) = 900π ≈ 900 × 3.14 = 2,826 m^2.
Step 4: Total area = 6,000 + 2,826 = 8,826 m^2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Rectangle: A = lw; Parallelogram: A = bh; Triangle: A = (1/2)bh; Trapezoid: A = (1/2)(b1 + b2)h.
• Always use the perpendicular height h, never a slanted edge.
• Circle: A = πr^2 (convert diameter to radius first using r = d / 2).
• Complex shapes can be solved by decomposing them into simpler shapes or subtracting cut-outs.
`,
  examples: [
    "A rectangle 12 m by 5 m has area 12 × 5 = 60 m^2.",
    "A triangle with base 9 cm and height 8 cm has area (1/2)(9)(8) = 36 cm^2.",
    "A parallelogram with base 11 ft and height 6 ft has area 11 × 6 = 66 ft^2.",
    "A circle with radius 10 m has area π(10^2) = 100π ≈ 314.16 m^2.",
    "A square with a circular hole: subtract πr^2 from s^2 to get the shaded region's area.",
  ],
};

export default topic;
