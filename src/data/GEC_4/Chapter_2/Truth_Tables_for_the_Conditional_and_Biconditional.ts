// filename: truth-tables-for-the-conditional-and-biconditional.ts

const topic = {
  id: "truth-tables-for-the-conditional-and-biconditional",
  title: "Truth Tables for the Conditional and Biconditional",
  summary: "Master the truth tables for conditional (p → q) and biconditional (p ↔ q) statements, and form the converse, inverse, and contrapositive.",
  details: `
Conditional ("if-then") and biconditional ("if and only if") statements are the backbone of mathematical proofs and everyday rules. Understanding when a conditional promise is broken is the key to its truth table.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE CONDITIONAL TRUTH TABLE (p → q)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Think of p → q as a promise: "If you pass the test (p), then I will buy you dinner (q)."
When is the promise BROKEN (False)? ONLY when p is True (you passed) and q is False (no dinner)!
If p is False (you didn't pass), the promise was never broken—so p → q is vacuously TRUE.

Truth Table for p → q:
- p = T, q = T  =>  p → q = T
- p = T, q = F  =>  p → q = F   (ONLY false case!)
- p = F, q = T  =>  p → q = T
- p = F, q = F  =>  p → q = T

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE BICONDITIONAL TRUTH TABLE (p ↔ q)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The biconditional p ↔ q means (p → q) ∧ (q → p). It is TRUE whenever p and q have the SAME truth value (both True or both False), and FALSE when they have opposite truth values.

Truth Table for p ↔ q:
- p = T, q = T  =>  p ↔ q = T
- p = T, q = F  =>  p ↔ q = F
- p = F, q = T  =>  p ↔ q = F
- p = F, q = F  =>  p ↔ q = T

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONVERSE, INVERSE, AND CONTRAPOSITIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Given a conditional statement p → q, there are three related conditionals:

- Original:       p → q    ("If p, then q")
- Converse:       q → p    ("If q, then p" — swap p and q)
- Inverse:       ~p → ~q   ("If not p, then not q" — negate both)
- Contrapositive: ~q → ~p  ("If not q, then not p" — swap AND negate)

Worked Example:
Original: "If it rains (p), then the grass is wet (q)."
- Converse (q → p): "If the grass is wet, then it rains." (Not necessarily true—sprinklers!)
- Inverse (~p → ~q): "If it does not rain, then the grass is not wet." (Not necessarily true!)
- Contrapositive (~q → ~p): "If the grass is not wet, then it does not rain." (ALWAYS has the same truth value as the original!)

Crucial Equivalence:
- Original (p → q) is logically equivalent to its Contrapositive (~q → ~p).
- Converse (q → p) is logically equivalent to the Inverse (~p → ~q).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Conditional p → q is FALSE ONLY when p is True and q is False (T → F = F).
- Biconditional p ↔ q is TRUE when p and q have the same truth value (both T or both F).
- A conditional statement and its contrapositive (~q → ~p) are always logically equivalent.
- The converse (q → p) and inverse (~p → ~q) are equivalent to each other, but NOT to the original statement.
`,
  examples: [
    "'If 2 + 2 = 5, then pigs can fly' (F → F) is logically TRUE because the antecedent is false.",
    "'If 2 + 2 = 4, then 3 > 10' (T → F) is FALSE.",
    "(p ↔ q) is True when p = F and q = F, because both have the same truth value.",
    "Contrapositive of 'If x = 3, then x^2 = 9' is 'If x^2 != 9, then x != 3' (both are true).",
    "Converse of 'If you live in Miami, then you live in Florida' (T) is 'If you live in Florida, then you live in Miami' (F)."
  ],
};

export default topic;
