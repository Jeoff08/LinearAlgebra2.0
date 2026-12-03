const topic = {
  id: "euler-trails",
  title: "Euler Trails",
  summary:
    "An Euler trail (open Euler path) traverses every edge of a graph exactly once without returning to the start, existing if and only if the connected graph has exactly two odd-degree vertices.",
  details: `
Sometimes we want to trace every edge in a graph exactly once without necessarily returning to our starting point—just like drawing a house envelope in one continuous pen stroke without lifting the pen or retracing a line.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION AND EULER'S TRAIL THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
An Euler Trail (also called an Euler Path) is a trail in a graph that traverses EVERY EDGE exactly once, starting at one vertex and ending at a DIFFERENT vertex.

Euler's Trail Theorem:
A connected graph has an open Euler trail IF AND ONLY IF it has EXACTLY TWO vertices of odd degree (and all other vertices have even degree).

Furthermore, any Euler trail MUST:
• START at one of the two odd-degree vertices, and
• END at the other odd-degree vertex!

Summary of Eulerian Existence Rules (for a connected graph):
• 0 odd vertices -> Euler CIRCUIT exists (can start anywhere and return to start).
• 2 odd vertices -> Euler TRAIL exists (must start at one odd vertex and end at the other).
• 4, 6, 8, ... odd vertices -> NEITHER an Euler circuit nor an Euler trail exists!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WORKED EXAMPLE: THE HOUSE-ENVELOPE GRAPH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Consider the classic "house with an X inside" (or open envelope):
• Vertices: A (top roof peak), B (top-left), C (top-right), D (bottom-left), E (bottom-right).
• Edges: Roof A-B, A-C; Square B-C, C-E, E-D, D-B; Diagonals B-E, C-D.
Step 1: Find the degree of each vertex:
  deg(A) = 2 (even)
  deg(B) = 4 (even: A, C, D, E)
  deg(C) = 4 (even: A, B, D, E)
  deg(D) = 3 (ODD: B, C, E)
  deg(E) = 3 (ODD: B, C, D)
Step 2: Count odd vertices: There are exactly 2 odd vertices (D and E).
Conclusion: An Euler trail exists! You MUST start at D and end at E (or start at E and end at D).
Sample Euler Trail: D -> B -> A -> C -> B -> E -> C -> D -> E.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. EULERIZATION (MINIMIZING REPEATED EDGES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When a real-world street network has more than 2 odd vertices, a snowplow or mail carrier cannot cover every street without some backtracking. Eulerization is the process of duplicating existing edges (representing backtracking) to turn odd vertices into even vertices using the FEWEST possible duplicated edges.
• Pairing two adjacent odd vertices with 1 duplicated edge makes both vertices even!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• An Euler trail uses every edge once and starts/ends at different vertices.
• A connected graph has an Euler trail if and only if it has exactly 2 odd-degree vertices.
• Every Euler trail must begin at one odd vertex and finish at the other odd vertex.
• If a graph has 4 or more odd vertices, neither an Euler circuit nor an Euler trail exists unless edges are duplicated (eulerized).
`,
  examples: [
    "A single path P_4 (A-B-C-D) has degrees 1, 2, 2, 1 (two odd vertices), so it has an Euler trail from A to D.",
    "The Seven Bridges of Königsberg had 4 odd vertices (degrees 3, 3, 3, 5), so neither an Euler circuit nor an Euler trail existed.",
    "K_4 has 4 vertices of degree 3 (4 odd vertices), so it has no Euler trail; duplicating 2 opposite edges eulerizes it.",
    "In a connected graph with degrees 2, 2, 3, 4, 5, there are two odd vertices (3 and 5), so an Euler trail must start at one of them and end at the other.",
    "Removing one bridge from Königsberg (or adding one new bridge between two odd islands) reduces odd vertices from 4 to 2, creating an Euler trail.",
  ],
};

export default topic;
