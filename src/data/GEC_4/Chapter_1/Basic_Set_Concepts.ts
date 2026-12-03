// filename: basic-set-concepts.ts

const topic = {
  id: "basic-set-concepts",
  title: "Basic Set Concepts",
  summary: "Understand what a set is, represent sets using roster and set-builder notation, determine cardinality, and distinguish finite, infinite, equal, and equivalent sets.",
  details: `
Set theory is the foundation of modern mathematics. A set is simply a well-defined collection of distinct objects—called elements or members—such as numbers, letters, or people. "Well-defined" means there is an objective rule to decide whether any given object belongs to the set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DESCRIBING SETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
There are three main ways to represent a set:

1. Word Description:
   "The set of all even natural numbers less than 10."

2. Roster Method (Listing Elements):
   List the elements inside curly braces { }, separated by commas. Order does not matter, and duplicates are never listed twice.
   Example: A = {2, 4, 6, 8}

   For large or infinite sets, use an ellipsis (...) once the pattern is clear:
   - Natural numbers: N = {1, 2, 3, 4, ...}
   - Whole numbers: W = {0, 1, 2, 3, ...}
   - Integers: Z = {..., -2, -1, 0, 1, 2, ...}

3. Set-Builder Notation:
   Describes a set by stating a property that its elements must satisfy:
   B = { x | x is an integer and -2 <= x <= 2 }
   Read as: "The set of all x such that x is an integer between -2 and 2 inclusive."
   In roster form, B = {-2, -1, 0, 1, 2}.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. ELEMENT MEMBERSHIP AND THE EMPTY SET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Membership symbol ∈ ("is an element of"):
  If A = {2, 4, 6, 8}, then 4 ∈ A, while 5 ∉ A ("5 is not an element of A").
- The Empty Set (Null Set), denoted ∅ or { }:
  A set with NO elements at all.
  Example: { x | x is a natural number less than 1 } = ∅.
  Caution: {0} and {∅} are NOT empty—each contains 1 element!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CARDINALITY, FINITE VS. INFINITE SETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The cardinal number (cardinality) of set A, written n(A), is the number of distinct elements in A.
- If A = {a, e, i, o, u}, then n(A) = 5.
- n(∅) = 0.
- Finite Set: A set whose cardinality is 0 or a natural number (counting eventually stops).
- Infinite Set: A set whose elements cannot be counted to an end (e.g., N = {1, 2, 3, ...}).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EQUAL SETS VS. EQUIVALENT SETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Equal Sets (A = B): Have the EXACT same elements (order and repetition do not matter).
  Example: {1, 2, 3} = {3, 1, 2} = {1, 1, 2, 3}.
- Equivalent Sets (A ~ B): Have the SAME cardinality, n(A) = n(B), even if the elements are different.
  Example: A = {1, 2, 3} and B = {x, y, z} are equivalent (both have 3 elements), but NOT equal.
  Note: All equal sets are equivalent, but equivalent sets are not necessarily equal!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Sets are well-defined collections of distinct elements, written with { }.
- Use ∈ and ∉ to indicate membership; use ∅ or { } (never {∅}) for the empty set.
- Cardinality n(A) counts distinct elements in A.
- Equal sets have identical elements; equivalent sets have the same number of elements.
`,
  examples: [
    "Roster form of { x | x ∈ N and x < 5 } is {1, 2, 3, 4}.",
    "If S = {red, blue, green}, then red ∈ S, yellow ∉ S, and n(S) = 3.",
    "Sets {a, b, c} and {c, a, b} are equal (and therefore also equivalent).",
    "Sets {10, 20, 30} and {cat, dog, bird} are equivalent because both have cardinality 3.",
    "The set of months with 32 days is the empty set ∅, with n(∅) = 0."
  ],
};

export default topic;
