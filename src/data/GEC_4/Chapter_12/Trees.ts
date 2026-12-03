const topic = {
  id: "trees",
  title: "Trees",
  summary:
    "A tree is a connected graph with no cycles, always having n - 1 edges for n vertices; spanning trees and Kruskal's Algorithm find minimum-cost networks.",
  details: `
Trees are the simplest and most efficient connected networks in graph theory—having just enough edges to keep every vertex connected with zero redundancy. They are used to design fiber-optic networks, power grids, organizational charts, and file directories.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PROPERTIES OF A TREE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A Tree is a connected graph that contains NO cycles (and therefore no loops or multiple edges).
A Forest is a disconnected graph in which every component is a tree.

Fundamental Properties of any Tree with n vertices:
1. It has EXACTLY n - 1 edges. (E = V - 1)
2. Every edge in a tree is a BRIDGE (removing any single edge disconnects the tree).
3. There is a UNIQUE path between any two vertices.
4. Adding any single edge between two existing vertices creates a cycle.

Worked Example 1:
A tree has 14 vertices. How many edges does it have?
Step 1: Use E = n - 1:
  14 - 1 = 13 edges.

Worked Example 2:
A connected graph has 9 vertices and 12 edges. How many edges must be removed to turn it into a tree?
Step 1: A tree with 9 vertices has 9 - 1 = 8 edges.
Step 2: Number of edges to remove = 12 - 8 = 4 edges (without disconnecting the graph).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SPANNING TREES AND MINIMUM SPANNING TREES (MST)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A Spanning Tree of a connected graph G is a subgraph that:
• Includes ALL vertices of G, and
• Forms a tree (connected, no cycles, n - 1 edges).

In a weighted connected graph (such as towns connected by potential fiber-optic cable routes with installation costs), a Minimum Spanning Tree (MST) is a spanning tree with the SMALLEST possible total edge weight.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. KRUSKAL'S ALGORITHM (FINDING AN MST)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Kruskal's Algorithm finds an exact Minimum Spanning Tree in three simple steps:
Step 1: Sort all edges in order from SMALLEST weight to LARGEST weight.
Step 2: Pick the cheapest remaining edge and add it to the tree—UNLESS adding it creates a cycle (if it creates a cycle, skip it).
Step 3: Stop as soon as you have selected n - 1 edges (where n is the number of vertices).

Worked Example 3 (Kruskal's Algorithm):
Connect 4 offices (A, B, C, D) with cable costs:
  A-B: 4,  A-C: 2,  B-C: 5,  B-D: 10,  C-D: 3.
Step 1: Sort edges: A-C (2), C-D (3), A-B (4), B-C (5), B-D (10).
Step 2: We need 4 - 1 = 3 edges:
  • Pick A-C (2). (No cycle)
  • Pick C-D (3). (No cycle)
  • Pick A-B (4). (No cycle — and we now have 3 edges!)
Step 3: Stop! (Note: B-C and B-D are not needed.)
Total minimum cost = 2 + 3 + 4 = 9.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• A tree is a connected graph with no cycles; a tree with n vertices always has n - 1 edges.
• Every edge in a tree is a bridge, and there is a unique path between any two vertices.
• A spanning tree connects all vertices of a graph using n - 1 edges and no cycles.
• Kruskal's Algorithm always finds an optimal Minimum Spanning Tree by greedily adding the cheapest edges that do not form cycles.
`,
  examples: [
    "A tree with 25 vertices has exactly 25 - 1 = 24 edges.",
    "A graph with 6 vertices and 5 edges is a tree if and only if it is connected (or has no cycles).",
    "Removing 1 edge from a tree splits it into 2 smaller trees (a forest of 2 components).",
    "To connect 7 buildings with the cheapest network cable, a Minimum Spanning Tree will use exactly 6 cable segments.",
    "Unlike TSP heuristics, Kruskal's Algorithm is guaranteed to find the exact minimum-cost spanning tree.",
  ],
};

export default topic;
