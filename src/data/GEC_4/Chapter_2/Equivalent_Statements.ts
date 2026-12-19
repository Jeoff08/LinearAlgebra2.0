// filename: equivalent-statements.ts

const topic = {
  id: "equivalent-statements",
  title: "Equivalent Statements",
  summary:
    "Determine when two compound statements are logically equivalent (≡) using truth tables, and master key equivalences for conditionals.",
  details: `
Two compound statements are logically equivalent if they have the EXACT SAME truth value in every single row of their truth tables. Logical equivalence (written P ≡ Q) lets us rewrite complicated statements in simpler or more useful forms. This is one of the most powerful ideas in logic because it means we can transform statements without changing their meaning. Logical equivalence is the foundation for simplifying expressions, proving theorems, and analyzing arguments. When two statements are equivalent, you can substitute one for the other in any context they are interchangeable. This is similar to how you can replace "2 + 3" with "5" in arithmetic because they are equal; in logic, you can replace P with Q because they are equivalent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. TESTING LOGICAL EQUIVALENCE WITH TRUTH TABLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To test whether two statements A and B are equivalent:
1. Build a truth table containing columns for both A and B.
2. Compare their final columns row by row.
3. If every row matches, then A ≡ B (equivalently, A ↔ B is a tautology). If even one row differs, they are NOT equivalent.

The truth table method is the gold standard for testing equivalence because it is mechanical and foolproof. It does not rely on intuition or guesswork it simply checks every possible case. If the final columns match in every row, the statements are equivalent. If they differ in even one row, they are not. This is a definitive test, and it works for any two compound statements, no matter how complex.

The connection to tautologies is worth noting. Saying "A ≡ B" is the same as saying "A ↔ B is a tautology." The biconditional A ↔ B is true whenever A and B have the same truth value. If A and B are equivalent, then A ↔ B is true in every row, which means it is a tautology. So testing equivalence is equivalent to testing whether a biconditional is a tautology. This is a useful connection because it links the concept of equivalence to the concept of tautology, which you have already learned about.

Worked Example: Show that p → q ≡ ~p ∨ q.
- p=T, q=T:  p → q = T  |  ~p ∨ q = F ∨ T = T  (match)
- p=T, q=F:  p → q = F  |  ~p ∨ q = F ∨ F = F  (match)
- p=F, q=T:  p → q = T  |  ~p ∨ q = T ∨ T = T  (match)
- p=F, q=F:  p → q = T  |  ~p ∨ q = T ∨ F = T  (match)
All 4 rows match! Therefore, "If p, then q" is logically equivalent to "Not p, or q."

This example is one of the most important equivalences in logic. It shows that every conditional statement can be rewritten as a disjunction. This is useful because disjunctions are sometimes easier to work with than conditionals, especially when simplifying expressions or proving theorems. The equivalence also explains why a conditional is true when its antecedent is false: if p is false, then ~p is true, so ~p ∨ q is true regardless of q. This matches the truth table definition of the conditional, where p → q is true whenever p is false.

Example in English:
"If you don't leave now, you will miss the train" (~L → M) is equivalent to "Leave now, or you will miss the train" (L ∨ M).

This English example shows how the equivalence works in practice. The conditional "If you don't leave now, you will miss the train" can be rewritten as the disjunction "Leave now, or you will miss the train." Both sentences mean the same thing: either you leave now, or you miss the train. The conditional version emphasizes the consequence of not leaving; the disjunction version presents the two alternatives directly. But logically, they are identical. This is a powerful illustration of how logical equivalence can reveal hidden connections between seemingly different statements.

The truth table test is not just a theoretical tool it is a practical method that you can use to check your work. Whenever you think two statements are equivalent, you can build a truth table and verify. If the columns match, you are right. If they don't, you are wrong. This is especially useful when you are learning the fundamental equivalences, because it lets you confirm that the rules you are memorizing are actually correct.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. NEGATION OF A CONDITIONAL STATEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When is p → q false? Only when p is True and q is False!
Therefore, the negation of p → q is NOT another conditional it is a conjunction:

  ~(p → q)  ≡  p ∧ ~q

The negation of a conditional is one of the most commonly misunderstood ideas in logic. Many people instinctively think that the negation of "If p, then q" is "If p, then not q." But this is incorrect. The negation of a conditional is not another conditional at all it is a conjunction. The reason is that a conditional is false in exactly one case: when the antecedent is true and the consequent is false. So the negation of the conditional is the statement that this case occurs: p is true AND q is false. This is why the negation is p ∧ ~q, not another conditional.

This equivalence can also be derived from the previous one. Since p → q ≡ ~p ∨ q, the negation is ~(~p ∨ q). By De Morgan's Law, this is ~(~p) ∧ ~q, which simplifies to p ∧ ~q. So the negation of a conditional follows directly from the equivalence between conditionals and disjunctions, combined with De Morgan's Laws. This is a nice example of how different logical laws work together.

Worked Example:
Negate: "If I win the lottery, I will buy a yacht."
Negation: "I win the lottery, AND I will not buy a yacht."

This example shows how the negation works in practice. The original statement says that winning the lottery guarantees buying a yacht. The negation says that this guarantee is broken: I win the lottery, but I do not buy a yacht. This is the only way the original statement can be false. If I don't win the lottery, the original statement is vacuously true (the promise is not tested). If I win and buy a yacht, the original statement is true. Only when I win and fail to buy a yacht is the original statement false. So the negation is exactly "I win the lottery, and I will not buy a yacht."

Understanding the negation of a conditional is important for many reasons. In mathematics, it is used in proof by contradiction: to prove that p → q is true, you can assume its negation (p ∧ ~q) and derive a contradiction. In everyday reasoning, it helps you avoid the common mistake of negating a conditional incorrectly. For example, the negation of "If it rains, the game is cancelled" is not "If it doesn't rain, the game is not cancelled" it is "It rains, and the game is not cancelled." This is a subtle but important distinction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FUNDAMENTAL LOGICAL EQUIVALENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There is a standard set of logical equivalences that every student of logic should know. These laws are the "algebra" of logic they let you simplify expressions, transform statements, and prove equivalences without having to build truth tables every time. Learning these laws is like learning the rules of algebra: once you know them, you can manipulate logical expressions with confidence and ease.

- Double Negation:    ~(~p) ≡ p

  The double negation law says that negating a statement twice returns the original statement. This is intuitive: if it is not the case that it is not raining, then it is raining. The double negation law is used constantly in simplifying expressions. Whenever you see two negations in a row, you can cancel them and replace them with the original statement.

- Commutative Laws:   p ∧ q ≡ q ∧ p   and   p ∨ q ≡ q ∨ p

  The commutative laws say that the order of the operands does not matter for conjunction and disjunction. "p and q" is the same as "q and p," and "p or q" is the same as "q or p." This is similar to the commutative property of addition and multiplication in arithmetic. The commutative laws are useful for rearranging expressions to make them easier to work with.

- Associative Laws:   (p ∧ q) ∧ r ≡ p ∧ (q ∧ r)   and   (p ∨ q) ∨ r ≡ p ∨ (q ∨ r)

  The associative laws say that the grouping of operands does not matter for conjunction and disjunction. "(p and q) and r" is the same as "p and (q and r)." This means you can drop the parentheses when writing a chain of conjunctions or disjunctions, because the result is the same regardless of how you group them. The associative laws are useful for simplifying long expressions and for proving that certain operations are well-defined.

- Distributive Laws:  p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)
                      p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)

  The distributive laws say that conjunction distributes over disjunction, and disjunction distributes over conjunction. This is similar to the distributive property in arithmetic, where a × (b + c) = a × b + a × c. The distributive laws are among the most powerful tools for simplifying expressions. They let you expand a conjunction into a disjunction (or vice versa), which is often useful for putting an expression into a standard form.

- Contrapositive:     p → q ≡ ~q → ~p

  The contrapositive law says that a conditional is logically equivalent to its contrapositive. The contrapositive of p → q is ~q → ~p you negate both the antecedent and the consequent and swap their positions. This is a very useful equivalence because it is often easier to prove the contrapositive than the original statement. For example, to prove "If n² is even, then n is even," you can prove the contrapositive: "If n is odd, then n² is odd." The contrapositive is logically equivalent, so proving it proves the original statement.

  It is important to distinguish the contrapositive from the converse and the inverse. The converse of p → q is q → p, and the inverse is ~p → ~q. Neither the converse nor the inverse is equivalent to the original conditional in general. Only the contrapositive is always equivalent. This is a common source of confusion, so it is worth remembering: the contrapositive is equivalent, but the converse and inverse are not.

- Conditional as OR:  p → q ≡ ~p ∨ q

  This equivalence, which we proved with a truth table earlier, says that a conditional can always be rewritten as a disjunction. This is useful because it lets you convert conditionals into a form that is easier to manipulate with the other laws. For example, if you have an expression with both conditionals and disjunctions, you can convert all the conditionals to disjunctions and then use the distributive and associative laws to simplify.

- Biconditional:      p ↔ q ≡ (p → q) ∧ (q → p)

  The biconditional law says that "p if and only if q" is equivalent to the conjunction of the two conditionals "p → q" and "q → p." This is why the biconditional is sometimes called the "double conditional." It asserts that p implies q and q implies p, which together mean that p and q are equivalent. This equivalence is useful for proving biconditional statements: to prove p ↔ q, you can prove both p → q and q → p separately.

These seven laws form the core of logical algebra. Together with De Morgan's Laws (which you learned about separately), they let you simplify and transform almost any logical expression. The best way to learn them is to practice using them try simplifying expressions, proving equivalences, and converting between different forms. With enough practice, these laws will become second nature, and you will be able to manipulate logical expressions as easily as you manipulate algebraic ones.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Two statements are equivalent (≡) if and only if their truth table columns are identical. This is the definitive test for logical equivalence. If the final columns match in every row, the statements are equivalent; if they differ in even one row, they are not.
- Every conditional p → q can be rewritten as ~p ∨ q or as its contrapositive ~q → ~p. These are two of the most useful equivalences in logic. The first lets you convert conditionals to disjunctions; the second lets you prove statements by proving their contrapositives.
- The negation of p → q is p ∧ ~q (the single case where the conditional is false). This is a common source of errors, so it is worth remembering: the negation of a conditional is a conjunction, not another conditional.
- The fundamental logical equivalences (double negation, commutative, associative, distributive, contrapositive, conditional as OR, biconditional) are the "algebra" of logic. They let you simplify expressions and prove equivalences without truth tables.
- The contrapositive is equivalent to the original conditional, but the converse and inverse are not. This is a crucial distinction. Only the contrapositive is guaranteed to have the same truth value as the original statement.
- Logical equivalence is used throughout mathematics, computer science, and philosophy. It is the basis for simplifying expressions, proving theorems, and analyzing arguments.
- The truth table method and the algebraic laws are complementary. Truth tables are mechanical and foolproof but can be tedious for complex expressions. The algebraic laws are faster but require memorization and practice. Using both together gives you the best of both worlds.
- Learning logical equivalences is like learning a new language. At first, it may seem overwhelming, but with practice, you will become fluent and be able to manipulate logical expressions with ease.
`,
  examples: [
    "p → q is equivalent to ~p ∨ q: 'If you study, you pass' ≡ 'You don't study, or you pass.'",
    "The negation of 'If it snows, school is closed' is 'It snows and school is not closed.'",
    "p → q is equivalent to its contrapositive ~q → ~p, NOT its converse q → p.",
    "By double negation, ~(~p) ≡ p.",
    "By the distributive law, p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r).",
  ],
};

export default topic;