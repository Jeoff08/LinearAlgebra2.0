// filename: constructing-truth-tables.ts

const topic = {
  id: "constructing-truth-tables",
  title: "Constructing Truth Tables",
  summary: "Build truth tables for negation, conjunction, disjunction, and multi-connective compound statements, and identify tautologies and contradictions.",
  details: `
A truth table lists every possible combination of truth values for the simple statements in a compound expression and shows the resulting truth value of the entire expression.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. BASIC TRUTH TABLES (~, ∧, ∨)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Negation (~p): Flips the truth value.
   - p = T  =>  ~p = F
   - p = F  =>  ~p = T

2. Conjunction (p ∧ q): TRUE ONLY when BOTH p and q are true.
   - T ∧ T = T
   - T ∧ F = F
   - F ∧ T = F
   - F ∧ F = F

3. Disjunction (p ∨ q): FALSE ONLY when BOTH p and q are false (inclusive OR).
   - T ∨ T = T
   - T ∨ F = T
   - F ∨ T = T
   - F ∨ F = F

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. NUMBER OF ROWS IN A TRUTH TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
If a compound statement contains n distinct simple statements, its truth table has 2^n rows:
- 1 statement (p): 2^1 = 2 rows
- 2 statements (p, q): 2^2 = 4 rows (TT, TF, FT, FF)
- 3 statements (p, q, r): 2^3 = 8 rows (TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. STEP-BY-STEP TRUTH TABLE CONSTRUCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Worked Example: Construct a truth table for ~p ∨ (p ∧ q).

Row 1 (p=T, q=T): ~p = F,  p ∧ q = T,  ~p ∨ (p ∧ q) = F ∨ T = T
Row 2 (p=T, q=F): ~p = F,  p ∧ q = F,  ~p ∨ (p ∧ q) = F ∨ F = F
Row 3 (p=F, q=T): ~p = T,  p ∧ q = F,  ~p ∨ (p ∧ q) = T ∨ F = T
Row 4 (p=F, q=F): ~p = T,  p ∧ q = F,  ~p ∨ (p ∧ q) = T ∨ F = T

Final column: T, F, T, T.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. TAUTOLOGIES, CONTRADICTIONS, AND CONTINGENCIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Tautology: A compound statement that is ALWAYS TRUE in every row (e.g., p ∨ ~p).
- Self-Contradiction: A compound statement that is ALWAYS FALSE in every row (e.g., p ∧ ~p).
- Contingency: A statement that is true in some rows and false in others (most statements).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- A conjunction (∧) is true only when all parts are true; a disjunction (∨) is false only when all parts are false.
- A truth table with n variables has 2^n rows.
- Work inside-out: compute negations and parentheses first, then combine them.
- Always true = tautology; always false = contradiction; mixed = contingency.
`,
  examples: [
    "If p is True and q is False, then p ∧ q is False, while p ∨ q is True.",
    "A truth table for (p ∧ q) ∨ ~r has 3 variables, so it requires 2^3 = 8 rows.",
    "For p = F and q = F, ~(p ∨ q) = ~(F) = T.",
    "p ∨ ~p ('It is raining or it is not raining') is a tautology (T in all rows).",
    "p ∧ ~p ('It is raining and it is not raining') is a self-contradiction (F in all rows)."
  ],
};

export default topic;
