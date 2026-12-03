const topic = {
  id: "tessellations",
  title: "Tessellations",
  summary:
    "A tessellation is a gap-free, overlap-free tiling of a plane using repeating geometric shapes whose vertex angles always sum to 360°.",
  details: `
A tessellation (or tiling) is a pattern of one or more shapes fitted together to cover a flat surface completely—with NO gaps and NO overlaps. Tessellations appear everywhere in tile floors, brick walls, honeycombs, Islamic geometric art, and the famous woodcuts of M.C. Escher.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE 360° VERTEX CONDITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For polygons to meet cleanly at a vertex (corner point) without leaving an empty wedge or overlapping, the interior angles of all polygons meeting at that vertex MUST sum to exactly 360°.

• If the sum is less than 360°, a gap remains.
• If the sum is greater than 360°, the shapes overlap.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. REGULAR TESSELLATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A regular tessellation uses only ONE type of regular polygon, arranged edge-to-edge.
Which regular polygons can tessellate the plane by themselves?
We need each interior angle to divide 360° evenly:

• Equilateral Triangle (n = 3): interior angle = 60°.
  360° ÷ 60° = 6 triangles at each vertex. (YES!)
• Square (n = 4): interior angle = 90°.
  360° ÷ 90° = 4 squares at each vertex. (YES!)
• Regular Pentagon (n = 5): interior angle = 108°.
  360° ÷ 108° = 3.33... (NOT a whole number -> NO!)
• Regular Hexagon (n = 6): interior angle = 120°.
  360° ÷ 120° = 3 hexagons at each vertex. (YES — like a beehive honeycomb!)
• Regular Heptagon or higher (n ≥ 7): interior angle > 128.5°, so 360° ÷ angle is between 2 and 3 (never a whole number -> NO!).

Remarkable Theorem:
There are ONLY THREE regular tessellations in the entire universe: equilateral triangles, squares, and regular hexagons!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SEMIREGULAR TESSELLATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A semiregular tessellation uses TWO OR MORE different regular polygons, arranged so that the exact same sequence of polygons meets at every vertex. There are 8 semiregular tessellations.

Worked Example 1:
Can regular octagons and squares form a semiregular tessellation?
Step 1: Each interior angle of a regular octagon is 135°.
Step 2: Each interior angle of a square is 90°.
Step 3: At a vertex, try two octagons and one square:
  135° + 135° + 90° = 360°.
Conclusion: YES! This is the classic bathroom-floor octagon-and-square tiling (written 4.8.8).

Worked Example 2:
Can regular pentagons and regular decagons (10-sided) meet at a vertex?
Step 1: Regular pentagon angle = 108°; regular decagon angle = 144°.
Step 2: Check combinations:
  108° + 108° + 144° = 360°!
(Note: While 2 pentagons + 1 decagon sum to 360° at a single vertex, extending it uniformly across the plane requires additional shapes—so it is not one of the 8 semiregular tessellations, though it works locally.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. IRREGULAR AND TRANSFORMATION-BASED TESSELLATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Every triangle (even scalene) and every quadrilateral (even non-convex) can tessellate the plane! Why? Because the angles of any triangle sum to 180° (two copies of each angle make 360°), and the angles of any quadrilateral sum to 360°.
• Artists like M.C. Escher created interlocking bird, fish, and lizard tessellations by modifying squares, triangles, or hexagons using translations (slides), rotations (turns), and reflections (flips).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• A tessellation covers a plane completely with no gaps and no overlaps.
• At every vertex in a tessellation, the meeting interior angles must sum to 360°.
• Only three regular polygons tessellate by themselves: equilateral triangles (6 at a vertex), squares (4 at a vertex), and regular hexagons (3 at a vertex).
• Semiregular tessellations combine two or more regular polygons with identical vertex arrangements, such as octagons and squares (135° + 135° + 90° = 360°).
`,
  examples: [
    "Six equilateral triangles meet at a point: 6 × 60° = 360°.",
    "Four squares meet at a point: 4 × 90° = 360°.",
    "Three regular hexagons meet at a point: 3 × 120° = 360°.",
    "Regular pentagons cannot tessellate alone because 108° does not divide 360° evenly (3 × 108° = 324°, leaving a 36° gap).",
    "Two regular hexagons and two equilateral triangles at a vertex: 120° + 120° + 60° + 60° = 360°.",
    "A standard brick wall uses rectangles in a staggered pattern, which is a non-edge-to-edge tessellation.",
  ],
};

export default topic;
