const topic = {
  id: "points-lines-and-planes",
  title: "Points, Lines, and Planes",
  summary:
    "Points, lines, and planes are the fundamental undefined building blocks of Euclidean geometry, from which segments, rays, and spatial relationships are constructed.",
  details: `
Euclidean geometry begins with three foundational concepts—points, lines, and planes—that are left undefined because they are too basic to define in simpler terms. Instead, we describe their properties and build all other geometric figures from them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE THREE UNDEFINED TERMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Point: Represents an exact location in space. It has zero dimensions (no length, width, or thickness) and is labeled with a capital letter, such as Point A.
• Line: A straight, one-dimensional path that extends infinitely in both opposite directions. It has infinite length but no thickness. Any two distinct points determine a unique line, written as line AB (with a double-headed arrow) or with a lowercase script letter such as line l.
• Plane: A flat, two-dimensional surface that extends infinitely in all directions. It has infinite length and width, but zero thickness. Any three non-collinear points (points not all on the same line) determine a unique plane.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SUBSETS OF A LINE: SEGMENTS AND RAYS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Line Segment (Segment AB): The part of a line consisting of two endpoints A and B and all points between them. Unlike a line, a segment has a finite, measurable length.
• Ray (Ray AB): Part of a line that starts at one endpoint (A) and extends infinitely in one direction through another point (B). The endpoint is always named first: Ray AB and Ray BA are different rays pointing in opposite directions.
• Opposite Rays: Two rays sharing the same endpoint that extend in exact opposite directions, forming a straight line.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. COLLINEAR, COPLANAR, AND INTERSECTING FIGURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Collinear Points: Points that lie on the same straight line.
• Coplanar Points or Lines: Points or lines that lie in the same plane.
• Intersecting Lines: Two lines in the same plane that cross at exactly one point.
• Parallel Lines (l || m): Two coplanar lines that never intersect, remaining the same distance apart everywhere.
• Skew Lines: Two lines in three-dimensional space that do NOT lie in the same plane and never intersect (for example, one edge of a ceiling and a non-parallel vertical edge on the opposite wall).
• Parallel Planes: Two planes in 3D space that never intersect (such as the floor and ceiling of a rectangular room).
• Intersecting Planes: Two non-parallel planes intersect along a straight line (such as two adjacent walls meeting at a corner).

Worked Example 1:
Imagine a rectangular box (cuboid) with top face ABCD and bottom face EFGH directly below it (A above E, B above F, C above G, D above H).
1. Name a line parallel to AB: CD, EF, or GH.
2. Name a line skew to AB: CG, DH, EH, or FG (they neither intersect AB nor are parallel to it).
3. What is the intersection of plane ABCD (top) and plane BCGF (right side)? Line BC.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Points (0D), lines (1D), and planes (2D) are the foundational building blocks of geometry.
• Two points determine a unique line; three non-collinear points determine a unique plane.
• A segment has two endpoints and finite length; a ray has one endpoint and extends infinitely in one direction.
• Parallel lines are coplanar and never intersect; skew lines are non-coplanar and never intersect.
• Two intersecting planes meet along a straight line; two intersecting lines meet at a single point.
`,
  examples: [
    "Any two distinct points A and B determine exactly one line, denoted line AB.",
    "Ray PQ starts at P and passes through Q indefinitely; Ray QP starts at Q and passes through P.",
    "Three points that form a triangle are non-collinear and determine a unique plane.",
    "On a highway, two lanes going straight in the same direction represent parallel lines.",
    "An east-west overpass bridge and the north-south road underneath it represent skew lines in 3D space.",
    "Two adjacent walls in a room represent intersecting planes whose intersection is a vertical line.",
  ],
};

export default topic;
