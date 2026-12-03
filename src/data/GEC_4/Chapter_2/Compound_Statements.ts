// filename: compound-statements.ts

const topic = {
  id: "compound-statements",
  title: "Compound Statements",
  summary: "Translate English sentences into symbolic logic and vice versa using negation (~), conjunction (∧), disjunction (∨), conditional (→), and biconditional (↔).",
  details: `
Simple statements can be combined using logical connectives to build compound statements. Translating between English and symbolic notation allows us to analyze complex claims clearly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE FIVE LOGICAL CONNECTIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Let p and q be simple statements:

1. Negation (~p): "not p"
2. Conjunction (p ∧ q): "p AND q"
   English keywords: and, but, yet, moreover, however.
3. Disjunction (p ∨ q): "p OR q"
   English keywords: or, either ... or (inclusive "or": p, q, or both).
4. Conditional (p → q): "IF p, THEN q"
   - p is the antecedent (hypothesis).
   - q is the consequent (conclusion).
   English variations for p → q: "p implies q," "q if p," "p is sufficient for q," "q is necessary for p," "p only if q."
5. Biconditional (p ↔ q): "p IF AND ONLY IF q" (often abbreviated "p iff q").

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. TRANSLATING ENGLISH TO SYMBOLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Worked Examples:
Let p = "It is raining," q = "I carry an umbrella," r = "The streets are wet."

1. "It is raining and I carry an umbrella."
   p ∧ q

2. "It is raining, but I do not carry an umbrella."
   p ∧ ~q  (Notice "but" translates as ∧!)

3. "If it is raining, then the streets are wet."
   p → r

4. "I carry an umbrella only if it is raining."
   q → p  ("A only if B" translates as A → B!)

5. "Neither is it raining nor are the streets wet."
   ~(p ∨ r)  or equivalently  ~p ∧ ~r

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DOMINANCE (ORDER OF OPERATIONS) OF CONNECTIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When parentheses are omitted, evaluate connectives from highest to lowest precedence:
1. Parentheses ( ) — innermost first
2. Negation (~)
3. Conjunction (∧) and Disjunction (∨) — equal precedence; use parentheses if both appear!
4. Conditional (→)
5. Biconditional (↔)

Example: ~p ∧ q → r means ((~p) ∧ q) → r.
Parentheses also correspond to commas in English:
- ~(p ∧ q): "It is not true that both p and q."
- ~p ∧ q: "Not p, and q."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- ∧ means AND ("but," "yet"); ∨ means inclusive OR.
- p → q means "if p, then q" (antecedent p, consequent q); p ↔ q means "p if and only if q."
- Precedence from tightest to loosest: ~ , (∧, ∨) , → , ↔.
- Use parentheses whenever mixing ∧ and ∨ or grouping negated compound clauses.
`,
  examples: [
    "If p = 'It is cold' and q = 'It is snowing', then ~p ∨ q means 'It is not cold, or it is snowing.'",
    "'You can pass if you study' translates to study → pass.",
    "'A number is even if and only if it is divisible by 2' is p ↔ q.",
    "~(p ∧ q) means 'It is false that both p and q are true' (not the same as ~p ∧ ~q).",
    "In 'p ∧ ~q → r', negation (~) applies to q first, then ∧, and finally →."
  ],
};

export default topic;
