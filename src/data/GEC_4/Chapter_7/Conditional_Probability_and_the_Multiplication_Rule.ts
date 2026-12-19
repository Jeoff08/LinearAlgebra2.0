// filename: conditional-probability-and-the-multiplication-rule.ts

const topic = {
  id: "conditional-probability-and-the-multiplication-rule",
  title: "Conditional Probability and the Multiplication Rule",
  summary:
    "Compute conditional probabilities P(B|A) by restricting the sample space to A, read conditional probabilities from two-way tables, test whether events are independent, apply the general and special multiplication rules for P(A and B) with and without replacement, use tree diagrams for sequential events, and solve 'at least one' problems with the complement method.",
  details: `
When events happen in sequence or when we receive new information, the probability of an event can change. Conditional probability and the Multiplication Rule allow us to compute probabilities of "A and B" occurring together. This is one of the most important ideas in all of probability, because it is the point at which probability becomes a tool for reasoning under changing information rather than a static count of equally likely outcomes. A doctor revising a diagnosis after a test result, a spam filter updating its belief about an email after seeing a word, a poker player recalculating the odds after the flop, and a weather forecaster updating a rain prediction after a front moves in are all doing conditional probability, whether they use the name or not.

The core idea is simple and intuitive: knowing that something happened changes what is possible. If you roll a die and are told the result is even, the sample space is no longer {1, 2, 3, 4, 5, 6}  it is {2, 4, 6}, and the probability of rolling a 4 is now 1/3 rather than 1/6. The conditional probability P(B | A) formalizes this by computing the probability of B among only those outcomes where A occurred. The formula P(B | A) = P(A and B) / P(A) is the mathematical statement of the restriction: the numerator counts the outcomes where both A and B happen, and the denominator counts the outcomes where A happens, so the ratio is the fraction of A's outcomes that are also B's outcomes.

The second major idea is independence. Two events are independent if knowing that one occurred tells you nothing about whether the other will occur  that is, if P(B | A) = P(B). Coin flips and die rolls are the classic examples: a fair coin does not remember that it came up heads last time, and a fair die does not adjust its behavior based on the previous roll. Drawing cards without replacement is the classic counterexample: once you remove an ace from a deck, the probability of drawing another ace on the next draw is lower, so the draws are dependent. Distinguishing independent from dependent events is essential because the multiplication rule takes a different form for each case.

The third major idea is the multiplication rule, which converts conditional probabilities into joint probabilities. The general rule is P(A and B) = P(A) × P(B | A), and for independent events it simplifies to P(A and B) = P(A) × P(B). The rule is the workhorse of sequential probability: it answers questions like "what is the probability of drawing two aces in a row?", "what is the probability that three independent sensors all fail?", and "what is the probability of getting a specific sequence of coin flips?" It is also the foundation of tree diagrams, which are the clearest way to organize a multi-stage probability problem.

This topic covers the definition and computation of conditional probability, reading conditional probabilities from two-way tables, testing for independence, the multiplication rule in its general and special forms, tree diagrams for sequential events, the distinction between with-replacement and without-replacement problems, "at least one" problems solved with the complement method, and the common errors that make conditional probability one of the most misapplied ideas in everyday reasoning.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CONDITIONAL PROBABILITY P(B | A)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The conditional probability P(B | A)  read "the probability of B given A"  is the probability that event B occurs given that event A has ALREADY occurred. Knowing A happened shrinks the sample space to just A:

  P(B | A) = P(A and B) / P(A)   (provided P(A) > 0)

The formula has a clear geometric interpretation. The original sample space S contains all possible outcomes. When we learn that A occurred, the sample space shrinks to A, and only the outcomes inside A remain possible. Among those outcomes, the ones where B also occurs are the outcomes in "A and B." So the probability of B given A is the fraction of A's outcomes that also belong to B  which is exactly what the ratio P(A and B) / P(A) computes.

The formula can be rearranged into the general multiplication rule, which is often more useful in practice:

  P(A and B) = P(A) × P(B | A)

This rearrangement is the form in which conditional probability is most often used: it computes the probability of a joint event from a marginal probability and a conditional probability. The two forms are algebraically identical, and the choice between them depends on which quantities are given and which are unknown.

The most common error in computing conditional probability is using the wrong denominator. The denominator is P(A), the probability of the conditioning event  not P(B), not the total probability of the sample space, and not the probability of the joint event. In the two-way table example below, the denominator for P(G | F) is 60 (the number of females), not 100 (the total number of students), because we are conditioning on being female. The restriction of the sample space is the whole point of conditional probability, and the denominator is where that restriction is implemented.

Worked Example 1 (Two-Way Table): Out of 100 students, 60 are female (F) and 40 are male (M). Among females, 24 wear glasses (G). Find P(G | F).
- The conditioning event is F, so the sample space shrinks to the 60 females.
- Among those 60, 24 wear glasses.
- P(G | F) = 24 / 60 = 0.40 (40% of females wear glasses).
- Notice the denominator is 60 (only females), not 100!

The example is the simplest possible illustration of the restricted sample space. If we had asked for P(G), the probability that a randomly chosen student wears glasses, the denominator would be 100, and the answer would depend on how many males also wear glasses. But because we are conditioning on being female, the denominator is 60, and the male students are simply irrelevant to the question. This is the conceptual core of conditional probability: when you condition on an event, you delete everything outside that event from the sample space and recompute probabilities within what remains.

Worked Example 2 (Two-Way Table with all four cells): In a class of 100 students, the counts are:
- Females with glasses: 24.
- Females without glasses: 36.
- Males with glasses: 12.
- Males without glasses: 28.
Find P(G | F), P(G | M), P(F | G), and P(M | G).
- P(G | F) = 24 / 60 = 0.40.
- P(G | M) = 12 / 40 = 0.30.
- P(F | G) = 24 / 36 ≈ 0.667.
- P(M | G) = 12 / 36 ≈ 0.333.

The four conditional probabilities show that conditioning is not symmetric. P(G | F) = 0.40 is the probability of wearing glasses among females, while P(F | G) ≈ 0.667 is the probability of being female among glasses-wearers. The two are computed from the same table but with different denominators: 60 for the first and 36 for the second. This asymmetry is one of the most important and most misunderstood features of conditional probability, and it is the source of many errors in real-world reasoning. The probability that a person has a disease given a positive test is not the same as the probability of a positive test given that the person has the disease, and confusing the two is the classic "prosecutor's fallacy" and "base rate fallacy" in applied probability.

Worked Example 3 (Computing conditional probability from the formula): If P(A) = 0.5 and P(A and B) = 0.2, find P(B | A).
- P(B | A) = P(A and B) / P(A) = 0.2 / 0.5 = 0.4.

The example shows the formula in its raw algebraic form, without a table. The computation is a simple division, and the result of 0.4 means that among the outcomes where A occurs, 40% also have B occur. The check is to verify that P(B | A) ≤ 1, which it is, and that the result is consistent with the given probabilities: if P(A and B) = 0.2 and P(A) = 0.5, then the part of A that overlaps with B is 40% of A, as computed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. INDEPENDENT VS. DEPENDENT EVENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Independent Events: Knowing A occurred does NOT change the probability of B:
  P(B | A) = P(B).
  Examples: Coin flips, die rolls, drawing cards WITH replacement.

- Dependent Events: Knowing A occurred DOES change the probability of B:
  P(B | A) != P(B).
  Examples: Drawing cards WITHOUT replacement.

The distinction between independent and dependent events is fundamental, because it determines which version of the multiplication rule to use and because it is the key to reasoning about sequences of events. The definition is exactly what the name suggests: two events are independent if the occurrence of one gives no information about the occurrence of the other. Equivalently, P(B | A) = P(B), because the conditional probability of B given A is the same as the unconditional probability of B  the information that A occurred does not change the probability of B.

The classic independent examples are coin flips and die rolls. A fair coin has no memory, so the probability of heads on the second flip is 1/2 regardless of what happened on the first flip. A fair die has no memory, so the probability of rolling a 4 on the second roll is 1/6 regardless of the first roll. Card draws with replacement are also independent, because replacing the card restores the deck to its original state, so each draw is made from a full 52-card deck.

The classic dependent example is drawing cards without replacement. If you draw an ace from a 52-card deck and do not replace it, the deck now has 51 cards and only 3 aces, so the probability of drawing a second ace is 3/51 rather than 4/52. The first draw changes the composition of the deck, so the second draw depends on the first. The same logic applies to any situation where removing an item changes the pool from which the next item is drawn  selecting people from a group, drawing balls from an urn, choosing files from a folder.

A useful test for independence is to check whether P(A and B) = P(A) × P(B). If the equality holds, the events are independent; if it fails, they are dependent. This test is often easier to apply than computing P(B | A) directly, because it only requires the marginal and joint probabilities. A common error is to assume that events are independent simply because they are described separately in a problem; independence must be either stated in the problem or verified from the probabilities.

Worked Example 4 (Testing for independence): In the two-way table from Worked Example 2, are wearing glasses (G) and being female (F) independent?
- P(G) = 36 / 100 = 0.36 (total glasses-wearers divided by total students).
- P(G | F) = 0.40 (computed earlier).
- Since P(G | F) = 0.40 ≠ P(G) = 0.36, the events are dependent.
- Equivalently, P(G and F) = 24/100 = 0.24, while P(G) × P(F) = 0.36 × 0.60 = 0.216, and the two are not equal.

The test confirms that wearing glasses and being female are dependent in this population, because the probability of wearing glasses differs between females and males (40% versus 30%). The difference is not enormous, but it is real, and the test detects it. If the two events were independent, the conditional probability would equal the marginal probability, and the joint probability would equal the product of the marginals.

Worked Example 5 (Independence with replacement): Draw 2 cards from a 52-card deck WITH replacement. Are the two draws independent?
- The first draw does not change the deck, because the card is replaced.
- P(Ace on draw 2 | Ace on draw 1) = 4/52, which equals P(Ace) = 4/52.
- The draws are independent.

The example shows why "with replacement" is the standard phrase for independence in card problems. Replacing the card restores the deck, so the second draw is made from the same pool as the first, and the probability of the second draw does not depend on the outcome of the first. The same logic applies to coin flips and die rolls, which are independent because the coin and die have no memory.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE MULTIPLICATION RULE FOR P(A AND B)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For Independent Events:
  P(A and B) = P(A) × P(B)

For Dependent Events (General Multiplication Rule):
  P(A and B) = P(A) × P(B | A)

The multiplication rule is the standard tool for computing the probability of two events occurring together. For independent events, it simplifies to the product of the two marginal probabilities, because P(B | A) = P(B). For dependent events, the second factor is the conditional probability of B given A, which accounts for the change in the sample space caused by A.

The rule extends to more than two events. For three events A, B, and C in sequence:

  P(A and B and C) = P(A) × P(B | A) × P(C | A and B)

For independent events, this simplifies to P(A) × P(B) × P(C). The extension is the foundation of tree diagrams, where each branch is multiplied by the probability of the next event given the path so far.

The rule is often stated as "'and' means multiply," which is a useful mnemonic but a dangerous oversimplification. The correct statement is that "and" means multiply by the conditional probability, and for independent events the conditional probability reduces to the marginal probability. Using P(A) × P(B) for dependent events is a common and serious error, because it understates or overstates the joint probability depending on the direction of dependence.

Worked Example 6 (With Replacement  Independent): Draw 2 cards from a 52-card deck WITH replacement. Find P(both are Aces).
- P(Ace 1 and Ace 2) = (4/52) × (4/52) = (1/13) × (1/13) = 1/169.

The example shows the multiplication rule in its simplest form. The first draw has probability 4/52 = 1/13 of being an ace, and the second draw, because the card is replaced, has the same probability. The product is 1/169 ≈ 0.0059, or about 0.59%. The result is small but not negligible, which is why card players sometimes see the same card twice in a with-replacement game.

Worked Example 7 (Without Replacement  Dependent): Draw 2 cards from a 52-card deck WITHOUT replacement. Find P(both are Aces).
- P(Ace 1) = 4/52.
- P(Ace 2 | Ace 1) = 3/51.
- P(both Aces) = (4/52) × (3/51) = 12/2,652 = 1/221.

The example shows the difference that dependence makes. The first draw has probability 4/52, but the second draw has probability 3/51 because one ace is already gone and the deck has only 51 cards. The product is 1/221 ≈ 0.0045, which is smaller than the with-replacement result of 1/169 ≈ 0.0059. The difference is the effect of dependence: without replacement, the first ace reduces the number of remaining aces, so the second draw is less likely to be an ace than it would be in a fresh deck.

Worked Example 8 (Three events in sequence): Draw 3 cards from a 52-card deck WITHOUT replacement. Find P(all three are Hearts).
- P(Heart 1) = 13/52.
- P(Heart 2 | Heart 1) = 12/51.
- P(Heart 3 | first two Hearts) = 11/50.
- P(all three Hearts) = (13/52) × (12/51) × (11/50) = 1,716 / 132,600 ≈ 0.0129, about 1.3%.

The three-event example extends the multiplication rule and shows how the conditional probabilities change at each stage. Each draw reduces both the number of hearts and the total number of cards, so the probability of a heart declines: 13/52, then 12/51, then 11/50. The product of the three is about 1.3%, which is the probability of drawing a flush in the suit of hearts on three draws without replacement.

Worked Example 9 (Independent events in sequence): A fair coin is flipped and a fair die is rolled. Find P(heads and 6).
- P(heads) = 1/2.
- P(6) = 1/6.
- The coin and die are independent, so P(heads and 6) = (1/2) × (1/6) = 1/12.

The example shows the multiplication rule for independent events from different experiments. The coin and die are physically separate, so the outcome of one has no effect on the other, and the product of the marginal probabilities is the correct joint probability. The same logic applies to any two independent experiments, such as drawing a card and flipping a coin, or rolling two dice.

Worked Example 10 (Bag of marbles  dependent): A bag contains 4 red and 6 blue marbles. Draw 2 without replacement. Find P(both red).
- P(Red 1) = 4/10.
- P(Red 2 | Red 1) = 3/9.
- P(both red) = (4/10) × (3/9) = 12/90 = 2/15 ≈ 0.133.

The bag-of-marbles example is the standard dependent-events problem. The bag initially has 10 marbles, 4 of which are red, so the first draw is red with probability 4/10. After removing a red marble, the bag has 9 marbles and 3 red ones, so the second draw is red with probability 3/9. The product is 2/15, or about 13.3%. The same problem with replacement would give (4/10) × (4/10) = 16/100 = 4/25 = 0.16, which is larger, as it must be because the second draw is not depleted.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. TREE DIAGRAMS FOR SEQUENTIAL EVENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A tree diagram is a visual representation of a multi-stage probability problem. Each stage of the experiment is a branch point, each possible outcome at that stage is a branch, and the probability of each branch is written on it. The probability of a complete path through the tree is the product of the probabilities along the path, by the multiplication rule. The probability of a collection of paths is the sum of their probabilities.

Tree diagrams are especially useful for dependent events, because the probabilities on the second-stage branches depend on which first-stage branch was taken. In a bag-of-marbles problem, for example, the second-draw branches have different probabilities depending on whether the first draw was red or blue. The tree makes this dependence visible, and it prevents the common error of using the same probability for both stages.

Worked Example 11 (Tree diagram for two draws): A bag has 4 red and 6 blue marbles. Draw 2 without replacement. Use a tree diagram to find P(exactly one red).
- First branch: Red with probability 4/10, Blue with probability 6/10.
- If Red first: second branch is Red with probability 3/9, Blue with probability 6/9.
- If Blue first: second branch is Red with probability 4/9, Blue with probability 5/9.
- Paths with exactly one red: (Red, Blue) and (Blue, Red).
- P(Red, Blue) = (4/10) × (6/9) = 24/90.
- P(Blue, Red) = (6/10) × (4/9) = 24/90.
- P(exactly one red) = 24/90 + 24/90 = 48/90 = 8/15 ≈ 0.533.

The tree diagram shows the full structure of the problem. The first stage has two branches with probabilities 4/10 and 6/10. The second stage has two branches for each first-stage outcome, with probabilities that depend on the first outcome. The four complete paths are (Red, Red), (Red, Blue), (Blue, Red), and (Blue, Blue), and their probabilities sum to 1, as they must. The event "exactly one red" is the union of two paths, and its probability is the sum of their probabilities.

The tree diagram also makes it easy to see why the probabilities on the second stage differ from the first. When the first draw is red, the second-draw probabilities are 3/9 and 6/9; when the first draw is blue, they are 4/9 and 5/9. The dependence is built into the tree, and it is impossible to use the wrong probabilities without noticing, which is why tree diagrams are such an effective problem-solving tool.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. "AT LEAST ONE" PROBLEMS WITH THE COMPLEMENT METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The phrase "at least one" appears constantly in probability problems, and it almost always signals that the complement method is the right approach. The complement of "at least one" is "none," and the probability of none is usually much easier to compute than the probability of at least one, because it is a single multiplication of failure probabilities.

The method is:
1. Compute the probability that the event does not occur in a single trial.
2. Raise that probability to the power of the number of independent trials (or multiply the individual failure probabilities for dependent trials).
3. Subtract from 1.

  P(at least one) = 1 - P(none)

Worked Example 12 (Security system): A security system has 3 independent sensors, each with a 90% (0.90) chance of detecting an intruder. What is the probability AT LEAST ONE sensor detects an intruder?
- P(one fails) = 1 - 0.90 = 0.10.
- P(all 3 fail) = 0.10 × 0.10 × 0.10 = 0.001.
- P(at least one detects) = 1 - 0.001 = 0.999 (99.9%).

The example shows the power of the complement method. Computing P(at least one detects) directly would require adding the probabilities of exactly 1, exactly 2, and exactly 3 sensors detecting, which is three separate binomial calculations. The complement is a single multiplication of three failure probabilities, and the subtraction gives the answer. The result of 99.9% shows why redundancy is so valuable in engineering: three sensors with 90% reliability each combine to a system with 99.9% reliability, because the only way the system fails is if all three sensors fail simultaneously.

Worked Example 13 (At least one six in four rolls): A fair die is rolled four times. What is the probability of at least one six?
- P(no six on one roll) = 5/6.
- P(no six in four rolls) = (5/6)^4 = 625/1296 ≈ 0.4823.
- P(at least one six) = 1 - 0.4823 ≈ 0.5177.

The classic example shows the complement method in a gambling context. Computing P(at least one six) directly would require summing the probabilities of exactly 1, 2, 3, and 4 sixes, which is four separate binomial calculations. The complement is a single power, and the answer of about 51.8% is the famous result that betting on at least one six in four rolls is slightly favorable to the bettor. The same method applies to any "at least one" problem, which is why it is one of the most useful techniques in probability.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Conditional probability is one of the most frequently misapplied ideas in everyday reasoning, and the errors are consistent enough to be predictable.

• Using the wrong denominator for P(B | A). The denominator is P(A), not P(B) and not the total probability. In a two-way table, the denominator is the row or column total for the conditioning event, not the grand total.

• Confusing P(B | A) with P(A | B). These are different probabilities, and they can be wildly different. The probability of a positive test given a disease is not the same as the probability of a disease given a positive test, and treating them as equal is the base-rate fallacy.

• Assuming independence without justification. Events are independent only if P(B | A) = P(B), and this must be stated in the problem or verified from the probabilities. Assuming independence because the events are described separately is a common error.

• Using P(A) × P(B) for dependent events. This is the most common error in sequential problems without replacement. The correct rule is P(A) × P(B | A), and the conditional probability reflects the change in the sample space.

• Using the same probability for both draws without replacement. After the first draw, the deck or bag has changed, so the second-draw probability is different. The tree diagram makes this visible.

• Misreading "at least one" as "exactly one." "At least one" includes one or more, and its probability is 1 minus the probability of none. "Exactly one" is a different event, and its probability requires counting the specific cases.

• Forgetting to subtract from 1 in the complement method. The complement method computes P(none), and the answer is 1 minus that. Forgetting the subtraction gives the probability of no events, not at least one.

• Treating "and" as "or." "And" means multiply (with the conditional probability); "or" means add (with an adjustment for overlap). The two words signal different rules, and confusing them is a common source of errors.

Every one of these errors disappears if the sample space is identified explicitly before each computation, the conditioning event is identified explicitly, and independence is verified rather than assumed. The discipline of writing down the conditional probability in the form P(B | A) = ... before computing it is the most effective defense against these errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Conditional probability P(B | A) = P(A and B) / P(A) restricts the sample space to A. The denominator is the probability of the conditioning event, which implements the restriction.

• Events are independent if P(B | A) = P(B). Independence can be tested by checking whether P(A and B) = P(A) × P(B). It should be verified rather than assumed.

• "And" in probability means multiply: P(A and B) = P(A) × P(B | A). For independent events, this simplifies to P(A) × P(B).

• With replacement means independent, because the pool is restored after each draw. Without replacement means dependent, because each draw changes the composition of the pool.

• Tree diagrams organize sequential probability problems. Each path has probability equal to the product of its branch probabilities, and the probability of a collection of paths is the sum of their probabilities.

• The multiplication rule extends to more than two events: P(A and B and C) = P(A) × P(B | A) × P(C | A and B). For independent events, it is the product of all the marginal probabilities.

• "At least one" problems are usually solved with the complement method: P(at least one) = 1 - P(none). Computing P(none) is usually a single multiplication, while computing P(at least one) directly would require summing several cases.

• P(B | A) and P(A | B) are different probabilities. Confusing them is the base-rate fallacy, and it is one of the most common errors in applied probability.

• Conditional probability is the foundation of Bayesian reasoning, where prior probabilities are updated with new evidence. The formula P(B | A) = P(A and B) / P(A) is the mathematical engine of that updating, and understanding it is essential for reasoning under uncertainty.

• Independence and dependence are properties of the situation, not of the notation. A problem that says "with replacement" is independent; a problem that says "without replacement" is dependent; and a problem that says neither requires you to determine the dependence from the setup.
`,
  examples: [
    "Flipping 3 Heads in a row: (1/2) × (1/2) × (1/2) = 1/8 = 0.125.",
    "Drawing 2 Hearts without replacement: (13/52) × (12/51) = 156/2652 = 1/17.",
    "If P(A) = 0.5 and P(A and B) = 0.2, then P(B | A) = 0.2 / 0.5 = 0.4.",
    "Rolling a 6 on a die and flipping Tails on a coin: (1/6) × (1/2) = 1/12.",
    "A bag has 4 red and 6 blue marbles; drawing 2 red without replacement has probability (4/10) × (3/9) = 12/90 = 2/15.",
    "Two-way table: 24 of 60 females wear glasses, so P(G | F) = 24/60 = 0.40, and P(G) = 36/100 = 0.36; the events are dependent.",
    "Two-way table reversed: P(F | G) = 24/36 ≈ 0.667, which differs from P(G | F) = 0.40.",
    "Independence test: P(G and F) = 0.24 vs. P(G) × P(F) = 0.216, so the events are dependent.",
    "With replacement: P(both Aces) = (4/52) × (4/52) = 1/169 ≈ 0.0059.",
    "Without replacement: P(both Aces) = (4/52) × (3/51) = 1/221 ≈ 0.0045, smaller than with replacement.",
    "Three Hearts without replacement: (13/52) × (12/51) × (11/50) ≈ 0.0129, about 1.3%.",
    "Tree diagram: 4 red and 6 blue marbles, 2 draws without replacement, P(exactly one red) = 24/90 + 24/90 = 8/15.",
    "At least one detector: 3 independent sensors at 0.90 each give 1 - 0.10^3 = 0.999.",
    "At least one six in four rolls: 1 - (5/6)^4 ≈ 0.5177.",
    "At least one heads in three flips: 1 - (1/2)^3 = 7/8 = 0.875.",
    "Base-rate fallacy: P(positive | disease) = 0.95 does not imply P(disease | positive) = 0.95; the latter also depends on the prevalence of the disease.",
    "Dependent events with changed probabilities: after removing one ace, P(Ace 2 | Ace 1) = 3/51, not 4/52.",
  ],
};

export default topic;