// filename: the-addition-rule-for-probability.ts

const topic = {
  id: "the-addition-rule-for-probability",
  title: "The Addition Rule for Probability",
  summary:
    "Calculate the probability of 'A or B' using the Addition Rule for mutually exclusive and overlapping events, understand why the overlap must be subtracted once, read overlapping probabilities from two-way tables and Venn diagrams, and apply the complement method to 'at least one' problems.",
  details: `
When we want the probability that AT LEAST ONE of two events happens — written P(A or B) or P(A U B) — we use the Addition Rule. The key question is whether events A and B can happen at the same time. This is the second of the two great probability rules, and it is the counterpart of the multiplication rule. The multiplication rule answers "what is the probability that A AND B both happen?" and the addition rule answers "what is the probability that A OR B happens?" Together, they handle the two ways events can be combined, and once both are understood, the basic structure of probability is complete.

The addition rule is where the concept of overlap enters probability. If two events cannot happen together, their probabilities simply add. If they can happen together, the simple addition double-counts the outcomes that belong to both events, and the correct rule subtracts the double-counted overlap once. This subtraction is not a technicality; it is the mathematical expression of the fact that an outcome satisfying both events should be counted once, not twice. Understanding why the overlap is subtracted, and why it is subtracted exactly once, is the central conceptual task of the topic.

The "or" in probability is inclusive, and this is a common source of confusion. In everyday speech, "or" is often exclusive: "you can have cake or ice cream" usually means one or the other, not both. In probability, "A or B" means A occurs, or B occurs, or both occur. The inclusive "or" is the union of the two events, and it is the one that the addition rule computes. When a problem intends the exclusive "or" — one but not both — that must be stated explicitly, and the computation is different. The default in probability is always the inclusive "or," and reading the problem carefully to confirm which is intended is part of the modeling.

The addition rule also connects to the complement rule and to the general framework of probability in an important way. The probability that at least one of several events occurs can often be computed more easily by computing the probability that none of them occurs and subtracting from 1. This complement method is the third member of the basic trio of probability techniques — multiplication for "and," addition for "or," complement for "at least one" — and it is used constantly in practice.

This topic covers the definition of mutually exclusive events and the special addition rule, the general addition rule for overlapping events and the reason for the subtraction, the representation of overlapping events in two-way tables and Venn diagrams, the connection to the complement method for "at least one" problems, and a set of common errors that produce wrong probabilities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MUTUALLY EXCLUSIVE (DISJOINT) EVENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two events A and B are mutually exclusive if they CANNOT occur at the same time; that is, P(A and B) = 0.

Example: Drawing a single card that is both a King and a Queen (impossible!).

Mutually exclusive events are the simpler case, and they are the ones that most naturally invite simple addition. The definition is exactly what the name suggests: the two events are exclusive of each other, meaning that the occurrence of one excludes the possibility of the other. In a single draw from a deck, the card cannot be both a king and a queen, so the events "king" and "queen" are mutually exclusive. In a single roll of a die, the result cannot be both 2 and 5, so the events "roll a 2" and "roll a 5" are mutually exclusive.

The condition P(A and B) = 0 is the mathematical form of mutual exclusivity. It says that the intersection of the two events is empty, so there are no outcomes that belong to both. When this condition holds, the addition rule simplifies to the sum of the two probabilities, because there is no overlap to subtract. The simple rule is therefore a special case of the general rule, and it is worth remembering that the general rule always applies, while the simple rule applies only when the overlap is zero.

Addition Rule for Mutually Exclusive Events:
  P(A or B) = P(A) + P(B)

The simple addition rule is the one that most people apply intuitively, and it is correct whenever the events are mutually exclusive. The reason it works is that the two events partition the favorable outcomes into two disjoint groups, and the probability of the union is the sum of the probabilities of the disjoint groups. The rule is a direct consequence of the sum rule for probabilities from the basic concepts topic: the probability of a union of disjoint events is the sum of their probabilities.

Worked Example 1 (King or Queen): From a 52-card deck, what is the probability of drawing a King OR a Queen?
- P(King) = 4/52, P(Queen) = 4/52.
- Since a card cannot be both, P(King or Queen) = 4/52 + 4/52 = 8/52 = 2/13.

The example is the simplest illustration of the simple addition rule. The two events are mutually exclusive because no card is both a king and a queen, so the probabilities add directly. The result of 2/13 ≈ 15.4% is the probability of drawing one of the eight cards that are kings or queens. The check is that the eight cards (4 kings + 4 queens) out of 52 give 8/52 = 2/13, as computed.

Worked Example 2 (Rolling a 2 or a 5): What is the probability of rolling a 2 or a 5 on a single fair die?
- P(2) = 1/6, P(5) = 1/6.
- The events are mutually exclusive, so P(2 or 5) = 1/6 + 1/6 = 2/6 = 1/3.

The die example is the standard mutually exclusive case. A single roll cannot produce both a 2 and a 5, so the probabilities add. The result of 1/3 ≈ 33.3% is the probability of rolling one of the two specified values. The example also illustrates the point that the simple addition rule is only correct when the events are mutually exclusive: if the events were "roll an even number" and "roll a number greater than 4," they would overlap at 6, and the simple addition would overcount.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE GENERAL ADDITION RULE (OVERLAPPING EVENTS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If A and B CAN occur together, simply adding P(A) + P(B) counts the overlap P(A and B) twice! To fix this, we subtract the overlap once:

  P(A or B) = P(A) + P(B) - P(A and B)

The general addition rule is the central formula of the topic, and the reason for the subtraction is worth understanding in detail. Suppose A and B overlap — that is, some outcomes satisfy both A and B. When we compute P(A), we count those overlapping outcomes as part of A. When we compute P(B), we count the same outcomes again as part of B. Adding the two probabilities therefore counts each overlapping outcome twice, once from each event. But the union "A or B" should count each outcome only once, so the double-counted outcomes must be removed. Subtracting P(A and B) removes exactly one copy of the overlap, leaving each outcome counted exactly once.

This is the principle of inclusion-exclusion, and it is one of the most useful counting principles in all of mathematics. For two events, the rule is simple: add the two probabilities and subtract the overlap. For three events, the rule is more complicated (add the three, subtract the three pairwise overlaps, add back the three-way overlap), but the principle is the same. For the two-event case that is the subject of this topic, the rule is exactly the formula above.

The subtraction of P(A and B) is not an arbitrary correction; it is the exact amount needed to undo the double-counting. The amount of double-counting is exactly the probability of the overlap, because the overlap is the set of outcomes that were counted in both P(A) and P(B). Subtracting that amount once leaves the correct count. The rule is therefore exact, not approximate, and it applies to any two events, whether they overlap or not. When the events are mutually exclusive, P(A and B) = 0, and the general rule reduces to the simple rule.

Worked Example 3 (King or Heart): What is the probability of drawing a King OR a Heart from a 52-card deck?
- P(King) = 4/52.
- P(Heart) = 13/52.
- Overlap P(King and Heart) = P(King of Hearts) = 1/52.
- P(King or Heart) = 4/52 + 13/52 - 1/52 = 16/52 = 4/13.

The example is the classic illustration of the general rule. The events "king" and "heart" overlap at the king of hearts, which is a single card. Adding 4/52 and 13/52 counts the king of hearts twice, so the overlap must be subtracted once. The result of 16/52 = 4/13 ≈ 30.8% is the probability of drawing one of the 16 cards that are kings or hearts (4 kings plus 13 hearts minus the 1 double-counted king of hearts). The check is that the 16 cards out of 52 give 16/52 = 4/13, as computed.

The example also shows why the simple addition rule fails for overlapping events. If the student had used the simple rule, the answer would have been 4/52 + 13/52 = 17/52, which is too large by 1/52 — the overlap. The error is small in this case, but it is a real error, and it would be larger if the overlap were larger. The general rule is the correct one, and the simple rule is only a special case.

Worked Example 4 (Two-Way Table): In a class of 40 students: 22 take Spanish, 15 take Art, and 7 take BOTH Spanish and Art. What is the probability a random student takes Spanish OR Art?
- P(Spanish) = 22/40.
- P(Art) = 15/40.
- P(Spanish and Art) = 7/40.
- P(Spanish or Art) = 22/40 + 15/40 - 7/40 = 30/40 = 3/4 = 0.75.

The two-way table example is the standard application of the general rule to a real-world survey. The overlap is explicitly stated — 7 students take both subjects — and the rule subtracts that overlap once. The result of 30/40 = 0.75 means that 75% of the class takes at least one of the two subjects. The check is that the count of students taking at least one is 22 + 15  7 = 30, out of 40, giving 30/40 = 0.75. The example also shows why the two-way table is the natural representation of this kind of problem: the overlap is a cell of the table, and the rule uses it directly.

Worked Example 5 (Rolling even or greater than 4): What is the probability of rolling an even number or a number greater than 4 on a single fair die?
- P(even) = P({2, 4, 6}) = 3/6.
- P(greater than 4) = P({5, 6}) = 2/6.
- Overlap = P(even and greater than 4) = P({6}) = 1/6.
- P(even or greater than 4) = 3/6 + 2/6 - 1/6 = 4/6 = 2/3.

The die example shows the general rule applied to a case where the overlap is a single outcome. The two events overlap at 6, which is both even and greater than 4. Adding the probabilities counts 6 twice, so the overlap is subtracted once, giving 4/6 = 2/3. The check is to list the outcomes in the union: {2, 4, 5, 6}, which is 4 outcomes out of 6, confirming 2/3. The example is small enough to verify by listing, which makes it a useful illustration of why the rule works.

Worked Example 6 (Red card or face card): What is the probability of drawing a red card or a face card from a 52-card deck?
- P(red) = 26/52.
- P(face card) = 12/52 (jacks, queens, kings in each of 4 suits).
- Overlap = P(red and face card) = 6/52 (the red face cards: J, Q, K of hearts and diamonds).
- P(red or face) = 26/52 + 12/52 - 6/52 = 32/52 = 8/13.

The card example shows the general rule applied to a larger overlap. The red cards and face cards overlap at the 6 red face cards, so the simple addition of 26 + 12 = 38 would overcount by 6, giving 38/52 instead of the correct 32/52. The correct probability is 8/13 ≈ 61.5%. The example is worth studying because the overlap is not a single card but a group of six, which makes the subtraction a more substantial correction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. VENN DIAGRAMS AND TWO-WAY TABLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general addition rule is easier to understand and to apply when the two events are represented visually. A Venn diagram shows the two events as overlapping circles, with four regions: A only, B only, both (the overlap), and neither. The addition rule is the statement that the probability of A or B is the sum of the three regions inside the circles, which equals P(A) + P(B)  P(A and B).

The Venn diagram makes the double-counting visible. The region A only is counted once in P(A); the region B only is counted once in P(B); the overlap is counted once in P(A) and once in P(B), for a total of two. Subtracting P(A and B) removes one copy of the overlap, leaving all three regions counted exactly once. The picture is worth more than the formula for building intuition, and it is a useful tool for organizing the information in a problem.

A two-way table is the tabular version of the same information. The rows represent one event (A or not A), the columns represent the other event (B or not B), and the cells contain the counts. The overlap is the cell in the A-and-B position, and the marginals are the row and column totals. The addition rule is the statement that the union is the sum of the A row and the B column minus the overlap cell, because the overlap cell is counted in both the row total and the column total.

Worked Example 7 (Venn diagram reconstruction): In a survey of 50 people, 30 like coffee, 20 like tea, and 10 like both. How many like neither? How many like at least one?
- People who like at least one: 30 + 20  10 = 40.
- People who like neither: 50  40 = 10.
- P(at least one) = 40/50 = 0.80.
- P(neither) = 10/50 = 0.20.

The example shows how the addition rule and the complement rule work together. The addition rule computes the number who like at least one (40), and the complement — the total minus that number — gives the number who like neither (10). The Venn diagram would have 20 in the coffee-only region, 10 in the tea-only region, 10 in the both region, and 10 in the neither region, with all four regions summing to 50. The example is a useful reminder that the addition rule and the complement rule are often used together to solve a problem.

Worked Example 8 (Two-way table from counts): A survey of 200 people asks about owning a car and owning a bike. 120 own a car, 80 own a bike, and 40 own both. Build the two-way table and find P(car or bike).
- Car and bike: 40.
- Car only: 120  40 = 80.
- Bike only: 80  40 = 40.
- Neither: 200  (80 + 40 + 40) = 40.
- P(car or bike) = (80 + 40 + 40)/200 = 160/200 = 0.80.

The example shows how to reconstruct the full two-way table from the marginal counts and the overlap. The key step is to compute the "only" cells by subtracting the overlap from each marginal, and then to compute the "neither" cell by subtracting the union from the total. The addition rule gives the union directly: 120 + 80  40 = 160, so P(car or bike) = 160/200 = 0.80. The full table is useful because it makes every cell visible and allows any probability to be computed by reading the appropriate count.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE ADDITION RULE AND THE COMPLEMENT METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The addition rule and the complement rule are often used together. The complement of "A or B" is "neither A nor B," and the probability of the complement is 1 minus the probability of the union. This relationship is useful when the complement is easier to count than the union, which is often the case for "at least one" problems.

The relationship is:

  P(neither A nor B) = 1  P(A or B)

This is a direct application of the complement rule, and it is the bridge between the addition rule and the "at least one" technique. The complement of "at least one of A or B" is "neither A nor B," and computing the complement is often simpler than computing the union directly, especially when the events are not mutually exclusive.

Worked Example 9 (At least one of two events): A card is drawn from a 52-card deck. What is the probability that it is a king or a heart?
- Using the addition rule: P(King or Heart) = 4/52 + 13/52  1/52 = 16/52 = 4/13.
- Using the complement: the complement is "not a king and not a heart," which is the set of non-king non-heart cards. There are 52  16 = 36 such cards, so P(complement) = 36/52 = 9/13, and P(King or Heart) = 1  9/13 = 4/13.
- Both methods give the same answer.

The example shows that the addition rule and the complement method are two ways of computing the same probability. The addition rule counts the union directly, while the complement method counts the complement and subtracts from 1. The addition rule is usually faster when the events and their overlap are easy to identify, and the complement method is usually faster when the union is complicated but the complement is simple. The choice between them is a matter of convenience, and either is correct.

Worked Example 10 (Neither event): In a class of 40 students, 22 take Spanish, 15 take Art, and 7 take both. What is the probability that a random student takes neither subject?
- P(Spanish or Art) = 22/40 + 15/40  7/40 = 30/40 = 0.75.
- P(neither) = 1  0.75 = 0.25.
- Equivalently, the number taking neither is 40  30 = 10, so P(neither) = 10/40 = 0.25.

The example shows the complement of the union, which is the event "neither A nor B." The union has probability 0.75, so the complement has probability 0.25. The complement is also the count of students who take neither subject, which is 10 out of 40. The example is a useful reminder that the complement of "A or B" is "neither A nor B," not "not A or not B" — the latter is a different event and a common source of confusion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE ADDITION RULE FOR THREE OR MORE EVENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The addition rule extends to three or more events, but the formula becomes more complicated because the overlaps must be handled at multiple levels. For three events A, B, and C:

  P(A or B or C) = P(A) + P(B) + P(C)  P(A and B)  P(A and C)  P(B and C) + P(A and B and C)

The pattern is inclusion-exclusion: add the individual probabilities, subtract the pairwise overlaps, and add back the three-way overlap. The reason is that the pairwise subtractions remove the double-counted regions, but they remove the three-way overlap too many times, so it must be added back once.

The formula is beyond the scope of most elementary treatments, but it is worth knowing that the two-event rule is the first case of a general principle, and that the general principle is the same: count each outcome exactly once by adding and subtracting overlaps in a systematic way.

Worked Example 11 (Three events): In a survey, 50% like coffee, 40% like tea, 30% like juice, 20% like coffee and tea, 15% like coffee and juice, 10% like tea and juice, and 5% like all three. Find P(at least one of the three).
- P(C or T or J) = 0.50 + 0.40 + 0.30  0.20  0.15  0.10 + 0.05.
- = 1.20  0.45 + 0.05 = 0.80.
- So 80% like at least one of the three drinks.

The example shows the inclusion-exclusion formula in action. The individual probabilities sum to 1.20, the pairwise overlaps sum to 0.45, and the three-way overlap is 0.05. The result is 1.20  0.45 + 0.05 = 0.80, which is the probability of liking at least one of the three drinks. The example is included to show the extension of the rule, even though the full treatment of three-event inclusion-exclusion is beyond the scope of the topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from using the simple addition rule when the events are not mutually exclusive, or from misidentifying the overlap.

• Using P(A) + P(B) when the events overlap. This is the most common error in the topic. The simple addition rule is only correct when P(A and B) = 0. When the events can occur together, the overlap must be subtracted.

• Forgetting to subtract the overlap. Even students who know the general rule sometimes forget the subtraction step, producing a probability that is too large by exactly P(A and B).

• Subtracting the overlap more than once. The overlap should be subtracted exactly once, not twice. Subtracting it twice produces a probability that is too small.

• Misidentifying the overlap. The overlap is the event "A and B," which is the set of outcomes that satisfy both conditions. In a card problem, it is the cards that are both A and B; in a two-way table, it is the cell where both conditions hold.

• Confusing "or" with "and." The word "or" signals the addition rule (with subtraction for overlap), and the word "and" signals the multiplication rule. Using the wrong rule produces a completely different probability.

• Confusing "at least one" with "exactly one." "At least one" means one or more, and its probability includes the overlap. "Exactly one" excludes the overlap and requires a different computation. The addition rule computes "at least one."

• Misinterpreting the complement of "A or B." The complement is "neither A nor B," not "not A or not B." The latter is a different event, and treating it as the complement produces a wrong probability.

• Forgetting to convert counts to probabilities. In a two-way table, the counts must be divided by the total to produce probabilities. Adding counts is fine as an intermediate step, but the final answer must be a probability between 0 and 1.

Every one of these errors disappears if the events are identified explicitly, the overlap is identified explicitly, and the general rule is applied in the form P(A or B) = P(A) + P(B)  P(A and B), with the understanding that the subtraction term is zero when the events are mutually exclusive.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• "Or" in probability means union: A occurs, B occurs, or BOTH occur. The inclusive "or" is the default in probability, and it is the one that the addition rule computes.

• Mutually exclusive events have zero overlap: P(A and B) = 0, so P(A or B) = P(A) + P(B). The simple addition rule is a special case of the general rule.

• General Addition Rule: P(A or B) = P(A) + P(B) - P(A and B) prevents double-counting the intersection. The subtraction removes exactly one copy of the overlap, leaving each outcome counted once.

• The reason for the subtraction is double-counting. When P(A) and P(B) are added, the outcomes in the overlap are counted twice — once from each event. Subtracting P(A and B) removes one copy, leaving each outcome counted once.

• Venn diagrams and two-way tables make the overlap visible. The Venn diagram shows the four regions (A only, B only, both, neither), and the two-way table shows the counts in each cell. Both are useful for organizing the information and for checking the computation.

• The complement of "A or B" is "neither A nor B," and its probability is 1  P(A or B). The complement method is often faster than the direct method for "at least one" problems, especially when the union is complicated.

• The addition rule extends to three or more events by inclusion-exclusion, but the two-event case is the one most commonly used and the one that is the focus of this topic.

• "At least one" problems can be solved by the addition rule (adding the individual events and subtracting the overlaps) or by the complement method (computing the probability of none and subtracting from 1). The complement method is usually faster when the number of events is large, and the addition rule is usually faster when the number of events is small.

• The addition rule and the multiplication rule are the two fundamental combination rules of probability. The multiplication rule handles "and" and the addition rule handles "or," and together they answer the two most common questions in probability.
`,
  examples: [
    "Rolling a 2 or a 5 on one die (mutually exclusive): 1/6 + 1/6 = 2/6 = 1/3.",
    "Drawing an Ace or a Spade from a 52-card deck: 4/52 + 13/52 - 1/52 = 16/52 = 4/13.",
    "If P(A) = 0.4, P(B) = 0.5, and P(A and B) = 0.15, then P(A or B) = 0.4 + 0.5 - 0.15 = 0.75.",
    "Drawing a Red card or a Face card: 26/52 + 12/52 - 6/52 = 32/52 = 8/13.",
    "Rolling an even number or a number > 4 on a die: P({2,4,6}) + P({5,6}) - P({6}) = 3/6 + 2/6 - 1/6 = 4/6 = 2/3.",
    "King or Queen from a deck: 4/52 + 4/52 = 8/52 = 2/13 (mutually exclusive).",
    "King or Heart from a deck: 4/52 + 13/52 - 1/52 = 16/52 = 4/13 (overlapping at the King of Hearts).",
    "Two-way table: 22 of 40 take Spanish, 15 take Art, 7 take both → P(Spanish or Art) = 30/40 = 0.75.",
    "Venn diagram: 30 like coffee, 20 like tea, 10 like both, out of 50 → P(at least one) = 40/50 = 0.80; P(neither) = 10/50 = 0.20.",
    "Two-way table reconstruction: 120 own a car, 80 own a bike, 40 own both, out of 200 → P(car or bike) = 160/200 = 0.80.",
    "Complement of a union: P(neither Spanish nor Art) = 1  0.75 = 0.25 in the 40-student class.",
    "Red or face card: 26/52 + 12/52  6/52 = 32/52 = 8/13 ≈ 0.615.",
    "At least one of three events: 0.50 + 0.40 + 0.30  0.20  0.15  0.10 + 0.05 = 0.80.",
    "Mutually exclusive check: P(King and Queen) = 0, so P(King or Queen) = P(King) + P(Queen).",
    "Overlap check: P(King and Heart) = 1/52, so the simple rule overstates P(King or Heart) by 1/52.",
    "Neither event: if P(A) = 0.3, P(B) = 0.4, and P(A and B) = 0.1, then P(A or B) = 0.6 and P(neither) = 0.4.",
    "Die even or greater than 4: 3/6 + 2/6  1/6 = 4/6 = 2/3.",
    "Independent events are not mutually exclusive: P(A and B) = P(A)P(B) for independent events, which is zero only if one probability is zero.",
  ],
};

export default topic;