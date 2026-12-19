// filename: set-operations-with-two-sets.ts

const topic = {
  id: "set-operations-with-two-sets",
  title: "Set Operations with Two Sets",
  summary:
    "Perform intersection, union, set difference, and Cartesian product on two sets, and apply the Inclusion-Exclusion Principle for cardinality.",
  details: `
Just as numbers can be combined using addition and multiplication, sets can be combined using intersection, union, difference, and complement. These operations are the basic tools of set theory, and they appear everywhere in mathematics from probability and statistics to computer science and logic. Understanding how to combine sets is essential for solving counting problems, analyzing surveys, and working with databases. This topic focuses on operations involving two sets, which is the foundation for the more complex three-set operations covered elsewhere. Once you master two-set operations, three-set problems become much easier because they build on the same principles.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. INTERSECTION (∩), UNION (∪), AND DIFFERENCE (-)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let U = {1, 2, 3, 4, 5, 6, 7, 8}, A = {1, 2, 3, 4}, and B = {3, 4, 5, 6}. We will use these sets throughout this section to illustrate each operation. The universal set U contains every element under consideration, so any element we discuss must come from U.

1. Intersection (A ∩ B)   "AND":
   The set of elements belonging to BOTH A and B.
   A ∩ B = { x | x ∈ A and x ∈ B }
   Example: A ∩ B = {3, 4}.
   (If A ∩ B = ∅, the sets are disjoint.)

   The intersection is like the overlap of two circles in a Venn diagram. It contains only the elements that are in both sets simultaneously. Think of it as the "AND" operation: an element must be in A AND in B to be in the intersection. In our example, 3 and 4 are the only elements that appear in both A and B, so A ∩ B = {3, 4}. If two sets have no elements in common that is, if their intersection is empty they are called disjoint. Disjoint sets are like two circles that do not touch or overlap at all.

   The intersection operation is commutative: A ∩ B = B ∩ A. It is also associative: (A ∩ B) ∩ C = A ∩ (B ∩ C). These properties make intersection easy to work with in complex expressions. Intersection also distributes over union: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C). These algebraic properties are useful for simplifying set expressions.

2. Union (A ∪ B)   "OR":
   The set of elements belonging to A, or B, or BOTH.
   A ∪ B = { x | x ∈ A or x ∈ B }
   Example: A ∪ B = {1, 2, 3, 4, 5, 6}.

   The union is like combining the contents of two containers into one larger container. It contains every element that is in A, every element that is in B, and every element that is in both. Think of it as the "OR" operation: an element must be in A OR in B (or both) to be in the union. In our example, the union includes 1, 2, 3, 4 from A and 5, 6 from B, giving {1, 2, 3, 4, 5, 6}. Notice that 3 and 4 appear in both sets, but they are listed only once in the union sets never list duplicates.

   The union operation is also commutative: A ∪ B = B ∪ A. It is associative: (A ∪ B) ∪ C = A ∪ (B ∪ C). And it distributes over intersection: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C). These properties mirror the properties of addition and multiplication in arithmetic, which is why set operations are sometimes called "set algebra."

   A common mistake is to think that the union "adds" the sets together and counts overlapping elements twice. But sets do not count duplicates the union of {1, 2, 3, 4} and {3, 4, 5, 6} is {1, 2, 3, 4, 5, 6}, not {1, 2, 3, 3, 4, 4, 5, 6}. The overlapping elements 3 and 4 appear only once in the union. This is why the cardinality formula for unions must subtract the overlap otherwise, the overlap would be counted twice.

3. Set Difference (A - B):
   The set of elements in A that are NOT in B (equivalent to A ∩ B').
   Example: A - B = {1, 2}, while B - A = {5, 6}.

   The set difference is like taking A and removing everything that is also in B. It contains only the elements that are in A but not in B. Think of it as "A minus B" or "A without B." In our example, A = {1, 2, 3, 4} and B = {3, 4, 5, 6}. The elements 3 and 4 are in both sets, so we remove them from A. What remains is {1, 2}, which is A - B. Conversely, B - A removes the elements of A from B, leaving {5, 6}.

   The set difference is not commutative: A - B is not the same as B - A (unless A = B). It is also not associative. However, it can be expressed in terms of intersection and complement: A - B = A ∩ B'. This equivalence is useful because it lets you convert between difference and intersection/complement, which may be easier to work with in some expressions.

   Set difference is closely related to the concept of "relative complement." The complement of B (written B') is everything in U that is not in B. The difference A - B is the part of A that is also in B'. So A - B = A ∩ B'. This is why set difference is sometimes called the "relative complement" of B in A.

4. Combining with Complements:
   - A' = {5, 6, 7, 8},  B' = {1, 2, 7, 8}
   - (A ∪ B)' = {7, 8}  (elements in neither A nor B)
   - A' ∩ B' = {7, 8}   (notice (A ∪ B)' = A' ∩ B'   De Morgan's Law!)

   The complement of a set A, written A', is the set of all elements in the universal set U that are not in A. In our example, U = {1, 2, 3, 4, 5, 6, 7, 8} and A = {1, 2, 3, 4}, so A' = {5, 6, 7, 8}. Similarly, B' = {1, 2, 7, 8}. The complement is like the "negation" of a set it flips membership. If an element is in A, it is not in A'; if it is not in A, it is in A'.

   Complements interact with unions and intersections in a beautiful way, known as De Morgan's Laws:
   - (A ∪ B)' = A' ∩ B'
   - (A ∩ B)' = A' ∪ B'

   These laws say that the complement of a union is the intersection of the complements, and the complement of an intersection is the union of the complements. In our example, (A ∪ B)' = {7, 8} and A' ∩ B' = {7, 8}, confirming the first law. De Morgan's Laws are named after Augustus De Morgan, a 19th-century mathematician who formalized them. They are among the most important identities in set theory and logic.

   De Morgan's Laws are useful for simplifying expressions and for solving problems involving "neither" or "not both" conditions. For example, if a survey asks how many people use neither product A nor product B, the answer is n((A ∪ B)') = n(A' ∩ B'). This is often easier to compute than working directly with the union.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CARDINALITY OF A UNION (INCLUSION-EXCLUSION PRINCIPLE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If you add n(A) + n(B), the elements in the overlap A ∩ B are counted TWICE. Subtract n(A ∩ B) once to get the exact count:

  n(A ∪ B) = n(A) + n(B) - n(A ∩ B)

This formula is called the Inclusion-Exclusion Principle for two sets. The name comes from the idea that you first "include" the sizes of both sets (add them), then "exclude" the overlap (subtract it) to correct for double-counting. Without the subtraction, the overlapping elements would be counted twice once in n(A) and once in n(B) which would overestimate the size of the union.

The logic is easy to see with a Venn diagram. The union A ∪ B consists of three regions: the part of A that is not in B, the part of B that is not in A, and the overlap A ∩ B. When you add n(A) and n(B), you are counting the overlap twice: once as part of A and once as part of B. To get the correct total, you must subtract the overlap once. The formula does exactly that.

Worked Example (Survey Problem):
In a survey of 60 students:
- 35 play a sport (S)
- 28 play an instrument (I)
- 12 play BOTH a sport and an instrument
How many students play a sport OR an instrument? How many play NEITHER?

- n(S ∪ I) = 35 + 28 - 12 = 51 students. The 12 students who play both are counted twice when we add 35 and 28, so we subtract 12 once to correct for the double-counting. The result is 51 students who play at least one of the two activities.
- Neither = 60 - 51 = 9 students. The total number surveyed is 60. Of these, 51 play at least one activity, so the remaining 9 play neither. This is the region outside both circles in the Venn diagram, (S ∪ I)'.

This example shows how the Inclusion-Exclusion Principle is used in practice. Survey problems are the most common application of this formula. The key steps are:
1. Identify the two sets and their sizes.
2. Identify the overlap (the number who belong to both sets).
3. Apply the formula to find the union.
4. If the total number surveyed is given, subtract the union from the total to find the number who belong to neither set.

A common mistake is to forget to subtract the overlap. If you simply add 35 + 28 = 63, you get a number larger than the total surveyed (60), which is impossible. The subtraction corrects this error. Another common mistake is to subtract the overlap from the wrong quantity. The formula subtracts the overlap once, not twice. Subtracting it twice would give 35 + 28 - 12 - 12 = 39, which is too small. The correct answer is 51.

The Inclusion-Exclusion Principle can be visualized with a Venn diagram. Draw two overlapping circles S and I inside a rectangle representing the universal set of 60 students. The overlap contains 12 students. The part of S outside the overlap contains 35 - 12 = 23 students. The part of I outside the overlap contains 28 - 12 = 16 students. The total inside the circles is 23 + 12 + 16 = 51, confirming the formula. The region outside the circles contains 60 - 51 = 9 students.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CARTESIAN PRODUCT (A × B)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Cartesian product A × B is the set of all ordered pairs (a, b) where a ∈ A and b ∈ B:
  A × B = { (a, b) | a ∈ A and b ∈ B }
  n(A × B) = n(A) × n(B)

The Cartesian product is different from the other set operations because it creates a new set of ordered pairs rather than combining existing elements. The name comes from René Descartes, the French mathematician and philosopher who invented coordinate geometry. The Cartesian product is the mathematical foundation of coordinate systems the familiar xy-plane is the Cartesian product of the real numbers with themselves, R × R.

Example: If A = {1, 2} and B = {x, y, z}, then
  A × B = { (1,x), (1,y), (1,z), (2,x), (2,y), (2,z) }, with n(A × B) = 2 × 3 = 6.

Notice that the ordered pairs are written with parentheses, not curly braces. This is because order matters in an ordered pair: (1, x) is different from (x, 1). The first element of each pair comes from A, and the second element comes from B. Since A has 2 elements and B has 3 elements, there are 2 × 3 = 6 possible pairs. This is why the cardinality of the Cartesian product is the product of the cardinalities.

The Cartesian product is not commutative: A × B is not the same as B × A (unless A = B). For example, (1, x) is in A × B but not in B × A. The Cartesian product is also not associative: (A × B) × C is not the same as A × (B × C). The elements of (A × B) × C are pairs whose first component is itself a pair, while the elements of A × (B × C) are pairs whose second component is a pair. These are different types of objects.

The Cartesian product is useful in many areas of mathematics and computer science. In probability, the sample space of two independent experiments is the Cartesian product of their individual sample spaces. In computer science, the Cartesian product is used to model combinations of inputs or states. In database theory, the Cartesian product (also called the cross join) combines every row of one table with every row of another table. Understanding the Cartesian product is essential for working with ordered pairs, relations, and functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Intersection A ∩ B means AND (shared elements); Union A ∪ B means OR (all combined elements). These are the two most fundamental set operations. Intersection finds what the sets have in common; union combines everything.
- Difference A - B keeps elements in A that are not in B. It is equivalent to A ∩ B' and is sometimes called the relative complement of B in A.
- The complement A' is everything in the universal set that is not in A. De Morgan's Laws relate complements to unions and intersections: (A ∪ B)' = A' ∩ B' and (A ∩ B)' = A' ∪ B'.
- Inclusion-Exclusion: n(A ∪ B) = n(A) + n(B) - n(A ∩ B). This formula corrects for double-counting the overlap. It is essential for solving survey problems and counting problems.
- The Cartesian product A × B is the set of all ordered pairs (a, b) with a ∈ A and b ∈ B. Its cardinality is n(A) × n(B). It is not commutative and not associative.
- Always fill the innermost overlap (A ∩ B) FIRST when solving Venn diagram word problems! This is the key to the inside-out method. Once you know the overlap, you can find the "only A" and "only B" regions by subtracting the overlap from the totals.
- Two sets divide the universal set into four regions: A only, B only, A ∩ B, and neither. Understanding these four regions is the key to solving two-set problems.
- Set operations obey algebraic laws similar to arithmetic: commutativity, associativity, and distributivity. De Morgan's Laws are particularly important for working with complements.
`,
  examples: [
    "If A = {2, 4, 6} and B = {4, 6, 8}, then A ∩ B = {4, 6} and A ∪ B = {2, 4, 6, 8}.",
    "For A = {2, 4, 6} and B = {4, 6, 8}, A - B = {2} and B - A = {8}.",
    "If n(A) = 20, n(B) = 15, and n(A ∩ B) = 6, then n(A ∪ B) = 20 + 15 - 6 = 29.",
    "If n(U) = 40 and n(A ∪ B) = 29, then n((A ∪ B)') = 40 - 29 = 11.",
    "If C = {H, T} and D = {1, 2, 3}, then C × D has 2 × 3 = 6 ordered pairs.",
  ],
};

export default topic;