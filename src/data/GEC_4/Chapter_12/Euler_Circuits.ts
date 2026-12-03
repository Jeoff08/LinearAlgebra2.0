const topic = {
  id: "euler-circuits",
  title: "Euler Circuits",
  summary:
    "An Euler circuit visits every edge of a graph exactly once and returns to the start; Euler's Theorem proves it exists if and only if the graph is connected and every vertex has even degree.",
  details: `
In 1736, Leonhard Euler solved the famous Seven Bridges of Königsberg problem, launching the field of graph theory. Today, Euler circuits are used to plan efficient routes for street sweepers, snowplows, mail carriers, and garbage trucks—where every street (edge) must be covered without wasteful backtracking.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF AN EULER CIRCUIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
An Euler Circuit is a circuit (closed trail) in a graph that uses EVERY EDGE in the graph exactly once and starts and ends at the SAME vertex.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EULER'S CIRCUIT THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A connected graph has an Euler circuit IF AND ONLY IF every vertex in the graph has an EVEN degree (0 odd-degree vertices).

Why? Every time a route passes through an intermediate vertex, it enters via one edge and leaves via another edge—using 2 edges per visit. At the starting/ending vertex, it leaves at the start and returns at the end—also an even number of edges. Therefore, every vertex must have an even degree!

• If a connected graph has ANY odd-degree vertices, an Euler circuit is IMPOSSIBLE.
• If a connected graph has ALL even-degree vertices, an Euler circuit is GUARANTEED to exist, starting from ANY vertex.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FLEURY'S ALGORITHM (FINDING AN EULER CIRCUIT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When all vertices have even degree, Fleury's Algorithm guarantees you will find an Euler circuit without getting trapped:
Step 1: Start at any vertex.
Step 2: Choose any available edge leaving your current vertex, following one golden rule:
  "DO NOT CROSS A BRIDGE (an edge whose removal disconnects the remaining unused graph) unless you have NO OTHER CHOICE."
Step 3: Erase (mark as used) each edge as you traverse it, and delete any isolated vertices left behind.
Step 4: Continue until all edges are used and you return to the starting vertex.

Worked Example 1:
Check if K_5 (complete graph on 5 vertices) has an Euler circuit.
Step 1: K_5 is connected.
Step 2: In K_5, every vertex connects to the other 4 vertices, so every vertex has degree 4 (EVEN).
Conclusion: K_5 HAS an Euler circuit!

Worked Example 2:
Check if K_4 has an Euler circuit.
Step 1: In K_4, every vertex has degree 3 (ODD).
Conclusion: Since K_4 has 4 odd vertices, it does NOT have an Euler circuit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• An Euler circuit traverses every edge exactly once and returns to the starting vertex.
• Euler's Circuit Theorem: A connected graph has an Euler circuit if and only if ALL vertices have even degree.
• Fleury's Algorithm builds an Euler circuit by avoiding bridges in the remaining graph whenever another edge is available.
`,
  examples: [
    "Any cycle graph C_n has all vertices of degree 2 (even), so it is itself an Euler circuit.",
    "K_3, K_5, and K_7 all have even vertex degrees (2, 4, 6) and therefore possess Euler circuits.",
    "K_4 and K_6 have odd vertex degrees (3 and 5) and cannot have Euler circuits.",
    "The Seven Bridges of Königsberg graph had 4 vertices with degrees 3, 3, 3, and 5—so no Euler circuit existed.",
    "A street sweeper can cover every street once and return to the depot without repeating streets only if every intersection has an even number of street ends.",
  ],
};

export default topic;
