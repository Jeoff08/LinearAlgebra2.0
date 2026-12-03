const topic = {
  id: "hamilton-cycles",
  title: "Hamilton Cycles",
  summary:
    "A Hamilton cycle visits every vertex in a graph exactly once and returns to the start; unlike Euler circuits, no simple degree rule determines when one exists.",
  details: `
While Euler circuits focus on visiting every EDGE once, Hamilton cycles (named after Irish mathematician Sir William Rowan Hamilton) focus on visiting every VERTEX once. This models problems like a delivery driver visiting every customer once or a politician touring every state capital.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF A HAMILTON CYCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A Hamilton Cycle (or Hamiltonian Circuit) is a cycle that visits EVERY VERTEX of a graph exactly once and returns to the starting vertex (without repeating any intermediate vertices or edges).

Important Contrast with Euler Circuits:
• Euler Circuit: Visits every EDGE once (vertices may repeat). Easy test: all degrees even.
• Hamilton Cycle: Visits every VERTEX once (unused edges are allowed!). Hard problem: NO simple necessary-and-sufficient condition is known!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SUFFICIENT CONDITIONS (DIRAC'S AND COMPLETE GRAPHS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Even though there is no universal easy test, we know several helpful facts:
• Complete Graphs (K_n, for n ≥ 3): ALWAYS have Hamilton cycles!
  In fact, K_n has (n - 1)! / 2 distinct Hamilton cycles (ignoring direction and starting vertex).
• Dirac's Theorem: If a simple graph has n ≥ 3 vertices and EVERY vertex has degree at least n / 2, then the graph is guaranteed to have a Hamilton cycle.
• Obstructions (Proving NO Hamilton Cycle Exists):
  - Any vertex of degree 1 makes a Hamilton cycle impossible (you would have to enter and leave via the same edge).
  - A bridge makes a Hamilton cycle impossible (crossing a bridge leaves no way back without repeating it).
  - If removing k vertices splits the graph into more than k components, no Hamilton cycle can exist.

Worked Example 1:
How many distinct Hamilton cycles exist in K_5 (a complete graph with 5 vertices)?
Step 1: Use (n - 1)! / 2 with n = 5:
  (5 - 1)! / 2 = 4! / 2 = 24 / 2 = 12 distinct Hamilton cycles.

Worked Example 2:
Does a graph with 6 vertices where every vertex has degree 3 have a Hamilton cycle?
Step 1: Check Dirac's Theorem: n = 6, so n / 2 = 3.
Step 2: Every vertex has degree 3 ≥ 3.
Conclusion: YES, Dirac's Theorem guarantees a Hamilton cycle exists!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• A Hamilton cycle visits every vertex in a graph exactly once and returns to the starting vertex.
• Not all edges need to be used in a Hamilton cycle.
• Complete graphs K_n (n ≥ 3) always have (n - 1)! / 2 distinct Hamilton cycles.
• Dirac's Theorem guarantees a Hamilton cycle if every vertex has degree ≥ n / 2 (for n ≥ 3).
• Any graph with a degree-1 vertex or a bridge cannot have a Hamilton cycle.
`,
  examples: [
    "In K_4, there are (4 - 1)! / 2 = 3! / 2 = 3 distinct Hamilton cycles.",
    "A dodecahedron graph (20 vertices, each degree 3) has a famous Hamilton cycle—the puzzle Hamilton originally sold in 1857.",
    "A star graph K_{1,4} has degree-1 outer vertices, so it has NO Hamilton cycle.",
    "A figure-eight graph (two triangles sharing 1 vertex) has no Hamilton cycle because the shared center vertex would have to be visited twice.",
    "K_6 has (6 - 1)! / 2 = 60 distinct Hamilton cycles.",
  ],
};

export default topic;
