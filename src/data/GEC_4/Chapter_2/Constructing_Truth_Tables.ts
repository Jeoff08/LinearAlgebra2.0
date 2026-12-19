// filename: constructing-truth-tables.ts

const topic = {
  id: "constructing-truth-tables",
  title: "Constructing Truth Tables",
  summary:
    "Build truth tables for negation, conjunction, disjunction, and multi-connective compound statements, and identify tautologies and contradictions.",
  details: `
A truth table lists every possible combination of truth values for the simple statements in a compound expression and shows the resulting truth value of the entire expression. Truth tables are one of the most powerful tools in logic because they provide a mechanical, foolproof method for determining the truth value of any compound statement. No matter how complex the expression, a truth table will always give you the correct answer provided you build it carefully. Truth tables are used in mathematics, computer science (especially in designing digital circuits), philosophy, and law. They are the foundation for understanding logical equivalence, validity of arguments, and the behavior of logical connectives.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. BASIC TRUTH TABLES (~, ∧, ∨)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every truth table is built from the truth tables of the basic connectives. Understanding these three fundamental tables is the key to constructing tables for more complex expressions. Each connective has a precise rule that determines its truth value based on the truth values of its inputs.

1. Negation (~p): Flips the truth value.
   - p = T  =>  ~p = F
   - p = F  =>  ~p = T

   The negation is the simplest connective because it takes only one input and produces the opposite value. If a statement is true, its negation is false. If a statement is false, its negation is true. There are no other possibilities. This is why the negation is sometimes called the "NOT" operation. The negation is also its own inverse: applying it twice returns the original value. That is, ~(~p) = p. This property is useful for simplifying expressions and for checking your work.

2. Conjunction (p ∧ q): TRUE ONLY when BOTH p and q are true.
   - T ∧ T = T
   - T ∧ F = F
   - F ∧ T = F
   - F ∧ F = F

   The conjunction is the logical version of "and." It asserts that both statements are true. If either statement is false, the conjunction is false. Only when both are true is the conjunction true. This is why the conjunction is sometimes called the "AND" operation. The conjunction is commutative (p ∧ q = q ∧ p) and associative ((p ∧ q) ∧ r = p ∧ (q ∧ r)), which makes it easy to work with in complex expressions. The conjunction is also idempotent: p ∧ p = p. Repeating a statement in a conjunction does not change the truth value.

3. Disjunction (p ∨ q): FALSE ONLY when BOTH p and q are false (inclusive OR).
   - T ∨ T = T
   - T ∨ F = T
   - F ∨ T = T
   - F ∨ F = F

   The disjunction is the logical version of "or," but with an important twist: it is inclusive. This means that p ∨ q is true when p is true, when q is true, or when both are true. The only case where the disjunction is false is when both p and q are false. This is different from the exclusive "or" used in everyday language, where "or" sometimes means "one or the other but not both." In logic, "or" always includes the possibility of both unless stated otherwise. The disjunction is also commutative, associative, and idempotent: p ∨ q = q ∨ p, (p ∨ q) ∨ r = p ∨ (q ∨ r), and p ∨ p = p.

These three basic tables are the building blocks for all other truth tables. Every compound statement, no matter how complex, can be analyzed by repeatedly applying these three rules. The negation flips a single value, the conjunction requires both inputs to be true, and the disjunction requires at least one input to be true. Once you have memorized these three tables, you can construct the truth table for any compound statement.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. NUMBER OF ROWS IN A TRUTH TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If a compound statement contains n distinct simple statements, its truth table has 2^n rows. This formula follows from the fact that each simple statement has 2 possible truth values (true or false), and the truth values of different statements are independent. For each statement, there are 2 choices, so for n statements there are 2 × 2 × 2 × ... × 2 (n times) = 2^n possible combinations.

- 1 statement (p): 2^1 = 2 rows. The possible combinations are T and F.
- 2 statements (p, q): 2^2 = 4 rows. The combinations are TT, TF, FT, FF. Notice the pattern: the first column alternates every row (T, T, F, F), and the second column alternates every two rows (T, F, T, F). This pattern ensures that all combinations are covered exactly once.
- 3 statements (p, q, r): 2^3 = 8 rows. The combinations are TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF. The first column alternates every four rows, the second every two rows, and the third every row. This systematic pattern makes it easy to list all combinations without missing any or repeating any.

The 2^n formula is important because it tells you how many rows your truth table will have before you start building it. This helps you plan your work and check that you have not missed any cases. For example, if you are building a truth table for a statement with 4 variables, you know immediately that it will have 2^4 = 16 rows. If your table has only 15 rows, you know you made a mistake somewhere.

The pattern for filling in the columns is worth memorizing. The rightmost variable alternates T, F, T, F, ... The next variable to the left alternates in pairs: T, T, F, F, T, T, F, F, ... The next one alternates in blocks of four: T, T, T, T, F, F, F, F, ... And so on. This pattern guarantees that every possible combination appears exactly once, which is the whole point of a truth table.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. STEP-BY-STEP TRUTH TABLE CONSTRUCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Constructing a truth table is a systematic process. The key is to work from the inside out: first compute the values of the simplest sub-expressions (negations and parenthesized parts), then combine them step by step until you reach the final column. This is similar to the order of operations in arithmetic, where you evaluate expressions inside parentheses first, then apply the operations.

Worked Example: Construct a truth table for ~p ∨ (p ∧ q).

Row 1 (p=T, q=T): ~p = F,  p ∧ q = T,  ~p ∨ (p ∧ q) = F ∨ T = T
Row 2 (p=T, q=F): ~p = F,  p ∧ q = F,  ~p ∨ (p ∧ q) = F ∨ F = F
Row 3 (p=F, q=T): ~p = T,  p ∧ q = F,  ~p ∨ (p ∧ q) = T ∨ F = T
Row 4 (p=F, q=F): ~p = T,  p ∧ q = F,  ~p ∨ (p ∧ q) = T ∨ F = T

Final column: T, F, T, T.

This example illustrates the general procedure. Here is a step-by-step breakdown:

Step 1: Identify the simple statements. In this case, there are two: p and q. So the truth table will have 2^2 = 4 rows.

Step 2: Set up the columns. The first two columns are for the simple statements p and q. Then add columns for each sub-expression, working from the innermost to the outermost. For ~p ∨ (p ∧ q), the sub-expressions are ~p and p ∧ q. The final column is for the whole expression.

Step 3: Fill in the truth values for p and q. Use the standard pattern: TT, TF, FT, FF. This covers all possible combinations.

Step 4: Compute each sub-expression. For each row, apply the truth table for the relevant connective. For ~p, flip the value of p. For p ∧ q, use the conjunction table: true only when both are true.

Step 5: Compute the final expression. For each row, apply the disjunction table to the values of ~p and p ∧ q. The disjunction is true when at least one of its inputs is true.

Step 6: Check your work. Make sure every row is filled in, and that the final column follows logically from the previous columns. A good way to check is to recompute a row or two by hand.

The final column (T, F, T, T) tells you the truth value of ~p ∨ (p ∧ q) for each possible combination of truth values for p and q. This is the information that a truth table provides: a complete picture of how the compound statement behaves under all possible circumstances.

A common mistake is to compute the columns in the wrong order. If you try to compute the final expression before computing the sub-expressions, you will get confused. Always work from the inside out: innermost parentheses first, then negations, then conjunctions and disjunctions, then conditionals and biconditionals. This is the same order of operations you learned for evaluating expressions, applied to truth values instead of numbers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. TAUTOLOGIES, CONTRADICTIONS, AND CONTINGENCIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Truth tables allow us to classify compound statements into three categories based on their truth values across all rows. This classification is one of the most important applications of truth tables because it reveals the logical character of a statement.

- Tautology: A compound statement that is ALWAYS TRUE in every row (e.g., p ∨ ~p).
  A tautology is a statement that is true no matter what the truth values of its simple statements are. It is a logical truth a statement that cannot possibly be false. The classic example is p ∨ ~p, which says "p or not p." This is always true because either p is true or p is false there is no third option. Tautologies are important in logic because they represent valid logical principles. For example, the law of excluded middle (p ∨ ~p) and the law of identity (p → p) are both tautologies.

- Self-Contradiction: A compound statement that is ALWAYS FALSE in every row (e.g., p ∧ ~p).
  A self-contradiction is the opposite of a tautology: it is false no matter what the truth values of its simple statements are. It is a logical impossibility a statement that cannot possibly be true. The classic example is p ∧ ~p, which says "p and not p." This is always false because p cannot be both true and false at the same time. Self-contradictions are important because they represent logical errors or impossible claims. If you can show that a statement leads to a self-contradiction, you have proven that it is false.

- Contingency: A statement that is true in some rows and false in others (most statements).
  A contingency is a statement whose truth value depends on the truth values of its simple statements. It is neither always true nor always false it can be either, depending on the circumstances. Most compound statements in everyday language and mathematics are contingencies. For example, "It is raining and I have an umbrella" is a contingency: it is true if both statements are true, but false otherwise.

The classification of a statement as a tautology, self-contradiction, or contingency is determined entirely by its truth table. If the final column contains only T's, the statement is a tautology. If it contains only F's, it is a self-contradiction. If it contains a mix of T's and F's, it is a contingency. This is why truth tables are so useful they provide a definitive test for these properties.

Tautologies and self-contradictions are particularly important in the study of logical equivalence and validity. Two statements are logically equivalent if their truth tables have the same final column that is, if they have the same truth value in every row. A statement is a tautology if and only if it is logically equivalent to a statement that is known to be always true. These ideas are central to formal logic and to the analysis of arguments.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- A conjunction (∧) is true only when all parts are true; a disjunction (∨) is false only when all parts are false. These two rules are the foundation of all truth tables. Memorize them and you will be able to handle any compound expression.
- A truth table with n variables has 2^n rows. This formula tells you how many rows to expect before you start, and it helps you check that you have not missed any cases.
- Work inside-out: compute negations and parentheses first, then combine them. This is the same order of operations you use for evaluating arithmetic expressions. Always work from the simplest sub-expressions to the most complex.
- Always true = tautology; always false = contradiction; mixed = contingency. These three categories classify every possible compound statement and reveal its logical character.
- Truth tables are a mechanical, foolproof method for determining the truth value of any compound statement. They require no insight or intuition just careful application of the rules.
- Truth tables are used in mathematics, computer science, philosophy, and law. They are the foundation for understanding logical equivalence, validity of arguments, and the behavior of digital circuits.
- Two statements are logically equivalent if their truth tables have the same final column. This is a powerful way to prove that two expressions mean the same thing.
- The systematic pattern for filling in the rows of a truth table (alternating T and F in each column) ensures that every possible combination is covered exactly once. Mastering this pattern is essential for building accurate truth tables.
`,
  examples: [
    "If p is True and q is False, then p ∧ q is False, while p ∨ q is True.",
    "A truth table for (p ∧ q) ∨ ~r has 3 variables, so it requires 2^3 = 8 rows.",
    "For p = F and q = F, ~(p ∨ q) = ~(F) = T.",
    "p ∨ ~p ('It is raining or it is not raining') is a tautology (T in all rows).",
    "p ∧ ~p ('It is raining and it is not raining') is a self-contradiction (F in all rows).",
  ],
};

export default topic;