const topic = {
  id: "hamilton-paths",
  title: "Hamilton Paths",
  summary:
    "A Hamilton path visits every vertex in a graph exactly once without requiring a return to the starting vertex, modeling linear tours and tournament rankings.",
  details: `
When a traveler or delivery route needs to visit every location once without returning to the starting point, the route corresponds to a Hamilton path.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF A HAMILTON PATH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A Hamilton Path (or Hamiltonian Path) is a path in a graph that visits EVERY VERTEX exactly once, starting at one vertex and ending at a DIFFERENT vertex (or the same vertex if it's a cycle).

Key Relationship:
• If a graph has a Hamilton cycle, removing any single edge from that cycle immediately produces a Hamilton path!
• However, a graph can have a Hamilton path WITHOUT having a Hamilton cycle (for example, a simple straight line of vertices A - B - C - D).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FINDING AND RULING OUT HAMILTON PATHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Helpful Facts:
• Complete graphs K_n (n ≥ 2) always have Hamilton paths.
• A graph with a vertex of degree 1 CAN still have a Hamilton path—as long as that degree-1 vertex is the START or END of the path!
• If a graph has MORE THAN TWO vertices of degree 1 (like a star graph with 3 or more spokes), it CANNOT have a Hamilton path (because a path only has two endpoints).
• A disconnected graph can NEVER have a Hamilton path.

Worked Example 1:
Consider a "T-shaped" tree with center vertex B connected to A, C, and D (4 vertices, 3 edges). Does it have a Hamilton path?
Step 1: Notice A, C, and D all have degree 1.
Step 2: A Hamilton path can have at most 2 endpoints (start and finish), so it cannot visit three separate degree-1 dead-end vertices without revisiting B.
Conclusion: NO Hamilton path exists.

Worked Example 2:
Consider a 3 × 3 grid graph (9 vertices arranged in a square grid, connected horizontally and vertically).
• Does it have a Hamilton path?
  Yes! Snake back and forth row by row: (1,1)->(1,2)->(1,3)->(2,3)->(2,2)->(2,1)->(3,1)->(3,2)->(3,3).
• Does it have a Hamilton cycle?
  NO! A 3 × 3 grid is bipartite (like a checkerboard with 5 black squares and 4 white squares). Every step alternates colors, so a 9-step cycle cannot return to its starting color!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. APPLICATION: TOURNAMENTS (DIRECTED HAMILTON PATHS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In a round-robin sports tournament where every team plays every other team (modeled by a directed complete graph called a tournament), Redei's Theorem guarantees that there is ALWAYS a directed Hamilton path—meaning you can always rank the teams T1 -> T2 -> T3 -> ... -> Tn so that each team defeated the next team in line!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• A Hamilton path visits every vertex of a graph exactly once without necessarily returning to the start.
• Every Hamilton cycle yields a Hamilton path when one edge is removed, but the reverse is not always true.
• A graph with 3 or more vertices of degree 1 cannot have a Hamilton path.
• Bipartite graphs with unequal partition sizes (like a 3 × 3 grid) can have a Hamilton path (if sizes differ by 1) but never a Hamilton cycle.
`,
  examples: [
    "A straight path graph P_5 (A-B-C-D-E) has a Hamilton path (A->B->C->D->E) but no Hamilton cycle.",
    "A star graph K_{1,3} has three degree-1 vertices, making a Hamilton path impossible.",
    "A 3 × 3 grid has a Hamilton path of length 8, even though it has no Hamilton cycle.",
    "In a 4-team round-robin tournament, if A beat B, B beat C, and C beat D, then A->B->C->D is a directed Hamilton path.",
    "Any graph with a vertex of degree 0 (an isolated vertex) and at least 2 vertices cannot have a Hamilton path.",
  ],
};

export default topic;
