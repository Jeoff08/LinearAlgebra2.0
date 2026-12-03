// filename: understanding-venn-diagrams.ts

const topic = {
  id: "understanding-venn-diagrams",
  title: "Understanding Venn Diagrams",
  summary: "Represent universal sets, complements, and relationships between sets (disjoint, subset, overlapping) using Venn diagrams.",
  details: `
Named after English logician John Venn, a Venn diagram is a visual map that uses a rectangle and overlapping circles to show all logical relationships between sets.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE UNIVERSAL SET (U) AND COMPLEMENT (A')
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Universal Set (U): The set of ALL elements under consideration in a given problem. In a Venn diagram, U is drawn as the outer rectangle.
- Set A: Drawn as a circle inside U.
- Complement of A (written A' or A^c): The set of all elements in U that are NOT in A.
  In set-builder form: A' = { x | x ∈ U and x ∉ A }.
  In a Venn diagram, A' is the entire region inside the rectangle U that lies OUTSIDE circle A.

Worked Example:
Let U = {1, 2, 3, 4, 5, 6, 7, 8} and A = {2, 4, 6, 8}.
Then A' = {1, 3, 5, 7}.
Notice also:
- (A')' = A (the complement of a complement is the original set).
- U' = ∅ and ∅' = U.
- n(A) + n(A') = n(U).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FOUR WAYS TWO SETS CAN RELATE IN A VENN DIAGRAM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Disjoint Sets (No Overlap):
   A and B have NO elements in common. Drawn as two separate circles that do not touch.
   Example: Even integers and odd integers.

2. Proper Subsets (One Inside the Other):
   If A ⊂ B, circle A is drawn completely inside circle B.
   Example: A = dogs, B = mammals.

3. Equal Sets:
   A = B, so both sets occupy the exact same circle.

4. Overlapping (Intersecting) Sets:
   The general case where A and B share some elements, A has some elements not in B, and B has some elements not in A.
   This divides U into FOUR distinct regions:
   - Region I: Inside A only (in A, not in B)
   - Region II: Overlap (in BOTH A and B)
   - Region III: Inside B only (in B, not in A)
   - Region IV: Outside both circles (in U, in neither A nor B)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. READING ELEMENTS FROM A VENN DIAGRAM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Worked Example:
Suppose U = {1, 2, 3, 4, 5, 6, 7, 8, 9}, with:
- Region I (A only): {1, 2}
- Region II (both A and B): {3, 4}
- Region III (B only): {5, 6, 7}
- Region IV (outside both): {8, 9}

From the diagram we can immediately read:
- A = {1, 2, 3, 4}
- B = {3, 4, 5, 6, 7}
- Elements in A but not B = {1, 2}
- Elements in neither A nor B = {8, 9}
- A' = {5, 6, 7, 8, 9}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- The rectangle represents the universal set U; circles represent subsets of U.
- The complement A' contains everything in U outside circle A, so n(A) + n(A') = n(U).
- Two general overlapping circles partition U into 4 regions: A only, both A & B, B only, and neither.
`,
  examples: [
    "If U = {a, b, c, d, e} and A = {a, e}, then A' = {b, c, d}.",
    "If n(U) = 50 and n(A) = 18, then n(A') = 50 - 18 = 32.",
    "Disjoint sets like {1, 2} and {3, 4} are drawn as non-overlapping circles.",
    "Since every square is a rectangle, the circle for Squares sits completely inside the circle for Rectangles.",
    "In a two-circle Venn diagram, the region outside both circles represents elements in neither A nor B."
  ],
};

export default topic;
