// filename: equivalent-statements.ts

const topic = {
  id: "equivalent-statements",
  title: "Equivalent Statements",
  summary: "Determine when two compound statements are logically equivalent (≡) using truth tables, and master key equivalences for conditionals.",
  details: `
Two compound statements are logically equivalent if they have the EXACT SAME truth value in every single row of their truth tables. Logical equivalence (written P ≡ Q) lets us rewrite complicated statements in simpler or more useful forms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. TESTING LOGICAL EQUIVALENCE WITH TRUTH TABLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To test whether two statements A and B are equivalent:
1. Build a truth table containing columns for both A and B.
2. Compare their final columns row by row.
3. If every row matches, then A ≡ B (equivalently, A ↔ B is a tautology). If even one row differs, they are NOT equivalent.

Worked Example: Show that p → q ≡ ~p ∨ q.
- p=T, q=T:  p → q = T  |  ~p ∨ q = F ∨ T = T  (match)
- p=T, q=F:  p → q = F  |  ~p ∨ q = F ∨ F = F  (match)
- p=F, q=T:  p → q = T  |  ~p ∨ q = T ∨ T = T  (match)
- p=F, q=F:  p → q = T  |  ~p ∨ q = T ∨ F = T  (match)
All 4 rows match! Therefore, "If p, then q" is logically equivalent to "Not p, or q."

Example in English:
"If you don't leave now, you will miss the train" (~L → M) is equivalent to "Leave now, or you will miss the train" (L ∨ M).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. NEGATION OF A CONDITIONAL STATEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When is p → q false? Only when p is True and q is False!
Therefore, the negation of p → q is NOT another conditional—it is a conjunction:

  ~(p → q)  ≡  p ∧ ~q

Worked Example:
Negate: "If I win the lottery, I will buy a yacht."
Negation: "I win the lottery, AND I will not buy a yacht."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FUNDAMENTAL LOGICAL EQUIVALENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Double Negation:    ~(~p) ≡ p
- Commutative Laws:   p ∧ q ≡ q ∧ p   and   p ∨ q ≡ q ∨ p
- Associative Laws:   (p ∧ q) ∧ r ≡ p ∧ (q ∧ r)   and   (p ∨ q) ∨ r ≡ p ∨ (q ∨ r)
- Distributive Laws:  p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)
                      p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)
- Contrapositive:     p → q ≡ ~q → ~p
- Conditional as OR:  p → q ≡ ~p ∨ q
- Biconditional:      p ↔ q ≡ (p → q) ∧ (q → p)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Two statements are equivalent (≡) if and only if their truth table columns are identical.
- Every conditional p → q can be rewritten as ~p ∨ q or as its contrapositive ~q → ~p.
- The negation of p → q is p ∧ ~q (the single case where the conditional is false).
`,
  examples: [
    "p → q is equivalent to ~p ∨ q: 'If you study, you pass' ≡ 'You don't study, or you pass.'",
    "The negation of 'If it snows, school is closed' is 'It snows and school is not closed.'",
    "p → q is equivalent to its contrapositive ~q → ~p, NOT its converse q → p.",
    "By double negation, ~(~p) ≡ p.",
    "By the distributive law, p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)."
  ],
};

export default topic;
