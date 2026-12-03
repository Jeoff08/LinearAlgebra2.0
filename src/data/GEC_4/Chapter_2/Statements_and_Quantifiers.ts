// filename: statements-and-quantifiers.ts

const topic = {
  id: "statements-and-quantifiers",
  title: "Statements and Quantifiers",
  summary: "Identify logical statements, form negations, and translate and negate universal and existential quantifiers.",
  details: `
Symbolic logic gives us a precise language to analyze reasoning without the ambiguity of everyday speech. It starts with recognizing what counts as a logical statement and how quantifiers ("all," "some," "none") behave.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. STATEMENTS AND NON-STATEMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A statement (or proposition) is a declarative sentence that is either TRUE (T) or FALSE (F), but NOT both simultaneously.

Examples of Statements:
- "Paris is the capital of France." (True)
- "7 + 5 = 15." (False)
- "Every prime number greater than 2 is odd." (True)

Non-Statements (cannot be assigned True or False):
- Questions: "What time is it?"
- Commands / Imperatives: "Close the door."
- Exclamations: "Watch out!"
- Opinions / Paradoxes: "This sentence is false."

Statements are represented by lowercase letters such as p, q, r, s.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. NEGATION OF A STATEMENT (~p)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The negation of a statement p, written ~p (or ¬p) and read "not p," has the opposite truth value of p:
- If p is TRUE, ~p is FALSE.
- If p is FALSE, ~p is TRUE.

Example:
- p: "Today is Tuesday."
- ~p: "Today is not Tuesday." (or "It is not the case that today is Tuesday.")

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. QUANTIFIERS: UNIVERSAL AND EXISTENTIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Quantifiers specify "how many" objects satisfy a property:

1. Universal Quantifiers ("All," "Every," "Each," "No," "None"):
   Assert that a property holds for 100% (or 0%) of a group.
   Example: "All dogs are mammals."

2. Existential Quantifiers ("Some," "There exists," "At least one"):
   Assert that at least one object satisfies a property.
   Note: In logic, "some" means "at least one" (even 1 is enough!).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. NEGATING QUANTIFIED STATEMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To disprove "All A are B," you only need ONE counterexample (some A is not B).
To disprove "Some A are B," you must show NONE of A are B (all A are not B).

Negation Rules for Quantifiers:
- Negation of "All A are B"     <-->  "Some A are not B" (At least one A is not B)
- Negation of "No A are B"      <-->  "Some A are B" (At least one A is B)
- Negation of "Some A are B"    <-->  "No A are B" (All A are not B)
- Negation of "Some A are not B" <--> "All A are B"

Worked Examples:
1. Statement: "All students passed the exam."
   Negation: "Some students did not pass the exam." (NOT "No students passed!")
2. Statement: "Some cats can swim."
   Negation: "No cats can swim."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- A statement is a declarative sentence that is definitively true or false.
- Negation (~p) flips True to False and False to True.
- Universal quantifiers ("all," "none") are negated by existential quantifiers ("some ... not," "some"), and vice versa.
- Never negate "All X are Y" with "No X are Y"—use "Some X are not Y."
`,
  examples: [
    "'2 + 3 = 5' is a true statement; 'Please sit down' is a command (not a statement).",
    "If p is 'All squares are rectangles' (T), then ~p is 'Some squares are not rectangles' (F).",
    "The negation of 'No birds are mammals' is 'Some birds are mammals.'",
    "The negation of 'Some phones are waterproof' is 'No phones are waterproof.'",
    "To disprove 'Every prime number is odd,' we only need one counterexample: 2 is prime and even."
  ],
};

export default topic;
