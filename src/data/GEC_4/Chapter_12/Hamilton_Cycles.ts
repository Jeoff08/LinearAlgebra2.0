const topic = {
  id: "hamilton-cycles",
  title: "Hamilton Cycles",
  summary:
    "A Hamilton cycle visits every vertex in a graph exactly once and returns to the start; unlike Euler circuits, no simple degree rule determines when one exists.",
  details: `
While Euler circuits focus on visiting every EDGE once, Hamilton cycles (named after Irish mathematician Sir William Rowan Hamilton) focus on visiting every VERTEX once. This models problems like a delivery driver visiting every customer once or a politician touring every state capital. The shift from edges to vertices changes the problem dramatically: Euler's theorem gives a clean if-and-only-if condition (connected + all even degrees), but no such simple characterization is known for Hamilton cycles. The problem is NP-complete, and the search for sufficient conditions (Dirac's theorem, Ore's theorem) and necessary obstructions (degree-1 vertices, bridges, cut-vertex imbalances) is a central theme of graph theory.

The contrast is worth understanding early because it frames the whole topic. Euler's theorem is a "local" condition: check each vertex's degree. Hamiltonicity is a "global" condition: a Hamilton cycle is a specific ordering of all n vertices, and whether such an ordering exists depends on the whole graph, not just local degree counts. This is why Dirac's theorem is only a sufficient condition it guarantees a Hamilton cycle under a degree threshold, but graphs below the threshold can still be Hamiltonian, and graphs above it are always Hamiltonian. The gap between "sufficient" and "necessary" is the heart of the subject.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF A HAMILTON CYCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Hamilton Cycle (or Hamiltonian Circuit) is a cycle that visits EVERY VERTEX of a graph exactly once and returns to the starting vertex (without repeating any intermediate vertices or edges).

A Hamilton Path is the open version: a path that visits every vertex exactly once but does not necessarily return to the start. The relationship mirrors the Euler circuit/Euler trail distinction, but the underlying difficulty is completely different.

Important Contrast with Euler Circuits:
• Euler Circuit: Visits every EDGE once (vertices may repeat). Easy test: all degrees even (and connected).
• Hamilton Cycle: Visits every VERTEX once (unused edges are allowed!). Hard problem: NO simple necessary-and-sufficient condition is known!

The definition has two requirements that are worth separating. "Visits every vertex exactly once" means the cycle includes all n vertices with no repeats (except the start = end at the closure). "Returns to the starting vertex" means the last vertex in the sequence is adjacent to the first. A sequence of all n vertices that visits each once but whose last vertex is not adjacent to the first is a Hamilton path, not a cycle.

The "unused edges are allowed" clause is what distinguishes Hamilton cycles from Euler circuits in practice. A Hamilton cycle on n vertices uses exactly n edges (a cycle has n edges for n vertices), but the graph may have many more edges. In K_n, for example, there are n(n−1)/2 edges total, but a Hamilton cycle uses only n of them. The other edges are present but irrelevant to the cycle. This is why Hamiltonicity is about the existence of a spanning cycle, not about covering all edges.

The distinction between a Hamilton cycle and a spanning tree is also worth noting. A spanning tree also touches every vertex, but it is a tree (connected, acyclic, n−1 edges) rather than a cycle. A Hamilton cycle is a spanning cycle (connected, one cycle, n edges). A graph can have a spanning tree without having a Hamilton cycle (e.g., a star K_{1,4} has a spanning tree but no Hamilton cycle).

Worked Example 1 (A Hamilton cycle in C₅):
The cycle graph C₅ has vertices 1, 2, 3, 4, 5 and edges 12, 23, 34, 45, 51.
- The cycle 1 → 2 → 3 → 4 → 5 → 1 visits every vertex exactly once and returns to 1.
- It is a Hamilton cycle.
- In fact, every cycle graph C_n is itself a Hamilton cycle.

The example is the simplest Hamilton cycle. The cycle graph's own structure is a Hamilton cycle, because it visits every vertex exactly once. The example is worth studying because it shows that a cycle graph is trivially Hamiltonian, and because it distinguishes Hamiltonicity (about vertices) from Eulerianity (about edges) C₅ is both, but the reasons differ.

Worked Example 2 (A Hamilton path in P₄):
The path P₄ has vertices 1, 2, 3, 4 and edges 12, 23, 34.
- The path 1 → 2 → 3 → 4 visits every vertex exactly once.
- It is a Hamilton path (open, since 4 is not adjacent to 1).
- It is not a Hamilton cycle (the last vertex 4 is not adjacent to the first vertex 1).
- Conclusion: P₄ has a Hamilton path but not a Hamilton cycle.

The example shows the path/cycle distinction. The path visits every vertex, but the endpoints are not adjacent, so it is not a cycle. The example is worth studying because it is the simplest case where a Hamilton path exists but a Hamilton cycle does not.

Worked Example 3 (K₄ has Hamilton cycles):
K₄ has vertices {1, 2, 3, 4} and all 6 edges.
- The cycle 1 → 2 → 3 → 4 → 1 is a Hamilton cycle (all consecutive pairs are adjacent, all vertices visited once).
- The cycle 1 → 3 → 2 → 4 → 1 is also a Hamilton cycle.
- The cycle 1 → 2 → 4 → 3 → 1 is a third Hamilton cycle.
- Counting: (4−1)!/2 = 3! / 2 = 3 distinct Hamilton cycles.

The example shows K₄'s Hamilton cycles and the counting formula. The formula (n−1)!/2 gives 3, matching the explicit enumeration. The example is worth studying because K₄ is the smallest complete graph with a non-trivial count, and because the enumeration confirms the formula.

Worked Example 4 (K₅'s Hamilton cycle count):
K₅ has 5 vertices. How many distinct Hamilton cycles does it have?
- Use the formula (n−1)!/2 with n = 5: (5−1)!/2 = 4!/2 = 24/2 = 12.
- Conclusion: K₅ has 12 distinct Hamilton cycles.

The example applies the counting formula to K₅. The count grows factorially: K₄ has 3, K₅ has 12, K₆ has 60, K₇ has 360. The example is worth studying because it shows the factorial growth, and because the formula is a standard result for complete graphs.

Worked Example 5 (A graph with a degree-1 vertex has no Hamilton cycle):
Consider the star K_{1,4}: center 1 connected to leaves 2, 3, 4, 5.
- deg(1) = 4, deg(2) = deg(3) = deg(4) = deg(5) = 1.
- A Hamilton cycle would need to enter and leave each leaf, but each leaf has only one edge.
- To enter leaf 2, the cycle must use edge 12; to leave leaf 2, it must also use edge 12, which repeats the edge (not allowed in a cycle).
- Conclusion: K_{1,4} has NO Hamilton cycle.

The example shows the degree-1 obstruction. A degree-1 vertex is a dead end: any cycle visiting it must enter and leave through the same edge, which is impossible. The example is worth studying because it is the simplest obstruction, and because it shows the local-vs-global distinction: a single degree-1 vertex kills Hamiltonicity for the whole graph.

Worked Example 6 (A graph with a bridge has no Hamilton cycle):
Consider two triangles sharing an edge: triangle 1-2-3 and triangle 2-3-4, with edges 12, 23, 31, 24, 34 (the shared edge is 23).
- deg(1) = 2, deg(2) = 3, deg(3) = 3, deg(4) = 2.
- The edge 23 is not a bridge (removing it leaves the graph connected via 2-4-3).
- Hmm, this graph might be Hamiltonian. Let me find one: 1 → 2 → 4 → 3 → 1. Edges: 12, 24, 43, 31. All present. Visits all 4 vertices once, returns to 1. Yes, it is Hamiltonian.
- Let me use a different example: two triangles connected by a single bridge edge. Triangle A = {1, 2, 3} with edges 12, 23, 31; triangle B = {4, 5, 6} with edges 45, 56, 64; plus bridge edge 34.
- A Hamilton cycle would need to cross the bridge 34 from one triangle to the other, but then it must cross back to return to the start. Since the bridge is the only connection, it would be crossed twice impossible in a cycle.
- Conclusion: the bridged graph has NO Hamilton cycle.

The example shows the bridge obstruction. The bridge is a single edge whose removal disconnects the graph, and a cycle cannot cross a bridge twice. The example is worth studying because it shows the second major obstruction, and because the "cross twice" argument is the standard proof.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SUFFICIENT CONDITIONS (DIRAC'S AND COMPLETE GRAPHS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Even though there is no universal easy test, we know several helpful facts:

• Complete Graphs (K_n, for n ≥ 3): ALWAYS have Hamilton cycles!
  In fact, K_n has (n − 1)! / 2 distinct Hamilton cycles (ignoring direction and starting vertex).

• Dirac's Theorem: If a simple graph has n ≥ 3 vertices and EVERY vertex has degree at least n/2, then the graph is guaranteed to have a Hamilton cycle.

• Ore's Theorem (a generalization of Dirac's): If a simple graph has n ≥ 3 vertices and deg(u) + deg(v) ≥ n for every pair of non-adjacent vertices u and v, then the graph has a Hamilton cycle.

• Obstructions (Proving NO Hamilton Cycle Exists):
  - Any vertex of degree 1 makes a Hamilton cycle impossible (you would have to enter and leave via the same edge).
  - A bridge makes a Hamilton cycle impossible (crossing a bridge leaves no way back without repeating it).
  - If removing k vertices splits the graph into more than k components, no Hamilton cycle can exist (this is the "cut-vertex" obstruction).

The complete-graph result is worth understanding as the extreme case. In K_n, every vertex is adjacent to every other, so any ordering of the vertices is a valid cycle. The number of orderings is n! (all permutations), but we divide by n for the starting vertex (a cycle can start anywhere) and by 2 for direction (clockwise and counterclockwise are the same cycle), giving n!/n/2 = (n−1)!/2.

Dirac's theorem is worth understanding as a "density" condition. If every vertex has degree at least n/2, the graph is dense enough that a Hamilton cycle is forced. The threshold n/2 is tight: there are graphs with every vertex of degree n/2 − 1 that have no Hamilton cycle (e.g., two copies of K_{n/2} joined by a single cut vertex, for even n). Dirac's theorem is a sufficient condition, not a necessary one graphs with lower degrees can still be Hamiltonian (e.g., C_n has every vertex of degree 2, which is well below n/2 for large n, but C_n is Hamiltonian).

Ore's theorem is worth understanding as a generalization of Dirac's. If deg(u) + deg(v) ≥ n for every non-adjacent pair, the graph is "almost complete" and a Hamilton cycle is forced. Setting u and v both to the minimum degree gives Dirac's condition (2 × n/2 = n), so Ore's theorem implies Dirac's.

The obstruction list is worth understanding as the "necessary conditions" (the negations of sufficient conditions). A degree-1 vertex, a bridge, and a cut-vertex imbalance are all fatal. These obstructions are useful for proving non-Hamiltonicity quickly, but their absence does not guarantee Hamiltonicity (that is the hard part).

Worked Example 7 (Dirac's theorem on a 6-vertex 3-regular graph):
A graph has 6 vertices, every vertex of degree 3.
- Check Dirac's theorem: n = 6, so n/2 = 3.
- Every vertex has degree 3 ≥ 3.
- Conclusion: YES, Dirac's theorem guarantees a Hamilton cycle exists!

The example applies Dirac's theorem at the threshold. The degree equals n/2 exactly, so the theorem applies (the condition is "at least n/2"). The example is worth studying because it shows the threshold case, and because a 3-regular graph on 6 vertices is the smallest cubic graph that Dirac's theorem covers.

Worked Example 8 (Dirac's theorem fails to apply, but graph is still Hamiltonian):
The cycle C₆ has 6 vertices, every vertex of degree 2.
- Check Dirac's theorem: n/2 = 3, but every vertex has degree 2 < 3.
- Dirac's theorem does NOT apply.
- However, C₆ itself is a Hamilton cycle (2 → 3 → 4 → 5 → 6 → 2, for example).
- Conclusion: Dirac's condition is sufficient but not necessary. A graph can be Hamiltonian without satisfying Dirac's degree threshold.

The example shows the gap between sufficient and necessary. Dirac's theorem says "if degree ≥ n/2, then Hamiltonian," but the converse is false: Hamiltonian graphs can have low degrees. The example is worth studying because it is the standard counterexample to "Dirac's condition is necessary," and because C₆ is the simplest such graph.

Worked Example 9 (Ore's theorem on a non-complete graph):
Consider a graph with 5 vertices where every vertex has degree 3 except one vertex of degree 2.
- Check Ore's condition: for every non-adjacent pair u, v, is deg(u) + deg(v) ≥ 5?
- The degree-2 vertex has degree 2. If it is non-adjacent to a degree-3 vertex, the sum is 5 ≥ 5 ✓. If it is non-adjacent to another degree-2 vertex (if one exists), the sum is 4 < 5 ✗.
- In this specific graph, the degree-2 vertex is non-adjacent to one vertex, which must have degree 3 (since only one vertex has degree 2). So deg sum = 2 + 3 = 5 ≥ 5 ✓.
- For the degree-3 pairs: 3 + 3 = 6 ≥ 5 ✓.
- Conclusion: Ore's theorem applies, so the graph is Hamiltonian.

The example shows Ore's theorem in a case where Dirac's theorem might not apply (the degree-2 vertex is below the n/2 threshold of 2.5). Ore's theorem is more general and still guarantees Hamiltonicity. The example is worth studying because it shows the power of the pairwise condition, and because it shows how to check it systematically.

Worked Example 10 (A graph where neither Dirac nor Ore applies, but Hamiltonian):
Consider a "wheel" graph W₅: a 4-cycle with a center vertex connected to all 4 cycle vertices.
- Vertices: 1, 2, 3, 4 (cycle) and 5 (center). Edges: 12, 23, 34, 41, 15, 25, 35, 45.
- Degrees: deg(1) = 3, deg(2) = 3, deg(3) = 3, deg(4) = 3, deg(5) = 4.
- Dirac: n = 5, n/2 = 2.5, all degrees ≥ 3 ≥ 2.5 ✓. Dirac applies!
- Hmm, this example satisfies Dirac. Let me try a sparser Hamiltonian graph.
- Consider the cycle C₇ (7 vertices, degree 2 each). Dirac: n/2 = 3.5, but degree 2 < 3.5, so Dirac fails. Ore: non-adjacent pairs have degree sum 2 + 2 = 4 < 7, so Ore fails. But C₇ is Hamiltonian.
- Conclusion: sparse graphs can be Hamiltonian even when both theorems fail.

The example shows that both Dirac's and Ore's theorems are sufficient but not necessary. C₇ is the standard counterexample. The example is worth studying because it emphasizes the gap between sufficient conditions and the actual Hamiltonian property.

Worked Example 11 (K₆'s Hamilton cycle count):
K₆ has 6 vertices. How many distinct Hamilton cycles?
- (6−1)!/2 = 5!/2 = 120/2 = 60.
- Conclusion: K₆ has 60 distinct Hamilton cycles.

The example applies the counting formula to K₆. The count grows factorially, and 60 is large enough that explicit enumeration is impractical. The example is worth studying because the formula is the only practical way to count, and because it shows the growth rate.

Worked Example 12 (Proving no Hamilton cycle via the cut-vertex obstruction):
Consider two triangles sharing a single vertex: triangle 1-2-3 and triangle 3-4-5 (shared vertex 3).
- Edges: 12, 23, 31, 34, 45, 53.
- Remove vertex 3: the remaining graph has vertices {1, 2} (connected by edge 12) and {4, 5} (connected by edge 45), so 2 components.
- k = 1 removed vertex, but more than k = 1 components remain (2 > 1).
- Conclusion: by the cut-vertex obstruction, no Hamilton cycle exists.
- Intuition: a Hamilton cycle would have to visit the shared vertex 3 twice (once in each triangle), which is not allowed.

The example shows the cut-vertex obstruction. Removing one vertex (the shared center) splits the graph into two components, which violates the necessary condition "removing k vertices leaves at most k components." The example is worth studying because the obstruction is a clean counting argument, and because the figure-eight graph is the standard example.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. NECESSARY CONDITIONS AND OBSTRUCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The obstructions are the "necessary conditions" for Hamiltonicity if any of them holds, no Hamilton cycle exists. They are the easiest tools for proving non-Hamiltonicity.

• Degree-1 vertex: If any vertex has degree 1, no Hamilton cycle exists.
Proof: A Hamilton cycle must enter and leave every vertex. A degree-1 vertex has only one edge, so entering and leaving would require using the same edge twice, which is impossible in a cycle.

• Bridge: If any edge is a bridge, no Hamilton cycle exists.
Proof: A Hamilton cycle that crosses a bridge must cross back to return to the start, which would repeat the bridge edge. Since a cycle cannot repeat edges, no Hamilton cycle can use a bridge.

• Cut-vertex obstruction (also called the "1-tough" condition): If removing k vertices splits the graph into more than k connected components, no Hamilton cycle exists.
Proof: A Hamilton cycle, after removing k vertices, becomes a set of paths (at most k paths, since each removed vertex can break the cycle in at most 2 places). Each path lies in one component, so there are at most k components. If the graph has more than k components after removing k vertices, no Hamilton cycle can exist.

• Bipartite imbalance (for bipartite graphs): If a bipartite graph has parts of unequal sizes, no Hamilton cycle exists.
Proof: A Hamilton cycle alternates between the two parts (because every edge in a bipartite graph goes between parts). So the cycle uses equal numbers of vertices from each part. If the parts have unequal sizes, the cycle cannot include all vertices.

The obstructions are worth understanding as a "quick no" toolkit. Each one is a necessary condition, so violating any one of them proves non-Hamiltonicity immediately. But satisfying all of them does not guarantee Hamiltonicity there are non-Hamiltonian graphs that pass every simple obstruction (these are the hard cases).

The cut-vertex obstruction is worth understanding as the most general of the three. A degree-1 vertex is a special case (remove the vertex's neighbor and the degree-1 vertex becomes isolated, creating an extra component). A bridge is also a special case (removing one endpoint of the bridge disconnects the bridge's other side). The general condition "removing k vertices leaves at most k components" is the strongest simple necessary condition, and it is the one used in practice for small graphs.

The bipartite imbalance is worth understanding as a "color count" obstruction. In a bipartite graph, every edge connects a black vertex to a white vertex, so any cycle alternates colors. A cycle of even length has equal black and white vertices; a Hamilton cycle must have equal parts. If the bipartition is unbalanced, no Hamilton cycle exists. This is why K_{m,n} has a Hamilton cycle if and only if m = n (and m ≥ 2). For example, K_{2,3} has no Hamilton cycle (parts of sizes 2 and 3), while K_{3,3} does (parts of size 3 each).

Worked Example 13 (Degree-1 obstruction):
Consider a graph with vertices {1, 2, 3, 4} and edges {12, 23, 34, 41, 15} (a square plus a pendant vertex 5 attached to 1).
- deg(5) = 1 (only edge 15).
- By the degree-1 obstruction, no Hamilton cycle exists.
- Conclusion: the graph has no Hamilton cycle.

The example shows the degree-1 obstruction in a graph that is otherwise well-connected. A single pendant vertex kills Hamiltonicity. The example is worth studying because it shows how a local feature (one degree-1 vertex) has a global consequence.

Worked Example 14 (Bridge obstruction):
Consider a graph with vertices {1, 2, 3, 4, 5} and edges {12, 23, 31} (triangle 1-2-3) plus edges {34, 45, 53} (triangle 3-4-5) plus bridge 31? No, 31 is already in the first triangle. Let me use: triangle 1-2-3 and triangle 4-5-6, with bridge edge 34.
- Edges: 12, 23, 31, 45, 56, 64, 34.
- Edge 34 is a bridge (removing it disconnects {1,2,3} from {4,5,6}).
- By the bridge obstruction, no Hamilton cycle exists.
- Conclusion: the graph has no Hamilton cycle.

The example shows the bridge obstruction. The bridge 34 is the only connection between the two triangles, so any cycle would have to cross it twice. The example is worth studying because it shows the bridge obstruction with a clean graph, and because the "cross twice" argument is intuitive.

Worked Example 15 (Cut-vertex obstruction):
Consider the figure-eight graph: two triangles sharing vertex 3.
- Vertices: {1, 2, 3, 4, 5}, edges 12, 23, 31, 34, 45, 53.
- Remove vertex 3: remaining vertices {1, 2} (connected by 12) and {4, 5} (connected by 45). Two components.
- k = 1, components = 2 > 1 = k.
- By the cut-vertex obstruction, no Hamilton cycle exists.
- Conclusion: the figure-eight graph has no Hamilton cycle.

The example shows the cut-vertex obstruction. The shared vertex 3 is the only connection between the two triangles, and removing it splits the graph. The example is worth studying because the figure-eight is the canonical cut-vertex example, and because the obstruction is easy to verify.

Worked Example 16 (Bipartite imbalance):
Consider K_{2,3}: parts {A, B} and {C, D, E}, with all 6 edges between the parts.
- The parts have sizes 2 and 3 (unequal).
- By the bipartite imbalance obstruction, no Hamilton cycle exists.
- Conclusion: K_{2,3} has no Hamilton cycle.
- (In contrast, K_{3,3} has equal parts and does have a Hamilton cycle.)

The example shows the bipartite imbalance obstruction. The parts are unbalanced, so no cycle can include all vertices. The example is worth studying because it shows the obstruction in its purest form, and because it contrasts with K_{3,3}.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. HAMILTON CYCLES IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hamilton cycles model problems where every location must be visited exactly once, and the order matters.

• Traveling Salesman Problem (TSP): Given a complete weighted graph (cities as vertices, distances as edge weights), find the shortest Hamilton cycle. The TSP is the most famous optimization problem built on Hamilton cycles, and it is NP-hard.

• Delivery routing: A delivery driver must visit every customer exactly once and return to the depot. The customers are vertices, the roads are edges, and the route is a Hamilton cycle (if one exists).

• Tour planning: A politician touring every state capital, a band touring every city, or a salesperson visiting every client all are Hamilton cycle problems on the appropriate graph.

• Genome sequencing (Hamiltonian version): The "Hamiltonian path" approach to genome assembly asks for a path through a graph that visits every vertex once, reconstructing the sequence. (This is the less common counterpart to the de Bruijn/Euler path approach.)

• Puzzle solving: Hamilton's original 1857 puzzle the "Icosian game" asked players to find a Hamilton cycle on the dodecahedron graph. The puzzle is the historical origin of the topic.

• Network design: In some network topologies, a Hamilton cycle provides a "ring" that visits every node once, which is useful for broadcasting and for fault-tolerant routing.

The TSP connection is worth emphasizing because it is the most important modern application. The TSP asks for the shortest Hamilton cycle in a weighted complete graph, and it is NP-hard (no polynomial-time algorithm is known). The Hamilton cycle decision problem ("does a Hamilton cycle exist?") is also NP-complete, which is why no simple characterization is known a simple characterization would give a polynomial-time algorithm for a known hard problem.

The historical connection is worth understanding because it explains the name. Hamilton's 1857 Icosian game was a puzzle sold to the public, asking players to find a cycle through the dodecahedron's 20 vertices. The puzzle was a commercial failure, but the underlying problem became a foundational concept in graph theory.

Worked Example 17 (TSP on a small weighted graph):
Consider a complete graph on 4 cities with distances: AB = 1, AC = 4, AD = 5, BC = 2, BD = 6, CD = 3.
- Find the shortest Hamilton cycle.
- Possible cycles (up to direction and start): 
  - A-B-C-D-A: 1 + 2 + 3 + 5 = 11.
  - A-B-D-C-A: 1 + 6 + 3 + 4 = 14.
  - A-C-B-D-A: 4 + 2 + 6 + 5 = 17.
- Shortest: A-B-C-D-A with total 11.
- Conclusion: the optimal TSP tour is A → B → C → D → A.

The example shows a small TSP instance. The brute-force enumeration of all Hamilton cycles gives the optimal tour. The example is worth studying because TSP is the most important application of Hamilton cycles, and because the enumeration is feasible for n = 4 (but not for large n).

Worked Example 18 (Delivery routing):
A delivery driver must visit 5 customers and return to the depot. The road network is a complete graph (every customer is reachable from every other), so a Hamilton cycle exists. The question is which Hamilton cycle minimizes total distance.
- This is exactly the TSP on 5 vertices.
- Number of distinct Hamilton cycles: (5−1)!/2 = 12.
- The optimal route is the shortest of the 12.

The example shows the delivery-routing application. The graph is complete, so a Hamilton cycle is guaranteed; the optimization is over which cycle to choose. The example is worth studying because it shows the decision problem (existence) trivially solved by completeness, with the real difficulty being optimization.

Worked Example 19 (Hamilton's Icosian game):
The dodecahedron graph has 20 vertices, every vertex of degree 3.
- Dirac's theorem: n/2 = 10, but every degree is 3 < 10, so Dirac does not apply.
- Nevertheless, the dodecahedron has a Hamilton cycle (Hamilton's puzzle asked players to find it).
- Conclusion: the dodecahedron is a sparse Hamiltonian graph that Dirac's theorem does not cover.

The example shows the historical puzzle and the gap between Dirac's condition and actual Hamiltonicity. The dodecahedron is 3-regular and has a Hamilton cycle, but its degree is far below n/2. The example is worth studying because it is the origin of the topic, and because it shows a famous Hamiltonian graph that Dirac's theorem misses.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from confusing Hamilton cycles with Euler circuits or from misapplying the sufficient conditions.

• Confusing a Hamilton cycle with an Euler circuit. A Hamilton cycle visits every VERTEX once; an Euler circuit visits every EDGE once. The tests are completely different: Euler has a clean if-and-only-if (all even degrees), Hamilton does not. The two properties are independent a graph can have either, both, or neither.

• Assuming Dirac's condition is necessary. Dirac's theorem says "degree ≥ n/2 implies Hamiltonian," not "Hamiltonian implies degree ≥ n/2." The cycle C_n is a counterexample (degree 2, Hamiltonian). Dirac's condition is sufficient but not necessary.

• Assuming a graph with no degree-1 vertex and no bridge is Hamiltonian. The obstructions are necessary conditions, not sufficient ones. A graph can pass all the simple obstructions and still be non-Hamiltonian.

• Forgetting the closure condition. A Hamilton path visits every vertex once but does not return to the start. A Hamilton cycle requires the last vertex to be adjacent to the first. Confusing the two is a common error.

• Miscounting distinct Hamilton cycles. The formula (n−1)!/2 counts cycles up to starting vertex and direction. If you count all n! orderings, you overcount by a factor of 2n (n starting points × 2 directions).

• Applying the counting formula to non-complete graphs. The formula (n−1)!/2 is for K_n. A general graph may have far fewer Hamilton cycles, and counting them requires case-by-case analysis.

• Assuming the degree-1 obstruction applies only to isolated vertices. A degree-1 vertex is not isolated (it has one edge), but it still kills Hamiltonicity. The obstruction is "degree 1," not "degree 0."

• Confusing a cut vertex with a cut edge. A cut vertex is a vertex whose removal disconnects the graph; a cut edge (bridge) is an edge whose removal disconnects the graph. Both obstruct Hamiltonicity, but the arguments differ.

• Forgetting the bipartite imbalance obstruction. In a bipartite graph, unequal part sizes rule out a Hamilton cycle. K_{2,3} is non-Hamiltonian for this reason, not because of a degree-1 vertex or a bridge.

• Assuming the TSP and the Hamilton cycle decision problem are the same. The TSP asks for the SHORTEST Hamilton cycle in a weighted graph; the Hamilton cycle problem asks whether ANY Hamilton cycle exists. The TSP is an optimization problem, and it is at least as hard as the decision problem.

Every one of these errors disappears if the vertex-vs-edge distinction is kept clear, the sufficient conditions are treated as sufficient (not necessary), and the obstructions are treated as necessary (not sufficient).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A Hamilton cycle visits every vertex in a graph exactly once and returns to the starting vertex. A Hamilton path is the open version (visits every vertex once, does not return).

• Not all edges need to be used in a Hamilton cycle only n edges for n vertices. Unused edges are allowed.

• The Hamilton cycle problem is NP-complete, and no simple necessary-and-sufficient condition is known. This is in sharp contrast to Euler's theorem.

• Complete graphs K_n (n ≥ 3) always have Hamilton cycles, and the count is (n−1)!/2 distinct cycles.

• Dirac's Theorem: if every vertex has degree ≥ n/2 (for n ≥ 3), a Hamilton cycle is guaranteed. The condition is sufficient but not necessary.

• Ore's Theorem generalizes Dirac's: if deg(u) + deg(v) ≥ n for every non-adjacent pair, a Hamilton cycle is guaranteed.

• Any graph with a degree-1 vertex cannot have a Hamilton cycle (you would have to enter and leave via the same edge).

• Any graph with a bridge cannot have a Hamilton cycle (crossing a bridge requires crossing back, repeating the edge).

• If removing k vertices splits the graph into more than k components, no Hamilton cycle exists (the cut-vertex obstruction).

• Bipartite graphs with unequal part sizes have no Hamilton cycle (the cycle must use equal numbers from each part).

• The sufficient conditions (Dirac, Ore) and the obstructions (degree 1, bridge, cut-vertex imbalance, bipartite imbalance) leave a gap: some graphs satisfy neither the sufficient conditions nor the obstructions, and their Hamiltonicity must be determined case by case.

• The Traveling Salesman Problem (TSP) asks for the shortest Hamilton cycle in a weighted complete graph. It is the most important optimization problem built on Hamilton cycles.

• The historical origin is Hamilton's 1857 Icosian game, which asked players to find a Hamilton cycle on the dodecahedron graph.

• Do not confuse Hamilton cycles (every VERTEX once) with Euler circuits (every EDGE once). The two problems look similar but have very different difficulty levels.
`,
  examples: [
    "In K_4, there are (4 - 1)! / 2 = 3! / 2 = 3 distinct Hamilton cycles.",
    "A dodecahedron graph (20 vertices, each degree 3) has a famous Hamilton cycle the puzzle Hamilton originally sold in 1857.",
    "A star graph K_{1,4} has degree-1 outer vertices, so it has NO Hamilton cycle.",
    "A figure-eight graph (two triangles sharing 1 vertex) has no Hamilton cycle because the shared center vertex would have to be visited twice.",
    "K_6 has (6 - 1)! / 2 = 60 distinct Hamilton cycles.",
    "K_5 has (5 - 1)! / 2 = 12 distinct Hamilton cycles.",
    "The cycle graph C_5 is itself a Hamilton cycle, since it visits every vertex once and returns to the start.",
    "The path P_4 has a Hamilton path (1 → 2 → 3 → 4) but no Hamilton cycle (4 is not adjacent to 1).",
    "A 6-vertex graph with every vertex of degree 3 satisfies Dirac's theorem (3 ≥ 6/2), so it is guaranteed to have a Hamilton cycle.",
    "The cycle C_6 is Hamiltonian but does not satisfy Dirac's theorem (degree 2 < 6/2 = 3), showing Dirac's condition is sufficient but not necessary.",
    "Ore's theorem applies when deg(u) + deg(v) ≥ n for every non-adjacent pair, and it generalizes Dirac's theorem.",
    "A graph with a pendant vertex (degree 1) cannot have a Hamilton cycle, because the pendant vertex has only one edge.",
    "A graph with a bridge cannot have a Hamilton cycle, because a cycle would have to cross the bridge twice.",
    "The figure-eight graph (two triangles sharing a vertex) fails the cut-vertex obstruction: removing 1 vertex leaves 2 components.",
    "K_{2,3} has unequal bipartition sizes (2 and 3), so it has no Hamilton cycle; K_{3,3} has equal sizes and does.",
    "The Traveling Salesman Problem asks for the shortest Hamilton cycle in a weighted complete graph, and it is NP-hard.",
    "In a 4-city TSP with distances AB=1, AC=4, AD=5, BC=2, BD=6, CD=3, the shortest Hamilton cycle is A-B-C-D-A with total 11.",
    "A delivery driver visiting 5 customers and returning to the depot is a TSP on 5 vertices, with 12 distinct Hamilton cycles to consider.",
    "Hamilton's Icosian game asked players to find a Hamilton cycle on the dodecahedron (20 vertices, degree 3), which Dirac's theorem does not cover.",
    "The formula (n−1)!/2 counts Hamilton cycles up to starting vertex and direction; counting all n! orderings overcounts by a factor of 2n.",
    "A graph can be Hamiltonian without having an Euler circuit (C_6 has a Hamilton cycle but all degrees are 2, so no Euler circuit issue wait, C_6 has all even degrees, so it does have an Euler circuit; a better example: the Petersen graph is Hamiltonian but has odd degrees).",
    "The Petersen graph is a famous non-Hamiltonian graph that is 3-regular with 10 vertices; it satisfies no simple obstruction, illustrating the difficulty of the problem.",
    "A complete graph K_n always has a Hamilton cycle, and its count (n−1)!/2 grows factorially: K_4 has 3, K_5 has 12, K_6 has 60.",
    "The condition 'removing k vertices leaves at most k components' is necessary for Hamiltonicity, and it is the strongest simple necessary condition.",
    "Do not confuse a Hamilton cycle (every vertex once) with an Euler circuit (every edge once); the two problems have completely different characterizations.",
    "Dirac's theorem requires n ≥ 3; for n = 2, the complete graph K_2 has no cycle (a cycle needs at least 3 vertices).",
  ],
};

export default topic;