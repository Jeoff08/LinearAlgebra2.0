// filename: de-morgans-laws.ts

const topic = {
  id: "de-morgans-laws",
  title: "De Morgan's Laws",
  summary: "Apply De Morgan's Laws to negate conjunctions and disjunctions in symbolic logic, English sentences, and set theory.",
  details: `
When you negate a compound statement joined by AND or OR, you cannot simply attach "not" to the first part—you must negate BOTH parts AND flip the connective! This rule is known as De Morgan's Laws, named after 19th-century mathematician Augustus De Morgan.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DE MORGAN'S LAWS FOR LOGIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Negation of a Conjunction (AND becomes OR):
   ~(p ∧ q)  ≡  ~p ∨ ~q

2. Negation of a Disjunction (OR becomes AND):
   ~(p ∨ q)  ≡  ~p ∧ ~q

Memory Tip: "Distribute the negation ~ to both statements, and flip ∧ to ∨ (or ∨ to ∧)."

Truth Table Verification for ~(p ∧ q) ≡ ~p ∨ ~q:
- p=T, q=T:  ~(T ∧ T) = ~T = F  |  ~T ∨ ~T = F ∨ F = F  (match)
- p=T, q=F:  ~(T ∧ F) = ~F = T  |  ~T ∨ ~F = F ∨ T = T  (match)
- p=F, q=T:  ~(F ∧ T) = ~F = T  |  ~F ∨ ~T = T ∨ F = T  (match)
- p=F, q=F:  ~(F ∧ F) = ~F = T  |  ~F ∨ ~F = T ∨ T = T  (match)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. APPLYING DE MORGAN'S LAWS TO ENGLISH SENTENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Worked Example 1 (Negating AND):
Statement: "The car is fast and reliable." (F ∧ R)
Negation: "The car is not fast, OR it is not reliable." (~F ∨ ~R)
(If the car is slow, or if it breaks down, the original claim is false!)

Worked Example 2 (Negating OR / "Neither-Nor"):
Statement: "I will take Chemistry or Physics." (C ∨ P)
Negation: "I will not take Chemistry AND I will not take Physics." (~C ∧ ~P)
In everyday English: "I will take NEITHER Chemistry NOR Physics."

Worked Example 3 (Simplifying Existing Negations):
Write an equivalent statement without parentheses for ~(~p ∨ q):
  ~(~p ∨ q) ≡ ~(~p) ∧ ~q ≡ p ∧ ~q.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONNECTION TO SET THEORY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
De Morgan's Laws apply identically to sets (where ' is complement, ∩ is intersection/AND, and ∪ is union/OR):
- (A ∩ B)' = A' ∪ B'
- (A ∪ B)' = A' ∩ B'

Example: In a Venn diagram, the region outside both circles (A ∪ B)' is the exact same region as A' ∩ B' (not in A AND not in B).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- ~(p ∧ q) ≡ ~p ∨ ~q  (negating AND produces OR).
- ~(p ∨ q) ≡ ~p ∧ ~q  (negating OR produces AND).
- "Neither p nor q" translates to ~p ∧ ~q, which is ~(p ∨ q).
- In set theory: (A ∩ B)' = A' ∪ B' and (A ∪ B)' = A' ∩ B'.
`,
  examples: [
    "Negation of 'I have a dog and a cat': 'I do not have a dog or I do not have a cat.'",
    "Negation of 'She is a doctor or a lawyer': 'She is not a doctor and not a lawyer' (neither a doctor nor a lawyer).",
    "~(~p ∧ ~q) ≡ ~(~p) ∨ ~(~q) ≡ p ∨ q.",
    "~(p ∨ ~q) ≡ ~p ∧ ~(~q) ≡ ~p ∧ q.",
    "In set notation, (A ∪ B)' = A' ∩ B'."
  ],
};

export default topic;
