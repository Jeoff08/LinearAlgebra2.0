const topic = {
  id: "comparing-graphs",
  title: "Comparing Graphs",
  summary:
    "Two graphs are isomorphic if they represent the exact same network structure despite different drawings or labels, verified by checking invariants and vertex correspondences.",
  details: `
The same network can be drawn in many different ways stretched, rotated, with curved edges, or with different vertex labels. In graph theory, we care about the underlying connections rather than the visual layout. Two graphs that share the same connection structure are called isomorphic, and telling whether two graphs are isomorphic is one of the central questions of graph theory. It is also one of the most algorithmically subtle: no one knows a polynomial-time algorithm for the general case, even though the problem is not known to be NP-complete.

The difficulty is that the same structure can look completely different when drawn. A square and a bowtie (a square with both diagonals) are the same graph if you relabel the vertices appropriately. Conversely, two drawings that look almost identical can represent genuinely different graphs. The tools for telling them apart are graph invariants properties that must be identical for any two isomorphic graphs together with the explicit construction of a vertex correspondence when the graphs really are the same.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. GRAPH ISOMORPHISM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two graphs G₁ and G₂ are isomorphic (literally "same shape") if there is a one-to-one correspondence between their vertices such that two vertices are connected by an edge in G₁ if and only if their corresponding vertices are connected in G₂.

In simple terms: G₁ and G₂ are isomorphic if you can relabel the vertices of G₁ to make its edge list identical to G₂.

Formally, an isomorphism is a bijection f: V(G₁) → V(G₂) such that for every pair of vertices u, v in G₁:

  {u, v} is an edge of G₁  ⟺  {f(u), f(v)} is an edge of G₂.

The "if and only if" is the key phrase. It requires the correspondence to preserve both the presence AND the absence of edges. A mapping that only preserves edges but ignores non-edges is not an isomorphism. The bijection must also be one-to-one and onto, so the two graphs must have the same number of vertices.

The definition is worth understanding because it makes isomorphism a statement about structure, not about drawing. The graphs G₁ and G₂ may have different vertex names (say, {1, 2, 3, 4} vs. {A, B, C, D}), different edge sets described in different orders, and completely different pictures. None of that matters. What matters is whether there is a bijection that makes the edge sets match after relabeling.

The definition also makes clear that isomorphism is an equivalence relation: every graph is isomorphic to itself (the identity map), isomorphism is symmetric (the inverse of an isomorphism is an isomorphism), and isomorphism is transitive (the composition of two isomorphisms is an isomorphism). This is why we can talk about "isomorphism classes" of graphs the sets of all graphs that share the same structure.

Worked Example 1 (Isomorphism by relabeling):
Let G₁ have vertices {1, 2, 3, 4} and edges {1,2}, {2,3}, {3,4}, {4,1} (a 4-cycle).
Let G₂ have vertices {A, B, C, D} and edges {A,C}, {C,B}, {B,D}, {D,A} (also a 4-cycle).
Are G₁ and G₂ isomorphic?
- Try the bijection f(1) = A, f(2) = C, f(3) = B, f(4) = D.
- Check edges: {1,2} → {A,C} ✓; {2,3} → {C,B} ✓; {3,4} → {B,D} ✓; {4,1} → {D,A} ✓.
- Check non-edges: {1,3} → {A,B}, not an edge in G₂ ✓; {2,4} → {C,D}, not an edge in G₂ ✓.
- The bijection preserves edges and non-edges, so G₁ and G₂ are isomorphic.

The example is the simplest possible isomorphism proof. The bijection is chosen by matching the cyclic order of the vertices, and the check confirms that edges and non-edges are preserved. The example is worth studying because it shows the full verification, and because the two graphs look different as drawn (one is a square labeled 1-2-3-4, the other is a diamond labeled A-C-B-D in cyclic order).

Worked Example 2 (Isomorphism that looks different):
Let G₁ be a square (4 vertices, 4 edges).
Let G₂ be the same square drawn with one edge crossing another (a "bowtie" shape), with vertices {P, Q, R, S} and edges {P,Q}, {Q,R}, {R,S}, {S,P}.
Are G₁ and G₂ isomorphic?
- Both are 4-cycles, so a bijection that maps P to the corresponding vertex, Q to the next, R to the next, and S to the last works.
- Explicitly: f(P) = 1, f(Q) = 2, f(R) = 3, f(S) = 4.
- The edges map to edges and non-edges map to non-edges.
- Conclusion: isomorphic (the crossing in the drawing is irrelevant).

The example shows that a drawing's crossing pattern does not affect isomorphism. The bowtie and the square are the same graph, drawn differently. The example is worth studying because it emphasizes that isomorphism is about the abstract edge set, not the geometric realization.

Worked Example 3 (Isomorphism with adjacency matrices):
Let G₁ have adjacency matrix
  A₁ = [[0,1,0,1],[1,0,1,0],[0,1,0,1],[1,0,1,0]]  (a 4-cycle).
Let G₂ have adjacency matrix
  A₂ = [[0,0,1,0],[0,0,1,1],[1,1,0,0],[0,1,0,0]].
Are G₁ and G₂ isomorphic?
- The degree sequences are (2,2,2,2) for both.
- The edge counts are 4 for both.
- Finding a bijection: relabel G₁'s vertices 1,2,3,4 as 3,1,4,2. The relabeled adjacency matrix should match A₂.
- Check: (1,2) is an edge in G₁; under the relabeling 1→3, 2→1, so (3,1) should be an edge in G₂. A₂[3][1] = 1 ✓.
- (2,3) is an edge in G₁; 2→1, 3→4, so (1,4) should be an edge in G₂. A₂[1][4] = 0. ✗
- This bijection fails. Try a different one, or check whether the graphs are actually non-isomorphic.
- G₁ is a 4-cycle with no triangles. G₂: check for triangles A₂ shows (2,3), (3,4) are edges, but (2,4) is not an edge, so no triangle containing 2,3,4. Check 1,2,3: (1,2) is not an edge. Check 1,2,4: (1,2) is not an edge. Check 1,3,4: (1,3) is an edge, (3,4) is an edge, but (1,4) is not. So no triangles. Both have 6 vertices, but wait both have 4 vertices and 4 edges, both are 4-cycles? Let me recheck G₂.
- G₂'s edges from A₂: (1,3), (2,3), (2,4), (3,4). That's a 4-cycle 1-3-2-4-1. Yes, both are 4-cycles.
- Try the bijection f(1) = 1, f(2) = 3, f(3) = 2, f(4) = 4: check (1,2) → (1,3) ✓; (2,3) → (3,2) ✓; (3,4) → (2,4) ✓; (4,1) → (4,1) ✓. Non-edges also match.
- Conclusion: isomorphic.

The example shows the adjacency-matrix approach to isomorphism, including a failed attempt and a successful retry. The example is worth studying because it shows that isomorphism testing is a search for the right bijection, and because a single failed bijection does not prove non-isomorphism.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. GRAPH INVARIANTS (TESTING FOR NON-ISOMORPHISM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To quickly prove two graphs are NOT isomorphic, check their graph invariants properties that must be identical for any two isomorphic graphs:

1. Same number of vertices.
2. Same number of edges.
3. Same degree sequence (the sorted list of vertex degrees).
4. Same number of cycles of each length (e.g., same number of triangles, 4-cycles, etc.).
5. Same connectivity (same number of connected components).
6. Same number of vertices of each degree (a refinement of the degree sequence).
7. Same number of edges connecting vertices of each pair of degrees (a finer invariant).
8. Same adjacency-matrix spectrum (the multiset of eigenvalues).

The logic of invariants is one-directional: if two graphs are isomorphic, they must agree on every invariant. So a disagreement on any invariant proves non-isomorphism. But agreement on all invariants does NOT prove isomorphism it only means the invariants have failed to distinguish the graphs. The only way to prove isomorphism is to exhibit an explicit bijection.

Caution: Having the same vertices, edges, and degree sequence does NOT guarantee two graphs are isomorphic you must still find a valid vertex-matching! The classic counterexamples are pairs of graphs that agree on all simple invariants but differ in structure (see Worked Examples 5 and 6).

The invariants are worth understanding as a toolkit. Each invariant is a filter: if the graphs differ on it, they are definitely different, and we can stop. If they agree, the filter passes and we move to the next one. The order of checking matters for efficiency cheap invariants (vertex count, edge count) come first, expensive ones (cycle counts, spectra) come last.

Worked Example 4 (Vertex-count invariant):
Graph G₁ has 5 vertices; Graph G₂ has 6 vertices.
Are they isomorphic?
- Isomorphic graphs must have the same number of vertices.
- 5 ≠ 6, so the invariant fails.
- Conclusion: NOT isomorphic (immediately, without checking anything else).

The example is the simplest invariant test. The vertex count is the cheapest invariant, and it settles the question in one comparison. The example is worth studying because it shows the "filter" logic of invariants in its purest form.

Worked Example 5 (Degree-sequence invariant):
Graph G₁ has degree sequence (3, 3, 2, 2, 2, 2).
Graph G₂ has degree sequence (3, 2, 2, 2, 2, 1).
Are they isomorphic?
- Both have 6 vertices (check ✓), and the degree sums are 14 and 12, so the edge counts are 7 and 6.
- The edge count already differs, so the graphs are not isomorphic.
- The degree sequence also differs: (3, 3, 2, 2, 2, 2) vs. (3, 2, 2, 2, 2, 1).
- Conclusion: NOT isomorphic.

The example shows the degree sequence as an invariant, together with the handshaking lemma (the degree sum equals twice the edge count). The example is worth studying because the degree sequence is usually the second invariant checked (after vertex count), and because the degree-sum check is a useful consistency test.

Worked Example 6 (Same invariants, different structure two triangles vs. a hexagon):
Suppose Graph A consists of two separate triangles (6 vertices, 6 edges, every vertex degree 2).
Suppose Graph B consists of one big 6-sided hexagon (6 vertices, 6 edges, every vertex degree 2).
- Same number of vertices (6).
- Same number of edges (6).
- Same degree sequence (2, 2, 2, 2, 2, 2).
Are they isomorphic?
- NO! Graph A is disconnected (2 components) and contains 3-cycles, whereas Graph B is connected (1 component) and has no 3-cycles.

The example is the classic counterexample to "same invariants implies isomorphic." The two graphs agree on the three most basic invariants but differ on connectivity and cycle structure. The example is worth studying because it shows that invariants are necessary but not sufficient, and because the connectivity and cycle-length invariants are exactly what distinguishes the two.

Worked Example 7 (Same invariants, different structure K_{3,3} vs. triangular prism):
Suppose Graph P is the complete bipartite graph K_{3,3} (6 vertices, 9 edges, every vertex degree 3).
Suppose Graph Q is the triangular prism (two triangles connected by three edges; 6 vertices, 9 edges, every vertex degree 3).
- Same number of vertices (6), same number of edges (9), same degree sequence (3, 3, 3, 3, 3, 3).
Are they isomorphic?
- P has no triangles (bipartite graphs have no odd cycles).
- Q contains two triangles (the top and bottom triangles of the prism).
- The triangle count differs, so the cycle-structure invariant fails.
- Conclusion: NOT isomorphic.

The example is a more subtle counterexample than Worked Example 6. Both graphs are connected and 3-regular, and their simple invariants agree, but the cycle structure distinguishes them. The example is worth studying because it shows that connectivity alone is not enough the cycle-length multiset is a stronger invariant.

Worked Example 8 (Same invariants, same cycle structure still need a bijection):
Suppose two graphs G₁ and G₂ both have 5 vertices, 5 edges, degree sequence (2, 2, 2, 2, 2), and both are 5-cycles.
Are they isomorphic?
- The invariants all agree, but that is not a proof.
- Construct an explicit bijection: let G₁ have cyclic order 1-2-3-4-5-1 and G₂ have cyclic order A-B-C-D-E-A. Map 1→A, 2→B, 3→C, 4→D, 5→E.
- Verify: {1,2}→{A,B} ✓; {2,3}→{B,C} ✓; {3,4}→{C,D} ✓; {4,5}→{D,E} ✓; {5,1}→{E,A} ✓.
- Conclusion: isomorphic (proven by the explicit bijection).

The example shows that matching invariants is not enough the bijection must be constructed. The example is worth studying because it completes the logic of the previous two examples: invariants can disprove isomorphism, but only a bijection can prove it.

Worked Example 9 (Adjacency-matrix spectrum as an invariant):
Two graphs with the same degree sequence and the same number of triangles can still have different spectra (eigenvalue multisets). If the spectra differ, the graphs are NOT isomorphic. The converse is false: cospectral graphs (same spectrum, non-isomorphic) exist. The spectrum is a useful but not decisive invariant.

The example is a caution about the limits of invariants. Even sophisticated invariants like the spectrum can fail to distinguish graphs, which is why isomorphism testing remains algorithmically subtle. The example is worth studying because it shows that no single invariant is decisive, and because the spectrum is the standard "strong invariant" in the literature.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WORKED EXAMPLES: COMPARING TWO GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Worked Example 10 (Proving Non-Isomorphism):
Graph G₁ has 4 vertices with degrees (2, 2, 2, 2) (a 4-cycle).
Graph G₂ has 4 vertices with degrees (3, 1, 1, 1) (a star).
Are G₁ and G₂ isomorphic?
• Both have 4 vertices, and wait: G₁ has 8/2 = 4 edges, while G₂ has 6/2 = 3 edges!
• Also, their degree sequences differ: (2, 2, 2, 2) vs. (3, 1, 1, 1).
Conclusion: NOT isomorphic.

The example shows two failures at once: the edge counts differ (4 vs. 3) and the degree sequences differ. The example is worth studying because the star and the cycle are the two canonical 4-vertex graphs, and because the check is straightforward.

Worked Example 11 (Using Cycle Structure):
Suppose Graph A consists of two separate triangles (6 vertices, 6 edges, every vertex degree 2).
Suppose Graph B consists of one big 6-sided hexagon (6 vertices, 6 edges, every vertex degree 2).
• Same number of vertices (6).
• Same number of edges (6).
• Same degree sequence (2, 2, 2, 2, 2, 2).
Are they isomorphic?
• NO! Graph A is disconnected (2 components) and contains 3-cycles, whereas Graph B is connected (1 component) and has no 3-cycles.

The example is the standard cycle-structure test. The connectivity invariant and the triangle-count invariant both fail, and either one suffices to prove non-isomorphism. The example is worth studying because it shows two independent invariant failures, and because it is the most-cited counterexample to "same basic invariants implies isomorphic."

Worked Example 12 (Proving Isomorphism with a full correspondence):
Let G₁ have vertices {1, 2, 3, 4, 5, 6} and edges forming a hexagon 1-2-3-4-5-6-1.
Let G₂ have vertices {a, b, c, d, e, f} and edges forming the hexagon a-c-e-b-d-f-a.
Are G₁ and G₂ isomorphic?
- Both are 6-cycles (6 vertices, 6 edges, all degrees 2).
- Construct the bijection: 1→a, 2→c, 3→e, 4→b, 5→d, 6→f.
- Check edges: {1,2}→{a,c} ✓; {2,3}→{c,e} ✓; {3,4}→{e,b} ✓; {4,5}→{b,d} ✓; {5,6}→{d,f} ✓; {6,1}→{f,a} ✓.
- Check non-edges: {1,3}→{a,e} (not an edge in G₂) ✓; {1,4}→{a,b} (not an edge) ✓; etc.
- Conclusion: isomorphic (proven by the explicit bijection).

The example shows a successful isomorphism proof with a non-obvious labeling. The example is worth studying because the second hexagon's labeling is deliberately scrambled, and because the bijection is the only way to be sure.

Worked Example 13 (Same degree sequence but different edge structure):
Graph G₁: vertices {1, 2, 3, 4, 5, 6}, edges {1,2}, {2,3}, {3,1}, {4,5}, {5,6}, {6,4} (two triangles).
Graph G₂: vertices {1, 2, 3, 4, 5, 6}, edges {1,2}, {2,3}, {3,4}, {4,5}, {5,6}, {6,1} (a hexagon).
- Both have 6 vertices, 6 edges, degree sequence (2, 2, 2, 2, 2, 2).
- G₁ is disconnected; G₂ is connected.
- G₁ has two triangles; G₂ has zero triangles.
- Conclusion: NOT isomorphic.

The example restates the two-triangles-vs-hexagon example with explicit edge lists. The example is worth studying because explicit edge lists make the connectivity and triangle checks easy to verify by hand.

Worked Example 14 (A subtle non-isomorphic pair):
Graph G₁: vertices {1, 2, 3, 4, 5, 6}, edges {1,2}, {2,3}, {1,3}, {4,5}, {5,6}, {4,6}, {1,4} (two triangles joined by a single edge).
Graph G₂: vertices {1, 2, 3, 4, 5, 6}, edges {1,2}, {2,3}, {1,3}, {4,5}, {5,6}, {4,6}, {2,5} (two triangles joined by a single edge, but attached at different vertices).
Are they isomorphic?
- Both have 6 vertices, 7 edges, degree sequence (3, 3, 2, 2, 2, 2).
- Both are connected and contain exactly two triangles.
- Check the distance between the two degree-3 vertices: in G₁, vertices 1 and 4 are adjacent (distance 1). In G₂, vertices 2 and 5 are not adjacent the path between them goes 2-1-3-... no, 2-3 is an edge, 3-1 is an edge, 1 is not adjacent to 4 or 5 or 6. Path 2-1-3-... hmm, from 2 to 5: 2-3-1 (not connected to 4,5,6 except via the added edge), so the only path from {1,2,3} to {4,5,6} is through the added edge. In G₂ the added edge is {2,5}, so the distance between the degree-3 vertices is 1 (2 and 5 are adjacent). In G₁ the added edge is {1,4}, so 1 and 4 are adjacent.
- Both have the degree-3 vertices adjacent, so that invariant does not distinguish them.
- Check: in G₁, the degree-3 vertices 1 and 4 are each adjacent to exactly one degree-2 vertex in their own triangle (1 adjacent to 2 and 3; 4 adjacent to 5 and 6). Same in G₂.
- Check: in G₁, removing the added edge {1,4} leaves two triangles. Same in G₂.
- The graphs appear to be isomorphic: map 1→2, 4→5, 2→1, 3→3, 5→4, 6→6. Check edges: {1,2}→{2,1} ✓; {2,3}→{1,3} ✓; {1,3}→{2,3} ✓; {4,5}→{5,4} ✓; {5,6}→{4,6} ✓; {4,6}→{5,6} ✓; {1,4}→{2,5} ✓.
- Conclusion: isomorphic.

The example is a subtle case where two graphs look structurally different but are actually isomorphic under a clever relabeling. The example is worth studying because it shows the danger of relying on visual intuition, and because the bijection is not obvious from the drawings.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. SUBGRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A graph H is a subgraph of G if every vertex of H is a vertex of G and every edge of H is an edge of G. Finding subgraphs helps identify smaller patterns (like triangles or cliques) inside a large network.

There are two important refinements of the subgraph idea:

• Spanning subgraph: a subgraph H of G with V(H) = V(G). It uses all the vertices of G but possibly only some of the edges.

• Induced subgraph: a subgraph H of G whose vertex set is a subset S of V(G), and whose edge set consists of ALL edges of G that have both endpoints in S. The induced subgraph is determined entirely by S, so it is often written G[S].

The distinction matters for isomorphism testing. An induced subgraph preserves all the edges among the chosen vertices, while a general subgraph may omit some. Cycle structure and clique structure are usually tested with induced subgraphs, because a cycle in G[S] must use all the edges of G among S.

Subgraphs are also the language of several important graph properties. A graph is triangle-free if it has no 3-vertex induced subgraph that is a triangle. A graph is planar if it has no subgraph that is a subdivision of K₅ or K_{3,3}. A graph is bipartite if and only if it has no odd cycle as a subgraph. Recognizing subgraphs is therefore a step toward recognizing these structural properties.

Worked Example 15 (Finding a triangle subgraph):
Graph G has vertices {1, 2, 3, 4, 5} and edges {1,2}, {2,3}, {1,3}, {3,4}, {4,5}, {3,5}.
- The vertex set {1, 2, 3} induces a triangle: edges {1,2}, {2,3}, {1,3} are all present.
- The vertex set {3, 4, 5} also induces a triangle: edges {3,4}, {4,5}, {3,5} are all present.
- The graph contains two triangles (as induced subgraphs), even though the whole graph is not a triangle.

The example shows how subgraphs reveal structure inside a larger graph. The two triangles are visible as induced subgraphs on three vertices each. The example is worth studying because the triangle count is an isomorphism invariant, and because induced subgraphs are the natural way to detect triangles.

Worked Example 16 (Spanning subgraph):
Graph G has vertices {1, 2, 3, 4} and edges {1,2}, {2,3}, {3,4}, {4,1}, {1,3} (a square with one diagonal).
- The spanning subgraph with edges {1,2}, {2,3}, {3,4}, {4,1} is a 4-cycle: it uses all 4 vertices and drops the diagonal.
- The spanning subgraph with edges {1,2}, {2,3}, {1,3} is NOT spanning it misses vertex 4.
- The spanning subgraph with all 5 edges is G itself.

The example shows the spanning-subgraph idea. A spanning subgraph must use all the vertices, so dropping a vertex disqualifies it. The example is worth studying because spanning subgraphs (especially spanning trees) are central to many graph algorithms.

Worked Example 17 (Induced subgraph vs. general subgraph):
Graph G has vertices {1, 2, 3, 4} and edges {1,2}, {2,3}, {3,4}, {4,1}, {1,3}.
- Consider S = {1, 2, 3}. The induced subgraph G[S] has edges {1,2}, {2,3}, {1,3} (all edges of G among S). It is a triangle.
- Consider a subgraph H with vertices {1, 2, 3} and edges {1,2}, {2,3} only. H is a subgraph of G but NOT an induced subgraph, because G has the extra edge {1,3} among S that H omits.
- The induced subgraph on S is unique; a general subgraph on S is not.

The example shows the difference between induced and general subgraphs. The induced subgraph must include every edge of G among the chosen vertices. The example is worth studying because the distinction is easy to miss, and because many theorems are stated in terms of induced subgraphs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE COMPLEXITY OF ISOMORPHISM AND REAL-WORLD CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Graph isomorphism is not just a textbook exercise it is a live research problem with real applications.

• Computational complexity: Deciding whether two graphs are isomorphic is one of the few natural problems that is neither known to be in P nor known to be NP-complete. The best general algorithms run in quasi-polynomial time (roughly 2^{(log n)^{O(1)}}), and the problem has driven major advances in algorithm design. The problem is in NP (a bijection can be verified in polynomial time) and in co-NP (a non-isomorphism certificate is harder to verify, but known for certain cases).

• Practical applications: Isomorphism testing is used in chemoinformatics (comparing molecular graphs to detect duplicate compounds), in computer vision (matching feature graphs), in network analysis (detecting structurally similar subnetworks), and in software verification (comparing control-flow graphs).

• Graph canonization: A practical alternative to pairwise isomorphism testing is to compute a canonical form (a unique representation) for each graph. Two graphs are isomorphic if and only if they have the same canonical form. Canonization is used in databases and in graph neural networks.

The real-world relevance is worth emphasizing because it explains why invariants matter beyond the classroom. In chemistry, for example, two molecules with the same atoms and bonds are the same molecule isomorphic molecular graphs even if the structure is drawn in different orientations. Recognizing isomorphism is what allows a database to avoid storing duplicates.

Worked Example 18 (Molecular isomorphism):
Two water molecules H₂O are represented as graphs with vertices {O, H₁, H₂} and edges {O, H₁}, {O, H₂}. A second drawing has vertices {O, H_a, H_b} and edges {O, H_a}, {O, H_b}. The bijection O→O, H₁→H_a, H₂→H_b preserves all edges and non-edges, so the two drawings represent the same molecule. This is exactly the isomorphism test in a chemical context.

The example shows isomorphism in a real application. The two drawings are the same molecule, and the bijection confirms it. The example is worth studying because it makes the abstract definition concrete, and because molecular isomorphism is one of the most common applications of the concept.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from treating invariants as sufficient or from misreading a drawing.

• Treating matching invariants as proof of isomorphism. Matching vertex counts, edge counts, and degree sequences is necessary but not sufficient. The two-triangles-vs-hexagon example shows that graphs can agree on the basic invariants and still be non-isomorphic. A valid bijection is the only proof of isomorphism.

• Treating a single failed bijection as proof of non-isomorphism. If one attempted bijection fails, another might succeed (see Worked Example 3). Non-isomorphism requires an invariant failure or an exhaustive check, not a single failed attempt.

• Confusing an isomorphism with a subgraph relation. An isomorphism is a bijection between the full vertex sets of two graphs. A subgraph is a graph whose vertices and edges are subsets of another graph's. The two concepts are different, and a graph can be a subgraph of another without being isomorphic to it.

• Forgetting that isomorphism preserves non-edges. The definition requires {u, v} to be an edge in G₁ if and only if {f(u), f(v)} is an edge in G₂. A mapping that preserves edges but maps a non-edge to an edge is not an isomorphism.

• Drawing conclusions from the drawing rather than the edge list. Two graphs can look different and be isomorphic, or look similar and be non-isomorphic. The drawing is a visualization, not a proof.

• Using the degree sequence alone. The degree sequence is a strong invariant, but it is not sufficient (see Worked Example 7's K_{3,3} vs. triangular prism example).

• Forgetting connectivity as an invariant. Disconnected graphs and connected graphs with the same degree sequence can be non-isomorphic. The two-triangles-vs-hexagon example is the classic case.

• Forgetting cycle structure as an invariant. Two graphs with the same degree sequence can have different numbers of triangles, 4-cycles, etc. The K_{3,3} vs. triangular prism example is the classic case.

• Confusing induced subgraphs with general subgraphs. An induced subgraph on a vertex set S includes every edge of the original graph among S; a general subgraph may omit some. The distinction matters when checking whether a graph contains a triangle or a clique.

• Assuming the isomorphism problem is easy because small examples are easy. Small graphs can be checked by hand, but the general problem has no known polynomial-time algorithm, and large graphs require sophisticated methods.

Every one of these errors disappears if invariants are treated as necessary but not sufficient, an explicit bijection is required for an isomorphism proof, and the drawing is treated as a visualization rather than a proof.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Isomorphic graphs have the exact same connection structure, even if drawn differently or labeled differently. An isomorphism is a bijection that preserves both edges and non-edges.

• To test isomorphism, first compare invariants: vertex count, edge count, degree sequence, components, and cycle lengths. A disagreement on any invariant proves non-isomorphism.

• Matching invariants is necessary but NOT sufficient. The two-triangles-vs-hexagon example and the K_{3,3}-vs-triangular-prism example both agree on the basic invariants and are still non-isomorphic.

• The only proof of isomorphism is an explicit bijection between the vertex sets that preserves edges and non-edges.

• Subgraphs are graphs whose vertices and edges are subsets of a larger graph's. Spanning subgraphs use all vertices; induced subgraphs use all edges among a chosen vertex set.

• Induced subgraphs are the natural tool for detecting triangles, cliques, and other local patterns, and they are central to the language of graph properties (triangle-free, bipartite, planar, etc.).

• Isomorphism testing is algorithmically subtle: the general problem has no known polynomial-time algorithm and is not known to be NP-complete, and the best general algorithms run in quasi-polynomial time.

• Isomorphism has real-world applications in chemistry (molecular graphs), computer vision (feature matching), network analysis (subnetwork detection), and software verification (control-flow graphs).

• The drawing of a graph is a visualization, not a proof. Two graphs can look different and be isomorphic, or look similar and be non-isomorphic.

• The adjacency matrix encodes a graph, and two graphs are isomorphic if and only if their adjacency matrices are related by a permutation of rows and columns.
`,
  examples: [
    "A square drawn with an 'X' inside (4 vertices, 6 edges) is isomorphic to K_4 drawn as a triangle with a center vertex.",
    "Two graphs with 5 vertices and 6 vertices cannot be isomorphic.",
    "A graph with degree sequence (3, 2, 2, 1) cannot be isomorphic to one with (2, 2, 2, 2).",
    "Two disconnected triangles and a single hexagon both have 6 vertices of degree 2, yet are NOT isomorphic.",
    "Every graph is isomorphic to itself under any rearrangement of its vertices on paper.",
    "K_{3,3} and the triangular prism both have 6 vertices, 9 edges, and degree sequence (3,3,3,3,3,3), yet are NOT isomorphic because K_{3,3} has no triangles and the prism has two.",
    "Two triangles joined by an edge at vertex 1-4 are isomorphic to two triangles joined by an edge at vertex 2-5 under the relabeling 1→2, 4→5, 2→1, 3→3, 5→4, 6→6.",
    "A graph with 4 vertices and 4 edges cannot be isomorphic to a graph with 4 vertices and 3 edges, because the edge count is an invariant.",
    "In a 4-cycle labeled 1-2-3-4 and a 4-cycle labeled A-C-B-D, the bijection 1→A, 2→C, 3→B, 4→D is an isomorphism.",
    "In a hexagon labeled 1-2-3-4-5-6 and a hexagon labeled a-c-e-b-d-f, the bijection 1→a, 2→c, 3→e, 4→b, 5→d, 6→f is an isomorphism.",
    "A single failed bijection does not prove non-isomorphism; another bijection may succeed, as in the 4-cycle example where the first relabeling failed and the second succeeded.",
    "Matching invariants is necessary but not sufficient: the two-triangles graph and the hexagon agree on vertices, edges, and degree sequence but differ on connectivity and triangle count.",
    "The induced subgraph on vertices {1,2,3} in a graph with edges {1,2}, {2,3}, {1,3} is a triangle; a general subgraph on {1,2,3} with only edges {1,2}, {2,3} is not induced.",
    "A spanning subgraph uses all the vertices of the original graph but possibly only some of the edges.",
    "A graph is bipartite if and only if it has no odd cycle as a subgraph; this is a subgraph-based characterization.",
    "The adjacency matrix of a 4-cycle is [[0,1,0,1],[1,0,1,0],[0,1,0,1],[1,0,1,0]], and any relabeling of the cycle produces a row-and-column permutation of this matrix.",
    "Two graphs are isomorphic if and only if their adjacency matrices are related by a permutation of rows and columns.",
    "The graph isomorphism problem is in NP (a bijection can be verified in polynomial time) and in co-NP (non-isomorphism has certificates), but is not known to be in P or NP-complete.",
    "Isomorphism testing in chemoinformatics compares molecular graphs to detect duplicate compounds, which is why the problem matters in practice.",
    "A water molecule H₂O drawn as O–H₁, O–H₂ is isomorphic to one drawn as O–H_a, O–H_b under the bijection O→O, H₁→H_a, H₂→H_b.",
    "The drawing of a graph is a visualization, not a proof: two graphs can look different and be isomorphic, or look similar and be non-isomorphic.",
    "The degree sum equals twice the edge count (handshaking lemma), so graphs with different degree sums cannot be isomorphic.",
    "Two graphs with the same spectrum (eigenvalue multiset) are called cospectral; cospectral non-isomorphic graphs exist, so the spectrum is a strong but not decisive invariant.",
    "A graph is triangle-free if it has no 3-vertex induced subgraph that is a triangle; triangle-freeness is an isomorphism invariant.",
    "In the two-triangles-vs-hexagon example, the connectivity invariant fails (2 components vs. 1) and the triangle-count invariant fails (2 triangles vs. 0), so either failure alone proves non-isomorphism.",
  ],
};

export default topic;