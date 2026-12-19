const topic = {
  id: "euler-trails",
  title: "Euler Trails",
  summary:
    "An Euler trail (open Euler path) traverses every edge of a graph exactly once without returning to the start, existing if and only if the connected graph has exactly two odd-degree vertices.",
  details: `
Sometimes we want to trace every edge in a graph exactly once without necessarily returning to our starting point just like drawing a house envelope in one continuous pen stroke without lifting the pen or retracing a line. This is the Euler trail problem, and it is the natural companion to the Euler circuit problem. The circuit requires a closed route; the trail allows an open one. The difference is exactly two odd-degree vertices, and that small relaxation turns a strict existence condition into a slightly more permissive one.

The Euler trail is worth studying on its own because most real-world routing problems are open, not closed. A mail carrier starts at the post office and ends at home; a snowplow starts at the depot and ends at the garage; a delivery truck starts at the warehouse and ends at the last stop. In each case, the route does not need to return to where it started, and the graph model is an Euler trail rather than an Euler circuit. The theorem that characterizes these routes is the Euler Trail Theorem, and it is the exact analogue of the Euler Circuit Theorem with "two odd vertices" replacing "zero odd vertices."

The relationship between the two theorems is worth understanding because it clarifies why the parity condition is so central. An Euler circuit is a closed trail, and a closed trail uses edges in pairs at every vertex. An Euler trail is an open trail, and an open trail uses edges in pairs at every vertex EXCEPT the start and the end, where an odd number of edges is used (one more leaving than entering at the start, and one more entering than leaving at the end). So the parity condition shifts from "0 odd vertices" to "exactly 2 odd vertices," and the two odd vertices are forced to be the endpoints of the trail.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION AND EULER'S TRAIL THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An Euler Trail (also called an Euler Path) is a trail in a graph that traverses EVERY EDGE exactly once, starting at one vertex and ending at a DIFFERENT vertex.

The key words are worth separating. A trail is a walk with no repeated edges (it may repeat vertices). "Every edge exactly once" is the Euler condition. "Starting at one vertex and ending at a different vertex" is what distinguishes a trail from a circuit. An Euler trail is an open trail; an Euler circuit is a closed trail.

Euler's Trail Theorem:
A connected graph has an open Euler trail IF AND ONLY IF it has EXACTLY TWO vertices of odd degree (and all other vertices have even degree).

Furthermore, any Euler trail MUST:
• START at one of the two odd-degree vertices, and
• END at the other odd-degree vertex!

Summary of Eulerian Existence Rules (for a connected graph):
• 0 odd vertices -> Euler CIRCUIT exists (can start anywhere and return to start).
• 2 odd vertices -> Euler TRAIL exists (must start at one odd vertex and end at the other).
• 4, 6, 8, ... odd vertices -> NEITHER an Euler circuit nor an Euler trail exists!

The theorem is worth understanding as a natural extension of the Euler Circuit Theorem. A circuit is a special case of a trail (a closed one), and a connected graph with 0 odd vertices satisfies the trail theorem vacuously it has an Euler trail, and in fact an Euler circuit. The trail theorem is strictly more general: it covers both the 0-odd case (where the trail is closed) and the 2-odd case (where the trail is open). The circuit theorem is the special case where the trail happens to close.

The "exactly two" is important. A connected graph with 0 odd vertices has an Euler trail (namely, an Euler circuit), but the trail theorem is usually stated for the "open" case with exactly 2. A connected graph with 4 or more odd vertices has no Euler trail at all neither open nor closed. The count of odd vertices is the complete characterization.

The direction condition is also important. Every Euler trail must start at one odd vertex and end at the other. This is not a convention or a choice it is forced by parity. At the start vertex, the trail leaves one more time than it enters (net out-degree 1), so the degree is odd. At the end vertex, the trail enters one more time than it leaves (net in-degree 1), so the degree is odd. At every intermediate vertex, the trail enters and leaves equally often, so the degree is even. There is no freedom in the choice of endpoints: they are the two odd-degree vertices.

Worked Example 1 (A simple path):
Consider a path P₄ with vertices A, B, C, D and edges AB, BC, CD.
- Degrees: deg(A) = 1, deg(B) = 2, deg(C) = 2, deg(D) = 1.
- Odd vertices: A and D (exactly two).
- By the theorem, an Euler trail exists, starting at A and ending at D (or vice versa).
- The path A → B → C → D is the Euler trail.

The example is the simplest possible Euler trail. The path itself is the trail, and the two endpoints are the odd-degree vertices. The example is worth studying because it shows the trail theorem in its purest form, and because a path graph is the canonical example of a graph with exactly two odd vertices.

Worked Example 2 (A connected graph with 0 odd vertices degenerate trail):
Consider a triangle A-B-C-A.
- Degrees: deg(A) = 2, deg(B) = 2, deg(C) = 2. Zero odd vertices.
- By the theorem, an Euler trail exists (with the trail being closed, i.e., an Euler circuit).
- The circuit A → B → C → A is both an Euler circuit and an Euler trail.

The example shows the overlap between circuits and trails. A graph with 0 odd vertices satisfies both the circuit theorem and the trail theorem. The example is worth studying because it shows that the trail theorem is not just about open trails it is about the existence of a trail that uses every edge, closed or open.

Worked Example 3 (A graph with 4 odd vertices no trail):
Consider the complete graph K₄ (4 vertices, 6 edges).
- Degrees: every vertex has degree 3 (odd).
- Odd vertices: all 4.
- By the theorem, no Euler trail exists (and no Euler circuit either).
- To see why: a trail can have at most two odd endpoints, but K₄ has four odd vertices.

The example shows the fatal case. Four odd vertices is too many for a trail, and the theorem rules it out cleanly. The example is worth studying because K₄ is the smallest graph with 4 odd vertices, and because it shows the threshold in action.

Worked Example 4 (The house-envelope graph):
Consider the classic "house with an X inside" (or open envelope):
• Vertices: A (top roof peak), B (top-left), C (top-right), D (bottom-left), E (bottom-right).
• Edges: Roof A-B, A-C; Square B-C, C-E, E-D, D-B; Diagonals B-E, C-D.
Step 1: Find the degree of each vertex:
  deg(A) = 2 (even)
  deg(B) = 4 (even: A, C, D, E)
  deg(C) = 4 (even: A, B, D, E)
  deg(D) = 3 (ODD: B, C, E)
  deg(E) = 3 (ODD: B, C, D)
Step 2: Count odd vertices: There are exactly 2 odd vertices (D and E).
Conclusion: An Euler trail exists! You MUST start at D and end at E (or start at E and end at D).
Sample Euler Trail: D → B → A → C → B → E → C → D → E.

The example is the canonical Euler trail problem, and it is worth working through carefully because it shows every step. The degrees are computed, the odd count is checked, and the trail is constructed. The example is worth studying because it is the "draw the envelope in one stroke" puzzle that motivates the topic, and because the trail's endpoints (D and E) are forced by the theorem.

Worked Example 5 (Verifying the house-envelope trail):
Check that D → B → A → C → B → E → C → D → E uses every edge exactly once.
- Edges used: DB, BA, AC, CB, BE, EC, CD, DE.
- The graph's edges: AB, AC, BC, CE, ED, DB, BE, CD.
- Used: DB ✓, BA (= AB) ✓, AC ✓, CB (= BC) ✓, BE ✓, EC (= CE) ✓, CD ✓, DE (= ED) ✓.
- All 8 edges used exactly once.
- Start = D, end = E. ✓

The example verifies the sample trail from Worked Example 4. The verification is straightforward but worth doing because it confirms the trail is valid and because it shows the "every edge exactly once" check in action.

Worked Example 6 (The Seven Bridges of Königsberg):
The Königsberg graph has four land masses with degrees 3, 3, 3, and 5.
- Odd vertices: all four (4 odd vertices).
- By the theorem, no Euler trail exists.
- This is why the Seven Bridges walk is impossible not just as a circuit, but even as an open walk.

The example shows the historical application of the trail theorem. The Königsberg graph fails both the circuit condition (0 odd) and the trail condition (2 odd), because it has 4 odd vertices. The example is worth studying because it shows the trail theorem ruling out the Königsberg walk, which is the original motivation for the subject.

Worked Example 7 (A graph with exactly 2 odd vertices, finding the trail):
Consider a graph with vertices {1, 2, 3, 4} and edges {1,2}, {2,3}, {3,4}, {4,1}, {1,3} (a square with one diagonal).
- Degrees: deg(1) = 3, deg(2) = 2, deg(3) = 3, deg(4) = 2.
- Odd vertices: 1 and 3.
- By the theorem, an Euler trail exists from 1 to 3 (or from 3 to 1).
- Find one: 1 → 2 → 3 → 1 → 4 → 3. Edges used: {1,2}, {2,3}, {1,3}, {1,4}, {4,3}. All 5 edges used. Start = 1, end = 3. ✓

The example shows a trail construction on a graph with two odd vertices. The trail starts at one odd vertex (1) and ends at the other (3), as required. The example is worth studying because it shows the trail-finding process, and because the trail is not obvious from the drawing.

Worked Example 8 (A graph with exactly 2 odd vertices, verifying no circuit exists):
Using the graph from Worked Example 7 (square with one diagonal):
- Odd vertices: 1 and 3 (two odd).
- By the circuit theorem (0 odd needed), no Euler circuit exists.
- By the trail theorem (2 odd needed), an Euler trail exists.
- The graph illustrates the boundary: circuits fail, trails succeed.

The example shows the distinction between circuits and trails in a single graph. The same graph has an Euler trail but no Euler circuit. The example is worth studying because it shows the exact gap between the two theorems, and because it emphasizes that "no circuit" does not mean "no route."

Worked Example 9 (A graph with 6 odd vertices):
Consider a graph formed by three triangles sharing a single vertex (6 non-shared vertices of degree 2, and the shared vertex of degree 6).
- Degrees: shared vertex = 6 (even), each triangle vertex = 2 (even).
- All degrees even, so an Euler circuit exists.

Hmm, that's 0 odd. Let me construct a 6-odd example instead.
Consider the complete bipartite graph K_{2,3}: vertices A, B on one side and C, D, E on the other, with all 6 possible edges.
- Degrees: deg(A) = 3, deg(B) = 3, deg(C) = 2, deg(D) = 2, deg(E) = 2.
- Odd vertices: A and B (exactly two).
- By the theorem, an Euler trail exists from A to B.
- Find one: A → C → B → D → A → E → B. Edges: AC, CB, BD, DA, AE, EB. All 6 edges used. ✓

The example shows a K_{2,3} graph with exactly two odd vertices. The example is worth studying because K_{2,3} is a small bipartite graph, and because the trail is a bit less obvious than in a path.

Worked Example 10 (A graph with 4 odd vertices, no trail):
Consider the graph with vertices {1, 2, 3, 4} and edges {1,2}, {1,3}, {1,4} (a star with center 1).
- Degrees: deg(1) = 3, deg(2) = 1, deg(3) = 1, deg(4) = 1.
- Odd vertices: all four (4 odd).
- By the theorem, no Euler trail exists.
- To see why: a trail can have at most two odd endpoints, but this graph has four.

The example shows the star graph K_{1,3} as a 4-odd case. The star is the simplest graph with 4 odd vertices, and the theorem rules out a trail immediately. The example is worth studying because the star is the canonical "too many odd vertices" counterexample.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EULERIZATION (MINIMIZING REPEATED EDGES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a real-world street network has more than 2 odd vertices, a snowplow or mail carrier cannot cover every street without some backtracking. Eulerization is the process of duplicating existing edges (representing backtracking) to turn odd vertices into even vertices using the FEWEST possible duplicated edges.

• Pairing two adjacent odd vertices with 1 duplicated edge makes both vertices even!

The idea is worth understanding as a "repair" procedure. The original graph has too many odd vertices for an Euler trail or circuit. Duplicating an edge adds 1 to the degree of each endpoint, which flips the parity of both endpoints. So duplicating one edge flips two odd vertices to even, reducing the odd count by 2. To eliminate all odd vertices, we need to pair them up and duplicate an edge on a path between each pair. The minimum number of duplicated edges is the minimum total length of a pairing of the odd vertices which is the Chinese postman problem in its full form.

The "pairing two adjacent odd vertices" rule is the simplest case. If two odd vertices are directly connected by an edge, duplicating that edge fixes both of them with one duplication. If they are not adjacent, the shortest path between them must be duplicated (each edge on the path gets one extra copy), and the number of duplications is the path length.

Eulerization is worth understanding because it connects the existence theorem to the optimization problem. The theorem says "no trail exists" when there are 4 or more odd vertices. Eulerization says "here is the smallest modification that makes a trail exist." The two ideas together give a complete answer to the routing problem: first check the parity, and if it fails, eulerize with minimum duplication and then find the trail (or circuit) in the eulerized graph.

Worked Example 11 (Eulerizing a star):
Consider the star K_{1,4} with center 1 and leaves 2, 3, 4, 5.
- Degrees: deg(1) = 4 (even), deg(2) = deg(3) = deg(4) = deg(5) = 1 (odd).
- Odd vertices: 2, 3, 4, 5 (4 odd).
- Pair them: (2,3) and (4,5). Duplicate edge {1,2} and {1,4} (one edge on each path).
- After duplication: deg(2) = 2, deg(3) = 1, deg(4) = 2, deg(5) = 1. Wait, that only fixes 2 and 4; 3 and 5 are still odd.
- Better: duplicate {1,2}, {1,3}, {1,4}, {1,5}? That's 4 duplications. But we can do better by pairing leaves via paths through the center: path 2-1-3 has length 2, path 4-1-5 has length 2, total 4 duplications. Any pairing requires 2 edges per pair, and there are 2 pairs, so 4 duplications total.
- After duplicating all four leaf edges: every vertex has even degree (center: 8, leaves: 2 each).
- An Euler circuit now exists in the eulerized graph.

The example shows eulerization of the star. The star has 4 odd vertices, so no Euler trail exists; duplicating the four leaf edges (4 duplications) makes all degrees even and creates an Euler circuit. The example is worth studying because the star is the simplest eulerization problem, and because the minimum duplication count (4) is not obvious without the pairing analysis.

Worked Example 12 (Eulerizing a graph with 4 odd vertices connected by a path):
Consider a graph with vertices {1, 2, 3, 4, 5} and edges {1,2}, {2,3}, {3,4}, {4,5}, {1,5} (a 5-cycle) plus a pendant edge {1,6} and {4,7}.
- Degrees: deg(1) = 3 (odd), deg(2) = 2, deg(3) = 2, deg(4) = 3 (odd), deg(5) = 2, deg(6) = 1 (odd), deg(7) = 1 (odd).
- Odd vertices: 1, 4, 6, 7 (4 odd).
- Pair them: (1,6) and (4,7), both adjacent. Duplicate {1,6} and {4,7}.
- After duplication: deg(1) = 4, deg(4) = 4, deg(6) = 2, deg(7) = 2. All even.
- 2 duplications suffice (the minimum, since 4 odd vertices require at least 2 duplications).

The example shows a case where the odd vertices happen to be adjacent in pairs, so eulerization is easy (2 duplications). The example is worth studying because it shows the best-case eulerization, and because it contrasts with the star case where the odd vertices were not adjacent and the pairing required longer paths.

Worked Example 13 (Eulerizing Königsberg):
The Königsberg graph has four odd vertices (degrees 3, 3, 3, 5).
- To eulerize, pair the odd vertices and duplicate edges on the shortest paths between them.
- The graph's structure: one land mass has degree 5 (call it A), and three have degree 3 (call them B, C, D). Edges: A connects to B twice, A to C twice, A to D once; B to D once; C to D once. (This is one standard representation of the Königsberg graph.)
- Pairing: (A, B) via one edge, (C, D) via one edge. Duplicate one A-B edge and one C-D edge.
- After duplication: deg(A) = 6, deg(B) = 4, deg(C) = 4, deg(D) = 4. All even.
- 2 duplications suffice, and an Euler circuit now exists in the eulerized graph.

The example shows eulerization of the historical Königsberg graph. Duplicating two edges (one from A to B, one from C to D) makes all degrees even, and a circuit becomes possible. The example is worth studying because it shows that even the famously impossible problem can be "fixed" with a small amount of backtracking which is exactly what a real snowplow would do.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE PARITY ARGUMENT AND WHY IT WORKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Euler Trail Theorem is a biconditional, and both directions are worth understanding.

(⇒) If the graph has an Euler trail, then it has exactly 0 or 2 odd-degree vertices.
Proof: Walk along the trail. At every intermediate vertex, the trail enters and leaves equally often, using edges in pairs, so the degree contributed by the trail is even. At the start vertex, the trail leaves one more time than it enters (net +1), so the degree is odd. At the end vertex, the trail enters one more time than it leaves (net +1), so the degree is odd. Since every edge is used exactly once, the trail's edge usage accounts for the entire degree of every vertex. So exactly the start and end vertices have odd degree (if the trail is open) or no vertices have odd degree (if the trail is closed and start = end).

(⇐) If the connected graph has exactly 0 or 2 odd-degree vertices, then an Euler trail exists.
Proof sketch: If there are 0 odd vertices, add a "virtual" edge between any two vertices to create a graph with 2 odd vertices (the two endpoints of the virtual edge become odd). Apply the 2-odd case, then remove the virtual edge. For the 2-odd case: start at one odd vertex and walk, never repeating an edge, avoiding bridges when possible, until you cannot continue. You must stop at the other odd vertex (parity argument). If all edges are used, you are done. If not, splice in additional circuits at shared vertices until all edges are covered.

The parity argument is worth understanding as the engine of the theorem. Every visit to an intermediate vertex consumes an even number of edges (one in, one out). The only way to consume an odd number is to be an endpoint of the trail. This is why the count of odd vertices is exactly 0 or 2 no other count is compatible with a single trail.

The "at most 2" bound is the crucial consequence. A single trail has exactly two endpoints, so it can have at most two odd-degree vertices. This is why 4, 6, 8, ... odd vertices is fatal: there are too many odd vertices for a single trail to end at all of them. The only fix is eulerization, which reduces the odd count.

The "endpoints must be the odd vertices" condition is the other crucial consequence. Once the odd vertices are identified, the trail's start and end are determined. There is no choice: the trail must start at one odd vertex and end at the other. This is what makes the house-envelope puzzle solvable only from certain starting points.

Worked Example 14 (Parity argument on a path):
Consider P₄ (A-B-C-D).
- Degrees: 1, 2, 2, 1.
- Walk the trail A → B → C → D. At B, enter once (from A) and leave once (to C) 2 edges used. At C, same 2 edges. At A, leave once, never enter 1 edge. At D, enter once, never leave 1 edge.
- The odd-degree vertices are exactly the endpoints.
- This confirms the parity argument.

The example is a direct check of the parity argument. The intermediate vertices have even degree, and the endpoints have odd degree. The example is worth studying because it shows the argument in the simplest possible case.

Worked Example 15 (Parity argument on the house envelope):
Consider the house envelope from Worked Example 4.
- Degrees: A = 2, B = 4, C = 4, D = 3, E = 3.
- The trail D → B → A → C → B → E → C → D → E starts at D (odd) and ends at E (odd).
- Intermediate visits: B is visited twice (enter/leave, enter/leave), C is visited twice, A is visited once (enter/leave), E is visited once (enter only at the end).
- Wait, E is the endpoint, so enter once, no leave. D is the start, leave once, no enter.
- The parity argument holds: D and E are the odd vertices and the trail endpoints.

The example confirms the parity argument on the canonical house-envelope graph. The example is worth studying because it shows the argument on a non-trivial graph, and because it confirms the endpoint choice (D and E) is forced.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EULER TRAILS IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Euler trails model open routing problems situations where the route does not need to return to its starting point. These are extremely common in practice.

• Mail delivery: A mail carrier starts at the post office and ends at home. The route is an Euler trail, not a circuit, and the two odd-degree intersections (if any) are the start and end.

• Snowplowing: A snowplow starts at the depot and ends at the garage. The route is open, and the graph's odd vertices determine whether a no-repeat route exists.

• Garbage collection: A truck starts at the depot and ends at the landfill. The route is an open trail, and the parity condition applies.

• Delivery routing: A delivery van starts at the warehouse and ends at the last stop. The route is an open trail, and the same parity analysis determines feasibility.

• Network traversal: Some network protocols require traversing every link exactly once, starting at one node and ending at another. The Euler trail theorem gives the feasibility condition.

The open-route context is worth emphasizing because it is the main difference from the Euler circuit topic. The circuit is for closed routes (return to start), and the trail is for open routes (end somewhere else). Most real-world routing is open, which is why the trail theorem is the more practically relevant of the two.

Worked Example 16 (Mail carrier):
A mail carrier must walk every street in a neighborhood exactly once, starting at the post office and ending at home. The street graph has 2 odd-degree intersections.
- By the trail theorem, an Euler trail exists from one odd vertex to the other.
- If the post office and home are the two odd vertices, the route is possible without repeating streets.
- If they are not, the carrier must either start/end at the odd vertices (changing the route) or backtrack (eulerizing).

The example shows the mail-carrier application. The feasibility depends on whether the post office and home coincide with the odd vertices. The example is worth studying because it shows the theorem as a practical decision tool, and because it shows how the endpoints matter.

Worked Example 17 (Snowplow with 4 odd vertices):
A snowplow must cover every street in a neighborhood. The street graph has 4 odd-degree intersections.
- By the trail theorem, no Euler trail exists (4 odd is too many).
- The snowplow must backtrack on at least one street (eulerize) to cover everything.
- The minimum backtracking is the minimum pairing of the 4 odd vertices.

The example shows the eulerization application. The snowplow cannot avoid backtracking, but it can minimize it. The example is worth studying because it shows the optimization problem that follows from the theorem's "no" answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from confusing trails with circuits or from miscomputing the odd-vertex count.

• Confusing an Euler trail with an Euler circuit. A trail is open (start ≠ end); a circuit is closed (start = end). A graph with exactly 2 odd vertices has an Euler trail but not an Euler circuit. The distinction matters because the two theorems have different conditions (2 odd vs. 0 odd).

• Forgetting the "exactly two" condition. A graph with 0 odd vertices has an Euler trail (the closed one), but a graph with 4 odd vertices does not. The condition is "exactly 2" for the open case, and "0 or 2" for the general case.

• Starting the trail at the wrong vertex. Every Euler trail must start at one odd vertex and end at the other. Starting at an even vertex is impossible (the parity argument forces the endpoints). If you try to trace the house envelope from vertex A, you will fail A has even degree.

• Checking only the odd count and forgetting connectivity. A disconnected graph with 2 odd vertices in each component has 4 odd vertices total, and no single trail can cover both components. Connectivity is required, exactly as in the circuit theorem.

• Counting loops as one edge. A loop contributes 2 to the degree of its vertex, and forgetting this can produce a wrong parity count. Always count loops as 2 when computing degrees.

• Confusing the trail theorem with the circuit theorem. The trail theorem is the more general one (0 or 2 odd); the circuit theorem is the special case (0 odd). Stating the trail theorem as "exactly 2" is correct for the open case, but the closed case is also a trail.

• Assuming "no circuit" means "no route." A graph with 2 odd vertices has no Euler circuit but does have an Euler trail. The distinction is important for applications an open route may be perfectly acceptable even when a closed one is impossible.

• Trying to find an Euler trail in a graph with 4+ odd vertices without eulerizing. The theorem says no trail exists, and no amount of cleverness will find one. The only fixes are eulerization (duplicating edges) or relaxing the "exactly once" requirement.

• Forgetting that eulerization changes the graph. After duplicating edges, the graph is a different graph (with parallel edges), and the trail/circuit exists in the modified graph, not the original. The original still has no trail.

• Confusing the trail's endpoints with its starting point. The trail must start at one odd vertex and end at the other. It cannot start and end at the same odd vertex (that would be a circuit, which requires 0 odd vertices).

Every one of these errors disappears if the odd-vertex count is computed carefully (counting loops as 2), the connectivity is checked, and the distinction between open trails and closed circuits is kept clear.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• An Euler trail uses every edge exactly once and starts/ends at different vertices. It is an open trail; an Euler circuit is a closed trail.

• A connected graph has an Euler trail if and only if it has exactly 2 odd-degree vertices (for the open case) or 0 odd-degree vertices (for the closed case, where the trail is a circuit).

• Every open Euler trail must begin at one odd vertex and finish at the other odd vertex. The endpoints are forced by parity.

• If a graph has 4 or more odd vertices, neither an Euler circuit nor an Euler trail exists unless edges are duplicated (eulerized).

• The parity argument: each visit to an intermediate vertex uses 2 edges (one in, one out), so intermediate vertices have even degree. The start and end vertices each have one unmatched edge, so they are the odd vertices.

• The "at most 2" bound follows from the fact that a single trail has exactly two endpoints. More than 2 odd vertices means more odd endpoints than a single trail can have.

• Eulerization is the process of duplicating edges to turn odd vertices into even vertices using the fewest duplications. Pairing two adjacent odd vertices with 1 duplicated edge makes both even.

• The minimum number of duplications is the minimum total length of a pairing of the odd vertices this is the Chinese postman problem.

• The Seven Bridges of Königsberg graph has 4 odd vertices (degrees 3, 3, 3, 5), so neither an Euler circuit nor an Euler trail exists. It can be eulerized with 2 duplications.

• The house-envelope graph has exactly 2 odd vertices (the two bottom corners), so an Euler trail exists starting at one and ending at the other.

• Euler trails model open routing problems: mail delivery, snowplowing, garbage collection, delivery routing, and network traversal situations where the route does not return to its starting point.

• The trail theorem is the general case; the circuit theorem is the special case. A graph with 0 odd vertices satisfies both; a graph with 2 odd vertices satisfies only the trail theorem.

• Do not confuse Euler trails (every EDGE once) with Hamiltonian paths (every VERTEX once). The two problems look similar but have very different difficulty levels.
`,
  examples: [
    "A single path P_4 (A-B-C-D) has degrees 1, 2, 2, 1 (two odd vertices), so it has an Euler trail from A to D.",
    "The Seven Bridges of Königsberg had 4 odd vertices (degrees 3, 3, 3, 5), so neither an Euler circuit nor an Euler trail existed.",
    "K_4 has 4 vertices of degree 3 (4 odd vertices), so it has no Euler trail; duplicating 2 opposite edges eulerizes it.",
    "In a connected graph with degrees 2, 2, 3, 4, 5, there are two odd vertices (3 and 5), so an Euler trail must start at one of them and end at the other.",
    "Removing one bridge from Königsberg (or adding one new bridge between two odd islands) reduces odd vertices from 4 to 2, creating an Euler trail.",
    "A triangle has 0 odd vertices, so its Euler trail is a closed circuit; a path P_4 has 2 odd vertices, so its Euler trail is open.",
    "The house-envelope graph has degrees 2, 4, 4, 3, 3, so exactly two vertices (the bottom corners) are odd, and the trail must start at one and end at the other.",
    "In the house envelope, the sample trail D → B → A → C → B → E → C → D → E uses all 8 edges exactly once, starting at D (odd) and ending at E (odd).",
    "A star K_{1,4} has 4 odd vertices (the four leaves), so no Euler trail exists; eulerizing requires duplicating all four leaf edges (4 duplications).",
    "A square with one diagonal has degrees 3, 2, 3, 2, so exactly two odd vertices exist and an Euler trail runs between them (e.g., 1 → 2 → 3 → 1 → 4 → 3).",
    "K_{2,3} has degrees 3, 3, 2, 2, 2, so exactly two odd vertices exist and an Euler trail runs between the two degree-3 vertices.",
    "A graph with 4 or more odd vertices has no Euler trail; the only fixes are eulerization or relaxing the 'exactly once' requirement.",
    "Eulerizing a star K_{1,4} requires 4 duplicated edges because the four leaves must be paired via paths of length 2 through the center.",
    "Eulerizing the Königsberg graph requires 2 duplicated edges (one A-B edge and one C-D edge), after which all degrees are even and an Euler circuit exists.",
    "Starting an Euler trail at an even-degree vertex is impossible; the parity argument forces the endpoints to be the odd-degree vertices.",
    "A disconnected graph with 2 odd vertices in each of two components has 4 odd vertices total, and no single trail can cover both components connectivity is required.",
    "A loop contributes 2 to a vertex's degree, so forgetting loops can produce a wrong odd-vertex count and a wrong conclusion about trail existence.",
    "The parity argument: each intermediate visit uses 2 edges (one in, one out), so intermediate vertices are even; the start and end each have one unmatched edge, so they are odd.",
    "A graph with exactly 0 odd vertices has an Euler trail that is closed (a circuit); a graph with exactly 2 odd vertices has an Euler trail that is open.",
    "The 'exactly two' condition is for the open case; the general statement is '0 or 2 odd vertices' because the closed case (0 odd) is also a trail.",
    "The mail-carrier problem is an Euler trail problem: the carrier starts at the post office and ends at home, and the two odd vertices must be the start and end for a no-repeat route.",
    "The snowplow problem with 4 odd vertices requires backtracking (eulerization); the minimum backtracking is the minimum pairing of the 4 odd vertices.",
    "The Euler trail theorem and the Euler circuit theorem are related: 0 odd vertices gives a circuit, 2 odd vertices gives an open trail, 4+ odd vertices gives neither.",
    "Do not confuse Euler trails (every edge once) with Hamiltonian paths (every vertex once); the two look similar but have very different difficulty levels.",
    "In the house-envelope puzzle, trying to start at the roof peak (even degree) fails; the trail must start at one of the two bottom corners.",
    "The two odd vertices of the house envelope are the bottom-left and bottom-right corners, each of degree 3, and the trail runs between them.",
  ],
};

export default topic;