const topic = {
  id: "comparing-graphs",
  title: "Comparing Graphs",
  summary:
    "Two graphs are isomorphic if they represent the exact same network structure despite different drawings or labels, verified by checking invariants and vertex correspondences.",
  details: `
The same network can be drawn in many different ways—stretched, rotated, with curved edges, or with different vertex labels. In graph theory, we care about the underlying connections rather than the visual layout.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. GRAPH ISOMORPHISM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Two graphs G1 and G2 are isomorphic (literally "same shape") if there is a one-to-one correspondence between their vertices such that two vertices are connected by an edge in G1 if and only if their corresponding vertices are connected in G2.

In simple terms: G1 and G2 are isomorphic if you can relabel the vertices of G1 to make its edge list identical to G2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. GRAPH INVARIANTS (TESTING FOR NON-ISOMORPHISM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To quickly prove two graphs are NOT isomorphic, check their graph invariants—properties that must be identical for any two isomorphic graphs:
1. Same number of vertices.
2. Same number of edges.
3. Same degree sequence (the sorted list of vertex degrees).
4. Same number of cycles of each length (e.g., same number of triangles, 4-cycles, etc.).
5. Same connectivity (same number of connected components).

Caution: Having the same vertices, edges, and degree sequence does NOT guarantee two graphs are isomorphic—you must still find a valid vertex-matching!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WORKED EXAMPLES: COMPARING TWO GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Worked Example 1 (Proving Non-Isomorphism):
Graph G1 has 4 vertices with degrees (2, 2, 2, 2) (a 4-cycle).
Graph G2 has 4 vertices with degrees (3, 1, 1, 1) (a star).
Are G1 and G2 isomorphic?
• Both have 4 vertices, and wait: G1 has 8/2 = 4 edges, while G2 has 6/2 = 3 edges!
• Also, their degree sequences differ: (2, 2, 2, 2) vs. (3, 1, 1, 1).
Conclusion: NOT isomorphic.

Worked Example 2 (Using Cycle Structure):
Suppose Graph A consists of two separate triangles (6 vertices, 6 edges, every vertex degree 2).
Suppose Graph B consists of one big 6-sided hexagon (6 vertices, 6 edges, every vertex degree 2).
• Same number of vertices (6).
• Same number of edges (6).
• Same degree sequence (2, 2, 2, 2, 2, 2).
Are they isomorphic?
• NO! Graph A is disconnected (2 components) and contains 3-cycles, whereas Graph B is connected (1 component) and has no 3-cycles.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. SUBGRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A graph H is a subgraph of G if every vertex of H is a vertex of G and every edge of H is an edge of G. Finding subgraphs helps identify smaller patterns (like triangles or cliques) inside a large network.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Isomorphic graphs have the exact same connection structure, even if drawn differently.
• To test isomorphism, first compare invariants: vertex count, edge count, degree sequence, components, and cycle lengths.
• If any invariant differs, the graphs are definitely NOT isomorphic.
• If all invariants match, confirm isomorphism by explicitly pairing corresponding vertices.
`,
  examples: [
    "A square drawn with an 'X' inside (4 vertices, 6 edges) is isomorphic to K_4 drawn as a triangle with a center vertex.",
    "Two graphs with 5 vertices and 6 vertices cannot be isomorphic.",
    "A graph with degree sequence (3, 2, 2, 1) cannot be isomorphic to one with (2, 2, 2, 2).",
    "Two disconnected triangles and a single hexagon both have 6 vertices of degree 2, yet are NOT isomorphic.",
    "Every graph is isomorphic to itself under any rearrangement of its vertices on paper.",
  ],
};

export default topic;
