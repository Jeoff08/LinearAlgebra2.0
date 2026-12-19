const topic = {
  id: "graph-structures",
  title: "Graph Structures",
  summary:
    "Special graph families complete graphs, bipartite graphs, cycles, regular graphs, weighted graphs, and directed graphs capture common network architectures.",
  details: `
Beyond basic vertices and edges, mathematicians classify graphs into important structural families based on how their edges are arranged, weighted, or oriented. These families are not arbitrary each one captures a pattern that appears repeatedly in real networks, and each one has its own counting formulas, existence theorems, and algorithmic properties. Recognizing which family a graph belongs to is often the first step toward analyzing it, because the family's theorems then apply immediately.

The families in this topic are the vocabulary of structural graph theory. A round-robin tournament is a complete graph. A job-matching problem is a bipartite graph. A city's road network is a weighted directed graph. A molecular ring is a cycle. An electrical circuit is a planar graph (usually). The formulas in this topic n(n−1)/2 for complete graphs, mn for complete bipartite graphs, and the degree formulas for regular graphs are the arithmetic of these structures, and they are used constantly in later topics (Euler circuits, isomorphism, coloring, and planarity).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. COMPLETE GRAPHS (K_n) AND REGULAR GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Regular Graph: A graph in which every vertex has the exact same degree k (called k-regular). A 3-regular graph is also called a cubic graph.

• Complete Graph (K_n): A simple graph with n vertices in which EVERY pair of distinct vertices is connected by an edge.
  - Every vertex in K_n has degree n − 1 (adjacent to every other vertex).
  - Number of edges in K_n:
    E = n(n − 1) / 2
  - K_n is (n − 1)-regular.
  - K_n is planar if and only if n ≤ 4.

The complete graph is worth understanding as the densest possible simple graph on n vertices. No more edges can be added without creating a loop or a multiple edge. The formula n(n−1)/2 comes from counting pairs: there are n choices for the first endpoint and n−1 for the second, giving n(n−1) ordered pairs, and dividing by 2 because each edge is counted twice (once from each endpoint). The formula is the simplest application of the counting principle in graph theory.

Regular graphs are worth understanding as the "degree-uniform" family. A k-regular graph has every vertex of degree k, which means the degree sequence is (k, k, ..., k). The Handshaking Lemma then gives nk = 2E, so E = nk/2. This formula is a quick way to count edges in a regular graph, and it also gives a necessary condition: nk must be even. If nk is odd, no k-regular graph on n vertices can exist. For example, a 3-regular graph on 5 vertices would have nk = 15, which is odd, so it is impossible (by the Parity Theorem).

The complete graph K_n is the extreme case of a regular graph: it is (n−1)-regular, and its edge count n(n−1)/2 is the maximum possible for a simple graph. The family K₃, K₄, K₅, ... is the standard testing ground for graph-theoretic statements, because the complete graphs are the simplest infinite family with a clean formula.

Worked Example 1 (Edge count of K₆):
How many edges are in K₆ (a complete graph on 6 vertices)?
- Use E = n(n − 1)/2 with n = 6: E = 6(5)/2 = 30/2 = 15 edges.
- Each vertex has degree 5 (adjacent to the other 5 vertices).
- Check: degree sum = 6 × 5 = 30 = 2 × 15. ✓

The example is the standard complete-graph computation. The edge count is 15, and the degree check confirms the Handshaking Lemma. The example is worth studying because it exercises the formula and because the degree check is a useful habit.

Worked Example 2 (Edge count of K₁₀):
How many edges are in K₁₀?
- E = 10(9)/2 = 90/2 = 45 edges.
- Each vertex has degree 9.
- Check: degree sum = 10 × 9 = 90 = 2 × 45. ✓

The example extends the computation to a larger complete graph. The formula scales quadratically, so K₁₀ has 45 edges three times as many as K₆. The example is worth studying because the quadratic growth is important in algorithmic analysis (dense graphs have many edges), and because the arithmetic is easy to verify.

Worked Example 3 (Regular graph edge count):
A 4-regular graph has 8 vertices. How many edges does it have?
- Degree sum = 8 × 4 = 32.
- Edges = 32/2 = 16.
- Check: nk = 32 is even, so the graph is possible. ✓

The example shows the regular-graph formula E = nk/2. The computation is the same as the Handshaking Lemma, with the degree sum replaced by nk. The example is worth studying because regular graphs are common (cycles are 2-regular, K_n is (n−1)-regular), and because the parity check (nk even) is a necessary condition.

Worked Example 4 (Impossible regular graph):
Can a 3-regular graph have 5 vertices?
- Degree sum = 5 × 3 = 15, which is odd.
- By the Handshaking Lemma, the degree sum must be even, so no such graph exists.
- Conclusion: a 3-regular graph on 5 vertices is impossible.

The example shows the parity obstruction for regular graphs. The product nk must be even, and 5 × 3 = 15 is odd, so the graph cannot exist. The example is worth studying because it is the simplest impossible regular graph, and because the parity check is the first thing to try.

Worked Example 5 (K₄ is planar, K₅ is not):
- K₄ has 4 vertices and 6 edges. It can be drawn as a triangle with a center point connected to the three corners no edges cross.
- K₅ has 5 vertices and 10 edges. It cannot be drawn on a flat plane without at least one edge crossing.
- Conclusion: K₄ is planar; K₅ is non-planar.

The example shows the planarity threshold for complete graphs. K₄ is the largest planar complete graph, and K₅ is the smallest non-planar one. The example is worth studying because it is the standard example of non-planarity, and because it motivates the planarity topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CYCLE GRAPHS (C_n) AND BIPARTITE GRAPHS (K_{m,n})
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Cycle Graph (C_n): A single closed loop of n vertices and n edges (n ≥ 3). Every vertex has degree 2. The cycle C_n is 2-regular.

• Bipartite Graph: A graph whose vertices can be split into two disjoint sets U and V such that every edge connects a vertex in U to a vertex in V (no edges within U or within V). Equivalently, a graph is bipartite if and only if it contains no odd cycle as a subgraph.

• Complete Bipartite Graph (K_{m,n}): A bipartite graph where every vertex in set U (size m) is connected to every vertex in set V (size n).
  - Total vertices: m + n
  - Total edges: m × n
  - Every vertex in U has degree n; every vertex in V has degree m.

The cycle graph is worth understanding as the simplest connected 2-regular graph. Every vertex has exactly two neighbors, so the graph is a single loop. The cycle C_n has n edges and n vertices, which is the minimum number of edges for a connected graph on n vertices. Cycle graphs are the building blocks of many other structures (a graph is a "cactus" if every edge is in at most one cycle, and a "cycle space" is spanned by cycles).

Bipartite graphs are worth understanding as the "two-colorable" family. A graph is bipartite if and only if its vertices can be 2-colored so that every edge connects different colors. This is equivalent to having no odd cycle, which is a fundamental characterization (proved by the "walk around an odd cycle" argument). Bipartite graphs are the natural model for matching problems: job applicants on one side, positions on the other; students on one side, schools on the other; hosts on one side, guests on the other.

The complete bipartite graph K_{m,n} is the densest bipartite graph with parts of sizes m and n. Every vertex in U is connected to every vertex in V, so the edge count is exactly mn. The degree pattern is asymmetric: U-vertices have degree n, V-vertices have degree m. K_{m,n} is regular if and only if m = n. The special case K_{n,n} is n-regular with 2n vertices and n² edges.

Worked Example 6 (Cycle graph C₅):
The cycle C₅ has 5 vertices and 5 edges, and every vertex has degree 2.
- Degree sum = 5 × 2 = 10 = 2 × 5. ✓
- C₅ is 2-regular.
- C₅ is not bipartite (it is an odd cycle, length 5).

The example shows a cycle graph and its basic properties. The degree is 2 everywhere, the edge count equals the vertex count, and the odd length makes it non-bipartite. The example is worth studying because C₅ is the smallest odd cycle and the standard counterexample to bipartiteness.

Worked Example 7 (Cycle graph C₆):
The cycle C₆ has 6 vertices and 6 edges, and every vertex has degree 2.
- Degree sum = 6 × 2 = 12 = 2 × 6. ✓
- C₆ is 2-regular.
- C₆ is bipartite (it is an even cycle, length 6): color vertices alternately black and white around the cycle.

The example shows an even cycle and its bipartiteness. The alternating coloring around the cycle is the explicit bipartition. The example is worth studying because it contrasts with C₅: the parity of the cycle length determines bipartiteness.

Worked Example 8 (Complete bipartite graph K_{3,4}):
How many vertices and edges are in K_{3,4}?
• Vertices = 3 + 4 = 7.
• Edges = 3 × 4 = 12.
• Degrees: the 3 vertices in the size-3 part have degree 4 each; the 4 vertices in the size-4 part have degree 3 each.
• Degree sum = 3 × 4 + 4 × 3 = 12 + 12 = 24 = 2 × 12. ✓

The example is the standard complete-bipartite computation. The edge count is the product of the part sizes, and the degree pattern is asymmetric. The example is worth studying because it exercises the formula and because the degree check confirms the count.

Worked Example 9 (K_{3,3} and the utilities puzzle):
K_{3,3} has 6 vertices (3 in each part) and 9 edges (3 × 3).
- Every vertex has degree 3, so K_{3,3} is 3-regular.
- K_{3,3} is the "three utilities, three houses" puzzle: connect each house to each utility without crossing lines.
- K_{3,3} is non-planar (Kuratowski's theorem: a graph is planar if and only if it contains no subdivision of K₅ or K_{3,3}).
- Conclusion: the utilities puzzle is impossible on a flat plane.

The example shows K_{3,3} as the canonical non-planar bipartite graph. The graph is 3-regular, bipartite, and non-planar, which makes it a key example in planarity theory. The example is worth studying because it is the second of the two forbidden subgraphs in Kuratowski's theorem, and because the utilities puzzle is a classic recreational problem.

Worked Example 10 (Bipartite graph recognition):
Is the path P₄ bipartite?
- P₄ has vertices 1-2-3-4 with edges 12, 23, 34.
- Color 1 black, 2 white, 3 black, 4 white. Every edge connects different colors.
- Conclusion: P₄ is bipartite. (In fact, every path is bipartite, because a path has no cycles at all.)

The example shows bipartite recognition on a path. The 2-coloring is explicit, and the check is straightforward. The example is worth studying because paths are bipartite, and because the coloring argument is the standard bipartiteness proof.

Worked Example 11 (Odd cycle obstruction):
Is the triangle C₃ bipartite?
- C₃ has vertices 1, 2, 3 with edges 12, 23, 31.
- Try to color: 1 black, 2 white, 3 black. Edge 31 connects black to black invalid.
- Any 2-coloring fails because the triangle is an odd cycle.
- Conclusion: C₃ is not bipartite.

The example shows the odd-cycle obstruction. The coloring attempt fails, and the failure is structural (odd cycles are exactly the obstruction to bipartiteness). The example is worth studying because it is the smallest non-bipartite graph, and because it shows the coloring argument in action.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WEIGHTED, DIRECTED, AND PLANAR GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Weighted Graph: Each edge is assigned a numerical value (weight) representing distance, cost, time, or capacity. A weighted graph is written (G, w) where w: E → ℝ assigns a weight to each edge.

• Directed Graph (Digraph): Each edge has a specific direction (shown as an arrow), such as one-way streets, web hyperlinks, or food webs. Each vertex has an in-degree (arrows pointing in) and an out-degree (arrows pointing out). The Handshaking Lemma for digraphs states that the sum of in-degrees equals the sum of out-degrees equals the number of edges.

• Planar Graph: A graph that can be drawn on a flat plane with NO edges crossing each other.
  - K₄ is planar, whereas K₅ and K_{3,3} are famously non-planar!
  - Euler's formula for connected planar graphs: V − E + F = 2, where F is the number of faces (including the unbounded outer face).
  - Kuratowski's theorem: a graph is planar if and only if it contains no subdivision of K₅ or K_{3,3}.

Weighted graphs are worth understanding as the "optimization" family. The weights turn a graph into a network with distances or costs, and the classic problems (shortest path, minimum spanning tree, traveling salesman) are all weighted-graph problems. Dijkstra's algorithm, Prim's algorithm, and Kruskal's algorithm all operate on weighted graphs, and the weights are what give the problems their computational content.

Directed graphs are worth understanding as the "asymmetric" family. The edges have a direction, so adjacency is not symmetric: a one-way street from A to B does not imply a street from B to A. The degree splits into in-degree and out-degree, and the Handshaking Lemma becomes two statements: the sum of in-degrees equals the number of edges, and the sum of out-degrees equals the number of edges. Directed graphs model one-way streets, hyperlinks (a link from page A to page B is not symmetric), food webs (who eats whom), and state transitions.

Planar graphs are worth understanding as the "drawable" family. A graph is planar if it can be drawn on a flat sheet without edge crossings. Planarity is a structural property, not a property of a particular drawing a planar graph might be drawn with crossings, but some other drawing exists without them. K₄ is planar (draw it as a triangle with a center point), while K₅ and K_{3,3} are not. Euler's formula V − E + F = 2 is the fundamental counting result for planar graphs, and Kuratowski's theorem is the complete characterization.

Worked Example 12 (Weighted graph shortest path):
Consider a weighted graph with vertices {A, B, C, D} and weighted edges: AB = 2, BC = 3, CD = 1, AD = 6, AC = 5.
- The shortest path from A to D: A → B → C → D has total weight 2 + 3 + 1 = 6. The direct edge AD has weight 6, so both paths have the same weight.
- The shortest path from A to C: A → B → C has weight 5, tied with the direct edge AC.
- Conclusion: the weights determine which path is "best," and the shortest path is not always the one with the fewest edges.

The example shows a weighted graph and a shortest-path computation. The weights change which path is optimal, and the computation is the basis for Dijkstra's algorithm. The example is worth studying because it shows how weights turn a structural problem into an optimization problem.

Worked Example 13 (Directed graph in-degree and out-degree):
Consider a directed graph with vertices {A, B, C} and directed edges A→B, B→C, A→C, C→A.
- In-degrees: A has 1 (from C), B has 1 (from A), C has 2 (from B and A). Sum = 4.
- Out-degrees: A has 2 (to B and C), B has 1 (to C), C has 1 (to A). Sum = 4.
- Number of edges = 4, and both sums equal 4. ✓
- Conclusion: the in-degree sum equals the out-degree sum equals the number of edges.

The example shows the directed version of the Handshaking Lemma. Every directed edge contributes 1 to exactly one in-degree and 1 to exactly one out-degree, so both sums equal the edge count. The example is worth studying because the directed case is different from the undirected case (degrees split into two), and because the check confirms the count.

Worked Example 14 (Euler's formula for planar graphs):
Consider K₄ drawn as a triangle with a center point connected to the three corners.
- Vertices: V = 4.
- Edges: E = 6.
- Faces: the three small triangles inside, plus the unbounded outer face = F = 4.
- Euler's formula: V − E + F = 4 − 6 + 4 = 2. ✓

The example verifies Euler's formula on K₄. The formula V − E + F = 2 is a fundamental counting result for connected planar graphs, and the example is worth studying because it shows the formula in action on the simplest non-trivial planar graph.

Worked Example 15 (Non-planarity of K₅):
K₅ has V = 5 and E = 10. If it were planar, Euler's formula would give F = 2 − V + E = 2 − 5 + 10 = 7 faces.
- In a simple planar graph with V ≥ 3, every face is bounded by at least 3 edges, and every edge borders exactly 2 faces. So 2E ≥ 3F.
- For K₅: 2E = 20, 3F = 21, so 20 ≥ 21 is false.
- Contradiction: K₅ cannot be planar.

The example shows the Euler-formula proof of K₅'s non-planarity. The inequality 2E ≥ 3F is a standard consequence of face-edge incidences, and the contradiction proves non-planarity. The example is worth studying because it shows the formula as a proof tool, not just a counting identity.

Worked Example 16 (Non-planarity of K_{3,3}):
K_{3,3} has V = 6 and E = 9. If it were planar, Euler's formula would give F = 2 − 6 + 9 = 5 faces.
- For bipartite planar graphs, every face is bounded by at least 4 edges (because there are no triangles), so 2E ≥ 4F.
- For K_{3,3}: 2E = 18, 4F = 20, so 18 ≥ 20 is false.
- Contradiction: K_{3,3} cannot be planar.

The example shows the bipartite version of the Euler-formula proof. The bound 2E ≥ 4F is stronger than 2E ≥ 3F because bipartite graphs have no odd cycles (in particular, no triangles). The example is worth studying because K_{3,3} is the other forbidden subgraph in Kuratowski's theorem, and because the proof uses the bipartite structure.

Worked Example 17 (Planar graph with weights road network):
A city's road network has 10 intersections (vertices), 15 roads (edges), and 7 city blocks (faces, including the outer one).
- Euler's formula: V − E + F = 10 − 15 + 7 = 2. ✓
- If each road has a travel time (weight), the network is a weighted planar graph.
- The planarity reflects the fact that the roads can be drawn on a map without crossing (bridges are drawn as separate, non-crossing edges).

The example shows a weighted planar graph in a real-world context. The planarity is a property of the road network, and the weights are travel times. The example is worth studying because it shows all three concepts (weighted, planar, real-world) in one model.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. GRAPH FAMILIES IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph families in this topic model common network architectures across many domains.

• Round-robin tournaments: A round-robin tournament among n teams is modeled by K_n. Every pair of teams plays exactly once, so the number of games is n(n−1)/2. For 8 teams, that is 28 games.

• Job matching: Matching job applicants to positions is a bipartite graph. Applicants form one part, positions form the other, and edges represent qualifications. The maximum matching is a central problem (Hall's Marriage Theorem).

• Chemical rings: A cyclic molecule (like benzene) is a cycle graph C₆. The atoms are vertices, the bonds are edges, and the ring structure is the cycle.

• One-way streets: A city's one-way street network is a directed graph. The in-degree of an intersection is the number of one-way streets entering it, and the out-degree is the number leaving it.

• Web graphs: The World Wide Web is a directed graph with pages as vertices and hyperlinks as directed edges. In-degree measures a page's "popularity" (the basis for PageRank), and out-degree measures its "outgoing links."

• Electrical circuits: A circuit diagram is a planar graph (usually). The vertices are junctions, the edges are wires, and the planarity reflects the fact that circuit diagrams are drawn without crossing wires.

• Transportation networks: A road map with travel times is a weighted graph. The shortest path between two cities is a weighted shortest-path problem, solved by Dijkstra's algorithm.

The variety of applications is worth emphasizing because it explains why the families are worth naming. Each family comes with its own theorems, formulas, and algorithms, and recognizing the family is the first step toward applying them. A round-robin tournament is immediately analyzed with K_n formulas; a matching problem is immediately analyzed with bipartite theorems; a road network is immediately analyzed with weighted-graph algorithms.

Worked Example 18 (Round-robin tournament):
A round-robin tournament has 10 teams. How many games are played?
- The tournament is modeled by K₁₀.
- Number of games = 10(9)/2 = 45.
- Each team plays 9 games (one against each other team).

The example shows K_n as a tournament model. The edge count is the number of games, and the degree is the number of games per team. The example is worth studying because it is the most common application of complete graphs.

Worked Example 19 (Job matching):
Four applicants (A, B, C, D) apply for three positions (X, Y, Z). Applicant A qualifies for X and Y; B qualifies for Y and Z; C qualifies for X; D qualifies for Z.
- This is a bipartite graph with parts {A, B, C, D} and {X, Y, Z}.
- Edges: AX, AY, BY, BZ, CX, DZ (6 edges).
- The question "can all positions be filled?" is a matching problem on this bipartite graph.
- Conclusion: a matching exists (e.g., A→Y, B→Z, C→X), so all positions can be filled.

The example shows a bipartite graph in a matching problem. The structure is bipartite because applicants only connect to positions, never to each other. The example is worth studying because job matching is the canonical bipartite-graph application, and because the matching question is the natural one to ask.

Worked Example 20 (Benzene ring):
Benzene has 6 carbon atoms in a ring, modeled by C₆.
- Vertices: 6 carbons.
- Edges: 6 bonds (the ring) plus 3 alternating double bonds (in the Kekulé structure).
- The ring structure is C₆ (a 6-cycle), and the double bonds are additional edges (making the graph a multigraph in the Kekulé model).
- Conclusion: the molecular graph captures the ring structure (C₆) and the bond multiplicity.

The example shows a cycle graph in chemistry. The ring is C₆, and the alternating double bonds are additional edges. The example is worth studying because it shows that real molecules can be multigraphs, and because the ring structure is the cycle graph in a natural setting.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the counting formulas or confusing the families.

• Using n(n−1) instead of n(n−1)/2 for K_n. The division by 2 is essential because each edge is counted twice (once from each endpoint). Forgetting it doubles the edge count.

• Using m+n instead of mn for K_{m,n}. The vertex count is m+n, but the edge count is mn. The two formulas are easily confused.

• Assuming K_n is always planar. K_n is planar only for n ≤ 4. K₅ is non-planar, and every larger complete graph contains K₅ as a subgraph, so it is also non-planar.

• Assuming all bipartite graphs are trees. A bipartite graph can have cycles (even cycles), so it is not necessarily a tree. C₆ is bipartite and has a cycle; K_{3,3} is bipartite and has many cycles.

• Assuming all cycles are bipartite. C_n is bipartite if and only if n is even. Odd cycles are the obstruction to bipartiteness.

• Confusing in-degree and out-degree in a directed graph. In-degree counts arrows pointing in; out-degree counts arrows pointing out. The two are equal only if the graph is "balanced" at every vertex, which is not generally true.

• Forgetting that planarity is a structural property, not a drawing property. A planar graph might be drawn with crossings, but some other drawing exists without them. Planarity is about the existence of a crossing-free drawing, not about a particular drawing.

• Using Euler's formula on a disconnected planar graph. The formula V − E + F = 2 holds for connected planar graphs. For a graph with c components, the formula is V − E + F = 1 + c.

• Forgetting the outer face in Euler's formula. The outer (unbounded) face counts as a face. Forgetting it gives F one too few, and the formula fails.

• Confusing weighted and directed graphs. A weighted graph has numerical edge labels; a directed graph has arrow directions. A graph can be both (a weighted digraph), but the two properties are independent.

• Assuming a regular graph's degree is always possible. A k-regular graph on n vertices requires nk to be even (by the Handshaking Lemma). If nk is odd, no such graph exists.

• Confusing the complete bipartite graph K_{m,n} with the complete graph K_{m+n}. K_{m,n} has mn edges (only between parts); K_{m+n} has (m+n)(m+n−1)/2 edges (all pairs). The two are very different.

Every one of these errors disappears if the counting formulas are applied carefully, the definitions of the families are kept precise, and the parity check (Handshaking Lemma) is used as a consistency test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Complete graph K_n: every pair of n vertices is connected. Every vertex has degree n−1, and the edge count is n(n−1)/2. K_n is planar if and only if n ≤ 4.

• Regular graph: every vertex has the same degree k. A k-regular graph on n vertices has nk/2 edges, provided nk is even. K_n is (n−1)-regular.

• Cycle graph C_n: a single loop of n vertices and n edges, every vertex degree 2. C_n is 2-regular and bipartite if and only if n is even.

• Bipartite graph: vertices can be split into two parts with edges only between parts. A graph is bipartite if and only if it has no odd cycle.

• Complete bipartite graph K_{m,n}: every vertex in the size-m part is connected to every vertex in the size-n part. Vertices = m+n, edges = mn, U-vertices have degree n, V-vertices have degree m.

• Weighted graph: edges have numerical labels (distance, cost, time, capacity). The weights turn structural problems into optimization problems (shortest path, minimum spanning tree, traveling salesman).

• Directed graph (digraph): edges have directions (arrows). Each vertex has an in-degree and an out-degree, and the sum of in-degrees equals the sum of out-degrees equals the number of edges.

• Planar graph: can be drawn on a flat plane without edge crossings. K₄ is planar; K₅ and K_{3,3} are non-planar. Kuratowski's theorem: a graph is planar if and only if it contains no subdivision of K₅ or K_{3,3}.

• Euler's formula for connected planar graphs: V − E + F = 2, where F counts the unbounded outer face.

• The families model real networks: round-robin tournaments (K_n), job matching (bipartite), chemical rings (C_n), one-way streets (digraphs), road networks (weighted planar graphs).

• The Handshaking Lemma is the consistency check for every family: the degree sum must equal 2E, and for regular graphs the product nk must be even.

• The formulas are the arithmetic of the families: n(n−1)/2 for complete graphs, mn for complete bipartite graphs, nk/2 for regular graphs, and V−E+F=2 for planar graphs.
`,
  examples: [
    "K_4 has 4 vertices and 4(3)/2 = 6 edges, and it is planar (can be drawn as a triangle with a center point).",
    "K_5 has 5(4)/2 = 10 edges and cannot be drawn on a flat sheet without at least one edge crossing.",
    "K_{3,3} (the classic 'three utilities, three houses' puzzle) has 6 vertices, 9 edges, and is non-planar.",
    "A round-robin tournament among 8 teams is modeled by K_8, requiring 8(7)/2 = 28 games.",
    "A city map with one-way streets and travel times is a weighted directed graph.",
    "K_6 has 6(5)/2 = 15 edges, and every vertex has degree 5.",
    "K_10 has 10(9)/2 = 45 edges, and every vertex has degree 9.",
    "A 4-regular graph on 8 vertices has 8 × 4 / 2 = 16 edges.",
    "A 3-regular graph on 5 vertices is impossible because 5 × 3 = 15 is odd, violating the Handshaking Lemma.",
    "C_5 has 5 vertices and 5 edges, every vertex degree 2, and is not bipartite (odd cycle).",
    "C_6 has 6 vertices and 6 edges, every vertex degree 2, and is bipartite (even cycle).",
    "K_{3,4} has 3 + 4 = 7 vertices and 3 × 4 = 12 edges; the size-3 vertices have degree 4, the size-4 vertices have degree 3.",
    "K_{3,3} is 3-regular with 6 vertices and 9 edges, and it is the smallest non-planar bipartite graph.",
    "K_{2,3} has 2 + 3 = 5 vertices and 2 × 3 = 6 edges; the size-2 vertices have degree 3, the size-3 vertices have degree 2.",
    "Every path P_n is bipartite because it has no cycles; in fact, every tree is bipartite.",
    "A triangle C_3 is not bipartite because it is an odd cycle; the 2-coloring attempt fails.",
    "In a weighted graph with edges AB=2, BC=3, CD=1, AD=6, AC=5, the shortest A-to-D path is A→B→C→D with weight 6 (tied with the direct edge AD).",
    "In a directed graph with edges A→B, B→C, A→C, C→A, the in-degree sum is 1+1+2 = 4 and the out-degree sum is 2+1+1 = 4, both equal to the edge count.",
    "K_4 drawn as a triangle with a center point has V=4, E=6, F=4, and V − E + F = 4 − 6 + 4 = 2, confirming Euler's formula.",
    "K_5 cannot be planar: if it were, Euler's formula would give F = 7, but 2E = 20 < 21 = 3F, a contradiction.",
    "K_{3,3} cannot be planar: if it were, Euler's formula would give F = 5, but 2E = 18 < 20 = 4F, a contradiction (bipartite graphs have no triangles).",
    "A city road network with 10 intersections, 15 roads, and 7 faces satisfies V − E + F = 10 − 15 + 7 = 2, confirming Euler's formula.",
    "A round-robin tournament with 10 teams is K_10, requiring 45 games, with each team playing 9 games.",
    "Job matching with 4 applicants and 3 positions is a bipartite graph; a valid matching fills all positions if one exists.",
    "Benzene is a C_6 ring of carbon atoms with alternating double bonds, modeled as a cycle graph with multiedges.",
    "K_n is planar only for n ≤ 4; K_5 and all larger complete graphs are non-planar.",
    "K_{m,n} has m+n vertices and mn edges; confusing it with K_{m+n} (which has (m+n)(m+n−1)/2 edges) is a common error.",
  ],
};

export default topic;