const topic = {
  id: "trees",
  title: "Trees",
  summary:
    "A tree is a connected graph with no cycles, always having n - 1 edges for n vertices; spanning trees and Kruskal's Algorithm find minimum-cost networks.",
  details: `
Trees are the simplest and most efficient connected networks in graph theory having just enough edges to keep every vertex connected with zero redundancy. They are used to design fiber-optic networks, power grids, organizational charts, and file directories. The defining property is minimal connectivity: a tree connects all its vertices using the fewest possible edges, and removing any edge disconnects it. This makes trees the natural model for any network where every connection must justify its cost.

The study of trees sits at the intersection of several earlier topics. A tree is a connected graph with no cycles, so it is the extreme case of "just barely connected" it has exactly n − 1 edges for n vertices, which is the minimum for connectivity. Every edge is a bridge, because removing any edge disconnects the tree. There is exactly one path between any two vertices, because a second path would create a cycle. These properties are all equivalent characterizations of a tree, and they are the foundation for spanning trees and minimum spanning trees, which are the optimization version of the topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PROPERTIES OF A TREE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Tree is a connected graph that contains NO cycles (and therefore no loops or multiple edges).
A Forest is a disconnected graph in which every component is a tree. Equivalently, a forest is an acyclic graph (it may be connected in which case it is a tree or disconnected).

Fundamental Properties of any Tree with n vertices:
1. It has EXACTLY n − 1 edges. (E = V − 1)
2. Every edge in a tree is a BRIDGE (removing any single edge disconnects the tree).
3. There is a UNIQUE path between any two vertices.
4. Adding any single edge between two existing vertices creates a cycle.
5. A tree with n ≥ 2 has at least two vertices of degree 1 (the leaves).

The properties are worth understanding as equivalent characterizations. Any one of them can be taken as the definition, and the others follow as theorems. The most common definition is "connected and acyclic," and the edge count (n − 1) is the most useful consequence. The uniqueness of paths is the property that makes trees useful for routing (there is no ambiguity about how to get from one vertex to another), and the bridge property is the property that makes trees fragile (every edge is critical).

The edge-count formula E = n − 1 is worth proving because it is the most-used fact about trees. The proof is by induction on n: a single vertex has 0 edges (base case), and adding a leaf to a tree with n − 1 vertices adds one vertex and one edge, preserving the formula. The formula also gives a quick test: a connected graph with n vertices and n − 1 edges is a tree (no cycles possible, since a cycle would require at least n edges).

The "at least two leaves" property is worth understanding because it is the basis for many inductive proofs about trees. Every tree with n ≥ 2 has at least two vertices of degree 1, because the sum of degrees is 2(n − 1) = 2n − 2, and if there were fewer than two leaves, the degree sum would be too small (each non-leaf has degree at least 2). The leaves are the "endpoints" of the tree, and they are the natural place to start many tree algorithms.

The forest concept is worth understanding as the disconnected analogue. A forest is a collection of trees, and its edge count is n − c, where c is the number of components. A connected forest is a tree, and a tree is the special case c = 1. The forest is the natural generalization, and it appears in spanning forest problems (where the graph is disconnected and no spanning tree exists).

Worked Example 1 (Edge count of a tree):
A tree has 14 vertices. How many edges does it have?
- Use E = n − 1: 14 − 1 = 13 edges.
- Conclusion: the tree has 13 edges.

The example is the simplest application of the edge-count formula. The formula is a direct consequence of the definition, and the computation is trivial. The example is worth studying because it is the most basic tree computation, and because the formula is used in every spanning-tree problem.

Worked Example 2 (Removing edges to form a tree):
A connected graph has 9 vertices and 12 edges. How many edges must be removed to turn it into a tree?
- A tree with 9 vertices has 9 − 1 = 8 edges.
- Number of edges to remove = 12 − 8 = 4 edges (without disconnecting the graph).
- Conclusion: 4 edges must be removed, and the removal must be done carefully to preserve connectivity.

The example shows the "edge-reduction" view of spanning trees. Every connected graph can be reduced to a tree by removing edges that lie on cycles, and the number of removals is E − (n − 1). The example is worth studying because it shows the relationship between a graph and its spanning trees, and because the "remove cycle edges" process is the basis for finding spanning trees.

Worked Example 3 (A tree with exactly two leaves):
Consider the path P₅ with vertices 1, 2, 3, 4, 5 and edges 12, 23, 34, 45.
- Degrees: deg(1) = 1, deg(2) = 2, deg(3) = 2, deg(4) = 2, deg(5) = 1.
- Exactly two leaves (1 and 5).
- Edges = 5 − 1 = 4.
- The path is a tree (connected, acyclic).
- Conclusion: P₅ is a tree with exactly two leaves.

The example shows a tree with the minimum number of leaves. A path is the "most linear" tree, and it has exactly two leaves (the endpoints). The example is worth studying because it is the simplest tree shape, and because the two-leaf case is the minimum (every tree has at least two leaves).

Worked Example 4 (A tree with more leaves the star):
Consider the star K_{1,4}: center 1 connected to leaves 2, 3, 4, 5.
- Degrees: deg(1) = 4, deg(2) = deg(3) = deg(4) = deg(5) = 1.
- Four leaves (2, 3, 4, 5).
- Edges = 5 − 1 = 4.
- The star is a tree (connected, acyclic).
- Conclusion: K_{1,4} is a tree with four leaves.

The example shows a tree with many leaves. The star is the "most bushy" tree, with one high-degree center and many leaves. The example is worth studying because it contrasts with the path, and because the star is the extreme case of many leaves.

Worked Example 5 (Adding an edge to a tree creates a cycle):
Consider the path P₄ with vertices 1, 2, 3, 4 and edges 12, 23, 34.
- Add the edge 14.
- The result is the cycle 1-2-3-4-1.
- Conclusion: adding an edge between two existing vertices creates a cycle (the new edge plus the unique path between its endpoints).

The example shows the cycle-creation property. The new edge 14 plus the path 1-2-3-4 forms a cycle. The example is worth studying because it shows why trees are "maximally acyclic" any additional edge creates a cycle.

Worked Example 6 (Every edge in a tree is a bridge):
Consider the path P₄ with edges 12, 23, 34.
- Remove edge 23: the graph splits into {1, 2} and {3, 4}, disconnected.
- Remove edge 12: the graph splits into {1} and {2, 3, 4}, disconnected.
- Remove edge 34: the graph splits into {1, 2, 3} and {4}, disconnected.
- Conclusion: every edge is a bridge.

The example shows the bridge property. Every edge removal disconnects the tree, which is the definition of a bridge. The example is worth studying because it is the simplest tree where every edge is a bridge, and because the property is universal for trees.

Worked Example 7 (Unique paths):
Consider a tree with vertices {1, 2, 3, 4, 5} and edges 12, 13, 34, 35 (a tree with center 1 connected to 2 and 3, and 3 connected to 4 and 5).
- Path from 2 to 4: 2 → 1 → 3 → 4. (Unique.)
- Path from 2 to 5: 2 → 1 → 3 → 5. (Unique.)
- Path from 4 to 5: 4 → 3 → 5. (Unique.)
- Conclusion: there is exactly one path between any pair of vertices.

The example shows the unique-path property. The tree structure forces a single route between any two vertices, because a second route would create a cycle. The example is worth studying because uniqueness of paths is the property that makes trees useful for routing and because it is an equivalent characterization of trees.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SPANNING TREES AND MINIMUM SPANNING TREES (MST)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Spanning Tree of a connected graph G is a subgraph that:
• Includes ALL vertices of G, and
• Forms a tree (connected, no cycles, n − 1 edges).

In a weighted connected graph (such as towns connected by potential fiber-optic cable routes with installation costs), a Minimum Spanning Tree (MST) is a spanning tree with the SMALLEST possible total edge weight.

The spanning tree concept is worth understanding as the "skeleton" of a connected graph. Every connected graph has at least one spanning tree (obtained by repeatedly removing cycle edges until no cycles remain), and the spanning tree touches every vertex while using the minimum number of edges. The spanning tree is the natural model for any network where every vertex must be connected, but not every edge is needed.

The minimum spanning tree is the optimization version: among all spanning trees, find the one with the smallest total weight. The MST is the cheapest way to connect all vertices, which makes it the natural model for infrastructure design (fiber-optic cables, power lines, pipelines, road networks). The MST is also one of the few optimization problems on graphs that has an efficient exact algorithm (Kruskal's and Prim's), which is why it is a standard topic in discrete mathematics.

The MST is worth distinguishing from the TSP. The TSP asks for the minimum-weight Hamilton cycle (a closed tour that visits every vertex once). The MST asks for the minimum-weight spanning tree (a connected acyclic subgraph that touches every vertex). The TSP is NP-hard; the MST is polynomial-time solvable. The difference is the cycle condition: the TSP requires a cycle, the MST forbids cycles. The MST is the "acyclic" version of the connection problem, and the TSP is the "cyclic" version.

Worked Example 8 (A spanning tree of a square):
Consider the square with vertices {1, 2, 3, 4} and edges {12, 23, 34, 41}.
- A spanning tree is a subgraph with all 4 vertices and 4 − 1 = 3 edges, connected and acyclic.
- One spanning tree: edges {12, 23, 34} (a path 1-2-3-4).
- Another spanning tree: edges {12, 23, 41} (a path 4-1-2-3).
- Another: edges {12, 34, 41} (a path 2-1-4-3).
- Conclusion: the square has multiple spanning trees, each with 3 edges.

The example shows the multiple spanning trees of a simple graph. The square has 4 spanning trees (one for each edge removed, since removing any edge leaves a tree). The example is worth studying because it shows that spanning trees are not unique, and because the count is easy to verify.

Worked Example 9 (A weighted graph's MST):
Consider a weighted graph with vertices {A, B, C, D} and weights:
  A-B = 1, A-C = 4, A-D = 3, B-C = 2, B-D = 5, C-D = 6.
Find the MST.
- Sort edges: A-B (1), B-C (2), A-D (3), A-C (4), B-D (5), C-D (6).
- Kruskal's: pick A-B (1), pick B-C (2), pick A-D (3). Now 3 edges for 4 vertices   done.
- MST edges: {A-B, B-C, A-D}, total weight = 1 + 2 + 3 = 6.
- Conclusion: the MST has weight 6.

The example shows a complete MST computation. The MST uses the three cheapest edges that do not create a cycle, and the total weight is 6. The example is worth studying because it is the standard MST computation, and because the result can be verified by checking that no cheaper spanning tree exists.

Worked Example 10 (A weighted graph with a tie):
Consider a weighted graph with vertices {A, B, C, D} and weights:
  A-B = 1, A-C = 1, A-D = 2, B-C = 2, B-D = 3, C-D = 3.
Find an MST.
- Sort edges: A-B (1), A-C (1), A-D (2), B-C (2), B-D (3), C-D (3).
- Kruskal's: pick A-B (1), pick A-C (1), pick A-D (2). Now 3 edges for 4 vertices   done.
- MST edges: {A-B, A-C, A-D}, total weight = 1 + 1 + 2 = 4.
- Alternative: pick A-B (1), pick A-C (1), pick B-C (2)? No, B-C would create the cycle A-B-C-A. Skip B-C (2), pick A-D (2). Same total weight 4.
- Conclusion: the MST weight is 4, and there may be multiple MSTs with the same weight.

The example shows the tie-breaking case. The MST weight is unique (4), but the MST itself may not be unique (there can be multiple spanning trees with the same minimum weight). The example is worth studying because it shows that "minimum" refers to the weight, not to the tree, and because ties are common in real weighted graphs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. KRUSKAL'S ALGORITHM (FINDING AN MST)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Kruskal's Algorithm finds an exact Minimum Spanning Tree in three simple steps:
Step 1: Sort all edges in order from SMALLEST weight to LARGEST weight.
Step 2: Pick the cheapest remaining edge and add it to the tree UNLESS adding it creates a cycle (if it creates a cycle, skip it).
Step 3: Stop as soon as you have selected n − 1 edges (where n is the number of vertices).

Kruskal's Algorithm is worth understanding as a "greedy with a safety rule" algorithm, exactly analogous to the Sorted Edges heuristic for TSP. The greedy part is: take the cheapest available edge. The safety rule is: never add an edge that creates a cycle, because a spanning tree must be acyclic. The algorithm is guaranteed to find an optimal MST (unlike the TSP heuristics, which are not guaranteed optimal), and the proof is a classic exchange argument: any edge that Kruskal's picks can be shown to be part of some MST.

The algorithm is worth contrasting with Prim's Algorithm, which builds the MST vertex by vertex rather than edge by edge. Prim's starts at an arbitrary vertex and repeatedly adds the cheapest edge connecting the current tree to an unvisited vertex. Both algorithms produce an MST, and both are correct the choice between them depends on the graph representation and the implementation details. Kruskal's is often easier to explain and implement, while Prim's is often faster on dense graphs.

The "cycle" check in Kruskal's is the subtle part. An edge creates a cycle if and only if its two endpoints are already connected in the current forest. This can be checked efficiently with a union-find (disjoint-set) data structure, which is why Kruskal's Algorithm is a standard application of union-find in computer science. The union-find structure maintains the connected components of the current forest and supports "find" (which component is a vertex in?) and "union" (merge two components) operations in nearly constant time.

The stopping condition (n − 1 edges) is worth understanding. A spanning tree on n vertices has exactly n − 1 edges, so once Kruskal's has selected n − 1 edges without creating a cycle, it has a spanning tree. The algorithm does not need to examine the remaining edges, which is why it can stop early.

Worked Example 11 (Kruskal's Algorithm on 4 offices):
Connect 4 offices (A, B, C, D) with cable costs:
  A-B: 4,  A-C: 2,  B-C: 5,  B-D: 10,  C-D: 3.
Step 1: Sort edges: A-C (2), C-D (3), A-B (4), B-C (5), B-D (10).
Step 2: We need 4 − 1 = 3 edges:
  • Pick A-C (2). (No cycle)
  • Pick C-D (3). (No cycle)
  • Pick A-B (4). (No cycle   and we now have 3 edges!)
Step 3: Stop! (Note: B-C and B-D are not needed.)
Total minimum cost = 2 + 3 + 4 = 9.

The example is the standard Kruskal's computation. The algorithm picks the three cheapest edges that do not create a cycle, and the result is the MST. The example is worth studying because it shows every step of the algorithm, and because the early stopping (before examining all edges) illustrates the efficiency of the approach.

Worked Example 12 (Kruskal's Algorithm where a cycle is skipped):
Consider a weighted graph with vertices {A, B, C, D, E} and weights:
  A-B = 1, B-C = 2, C-A = 3, A-D = 4, D-E = 5, C-E = 6, B-E = 7, A-E = 8.
Find the MST.
- Sort edges: A-B (1), B-C (2), C-A (3), A-D (4), D-E (5), C-E (6), B-E (7), A-E (8).
- Kruskal's: 
  • Pick A-B (1).
  • Pick B-C (2).
  • Skip C-A (3)   would create cycle A-B-C-A.
  • Pick A-D (4).
  • Pick D-E (5). Now 4 edges for 5 vertices   done.
- MST edges: {A-B, B-C, A-D, D-E}, total weight = 1 + 2 + 4 + 5 = 12.
- Conclusion: the MST has weight 12.

The example shows Kruskal's skipping a cycle-creating edge. The edge C-A (3) is skipped because it would close the triangle A-B-C, and the algorithm proceeds to the next cheapest edges. The example is worth studying because the skip is the key mechanic of the algorithm, and because the result can be verified against the total.

Worked Example 13 (Kruskal's Algorithm with a disconnected graph):
Consider a graph with vertices {A, B, C, D} and edges {A-B (1), C-D (2)} only (two disjoint edges).
- The graph is disconnected, so no spanning tree exists.
- Kruskal's would pick A-B (1) and C-D (2), giving 2 edges for 4 vertices. But a spanning tree needs 3 edges, so Kruskal's stops with a spanning forest (two trees, one on {A, B} and one on {C, D}).
- Conclusion: for a disconnected graph, Kruskal's produces a minimum spanning forest, not a spanning tree.

The example shows the disconnected case. Kruskal's Algorithm works on disconnected graphs too, but it produces a spanning forest (one tree per component) rather than a single spanning tree. The example is worth studying because it shows the algorithm's behavior beyond the connected case, and because the spanning forest is the natural generalization.

Worked Example 14 (Kruskal's Algorithm on a larger graph):
Consider 5 towns with the following cable costs:
  A-B = 2, A-C = 3, B-C = 4, B-D = 5, C-D = 6, C-E = 7, D-E = 8, A-D = 9, B-E = 10.
Find the MST.
- Sort edges: A-B (2), A-C (3), B-C (4), B-D (5), C-D (6), C-E (7), D-E (8), A-D (9), B-E (10).
- Kruskal's:
  • Pick A-B (2).
  • Pick A-C (3).
  • Skip B-C (4)   would create cycle A-B-C-A.
  • Pick B-D (5).
  • Pick C-E (7). Now 4 edges for 5 vertices   done.
- MST edges: {A-B, A-C, B-D, C-E}, total weight = 2 + 3 + 5 + 7 = 17.
- Conclusion: the MST has weight 17.

The example shows a larger Kruskal's computation with a cycle skip. The algorithm picks four edges for five vertices, skipping B-C. The example is worth studying because it exercises the full algorithm on a non-trivial graph, and because the result (weight 17) can be verified by checking that no cheaper spanning tree exists.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PROPERTIES OF MINIMUM SPANNING TREES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The MST has several properties worth understanding, because they explain why Kruskal's Algorithm works and why MSTs are useful.

• The MST is a spanning tree, so it has n − 1 edges and connects all n vertices with no cycles.

• The MST minimizes the total edge weight among all spanning trees. It does not necessarily minimize the maximum edge weight (that is the "minimum bottleneck spanning tree" problem), and it does not necessarily minimize the number of edges (all spanning trees have n − 1 edges).

• The MST is not necessarily unique. If there are ties in the edge weights, multiple spanning trees can have the same minimum total weight. The MST weight is unique, but the MST itself may not be.

• The cut property: for any partition of the vertices into two non-empty sets, the minimum-weight edge crossing the partition is in some MST. This property is the basis for both Kruskal's and Prim's algorithms.

• The cycle property: for any cycle in the graph, the maximum-weight edge in the cycle is not in any MST. This property is the basis for the "reverse-delete" algorithm (start with all edges, delete the maximum-weight edge in any cycle, repeat).

The cut and cycle properties are worth understanding as the theoretical foundation of the MST algorithms. The cut property says that the cheapest edge across any cut is safe to include (there is an MST containing it), which is exactly what Kruskal's does at each step. The cycle property says that the most expensive edge in any cycle is safe to exclude, which is the basis for the alternative algorithms.

Worked Example 15 (Cut property):
Consider the graph from Worked Example 9 with vertices {A, B, C, D} and weights A-B=1, A-C=4, A-D=3, B-C=2, B-D=5, C-D=6.
- Partition the vertices into {A, B} and {C, D}.
- Edges crossing the partition: A-C (4), A-D (3), B-C (2), B-D (5).
- Minimum crossing edge: B-C (2).
- By the cut property, B-C is in some MST.
- The MST from Worked Example 9 is {A-B, B-C, A-D}, which does contain B-C.
- Conclusion: the cut property holds.

The example illustrates the cut property. The cheapest edge across the cut {A, B} vs. {C, D} is B-C, and it is indeed in the MST. The example is worth studying because it shows the cut property in action, and because it explains why Kruskal's greedy choice is safe.

Worked Example 16 (Cycle property):
Consider the cycle A-B-C-A in the graph from Worked Example 9, with edge weights A-B=1, B-C=2, A-C=4.
- The maximum-weight edge in the cycle is A-C (4).
- By the cycle property, A-C is not in any MST.
- The MST from Worked Example 9 is {A-B, B-C, A-D}, which does not contain A-C.
- Conclusion: the cycle property holds.

The example illustrates the cycle property. The most expensive edge in the triangle is A-C, and it is excluded from the MST. The example is worth studying because it explains why Kruskal's skips cycle-creating edges, and because the cycle property gives a "safe to exclude" rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. TREES IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Trees and MSTs model a wide range of real-world networks.

• Fiber-optic and cable networks: The MST gives the cheapest way to connect all locations without redundant cabling. The tree structure ensures every location is connected, and the MST minimizes the total cost.

• Power grids: The MST gives the cheapest way to connect all substations without redundant transmission lines. (In practice, power grids often include redundant lines for reliability, but the MST is the starting point.)

• Road and rail networks: The MST gives the cheapest way to connect all towns without redundant roads. (In practice, road networks have cycles for redundancy, but the MST is the "skeleton.")

• Organizational charts: A company's hierarchy is a tree, with the CEO at the root and employees at the leaves. The tree structure captures the reporting relationships.

• File directories: A computer's file system is a tree, with the root directory at the top and files at the leaves. The tree structure captures the containment relationships.

• Decision trees: A decision tree is a tree where internal nodes are decisions and leaves are outcomes. The tree structure captures the logical structure of a decision process.

• Phylogenetic trees: An evolutionary tree is a tree where leaves are species and internal nodes are common ancestors. The tree structure captures the evolutionary relationships.

The variety of applications is worth emphasizing because it explains why trees are so important. The tree is the simplest connected structure, and many real-world networks are either trees or can be approximated by trees. The MST is the optimization version, and it is the standard tool for network design.

Worked Example 17 (Fiber-optic network):
A company needs to connect 6 offices with fiber-optic cable. The costs between office pairs are known, and the company wants the cheapest network that connects all offices. The solution is the MST of the 6-office weighted graph, which has 5 cable segments (6 − 1 = 5). The MST minimizes the total cable cost.

The example shows the fiber-optic application. The MST is the natural model, and the tree structure (n − 1 edges) is the minimum for connectivity. The example is worth studying because it is the most common MST application, and because the cost minimization is the natural objective.

Worked Example 18 (Organizational chart):
A company has 10 employees, with 1 CEO and 9 others. The reporting relationships form a tree with the CEO at the root. The tree has 10 vertices and 9 edges (each non-CEO reports to exactly one manager). There is a unique chain of command from the CEO to any employee.

The example shows the organizational chart as a tree. The tree structure captures the reporting hierarchy, and the unique-path property means there is exactly one chain of command. The example is worth studying because it shows a tree that is not weighted, and because the hierarchy is a natural tree structure.

Worked Example 19 (File directory):
A computer's file system has a root directory and nested subdirectories. The structure is a tree: the root is the top, directories are internal nodes, and files are leaves. Every file has a unique path from the root, which is the unique-path property of trees.

The example shows the file system as a tree. The tree structure captures the containment hierarchy, and the unique-path property means every file has a unique address. The example is worth studying because it shows a tree that is deeply nested, and because the file system is a familiar example.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from miscounting edges or misapplying Kruskal's Algorithm.

• Using E = n instead of E = n − 1. A tree with n vertices has n − 1 edges, not n. Using n overcounts by one and gives a graph with a cycle.

• Assuming a connected graph with n − 1 edges is a tree without checking. A connected graph with n vertices and n − 1 edges is always a tree (because a cycle would require at least n edges). But a disconnected graph with n − 1 edges is not a tree (it is a forest with cycles? No, it is a forest, not a tree). The "connected" hypothesis is essential.

• Assuming a graph with n − 1 edges and no cycles is connected. An acyclic graph with n vertices and n − 1 edges is a tree if and only if it is connected. A disconnected acyclic graph with n vertices has fewer than n − 1 edges. So the combination "n − 1 edges and acyclic" implies connected, and hence a tree. But the combination "n − 1 edges and no cycles" is already a tree the connectivity follows from the edge count and acyclicity. The subtle point is that both conditions must be checked, or one must be derived.

• Forgetting that every edge in a tree is a bridge. Removing any edge from a tree disconnects it. This is a defining property, and forgetting it can lead to wrong conclusions about tree connectivity.

• Adding an edge to a tree without expecting a cycle. Any edge added between two existing vertices creates a cycle (the new edge plus the unique path between its endpoints). The cycle property is a consequence of the unique-path property.

• Applying Kruskal's Algorithm without the cycle check. The cycle check is essential: without it, the algorithm would add edges that create cycles, and the result would not be a spanning tree. The cycle check is what makes the algorithm correct.

• Applying Kruskal's Algorithm to a disconnected graph and expecting a spanning tree. A disconnected graph has no spanning tree (a spanning tree must connect all vertices). Kruskal's produces a spanning forest instead, which is a tree for each component.

• Assuming the MST is unique. The MST weight is unique, but the MST itself may not be (ties in edge weights can produce multiple MSTs). The MST is unique if all edge weights are distinct.

• Confusing the MST with the shortest path tree. The MST minimizes the total edge weight of a spanning tree; the shortest path tree minimizes the distance from a root to every other vertex. The two are different trees, even on the same graph.

• Forgetting that Kruskal's is exact, unlike TSP heuristics. Kruskal's Algorithm always finds an optimal MST there is no approximation. This is a key difference from the TSP heuristics (Nearest Neighbor, Sorted Edges), which are approximate.

• Using Prim's and Kruskal's interchangeably without checking the graph representation. Both produce an MST, but their running times differ: Kruskal's is O(E log E) (dominated by sorting), and Prim's is O(E + V log V) with a binary heap. The choice depends on the graph density.

Every one of these errors disappears if the edge-count formula is applied correctly (E = n − 1), the connectivity and acyclicity conditions are checked, and Kruskal's Algorithm is applied with its full rules (including the cycle check).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A tree is a connected graph with no cycles; a tree with n vertices always has n − 1 edges. A forest is a disconnected acyclic graph (a collection of trees).

• Every edge in a tree is a bridge, and there is a unique path between any two vertices. Adding any edge between existing vertices creates a cycle.

• A spanning tree connects all vertices of a graph using n − 1 edges and no cycles. Every connected graph has at least one spanning tree.

• A Minimum Spanning Tree (MST) is a spanning tree with the smallest possible total edge weight. The MST is the cheapest way to connect all vertices.

• Kruskal's Algorithm finds an exact MST: sort edges by weight, add the cheapest edge that does not create a cycle, and stop when n − 1 edges have been added.

• Kruskal's Algorithm is guaranteed to find an optimal MST (unlike TSP heuristics, which are approximate). The cycle check is what makes the algorithm correct.

• The cut property (the cheapest edge across any cut is in some MST) and the cycle property (the most expensive edge in any cycle is in no MST) are the theoretical foundations of the MST algorithms.

• The MST is not necessarily unique, but the MST weight is. Ties in edge weights can produce multiple MSTs.

• Trees model fiber-optic networks, power grids, organizational charts, file directories, decision trees, and phylogenetic trees. The MST is the standard tool for network design.

• Kruskal's Algorithm works on disconnected graphs too, producing a minimum spanning forest (one tree per component).

• The MST is different from the shortest path tree: the MST minimizes total edge weight, while the shortest path tree minimizes distance from a root.

• The edge-count formula E = n − 1 is the most-used fact about trees, and it is the basis for checking whether a graph is a tree.

• Trees are the "minimal connected" graphs: they have just enough edges to connect all vertices, with zero redundancy. This makes them the natural model for networks where every connection must justify its cost.
`,
  examples: [
    "A tree with 25 vertices has exactly 25 - 1 = 24 edges.",
    "A graph with 6 vertices and 5 edges is a tree if and only if it is connected (or has no cycles).",
    "Removing 1 edge from a tree splits it into 2 smaller trees (a forest of 2 components).",
    "To connect 7 buildings with the cheapest network cable, a Minimum Spanning Tree will use exactly 6 cable segments.",
    "Unlike TSP heuristics, Kruskal's Algorithm is guaranteed to find the exact minimum-cost spanning tree.",
    "A path P₅ is a tree with 5 vertices and 4 edges, and it has exactly two leaves (the endpoints).",
    "A star K_{1,4} is a tree with 5 vertices and 4 edges, and it has four leaves.",
    "Adding edge 14 to the path P₄ (1-2-3-4) creates the cycle 1-2-3-4-1.",
    "Every edge in a tree is a bridge: removing any edge disconnects the tree.",
    "A square has 4 spanning trees, one for each edge that can be removed.",
    "On a 4-vertex weighted graph with A-B=1, A-C=4, A-D=3, B-C=2, B-D=5, C-D=6, the MST is {A-B, B-C, A-D} with weight 1+2+3=6.",
    "On 4 offices with costs A-B=4, A-C=2, B-C=5, B-D=10, C-D=3, Kruskal's picks A-C (2), C-D (3), A-B (4) for a total of 9.",
    "On a 4-vertex graph with A-B=1, A-C=1, A-D=2, B-C=2, B-D=3, C-D=3, the MST weight is 4, and there are multiple MSTs.",
    "Kruskal's skips edge C-A (3) when it would create the cycle A-B-C-A, and proceeds to the next cheapest edge.",
    "On a disconnected graph with only edges A-B (1) and C-D (2), Kruskal's produces a spanning forest, not a spanning tree.",
    "The cut property: the cheapest edge across a cut is in some MST; on the graph with A-B=1, A-C=4, A-D=3, B-C=2, B-D=5, C-D=6, the cut {A,B} vs {C,D} has minimum crossing edge B-C (2), which is in the MST.",
    "The cycle property: the most expensive edge in a cycle is in no MST; in the triangle A-B-C-A with weights 1, 2, 4, the edge A-C (4) is excluded from the MST.",
    "A company connecting 6 offices with fiber-optic cable uses an MST with 6 - 1 = 5 cable segments.",
    "An organizational chart with 10 employees and a CEO is a tree with 10 vertices and 9 edges.",
    "A file directory is a tree: the root is at the top, directories are internal nodes, and files are leaves, with a unique path from the root to each file.",
    "Kruskal's Algorithm runs in O(E log E) time, dominated by sorting the edges; Prim's Algorithm runs in O(E + V log V) time with a binary heap.",
    "A connected graph with n vertices and n - 1 edges is always a tree (a cycle would require at least n edges).",
    "A disconnected acyclic graph with n vertices has fewer than n - 1 edges (a forest with c components has n - c edges).",
    "The MST minimizes total edge weight, not the maximum edge weight; the minimum bottleneck spanning tree is a different problem.",
    "Kruskal's Algorithm always finds an optimal MST; unlike the TSP heuristics (Nearest Neighbor, Sorted Edges), it has no approximation error.",
  ],
};

export default topic;