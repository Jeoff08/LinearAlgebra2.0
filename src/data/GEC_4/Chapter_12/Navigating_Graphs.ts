const topic = {
  id: "navigating-graphs",
  title: "Navigating Graphs",
  summary:
    "Moving through a graph is described precisely using walks, trails, paths, circuits, and cycles, alongside connectivity and bridges.",
  details: `
When analyzing routes in a road network, data packets on the internet, or delivery schedules, we need precise vocabulary to describe how we move from vertex to vertex. The terms walk, trail, path, circuit, and cycle are often used informally in everyday language, but in graph theory they have exact meanings that differ in whether edges or vertices may be repeated. Getting these definitions right is essential because almost every later theorem Euler circuits, Hamilton cycles, shortest paths, connectivity is stated in terms of them.

The central distinction is between repetitions of edges and repetitions of vertices. A walk allows both to repeat. A trail forbids repeated edges but allows repeated vertices. A path forbids both. When a walk or trail is closed (starts and ends at the same vertex), it becomes a circuit or a cycle. The hierarchy is strict: every path is a trail, every trail is a walk, and every cycle is a circuit, but not conversely. Understanding this hierarchy, and the examples that separate the levels, is the core of the topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE CORE DEFINITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A movement from vertex to vertex along edges is categorized by whether edges or vertices may be repeated, and whether it returns to the starting vertex:

• Walk: Any sequence of vertices and edges where each edge connects consecutive vertices. (Edges AND vertices may be repeated.)

• Trail: A walk that does NOT repeat any EDGES. (Vertices may be repeated.)

• Path: A walk that does NOT repeat any VERTICES (and therefore never repeats edges either).

• Closed Walk / Circuit: A trail that starts and ends at the SAME vertex (no repeated edges, starts = ends).

• Cycle: A closed path starts and ends at the same vertex with NO repeated vertices (except start = end) and NO repeated edges.

Quick Memory Aid:
• Trail = no repeated edges ("Track" -> no repeated tracks/edges)
• Path = no repeated vertices ("People" -> visit each place/vertex at most once)
• Closed = starts and ends at the same vertex.

The definitions are worth understanding as a nested hierarchy. Every path is a trail (because no repeated vertices implies no repeated edges), every trail is a walk (because a trail is a special kind of walk), and every cycle is a circuit (because no repeated vertices implies no repeated edges, and a cycle is closed). The reverse inclusions fail:
- A trail may not be a path (it can repeat vertices).
- A walk may not be a trail (it can repeat edges).
- A circuit may not be a cycle (it can repeat vertices).

The "closed" condition is orthogonal to the "no repetition" conditions. A walk can be closed or open, a trail can be closed or open, and a path can be closed (then it is a cycle) or open (then it is just a path). The terminology is summarized in this table:

| Term          | Repeated edges? | Repeated vertices? | Closed? |
|---------------|-----------------|--------------------|---------|
| Walk          | Yes             | Yes                | Either  |
| Trail         | No              | Yes                | Either  |
| Path          | No              | No                 | Open    |
| Circuit       | No              | Yes                | Closed  |
| Cycle         | No              | No                 | Closed  |

The table is worth memorizing because it makes the distinctions transparent. The key columns are "repeated edges" (the trail condition) and "repeated vertices" (the path condition). The "closed" column distinguishes circuits from trails and cycles from paths.

A subtle point: a cycle is a closed path, but a path is usually defined as open. Some authors allow a path to be closed (and then it is a cycle), but the standard convention is that a path has distinct vertices, so its endpoints are different. When the endpoints coincide, the object is a cycle, not a path. The same convention applies to trails: a trail is usually open, and a closed trail is a circuit.

The length of a walk, trail, path, circuit, or cycle is the number of edges it uses. A cycle of length 3 is a triangle; a cycle of length 4 is a square, and so on. The length is a useful summary statistic, and it is preserved under isomorphism.

Worked Example 1 (A walk that is not a trail):
Consider a triangle A-B-C-A with an extra edge C-D. The sequence A → B → C → B → A repeats the edge B-C and the vertex B. It is a walk (edges and vertices may repeat). It is not a trail (edge B-C is repeated). It is not a path (vertex B is repeated). It is closed (starts and ends at A), so it is a closed walk, but not a circuit or a cycle.

The example shows the most permissive category. The walk repeats both an edge and a vertex, which is allowed for a walk but forbidden for a trail and a path. The example is worth studying because it is the simplest walk that fails the trail condition, and because it shows the "closed" condition is independent of the repetition conditions.

Worked Example 2 (A trail that is not a path):
Consider a graph with vertices A, B, C, D and edges AB, BC, CA (triangle) plus CD. The sequence A → B → C → A → ... wait, that's closed. Let's use an open trail that repeats a vertex: A → B → C → A → D? But A is repeated. Is there an edge AD? Suppose the graph has edges AB, BC, CA, AD. Then A → B → C → A → D repeats vertex A but no edge. It is a trail (no repeated edges) but not a path (vertex A repeated). It is open (starts at A, ends at D). So it is an open trail that is not a path.

The example shows a trail that repeats a vertex. The edge CA is used once, and the vertex A is visited twice (at the start and again after C). The example is worth studying because it separates the trail condition (no repeated edges) from the path condition (no repeated vertices), and because it shows that a trail can be open.

Worked Example 3 (A path):
Consider the graph with vertices A, B, C, D and edges AB, BC, CD. The sequence A → B → C → D visits each vertex once and uses each edge once. It is a path (no repeated vertices, no repeated edges). It is open (starts at A, ends at D). It is not closed, so it is not a cycle.

The example is the simplest path. The sequence is a straight line through the vertices, with no repetitions. The example is worth studying because it is the standard positive case, and because it shows that a path is automatically a trail (no repeated edges) and a walk (obviously).

Worked Example 4 (A cycle):
Consider the triangle A-B-C-A. The sequence A → B → C → A visits A, B, C and returns to A. It is closed (starts and ends at A). It repeats no vertices except the start/end (A appears twice, but that is the closure). It repeats no edges. It is a cycle (closed path). It is also a circuit (closed trail) and a walk.

The example is the simplest cycle. The triangle is a 3-cycle, and it satisfies all the conditions: closed, no repeated edges, no repeated interior vertices. The example is worth studying because it is the standard positive case for cycles, and because it shows that a cycle is a special kind of circuit.

Worked Example 5 (A circuit that is not a cycle):
Consider a bowtie shape: triangles A-B-C-A and C-D-E-C meeting at C. The route A → B → C → D → E → C → A uses no edge twice, starts and ends at A, but visits C twice. It is a circuit (closed trail) because no edge is repeated and it is closed. It is NOT a cycle because vertex C is repeated (other than the start/end). The example is the standard circuit-not-cycle example.

The example is the classic distinction between a circuit and a cycle. The bowtie route is closed and edge-simple, but it revisits the central vertex C. The example is worth studying because it is the most-cited example of a circuit that is not a cycle, and because the figure-eight shape is easy to visualize.

Worked Example 6 (A closed walk that is not a circuit):
Consider a triangle A-B-C-A and the sequence A → B → C → B → A. This is closed (starts and ends at A), but it repeats the edge B-C (going C→B after B→C). It is a closed walk, but not a circuit (because it repeats an edge). It is not a cycle either.

The example shows a closed walk that fails the circuit condition. The edge B-C is traversed twice (once forward, once backward), so the walk is not a trail. The example is worth studying because it is the simplest closed walk that is not a circuit, and because it shows that "closed" alone is not enough for a circuit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WORKED EXAMPLES: IDENTIFYING ROUTE TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider a graph with a triangle A-B-C-A and an extra edge C-D:

1. A → B → C → B → A: Repeats edge B-C and vertex B. This is a Walk (not a trail or path). It is closed, so it is a closed walk.

2. A → B → C → A: Starts and ends at A, no repeated edges, no repeated interior vertices. This is a Cycle (and also a circuit, trail, and walk).

3. A → B → C → D: Visits A, B, C, D with no repeated vertices or edges. This is a Path (and also a trail and walk). It is open.

4. Suppose we have a bowtie shape: triangles A-B-C-A and C-D-E-C meeting at C. The route A → B → C → D → E → C → A uses no edge twice, starts and ends at A, but visits C twice. This is a Circuit (closed trail), NOT a cycle!

The examples show the full range of route types on small graphs. The first is a closed walk, the second a cycle, the third a path, and the fourth a circuit that is not a cycle. The examples are worth studying because they cover the key distinctions in a single paragraph, and because the graphs are small enough to check by hand.

Worked Example 7 (A path in a larger graph):
Consider a graph with vertices {1, 2, 3, 4, 5} and edges {12, 23, 34, 45, 15, 25}. The sequence 1 → 2 → 3 → 4 → 5 is a path: it visits each vertex once, uses each edge once, and is open. The edge 15 and 25 are not used, which is allowed for a path (paths do not need to use all edges).

The example shows a path that does not use all edges. The path is a subgraph of the larger graph, and the unused edges are irrelevant. The example is worth studying because it emphasizes that paths are about vertices, not edges, and because it shows that a path can exist even when the graph has extra edges.

Worked Example 8 (A trail that uses all edges Euler trail):
Consider a graph with vertices {1, 2, 3, 4} and edges {12, 23, 34, 41, 13}. The sequence 2 → 1 → 3 → 4 → 1? That repeats vertex 1. Let's find a trail that uses all edges: 2 → 1 → 3 → 4 → 1? Edges used: 21, 13, 34, 41. All 5 edges? No, edge 12 is used, 23 is not. Let me try: 2 → 3 → 1 → 2? That repeats 2. The graph has 5 edges and 4 vertices, with two odd vertices (1 and 3). An Euler trail exists from 1 to 3: 1 → 2 → 3 → 1 → 4 → 3? Edges: 12, 23, 13, 14, 43. That uses 5 edges, starts at 1, ends at 3, no repeated edges. It is a trail (no repeated edges), but it repeats vertex 1 (visited twice) and vertex 3 (visited twice). So it is not a path.

The example shows an Euler trail, which is a trail that uses every edge. It is not a path because it repeats vertices. The example is worth studying because it connects the route vocabulary to Euler trails, and because it shows that a trail can be long and still not be a path.

Worked Example 9 (A cycle in a larger graph):
Consider a graph with vertices {1, 2, 3, 4, 5} and edges {12, 23, 34, 45, 51, 13, 24}. The sequence 1 → 2 → 3 → 1 is a cycle (triangle). The sequence 1 → 2 → 4 → 5 → 1 is a 4-cycle. The graph contains multiple cycles, and each is a closed path. The unused edges (34, 13, 24) are not part of the specific cycle.

The example shows multiple cycles in a single graph. The cycles are subgraphs, and they can share edges or vertices. The example is worth studying because it shows that a graph can have many cycles, and because it emphasizes that a cycle is a specific subgraph, not a property of the whole graph.

Worked Example 10 (A circuit that uses all edges Euler circuit):
Consider a graph with vertices {1, 2, 3, 4} and edges {12, 23, 34, 41} (a square). The sequence 1 → 2 → 3 → 4 → 1 is a cycle (and also a circuit, because it is closed and edge-simple). It uses all 4 edges. Since every vertex has degree 2 (even), the graph has an Euler circuit. The circuit is also a cycle because the square has no repeated vertices.

The example shows a graph where the Euler circuit is also a cycle. The square is the simplest case where the circuit and cycle coincide. The example is worth studying because it shows that the distinction between circuit and cycle is only meaningful when the circuit repeats vertices, which the square does not.

Worked Example 11 (A circuit that repeats vertices the bowtie again):
Consider the bowtie graph: triangles A-B-C-A and C-D-E-C meeting at C. The route A → B → C → D → E → C → A is a circuit (closed trail) because no edge is repeated. It is not a cycle because C is repeated. The graph has 6 vertices and 6 edges, and every vertex has degree 2 except C, which has degree 4. The graph has an Euler circuit (all degrees even), and the circuit is the bowtie route.

The example restates the bowtie as an Euler circuit. The circuit uses all edges and repeats the central vertex C. The example is worth studying because it connects the circuit/cycle distinction to Euler's theorem, and because the bowtie is the standard example where an Euler circuit is not a cycle.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONNECTIVITY AND BRIDGES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Connected Graph: A graph in which there is a path between EVERY pair of vertices.

• Disconnected Graph: A graph split into two or more separate pieces (called connected components).

• Connected Component: A maximal connected subgraph. Every vertex belongs to exactly one component, and two vertices are in the same component if and only if there is a path between them.

• Bridge: An edge in a connected graph whose removal disconnects the graph (increases the number of components).

The connectivity definitions are worth understanding as global properties. A connected graph has one component; a disconnected graph has two or more. The number of components is a graph invariant (it is preserved under isomorphism), and it is the first thing to check when analyzing a graph's overall structure.

The bridge definition is worth understanding as a local property with a global consequence. A bridge is a single edge whose removal disconnects the graph. Bridges are important for several reasons: they are the edges that no cycle can contain (a cycle must cross a bridge twice to return, which is impossible), they are the edges that a Hamilton cycle cannot use, and they are the edges that an Euler circuit can use but only in specific configurations. Recognizing bridges is a basic skill in graph analysis.

The relationship between bridges and cycles is worth stating explicitly: an edge is a bridge if and only if it lies on no cycle. The proof is a standard exercise: if an edge lies on a cycle, removing it leaves the cycle intact (as a path), so the graph stays connected; conversely, if removing an edge disconnects the graph, there is no alternate path between its endpoints, so no cycle contains it.

Worked Example 12 (A bridge in a simple graph):
Consider a graph consisting of two triangles connected by a single edge e between them. Removing edge e splits the graph into two separate components. Therefore, edge e is a bridge. Removing any edge inside one of the triangles leaves the graph connected, so those edges are NOT bridges.

The example is the standard bridge example. The bridge is the only connection between the two triangles, and its removal disconnects the graph. The example is worth studying because it shows the bridge in a clean graph, and because the contrast between the bridge and the triangle edges is instructive.

Worked Example 13 (A graph with no bridges):
Consider a square (4-cycle). Removing any edge leaves a path of length 3, which is still connected. So the square has no bridges. Every edge lies on a cycle, which is the reason no edge is a bridge.

The example shows a bridgeless graph. The square is 2-edge-connected (removing any single edge does not disconnect it). The example is worth studying because it shows the "no bridges" case, and because it confirms the theorem that an edge is a bridge if and only if it lies on no cycle.

Worked Example 14 (A disconnected graph):
Consider a graph with vertices {1, 2, 3, 4} and edges {12, 34} (two disjoint edges). The graph has two components: {1, 2} and {3, 4}. It is disconnected. There is no path from 1 to 3, for example.

The example is the simplest disconnected graph. The two components are separate, and no edge connects them. The example is worth studying because it is the standard disconnected case, and because the component count (2) is easy to verify.

Worked Example 15 (An isolated vertex):
Consider a graph with vertices {1, 2, 3} and edges {12}. Vertex 3 has degree 0 and is an isolated vertex. The graph has two components: {1, 2} and {3}. It is disconnected.

The example shows an isolated vertex. The isolated vertex is its own component, and it contributes to the component count. The example is worth studying because isolated vertices are common in disconnected graphs, and because they are the simplest case of a component.

Worked Example 16 (A bridge in a larger graph):
Consider a graph with vertices {1, 2, 3, 4, 5, 6} and edges {12, 23, 31} (triangle 1-2-3) plus edges {34, 45, 56, 64} (a 4-cycle 3-4-5-6-3 with diagonal 46? Let me simplify: edges {34, 45, 56, 63} forming a 4-cycle). The edge 34 is a bridge? Removing 34 disconnects the triangle from the 4-cycle, so yes, 34 is a bridge. The edges inside the triangle and the 4-cycle are not bridges.

The example shows a bridge connecting two cyclic components. The bridge is the only connection between the triangle and the 4-cycle. The example is worth studying because it shows a bridge between two bridgeless subgraphs, which is a common pattern.

Worked Example 17 (Connectivity of a tree):
A tree with n vertices is connected and has n−1 edges. Every edge of a tree is a bridge (removing any edge disconnects the tree). The tree is the extreme case where every edge is a bridge.

The example shows the tree as the "all bridges" graph. Trees are connected and acyclic, so every edge is a bridge. The example is worth studying because it is the standard example of a graph where every edge is a bridge, and because it connects connectivity to acyclicity.

Worked Example 18 (A graph with multiple components):
Consider a graph with vertices {1, 2, 3, 4, 5, 6} and edges {12, 23, 31} (triangle) and {45, 56} (path). The graph has three components: {1, 2, 3}, {4, 5, 6}, and... wait, {4, 5, 6} is connected via 45 and 56, so it is one component. So there are two components: the triangle and the path. The graph is disconnected with 2 components.

The example shows a disconnected graph with two non-trivial components. The components are the triangle and the path. The example is worth studying because it shows that components can have internal structure, and because the component count is a useful summary.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE HIERARCHY OF ROUTE TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The route types form a hierarchy of increasingly restrictive conditions:

  Walk ⊇ Trail ⊇ Path
  Walk ⊇ Closed Walk ⊇ Circuit ⊇ Cycle

The inclusions mean that every object on the right is also an object on the left. For example, every path is a trail, every trail is a walk, every cycle is a circuit, and every circuit is a closed walk. The reverse inclusions fail, and the counterexamples are the ones we have seen:

• A walk that is not a trail: A → B → C → B → A (repeats edge B-C).
• A trail that is not a path: A → B → C → A → D (repeats vertex A).
• A circuit that is not a cycle: A → B → C → D → E → C → A (repeats vertex C).

The hierarchy is worth understanding as a decision tree for classifying a given route. Start with the most permissive category (walk) and check the conditions in order:
1. Is it closed? If yes, it is a closed walk; if no, it is an open walk.
2. Does it repeat any edges? If no, it is a trail (or circuit if closed); if yes, it is only a walk.
3. Does it repeat any vertices (other than the start/end)? If no, it is a path (or cycle if closed); if yes, it is a trail/circuit but not a path/cycle.

The decision tree makes the classification algorithmic and removes the ambiguity that informal language sometimes creates.

Worked Example 19 (Classifying a route):
Consider the route A → B → C → D → B → E in a graph with edges AB, BC, CD, DB, BE. 
- Is it closed? No (starts at A, ends at E). So it is an open walk.
- Does it repeat any edges? Edges used: AB, BC, CD, DB, BE. No repeats. So it is a trail.
- Does it repeat any vertices? Vertices: A, B, C, D, B, E. B is repeated. So it is not a path.
- Conclusion: open trail (not a path).

The example shows the decision tree in action. The route is open, edge-simple, but vertex-repeating. The classification is "open trail." The example is worth studying because it exercises the full decision tree, and because the route is non-trivial.

Worked Example 20 (Classifying a closed route):
Consider the route A → B → C → A → D → B in a graph with edges AB, BC, CA, AD, DB.
- Is it closed? No (starts at A, ends at B). So it is an open walk.
- Does it repeat any edges? Edges: AB, BC, CA, AD, DB. No repeats. So it is a trail.
- Does it repeat any vertices? Vertices: A, B, C, A, D, B. A and B are repeated. So it is not a path.
- Conclusion: open trail (not a path).

The example shows another open trail with repeated vertices. The classification is the same as the previous example. The example is worth studying because it shows that repeated vertices are common in trails, and because the decision tree handles them cleanly.

Worked Example 21 (Classifying a cycle):
Consider the route 1 → 2 → 3 → 4 → 1 in a graph with edges 12, 23, 34, 41.
- Is it closed? Yes (starts and ends at 1). So it is a closed walk.
- Does it repeat any edges? No. So it is a circuit.
- Does it repeat any vertices (other than the start/end)? No (1, 2, 3, 4, then back to 1). So it is a cycle.
- Conclusion: cycle (and circuit, trail, closed walk).

The example shows the classification of a cycle. The route satisfies all the conditions, so it is a cycle. The example is worth studying because it is the most restrictive case, and because it shows that a cycle is automatically a circuit, a trail, and a closed walk.

Worked Example 22 (Classifying a circuit that is not a cycle):
Consider the bowtie route A → B → C → D → E → C → A.
- Is it closed? Yes. So it is a closed walk.
- Does it repeat any edges? No. So it is a circuit.
- Does it repeat any vertices (other than the start/end)? Yes, C is repeated. So it is not a cycle.
- Conclusion: circuit (not a cycle).

The example shows the circuit-not-cycle classification. The route is edge-simple and closed, but it repeats the central vertex. The example is worth studying because it is the standard case where the circuit/cycle distinction matters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. NAVIGATING GRAPHS IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The vocabulary of walks, trails, paths, circuits, and cycles is used throughout graph theory and its applications.

• GPS navigation: A route from A to B is a path (no repeated vertices) if the GPS avoids loops, but it may be a walk if the driver makes a U-turn or revisits a street. The distinction matters for the "shortest path" algorithms, which assume paths (no repeated vertices).

• Network routing: A data packet's route through a network is a walk (it may revisit routers if there are loops), but a well-designed routing protocol produces a path (no repeated routers). The connectivity of the network determines whether any route exists at all.

• Euler and Hamilton problems: Euler circuits are circuits (closed trails) that use every edge; Hamilton cycles are cycles that visit every vertex. The vocabulary of this topic is the foundation for both.

• Bridges in infrastructure: A bridge in a road network is a road whose closure would disconnect the network. Identifying bridges is important for resilience planning and for understanding which roads are critical.

• Social network analysis: A path between two people is a chain of friendships; a cycle is a mutual friendship loop. The shortest path (fewest edges) is a standard measure of social distance.

• Circuit design: In electrical circuits, a cycle is a closed loop of wires, and a bridge is a wire whose removal breaks the circuit. The vocabulary is used directly in circuit analysis.

The variety of applications is worth emphasizing because it explains why the vocabulary matters. The same terms walk, trail, path, circuit, cycle, bridge apply to roads, networks, friendships, and circuits, and the theorems proved about them apply to all of these domains. The precision of the definitions is what makes the theorems possible.

Worked Example 23 (GPS route as a path):
A GPS route from A to B visits A → C → D → B with no repeated vertices. It is a path. If the driver accidentally takes a wrong turn and revisits C, the route becomes a walk (with a repeated vertex) but is no longer a path. The GPS recalculates to restore a path.

The example shows the path/walk distinction in a navigation context. The path is the ideal route, and the walk is what happens when the driver deviates. The example is worth studying because it makes the abstract definitions concrete, and because it shows why "shortest path" algorithms assume paths.

Worked Example 24 (Network bridge):
A network has two subnets connected by a single router (a bridge). If the router fails, the network splits into two disconnected components. The bridge is a single point of failure, and identifying it is a standard network analysis task.

The example shows the bridge concept in a network context. The bridge is the critical link, and its failure disconnects the network. The example is worth studying because it shows the practical importance of bridges, and because the "single point of failure" interpretation is intuitive.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from confusing the repetition conditions or misidentifying bridges.

• Confusing a trail with a path. A trail forbids repeated edges but allows repeated vertices; a path forbids both. The route A → B → C → A → D is a trail (no repeated edges) but not a path (A is repeated). The distinction is the most common source of confusion.

• Confusing a circuit with a cycle. A circuit is a closed trail (no repeated edges, but vertices may repeat); a cycle is a closed path (no repeated vertices). The bowtie route is a circuit but not a cycle.

• Assuming every closed walk is a circuit. A closed walk may repeat edges, which disqualifies it from being a circuit. The route A → B → C → B → A is a closed walk but not a circuit (edge B-C is repeated).

• Assuming every walk is a trail. A walk may repeat edges, which disqualifies it from being a trail. The route A → B → C → B → A repeats edge B-C, so it is a walk but not a trail.

• Misidentifying a bridge. A bridge is an edge whose removal disconnects the graph. An edge that lies on a cycle is never a bridge (because the cycle provides an alternate path). To check whether an edge is a bridge, remove it and test connectivity.

• Confusing a disconnected graph with a graph that has a bridge. A disconnected graph has multiple components; a bridge is an edge whose removal creates multiple components. A connected graph can have a bridge (two triangles joined by an edge), and a disconnected graph has no bridges by definition (bridges are defined for connected graphs, or more generally as edges whose removal increases the component count).

• Assuming an isolated vertex is connected to itself. An isolated vertex has degree 0 and is its own component. It is not connected to any other vertex, and a graph with an isolated vertex is disconnected (unless it is the only vertex).

• Forgetting that a path cannot repeat vertices, even the start. A path is open by convention, so the start and end are different. A closed path is a cycle, not a path. Mixing the two is a category error.

• Assuming a tree's edges are not bridges. Every edge of a tree is a bridge, because removing any edge disconnects the tree. Trees are the extreme case where all edges are bridges.

• Confusing the length of a route with its type. Length (number of edges) is independent of the route type. A long walk can still be a walk, and a short path can still be a path. The type depends on repetitions, not on length.

Every one of these errors disappears if the definitions are applied systematically (using the decision tree), and if the connectivity/bridge checks are performed by removing the edge and testing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A walk allows repeated vertices and edges; a trail forbids repeated edges; a path forbids repeated vertices. The hierarchy is Walk ⊇ Trail ⊇ Path.

• A circuit is a closed trail (no repeated edges, starts = ends); a cycle is a closed path (no repeated vertices, starts = ends). The hierarchy is Closed Walk ⊇ Circuit ⊇ Cycle.

• A cycle is a special kind of circuit (one with no repeated vertices), and a path is a special kind of trail (one with no repeated vertices).

• A graph is connected if every pair of vertices is linked by a path. A disconnected graph splits into connected components.

• A bridge is a single edge whose removal breaks a connected graph into disconnected components. An edge is a bridge if and only if it lies on no cycle.

• The bowtie graph (two triangles sharing a vertex) has an Euler circuit that is a circuit but not a cycle, because it repeats the shared vertex.

• Trees are connected and acyclic, and every edge of a tree is a bridge.

• Isolated vertices are their own components, and a graph with an isolated vertex plus other vertices is disconnected.

• The decision tree for classifying a route: (1) is it closed? (2) does it repeat edges? (3) does it repeat vertices (other than the start/end)? The answers determine whether it is a walk, trail, path, circuit, or cycle.

• The vocabulary models real-world navigation: GPS routes (paths), network packets (walks or paths), infrastructure bridges (critical edges), and Euler/Hamilton problems (circuits and cycles).

• The route-type distinctions are preserved under isomorphism: isomorphic graphs have the same walk/trail/path/circuit/cycle structure.

• A connected graph with no bridges is called 2-edge-connected; a graph with a bridge has at least one "critical" edge whose failure disconnects it.

• The connectivity and bridge concepts are the foundation for the Euler and Hamilton topics: Euler circuits require connectedness, and Hamilton cycles are obstructed by bridges.
`,
  examples: [
    "A -> B -> C -> D with no repeated vertices is a path.",
    "A -> B -> C -> A (a triangle) is a cycle of length 3.",
    "A figure-eight route that passes through the center intersection twice without reusing any street is a circuit, not a cycle.",
    "A single ferry route connecting an island's road network to the mainland's road network is a bridge.",
    "If a graph has an isolated vertex (degree 0) and other connected vertices, the graph is disconnected with at least 2 components.",
    "A -> B -> C -> B -> A repeats edge B-C and vertex B, so it is a closed walk but not a trail or path.",
    "A -> B -> C -> A -> D repeats vertex A but no edge, so it is a trail but not a path.",
    "A -> B -> C -> D -> E -> C -> A in a bowtie graph is a circuit (closed trail) but not a cycle, because C is repeated.",
    "A -> B -> C -> D in a graph with edges AB, BC, CD is a path (and automatically a trail and a walk).",
    "In a square 1-2-3-4-1, the route 1 -> 2 -> 3 -> 4 -> 1 is a cycle (and also a circuit, trail, and closed walk).",
    "A square has no bridges, because removing any edge leaves a connected path.",
    "Two triangles connected by a single edge have that edge as a bridge; removing it disconnects the graph.",
    "A tree with n vertices has n−1 edges, every one of which is a bridge.",
    "A disconnected graph with components {1,2} and {3,4} has no path from 1 to 3, so it is not connected.",
    "An isolated vertex is a component by itself; a graph with an isolated vertex and other vertices has at least 2 components.",
    "The route A -> B -> C -> D -> B -> E is an open trail (no repeated edges) but not a path (B is repeated).",
    "The route A -> B -> C -> A -> D -> B is an open trail (no repeated edges) but not a path (A and B are repeated).",
    "A closed walk that repeats an edge (A -> B -> C -> B -> A) is not a circuit, because circuits forbid repeated edges.",
    "A walk that repeats a vertex but not an edge (A -> B -> C -> A -> D) is a trail but not a path.",
    "A cycle is automatically a circuit, a trail, and a closed walk; the reverse inclusions fail.",
    "The bowtie graph's Euler circuit is a circuit but not a cycle, because the central vertex is visited twice.",
    "A GPS route that avoids revisiting any intersection is a path; a route with a U-turn is a walk.",
    "A network's single router connecting two subnets is a bridge; its failure disconnects the network.",
    "A connected graph with no bridges is 2-edge-connected; a square is 2-edge-connected, but a bowtie is not (the shared vertex is a cut vertex, though not a bridge).",
    "The edge connecting two triangles in a bowtie is not a bridge (it is part of cycles in both triangles), but the shared vertex is a cut vertex.",
    "A bridge lies on no cycle; an edge on a cycle is never a bridge.",
    "The component count is an isomorphism invariant: two isomorphic graphs have the same number of connected components.",
    "A path is open by convention, so a closed path is called a cycle, not a path.",
    "The length of a route (number of edges) does not determine its type; type depends on repetitions, not length.",
    "A long trail can repeat many vertices and still be a trail; a short walk can repeat an edge and fail to be a trail.",
  ],
};

export default topic;