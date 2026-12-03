// filename: subsets.ts

const topic = {
  id: "subsets",
  title: "Subsets",
  summary: "Distinguish subsets from proper subsets, understand the role of the empty set, and calculate the total number of subsets (2^n) of a finite set.",
  details: `
When every element of one set also belongs to another set, the first set is contained inside the second. Understanding subsets and proper subsets is essential for comparing collections and counting possibilities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. SUBSETS (⊆) AND PROPER SUBSETS (⊂)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Subset (A ⊆ B):
  Set A is a subset of set B if every element of A is also an element of B.
  - Every set is a subset of itself: A ⊆ A.
  - The empty set is a subset of EVERY set: ∅ ⊆ A.

- Proper Subset (A ⊂ B):
  Set A is a proper subset of set B if A ⊆ B AND A != B (meaning B contains at least one element not in A).
  - A set is NEVER a proper subset of itself.
  - ∅ is a proper subset of every non-empty set.

Worked Examples:
Let A = {1, 3}, B = {1, 2, 3, 4}, and C = {3, 1}.
- A ⊆ B (true) and A ⊂ B (true, since 2 and 4 are in B but not A).
- A ⊆ C (true, every element of A is in C), but A ⊂ C is FALSE because A = C.
- {1, 5} ⊈ B (false, because 5 ∉ B).

Caution: Do not confuse ∈ (element of) with ⊆ (subset of)!
- 1 ∈ {1, 2, 3} is TRUE, but {1} ∈ {1, 2, 3} is FALSE.
- {1} ⊆ {1, 2, 3} is TRUE, but 1 ⊆ {1, 2, 3} is FALSE.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. COUNTING SUBSETS AND PROPER SUBSETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For a finite set with n elements (n(A) = n), each element has 2 independent choices: either it is IN the subset or OUT of the subset.

- Number of Subsets of A:  2^n
- Number of Proper Subsets of A:  2^n - 1  (we subtract 1 to exclude the set A itself)

Worked Example (Listing All Subsets):
Let S = {a, b, c}. Here n = 3.
- Total subsets = 2^3 = 8:
  - 0 elements: ∅
  - 1 element: {a}, {b}, {c}
  - 2 elements: {a, b}, {a, c}, {b, c}
  - 3 elements: {a, b, c}
- Proper subsets = 2^3 - 1 = 7 (all of the above except {a, b, c}).

Real-World Application (Pizza Toppings):
A pizza shop offers 6 optional toppings. How many different topping combinations (including plain cheese = ∅) are possible?
  2^6 = 64 combinations!
If you must choose fewer than all 6 toppings (proper subsets), there are 2^6 - 1 = 63 choices.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- A ⊆ B means every element of A is in B; A ⊂ B means A ⊆ B and A != B.
- ∅ is a subset of every set; every set is a subset of itself.
- Use ∈ for individual elements and ⊆ for sets.
- A set with n elements has 2^n subsets and 2^n - 1 proper subsets.
`,
  examples: [
    "{2, 4} ⊂ {1, 2, 3, 4, 5} because every element of {2, 4} is in the larger set and they are not equal.",
    "{a, b} ⊆ {b, a} is true, but {a, b} ⊂ {b, a} is false.",
    "A set with 4 elements has 2^4 = 16 subsets and 2^4 - 1 = 15 proper subsets.",
    "The empty set ∅ has 2^0 = 1 subset (itself) and 0 proper subsets.",
    "With 5 sandwich add-ons available, a customer has 2^5 = 32 possible add-on combinations."
  ],
};

export default topic;
