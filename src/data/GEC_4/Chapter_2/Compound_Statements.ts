// filename: compound-statements.ts

const topic = {
  id: "compound-statements",
  title: "Compound Statements",
  summary:
    "Translate English sentences into symbolic logic and vice versa using negation (~), conjunction (∧), disjunction (∨), conditional (→), and biconditional (↔).",
  details: `
Simple statements can be combined using logical connectives to build compound statements. Translating between English and symbolic notation allows us to analyze complex claims clearly. Logic is the study of reasoning, and compound statements are the building blocks of logical arguments. By learning to translate English sentences into symbols, you can strip away ambiguity and analyze the structure of an argument. This skill is essential in mathematics, computer science, philosophy, and lawany field where precise reasoning matters. The symbols of logic give us a universal language for expressing ideas that is free from the vagueness of everyday speech.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE FIVE LOGICAL CONNECTIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let p and q be simple statements. A simple statement is a declarative sentence that is either true or false, but not both. For example, "It is raining" is a simple statement because it is either true or false. "Close the door" is not a statement because it is a command, not a claim that can be true or false. Compound statements are built from simple statements using logical connectives.

1. Negation (~p): "not p"
   The negation of a statement flips its truth value. If p is true, then ~p is false. If p is false, then ~p is true. In English, negation is often expressed with words like "not," "it is not the case that," or "it is false that." The negation is the simplest connective because it applies to a single statement rather than combining two.

2. Conjunction (p ∧ q): "p AND q"
   English keywords: and, but, yet, moreover, however.
   A conjunction is true only when both p and q are true. If either p or q is false, the conjunction is false. The word "and" is the most common way to express conjunction, but English has many other words that serve the same logical function. "But," "yet," "however," and "moreover" all express conjunction because they all combine two statements in a way that requires both to be true. For example, "It is raining, but I am happy" means "It is raining AND I am happy." The contrast implied by "but" is a matter of tone, not logiclogically, it is the same as "and."

3. Disjunction (p ∨ q): "p OR q"
   English keywords: or, either ... or (inclusive "or": p, q, or both).
   A disjunction is true when at least one of p or q is true. It is false only when both p and q are false. In mathematics, "or" is always inclusive unless stated otherwise. This means p ∨ q is true when p is true, when q is true, or when both are true. This is different from the exclusive "or" used in everyday language, as in "You can have tea or coffee" (meaning one or the other, but not both). In logic, "or" includes the possibility of both. If you want to express exclusive or, you need to say so explicitly, for example, "(p ∨ q) ∧ ~(p ∧ q)."

4. Conditional (p → q): "IF p, THEN q"
   - p is the antecedent (hypothesis).
   - q is the consequent (conclusion).
   English variations for p → q: "p implies q," "q if p," "p is sufficient for q," "q is necessary for p," "p only if q."
   The conditional is the most complex connective because it expresses a relationship between two statements rather than just combining them. A conditional is false only when the antecedent is true and the consequent is false. In all other cases, it is true. This may seem counterintuitivewhy is "If it is raining, then the streets are wet" true when it is not raining? The answer is that the conditional makes a promise: whenever p is true, q will also be true. If p is false, the promise is not broken, so the conditional is considered true (vacuously true). The English variations of the conditional are numerous and can be confusing. "p implies q," "q if p," "p is sufficient for q," "q is necessary for p," and "p only if q" all translate to p → q. Learning to recognize these variations is essential for translating English arguments into symbolic form.

5. Biconditional (p ↔ q): "p IF AND ONLY IF q" (often abbreviated "p iff q").
   A biconditional is true when p and q have the same truth valueboth true or both false. It is false when they have different truth values. The biconditional is the strongest connective because it asserts that p and q are equivalentthey stand or fall together. In English, it is expressed as "p if and only if q," "p is necessary and sufficient for q," or "p exactly when q." The biconditional is common in definitions, where it states that a term means exactly what the definition says. For example, "A number is even if and only if it is divisible by 2" asserts that being even and being divisible by 2 are the same property.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. TRANSLATING ENGLISH TO SYMBOLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Translating English into symbols is both an art and a skill. The goal is to capture the logical structure of the sentence, not its exact wording. Different English sentences can have the same logical form, and the same English sentence can sometimes be interpreted in different ways depending on context. The key is to identify the simple statements and the logical connectives that link them.

Worked Examples:
Let p = "It is raining," q = "I carry an umbrella," r = "The streets are wet."

1. "It is raining and I carry an umbrella."
   p ∧ q
   This is a straightforward conjunction. Both statements must be true for the compound statement to be true.

2. "It is raining, but I do not carry an umbrella."
   p ∧ ~q  (Notice "but" translates as ∧!)
   The word "but" is logically equivalent to "and." The sentence asserts two things: it is raining, and I do not carry an umbrella. The contrast implied by "but" is rhetorical, not logical. So the translation is p ∧ ~q, not p ∧ q.

3. "If it is raining, then the streets are wet."
   p → r
   This is a direct conditional. The antecedent is "it is raining" and the consequent is "the streets are wet." The sentence asserts that whenever it is raining, the streets are wet.

4. "I carry an umbrella only if it is raining."
   q → p  ("A only if B" translates as A → B!)
   This is a common source of confusion. "A only if B" means that A can happen only when B happens. In other words, if A happens, then B must have happened. So "I carry an umbrella only if it is raining" means "If I carry an umbrella, then it is raining." The "only if" introduces the necessary condition, which becomes the consequent of the conditional. This is the reverse of the naive translation, so pay close attention to "only if" constructions.

5. "Neither is it raining nor are the streets wet."
   ~(p ∨ r)  or equivalently  ~p ∧ ~r
   The phrase "neither ... nor" means that both statements are false. This can be expressed as the negation of the disjunction: ~(p ∨ r). By De Morgan's Law, this is equivalent to ~p ∧ ~r. Both forms are correct, but the second is often easier to work with because it has the negations applied directly to the simple statements.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DOMINANCE (ORDER OF OPERATIONS) OF CONNECTIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When parentheses are omitted, evaluate connectives from highest to lowest precedence. This is similar to the order of operations in arithmetic, where multiplication and division are performed before addition and subtraction. In logic, the order of operations tells you which connective to evaluate first when a formula has multiple connectives.

1. Parentheses ( )  innermost first
   Parentheses override the normal order of operations. Anything inside parentheses is evaluated before anything outside. Nested parentheses are evaluated from the innermost pair outward.

2. Negation (~)
   Negation has the highest precedence of the connectives. It applies to the smallest statement that follows it. For example, ~p ∧ q is interpreted as (~p) ∧ q, not ~(p ∧ q). If you want the negation to apply to the whole conjunction, you need parentheses: ~(p ∧ q).

3. Conjunction (∧) and Disjunction (∨)  equal precedence; use parentheses if both appear!
   Conjunction and disjunction have the same precedence, which means they are evaluated from left to right. However, mixing them without parentheses can lead to ambiguity, so it is always best to use parentheses when both appear in the same formula. For example, p ∧ q ∨ r could be interpreted as (p ∧ q) ∨ r or p ∧ (q ∨ r), which have different meanings. Writing the parentheses explicitly avoids confusion.

4. Conditional (→)
   The conditional has lower precedence than conjunction and disjunction. So ~p ∧ q → r is interpreted as ((~p) ∧ q) → r, not ~p ∧ (q → r). If you want the conditional to apply to a different part of the formula, use parentheses.

5. Biconditional (↔)
   The biconditional has the lowest precedence of all the connectives. It is evaluated last. So p → q ↔ r is interpreted as (p → q) ↔ r, not p → (q ↔ r). Again, parentheses can override this default.

Example: ~p ∧ q → r means ((~p) ∧ q) → r.
Parentheses also correspond to commas in English:
- ~(p ∧ q): "It is not true that both p and q."
- ~p ∧ q: "Not p, and q."

The comma in English often corresponds to parentheses in logic. For example, "It is not true that both p and q" has a comma after "that," which signals that the negation applies to the whole conjunction. Without the comma, "Not p, and q" means ~p ∧ q, where the negation applies only to p. This correspondence between commas and parentheses is a useful guide when translating English to symbols.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- ∧ means AND ("but," "yet"); ∨ means inclusive OR. Conjunction requires both statements to be true; disjunction requires at least one to be true.
- p → q means "if p, then q" (antecedent p, consequent q); p ↔ q means "p if and only if q." The conditional is false only when p is true and q is false. The biconditional is true when p and q have the same truth value.
- Precedence from tightest to loosest: ~ , (∧, ∨) , → , ↔. Negation binds tightest, and the biconditional binds loosest. Parentheses can always override the default precedence.
- Use parentheses whenever mixing ∧ and ∨ or grouping negated compound clauses. This avoids ambiguity and makes your meaning clear.
- "But," "yet," and "however" translate as ∧, not as some special connective. They express conjunction with a rhetorical contrast, but logically they are the same as "and."
- "Only if" reverses the direction of the conditional. "A only if B" translates as A → B, not B → A.
- "Neither ... nor" translates as the negation of a disjunction: ~(p ∨ q), which is equivalent to ~p ∧ ~q by De Morgan's Law.
- The comma in English often corresponds to parentheses in logic. Pay attention to punctuation when translating, as it can change the meaning of the sentence.
- Translating between English and symbols is a skill that improves with practice. The more you practice, the more fluent you will become at recognizing logical structure in everyday language.
`,
  examples: [
    "If p = 'It is cold' and q = 'It is snowing', then ~p ∨ q means 'It is not cold, or it is snowing.'",
    "'You can pass if you study' translates to study → pass.",
    "'A number is even if and only if it is divisible by 2' is p ↔ q.",
    "~(p ∧ q) means 'It is false that both p and q are true' (not the same as ~p ∧ ~q).",
    "In 'p ∧ ~q → r', negation (~) applies to q first, then ∧, and finally →.",
  ],
};

export default topic;