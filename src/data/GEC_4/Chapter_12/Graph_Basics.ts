const topic = {
  id: "graph-basics",
  title: "Graph Basics",
  summary:
    "Graph theory models networks of objects (vertices) and connections (edges), where vertex degrees and the Handshaking Lemma reveal fundamental structural properties.",
  details: `
In mathematics, a graph is not a coordinate plot of y versus x—it is a network diagram made of dots and connecting lines. Graphs are used to model airline routes, social networks, electrical circuits, internet links, and street maps.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. VERTICES, EDGES, LOOPS, AND MULTIPLE EDGES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Vertex (plural: Vertices): A point or node representing an object, location, or person. The set of vertices is often denoted V.
• Edge: A line segment or curve connecting two vertices, representing a relationship, road, or link. The set of edges is denoted E.
• Adjacent Vertices: Two vertices connected directly by an edge.
• Loop: An edge that connects a vertex to itself.
• Multiple (Parallel) Edges: Two or more edges connecting the exact same pair of vertices.
• Simple Graph: A graph with NO loops and NO multiple edges.
• Multigraph: A graph that allows multiple edges (and possibly loops).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DEGREE OF A VERTEX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The degree of a vertex v, written deg(v), is the number of edge ends meeting at v.
• Each normal edge touching v contributes 1 to deg(v).
• A loop at v contributes 2 to deg(v) (because both ends of the loop attach to v!).
• Even Vertex: A vertex with an even degree (0, 2, 4, ...).
• Odd Vertex: A vertex with an odd degree (1, 3, 5, ...).
• Isolated Vertex: A vertex with degree 0 (no edges attached).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE HANDSHAKING LEMMA (DEGREE-SUM FORMULA)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Because every edge has exactly two endpoints, summing the degrees of all vertices counts every edge twice:

Handshaking Lemma:
  Sum of all vertex degrees = 2 × (Number of edges)

Corollary (Parity Theorem):
Every graph has an EVEN number of odd-degree vertices! (It is impossible to construct a graph with 1, 3, or 5 odd vertices.)

Worked Example 1:
A graph has 5 vertices with degrees 4, 3, 2, 2, and 1. How many edges does the graph have?
Step 1: Sum the degrees: 4 + 3 + 2 + 2 + 1 = 12.
Step 2: Divide by 2: Number of edges = 12 / 2 = 6 edges.
(Notice there are two odd vertices—degrees 3 and 1—an even count!)

Worked Example 2:
Can a graph have 4 vertices with degrees 3, 3, 2, and 1?
Step 1: Sum the degrees: 3 + 3 + 2 + 1 = 9.
Step 2: Because 9 is odd, it cannot equal 2 × (number of edges). (There are three odd vertices.)
Conclusion: NO, such a graph is impossible!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• A graph consists of vertices (nodes) and edges (connections).
• The degree of a vertex is the number of edge ends meeting there (a loop counts as 2).
• Handshaking Lemma: the sum of all vertex degrees equals twice the number of edges.
• Every graph must have an even number of vertices of odd degree.
`,
  examples: [
    "In a triangle graph with 3 vertices and 3 edges, every vertex has degree 2, and the degree sum is 2 + 2 + 2 = 6 = 2(3).",
    "If 8 people at a party each shake hands with 3 others, total handshakes = (8 × 3) / 2 = 12.",
    "A vertex with 2 normal edges and 1 loop has degree 2 + 2 = 4.",
    "A graph cannot have vertex degrees 1, 2, 2, 4 because the sum is 9 (odd).",
    "A social network where 'friends' are mutual connections is modeled as an undirected simple graph.",
  ],
};

export default topic;
