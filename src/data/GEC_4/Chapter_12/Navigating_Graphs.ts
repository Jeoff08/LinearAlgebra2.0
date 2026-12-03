const topic = {
  id: "navigating-graphs",
  title: "Navigating Graphs",
  summary:
    "Moving through a graph is described precisely using walks, trails, paths, circuits, and cycles, alongside connectivity and bridges.",
  details: `
When analyzing routes in a road network, data packets on the internet, or delivery schedules, we need precise vocabulary to describe how we move from vertex to vertex.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WALKS, TRAILS, PATHS, CIRCUITS, AND CYCLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A movement from vertex to vertex along edges is categorized by whether edges or vertices may be repeated, and whether it returns to the starting vertex:

• Walk: Any sequence of vertices and edges where each edge connects consecutive vertices. (Edges AND vertices may be repeated.)
• Trail: A walk that does NOT repeat any EDGES. (Vertices may be repeated.)
• Path: A walk that does NOT repeat any VERTICES (and therefore never repeats edges either).
• Closed Walk / Circuit: A trail that starts and ends at the SAME vertex (no repeated edges, starts = ends).
• Cycle: A closed path—starts and ends at the same vertex with NO repeated vertices (except start = end) and NO repeated edges.

Quick Memory Aid:
• Trail = no repeated edges ("Track" -> no repeated tracks/edges)
• Path = no repeated vertices ("People" -> visit each place/vertex at most once)
• Closed = starts and ends at the same vertex.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WORKED EXAMPLE: IDENTIFYING ROUTE TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Consider a graph with a triangle A-B-C-A and an extra edge C-D:
1. A -> B -> C -> B -> A: Repeats edge B-C and vertex B. This is a Walk (not a trail or path).
2. A -> B -> C -> A: Starts and ends at A, no repeated edges, no repeated interior vertices. This is a Cycle (and also a circuit, trail, and walk).
3. A -> B -> C -> D: Visits A, B, C, D with no repeated vertices or edges. This is a Path (and also a trail and walk).
4. Suppose we have a bowtie shape: triangles A-B-C-A and C-D-E-C meeting at C.
   The route A -> B -> C -> D -> E -> C -> A uses no edge twice, starts and ends at A, but visits C twice. This is a Circuit (closed trail), NOT a cycle!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONNECTIVITY AND BRIDGES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Connected Graph: A graph in which there is a path between EVERY pair of vertices.
• Disconnected Graph: A graph split into two or more separate pieces (called connected components).
• Bridge: An edge in a connected graph whose removal disconnects the graph (increases the number of components).

Worked Example 2:
In a graph consisting of two triangles connected by a single edge e between them, removing edge e splits the graph into two separate components. Therefore, edge e is a bridge. Removing any edge inside one of the triangles leaves the graph connected, so those edges are NOT bridges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• A walk allows repeated vertices and edges; a trail forbids repeated edges; a path forbids repeated vertices.
• A circuit is a closed trail; a cycle is a closed path.
• A graph is connected if every pair of vertices is linked by a path.
• A bridge is a single edge whose removal breaks a connected graph into disconnected components.
`,
  examples: [
    "A -> B -> C -> D with no repeated vertices is a path.",
    "A -> B -> C -> A (a triangle) is a cycle of length 3.",
    "A figure-eight route that passes through the center intersection twice without reusing any street is a circuit, not a cycle.",
    "A single ferry route connecting an island's road network to the mainland's road network is a bridge.",
    "If a graph has an isolated vertex (degree 0) and other connected vertices, the graph is disconnected with at least 2 components.",
  ],
};

export default topic;
