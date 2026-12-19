// filename: de-morgans-laws.ts

const topic = {
  id: "de-morgans-laws",
  title: "De Morgan's Laws",
  summary:
    "Apply De Morgan's Laws to negate conjunctions and disjunctions in symbolic logic, English sentences, and set theory.",
  details: `
When you negate a compound statement joined by AND or OR, you cannot simply attach "not" to the first part you must negate BOTH parts AND flip the connective! This rule is known as De Morgan's Laws, named after 19th-century mathematician Augustus De Morgan. De Morgan's Laws are among the most important identities in all of logic and set theory. They tell us exactly how negation interacts with conjunction and disjunction, and they appear everywhere from simplifying logical expressions to proving theorems in set theory to designing digital circuits. Without these laws, many logical arguments would be far more difficult to analyze. Mastering them gives you a powerful tool for simplifying negations and seeing the hidden structure in complex statements.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DE MORGAN'S LAWS FOR LOGIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

De Morgan's Laws consist of two symmetric rules that describe how negation distributes over conjunction and disjunction. Each law tells you how to negate a compound statement correctly.

1. Negation of a Conjunction (AND becomes OR):
   ~(p ∧ q)  ≡  ~p ∨ ~q

   This law says that the negation of "p and q" is "not p or not q." The negation is distributed to both statements, and the AND is flipped to OR. The intuition is straightforward: if it is false that both p and q are true, then at least one of them must be false. That is exactly what "~p or ~q" says either p is false, or q is false (or both). For example, the negation of "The car is fast and reliable" is "The car is not fast or it is not reliable." If the car is slow, or if it breaks down, the original claim is false and that is precisely what the negated statement says.

2. Negation of a Disjunction (OR becomes AND):
   ~(p ∨ q)  ≡  ~p ∧ ~q

   This law says that the negation of "p or q" is "not p and not q." Again, the negation is distributed to both statements, and the OR is flipped to AND. The intuition: if it is false that at least one of p or q is true, then both must be false. That is exactly what "~p and ~q" says p is false and q is false. For example, the negation of "I will take Chemistry or Physics" is "I will not take Chemistry and I will not take Physics." In everyday English, we say "I will take neither Chemistry nor Physics." This is one of the most common applications of De Morgan's Laws.

Memory Tip: "Distribute the negation ~ to both statements, and flip ∧ to ∨ (or ∨ to ∧)."

This memory tip captures the essence of both laws. The negation is like a "flip" that passes through the parentheses and changes the connective as it goes. Think of it as a rule for "pushing" the negation inward: whenever the negation crosses a connective, it flips that connective. This is why the laws are sometimes called "De Morgan's transformations" or "negation-pushing rules."

Truth Table Verification for ~(p ∧ q) ≡ ~p ∨ ~q:
- p=T, q=T:  ~(T ∧ T) = ~T = F  |  ~T ∨ ~T = F ∨ F = F  (match)
- p=T, q=F:  ~(T ∧ F) = ~F = T  |  ~T ∨ ~F = F ∨ T = T  (match)
- p=F, q=T:  ~(F ∧ T) = ~F = T  |  ~F ∨ ~T = T ∨ F = T  (match)
- p=F, q=F:  ~(F ∧ F) = ~F = T  |  ~F ∨ ~F = T ∨ T = T  (match)

The truth table confirms that the two expressions have the same truth value in every possible row, which means they are logically equivalent. This is the gold standard for proving a logical identity: if the truth tables match in every row, the expressions are equivalent. The same verification can be done for the second law, ~(p ∨ q) ≡ ~p ∧ ~q, and it will also show a perfect match.

The truth table verification is important because it shows that De Morgan's Laws are not just convenient rules of thumb they are logically necessary. There is no possible assignment of truth values to p and q that would make ~(p ∧ q) differ from ~p ∨ ~q. The two expressions are interchangeable in any context. This is why De Morgan's Laws can be used to simplify expressions and to transform statements without changing their meaning.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. APPLYING DE MORGAN'S LAWS TO ENGLISH SENTENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

De Morgan's Laws are not just abstract logical identities they apply directly to everyday English sentences. Being able to negate a compound statement correctly is a valuable skill in argumentation, writing, and critical thinking. Many logical errors in everyday reasoning come from negating compound statements incorrectly.

Worked Example 1 (Negating AND):
Statement: "The car is fast and reliable." (F ∧ R)
Negation: "The car is not fast, OR it is not reliable." (~F ∨ ~R)
(If the car is slow, or if it breaks down, the original claim is false!)

This example shows how the negation distributes to both parts and flips the AND to OR. A common mistake is to negate only one part: "The car is not fast and reliable." This is ambiguous it could mean "The car is not fast, but it is reliable" or "It is not the case that the car is fast and reliable." The correct negation is "The car is not fast or it is not reliable," which makes it clear that at least one of the two claims is false. This is why De Morgan's Laws are so important they remove ambiguity and force you to state the negation precisely.

Worked Example 2 (Negating OR / "Neither-Nor"):
Statement: "I will take Chemistry or Physics." (C ∨ P)
Negation: "I will not take Chemistry AND I will not take Physics." (~C ∧ ~P)
In everyday English: "I will take NEITHER Chemistry NOR Physics."

The phrase "neither ... nor" is the natural English way to express the negation of an "or" statement. "I will take neither Chemistry nor Physics" is logically equivalent to "I will not take Chemistry and I will not take Physics." This is a direct application of De Morgan's second law: ~(C ∨ P) ≡ ~C ∧ ~P. Recognizing this pattern is useful because "neither ... nor" is common in everyday language, and translating it correctly into symbolic form is essential for logical analysis.

Worked Example 3 (Simplifying Existing Negations):
Write an equivalent statement without parentheses for ~(~p ∨ q):
  ~(~p ∨ q) ≡ ~(~p) ∧ ~q ≡ p ∧ ~q.

This example shows how De Morgan's Laws can be used iteratively to simplify nested negations. The outer negation is applied to the whole disjunction ~p ∨ q. By De Morgan's second law, this becomes ~(~p) ∧ ~q. Then, using the double-negation rule ~(~p) ≡ p, we simplify further to p ∧ ~q. The final result has no parentheses and no double negations it is in the simplest possible form.

This process of simplification is called "pushing negations inward" or "negation normalization." It is a standard technique in logic, computer science, and mathematics. The goal is to eliminate negations from outside parentheses and push them as far inward as possible, eventually applying them only to simple statements. This makes the expression easier to analyze and easier to implement in a computer program.

Another example: ~(p ∧ ~q) ≡ ~p ∨ ~(~q) ≡ ~p ∨ q. Again, the negation is distributed to both parts, the AND is flipped to OR, and the double negation is simplified. The result is ~p ∨ q, which is a disjunction of two simple statements with no parentheses.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONNECTION TO SET THEORY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

De Morgan's Laws apply identically to sets (where ' is complement, ∩ is intersection/AND, and ∪ is union/OR):
- (A ∩ B)' = A' ∪ B'
- (A ∪ B)' = A' ∩ B'

The connection between logic and set theory is deep and beautiful. The symbols are different, but the underlying structure is the same. In logic, we combine statements with AND and OR; in set theory, we combine sets with intersection and union. The negation in logic corresponds to the complement in set theory. And De Morgan's Laws work exactly the same way in both contexts.

Example: In a Venn diagram, the region outside both circles (A ∪ B)' is the exact same region as A' ∩ B' (not in A AND not in B).

This visual example makes the set-theoretic version of De Morgan's Laws intuitive. Draw two overlapping circles A and B inside a rectangle U. The region inside at least one circle is A ∪ B. The region outside both circles is (A ∪ B)'. Now look at the same diagram from a different angle: the region outside A is A', and the region outside B is B'. The region that is outside both A and outside B is A' ∩ B'. It is visually obvious that these are the same region the part of the rectangle that is not inside either circle. This is De Morgan's first law for sets.

The second law, (A ∩ B)' = A' ∪ B', can be visualized similarly. The region inside both circles is A ∩ B. The region outside this overlap is (A ∩ B)'. This includes everything outside A, everything outside B, and the parts of A and B that do not overlap. This is exactly the region A' ∪ B'. Again, the diagram makes the identity obvious.

These set-theoretic versions of De Morgan's Laws are used constantly in mathematics. For example, when proving that a set is open or closed in topology, or when simplifying expressions in probability, De Morgan's Laws allow you to convert between "not in the intersection" and "in the union of complements." They are one of the most frequently used identities in all of mathematics.

The parallel between logic and set theory is not a coincidence it reflects a deep connection between the two fields. In fact, set theory can be viewed as a model of logic, where each statement corresponds to the set of situations in which it is true. The operations of logic (AND, OR, NOT) correspond to the operations of set theory (intersection, union, complement). This correspondence is one of the reasons set theory is such a powerful foundation for mathematics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- ~(p ∧ q) ≡ ~p ∨ ~q  (negating AND produces OR). The negation is distributed to both statements, and the connective is flipped.
- ~(p ∨ q) ≡ ~p ∧ ~q  (negating OR produces AND). The same rule applies: distribute the negation and flip the connective.
- "Neither p nor q" translates to ~p ∧ ~q, which is ~(p ∨ q). This is one of the most common applications of De Morgan's Laws in everyday language.
- In set theory: (A ∩ B)' = A' ∪ B' and (A ∪ B)' = A' ∩ B'. The same laws apply, with complement playing the role of negation, intersection playing the role of AND, and union playing the role of OR.
- De Morgan's Laws can be used iteratively to simplify nested negations. Push the negations inward until they apply only to simple statements. This is a standard technique in logic and computer science.
- A common mistake is to negate only one part of a compound statement. For example, the negation of "p and q" is NOT "not p and q" it is "not p or not q." De Morgan's Laws prevent this mistake.
- De Morgan's Laws are logically necessary, not just convenient. The truth tables confirm that the two expressions are equivalent in every possible case.
- The laws are named after Augustus De Morgan, a 19th-century mathematician who formalized them, although the ideas were known earlier. They are among the most important identities in logic and set theory.
`,
  examples: [
    "Negation of 'I have a dog and a cat': 'I do not have a dog or I do not have a cat.'",
    "Negation of 'She is a doctor or a lawyer': 'She is not a doctor and not a lawyer' (neither a doctor nor a lawyer).",
    "~(~p ∧ ~q) ≡ ~(~p) ∨ ~(~q) ≡ p ∨ q.",
    "~(p ∨ ~q) ≡ ~p ∧ ~(~q) ≡ ~p ∧ q.",
    "In set notation, (A ∪ B)' = A' ∩ B'.",
  ],
};

export default topic;