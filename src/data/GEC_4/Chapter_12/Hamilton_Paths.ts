const topic = {
  id: "hamilton-paths",
  title: "Hamilton Paths",
  summary:
    "A Hamilton path visits every vertex in a graph exactly once without requiring a return to the starting vertex, modeling linear tours and tournament rankings.",
  details: `
When a traveler or delivery route needs to visit every location once without returning to the starting point, the route corresponds to a Hamilton path. The Hamilton path is the open version of the Hamilton cycle: it visits every vertex exactly once, but it does not require the last vertex to be adjacent to the first. The relaxation from "cycle" to "path" makes a real difference many graphs that have no Hamilton cycle still have a Hamilton path, and the obstruction conditions are correspondingly weaker.

The distinction between paths and cycles is worth understanding at the outset because it frames the whole topic. A Hamilton cycle is a closed tour; a Hamilton path is a linear ordering of the vertices with consecutive adjacency. Every Hamilton cycle contains a Hamilton path (remove any edge), but the converse fails (a path is not a cycle). The graph P₄ (a simple straight line of four vertices) has a Hamilton path and no Hamilton cycle, which is the simplest demonstration of the gap. The obstruction conditions reflect this asymmetry: a single degree-1 vertex kills a Hamilton cycle, but two degree-1 vertices can serve as the endpoints of a Hamilton path. Three or more degree-1 vertices kill the path too, because a path has only two endpoints.

The Hamilton path problem is also NP-complete, just like the Hamilton cycle problem, and for essentially the same reason: a graph has a Hamilton cycle if and only if it has a Hamilton path between two adjacent vertices, so the two problems are computationally equivalent. No simple if-and-only-if condition is known for either. The sufficient conditions (Dirac, Ore) and the obstructions (too many degree-1 vertices, too many components) are the practical toolkit, and the gap between them is where the hard cases live.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF A HAMILTON PATH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Hamilton Path (or Hamiltonian Path) is a path in a graph that visits EVERY VERTEX exactly once, starting at one vertex and ending at a DIFFERENT vertex (or the same vertex if it's a cycle).

The definition has three parts worth separating. "Path" means no repeated vertices (and hence no repeated edges). "Every vertex exactly once" means all n vertices appear in the sequence, with none repeated and none omitted. "Starting at one vertex and ending at a different vertex" is the open condition that distinguishes a path from a cycle; if the start and end happen to be the same, the path is a cycle.

Key Relationship:
• If a graph has a Hamilton cycle, removing any single edge from that cycle immediately produces a Hamilton path!
• However, a graph can have a Hamilton path WITHOUT having a Hamilton cycle (for example, a simple straight line of vertices A - B - C - D).

The relationship is worth understanding as a one-way implication. Every Hamilton cycle yields a Hamilton path when one edge is removed, so the cycle condition is strictly stronger than the path condition. The converse fails: P₄ has a Hamilton path but no Hamilton cycle, because the endpoints 1 and 4 are not adjacent. The gap between the two conditions is exactly the "closure" edge the edge that would turn the path into a cycle.

The definition also makes clear that the endpoints of a Hamilton path are special. In a path, every intermediate vertex has degree at least 2 within the path (one edge in, one edge out), and the two endpoints have degree 1 within the path. If a vertex has degree 1 in the graph, it must be an endpoint of any Hamilton path (there is no other edge to use). This is the basis for the degree-1 obstruction.

Worked Example 1 (A Hamilton path in P₅):
The path P₅ has vertices 1, 2, 3, 4, 5 and edges 12, 23, 34, 45.
- The sequence 1 → 2 → 3 → 4 → 5 visits every vertex exactly once.
- It is a Hamilton path (open, since 5 is not adjacent to 1).
- It is not a Hamilton cycle (the endpoints 1 and 5 are not adjacent).
- Conclusion: P₅ has a Hamilton path but no Hamilton cycle.

The example is the simplest Hamilton path. The path graph is itself a Hamilton path, and the endpoints (1 and 5) are the two degree-1 vertices. The example is worth studying because it shows the path/cycle distinction in the simplest case, and because it is the standard counterexample to "Hamilton path implies Hamilton cycle."

Worked Example 2 (A Hamilton path in K₄):
K₄ has vertices {1, 2, 3, 4} and all 6 edges.
- The sequence 1 → 2 → 3 → 4 visits every vertex exactly once, and it is a Hamilton path.
- The sequence 1 → 2 → 3 → 4 → 1 is a Hamilton cycle (the last edge 41 closes the path).
- Conclusion: K₄ has both a Hamilton path and a Hamilton cycle.

The example shows a graph with both structures. The Hamilton path is obtained by dropping the closing edge of the cycle. The example is worth studying because it shows the path/cycle relationship in a complete graph, and because the closing edge (41) is present and can be used or not.

Worked Example 3 (A Hamilton path that is not a cycle):
Consider the star K_{1,3}: center 1 connected to leaves 2, 3, 4.
- Degrees: deg(1) = 3, deg(2) = deg(3) = deg(4) = 1.
- There are three degree-1 vertices.
- A Hamilton path has only two endpoints, so it can cover at most two of the three leaves.
- The third leaf cannot be visited without revisiting the center (which would repeat a vertex).
- Conclusion: K_{1,3} has NO Hamilton path.

The example shows the degree-1 obstruction for paths. Three degree-1 vertices is too many for a path, which has only two endpoints. The example is worth studying because it shows the threshold: two degree-1 vertices is fine (they become the endpoints), but three is fatal.

Worked Example 4 (Two degree-1 vertices allow a Hamilton path):
Consider a path P₄ with vertices 1, 2, 3, 4 and edges 12, 23, 34.
- Degrees: deg(1) = 1, deg(2) = 2, deg(3) = 2, deg(4) = 1.
- Exactly two degree-1 vertices (1 and 4).
- The path 1 → 2 → 3 → 4 uses both degree-1 vertices as endpoints.
- Conclusion: P₄ has a Hamilton path (and the degree-1 vertices are forced to be the endpoints).

The example shows the "two degree-1 vertices" case. The two degree-1 vertices are exactly the endpoints of the Hamilton path, and the path is forced. The example is worth studying because it shows the positive case that the star fails, and because it explains why two is the threshold.

Worked Example 5 (A disconnected graph has no Hamilton path):
Consider a graph with vertices {1, 2, 3, 4} and edges {12, 34} (two disjoint edges).
- The graph has two components: {1, 2} and {3, 4}.
- A Hamilton path would need to visit all 4 vertices in one sequence, but there is no edge connecting the components.
- Conclusion: the graph has no Hamilton path.

The example shows the connectivity obstruction. A Hamilton path is a single connected structure, so a disconnected graph cannot have one. The example is worth studying because connectivity is the most basic necessary condition, and because it is easy to check.

Worked Example 6 (A 3×3 grid's Hamilton path):
The 3×3 grid has 9 vertices arranged in a square, with horizontal and vertical edges.
- A Hamilton path exists: (1,1)→(1,2)→(1,3)→(2,3)→(2,2)→(2,1)→(3,1)→(3,2)→(3,3).
- A Hamilton cycle does not exist: the grid is bipartite with parts of sizes 5 (corners and center) and 4 (edge-midpoints). A cycle would need equal parts, but 5 ≠ 4.
- Conclusion: the 3×3 grid has a Hamilton path but no Hamilton cycle.

The example shows a graph where the path exists but the cycle does not, and the reason is the bipartite imbalance. The 3×3 grid is a classic example because it is small enough to check by hand and because the checkerboard coloring makes the imbalance visible. The example is worth studying because it shows the bipartite obstruction for cycles and why it does not obstruct paths (a path can have unequal part counts, because it starts and ends in the same part).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FINDING AND RULING OUT HAMILTON PATHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Helpful Facts:
• Complete graphs K_n (n ≥ 2) always have Hamilton paths.
• A graph with a vertex of degree 1 CAN still have a Hamilton path as long as that degree-1 vertex is the START or END of the path!
• If a graph has MORE THAN TWO vertices of degree 1 (like a star graph with 3 or more spokes), it CANNOT have a Hamilton path (because a path only has two endpoints).
• A disconnected graph can NEVER have a Hamilton path.
• If a graph has a Hamilton cycle, it automatically has a Hamilton path (remove one edge).

The facts are worth understanding as a "quick yes/quick no" toolkit. The quick-yes facts (complete graphs) and the quick-no facts (too many degree-1 vertices, disconnected) are the easy cases. The hard cases are graphs that pass all the quick checks but still may or may not have a Hamilton path those require case-by-case analysis or a search.

The degree-1 threshold is the most important of the quick-no facts, and it has a clean explanation. A Hamilton path has exactly two endpoints. A degree-1 vertex must be an endpoint of any path that visits it (since it has only one edge, and the path must use that edge to enter or leave). So if there are more than two degree-1 vertices, there are more "forced endpoints" than the path has endpoints, which is impossible. This is why three degree-1 vertices kill the path, while two are fine.

The bipartite condition is worth understanding because it distinguishes paths from cycles. A bipartite graph with parts of sizes m and n has a Hamilton path if and only if |m − n| ≤ 1 (the path alternates between parts, so the part sizes can differ by at most 1). It has a Hamilton cycle if and only if m = n (the cycle must use equal numbers from each part). So the 3×3 grid (parts 5 and 4, difference 1) has a path but no cycle; the 4×4 grid (parts 8 and 8, equal) has both; the 3×4 grid (parts 6 and 6, equal) has both. This is a clean characterization for grid graphs and for bipartite graphs in general.

Worked Example 7 (The T-shaped tree has no Hamilton path):
Consider a "T-shaped" tree with center vertex B connected to A, C, and D (4 vertices, 3 edges).
- Degrees: deg(A) = 1, deg(B) = 3, deg(C) = 1, deg(D) = 1.
- Three degree-1 vertices (A, C, D).
- A Hamilton path has only two endpoints, so it cannot visit all three degree-1 vertices without revisiting B.
- Conclusion: NO Hamilton path exists.

The example shows the degree-1 obstruction in a small tree. The T-shape is the simplest tree with three leaves, and it fails the Hamilton path test. The example is worth studying because it is the canonical "too many leaves" counterexample, and because the argument (only two endpoints) is easy to see.

Worked Example 8 (A 3×3 grid has a Hamilton path but no Hamilton cycle):
The 3×3 grid has 9 vertices.
- Hamilton path: snake back and forth row by row: (1,1)→(1,2)→(1,3)→(2,3)→(2,2)→(2,1)→(3,1)→(3,2)→(3,3).
- Hamilton cycle: impossible, because the grid is bipartite with parts of sizes 5 and 4 (unequal). A cycle must alternate between parts and use equal numbers, but 5 ≠ 4.
- Conclusion: the 3×3 grid has a Hamilton path (part sizes differ by 1) but no Hamilton cycle (part sizes unequal).

The example shows the bipartite path/cycle distinction on a concrete graph. The snake path is the standard Hamilton path, and the checkerboard coloring is the standard obstruction for the cycle. The example is worth studying because it is the most-cited grid example, and because the part-size difference (5 vs. 4, difference 1) is exactly the condition for a path.

Worked Example 9 (A 4×4 grid has both a Hamilton path and a Hamilton cycle):
The 4×4 grid has 16 vertices.
- Hamilton cycle: snake through the first two rows, then the last two rows, with the end connected back to the start (the standard "serpentine" cycle).
- Hamilton path: remove any edge from the cycle.
- Bipartite parts: 8 and 8 (equal), so the cycle is possible.
- Conclusion: the 4×4 grid has both a Hamilton path and a Hamilton cycle.

The example shows the "equal parts" case. The 4×4 grid is bipartite with equal parts, so a cycle exists. The example is worth studying because it contrasts with the 3×3 grid and shows that the parity of the grid dimension matters.

Worked Example 10 (Complete graph K₅):
K₅ has 5 vertices and all 10 edges.
- Hamilton path: any ordering of the 5 vertices, e.g., 1 → 2 → 3 → 4 → 5.
- Hamilton cycle: any ordering with the last vertex adjacent to the first, e.g., 1 → 2 → 3 → 4 → 5 → 1.
- Conclusion: K₅ has both.

The example shows the complete graph's trivial Hamiltonicity. Every pair of vertices is adjacent, so any ordering is a valid path and any cyclic ordering is a valid cycle. The example is worth studying because it is the easiest "yes" case, and because it contrasts with the sparse graphs where the question is hard.

Worked Example 11 (A tree with exactly two leaves has a Hamilton path):
Consider the path P₆ (6 vertices in a line).
- Degrees: two endpoints of degree 1, four interior vertices of degree 2.
- Exactly two degree-1 vertices.
- The path itself is a Hamilton path.
- Conclusion: P₆ has a Hamilton path.

The example shows the "exactly two leaves" case for trees. A tree with exactly two leaves is a path, and it always has a Hamilton path (itself). The example is worth studying because it is the simplest positive case, and because it shows that trees with two leaves are exactly the paths.

Worked Example 12 (A tree with more than two leaves has no Hamilton path):
Consider the star K_{1,4} (center plus four leaves).
- Degrees: center has degree 4, four leaves have degree 1.
- Four degree-1 vertices (more than two).
- Conclusion: no Hamilton path exists.

The example generalizes the T-shape. Any star with three or more leaves has too many degree-1 vertices, so no Hamilton path. The example is worth studying because it shows the general principle: trees with more than two leaves fail the Hamilton path test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. APPLICATION: TOURNAMENTS (DIRECTED HAMILTON PATHS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In a round-robin sports tournament where every team plays every other team (modeled by a directed complete graph called a tournament), Redei's Theorem guarantees that there is ALWAYS a directed Hamilton path meaning you can always rank the teams T₁ → T₂ → T₃ → ... → Tₙ so that each team defeated the next team in line!

Redei's Theorem is worth understanding as the directed analogue of "complete graphs are Hamiltonian." In an undirected complete graph, every ordering works; in a tournament (directed complete graph), not every ordering works, but SOME ordering always does. The proof is constructive: order the teams arbitrarily, then repeatedly fix any "backward" edge by reordering, and the process terminates with a directed Hamilton path. The theorem guarantees existence without giving a unique answer many directed Hamilton paths may exist, and the theorem does not say which one is "best."

The tournament interpretation is worth emphasizing because it is the natural application. A directed Hamilton path T₁ → T₂ → ... → Tₙ is a "consistent ranking" in the sense that each team beat the next. It is not necessarily a transitive ranking (there may be cycles in the tournament), but it is a linear order that respects at least one win for each consecutive pair. The theorem says such an order always exists, no matter how the wins and losses are distributed.

The contrast with the Hamilton cycle is worth noting. A tournament does not always have a directed Hamilton cycle (a transitive tournament, where T₁ beats everyone, T₂ beats everyone except T₁, etc., has no cycle because all edges point "forward"). But it always has a directed Hamilton path. So the path condition is strictly weaker than the cycle condition, exactly as in the undirected case.

Worked Example 13 (A 4-team tournament):
Suppose A beat B, B beat C, C beat D, and A beat C, A beat D, B beat D.
- The directed edges are A→B, A→C, A→D, B→C, B→D, C→D.
- The ordering A → B → C → D is a directed Hamilton path (each consecutive pair has a directed edge).
- In fact, this tournament is transitive (all edges point "forward"), so the ordering is a perfect ranking.

The example shows a transitive tournament, where the Hamilton path is the obvious ranking. The example is worth studying because it is the simplest case, and because it shows the Hamilton path as a ranking.

Worked Example 14 (A tournament with a cycle):
Suppose A beat B, B beat C, C beat A (a 3-cycle), and all three beat D.
- Directed edges: A→B, B→C, C→A, A→D, B→D, C→D.
- The ordering A → B → C → D is a directed Hamilton path (A beats B, B beats C, C beats D wait, C does not beat D? Let me check: the edges are A→D, B→D, C→D, so C does beat D. Yes, C→D is an edge).
- So A → B → C → D works.
- Alternatively, B → C → A → D works (B beats C, C beats A, A beats D).
- Conclusion: a directed Hamilton path exists (multiple, in fact).

The example shows a tournament with a 3-cycle and a clear "winner" D (everyone beats D). The Hamilton path A → B → C → D is a ranking where each team beats the next, even though A, B, C form a cycle. The example is worth studying because it shows the theorem's power: even with cycles, a linear ranking exists.

Worked Example 15 (A tournament with no clear winner):
Suppose the tournament has edges A→B, B→C, C→A (a 3-cycle), and D→A, D→B, D→C (D beats everyone).
- Directed edges: A→B, B→C, C→A, D→A, D→B, D→C.
- The ordering D → A → B → C is a directed Hamilton path (D beats A, A beats B, B beats C).
- Conclusion: a directed Hamilton path exists, starting with the dominant team D.

The example shows a tournament with a dominant team and a 3-cycle among the others. The Hamilton path starts with D and then follows the cycle. The example is worth studying because it shows the theorem in a case where the "obvious" ranking (D first) works, and because it shows the path as a way to linearize a cyclic structure.

Worked Example 16 (A 5-team tournament):
Suppose the tournament has edges A→B, B→C, C→D, D→E, E→A (a 5-cycle), and all other edges pointing "forward" (A→C, A→D, B→D, B→E, C→E).
- The ordering A → B → C → D → E is a directed Hamilton path (each consecutive pair has a forward edge).
- Conclusion: a directed Hamilton path exists.

The example shows a larger tournament with a 5-cycle plus forward edges. The natural ordering is a directed Hamilton path. The example is worth studying because it shows the theorem on a larger example, and because the 5-cycle is a subtler structure than the 3-cycle.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. NECESSARY CONDITIONS AND OBSTRUCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The obstructions for Hamilton paths are weaker than for Hamilton cycles, but they are still useful for proving non-existence.

• Disconnected graph: If the graph is disconnected, no Hamilton path exists (the path cannot jump between components).

• More than two degree-1 vertices: If the graph has three or more degree-1 vertices, no Hamilton path exists (a path has only two endpoints).

• Isolated vertex: A vertex of degree 0 is a special case it is its own component, so a graph with an isolated vertex and at least one other vertex is disconnected and has no Hamilton path.

• Bipartite imbalance of more than 1: If the graph is bipartite with part sizes m and n and |m − n| > 1, no Hamilton path exists (the path alternates between parts, so the part sizes can differ by at most 1).

• Cut-vertex obstruction (weaker form): If removing k vertices splits the graph into more than k + 1 components, no Hamilton path exists. (The "+1" is because a path has two endpoints rather than being a closed cycle.)

The obstructions are worth understanding as the "necessary conditions" for a Hamilton path. They are weaker than the cycle obstructions (two degree-1 vertices are allowed, and bipartite parts can differ by 1), which reflects the greater flexibility of an open path.

The bipartite condition is the most subtle of the obstructions. In a bipartite graph, every edge alternates between parts, so any path alternates between parts. A path of odd length (even number of vertices) has equal numbers from each part; a path of even length (odd number of vertices) has one more from the part where it starts and ends. So the part sizes can differ by at most 1. If they differ by more, no path can cover all vertices.

Worked Example 17 (Disconnected obstruction):
Consider a graph with vertices {1, 2, 3, 4} and edges {12, 34}.
- Two components: {1, 2} and {3, 4}.
- No edge connects the components.
- Conclusion: no Hamilton path.

The example is the simplest disconnected case. The graph is two disjoint edges, and no path can visit all four vertices. The example is worth studying because it is the most basic obstruction, and because the two-component structure is easy to see.

Worked Example 18 (Three degree-1 obstruction):
Consider a graph with vertices {1, 2, 3, 4, 5} and edges {12, 23, 34, 45, 25} plus a pendant edge {3, 6}.
- deg(1) = 1, deg(2) = 3, deg(3) = 3, deg(4) = 2, deg(5) = 2, deg(6) = 1.
- Wait, deg(1) = 1 (edge 12) and deg(6) = 1 (edge 36). That's two degree-1 vertices, not three.
- Let me add another pendant: edge {4, 7}.
- Now deg(1) = 1, deg(6) = 1, deg(7) = 1 (three degree-1 vertices).
- Conclusion: no Hamilton path (three degree-1 vertices, but only two path endpoints).

The example shows the three-degree-1 obstruction with a modified graph. The addition of a third pendant vertex creates a third degree-1 vertex, which is fatal. The example is worth studying because it shows how adding one edge can change the answer, and because the argument (only two endpoints) is clear.

Worked Example 19 (Bipartite imbalance of 2):
Consider K_{2,4}: parts of sizes 2 and 4, difference 2.
- No Hamilton path, because the parts differ by 2 (more than 1).
- A path alternates between parts, so it can use at most 1 more vertex from one part than the other. With a difference of 2, one part has 2 extra vertices that cannot be included.
- Conclusion: K_{2,4} has no Hamilton path.

The example shows the bipartite imbalance obstruction with a difference of 2. The graph has too many vertices in one part, and a path cannot cover them all. The example is worth studying because it shows the threshold (difference 1 is fine, difference 2 is fatal), and because K_{2,4} is a clean small example.

Worked Example 20 (Bipartite imbalance of 1):
Consider K_{2,3}: parts of sizes 2 and 3, difference 1.
- A Hamilton path exists: start in the size-3 part, alternate, and end in the size-3 part.
- Example: C → A → D → B → E (where {C, D, E} is the size-3 part and {A, B} is the size-2 part).
- The path uses 3 vertices from one part and 2 from the other, which is allowed (difference 1).
- Conclusion: K_{2,3} has a Hamilton path but no Hamilton cycle (unequal parts for the cycle).

The example shows the "difference 1" case. The path starts and ends in the larger part, which accounts for the extra vertex. The example is worth studying because it shows the positive case for paths and contrasts with the cycle condition (which requires equal parts).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. HAMILTON PATHS IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hamilton paths model problems where every location must be visited exactly once, but the route does not return to the start.

• Delivery routing (open): A delivery driver starting at the depot and ending at home, visiting every customer once. The route is a Hamilton path, not a cycle.

• Tour planning: A band touring cities without returning to the first city, or a politician visiting state capitals in a linear tour.

• Genome sequencing: The "Hamiltonian path" approach to genome assembly asks for a path through a graph that visits every vertex once, reconstructing the sequence. (The de Bruijn/Euler path approach is more common, but the Hamiltonian path formulation exists.)

• Tournament rankings: A directed Hamilton path in a tournament gives a ranking where each team beats the next, and Redei's theorem guarantees one always exists.

• Puzzle solving: Many pencil-and-paper puzzles ask for a path through a grid or graph that visits every cell once, which is a Hamilton path problem.

• Network traversal: In some network protocols, a linear traversal of all nodes is needed (visiting each once), which is a Hamilton path.

The open-route context is worth emphasizing because it is the main difference from Hamilton cycles. The cycle is for closed tours (return to start), and the path is for open tours (end somewhere else). Most real-world routing is open, which is why the path version is the more practically relevant of the two.

The tournament application is worth emphasizing because it is a clean, complete result. Redei's theorem says every tournament has a directed Hamilton path, which means every round-robin tournament has a "consistent ranking" (each team beats the next). This is a strong existence result, and it is one of the few cases where the Hamilton path question has a complete answer.

Worked Example 21 (Delivery routing open tour):
A delivery driver must visit 5 customers and end at home (not return to the depot). The road network is a complete graph, so a Hamilton path exists.
- The driver's route is a Hamilton path from the depot to home, visiting all 5 customers.
- The optimization (which path is shortest) is the "open TSP" or "Hamiltonian path problem" on a weighted graph.
- Conclusion: the open tour is a Hamilton path problem, not a cycle problem.

The example shows the delivery-routing application. The open tour is the natural model, and the Hamilton path is the structure. The example is worth studying because it shows the path version as the practical one, and because the optimization is a natural variant of the TSP.

Worked Example 22 (Tournament ranking):
A 5-team round-robin tournament has the following results: A beats B, C, D, E; B beats C, D, E; C beats D, E; D beats E; E beats no one (transitive tournament).
- The ranking A → B → C → D → E is a directed Hamilton path (each team beats the next).
- This is a perfect ranking (the tournament is transitive).
- Conclusion: Redei's theorem guarantees a directed Hamilton path, and in this case it is the obvious ranking.

The example shows a transitive tournament, where the Hamilton path is the ranking. The example is worth studying because it is the simplest tournament case, and because it shows the path as a ranking.

Worked Example 23 (Tournament with a cycle Redei's theorem):
A 4-team tournament has: A beats B, B beats C, C beats A (a 3-cycle), and D beats A, B, C (D is dominant).
- The ranking D → A → B → C is a directed Hamilton path (D beats A, A beats B, B beats C).
- Even though A, B, C form a cycle, the path linearizes them.
- Conclusion: Redei's theorem guarantees a directed Hamilton path in every tournament.

The example shows the theorem in a cyclic tournament. The path starts with the dominant team and then follows the cycle. The example is worth studying because it shows the theorem's power in a non-transitive case, and because the path is not the "obvious" ranking (there is no obvious ranking with a 3-cycle).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from confusing paths with cycles or from miscounting degree-1 vertices.

• Confusing a Hamilton path with a Hamilton cycle. A path is open (start ≠ end); a cycle is closed (start = end). A graph can have a path without a cycle (P₄), but not a cycle without a path (removing an edge from a cycle gives a path).

• Assuming a Hamilton cycle is needed for a Hamilton path. A graph with a Hamilton path does not necessarily have a Hamilton cycle (P₄, the 3×3 grid). The path condition is weaker.

• Miscounting degree-1 vertices. The threshold is "more than two" for paths (three or more is fatal), not "one" (as for cycles). A single degree-1 vertex kills a cycle but is fine for a path (it becomes an endpoint).

• Assuming a disconnected graph can have a Hamilton path. A path is a single connected structure, so a disconnected graph cannot have one. Connectivity is a basic necessary condition.

• Forgetting the bipartite imbalance condition. A bipartite graph with parts differing by more than 1 has no Hamilton path. K_{2,4} (difference 2) is non-Hamiltonian for this reason.

• Assuming a graph with two degree-1 vertices always has a Hamilton path. Two degree-1 vertices are necessary but not sufficient the rest of the graph must also be arranged so that a path can visit every vertex. For example, two degree-1 vertices attached to a star's leaves still leave too many leaves.

• Confusing directed and undirected Hamilton paths. In a tournament (directed complete graph), Redei's theorem guarantees a directed Hamilton path, but the undirected version is trivially true (the underlying complete graph has one). The directed version is the non-trivial theorem.

• Assuming the directed Hamilton path gives a unique ranking. Redei's theorem guarantees existence, not uniqueness. Many directed Hamilton paths may exist, and the theorem does not say which is "best."

• Forgetting that a Hamilton cycle yields a Hamilton path. Every Hamilton cycle becomes a Hamilton path when one edge is removed. This is a useful way to get a path from a cycle, but the converse (path implies cycle) is false.

• Applying the cycle obstructions to paths. The degree-1 obstruction for cycles is "one or more"; for paths it is "more than two." The bipartite obstruction for cycles is "unequal parts"; for paths it is "parts differ by more than 1." The path conditions are weaker.

Every one of these errors disappears if the path/cycle distinction is kept clear, the degree-1 threshold is remembered (more than two), and the bipartite condition is checked (difference ≤ 1 for paths).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A Hamilton path visits every vertex of a graph exactly once without necessarily returning to the start. A Hamilton cycle is the closed version.

• Every Hamilton cycle yields a Hamilton path when one edge is removed, but the reverse is not always true (P₄ has a path but no cycle).

• A graph with 3 or more vertices of degree 1 cannot have a Hamilton path (a path has only two endpoints).

• A graph with exactly 2 degree-1 vertices can have a Hamilton path, with the two degree-1 vertices as the endpoints.

• A disconnected graph can never have a Hamilton path (the path cannot jump between components).

• Bipartite graphs with unequal partition sizes (like a 3×3 grid) can have a Hamilton path (if sizes differ by 1) but never a Hamilton cycle.

• Bipartite graphs with part sizes differing by more than 1 have no Hamilton path either.

• Complete graphs K_n (n ≥ 2) always have Hamilton paths (any ordering works).

• Dirac's and Ore's theorems guarantee a Hamilton cycle (and hence a Hamilton path) under degree conditions, but the path condition is weaker and can hold without the cycle.

• Redei's Theorem: every tournament (directed complete graph) has a directed Hamilton path. This gives a "consistent ranking" where each team beats the next.

• The Hamilton path problem is NP-complete, just like the Hamilton cycle problem. No simple if-and-only-if condition is known.

• Hamilton paths model open routing problems (delivery, tours, genome sequencing) and tournament rankings.

• Do not confuse Hamilton paths (every VERTEX once) with Euler paths (every EDGE once). The two look similar but have very different characterizations and difficulty levels.

• The path obstructions are weaker than the cycle obstructions: two degree-1 vertices are allowed, and bipartite parts can differ by 1.
`,
  examples: [
    "A straight path graph P_5 (A-B-C-D-E) has a Hamilton path (A->B->C->D->E) but no Hamilton cycle.",
    "A star graph K_{1,3} has three degree-1 vertices, making a Hamilton path impossible.",
    "A 3 × 3 grid has a Hamilton path of length 8, even though it has no Hamilton cycle.",
    "In a 4-team round-robin tournament, if A beat B, B beat C, and C beat D, then A->B->C->D is a directed Hamilton path.",
    "Any graph with a vertex of degree 0 (an isolated vertex) and at least 2 vertices cannot have a Hamilton path.",
    "The path P₄ (1-2-3-4) has a Hamilton path 1 → 2 → 3 → 4 but no Hamilton cycle, because 4 is not adjacent to 1.",
    "A graph with exactly two degree-1 vertices (like P₅) can have a Hamilton path, with those two vertices as the endpoints.",
    "A T-shaped tree (center B connected to leaves A, C, D) has three degree-1 vertices, so no Hamilton path exists.",
    "A 4×4 grid is bipartite with equal parts (8 and 8), so it has both a Hamilton path and a Hamilton cycle.",
    "A 3×4 grid is bipartite with equal parts (6 and 6), so it has both a Hamilton path and a Hamilton cycle.",
    "K_{2,3} is bipartite with parts of sizes 2 and 3 (difference 1), so it has a Hamilton path but no Hamilton cycle.",
    "K_{2,4} is bipartite with parts of sizes 2 and 4 (difference 2), so it has neither a Hamilton path nor a Hamilton cycle.",
    "K₅ has a Hamilton path (any ordering of the 5 vertices) and a Hamilton cycle (any cyclic ordering).",
    "A path P₆ (6 vertices in a line) has exactly two degree-1 vertices and is itself a Hamilton path.",
    "A star K_{1,4} has four degree-1 vertices, so no Hamilton path exists (more than two endpoints).",
    "Redei's theorem: every tournament has a directed Hamilton path, even if the tournament contains cycles.",
    "A transitive 5-team tournament (A beats all, B beats all except A, etc.) has the directed Hamilton path A → B → C → D → E.",
    "A 4-team tournament with a 3-cycle among A, B, C and a dominant team D has the directed Hamilton path D → A → B → C.",
    "The TSP's open variant (the 'Hamiltonian path problem') asks for the shortest Hamilton path in a weighted complete graph, which is also NP-hard.",
    "The 3×3 grid has 5 vertices in one bipartite part and 4 in the other (difference 1), so a Hamilton path exists but a Hamilton cycle does not.",
    "A disconnected graph (two disjoint edges, for example) cannot have a Hamilton path, because the path must be connected.",
    "A graph with an isolated vertex plus other vertices is disconnected, so it cannot have a Hamilton path.",
    "Every Hamilton cycle contains a Hamilton path (remove one edge), but a Hamilton path does not imply a Hamilton cycle.",
    "The Hamilton path problem and the Hamilton cycle problem are computationally equivalent: a graph has a Hamilton cycle if and only if it has a Hamilton path between two adjacent vertices.",
    "A tree with more than two leaves has no Hamilton path, because the leaves are degree-1 vertices and a path has only two endpoints.",
    "The bipartite condition for Hamilton paths is 'part sizes differ by at most 1'; for Hamilton cycles it is 'part sizes are equal.'",
  ],
};

export default topic;