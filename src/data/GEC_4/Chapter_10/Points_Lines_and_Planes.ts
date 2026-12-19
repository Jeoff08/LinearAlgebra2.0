// filename: points-lines-and-planes.ts

const topic = {
  id: "points-lines-and-planes",
  title: "Points, Lines, and Planes",
  summary:
    "Points, lines, and planes are the fundamental undefined building blocks of Euclidean geometry, from which segments, rays, and spatial relationships are constructed.",
  details: `
Euclidean geometry begins with three foundational concepts points, lines, and planes that are left undefined because they are too basic to define in simpler terms. Instead, we describe their properties and build all other geometric figures from them. This is the first topic in geometry, and it is where the question "what is geometry made of?" is made precise. The answer is that geometry is made of three undefined terms and a set of axioms and postulates that describe how they behave, and everything else triangles, circles, angles, and the theorems about them is constructed on that foundation.

The decision to leave the three terms undefined is not a dodge; it is a structural feature of every axiomatic system. In any system of definitions, some terms must be left undefined, because defining every term would require an infinite chain of definitions. Geometry chooses to leave points, lines, and planes undefined and instead describes them with properties: a point has no size, a line is straight and extends infinitely in both directions, and a plane is flat and extends infinitely in all directions. The properties are the working content of the terms, and they are what students use when they reason about geometric figures.

The distinction among the three terms is a distinction of dimension. A point has zero dimensions it has no length, no width, and no thickness, and it marks an exact location. A line has one dimension it has infinite length but no width or thickness, and it is a straight path that extends in two opposite directions. A plane has two dimensions it has infinite length and width but no thickness, and it is a flat surface that extends in all directions. The hierarchy of dimensions is worth keeping in mind, because it explains the containment relationships: points lie on lines, lines lie in planes, and a plane is filled with infinitely many lines and points.

The undefined terms are also worth understanding in terms of what they are not. A point is not a dot; a dot is a physical mark with a small but nonzero size, and a point has no size at all. A line is not a stroke of ink; a stroke has thickness and finite length, and a line has no thickness and infinite length. A plane is not a sheet of paper; paper has thickness and edges, and a plane has no thickness and no edges. The geometric terms are idealized abstractions, and the physical drawings that represent them are approximations. This distinction between the ideal object and its drawing is worth emphasizing, because many of the errors in this topic come from reading the drawing too literally.

This topic covers the three undefined terms and their properties, the subsets of a line (segments, rays, and opposite rays), the relationships among points and lines (collinear, coplanar, intersecting, parallel, and skew), the relationships among planes (parallel and intersecting), the postulates that connect the three terms (two points determine a line, three non-collinear points determine a plane), the three-dimensional configurations that involve skew lines and intersecting planes, and a set of common errors that produce wrong classifications or wrong conclusions about geometric figures.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE THREE UNDEFINED TERMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Point: Represents an exact location in space. It has zero dimensions (no length, width, or thickness) and is labeled with a capital letter, such as Point A.
- Line: A straight, one-dimensional path that extends infinitely in both opposite directions. It has infinite length but no thickness. Any two distinct points determine a unique line, written as line AB (with a double-headed arrow) or with a lowercase script letter such as line l.
- Plane: A flat, two-dimensional surface that extends infinitely in all directions. It has infinite length and width, but zero thickness. Any three non-collinear points (points not all on the same line) determine a unique plane.

The naming conventions are worth stating explicitly because they carry information. A point is named by a single capital letter (Point A). A line is named either by two points on the line (line AB) or by a single lowercase script letter (line l). A plane is named either by three non-collinear points on the plane (plane ABC) or by a single capital script letter (plane M). The convention of using capital letters for points and planes and lowercase letters for lines is a small thing, but it is a convention that keeps the notation unambiguous.

The postulates that connect the three terms are worth stating because they are the rules that make the system work. The first postulate is that two distinct points determine a unique line: given any two points, there is exactly one line that passes through both of them. The second postulate is that three non-collinear points determine a unique plane: given any three points that do not all lie on the same line, there is exactly one plane that contains all three of them. These two postulates are the foundation for the rest of the topic, and they are worth memorizing because they are used constantly.

The word "unique" in both postulates is important. The first postulate says that two points determine exactly one line, not zero and not two. The second postulate says that three non-collinear points determine exactly one plane, not zero and not two. The uniqueness is what makes the constructions well-defined: there is no ambiguity about which line or which plane is meant, because there is only one.

Worked Example 1 (Two points determine a line): Points A and B are distinct. How many lines pass through both of them?
- Exactly one line passes through both A and B, by the first postulate.
- The line is written as line AB (or line BA, which is the same line).
- There are infinitely many lines through A alone and infinitely many lines through B alone, but only one line through both.

The example shows the first postulate in action. The key is the word "distinct": if A and B were the same point, infinitely many lines would pass through that point. But for two distinct points, exactly one line passes through both. The example is worth studying because the first postulate is used in almost every geometry construction, and because the contrast between "through A alone" and "through A and B" clarifies the role of the second point.

Worked Example 2 (Three points and a plane): Points A, B, and C are non-collinear. How many planes contain all three points?
- Exactly one plane contains all three points, by the second postulate.
- The plane is written as plane ABC.
- If the three points were collinear, infinitely many planes would contain them (all the planes that contain the line).

The example shows the second postulate in action. The key is the word "non-collinear": if the three points were collinear, they would all lie on a single line, and infinitely many planes contain a single line. But for three non-collinear points, exactly one plane contains all three. The example is worth studying because the non-collinearity condition is the subtle part of the postulate, and because the contrast with the collinear case clarifies why the condition is needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SUBSETS OF A LINE: SEGMENTS AND RAYS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Line Segment (Segment AB): The part of a line consisting of two endpoints A and B and all points between them. Unlike a line, a segment has a finite, measurable length.
- Ray (Ray AB): Part of a line that starts at one endpoint (A) and extends infinitely in one direction through another point (B). The endpoint is always named first: Ray AB and Ray BA are different rays pointing in opposite directions.
- Opposite Rays: Two rays sharing the same endpoint that extend in exact opposite directions, forming a straight line.

The three subsets are worth distinguishing carefully because they differ in their endpoints and in their extent. A line has no endpoints and extends infinitely in both directions. A segment has two endpoints and finite length. A ray has one endpoint and extends infinitely in one direction. The number of endpoints is the cleanest way to keep them straight: a line has zero, a segment has two, and a ray has one.

The naming convention for rays is worth emphasizing because it is the source of a common error. A ray is named with its endpoint first, so Ray AB starts at A and passes through B. Ray BA starts at B and passes through A. These are different rays they start at different points and point in opposite directions even though they lie on the same line. The endpoint-first convention is not a stylistic choice; it is the notation that encodes the ray's direction, and reversing it reverses the ray.

Opposite rays are worth a note because they are the rays that combine to form a line. If two rays share an endpoint and extend in opposite directions, then their union is a line. For example, if Ray AB and Ray AC share endpoint A and B, A, and C are collinear with A between B and C, then the two rays are opposite rays and together form line BC. The concept of opposite rays is used in the definition of a straight angle in the angles topic, and it is the connection between rays and lines.

Worked Example 3 (Identifying a segment): Given points A, B, and C on a line with B between A and C, name the segment with endpoints A and C.
- The segment is segment AC (or segment CA), which consists of the endpoints A and C and all points between them.
- The segment includes point B, because B lies between A and C.
- The segment has a finite length, which is the distance from A to C.

The example shows a segment with an interior point. The segment AC contains B as an interior point, which is a useful reminder that a segment contains infinitely many points, not just its endpoints. The example is worth studying because it clarifies the containment relationship: the endpoints are part of the segment, and so are all the points between them.

Worked Example 4 (Distinguishing rays): Given points A, B, and C on a line with B between A and C, compare Ray AB and Ray BA.
- Ray AB starts at A and passes through B, so it extends infinitely in the direction from A toward B (and beyond).
- Ray BA starts at B and passes through A, so it extends infinitely in the direction from B toward A (and beyond).
- The two rays are different: they start at different points and point in opposite directions.

The example shows the ray-naming convention in a concrete case. The two rays share the same line but differ in their endpoints and directions, which is why the endpoint-first naming matters. The example is worth studying because the distinction between Ray AB and Ray BA is the most common source of confusion in this topic, and because the example makes the difference visible.

Worked Example 5 (Opposite rays): Given points A, B, and C on a line with B between A and C, identify two opposite rays.
- Ray BA and Ray BC share endpoint B and extend in opposite directions (one toward A and one toward C).
- Their union is the entire line AC.
- The two rays are opposite rays, and together they form a straight angle at B.

The example shows opposite rays in a concrete configuration. The two rays share the endpoint B and point in opposite directions, which makes them opposite rays. The example is worth studying because opposite rays are the bridge between rays and lines, and because they are used in the angles topic to define a straight angle.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. COLLINEAR, COPLANAR, AND INTERSECTING FIGURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Collinear Points: Points that lie on the same straight line.
- Coplanar Points or Lines: Points or lines that lie in the same plane.
- Intersecting Lines: Two lines in the same plane that cross at exactly one point.
- Parallel Lines (l || m): Two coplanar lines that never intersect, remaining the same distance apart everywhere.
- Skew Lines: Two lines in three-dimensional space that do NOT lie in the same plane and never intersect (for example, one edge of a ceiling and a non-parallel vertical edge on the opposite wall).
- Parallel Planes: Two planes in 3D space that never intersect (such as the floor and ceiling of a rectangular room).
- Intersecting Planes: Two non-parallel planes intersect along a straight line (such as two adjacent walls meeting at a corner).

The relationships are worth learning as a set because they are the vocabulary in which three-dimensional geometry is described. The word "collinear" applies to points on a line, "coplanar" applies to points or lines in a plane, and the intersecting/parallel/skew classification applies to pairs of lines. The plane relationships (parallel and intersecting) are the two-dimensional analogues of the line relationships, and the analogy is worth noticing.

The distinction between parallel and skew lines is the most important new idea in this section, and it is worth understanding carefully. Parallel lines are coplanar and never intersect. Skew lines are non-coplanar and never intersect. Both pairs of lines never intersect, but they differ in whether they lie in a common plane. In two-dimensional geometry, every pair of non-intersecting lines is parallel, because all lines lie in the same plane. In three-dimensional geometry, a pair of lines can fail to intersect without being parallel, and those lines are skew. The distinction is what makes three-dimensional geometry richer than two-dimensional geometry, and it is the reason skew lines are introduced in this topic.

The parallelism of lines and planes is worth connecting to the postulates. Parallel lines are defined as coplanar lines that never intersect, and the parallel postulate (which is the foundation of Euclidean geometry) says that through a point not on a given line, there is exactly one line parallel to the given line. The postulate is what distinguishes Euclidean geometry from non-Euclidean geometries, and it is the reason parallel lines behave the way they do in this topic. The postulate is worth mentioning because it is the conceptual anchor of the parallel-line relationships.

Worked Example 6 (Collinear points): Points A, B, and C all lie on the same line. Are they collinear?
- Yes, they are collinear, because collinear means lying on the same straight line.
- The line is line AB, which is the same as line AC and line BC.
- Any three or more points on the same line are collinear.

The example is the simplest collinear case. The three points lie on the same line, so they are collinear. The example is worth studying because collinearity is the most basic relationship among points, and because it is the condition that appears in the second postulate (three non-collinear points determine a plane).

Worked Example 7 (Non-collinear points): Points A, B, and C form a triangle. Are they collinear?
- No, they are non-collinear, because a triangle cannot have all three vertices on the same line.
- The three points determine a unique plane, by the second postulate.
- Non-collinearity is the condition that makes the plane unique.

The example shows the non-collinear case. The three points form a triangle, which means they do not all lie on the same line, so they are non-collinear. The example is worth studying because non-collinearity is the condition in the second postulate, and because it is the condition that makes a plane unique.

Worked Example 8 (Intersecting lines): Two lines in the same plane cross at point P. Are they intersecting?
- Yes, they are intersecting, because they cross at exactly one point.
- The intersection is the single point P, which lies on both lines.
- Two lines in the same plane either intersect at exactly one point or are parallel (never intersect).

The example shows the intersecting-lines relationship. The two lines cross at a single point, which makes them intersecting. The example is worth studying because it shows that two lines in the same plane cannot intersect at more than one point if they did, they would be the same line.

Worked Example 9 (Parallel lines): Two lines in the same plane never intersect and remain the same distance apart. Are they parallel?
- Yes, they are parallel, because parallel lines are coplanar lines that never intersect.
- The lines are written as l || m.
- The parallel postulate guarantees that through a point not on a given line, there is exactly one line parallel to the given line.

The example shows the parallel-lines relationship. The two lines are coplanar and never intersect, which is the definition of parallel. The example is worth studying because the coplanarity condition is essential without it, the lines could be skew and because the parallel postulate is the conceptual anchor of the relationship.

Worked Example 10 (Skew lines): Two lines in three-dimensional space never intersect, and they do not lie in the same plane. Are they parallel?
- No, they are skew, not parallel.
- Parallel lines must be coplanar, and these lines are non-coplanar by assumption.
- Skew lines never intersect, but they are not parallel because they do not lie in a common plane.

The example shows the skew-lines relationship. The two lines fail to intersect, but they also fail to be coplanar, so they are skew rather than parallel. The example is worth studying because the distinction between parallel and skew is the most important new idea in three-dimensional geometry, and because the coplanarity condition is what separates the two.

Worked Example 11 (Parallel planes): The floor and ceiling of a rectangular room never intersect. Are they parallel planes?
- Yes, they are parallel planes, because parallel planes are planes that never intersect.
- The two planes are the same distance apart everywhere, which is a consequence of their parallelism.
- Parallel planes are the plane analogue of parallel lines.

The example shows the parallel-planes relationship. The floor and ceiling never intersect, so they are parallel planes. The example is worth studying because it is the most familiar example of parallel planes, and because it shows the analogy between parallel lines and parallel planes.

Worked Example 12 (Intersecting planes): Two adjacent walls of a room meet at a corner. What is their intersection?
- The two walls are intersecting planes, because they meet.
- Their intersection is a straight line (the vertical corner where the walls meet).
- Two non-parallel planes always intersect along a straight line.

The example shows the intersecting-planes relationship. The two walls meet, so they are intersecting planes, and their intersection is a line. The example is worth studying because it shows the fundamental fact that two non-parallel planes intersect along a line, not at a point the plane analogue of two lines intersecting at a point.

Worked Example 13 (Complete three-dimensional analysis): Consider a rectangular box (cuboid) with top face ABCD and bottom face EFGH directly below it (A above E, B above F, C above G, D above H). Name a line parallel to AB, a line skew to AB, and the intersection of plane ABCD (top) and plane BCGF (right side).
- A line parallel to AB: CD, EF, or GH (any of these is coplanar with AB and never intersects it).
- A line skew to AB: CG, DH, EH, or FG (any of these is non-coplanar with AB and never intersects it).
- The intersection of plane ABCD (top) and plane BCGF (right side): line BC.

The example is the standard three-dimensional analysis problem. It combines the parallel, skew, and intersecting-plane relationships in a single configuration. The example is worth studying because it is the kind of problem that appears on exams, and because it requires the student to distinguish among the three relationships in a concrete setting.

Worked Example 14 (Distinguishing parallel from skew): In the rectangular box above, is line AB parallel to line CG, or skew to it?
- Line AB is on the top face, and line CG is a vertical edge from the top face to the bottom face.
- The two lines do not intersect (AB is horizontal and CG is vertical), and they are not coplanar (there is no single plane that contains both).
- Therefore, line AB is skew to line CG, not parallel to it.

The example shows the distinction between parallel and skew in a concrete case. The two lines fail to intersect, but they are not coplanar, so they are skew. The example is worth studying because the distinction is the most common source of error in three-dimensional geometry, and because the rectangular box is a convenient setting for seeing the difference.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. POSTULATES AND CONSTRUCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The postulates that connect points, lines, and planes are the rules that make the system work, and they are worth stating as a set.

Postulate 1: Two distinct points determine a unique line.
Postulate 2: Three non-collinear points determine a unique plane.
Postulate 3: If two distinct planes intersect, their intersection is a line.
Postulate 4: If two distinct lines intersect, their intersection is a point.

The four postulates are the foundation for the constructions in the rest of geometry. The first two postulates are about determining lines and planes from points, and the last two are about the intersections of lines and planes. The symmetry is worth noticing: two points determine a line, two lines intersect at a point; three points determine a plane, two planes intersect along a line. The pattern is that the dimension of the intersection is one less than the dimension of the objects being intersected.

The parallel postulate is the fifth postulate and the most famous of them all, because it distinguishes Euclidean geometry from non-Euclidean geometries. The postulate says that through a point not on a given line, there is exactly one line parallel to the given line. In elliptic geometry, there are no parallel lines (any two lines intersect); in hyperbolic geometry, there are infinitely many parallel lines through a given point. The parallel postulate is what makes Euclidean geometry the geometry of flat surfaces, and it is the reason the parallel-line relationships in the angles topic hold the way they do.

Worked Example 15 (Applying the postulates): For each situation, state which postulate applies and what it says.
- Given two distinct points A and B, how many lines pass through both? Postulate 1: exactly one line.
- Given three non-collinear points A, B, and C, how many planes contain all three? Postulate 2: exactly one plane.
- Two distinct planes intersect. What is their intersection? Postulate 3: a line.
- Two distinct lines intersect. What is their intersection? Postulate 4: a point.

The example shows the four postulates applied to four situations. Each postulate answers a question about how many objects satisfy a condition or what the intersection of two objects looks like. The example is worth studying because the postulates are the rules of the game, and because knowing which postulate applies is the first step in any geometric construction.

Worked Example 16 (The parallel postulate): Through a point P not on line l, how many lines are parallel to l?
- Exactly one line, by the parallel postulate.
- The line is coplanar with l and never intersects it.
- In non-Euclidean geometries, the answer would be different (zero in elliptic geometry, infinitely many in hyperbolic geometry), which is why the parallel postulate is the defining axiom of Euclidean geometry.

The example shows the parallel postulate in action. The point is not on the line, and exactly one line through the point is parallel to the given line. The example is worth studying because the parallel postulate is the most famous of the postulates, and because the non-Euclidean contrast shows why it is the defining axiom of Euclidean geometry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from reading the drawing too literally or from confusing the parallel and skew relationships.

• Treating a point as a dot. A point has zero dimensions and no size; a dot is a physical mark with a small but nonzero size. The geometric point is an idealization, and the drawing is only a representation.

• Treating a line as a stroke with ends. A line extends infinitely in both directions and has no thickness; a drawn line segment has endpoints and thickness. The drawing is an approximation, and the geometric line is not.

• Reversing the naming of a ray. Ray AB starts at A and passes through B; Ray BA starts at B and passes through A. The two rays are different, and reversing the name reverses the ray.

• Confusing parallel and skew lines. Parallel lines are coplanar and never intersect; skew lines are non-coplanar and never intersect. Both fail to intersect, but they differ in coplanarity, and the distinction is the most important new idea in three-dimensional geometry.

• Assuming two non-intersecting lines are parallel. In two dimensions, they are; in three dimensions, they might be skew. The coplanarity condition must be checked before concluding that the lines are parallel.

• Forgetting the non-collinearity condition in Postulate 2. Three collinear points determine infinitely many planes, not one, so the condition is essential. The postulate requires three non-collinear points.

• Confusing the intersection of two planes with the intersection of two lines. Two distinct planes intersect along a line; two distinct lines intersect at a point. The dimensions of the intersections are different, and mixing them up produces wrong conclusions.

• Assuming that planes that do not intersect are parallel. Two planes that do not intersect are parallel, but the conclusion requires the planes to be distinct and non-coincident. Coincident planes are not parallel they are the same plane.

• Drawing conclusions about parallelism from a drawing alone. A drawing may show two lines that look parallel but are not, or two lines that look skew but are parallel. The relationships must be established from the given information, not from the appearance of the drawing.

• Confusing the properties of the ideal object with the properties of the drawing. The drawing of a line has thickness and endpoints; the geometric line has neither. The drawing of a plane has edges; the geometric plane has none. The properties of the ideal objects are the ones that matter in proofs.

Every one of these errors disappears if the ideal nature of the geometric objects is kept in mind, the definitions are applied carefully, and the drawing is treated as a representation rather than as the object itself.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Points (0D), lines (1D), and planes (2D) are the foundational building blocks of geometry. They are left undefined, and their properties are described instead.

• Two points determine a unique line; three non-collinear points determine a unique plane. These are the two postulates that connect points to lines and planes.

• A segment has two endpoints and finite length; a ray has one endpoint and extends infinitely in one direction; a line has no endpoints and extends infinitely in both directions. The number of endpoints is the cleanest way to keep them straight.

• A ray is named with its endpoint first. Ray AB and Ray BA are different rays they start at different points and point in opposite directions.

• Opposite rays share an endpoint and extend in opposite directions, and their union is a line.

• Collinear points lie on the same line; coplanar points or lines lie in the same plane.

• Parallel lines are coplanar and never intersect; skew lines are non-coplanar and never intersect. Both fail to intersect, but they differ in coplanarity, and the distinction is the most important new idea in three-dimensional geometry.

• Two intersecting planes meet along a straight line; two intersecting lines meet at a single point. The dimension of the intersection is one less than the dimension of the objects being intersected.

• Two non-parallel planes always intersect along a line; two non-parallel lines in the same plane always intersect at a point.

• The parallel postulate through a point not on a given line, there is exactly one line parallel to the given line is the defining axiom of Euclidean geometry. In non-Euclidean geometries, the postulate fails, and the parallel-line relationships change accordingly.

• The geometric objects are idealizations, and the drawings are approximations. The point has no size, the line has no thickness, and the plane has no edges; the drawing has all of these. The properties of the ideal objects are the ones that matter in proofs.

• The three-dimensional configurations (skew lines, parallel planes, intersecting planes) are the content that distinguishes three-dimensional geometry from two-dimensional geometry, and they are worth studying because they appear in the physical world in the edges of boxes, in the walls of rooms, and in the structure of buildings.
`,
  examples: [
    "Any two distinct points A and B determine exactly one line, denoted line AB.",
    "Three non-collinear points A, B, and C determine exactly one plane, denoted plane ABC.",
    "Three collinear points determine infinitely many planes, because every plane containing the line contains all three points.",
    "Ray PQ starts at P and passes through Q indefinitely; Ray QP starts at Q and passes through P. The two rays are different.",
    "Opposite rays share an endpoint and extend in opposite directions; their union is a line.",
    "Three points that form a triangle are non-collinear and determine a unique plane.",
    "On a highway, two lanes going straight in the same direction represent parallel lines.",
    "An east-west overpass bridge and the north-south road underneath it represent skew lines in 3D space.",
    "Two adjacent walls in a room represent intersecting planes whose intersection is a vertical line.",
    "The floor and ceiling of a room represent parallel planes.",
    "In a rectangular box with top face ABCD and bottom face EFGH, line CD is parallel to line AB, and line CG is skew to line AB.",
    "In the same rectangular box, the intersection of plane ABCD (top) and plane BCGF (right side) is line BC.",
    "Postulate 1: two distinct points determine a unique line. Postulate 2: three non-collinear points determine a unique plane.",
    "Postulate 3: two distinct planes intersect in a line. Postulate 4: two distinct lines intersect in a point.",
    "The parallel postulate: through a point not on a given line, exactly one line is parallel to the given line.",
    "In elliptic geometry, there are no parallel lines; in hyperbolic geometry, there are infinitely many through a given point. The parallel postulate is what distinguishes Euclidean geometry.",
    "Two lines in the same plane either intersect at exactly one point or are parallel; they cannot intersect at more than one point without being the same line.",
    "Two non-parallel planes intersect along a line, not at a point; the dimension of the intersection is one less than the dimension of the objects.",
    "Coincident planes are not parallel they are the same plane. Parallel planes are distinct and never intersect.",
    "A drawing of two lines may show them as parallel when they are not, or as skew when they are parallel; the relationships must be established from the given information, not from the appearance of the drawing.",
    "A point has zero dimensions and no size; a dot is a physical mark with a small but nonzero size. The geometric point is an idealization.",
    "A line extends infinitely in both directions and has no thickness; a drawn line segment has endpoints and thickness. The drawing is an approximation.",
    "A plane extends infinitely in all directions and has no edges; a drawn parallelogram representing a plane has edges. The edges are a drawing convention, not a property of the plane.",
    "The number of endpoints is the cleanest way to distinguish a line (zero), a segment (two), and a ray (one).",
    "Reversing the name of a ray reverses its direction: Ray AB and Ray BA are different rays.",
  ],
};

export default topic;