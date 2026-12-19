// filename: statements-and-quantifiers.ts

const topic = {
  id: "statements-and-quantifiers",
  title: "Statements and Quantifiers",
  summary:
    "Identify logical statements, form negations, and translate and negate universal and existential quantifiers.",
  details: `
Symbolic logic gives us a precise language to analyze reasoning without the ambiguity of everyday speech. It starts with recognizing what counts as a logical statement and how quantifiers ("all," "some," "none") behave. Before you can analyze arguments, build truth tables, or prove theorems, you must first understand what a statement is and how to handle statements that make claims about entire categories of objects. Quantifiers are the tools that let us express statements like "all dogs are mammals" or "some students passed the exam" with mathematical precision. Without quantifiers, logic would be limited to statements about specific objects; with them, we can reason about entire collections. This topic lays the groundwork for all of symbolic logic by defining statements precisely and introducing the rules for negating quantified claims rules that are surprisingly easy to get wrong if you rely on intuition alone.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. STATEMENTS AND NON-STATEMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A statement (or proposition) is a declarative sentence that is either TRUE (T) or FALSE (F), but NOT both simultaneously. This definition has three important parts. First, a statement must be declarative it must make a claim about the world. Second, it must be either true or false, not somewhere in between. Third, it cannot be both true and false at the same time. These requirements are what make statements suitable for logical analysis. If a sentence does not meet all three requirements, it is not a statement, and the tools of logic do not apply to it.

Examples of Statements:
- "Paris is the capital of France." (True)
- "7 + 5 = 15." (False)
- "Every prime number greater than 2 is odd." (True)

These examples illustrate the range of statements. Some are about geography, some about arithmetic, and some about entire categories of numbers. All of them make a clear claim that can be evaluated as true or false. Notice that the third example uses the universal quantifier "every" we will explore quantifiers in detail later in this topic. For now, the key point is that all three sentences are declarative and have a definite truth value.

Non-Statements (cannot be assigned True or False):
- Questions: "What time is it?"
- Commands / Imperatives: "Close the door."
- Exclamations: "Watch out!"
- Opinions / Paradoxes: "This sentence is false."

Each of these fails to be a statement for a different reason. Questions do not make claims they ask for information. Commands tell someone to do something but do not assert that anything is true. Exclamations express emotion but do not state a fact. And paradoxes like "This sentence is false" create a logical contradiction: if the sentence is true, then it is false, and if it is false, then it is true. Such self-referential paradoxes are excluded from classical logic because they cannot be assigned a consistent truth value. Recognizing non-statements is important because logic only applies to statements if you try to analyze a question or a command with truth tables, you are using the wrong tool.

Statements are represented by lowercase letters such as p, q, r, s. This notation allows us to write compound statements compactly and to build truth tables. For example, we might let p = "It is raining" and q = "I carry an umbrella." Then we can write p ∧ q for "It is raining and I carry an umbrella." The use of lowercase letters is a convention that makes logical expressions easier to read and manipulate. It also separates the form of a statement from its content p could stand for any statement, so any result we prove about p applies to all statements.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. NEGATION OF A STATEMENT (~p)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The negation of a statement p, written ~p (or ¬p) and read "not p," has the opposite truth value of p:
- If p is TRUE, ~p is FALSE.
- If p is FALSE, ~p is TRUE.

The negation is the simplest logical operation because it acts on a single statement and simply flips its truth value. There are only two possibilities: either p is true or p is false, and the negation swaps them. This is why the negation is sometimes called the "NOT" operation. The negation is also its own inverse: applying it twice returns the original statement. That is, ~(~p) is logically equivalent to p. This property, called double negation, is used frequently in simplifying logical expressions.

Example:
- p: "Today is Tuesday."
- ~p: "Today is not Tuesday." (or "It is not the case that today is Tuesday.")

In English, there are many ways to express negation. The most direct is to insert "not" into the sentence. But negation can also be expressed with prefixes like "un-" or "non-", with phrases like "it is false that," or with the construction "neither ... nor" (which negates two things at once). The important thing is that the negation must have the opposite truth value of the original statement. If p is true, ~p must be false. If p is false, ~p must be true. Any English sentence that satisfies this condition is a valid negation of p.

A common mistake is to think that the negation of a statement must use the word "not." This is not true negation is about truth value, not vocabulary. For example, the negation of "All dogs are friendly" is not "All dogs are not friendly" (which is ambiguous) but "Some dogs are not friendly." The word "some" introduces an existential quantifier, which we will study shortly. The point is that negation can be expressed in many ways, and the logical form of the negation is what matters, not the specific words used.

The negation operation is fundamental to all of logic. It is used in De Morgan's Laws, in the definition of the conditional, in proof by contradiction, and in countless other contexts. Mastering negation especially the negation of quantified statements is one of the most important skills in symbolic logic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. QUANTIFIERS: UNIVERSAL AND EXISTENTIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Quantifiers specify "how many" objects satisfy a property. They are the logical tools that let us make claims about entire categories of objects rather than about specific individuals. Without quantifiers, we could only say things like "Socrates is mortal" or "This dog is friendly." With quantifiers, we can say "All men are mortal" or "Some dogs are friendly" statements that apply to entire classes of objects. Quantifiers are essential for mathematics, where we constantly make claims about all numbers, all triangles, or some solutions to an equation.

1. Universal Quantifiers ("All," "Every," "Each," "No," "None"):
   Assert that a property holds for 100% (or 0%) of a group.
   Example: "All dogs are mammals."

   The universal quantifier says that a property holds for every member of a group. The words "all," "every," "each," and "any" are the most common ways to express it. The words "no" and "none" are also universal quantifiers, but they express the negation of a property: "No dogs are reptiles" means "Every dog is not a reptile." So "no" is a universal quantifier applied to a negated property. This is an important subtlety "no" is universal, not existential, because it makes a claim about every member of the group (namely, that none of them have the property).

   Universal statements are strong claims. To prove a universal statement true, you must show that the property holds for every single member of the group. To prove it false, you only need to find one counterexample one member of the group that does not have the property. This asymmetry between proof and disproof is one of the most important features of universal statements. It is why universal claims are often harder to prove than to disprove. For example, to disprove "All prime numbers are odd," you only need to point to 2, which is prime and even. One counterexample is enough to destroy the universal claim.

2. Existential Quantifiers ("Some," "There exists," "At least one"):
   Assert that at least one object satisfies a property.
   Note: In logic, "some" means "at least one" (even 1 is enough!).

   The existential quantifier says that at least one member of a group has a property. The words "some," "there exists," "at least one," and "there is a" are the most common ways to express it. In everyday English, "some" often implies "some but not all," but in logic, "some" means "at least one" it does not rule out the possibility that all members have the property. This is a crucial distinction. If I say "Some students passed the exam," I am asserting that at least one student passed. I am not saying that some students failed, even though that might be implied in casual conversation. In logic, "some" is the weakest possible claim it only requires one instance.

   Existential statements are easier to prove than universal statements. To prove an existential statement true, you only need to find one example one member of the group that has the property. To prove it false, you must show that no member of the group has the property, which is equivalent to proving a universal statement about the negation. This asymmetry is the mirror image of the asymmetry for universal statements. It is why existential claims are often easier to prove than to disprove.

The relationship between universal and existential quantifiers is captured by the square of opposition, a traditional diagram in logic that shows how statements of the form "All A are B," "No A are B," "Some A are B," and "Some A are not B" relate to each other. Understanding these relationships is the key to negating quantified statements correctly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. NEGATING QUANTIFIED STATEMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To disprove "All A are B," you only need ONE counterexample (some A is not B).
To disprove "Some A are B," you must show NONE of A are B (all A are not B).

Negating quantified statements is one of the most error-prone parts of logic. Many people instinctively negate "All A are B" as "No A are B," but this is wrong. The negation of a universal statement is an existential statement, and the negation of an existential statement is a universal statement. The quantifier flips, and the property is negated. This is the fundamental rule of quantifier negation, and it is worth understanding deeply because it appears throughout mathematics and everyday reasoning.

Negation Rules for Quantifiers:
- Negation of "All A are B"     <-->  "Some A are not B" (At least one A is not B)
- Negation of "No A are B"      <-->  "Some A are B" (At least one A is B)
- Negation of "Some A are B"    <-->  "No A are B" (All A are not B)
- Negation of "Some A are not B" <--> "All A are B"

Let's understand why these rules work. The statement "All A are B" says that every member of A has property B. To negate this, you need to say that it is not the case that every member of A has property B. That means at least one member of A does not have property B. So the negation is "Some A are not B." This is why a single counterexample is enough to disprove a universal claim the counterexample is exactly the "some A that is not B" that the negation asserts.

Similarly, "Some A are B" says that at least one member of A has property B. To negate this, you need to say that it is not the case that at least one member of A has property B. That means no member of A has property B. So the negation is "No A are B," which is equivalent to "All A are not B." This is why you cannot disprove an existential claim with a single counterexample you need to show that the property fails for every member of the group.

The rules for "No A are B" and "Some A are not B" follow from the first two rules by applying the double-negation principle. "No A are B" is the same as "All A are not B," so its negation is "Some A are not not B," which simplifies to "Some A are B." And "Some A are not B" is the negation of "All A are B," so its negation is "All A are B." These relationships form a complete set of rules for negating any quantified statement.

Worked Examples:
1. Statement: "All students passed the exam."
   Negation: "Some students did not pass the exam." (NOT "No students passed!")

   This example shows the most common mistake. The negation of "All students passed" is not "No students passed" that is much too strong. The original statement says every student passed. To negate it, you only need to say that at least one student did not pass. That is "Some students did not pass." The statement "No students passed" is a much stronger claim, and it is not implied by the negation of the original. The negation just says the universal claim is false; it does not say the opposite universal claim is true.

2. Statement: "Some cats can swim."
   Negation: "No cats can swim."

   This example shows the negation of an existential statement. The original says at least one cat can swim. To negate it, you must say that no cat can swim that the property fails for every cat. The negation is not "Some cats cannot swim," which would be a much weaker claim. "Some cats cannot swim" is compatible with "Some cats can swim" both can be true at the same time. But "No cats can swim" is the exact opposite of "Some cats can swim," so it is the correct negation.

These examples illustrate the general principle: to negate a quantified statement, flip the quantifier (universal becomes existential, existential becomes universal) and negate the property. This rule is sometimes summarized as "change the quantifier and negate the predicate." It is a simple rule, but it is easy to forget under pressure, so practice is essential.

The negation rules for quantifiers are used constantly in mathematics. For example, the definition of a limit in calculus involves a complex quantified statement, and negating it correctly is essential for proving that a limit does not exist. The definition of continuity, the definition of a prime number, and countless other mathematical concepts involve quantifiers. Mastering the negation rules is therefore not just an exercise in logic it is a practical skill that you will use throughout your mathematical career.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- A statement is a declarative sentence that is definitively true or false. Questions, commands, exclamations, and paradoxes are not statements because they cannot be assigned a truth value.
- Negation (~p) flips True to False and False to True. The negation is its own inverse: ~(~p) ≡ p. There are many ways to express negation in English, but the logical form is what matters.
- Universal quantifiers ("all," "every," "each," "no," "none") are negated by existential quantifiers ("some ... not," "some"), and vice versa. The quantifier flips, and the property is negated.
- Never negate "All X are Y" with "No X are Y" use "Some X are not Y." This is the most common mistake in quantifier negation. The negation of a universal claim is an existential claim, not the opposite universal claim.
- To disprove a universal statement, you only need one counterexample. To disprove an existential statement, you must show that the property fails for every member of the group. This asymmetry is fundamental to how quantifiers work.
- In logic, "some" means "at least one." It does not imply "some but not all." This is different from everyday English, where "some" often suggests a contrast with "all." In logic, "some" is the weakest possible claim.
- The negation rules for quantifiers are used throughout mathematics, especially in definitions and proofs. Mastering them is essential for reading and writing mathematical arguments.
- Quantifiers are the tools that let us make claims about entire categories of objects. Without them, logic would be limited to statements about specific individuals. With them, we can reason about all numbers, all triangles, or some solutions to an equation.
- The square of opposition is a traditional diagram that shows how "All A are B," "No A are B," "Some A are B," and "Some A are not B" relate to each other. Understanding these relationships is the key to negating quantified statements correctly.
`,
  examples: [
    "'2 + 3 = 5' is a true statement; 'Please sit down' is a command (not a statement).",
    "If p is 'All squares are rectangles' (T), then ~p is 'Some squares are not rectangles' (F).",
    "The negation of 'No birds are mammals' is 'Some birds are mammals.'",
    "The negation of 'Some phones are waterproof' is 'No phones are waterproof.'",
    "To disprove 'Every prime number is odd,' we only need one counterexample: 2 is prime and even.",
  ],
};

export default topic;