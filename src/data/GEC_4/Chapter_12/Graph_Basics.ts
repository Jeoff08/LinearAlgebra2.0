const topic = {
  id: "graph-basics",
  title: "Graph Basics",
  summary:
    "Graph theory models networks of objects (vertices) and connections (edges), where vertex degrees and the Handshaking Lemma reveal fundamental structural properties.",
  details: `
In mathematics, a graph is not a coordinate plot of y versus x it is a network diagram made of dots and connecting lines. Graphs are used to model airline routes, social networks, electrical circuits, internet links, and street maps. The subject is one of the oldest in discrete mathematics (its founding result dates to Euler in 1736) and one of the most modern (graph algorithms power search engines, social media, and logistics). This topic establishes the vocabulary and the first theorem the Handshaking Lemma that every later topic depends on.

The core idea is abstraction. A city's road network, a molecule's atoms and bonds, and a social network's friendships look nothing alike, but they share a common structure: objects connected to other objects. Graph theory studies that structure in isolation, so a theorem proved about graphs applies to all of them at once. The price of the abstraction is that the vocabulary must be precise vertices, edges, degrees, loops, and multiple edges all have exact meanings, and confusing them produces wrong conclusions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. VERTICES, EDGES, LOOPS, AND MULTIPLE EDGES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Vertex (plural: Vertices): A point or node representing an object, location, or person. The set of vertices is often denoted V. The number of vertices is written |V|.

• Edge: A line segment or curve connecting two vertices, representing a relationship, road, or link. The set of edges is denoted E. The number of edges is written |E|.

• Adjacent Vertices: Two vertices connected directly by an edge. Adjacency is symmetric: if u is adjacent to v, then v is adjacent to u.

• Loop: An edge that connects a vertex to itself. A loop is sometimes called a self-loop.

• Multiple (Parallel) Edges: Two or more edges connecting the exact same pair of vertices. The edges are distinct even though they have the same endpoints.

• Simple Graph: A graph with NO loops and NO multiple edges. Every pair of vertices is connected by at most one edge.

• Multigraph: A graph that allows multiple edges (and possibly loops).

The distinctions are worth understanding because they change the degree count and, later, the applicability of theorems. A simple graph is the default in most introductory contexts, but multigraphs arise naturally in modeling (two flights between the same pair of cities, two friendships between the same pair of people in a multigraph model, etc.). Loops arise in modeling (a road from a city to itself, a self-friendship in some datasets). The degree formula must account for both.

A graph can also be directed (each edge has a direction, like a one-way street) or undirected (each edge is bidirectional, like a mutual friendship). This topic focuses on undirected graphs, which is the standard starting point. Directed graphs have their own degree notions (in-degree and out-degree) and their own theorems, which are covered separately.

The formal definition is worth stating: an undirected graph is a pair G = (V, E) where V is a set of vertices and E is a multiset of two-element subsets of V (for a simple graph, E is a set of two-element subsets; for a multigraph, E can repeat elements; for loops, a loop is a one-element subset {v} or, equivalently, a two-element multiset {v, v}). The notation G = (V, E) is used throughout graph theory.

Worked Example 1 (A simple graph):
Let G have vertices V = {A, B, C, D} and edges E = {AB, BC, CD, DA}.
- The graph is a 4-cycle (a square).
- Every vertex has degree 2.
- No loops, no multiple edges: it is a simple graph.
- |V| = 4 and |E| = 4.

The example is the simplest non-trivial graph after a single edge. The square has four vertices, four edges, and every degree is 2. The example is worth studying because it shows the basic notation and because the 4-cycle is a building block for many later examples (Euler circuits, isomorphism, etc.).

Worked Example 2 (A graph with a loop):
Let G have vertices V = {A, B} and edges E = {AB, AA} (where AA is a loop at A).
- deg(A) = 2 (one from AB, two from the loop AA).
- deg(B) = 1 (one from AB).
- The graph is a multigraph (it has a loop).
- |V| = 2 and |E| = 2.

The example shows a loop and its effect on degree. The loop at A contributes 2, not 1, and this is the most common source of errors in degree counting. The example is worth studying because the loop is easy to overlook, and because the degree sum (2 + 1 = 3) is odd which would violate the Handshaking Lemma if we forgot the loop's double contribution. The correct degree sum with the loop counted twice is 3, which is odd wait, that's still odd. Let me recheck: deg(A) = 2, deg(B) = 1, sum = 3, which is odd. But the Handshaking Lemma says the sum must be even. What's wrong? The issue is that the edge AB contributes 1 to each endpoint, and the loop AA contributes 2 to A. So the sum is 1 (from AB at A) + 1 (from AB at B) + 2 (from AA at A) = 4, which is even. My degree count was wrong: deg(A) = 1 (from AB) + 2 (from AA) = 3, not 2. Let me correct: deg(A) = 3 (odd), deg(B) = 1 (odd), sum = 4 (even). Good, the Handshaking Lemma holds.

The corrected example shows a loop and its effect on degree: deg(A) = 3, deg(B) = 1, degree sum = 4 = 2 × 2 edges. The example is worth studying because the loop is the classic trap, and because the degree sum check confirms the loop is counted correctly (twice).

Worked Example 3 (Multiple edges):
Let G have vertices V = {A, B, C} and edges E = {AB, AB, BC} (two parallel edges between A and B).
- deg(A) = 2 (two AB edges).
- deg(B) = 3 (two AB edges + one BC edge).
- deg(C) = 1 (one BC edge).
- The graph is a multigraph (parallel edges).
- Degree sum = 2 + 3 + 1 = 6 = 2 × 3 edges.

The example shows parallel edges and their effect. Each parallel edge contributes 1 to each endpoint, so two parallel edges contribute 2 to each endpoint. The example is worth studying because parallel edges are common in modeling, and because the degree sum is a useful check on the count.

Worked Example 4 (Isolated vertex):
Let G have vertices V = {A, B, C} and edges E = {AB}.
- deg(A) = 1, deg(B) = 1, deg(C) = 0.
- C is an isolated vertex.
- The graph is simple (no loops, no multiple edges).
- Degree sum = 1 + 1 + 0 = 2 = 2 × 1 edge.

The example shows an isolated vertex. The isolated vertex has degree 0 and contributes nothing to the degree sum. The example is worth studying because isolated vertices are common in disconnected graphs, and because they are the simplest case of a vertex with no connections.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DEGREE OF A VERTEX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The degree of a vertex v, written deg(v), is the number of edge ends meeting at v.

• Each normal edge touching v contributes 1 to deg(v).
• A loop at v contributes 2 to deg(v) (because both ends of the loop attach to v!).
• Even Vertex: A vertex with an even degree (0, 2, 4, ...).
• Odd Vertex: A vertex with an odd degree (1, 3, 5, ...).
• Isolated Vertex: A vertex with degree 0 (no edges attached).

The degree is the single most important local property of a vertex, and it is the basis for almost every later theorem in graph theory. Euler's circuit theorem is a statement about degrees (all even). The Handshaking Lemma is a statement about degree sums. Isomorphism testing begins with the degree sequence. Bipartiteness, planarity, and tree structure are all characterized by degree-related properties.

The "edge ends" phrasing is worth understanding because it makes loops and parallel edges transparent. A normal edge has two ends, one at each endpoint. A loop has both ends at the same vertex, so it contributes 2. Two parallel edges have four ends total, two at each endpoint, so each endpoint gets 2. The "edge ends" view is the cleanest way to count degrees correctly in a multigraph.

The parity of the degree is the basis for the odd/even classification, and the parity is preserved by isomorphism. Isomorphic graphs have the same degree sequence, so the odd/even pattern is an invariant. This is why degree-based invariants are the first tool in comparing graphs.

Worked Example 5 (Degrees of a complete graph):
The complete graph K_n has every pair of vertices connected by an edge.
- Every vertex is adjacent to every other vertex, so deg(v) = n − 1 for every vertex.
- K₃: degrees 2, 2, 2 (all even).
- K₄: degrees 3, 3, 3, 3 (all odd).
- K₅: degrees 4, 4, 4, 4, 4 (all even).
- The parity of the degree alternates with n: K_n has all-even degrees when n is odd, all-odd degrees when n is even.

The example shows the degree pattern of complete graphs. The pattern is a clean infinite family, and it is the basis for many later examples (K₃ has an Euler circuit, K₄ does not, etc.). The example is worth studying because complete graphs are the simplest infinite family, and because the parity pattern is easy to remember.

Worked Example 6 (Degrees of a complete bipartite graph):
The complete bipartite graph K_{m,n} has two parts of sizes m and n, with every vertex in one part adjacent to every vertex in the other part (and no edges within a part).
- Every vertex in the size-m part has degree n.
- Every vertex in the size-n part has degree m.
- K_{2,3}: vertices A, B (part 1) have degree 3 each; vertices C, D, E (part 2) have degree 2 each.
- Degree sum = 2 × 3 + 3 × 2 = 6 + 6 = 12 = 2 × 6 edges.

The example shows the degree pattern of complete bipartite graphs. The two parts have different degrees (unless m = n), and the degree sum is easy to compute from the part sizes. The example is worth studying because bipartite graphs are fundamental (bipartiteness is a key property), and because the degree pattern is a useful check.

Worked Example 7 (Computing degrees from an edge list):
Let G have vertices V = {1, 2, 3, 4, 5} and edges E = {12, 13, 23, 34, 45, 15, 25}.
- deg(1) = 2 (edges 12, 13, 15   wait, that's three: 12, 13, 15, so deg(1) = 3).
- deg(2) = 3 (edges 12, 23, 25).
- deg(3) = 2 (edges 13, 23, 34).
- deg(4) = 2 (edges 34, 45).
- deg(5) = 2 (edges 45, 15, 25   that's three: 45, 15, 25, so deg(5) = 3).
- Corrected: deg(5) = 3.
- Degree sum = 3 + 3 + 2 + 2 + 3 = 13, which is odd. That's impossible! Let me recount.
- Edges: 12, 13, 23, 34, 45, 15, 25. That's 7 edges.
- deg(1): 12, 13, 15 → 3.
- deg(2): 12, 23, 25 → 3.
- deg(3): 13, 23, 34 → 3.
- deg(4): 34, 45 → 2.
- deg(5): 45, 15, 25 → 3.
- Sum = 3 + 3 + 3 + 2 + 3 = 14 = 2 × 7 edges. ✓
- Corrected again: deg(3) = 3, not 2.
- Odd vertices: 1, 2, 3, 5 (four odd), which is even. ✓

The example shows the care needed to compute degrees from an edge list. The first two attempts had errors, and the degree-sum check caught them both. The example is worth studying because the degree-sum check is a reliable error detector, and because reading an edge list carefully is a basic skill.

Worked Example 8 (Degree sequence):
The degree sequence of a graph is the sorted list of its vertex degrees (usually in non-increasing order).
- The triangle has degree sequence (2, 2, 2).
- The square has degree sequence (2, 2, 2, 2).
- K₄ has degree sequence (3, 3, 3, 3).
- The path P₄ has degree sequence (2, 2, 1, 1).
- The star K_{1,4} has degree sequence (4, 1, 1, 1, 1).
- The two-triangles graph (two disjoint triangles) has degree sequence (2, 2, 2, 2, 2, 2).

The example shows the degree sequence notation and several examples. The degree sequence is the second invariant checked in isomorphism testing (after the vertex count), and it is a compact summary of the graph's local structure. The example is worth studying because the degree sequence is used throughout graph theory, and because the sorted order makes comparison easy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE HANDSHAKING LEMMA (DEGREE-SUM FORMULA)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because every edge has exactly two endpoints, summing the degrees of all vertices counts every edge twice:

Handshaking Lemma:
  Sum of all vertex degrees = 2 × (Number of edges)

The name comes from the handshake interpretation: if vertices are people and edges are handshakes, then each handshake involves two people, so the total number of handshake-ends equals twice the number of handshakes.

The lemma is worth understanding as a counting argument in two ways. In the first way, sum the degrees vertex by vertex: each vertex contributes its edge-end count, and the total is the number of edge ends. In the second way, count the edges: each edge has 2 ends, so the total number of edge ends is 2|E|. The two counts must agree, which gives the lemma. The argument is a double-counting argument, and double-counting is one of the most useful proof techniques in discrete mathematics.

Corollary (Parity Theorem):
Every graph has an EVEN number of odd-degree vertices! (It is impossible to construct a graph with 1, 3, or 5 odd vertices.)

The proof is a parity argument: the degree sum is even (it equals 2|E|), so the sum of the even-degree vertices is even, and the sum of the odd-degree vertices must therefore be even. A sum of odd numbers is even if and only if the number of odd summands is even. So the number of odd-degree vertices is even.

The Parity Theorem is the second fundamental result of graph theory, and it is the basis for Euler's circuit and trail theorems. A connected graph has an Euler circuit if and only if it has 0 odd-degree vertices (which is even, as required). A connected graph has an Euler trail if and only if it has exactly 2 odd-degree vertices (also even). A graph with 4 odd vertices is impossible the parity theorem forbids it. The count of odd vertices must be 0, 2, 4, 6, ..., never 1, 3, 5, ...

The lemma is also the basis for a useful consistency check. Given a degree sequence, sum it and divide by 2. If the result is not a non-negative integer, the sequence cannot be the degree sequence of any graph. If it is, the sequence passes the first necessary test (but not necessarily the last not every even-summing sequence is realizable as a simple graph, which is the content of the Erdős–Gallai theorem).

Worked Example 9 (Handshaking Lemma on a triangle):
A triangle has 3 vertices and 3 edges.
- Degree sum = 2 + 2 + 2 = 6.
- 2 × edges = 2 × 3 = 6.
- The lemma holds. ✓

The example is the simplest verification of the Handshaking Lemma. The degree sum is 6, and twice the edge count is 6. The example is worth studying because it is the smallest case, and because it confirms the lemma's arithmetic.

Worked Example 10 (Handshaking Lemma with a loop):
A graph has vertices A and B, with edges {AB, AA} (one loop at A).
- deg(A) = 3 (one from AB, two from AA), deg(B) = 1.
- Degree sum = 4.
- 2 × edges = 2 × 2 = 4.
- The lemma holds. ✓

The example verifies the lemma with a loop. The loop contributes 2 to A's degree, and the total degree sum (4) is twice the edge count (2). The example is worth studying because the loop is the case where the "each edge has 2 ends" argument is easiest to misapply, and because the arithmetic confirms the loop is counted correctly.

Worked Example 11 (Impossible degree sequence):
Can a graph have 4 vertices with degrees 3, 3, 2, and 1?
- Sum the degrees: 3 + 3 + 2 + 1 = 9.
- Because 9 is odd, it cannot equal 2 × (number of edges).
- (There are three odd vertices, and 3 is odd, violating the Parity Theorem.)
- Conclusion: NO, such a graph is impossible!

The example shows the Parity Theorem in action. The degree sum is odd, so the sequence cannot be a graph's degree sequence. The example is worth studying because it is the standard counterexample, and because the parity check is the fastest impossible-sequence test.

Worked Example 12 (Realizable degree sequence):
A graph has 5 vertices with degrees 4, 3, 2, 2, and 1. How many edges does the graph have?
- Step 1: Sum the degrees: 4 + 3 + 2 + 2 + 1 = 12.
- Step 2: Divide by 2: number of edges = 12 / 2 = 6 edges.
- Check: there are two odd vertices (degrees 3 and 1), which is even. ✓
- The sequence passes the parity test. (It also happens to be realizable, but that requires more than the parity test.)

The example shows the Handshaking Lemma as a computational tool. Given the degree sequence, the edge count is determined by the sum. The example is worth studying because it is the standard computation, and because the parity check confirms the sequence passes the first test.

Worked Example 13 (Party handshakes):
At a party, 8 people each shake hands with 3 others. How many handshakes occur?
- Model as a graph: vertices = people, edges = handshakes.
- Each person has degree 3 (8 vertices of degree 3).
- Degree sum = 8 × 3 = 24.
- Number of handshakes = degree sum / 2 = 24 / 2 = 12.
- Conclusion: 12 handshakes occur.

The example shows the handshake interpretation in its original form. The degree sum counts handshake-ends, and dividing by 2 gives the number of handshakes. The example is worth studying because it is the historical motivation for the lemma's name, and because the computation is a direct application.

Worked Example 14 (Odd number of handshakes is impossible):
Can 7 people each shake hands with 3 others?
- Degree sum = 7 × 3 = 21, which is odd.
- The degree sum must be even (it equals twice the number of handshakes).
- Conclusion: NO, such a handshake pattern is impossible.
- (Equivalently: there are 7 odd-degree vertices, and 7 is odd, violating the Parity Theorem.)

The example shows the Parity Theorem in the handshake setting. Seven people of degree 3 would require an odd number of handshake-ends, which is impossible. The example is worth studying because it shows the parity theorem's practical consequence, and because it is a common puzzle.

Worked Example 15 (Finding the missing degree):
A graph has 6 vertices and 9 edges. Five of the vertices have degrees 2, 2, 3, 3, and 4. What is the degree of the sixth vertex?
- Degree sum = 2 × 9 = 18.
- Sum of known degrees = 2 + 2 + 3 + 3 + 4 = 14.
- Missing degree = 18 − 14 = 4.
- Check: the degree sequence (4, 4, 3, 3, 2, 2) has four even vertices (two 4s and two 2s) and two odd vertices (two 3s). Two odd vertices is even. ✓

The example shows a reverse computation using the Handshaking Lemma. The degree sum is known (twice the edge count), and the missing degree is the difference. The example is worth studying because reverse problems are common, and because the parity check confirms the answer.

Worked Example 16 (Sum of degrees in a regular graph):
A 3-regular graph (every vertex has degree 3) has 10 vertices. How many edges does it have?
- Degree sum = 10 × 3 = 30.
- Number of edges = 30 / 2 = 15.
- Check: 10 × 3 = 30 is even, so the sequence passes the parity test. ✓

The example shows the Handshaking Lemma for regular graphs. A k-regular graph with n vertices has nk/2 edges, provided nk is even. The example is worth studying because regular graphs are an important family (K_n is (n−1)-regular, cycles are 2-regular, etc.), and because the nk/2 formula is a convenient shortcut.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. GRAPH REPRESENTATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A graph can be represented in several equivalent ways, and choosing the right representation makes computations easier.

• Edge list: A list of all edges, e.g., {AB, BC, CD}. Simple and compact for sparse graphs, but inconvenient for adjacency queries.

• Adjacency list: For each vertex, a list of its neighbors. E.g., A: B, C; B: A, C; C: A, B. Efficient for sparse graphs and for traversals.

• Adjacency matrix: An n × n matrix A where A[i][j] = 1 if there is an edge between vertex i and vertex j, and 0 otherwise. Efficient for dense graphs and for algebraic operations. For a multigraph, A[i][j] is the number of edges between i and j. For a loop, A[i][i] is 2 (in the degree-counting convention) or 1 (in the adjacency convention).

• Degree sequence: The sorted list of degrees. A compact summary that is used for isomorphism testing and for existence questions.

The representations are worth understanding because they are used throughout graph theory. The adjacency matrix, in particular, connects graph theory to linear algebra (eigenvalues, spectra, matrix multiplication), and it is the basis for many algorithms (PageRank, spectral clustering, etc.).

Worked Example 17 (Adjacency matrix of a path):
The path P₄ has vertices 1, 2, 3, 4 and edges 12, 23, 34.
- Adjacency matrix (rows/columns ordered 1, 2, 3, 4):
  A = [[0,1,0,0],
       [1,0,1,0],
       [0,1,0,1],
       [0,0,1,0]]
- The row sums are the degrees: 1, 2, 2, 1.
- The matrix is symmetric (undirected graph).

The example shows the adjacency matrix of a path. The row sums are the vertex degrees, which is a useful check. The example is worth studying because the path is the simplest non-trivial graph, and because the adjacency matrix is the basis for many algebraic methods.

Worked Example 18 (Adjacency list of a triangle):
The triangle has vertices A, B, C and edges AB, BC, CA.
- Adjacency list: A: B, C; B: A, C; C: A, B.
- Each list has 2 entries, matching the degree of 2.
- The total length of all lists is 6 = 2 × 3 edges.

The example shows the adjacency list of a triangle. The total length of the adjacency lists is twice the number of edges (each edge appears in two lists). The example is worth studying because the adjacency list is the standard representation for graph algorithms, and because the length check is a useful sanity test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. GRAPHS IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Graphs are the standard model for any collection of objects with pairwise relationships, and the vocabulary of this topic is used in every application.

• Social networks: Vertices are people, edges are friendships (or follows, or messages). Degree measures popularity. The Handshaking Lemma says the number of people with an odd number of friends is even.

• Transportation networks: Vertices are cities (or intersections), edges are roads (or flights, or rail links). Degree measures connectivity. The Handshaking Lemma constrains the number of odd-degree intersections.

• Computer networks: Vertices are devices, edges are links. Degree measures redundancy. A device with high degree is a hub.

• Molecular graphs: Vertices are atoms, edges are bonds. Degree is the valence of an atom. The Handshaking Lemma is the statement that the sum of valences is twice the number of bonds.

• Electrical circuits: Vertices are junctions, edges are wires. Degree is the number of wires meeting at a junction.

• Web graphs: Vertices are pages, edges are hyperlinks. Degree (in a directed version) measures in-links and out-links, and the in-degree is the basis for PageRank.

The variety of applications is worth emphasizing because it explains why graph theory is so widely used. The same vocabulary vertices, edges, degrees, paths, cycles applies to all of them, and a theorem proved about graphs applies to all of them. The Handshaking Lemma, for example, is a constraint on any real-world network: the number of odd-degree nodes is always even, no matter what the network represents.

Worked Example 19 (Social network degree):
In a social network with 100 people and 200 friendships, what is the sum of all degrees?
- By the Handshaking Lemma, degree sum = 2 × 200 = 400.
- The average degree is 400 / 100 = 4.
- The number of people with an odd number of friends is even.

The example shows the Handshaking Lemma in a social network. The degree sum is twice the edge count, and the average degree is the degree sum divided by the vertex count. The example is worth studying because it shows the lemma as a constraint on real data, and because the average degree is a useful summary statistic.

Worked Example 20 (Molecular graph degree):
In a molecule, the degree of an atom is its valence (number of bonds). A water molecule H₂O has vertices O, H₁, H₂ and edges OH₁, OH₂.
- deg(O) = 2, deg(H₁) = 1, deg(H₂) = 1.
- Degree sum = 4 = 2 × 2 bonds.
- The number of odd-degree atoms (the two hydrogens) is even.

The example shows the Handshaking Lemma in a molecular graph. The degree is the valence, and the lemma is the statement that the sum of valences is twice the number of bonds. The example is worth studying because it connects graph theory to chemistry, and because the small molecule makes the arithmetic transparent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from miscounting degrees or misapplying the Handshaking Lemma.

• Counting a loop as 1 instead of 2. A loop contributes 2 to the degree of its vertex, because both ends of the loop attach to the same vertex. Counting it as 1 produces a wrong degree and a wrong degree sum.

• Forgetting that parallel edges each contribute 1. Two parallel edges between A and B contribute 2 to deg(A) and 2 to deg(B), not 1 each. Each edge is counted separately.

• Summing degrees and dividing by 2 incorrectly. The Handshaking Lemma says degree sum = 2 × edges, so edges = degree sum / 2. Dividing by the number of vertices instead of 2 is a common error.

• Concluding a graph is impossible because the degree sum is odd without checking for loops. In a simple graph, an odd degree sum is impossible. In a multigraph with loops, the loop's double contribution is what makes the sum even; if you forget it, you may wrongly conclude impossibility.

• Confusing the number of vertices with the number of edges. A graph with 5 vertices and 10 edges is not "degree 5" or "degree 10" the degree is a per-vertex quantity, and the counts are separate.

• Assuming the degree sequence determines the graph. Many non-isomorphic graphs have the same degree sequence (e.g., two triangles and a hexagon both have degree sequence (2, 2, 2, 2, 2, 2)). The degree sequence is an invariant, not a characterization.

• Assuming every even-summing sequence is realizable. The parity test is necessary but not sufficient. The sequence (3, 3, 3, 1) sums to 10 (even) but is not the degree sequence of any simple graph (by the Erdős–Gallai theorem or a direct argument).

• Forgetting the Parity Theorem's implication. The number of odd-degree vertices is even, not just "sometimes even." It is always even, in every graph, and a graph with 1, 3, or 5 odd vertices is impossible.

• Miscounting degrees from an edge list. Reading an edge list and tallying degrees by hand is error-prone. The degree-sum check (sum of degrees = 2 × edges) catches most errors.

• Confusing simple graphs with multigraphs. A simple graph has no loops and no multiple edges; a multigraph allows both. The degree formula is the same, but the allowed edge sets differ.

Every one of these errors disappears if loops are counted as 2, parallel edges are counted individually, the degree-sum check is performed, and the Parity Theorem is applied as a necessary condition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A graph consists of vertices (nodes) and edges (connections). The vertex set is V, the edge set is E, and the graph is written G = (V, E).

• A vertex's degree is the number of edge ends meeting there. A loop counts as 2 (both ends attach to the same vertex), and each parallel edge counts separately.

• An even vertex has even degree; an odd vertex has odd degree; an isolated vertex has degree 0.

• A simple graph has no loops and no multiple edges. A multigraph allows both.

• Handshaking Lemma: the sum of all vertex degrees equals twice the number of edges. Equivalently, the number of edges is half the degree sum.

• Parity Theorem (corollary): every graph has an even number of odd-degree vertices. A graph with 1, 3, or 5 odd vertices is impossible.

• The degree sequence is the sorted list of vertex degrees. It is an isomorphism invariant, but it does not determine the graph (non-isomorphic graphs can share a degree sequence).

• The parity test (degree sum even) is necessary but not sufficient for a degree sequence to be realizable as a simple graph.

• Graph representations include the edge list, adjacency list, adjacency matrix, and degree sequence. The adjacency matrix connects graph theory to linear algebra.

• The Handshaking Lemma is a double-counting argument: each edge has 2 ends, so the total number of edge ends is 2|E|, which equals the degree sum.

• Graphs model social networks, transportation networks, computer networks, molecular graphs, electrical circuits, and web graphs. The vocabulary is the same in every application.

• The degree of a vertex is the most important local property, and it is the basis for Euler's circuit and trail theorems (all-even degrees vs. exactly-two-odd degrees).

• Regular graphs have every vertex of the same degree. A k-regular graph with n vertices has nk/2 edges, provided nk is even.

• The Handshaking Lemma is the first theorem of graph theory, and it is the foundation for the parity arguments that characterize Eulerian graphs.
`,
  examples: [
    "In a triangle graph with 3 vertices and 3 edges, every vertex has degree 2, and the degree sum is 2 + 2 + 2 = 6 = 2(3).",
    "If 8 people at a party each shake hands with 3 others, total handshakes = (8 × 3) / 2 = 12.",
    "A vertex with 2 normal edges and 1 loop has degree 2 + 2 = 4.",
    "A graph cannot have vertex degrees 1, 2, 2, 4 because the sum is 9 (odd).",
    "A social network where 'friends' are mutual connections is modeled as an undirected simple graph.",
    "A loop at vertex A contributes 2 to deg(A), not 1, because both ends of the loop attach to A.",
    "Two parallel edges between A and B contribute 2 to deg(A) and 2 to deg(B), not 1 each.",
    "The path P₄ has degree sequence (2, 2, 1, 1), which sums to 6 = 2 × 3 edges.",
    "The star K_{1,4} has degree sequence (4, 1, 1, 1, 1), which sums to 8 = 2 × 4 edges.",
    "The complete graph K₅ has every vertex of degree 4, so the degree sum is 20 = 2 × 10 edges.",
    "The complete graph K₄ has every vertex of degree 3, so the degree sum is 12 = 2 × 6 edges.",
    "A 3-regular graph with 10 vertices has degree sum 30 and 15 edges.",
    "The complete bipartite graph K_{2,3} has degrees 3, 3, 2, 2, 2, summing to 12 = 2 × 6 edges.",
    "A graph with 5 vertices of degrees 4, 3, 2, 2, 1 has degree sum 12 and 6 edges.",
    "A graph cannot have 4 vertices of degrees 3, 3, 2, 1 because the sum is 9 (odd) and there are three odd vertices.",
    "A graph with 6 vertices and 9 edges has degree sum 18; if five degrees are 2, 2, 3, 3, 4, the sixth is 4.",
    "Two disjoint triangles have degree sequence (2, 2, 2, 2, 2, 2), the same as a hexagon but the graphs are not isomorphic.",
    "The parity test (even degree sum) is necessary but not sufficient: (3, 3, 3, 1) sums to 10 but is not realizable as a simple graph.",
    "A loop counts as 2 in the degree, so a vertex with one loop and one normal edge has degree 3.",
    "An isolated vertex has degree 0 and contributes nothing to the degree sum or to the edge count.",
    "The adjacency matrix of a path P₄ has row sums equal to the degrees 1, 2, 2, 1.",
    "The adjacency matrix of an undirected graph is symmetric, and its row sums are the vertex degrees.",
    "The adjacency list of a triangle has total length 6 = 2 × 3 edges, because each edge appears in two lists.",
    "In a social network of 100 people with 200 friendships, the degree sum is 400 and the average degree is 4.",
    "In the water molecule H₂O, the degrees are 2 (oxygen) and 1, 1 (hydrogens), summing to 4 = 2 × 2 bonds.",
    "The Handshaking Lemma is a double-counting argument: each edge has 2 ends, so the total edge-end count is 2|E|, which equals the degree sum.",
  ],
};

export default topic;