// filename: set-operations-with-two-sets.ts

const topic = {
  id: "set-operations-with-two-sets",
  title: "Set Operations with Two Sets",
  summary: "Perform intersection, union, set difference, and Cartesian product on two sets, and apply the Inclusion-Exclusion Principle for cardinality.",
  details: `
Just as numbers can be combined using addition and multiplication, sets can be combined using intersection, union, difference, and complement.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. INTERSECTION (∩), UNION (∪), AND DIFFERENCE (-)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Let U = {1, 2, 3, 4, 5, 6, 7, 8}, A = {1, 2, 3, 4}, and B = {3, 4, 5, 6}.

1. Intersection (A ∩ B) — "AND":
   The set of elements belonging to BOTH A and B.
   A ∩ B = { x | x ∈ A and x ∈ B }
   Example: A ∩ B = {3, 4}.
   (If A ∩ B = ∅, the sets are disjoint.)

2. Union (A ∪ B) — "OR":
   The set of elements belonging to A, or B, or BOTH.
   A ∪ B = { x | x ∈ A or x ∈ B }
   Example: A ∪ B = {1, 2, 3, 4, 5, 6}.

3. Set Difference (A - B):
   The set of elements in A that are NOT in B (equivalent to A ∩ B').
   Example: A - B = {1, 2}, while B - A = {5, 6}.

4. Combining with Complements:
   - A' = {5, 6, 7, 8},  B' = {1, 2, 7, 8}
   - (A ∪ B)' = {7, 8}  (elements in neither A nor B)
   - A' ∩ B' = {7, 8}   (notice (A ∪ B)' = A' ∩ B' — De Morgan's Law!)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CARDINALITY OF A UNION (INCLUSION-EXCLUSION PRINCIPLE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
If you add n(A) + n(B), the elements in the overlap A ∩ B are counted TWICE. Subtract n(A ∩ B) once to get the exact count:

  n(A ∪ B) = n(A) + n(B) - n(A ∩ B)

Worked Example (Survey Problem):
In a survey of 60 students:
- 35 play a sport (S)
- 28 play an instrument (I)
- 12 play BOTH a sport and an instrument
How many students play a sport OR an instrument? How many play NEITHER?
- n(S ∪ I) = 35 + 28 - 12 = 51 students.
- Neither = 60 - 51 = 9 students.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CARTESIAN PRODUCT (A × B)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The Cartesian product A × B is the set of all ordered pairs (a, b) where a ∈ A and b ∈ B:
  A × B = { (a, b) | a ∈ A and b ∈ B }
  n(A × B) = n(A) × n(B)

Example: If A = {1, 2} and B = {x, y, z}, then
  A × B = { (1,x), (1,y), (1,z), (2,x), (2,y), (2,z) }, with n(A × B) = 2 × 3 = 6.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Intersection A ∩ B means AND (shared elements); Union A ∪ B means OR (all combined elements).
- Difference A - B keeps elements in A that are not in B.
- Inclusion-Exclusion: n(A ∪ B) = n(A) + n(B) - n(A ∩ B).
- Always fill the innermost overlap (A ∩ B) FIRST when solving Venn diagram word problems!
`,
  examples: [
    "If A = {2, 4, 6} and B = {4, 6, 8}, then A ∩ B = {4, 6} and A ∪ B = {2, 4, 6, 8}.",
    "For A = {2, 4, 6} and B = {4, 6, 8}, A - B = {2} and B - A = {8}.",
    "If n(A) = 20, n(B) = 15, and n(A ∩ B) = 6, then n(A ∪ B) = 20 + 15 - 6 = 29.",
    "If n(U) = 40 and n(A ∪ B) = 29, then n((A ∪ B)') = 40 - 29 = 11.",
    "If C = {H, T} and D = {1, 2, 3}, then C × D has 2 × 3 = 6 ordered pairs."
  ],
};

export default topic;
