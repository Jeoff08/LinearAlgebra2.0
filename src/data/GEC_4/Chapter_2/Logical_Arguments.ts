// filename: logical-arguments.ts

const topic = {
  id: "logical-arguments",
  title: "Logical Arguments",
  summary: "Test the validity of deductive arguments using truth tables, recognize standard valid argument forms (Modus Ponens, Modus Tollens, Syllogisms), and spot common fallacies.",
  details: `
A logical argument consists of one or more premises (assumed truths) followed by a conclusion. Logic does not judge whether the premises are true in real life—it judges whether the conclusion NECESSARILY follows from the premises.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. VALIDITY VS. SOUNDNESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Valid Argument: Whenever ALL premises are true, the conclusion MUST be true.
  (Equivalently: [Premise 1 ∧ Premise 2 ∧ ... ∧ Premise k] → Conclusion is a TAUTOLOGY.)
- Invalid Argument (Fallacy): It is possible for all premises to be true while the conclusion is FALSE.
- Sound Argument: An argument that is BOTH valid AND has all true premises in reality.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. TESTING VALIDITY WITH A TRUTH TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To test validity:
1. Translate the premises and conclusion into symbols.
2. Build a truth table with columns for every premise and the conclusion.
3. Find every row where ALL premises are TRUE.
4. Check the conclusion in those rows:
   - If the conclusion is TRUE in every such row -> VALID.
   - If the conclusion is FALSE in even one such row -> INVALID.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FOUR CLASSIC VALID ARGUMENT FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Law of Detachment (Modus Ponens):
   Premise 1: p → q
   Premise 2: p
   Conclusion: ∴ q
   Example: "If it rains, the game is canceled. It rains. Therefore, the game is canceled."

2. Law of Contraposition (Modus Tollens):
   Premise 1: p → q
   Premise 2: ~q
   Conclusion: ∴ ~p
   Example: "If it rains, the game is canceled. The game is NOT canceled. Therefore, it did not rain."

3. Law of Syllogism (Transitive Reasoning):
   Premise 1: p → q
   Premise 2: q → r
   Conclusion: ∴ p → r

4. Disjunctive Syllogism:
   Premise 1: p ∨ q
   Premise 2: ~p
   Conclusion: ∴ q

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. TWO CLASSIC INVALID FORMS (FALLACIES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Fallacy of the Converse:
   Premise 1: p → q
   Premise 2: q
   Conclusion: ∴ p   (INVALID! Counterexample: p=F, q=T makes both premises T, conclusion F.)
   Example: "If it rains, the grass is wet. The grass is wet. Therefore, it rained." (Maybe sprinklers!)

2. Fallacy of the Inverse:
   Premise 1: p → q
   Premise 2: ~p
   Conclusion: ∴ ~q  (INVALID! Counterexample: p=F, q=T makes both premises T, conclusion F.)
   Example: "If it rains, the grass is wet. It did not rain. Therefore, the grass is not wet."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- An argument is valid if true premises guarantee a true conclusion (no row has all true premises and a false conclusion).
- Valid forms: Modus Ponens (affirm antecedent), Modus Tollens (deny consequent), Syllogism, Disjunctive Syllogism.
- Invalid forms: Fallacy of the Converse (affirming consequent) and Fallacy of the Inverse (denying antecedent).
`,
  examples: [
    "Modus Ponens: 'If x = 2, then x^2 = 4; x = 2; therefore x^2 = 4' is VALID.",
    "Modus Tollens: 'If I am in Paris, I am in France; I am not in France; therefore I am not in Paris' is VALID.",
    "Fallacy of the Converse: 'If I am in Paris, I am in France; I am in France; therefore I am in Paris' is INVALID.",
    "Disjunctive Syllogism: 'Either we take the bus or we walk; we do not take the bus; therefore we walk' is VALID.",
    "Transitive Syllogism: 'If p → q and q → r, then p → r' is VALID."
  ],
};

export default topic;
