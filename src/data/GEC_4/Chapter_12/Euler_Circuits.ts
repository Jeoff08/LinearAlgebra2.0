const topic = {
  id: "euler-circuits",
  title: "Euler Circuits",
  summary:
    "An Euler circuit visits every edge of a graph exactly once and returns to the start; Euler's Theorem proves it exists if and only if the graph is connected and every vertex has even degree.",
  details: `
In 1736, Leonhard Euler solved the famous Seven Bridges of Königsberg problem, launching the field of graph theory. Today, Euler circuits are used to plan efficient routes for street sweepers, snowplows, mail carriers, and garbage trucks where every street (edge) must be covered without wasteful backtracking. The question "can I traverse every edge exactly once and return to where I started?" turns out to have a clean, complete answer: yes, exactly when the graph is connected and every vertex has even degree.

The elegance of Euler's Theorem is that it is an if-and-only-if statement. The "only if" direction is a parity argument: every time a route enters and leaves a vertex, it uses two edges, so every vertex must have even degree. The "if" direction is constructive: when all degrees are even, an Euler circuit not only exists but can be found by a simple algorithm (Fleury's) that never gets stuck. The theorem is one of the oldest results in graph theory and remains one of the most useful.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE CORE DEFINITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before stating the theorem, we need to be precise about the objects involved.

1. Trail: A walk in which no edge is repeated. A trail can repeat vertices, but not edges.

2. Circuit: A trail that starts and ends at the same vertex. A circuit is a closed trail.

3. Euler Circuit: A circuit that uses EVERY edge of the graph exactly once and starts and ends at the same vertex. The word "Euler" honors Leonhard Euler, who solved the Königsberg problem in 1736.

4. Euler Path: A trail that uses every edge exactly once but does NOT necessarily return to the starting vertex. (An Euler path that happens to be closed is an Euler circuit.)

5. Connected Graph: A graph in which there is a path between every pair of vertices. For Euler circuit purposes, we require the graph to be connected after deleting isolated vertices (vertices of degree 0), since isolated vertices are irrelevant to edge traversal.

6. Degree of a Vertex: The number of edges incident to the vertex. A loop (an edge from a vertex to itself) contributes 2 to the degree.

The distinction between a trail and a path is worth understanding: a path cannot repeat vertices, but a trail can. An Euler circuit is a trail, not a path it may revisit vertices many times (indeed, it must revisit the starting vertex at the end, and may revisit intermediate vertices). The only thing that cannot repeat is an edge.

The distinction between an Euler circuit and an Euler path is also worth understanding. An Euler path exists under weaker conditions: a connected graph has an Euler path if and only if it has exactly 0 or 2 odd-degree vertices. If it has 0 odd-degree vertices, the Euler path is actually an Euler circuit (start anywhere). If it has exactly 2 odd-degree vertices, the Euler path must start at one odd-degree vertex and end at the other. This is the "Euler Path Theorem," and it is the natural companion to the Euler Circuit Theorem.

The degree-parity condition is the heart of the theorem. Every time a trail enters a vertex and later leaves it, it uses two edges one in, one out. So the edges used at a vertex come in pairs, except possibly at the start and end of the trail. For a circuit, the start and end are the same vertex, so the pairing is complete at every vertex, and every degree must be even. For a path, the start and end are different vertices, so exactly two vertices can have odd degree (the start and the end), and all others must be even.

Worked Example 1 (A simple Euler circuit):
Consider a triangle (3 vertices A, B, C, edges AB, BC, CA). Does it have an Euler circuit?
- Degrees: deg(A) = 2, deg(B) = 2, deg(C) = 2. All even.
- Connected: yes.
- The triangle itself, traversed as A → B → C → A, uses all three edges exactly once and returns to A.
- Conclusion: the triangle has an Euler circuit.

The example is the simplest possible Euler circuit. Every vertex has degree 2, and the cycle itself is the circuit. The example is worth studying because it shows that a single cycle is always an Euler circuit, and because it confirms the theorem in the simplest case.

Worked Example 2 (A square with a diagonal):
Consider a square A-B-C-D-A with an extra diagonal AC. Does it have an Euler circuit?
- Degrees: deg(A) = 3 (AB, AD, AC), deg(B) = 2 (AB, BC), deg(C) = 3 (BC, CD, CA), deg(D) = 2 (CD, DA).
- A and C have odd degree (3), so there are 2 odd-degree vertices.
- By the theorem, an Euler circuit is IMPOSSIBLE.
- (An Euler path does exist: it must start at one odd vertex and end at the other, e.g., A → B → C → D → A → C.)

The example shows the theorem in action for a graph with exactly two odd-degree vertices. There is no Euler circuit, but there is an Euler path. The example is worth studying because it shows the boundary case two odd vertices is exactly the threshold where circuits fail but paths succeed.

Worked Example 3 (Disconnected graph):
Consider two disjoint triangles (6 vertices, 6 edges, all degrees 2).
- All degrees are even, but the graph is DISCONNECTED.
- An Euler circuit must traverse every edge in one continuous circuit, so it cannot "jump" between components.
- Conclusion: NO Euler circuit, despite all degrees being even.

The example shows that connectivity is essential and cannot be dropped. The theorem requires both conditions: connected AND all even degrees. The example is worth studying because it shows why connectivity is a separate hypothesis, and because the parity condition alone is not sufficient.

Worked Example 4 (An isolated vertex):
Consider a triangle A-B-C-A plus an isolated vertex D (degree 0).
- The triangle has an Euler circuit; the isolated vertex is irrelevant.
- Standard convention: we consider the graph "connected" if the nontrivial component (the part with edges) is connected. Isolated vertices are ignored.
- Conclusion: the graph has an Euler circuit on the triangle, with D untouched.

The example shows the convention about isolated vertices. The theorem is usually stated for connected graphs, but for Euler circuits we only need the edges to be in one connected component. The example is worth studying because it shows the precise hypothesis, and because isolated vertices are a common source of confusion.

Worked Example 5 (K₃, K₅, K₇):
Complete graphs K_n have every vertex adjacent to every other vertex, so every vertex has degree n − 1.
- K₃: degree 2 (even) → Euler circuit exists.
- K₅: degree 4 (even) → Euler circuit exists.
- K₇: degree 6 (even) → Euler circuit exists.
- K₄: degree 3 (odd) → no Euler circuit.
- K₆: degree 5 (odd) → no Euler circuit.

The example shows the parity pattern for complete graphs: K_n has an Euler circuit if and only if n is odd. The example is worth studying because it gives a clean infinite family of examples, and because the parity of n − 1 is the key.

Worked Example 6 (Counting edges as a consistency check):
A graph has 5 vertices with degrees 4, 4, 4, 4, 4. How many edges does it have?
- Sum of degrees = 5 × 4 = 20.
- By the Handshaking Lemma, the number of edges is half the degree sum: 20/2 = 10.
- If the graph is connected, it has an Euler circuit (all degrees even).

The example shows the Handshaking Lemma as a consistency check on the degree sequence. The lemma says the degree sum is always even, which is a necessary condition for a degree sequence to be realizable. The example is worth studying because the parity of the degree sum is a quick sanity check on any graph.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EULER'S CIRCUIT THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A connected graph has an Euler circuit IF AND ONLY IF every vertex in the graph has an EVEN degree (0 odd-degree vertices).

The theorem is a biconditional, so it has two directions, and both are worth understanding.

(⇒) If the graph has an Euler circuit, then every vertex has even degree.
Proof: Walk around the Euler circuit. Every time the circuit passes through a vertex, it enters via one edge and leaves via another using 2 edges per visit. At the starting/ending vertex, it leaves at the start and returns at the end also using 2 edges per visit (or an even number, if the circuit returns to the start multiple times). Since every edge is used exactly once, the edges at each vertex are partitioned into in-out pairs, so the degree is even.

(⇐) If every vertex has even degree and the graph is connected, then an Euler circuit exists.
Proof sketch: Start at any vertex and walk, never repeating an edge, until you are forced to stop. You cannot get stuck anywhere except the start, because every time you enter a vertex, at least one unused edge remains to leave (since the degree is even and you have used an odd number of edges to enter). This produces a closed circuit. If the circuit uses all edges, you are done. If not, there is a vertex on the circuit with unused edges; start a new walk from that vertex using only unused edges, producing a second circuit. Splice the second circuit into the first at the shared vertex. Repeat until all edges are used. The result is an Euler circuit.

The parity argument is the "only if" direction, and it is a counting argument rather than a constructive one. It does not tell you how to find an Euler circuit it only tells you that odd-degree vertices are a fatal obstruction. The constructive direction is the "if" direction, and it is what Fleury's Algorithm (Section 3) makes algorithmic.

The theorem is worth understanding as a characterization. It does not just say "even degrees help" it says they are exactly the right condition. A connected graph has an Euler circuit if and only if all degrees are even. Nothing more is needed, and nothing less will do.

Worked Example 7 (All even degrees, connected):
Consider a graph with vertices {1, 2, 3, 4} and edges {1,2}, {2,3}, {3,4}, {4,1}, {1,3}, {2,4} (the complete graph K₄ minus nothing wait, K₄ has 6 edges, and this has 6 edges, so it's K₄).
- K₄ has every vertex of degree 3 (odd).
- By the theorem, NO Euler circuit.

The example is a quick check on K₄. The degree of every vertex is 3, which is odd, so the theorem immediately rules out an Euler circuit. The example is worth studying because K₄ is the smallest complete graph without an Euler circuit.

Worked Example 8 (Exactly two odd degrees):
Consider a graph with vertices {1, 2, 3, 4} and edges {1,2}, {2,3}, {3,4}, {4,1}, {1,3} (a square with one diagonal).
- Degrees: deg(1) = 3, deg(2) = 2, deg(3) = 3, deg(4) = 2.
- Exactly two vertices (1 and 3) have odd degree.
- The theorem says no Euler circuit, but an Euler path exists from 1 to 3 (or from 3 to 1).
- Example Euler path: 2 → 1 → 3 → 4 → 2? No, that doesn't use all edges. Try: 1 → 2 → 3 → 1 → 4 → 3. Edges used: {1,2}, {2,3}, {1,3}, {1,4}, {4,3}. That's all 5 edges. Start at 1, end at 3. ✓

The example shows the Euler path case. Two odd-degree vertices means no circuit, but a path exists between the two odd vertices. The example is worth studying because it shows the natural extension of the theorem, and because the path is not obvious from the drawing.

Worked Example 9 (More than two odd degrees):
Consider a graph with vertices {1, 2, 3, 4} and edges {1,2}, {1,3}, {1,4} (a star with center 1).
- Degrees: deg(1) = 3, deg(2) = 1, deg(3) = 1, deg(4) = 1.
- Four odd-degree vertices.
- Neither an Euler circuit nor an Euler path exists.
- To see why: an Euler path can have at most two odd vertices (the start and the end), but this graph has four.

The example shows the case where even an Euler path fails. The star has too many odd-degree vertices, so no trail can cover all edges exactly once. The example is worth studying because it shows the threshold: 0 odd vertices → circuit; 2 odd vertices → path; 4 or more odd vertices → neither.

Worked Example 10 (A graph with a bridge):
Consider a graph with vertices {1, 2, 3, 4} and edges {1,2}, {2,3}, {3,4}, {4,2}, {2,4}   wait, that repeats an edge. Let me use: {1,2}, {2,3}, {3,4}, {4,1}, plus a pendant edge {1,5} where vertex 5 has degree 1.
- Degrees: deg(1) = 3, deg(2) = 2, deg(3) = 2, deg(4) = 2, deg(5) = 1.
- Two odd-degree vertices (1 and 5), so no Euler circuit.
- The edge {1,5} is a bridge removing it disconnects vertex 5.
- An Euler path would need to start at 1 or 5 and end at the other, but the bridge must be traversed, and after crossing it to 5, there's no way back (since 5 has degree 1).

The example shows a bridge in the context of Euler paths. A bridge is an edge whose removal disconnects the graph, and it is the reason Fleury's Algorithm avoids bridges until forced. The example is worth studying because it previews the bridge rule in Fleury's Algorithm.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FLEURY'S ALGORITHM (FINDING AN EULER CIRCUIT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When all vertices have even degree, Fleury's Algorithm guarantees you will find an Euler circuit without getting trapped:

Step 1: Start at any vertex.
Step 2: Choose any available edge leaving your current vertex, following one golden rule:
  "DO NOT CROSS A BRIDGE (an edge whose removal disconnects the remaining unused graph) unless you have NO OTHER CHOICE."
Step 3: Erase (mark as used) each edge as you traverse it, and delete any isolated vertices left behind.
Step 4: Continue until all edges are used and you return to the starting vertex.

Fleury's Algorithm is worth understanding as a "greedy with a safety rule" algorithm. The greedy part is: take any available edge. The safety rule is: never take a bridge unless you have to, because crossing a bridge strands the unused edges on the other side. The algorithm is guaranteed to work because, in a graph where every vertex has even degree, at most one edge incident to your current vertex can be a bridge in the remaining graph so there is always a non-bridge edge to take, unless the bridge is the only edge left.

The bridge rule is the subtle part. A bridge in the remaining graph is an edge whose removal would disconnect the unused edges into two or more components. If you cross such an edge, you leave some unused edges behind with no way to return to them (since the bridge is now used). The rule says: avoid crossing bridges until the only remaining choice is a bridge which can only happen at the very end, when the bridge is the last edge and crossing it completes the circuit.

Worked Example 11 (Fleury's Algorithm on a square):
Consider a square A-B-C-D-A.
- All degrees are 2 (even), so an Euler circuit exists.
- Start at A. Available edges: AB, AD. Neither is a bridge in the remaining graph (the square minus any single edge is still connected). Take AB.
- At B. Available edges: BC. (BA is used.) Take BC.
- At C. Available edges: CD. Take CD.
- At D. Available edges: DA. Take DA.
- Back at A. All edges used. Circuit: A → B → C → D → A. ✓

The example shows Fleury's Algorithm on the simplest graph. No bridge decisions are needed because the square has no bridges. The example is worth studying because it shows the basic mechanics of the algorithm erasing edges and moving to the next vertex.

Worked Example 12 (Fleury's Algorithm with a bridge decision):
Consider a graph with vertices {1, 2, 3, 4} and edges {1,2}, {2,3}, {3,1} (triangle 1-2-3) plus edges {1,4}, {4,3} (a second path from 1 to 3 through 4). All degrees: deg(1) = 3, deg(2) = 2, deg(3) = 3, deg(4) = 2. Wait, that's two odd vertices, so no Euler circuit. Let me fix: add edge {1,4} twice? No. Let me use a different graph.
Better example: vertices {1, 2, 3, 4, 5}, edges forming two triangles sharing a vertex: triangle 1-2-3 and triangle 1-4-5. Degrees: deg(1) = 4, deg(2) = deg(3) = deg(4) = deg(5) = 2. All even, connected. Euler circuit exists.
- Start at 1. Available edges: {1,2}, {1,3}, {1,4}, {1,5}.
- Are any of these bridges? Removing {1,2} leaves {1,3} connecting 1 to triangle 1-4-5, and 2 connects to 3 via {2,3}. The graph minus {1,2} is still connected (1-3-2 and 1-4-5). So {1,2} is not a bridge.
- Take {1,2}. At 2, only edge is {2,3}. Take it. At 3, only edge is {1,3}. Take it. Back at 1.
- Now at 1 with unused edges {1,4}, {1,5}. Neither is a bridge (removing either leaves the other). Take {1,4}. At 4, only edge is {4,5}. Take it. At 5, only edge is {1,5}. Take it. Back at 1.
- All edges used. Circuit: 1 → 2 → 3 → 1 → 4 → 5 → 1. ✓

The example shows a graph with two triangles sharing a vertex, and the algorithm traverses one triangle, returns to the shared vertex, then traverses the other. No bridge decisions were forced because the shared vertex provides multiple routes. The example is worth studying because it shows how the algorithm handles a graph that is "two cycles glued at a vertex."

Worked Example 13 (Fleury's Algorithm where a bridge must be avoided):
Consider a graph with vertices {1, 2, 3, 4} and edges {1,2}, {2,3}, {3,1} (triangle) plus edges {1,4}, {4,3} (a path 1-4-3). Degrees: deg(1) = 3, deg(2) = 2, deg(3) = 3, deg(4) = 2. Two odd vertices, so no Euler circuit. But an Euler path exists from 1 to 3. Let's trace Fleury's for the path:
- Start at 1 (odd). Available: {1,2}, {1,3}, {1,4}.
- Is {1,2} a bridge in the remaining graph? Remove {1,2}: the graph still has {1,3}, {2,3}, {1,4}, {4,3}, which connects 1-3-2 and 1-4-3. Connected. Not a bridge.
- Is {1,4} a bridge? Remove {1,4}: remaining edges {1,2}, {2,3}, {1,3}, {4,3}. Vertex 4 is now connected only via {4,3}, so the graph is still connected. Not a bridge.
- Is {1,3} a bridge? Remove {1,3}: remaining edges {1,2}, {2,3}, {1,4}, {4,3}. 1 connects to 2 and 4; 2 connects to 3; 4 connects to 3. Connected. Not a bridge.
- Take {1,2}. At 2, only edge {2,3}. Take it. At 3, available: {1,3} and {4,3}.
- Is {4,3} a bridge? Remove {4,3}: remaining edges {1,3}, {1,4}. Vertex 4 is connected only via {1,4}. Still connected. Not a bridge.
- Is {1,3} a bridge? Remove {1,3}: remaining edge {1,4}. Vertex 4 is connected to 1, but 3 is isolated. Disconnected! So {1,3} IS a bridge.
- Rule: avoid the bridge {1,3} if another edge is available. Take {4,3} instead.
- At 4, only edge {1,4}. Take it. At 1, only edge {1,3} remains. Take it. At 3, done.
- Path: 1 → 2 → 3 → 4 → 1 → 3. ✓

The example shows the bridge rule in action: the algorithm avoids the bridge {1,3} until it has no choice, and the resulting path is valid. The example is worth studying because it shows exactly why the bridge rule matters taking {1,3} early would have stranded the edges {1,4} and {4,3}.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE SEVEN BRIDGES OF KÖNIGSBERG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Seven Bridges of Königsberg is the historical problem that launched graph theory. The city of Königsberg (now Kaliningrad) had a river with two islands, and seven bridges connected the land masses. The question was: can you walk through the city crossing each bridge exactly once?

Euler's answer was no, and the reason is the parity theorem. The graph of Königsberg has four land masses (vertices) with bridge counts: 3, 3, 3, and 5. All four vertices have odd degree, so there is no Euler circuit (and no Euler path either, since there are four odd vertices). The problem is impossible.

The historical significance is worth emphasizing because it shows how a recreational puzzle became a foundational result. Euler's insight was to abstract the problem into a graph to see that the geography is irrelevant and only the connections matter. That abstraction is the birth of graph theory.

Worked Example 14 (The Königsberg graph):
The four land masses have degrees 3, 3, 3, and 5.
- All four are odd.
- By the theorem, no Euler circuit exists (too many odd vertices).
- By the Euler Path Theorem, no Euler path exists either (more than 2 odd vertices).
- Conclusion: the Seven Bridges walk is impossible.

The example is the canonical historical application. The degree sequence (3, 3, 3, 5) has four odd numbers, which rules out both circuits and paths. The example is worth studying because it is the origin of the subject, and because it shows the theorem's power in a concrete case.

Worked Example 15 (A modified Königsberg):
Suppose a city has four land masses with degrees 2, 2, 2, 2 (all even) and is connected. Does it have an Euler circuit?
- Yes, by the theorem.
- The city could be traversed in a single walk crossing every bridge exactly once and returning to the start.

The example shows the positive case that Königsberg failed to satisfy. The contrast is instructive: the same kind of problem, with different bridge counts, has a completely different answer. The example is worth studying because it shows the theorem's predictive power.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. EULER CIRCUITS IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Euler circuits are not just a historical curiosity they model a wide range of real-world routing problems.

• Street sweeping and snowplowing: A city wants to sweep or plow every street exactly once and return to the depot. The streets form edges, the intersections form vertices, and the question is whether the graph has an Euler circuit. If some intersections have odd degree, the route must repeat some streets, which is the "route inspection" or "Chinese postman" problem.

• Mail delivery: A mail carrier must walk every block in a route. The same graph model applies, and the same parity condition determines whether the route is possible without repeating blocks.

• Garbage collection: A garbage truck must visit every street in a neighborhood. The parity of the intersections determines whether a no-repeat route exists.

• Network traversal: In computer networks, an Euler circuit corresponds to a route that traverses every link exactly once, which is useful for network testing and for certain broadcast protocols.

• DNA sequencing: The "de Bruijn graph" approach to genome assembly uses Euler paths the goal is to find a path through the graph that uses every edge once, reconstructing the sequence. This is one of the most important modern applications of Euler's theorem.

The generality of the Euler circuit problem is worth emphasizing because it explains why the topic matters. The same theorem that solved Königsberg in 1736 is used today in bioinformatics, logistics, and network analysis. The mathematics does not change with the application the edges are streets, links, or DNA fragments, and the parity condition is the same.

Worked Example 16 (Street sweeper):
A small neighborhood has 6 intersections and 8 streets, and every intersection has even degree. Is a no-repeat route possible?
- The graph is connected (assumed for a neighborhood).
- All degrees are even (given).
- By the theorem, an Euler circuit exists, so a no-repeat route is possible.
- The route starts and ends at the same intersection and covers every street exactly once.

The example shows the street-sweeper application. The parity condition is the feasibility test, and the Euler circuit is the route. The example is worth studying because it shows the theorem as a practical decision tool.

Worked Example 17 (Chinese postman problem):
A neighborhood has 6 intersections and 9 streets, and two intersections have odd degree. Is a no-repeat route possible?
- Two odd-degree vertices → no Euler circuit.
- A route that covers every street at least once must repeat at least one street (the one connecting the two odd vertices, traversed twice).
- The Chinese postman problem asks for the shortest such route, and the answer involves duplicating the edges on a shortest path between the odd vertices.

The example shows the extension of the Euler problem to the case where a no-repeat route is impossible. The Chinese postman problem is the optimization version: minimize repeated edges. The example is worth studying because it shows how the theorem's "no" answer leads to a more complex optimization problem.

Worked Example 18 (DNA sequencing):
A de Bruijn graph for a DNA sequence has vertices representing (k−1)-mers and edges representing k-mers. An Euler path through the graph reconstructs the original sequence.
- The graph is constructed so that every k-mer appears exactly once as an edge.
- An Euler path traverses every edge once, which means every k-mer is used once.
- The theorem's parity condition determines whether such a path exists (which it does by construction, with appropriate start and end vertices).

The example shows the bioinformatics application. The Euler path is the reconstruction, and the theorem guarantees existence. The example is worth studying because it shows the theorem at the heart of a modern algorithm.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from forgetting one of the two conditions or from confusing circuits with paths.

• Checking only the parity of the degrees and forgetting connectivity. A disconnected graph with all even degrees has no Euler circuit (the two-triangles example). Both conditions are required.

• Checking only connectivity and forgetting the parity. A connected graph with odd-degree vertices has no Euler circuit (K₄). The parity condition is the one that usually fails.

• Confusing an Euler circuit with an Euler path. A circuit starts and ends at the same vertex; a path does not. A graph with exactly two odd-degree vertices has an Euler path but not an Euler circuit.

• Forgetting the "exactly once" requirement. An Euler circuit uses every edge exactly once not at least once, and not more than once. A route that repeats edges is not an Euler circuit.

• Confusing edges with vertices. An Euler circuit traverses every EDGE exactly once; it may revisit vertices many times. (A Hamiltonian circuit, by contrast, visits every VERTEX exactly once a different and much harder problem.)

• Counting a loop as one edge instead of two degrees. A loop contributes 2 to the degree of its vertex. Forgetting this can produce a wrong parity count.

• Assuming a graph with all even degrees is automatically connected. The parity condition is necessary but not sufficient without connectivity. Always check both.

• Confusing "no Euler circuit" with "no route at all." A graph with two odd vertices has an Euler path, which is a valid route just not a circuit. The distinction matters for applications.

• Applying the theorem to a directed graph without modification. For directed graphs, the condition is that every vertex has equal in-degree and out-degree (and the graph is strongly connected on its edges). The undirected theorem does not apply directly.

• Forgetting that isolated vertices are irrelevant. A graph with edges in one connected component plus isolated vertices still has an Euler circuit on the edge-containing component. The theorem is usually stated for connected graphs, but isolated vertices are conventionally ignored.

Every one of these errors disappears if both conditions (connectivity AND all even degrees) are checked explicitly, and if the distinction between circuits and paths is kept clear.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• An Euler circuit traverses every edge exactly once and returns to the starting vertex. It may revisit vertices many times; only edges cannot repeat.

• Euler's Circuit Theorem: A connected graph has an Euler circuit if and only if ALL vertices have even degree.

• The "only if" direction is a parity argument: each visit to a vertex uses an even number of edges (one in, one out), so odd-degree vertices are impossible in an Euler circuit.

• The "if" direction is constructive: when all degrees are even, an Euler circuit can be found by Fleury's Algorithm or by Hierholzer's Algorithm.

• A connected graph has an Euler path (not necessarily a circuit) if and only if it has exactly 0 or 2 odd-degree vertices. If 0 odd vertices, the path is a circuit; if 2, the path starts at one odd vertex and ends at the other.

• Fleury's Algorithm builds an Euler circuit by avoiding bridges in the remaining graph whenever another edge is available. The bridge rule prevents stranding unused edges.

• The Seven Bridges of Königsberg is the historical problem that motivated the theorem. The graph has four odd-degree vertices, so no Euler circuit (and no Euler path) exists.

• Connectivity is essential: a disconnected graph with all even degrees has no Euler circuit, because the circuit cannot jump between components.

• Isolated vertices are irrelevant: a graph with edges in one connected component plus isolated vertices still has an Euler circuit on the edge-containing component.

• Complete graphs K_n have an Euler circuit if and only if n is odd (since every vertex has degree n − 1, which is even exactly when n is odd).

• The Handshaking Lemma (degree sum equals twice the edge count) is a useful consistency check: the degree sum must be even, and the number of edges is half the degree sum.

• The theorem has modern applications in street sweeping, mail delivery, garbage collection, network testing, and DNA sequencing (de Bruijn graphs).

• The Chinese postman problem extends the Euler circuit problem to graphs with odd-degree vertices, asking for the shortest route that covers every edge at least once (allowing repeats).

• Do not confuse Euler circuits (every EDGE once) with Hamiltonian circuits (every VERTEX once). The two problems look similar but have very different difficulty levels.
`,
  examples: [
    "Any cycle graph C_n has all vertices of degree 2 (even), so it is itself an Euler circuit.",
    "K_3, K_5, and K_7 all have even vertex degrees (2, 4, 6) and therefore possess Euler circuits.",
    "K_4 and K_6 have odd vertex degrees (3 and 5) and cannot have Euler circuits.",
    "The Seven Bridges of Königsberg graph had 4 vertices with degrees 3, 3, 3, and 5 so no Euler circuit existed.",
    "A street sweeper can cover every street once and return to the depot without repeating streets only if every intersection has an even number of street ends.",
    "A square with one diagonal has two odd-degree vertices (degree 3 each) and no Euler circuit, but it does have an Euler path between the two odd vertices.",
    "Two disjoint triangles have all even degrees but are disconnected, so they have no Euler circuit connectivity is essential.",
    "A triangle plus an isolated vertex has an Euler circuit on the triangle; the isolated vertex is irrelevant to edge traversal.",
    "A connected graph with exactly 2 odd-degree vertices has an Euler path but not an Euler circuit; the path must start at one odd vertex and end at the other.",
    "A star K_{1,4} has four odd-degree vertices (degree 1 each) and no Euler path at all.",
    "A graph with exactly 0 odd-degree vertices has an Euler circuit; with exactly 2, an Euler path; with 4 or more, neither.",
    "A loop contributes 2 to a vertex's degree, so forgetting loops can produce a wrong parity count.",
    "Fleury's Algorithm avoids bridges in the remaining graph, because crossing a bridge early strands the unused edges on the other side.",
    "In Fleury's Algorithm on a square A-B-C-D-A, the circuit is A → B → C → D → A, and no bridge decisions are needed.",
    "The Handshaking Lemma: the degree sum is always even, and the edge count is half the degree sum. A degree sequence summing to an odd number is impossible.",
    "In a de Bruijn graph for DNA sequencing, an Euler path reconstructs the original sequence because every k-mer appears as an edge exactly once.",
    "The Chinese postman problem asks for the shortest route covering every edge at least once; it reduces to duplicating the edges on a shortest path between odd-degree vertices.",
    "For directed graphs, the Euler circuit condition is equal in-degree and out-degree at every vertex, together with strong connectivity the undirected theorem does not apply directly.",
    "A connected graph with all even degrees has an Euler circuit starting from ANY vertex, not just a specially chosen one.",
    "K_5 has every vertex of degree 4, so it has an Euler circuit; K_4 has every vertex of degree 3, so it does not.",
    "The two-triangles graph and the hexagon both have all even degrees, but only the hexagon is connected and has an Euler circuit.",
    "An Euler circuit may revisit vertices many times; only edges are restricted to exactly once. A Hamiltonian circuit, by contrast, visits every vertex exactly once.",
    "The Seven Bridges of Königsberg had four odd-degree vertices, which rules out both an Euler circuit and an Euler path more than two odd vertices is fatal for both.",
    "Fleury's Algorithm is guaranteed to work because in an all-even graph, at most one edge at the current vertex can be a bridge in the remaining graph, so a non-bridge is always available unless the bridge is the last edge.",
    "A connected graph with 0 odd vertices has an Euler circuit; the theorem is an if-and-only-if, so even degrees and connectivity are exactly the right conditions nothing more is needed.",
  ],
};

export default topic;