const topic = {
  id: "graph-structures",
  title: "Graph Structures",
  summary:
    "Special graph families—complete graphs, bipartite graphs, cycles, regular graphs, weighted graphs, and directed graphs—capture common network architectures.",
  details: `
Beyond basic vertices and edges, mathematicians classify graphs into important structural families based on how their edges are arranged, weighted, or oriented.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. COMPLETE GRAPHS (K_n) AND REGULAR GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Regular Graph: A graph in which every vertex has the exact same degree k (called k-regular).
• Complete Graph (K_n): A simple graph with n vertices in which EVERY pair of distinct vertices is connected by an edge.
  - Every vertex in K_n has degree n - 1.
  - Number of edges in K_n:
    E = n(n - 1) / 2

Worked Example 1:
How many edges are in K_6 (a complete graph on 6 vertices)?
Step 1: Use E = n(n - 1) / 2 with n = 6:
  E = 6(5) / 2 = 15 edges. Each vertex has degree 5.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CYCLE GRAPHS (C_n) AND BIPARTITE GRAPHS (K_{m,n})
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Cycle Graph (C_n): A single closed loop of n vertices and n edges (n ≥ 3). Every vertex has degree 2.
• Bipartite Graph: A graph whose vertices can be split into two disjoint sets U and V such that every edge connects a vertex in U to a vertex in V (no edges within U or within V).
  - Example: A graph matching 4 job applicants to 3 open positions.
• Complete Bipartite Graph (K_{m,n}): A bipartite graph where every vertex in set U (size m) is connected to every vertex in set V (size n).
  - Total vertices: m + n
  - Total edges: m × n

Worked Example 2:
How many vertices and edges are in K_{3,4}?
• Vertices = 3 + 4 = 7.
• Edges = 3 × 4 = 12.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WEIGHTED, DIRECTED, AND PLANAR GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Weighted Graph: Each edge is assigned a numerical value (weight) representing distance, cost, time, or capacity.
• Directed Graph (Digraph): Each edge has a specific direction (shown as an arrow), such as one-way streets, web hyperlinks, or food webs. Each vertex has an in-degree (arrows pointing in) and an out-degree (arrows pointing out).
• Planar Graph: A graph that can be drawn on a flat plane with NO edges crossing each other.
  - K_4 is planar, whereas K_5 and K_{3,3} are famously non-planar!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Complete graph K_n connects all pairs of n vertices and has n(n - 1)/2 edges.
• Bipartite graphs partition vertices into two groups with edges only between groups; K_{m,n} has m + n vertices and m × n edges.
• Weighted graphs attach costs/distances to edges; directed graphs give edges one-way arrows.
• Planar graphs can be drawn flat without any crossing edges.
`,
  examples: [
    "K_4 has 4 vertices and 4(3)/2 = 6 edges, and it is planar (can be drawn as a triangle with a center point).",
    "K_5 has 5(4)/2 = 10 edges and cannot be drawn on a flat sheet without at least one edge crossing.",
    "K_{3,3} (the classic 'three utilities, three houses' puzzle) has 6 vertices, 9 edges, and is non-planar.",
    "A round-robin tournament among 8 teams is modeled by K_8, requiring 8(7)/2 = 28 games.",
    "A city map with one-way streets and travel times is a weighted directed graph.",
  ],
};

export default topic;
