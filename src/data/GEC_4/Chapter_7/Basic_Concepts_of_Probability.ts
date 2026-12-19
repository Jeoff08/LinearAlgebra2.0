// filename: basic-concepts-of-probability.ts

const topic = {
  id: "basic-concepts-of-probability",
  title: "Basic Concepts of Probability",
  summary:
    "Understand theoretical, empirical, and subjective probability, the sample space and events, the range of probability values from 0 to 1, the rules that govern probabilities, the complement rule, and the Law of Large Numbers, and apply these ideas to cards, dice, experiments, and real-world estimates.",
  details: `
Probability measures how likely an event is to occur, expressed as a number between 0 (impossible) and 1 (certain), or equivalently between 0% and 100%. It is the mathematics of uncertainty, and it is one of the most practically useful branches of mathematics because uncertainty is everywhere. Weather forecasts, medical test results, insurance premiums, election polls, gambling odds, quality control, and the risk assessment behind every investment all rest on probability. The subject began with gambling problems in the seventeenth century  a correspondence between Blaise Pascal and Pierre de Fermat about how to divide the stakes of an interrupted game is often cited as its origin  and it has since grown into the foundation of statistics, machine learning, finance, and the physical sciences.

The central idea is deceptively simple: probability assigns a number to each possible outcome of a random process, and the numbers must obey a small set of rules. The outcome of a coin flip, the roll of a die, the draw of a card, the result of a medical test, and the performance of a stock are all examples of random processes whose outcomes cannot be predicted with certainty but can be assigned probabilities. The rules that govern these numbers are the same in every application, and understanding them is the key to reasoning correctly about uncertainty.

The most important rule is the range rule: every probability is between 0 and 1, inclusive. A probability of 0 means the event is impossible, and a probability of 1 means the event is certain. This sounds trivial, but it is the constraint that makes probability a coherent system, and violating it is the clearest sign of an error. A probability of 1.5 or -0.2 is not just wrong; it is meaningless. The range rule also provides a quick check on any calculated probability: if the answer falls outside [0, 1], something has gone wrong in the reasoning.

The second most important idea is the distinction between the three types of probability. Theoretical probability is computed from the structure of the experiment, assuming equally likely outcomes. Empirical probability is computed from observed data. Subjective probability is an educated judgment when neither structure nor data is available. The three types answer different questions and have different strengths and weaknesses, and confusing them is a common source of error. A theoretical probability can be computed before any experiment is run; an empirical probability requires data; and a subjective probability is only as good as the judgment behind it.

The third key idea is the complement rule, which states that the probability of an event not happening is 1 minus the probability that it does happen. The rule is simple but powerful, because many probability questions are much easier to answer by computing the probability of the complement. "What is the probability of rolling at least one six in four rolls?" is harder than "what is the probability of rolling no sixes in four rolls?" and the complement rule lets you answer the first question by answering the second. The rule is used throughout probability and statistics, and it is worth mastering early.

This topic covers the three types of probability and the situations in which each applies, the sample space and events, the fundamental rules of probability, the complement rule and its applications, the Law of Large Numbers, and a set of worked examples that show how these ideas answer practical questions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THREE TYPES OF PROBABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before describing the three types, it is worth defining the two objects they all use. The sample space S is the set of all possible outcomes of an experiment. For a coin flip, S = {Heads, Tails}. For a die roll, S = {1, 2, 3, 4, 5, 6}. For a card draw, S has 52 outcomes. An event E is a subset of the sample space  a collection of outcomes that we are interested in. For a die roll, the event "roll an even number" is E = {2, 4, 6}. The probability of the event is the total probability of all the outcomes in it. Every type of probability below is a way of assigning numbers to the outcomes in S and then adding them up for the event E.

1. Theoretical (Classical) Probability:
   Used when all outcomes in the sample space S are equally likely:
   P(E) = n(E) / n(S) = (Number of favorable outcomes) / (Total number of outcomes)

   Example: Drawing a Heart from a standard 52-card deck:
   P(Heart) = 13 / 52 = 1/4 = 0.25 = 25%.

Theoretical probability is the most mathematically clean type because it does not require any experiment or data. It applies when the sample space has finitely many outcomes and all of them are equally likely  a condition that holds for fair coins, fair dice, and well-shuffled decks. Under that condition, the probability of an event is simply the number of favorable outcomes divided by the total number of outcomes, because each outcome contributes equally to the total probability of 1.

The requirement of equally likely outcomes is the key to the whole method, and it is the requirement that is most often forgotten. If the outcomes are not equally likely  a biased coin, a loaded die, a deck with marked cards  the formula does not apply, and using it anyway produces the wrong answer. The formula is not a definition of probability; it is a theorem that follows from the assumption of equally likely outcomes plus the rule that the probabilities of all outcomes sum to 1. The distinction matters because the formula is frequently misapplied to situations where the outcomes are not equally likely, such as drawing two cards without replacement (where the outcomes are no longer equally likely after the first draw).

The example of drawing a heart from a deck is the standard illustration. There are 52 cards, all equally likely, and 13 of them are hearts, so the probability is 13/52 = 1/4. The calculation is exact and requires no experimentation. The same logic applies to any equally likely experiment: rolling an even number on a die gives 3/6 = 1/2; drawing a queen gives 4/52 = 1/13; flipping a coin and getting heads gives 1/2.

2. Empirical (Experimental) Probability:
   Based on observed data from trials or experiments:
   P(E) = (Number of times E occurred) / (Total number of trials)

   Example: A basketball player makes 38 out of 50 free throws.
   Empirical P(make) = 38 / 50 = 0.76 = 76%.

Empirical probability is computed from data. It is used when the outcomes are not equally likely, or when the structure of the experiment is too complex to enumerate the sample space, or when the question is about a real-world process whose behavior must be observed. The formula is a ratio of observed frequencies: the number of times the event occurred divided by the total number of trials. It is the natural way to estimate probabilities for things like a basketball player's free-throw percentage, a factory's defect rate, or a medical treatment's success rate.

The strength of empirical probability is that it reflects reality rather than an idealized model. A basketball player's free-throw percentage of 76% is based on actual performance, not on an assumption about how a "typical" player should shoot. The weakness is that it depends on the sample of trials: a player who makes 38 of 50 is not guaranteed to make 76% of the next 50, and a small sample can produce an estimate that is far from the true probability. This is why the Law of Large Numbers, described below, is important: as the number of trials grows, the empirical probability tends to approach the true probability, whatever it is.

Empirical probability is also the foundation of insurance, quality control, and much of applied statistics. An insurer sets premiums by estimating the empirical frequency of claims; a manufacturer estimates the defect rate by sampling products; a doctor estimates the success rate of a treatment by studying patient records. In each case, the probability is an estimate from data, not a theoretical calculation.

3. Subjective Probability:
   An educated estimate based on intuition or expert judgment (e.g., "a 70% chance the project finishes on time").

Subjective probability is used when neither a theoretical model nor sufficient data is available. It is an informed judgment about how likely an event is, expressed as a probability. Examples include a business executive's estimate of the chance a project will finish on time, an economist's estimate of the chance of a recession, or a sports fan's estimate of the chance a team will win. The number is not derived from a formula or a data set; it is a belief expressed in probabilistic terms.

The strength of subjective probability is that it allows probabilistic reasoning even when the other two types are unavailable. The weakness is that it is only as good as the judgment behind it, and it is subject to bias. A person who is overconfident, or who is influenced by recent events (the availability bias), or who has a stake in the outcome may produce an estimate that is poorly calibrated. Subjective probabilities are useful for decision-making when they are made carefully and updated as new information arrives, which is the Bayesian view of probability. They are not a substitute for data when data is available, but they are better than pretending to be certain when you are not.

Worked Example 1 (Choosing the right type): For each of the following, state which type of probability is most appropriate and why.
- The probability of rolling a 4 on a fair die: theoretical, because the die is fair and the six outcomes are equally likely.
- The probability that a particular used car will need a major repair in the next year: empirical, if data on similar cars is available; subjective, if not.
- The probability that a startup will still be in business in five years: subjective, because there is no reliable theoretical model and historical data may not apply to a new venture.
- The probability that a randomly selected student at a large university is left-handed: empirical, based on the observed proportion of left-handed students.

The example shows that the appropriate type depends on the situation, not on a fixed rule. The theoretical model is preferred when the structure is known and the outcomes are equally likely; the empirical model is preferred when data is available; and the subjective model is the fallback when neither is available. In practice, the three types are often combined: a theoretical model may be used to guide the design of an experiment, and the resulting empirical data may be used to refine the model.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FUNDAMENTAL RULES OF PROBABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Rule 1 (Range): For any event E, 0 <= P(E) <= 1.
  - P(E) = 0 means E is impossible (e.g., rolling a 7 on a standard die).
  - P(E) = 1 means E is certain (e.g., rolling a number from 1 to 6).

The range rule is the fundamental constraint on any probability assignment. It says that no event can be less likely than impossible or more likely than certain. This is not an arbitrary convention; it follows from the interpretation of probability as the fraction of trials in which the event occurs. A fraction cannot be negative or greater than 1, and neither can a probability. The range rule is the first thing to check on any computed or estimated probability, because a value outside [0, 1] indicates an error in the reasoning.

The two extremes are worth understanding. A probability of 0 means the event cannot happen under the stated conditions: rolling a 7 on a standard six-sided die is impossible, so P(7) = 0. A probability of 1 means the event is certain to happen: rolling a number from 1 to 6 is certain, so P(1 to 6) = 1. In practice, exact 0s and 1s are rare for real-world events, because almost nothing is absolutely impossible or absolutely certain. Most probabilities fall strictly between 0 and 1, and the closer a probability is to either extreme, the more confident the statement.

- Rule 2 (Sum of all outcomes): The probabilities of all outcomes in S sum to 1.

The sum rule is the second fundamental constraint. It says that the probabilities assigned to all possible outcomes of an experiment must add up to exactly 1. This is the probabilistic version of the statement "something has to happen." If the sample space is {1, 2, 3, 4, 5, 6} for a die roll, then P(1) + P(2) + P(3) + P(4) + P(5) + P(6) = 1. For a fair die, each probability is 1/6, and the sum is 6 × 1/6 = 1. For a biased die, the individual probabilities may differ, but they must still sum to 1.

The sum rule is used in two ways. First, it constrains the probabilities of individual outcomes: once you know some of them, the rest are determined by the requirement that they sum to 1. Second, it allows the computation of the probability of an event by summing the probabilities of the outcomes in the event: P(E) = sum of P(outcome) for all outcomes in E. This is how the theoretical probability formula is derived: if the outcomes are equally likely and there are n of them, each has probability 1/n, so an event with k outcomes has probability k/n.

- Law of Large Numbers: As the number of trials increases, empirical probability tends to get closer and closer to theoretical probability.

The Law of Large Numbers is the bridge between the theoretical and empirical views of probability. It says that if an experiment is repeated many times, the observed frequency of an event approaches its true probability. A fair coin may come up heads 7 times in 10 flips, but as the number of flips grows to 100, 1,000, and 1,000,000, the proportion of heads tends to 1/2. The approach is not exact or guaranteed for any finite number of trials, but the tendency is reliable, and the fluctuations shrink as the number of trials grows.

The law has important practical implications. It is the reason casinos can rely on a small house edge over many bets, the reason insurers can predict claims across a large pool of policyholders, and the reason polling organizations can estimate public opinion from a sample. It is also the reason that a small sample can be misleading: a player who makes 3 of 5 free throws is not necessarily a 60% shooter, and a fund that outperforms the market for one year is not necessarily skillful. The law says that the estimates become reliable as the sample grows, not that they are reliable at any particular size.

Worked Example 2 (Checking the range rule): A student computes the probability of an event as 1.25. What does this indicate?
- The range rule requires 0 <= P(E) <= 1.
- A probability of 1.25 is outside the allowed range, so the calculation contains an error.
- Common causes: dividing by the wrong total, adding probabilities that should not be added, or misidentifying the sample space.

The example shows how the range rule functions as a check. A probability greater than 1 is impossible, so the answer must be wrong, and the error must be located before proceeding. The most common causes are an incorrect numerator (counting too many favorable outcomes), an incorrect denominator (using a sample space that is too small), or an incorrect combination of probabilities (adding where multiplication is required). The range rule catches these errors immediately, which is why it is worth checking on every probability calculation.

Worked Example 3 (Using the sum rule): A die is loaded so that P(1) = 0.1, P(2) = 0.1, P(3) = 0.2, P(4) = 0.2, and P(5) = 0.3. What must P(6) be?
- Sum of the known probabilities: 0.1 + 0.1 + 0.2 + 0.2 + 0.3 = 0.9.
- The sum of all outcomes must be 1, so P(6) = 1 - 0.9 = 0.1.

The example shows the sum rule in action. The known probabilities sum to 0.9, leaving 0.1 for the remaining outcome. The calculation is simple, but the reasoning is important: the sum rule allows the unknown probability to be determined from the others. The same principle applies to any finite sample space: the probabilities of all outcomes must sum to 1, so the last one is determined once the others are known.

Worked Example 4 (The Law of Large Numbers in action): A coin is flipped 10 times and comes up heads 7 times. What is the empirical probability of heads, and what would you expect after 1,000 flips?
- After 10 flips: empirical P(heads) = 7/10 = 0.7.
- After 1,000 flips of a fair coin: the empirical probability would be expected to be close to 0.5, typically within about 0.03 of it.
- After 10,000 flips: it would be expected to be even closer, typically within about 0.01.

The example shows both the instability of small samples and the convergence predicted by the Law of Large Numbers. The 0.7 estimate after 10 flips is not necessarily evidence that the coin is biased; it is a normal fluctuation of a small sample. The law says that as the sample grows, the estimate converges to the true probability, and the example illustrates the rate of convergence: the typical error shrinks roughly like 1/√n, so 100 times as many flips reduce the typical error by a factor of 10.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE COMPLEMENT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The complement of event E (written E' or not E) is the event that E does NOT happen. Since either E happens or it doesn't:

  P(E) + P(E') = 1
  P(E') = 1 - P(E)

The complement rule follows directly from the sum rule. If the sample space is partitioned into the outcomes in E and the outcomes not in E, then the probabilities of these two groups must sum to 1, because together they cover the entire sample space. The rule is simple, but it is one of the most useful tools in probability, because many problems are much easier to solve by computing the probability of the complement and subtracting from 1.

The reason the complement rule is so useful is that "not" events are often simpler than "at least one" events. A question like "what is the probability of rolling at least one six in four rolls?" seems to require considering the cases of one six, two sixes, three sixes, and four sixes, which is complicated. But the complement is "rolling no sixes in four rolls," which is a single case and much easier to compute. The complement rule then gives the answer as 1 minus the probability of the complement. This pattern  solve the simpler complement, subtract from 1  is used throughout probability.

Worked Example 5 (The complement rule with weather): If the probability of rain tomorrow is 0.35, the probability of NO rain is:
  P(no rain) = 1 - 0.35 = 0.65 (or 65%).

The weather example is the simplest illustration of the rule. The two events  rain and no rain  are complementary, so their probabilities must sum to 1. Given one, the other is determined by subtraction. The example is trivial, but it shows the structure that will be used in harder problems.

Worked Example 6 (Dice): What is the probability of rolling two dice and NOT getting a sum of 7?
- P(sum = 7) = 6/36 = 1/6.
- P(sum != 7) = 1 - 1/6 = 5/6.

The dice example shows the rule applied to a slightly harder problem. The probability of rolling a sum of 7 with two dice is 6/36 = 1/6, because there are six ways to make 7 (1+6, 2+5, 3+4, 4+3, 5+2, 6+1) out of 36 equally likely outcomes. The probability of not rolling a 7 is then 1 - 1/6 = 5/6. Computing the probability of not rolling a 7 directly would require counting the 30 non-seven outcomes, which is more work than subtracting.

Worked Example 7 (At least one): What is the probability of rolling at least one six in four rolls of a fair die?
- The complement is "no sixes in four rolls."
- P(no six on one roll) = 5/6.
- P(no sixes in four rolls) = (5/6)^4 = 625/1296 ≈ 0.4823.
- P(at least one six) = 1 - 0.4823 ≈ 0.5177.

The example is the classic illustration of the complement rule's power. The direct computation would require considering one six, two sixes, three sixes, and four sixes, which is four separate cases with many orderings each. The complement is a single case  no sixes on any roll  and its probability is the product of the four individual probabilities (5/6 each). The answer of about 51.8% is the famous result that betting on at least one six in four rolls is slightly favorable, which is why it was the subject of gambling analysis in the seventeenth century.

Worked Example 8 (Complement with percentages): A medical test has a 92% chance of correctly detecting a disease when it is present. What is the probability that the test fails to detect the disease when it is present?
- P(detect) = 0.92.
- P(fail to detect) = 1 - 0.92 = 0.08 = 8%.

The medical example shows the complement rule in a practical context. The probability of a false negative  the test says healthy when the person is actually sick  is the complement of the probability of detection. This is an important number in medicine, because false negatives can delay treatment. The complement rule converts a stated sensitivity into the corresponding failure rate, which is often the more relevant number for understanding the test's limitations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misidentifying the sample space or misapplying the complement rule.

• Using theoretical probability when outcomes are not equally likely. The formula P(E) = n(E)/n(S) requires equally likely outcomes. For a biased coin or a deck with marked cards, the formula does not apply, and using it produces the wrong answer.

• Adding probabilities when events are not mutually exclusive. The rule P(A or B) = P(A) + P(B) only applies when A and B cannot occur together. When they can, the sum double-counts the overlap, and the correct rule is P(A or B) = P(A) + P(B) - P(A and B).

• Confusing the complement with the opposite outcome. The complement of "rain" is "no rain," not "sunny," because there are other ways for it not to rain (cloudy, snowy, etc.). The complement is everything not in the event, which is why it is computed as 1 minus the probability of the event.

• Forgetting that the complement rule uses 1, not 100. If probabilities are expressed as percentages, the complement is 100% minus the probability, not 1 minus it. The rule is P(E') = 1 - P(E) in decimal form and 100% - P(E) in percent form; mixing the two produces errors.

• Misidentifying the sample space. The sample space is the set of all possible outcomes, and it must be complete. For two dice, the sample space has 36 outcomes, not 12, because the dice are distinguishable and (1,2) is different from (2,1). An incomplete sample space produces probabilities that do not sum to 1 and violate the range rule.

• Assuming independence when events are dependent. The probability of drawing two hearts without replacement is not (1/4) × (1/4), because the first draw changes the composition of the deck. The second probability must be computed given the first, which is the subject of conditional probability.

• Interpreting a probability as a guarantee. A 70% chance of rain does not mean it will rain 70% of the day, or that it will rain on 70% of days with that forecast, or that it will definitely rain. It means that in similar situations, rain has occurred about 70% of the time. The interpretation of probability is subtle, and overreading a number is a common error.

Every one of these errors disappears if the sample space is identified explicitly before any computation, and if the assumptions behind each formula are checked before it is applied. The discipline of writing down the sample space and the event is the most effective defense against probability errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Every probability satisfies 0 <= P(E) <= 1 (never negative, never greater than 1). The range rule is the first check on any probability, and a value outside [0, 1] indicates an error.

• Theoretical probability assumes equally likely outcomes: P(E) = n(E) / n(S). The formula applies only when the outcomes are equally likely, and it is derived from the sum rule plus that assumption.

• Empirical probability uses observed frequencies from past data: P(E) = (times E occurred) / (total trials). It is the appropriate method when the outcomes are not equally likely or when the structure of the experiment is too complex to enumerate.

• Subjective probability is an informed judgment when neither theory nor data is available. It is useful for decision-making when made carefully, but it is only as good as the judgment behind it.

• The probabilities of all outcomes in the sample space sum to 1. This is the sum rule, and it determines the probability of the last outcome once the others are known, and it allows the computation of event probabilities by summing the outcomes in the event.

• The complement rule P(not E) = 1 - P(E) simplifies many "not" and "at least one" problems. It is most useful when the complement is simpler than the event itself, as in "at least one six in four rolls."

• The Law of Large Numbers says that as the number of trials increases, empirical probability tends to approach theoretical probability. It explains why casinos, insurers, and pollsters can rely on large samples, and why small samples can be misleading.

• The three types of probability answer different questions and apply in different situations. Choosing the right type is the first step in any probability problem, and confusing them is a common source of error.

• The interpretation of a probability is subtle. A probability is not a guarantee, and overreading a number  treating a 70% chance as a certainty, for example  is a common error in reasoning about uncertainty.
`,
  examples: [
    "Rolling an even number on a 6-sided die: P({2, 4, 6}) = 3/6 = 1/2 = 0.5.",
    "Drawing a Queen from a 52-card deck: P(Queen) = 4/52 = 1/13 ≈ 0.077.",
    "If a factory finds 3 defective bulbs out of 200 tested, empirical P(defective) = 3/200 = 0.015 (1.5%).",
    "If P(winning) = 0.18, then P(not winning) = 1 - 0.18 = 0.82.",
    "Probability of drawing a card that is NOT an Ace: 1 - 4/52 = 48/52 = 12/13.",
    "Choosing the right type: rolling a 4 on a fair die is theoretical; a used car's repair probability is empirical (or subjective); a startup's survival is subjective.",
    "Range rule check: a computed probability of 1.25 or -0.1 is impossible and signals an error in the calculation.",
    "Sum rule: if P(1) = 0.1, P(2) = 0.1, P(3) = 0.2, P(4) = 0.2, and P(5) = 0.3, then P(6) = 0.1.",
    "At least one six in four rolls: 1 - (5/6)^4 ≈ 0.5177, a classic complement-rule computation.",
    "Medical test: a 92% detection rate implies an 8% false-negative rate, by the complement rule.",
    "Law of Large Numbers: 7 heads in 10 flips gives an empirical 0.7, but 1,000 flips of a fair coin would be expected to be close to 0.5.",
    "Sample space for two dice has 36 outcomes, not 12, so P(sum = 7) = 6/36 = 1/6.",
    "Mutually exclusive: rolling a 2 and rolling a 3 on one die cannot both happen, so P(2 or 3) = 1/6 + 1/6 = 1/3.",
    "Not mutually exclusive: drawing a heart and drawing a face card overlap at the jack, queen, and king of hearts, so P(heart or face) = 13/52 + 12/52 - 3/52 = 22/52 = 11/26.",
    "Subjective probability example: a project manager estimates a 70% chance the project finishes on time, based on experience with similar projects.",
  ],
};

export default topic;