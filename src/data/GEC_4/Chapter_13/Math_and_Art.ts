const topic = {
  id: "math-and-art",
  title: "Math and Art",
  summary:
    "Mathematics shapes visual art and architecture through the Golden Ratio, linear perspective, geometric symmetry, and fractal self-similarity.",
  details: `
From ancient Greek temples and Renaissance paintings to modern computer-generated imagery, mathematics provides the hidden scaffolding behind visual beauty, proportion, and spatial realism.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE GOLDEN RATIO (PHI) AND PROPORTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Two quantities a and b (with a > b > 0) are in the Golden Ratio, denoted phi (φ), if the ratio of their sum to the larger quantity equals the ratio of the larger quantity to the smaller:
  (a + b) / a = a / b = φ

Solving φ = 1 + 1/φ gives the quadratic equation φ^2 - φ - 1 = 0, whose positive root is:
  φ = (1 + sqrt(5)) / 2 ≈ 1.618034...

• A Golden Rectangle has side lengths in the ratio φ : 1 (roughly 1.618 : 1). Removing a square from a Golden Rectangle leaves another smaller Golden Rectangle!
• Connection to Fibonacci Numbers (1, 1, 2, 3, 5, 8, 13, 21, 34, ...):
  The ratio of consecutive Fibonacci numbers approaches φ (for example, 34 / 21 ≈ 1.619).

Worked Example 1:
An artist wants to design a canvas as a Golden Rectangle with a height of 20 inches. How wide should it be?
Step 1: Multiply 20 by φ ≈ 1.618:
  Width = 20 × 1.618 = 32.36 inches.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. LINEAR PERSPECTIVE AND PROJECTIVE GEOMETRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
During the Renaissance, artists like Filippo Brunelleschi and Leon Battista Alberti formalized linear perspective—a geometric system for projecting 3D scenes onto a 2D canvas:
• Horizon Line: Represents the viewer's eye level.
• Vanishing Point: A point on the horizon line where parallel lines receding directly away from the viewer (such as railroad tracks or tiled floor edges) appear to converge.
• Foreshortening: Objects of equal size appear smaller in proportion to their distance from the viewer (scaling inversely with distance).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SYMMETRY AND FRACTALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Symmetry Transformations:
  - Reflection (mirror symmetry across a line)
  - Rotation (turning by an angle around a center point)
  - Translation (shifting along a direction, used in repeating friezes and wallpaper patterns)
• Fractals: Geometric shapes exhibiting self-similarity—zooming in reveals smaller copies of the whole pattern—and fractional (non-integer) dimension. Examples include the Koch Snowflake, Sierpinski Triangle, and Mandelbrot Set, widely used in digital landscape art and special effects.

Worked Example 2 (Sierpinski Triangle):
Start with 1 solid equilateral triangle. At Step 1, remove the middle inverted triangle, leaving 3 smaller triangles. At Step 2, repeat on each of those 3, leaving 9 triangles.
At Step n, there are 3^n shaded triangles, and each side is (1/2)^n of the original length!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• The Golden Ratio φ = (1 + sqrt(5)) / 2 ≈ 1.618 defines classically balanced proportions and is the limit of consecutive Fibonacci ratios.
• Linear perspective uses horizon lines and vanishing points to render 3D depth on a 2D surface.
• Symmetry groups (reflections, rotations, translations) classify repeating decorative patterns.
• Fractals create intricate natural-looking art through repeated self-similar rules.
`,
  examples: [
    "Golden Ratio check: 13 / 8 = 1.625 and 55 / 34 ≈ 1.6176, both approximating φ ≈ 1.618.",
    "A Golden Rectangle 10 cm wide has height 10 / 1.618 ≈ 6.18 cm (or length 16.18 cm).",
    "In one-point perspective, parallel edges of a hallway converge at a single vanishing point on the horizon.",
    "A regular 5-pointed star has 5 lines of reflection symmetry and 72° rotational symmetry.",
    "After 4 iterations of the Sierpinski Triangle, there are 3^4 = 81 smaller shaded triangles.",
  ],
};

export default topic;
