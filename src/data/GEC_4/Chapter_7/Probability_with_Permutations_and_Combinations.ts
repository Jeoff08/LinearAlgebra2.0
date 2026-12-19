// filename: probability-with-permutations-and-combinations.ts

const topic = {
  id: "probability-with-permutations-and-combinations",
  title: "Probability with Permutations and Combinations",
  summary:
    "Compute exact probabilities for large sample spaces such as lotteries, card hands, and committee selections by counting favorable and total outcomes with nPr and nCr, maintain consistency between the numerator and denominator, and use the complement method for 'at least one' problems.",
  details: `
When a sample space has thousands or millions of equally likely outcomes, listing them is impossible. Instead, we use permutations (nPr) or combinations (nCr) to count both the favorable outcomes n(E) and the total outcomes n(S), then divide:

  P(E) = n(E) / n(S)

This is the meeting point of the two great ideas in this part of the course: the counting formulas from permutations and combinations, and the probability rules from basic probability and conditional probability. The counting formulas answer "how many?" and the probability rules answer "how likely?"  and when they are combined, they answer the questions that matter most in practice: What is the probability of being dealt a flush? What is the chance of winning the lottery? What is the probability that a random committee has a particular composition? What is the chance that a quality-control sample contains a defective item? These are questions that cannot be answered by listing outcomes, because the sample spaces are astronomically large, but they can be answered exactly by counting with combinations and permutations.

The central insight is that every probability of this kind is a ratio of two counts. The denominator n(S) counts all the equally likely outcomes in the sample space  every possible 5-card hand, every possible lottery ticket, every possible committee. The numerator n(E) counts the outcomes that satisfy the condition of interest  every hand that is a flush, every ticket that wins, every committee that meets the requirement. The probability is the fraction of outcomes that satisfy the condition, and it is exact because both counts are exact.

The most important discipline in the topic is consistency between the numerator and the denominator. If the denominator counts unordered groups  using combinations  then the numerator must also count unordered groups. If the denominator counts ordered sequences  using permutations  then the numerator must also count ordered sequences. Mixing the two produces a probability that is wrong by a factor of r!, and it is the single most common error in this topic. The consistency rule sounds simple, but it requires care, because many problems naturally describe the favorable event in a way that suggests one counting method and the sample space in a way that suggests the other.

The complement method is the second essential technique. Problems that ask for the probability of "at least one" are usually much easier to solve by computing the probability of "none" and subtracting from 1. The reason is that "at least one" is a union of several cases  one, two, three, ...  while "none" is a single case. The complement method converts a multi-case counting problem into a single-case counting problem, which is exactly what combinations are good at.

This topic covers the combination-based probability formula and its application to committees, card hands, lotteries, and quality control; the permutation-based probability formula and its application to PINs, passwords, and seating arrangements; the consistency rule for matching the numerator and denominator; the complement method for "at least one" problems; and a set of common errors that produce wrong probabilities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PROBABILITY USING COMBINATIONS (ORDER DOES NOT MATTER)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Most selection problems (card hands, lotteries, committees, defective item sampling) use combinations. The reason is that in each of these situations, the outcome is a set rather than a sequence: a 5-card hand is the same hand regardless of the order the cards were dealt, a lottery ticket is the same ticket regardless of the order the numbers were drawn, and a committee is the same committee regardless of the order the members were chosen. In all of these cases, the sample space is the set of unordered groups, and the count is a combination.

The general procedure is the same in every case:
1. Identify the sample space and count its size with a combination: n(S) = nCr.
2. Identify the event and count its size with combinations (possibly a product of combinations for multi-group selections): n(E).
3. Divide: P(E) = n(E) / n(S).

The procedure is mechanical, but the identification of n(S) and n(E) requires judgment, and the most common error is to count them with different methods. The consistency rule  both counts must be unordered if either is unordered  is the discipline that keeps the calculation correct.

Worked Example 1 (Committee Selection): A club has 7 women and 5 men (12 total). A 3-person committee is chosen at random. What is the probability that all 3 are women?
- Total ways to choose 3 from 12: n(S) = 12C3 = 220.
- Ways to choose 3 women from 7: n(E) = 7C3 = 35.
- P(all 3 women) = 35 / 220 = 7 / 44 ≈ 0.159 (15.9%).

The example is the simplest combination-based probability. The sample space is all 3-person committees from 12 people, counted with 12C3 = 220. The event is all 3-person committees from the 7 women, counted with 7C3 = 35. The ratio 35/220 = 7/44 ≈ 15.9% is the probability that a randomly chosen committee happens to be all women. The check is that the probability is between 0 and 1, which it is, and that the answer is reasonable: all-women committees are a minority of all committees, so the probability should be well below 50%, and 15.9% is.

Worked Example 2 (Mixed Committee): Using the same club (7 women, 5 men), what is the probability a random 3-person committee has 2 women and 1 man?
- n(E) = 7C2 × 5C1 = 21 × 5 = 105.
- n(S) = 12C3 = 220.
- P(2W, 1M) = 105 / 220 = 21 / 44 ≈ 0.477 (47.7%).

The example shows the multi-group counting technique from the combinations topic applied to probability. The favorable event is a 2-woman, 1-man committee, and the number of such committees is the product of the number of ways to choose the women and the number of ways to choose the men: 7C2 × 5C1 = 105. The denominator is the same as before, 12C3 = 220, and the probability is 105/220 = 21/44 ≈ 47.7%. The example also shows that the probabilities of the various compositions must sum to 1: the all-women committees (15.9%), the 2W-1M committees (47.7%), the 1W-2M committees, and the all-men committees together account for 100% of the sample space.

Worked Example 3 (Quality Control): A box of 10 smartphones contains 2 defective phones. If you randomly pick 3 phones, what is the probability that at least 1 is defective?
- Use the complement (0 defective).
- n(S) = 10C3 = 120.
- Ways to pick 3 good phones (from the 8 good ones): 8C3 = 56.
- P(0 defective) = 56 / 120 = 7 / 15.
- P(at least 1 defective) = 1 - 7/15 = 8/15 ≈ 0.533.

The example shows the complement method applied to a quality-control problem. Computing the probability of at least 1 defective directly would require counting the cases of exactly 1 defective, exactly 2 defective, and exactly 3 defective, which is three separate counts. The complement  0 defective  is a single count, 8C3 = 56, and the answer is 1 − 56/120 = 64/120 = 8/15 ≈ 53.3%. The complement method is the standard technique for "at least one" problems, and it is usually much faster than the direct method.

Worked Example 4 (Card hand  flush): What is the probability that a random 5-card hand from a 52-card deck is a flush (all five cards of the same suit)?
- n(S) = 52C5 = 2,598,960.
- The number of flushes is 4 suits × 13C5 = 4 × 1,287 = 5,148.
- P(flush) = 5,148 / 2,598,960 ≈ 0.00198, about 0.2%.

The flush example is one of the classic poker probability calculations. The sample space is all 5-card hands, counted with 52C5 = 2,598,960. The favorable event is a flush, which can occur in any of the 4 suits, and for each suit there are 13C5 = 1,287 ways to choose 5 cards. The total number of flushes is therefore 4 × 1,287 = 5,148, and the probability is 5,148/2,598,960 ≈ 0.2%, or about 1 in 508. The example shows the multi-group counting technique applied at scale, and it shows why combinations are the right tool: the sample space is far too large to list, but the count is exact.

Worked Example 5 (Lottery): A state lottery requires choosing 6 numbers from 49. What is the probability of winning with a single ticket?
- n(S) = 49C6 = 13,983,816.
- Only 1 ticket wins: n(E) = 1.
- P(win) = 1 / 13,983,816 ≈ 7.15 × 10^-8.

The lottery example is the canonical illustration of combination-based probability at extreme scale. The sample space is all possible tickets, counted with 49C6 ≈ 14 million. Only one ticket matches the winning numbers, so the probability is about 1 in 14 million  roughly the same as flipping a fair coin 24 times and getting heads every time. The example shows why the combination formula is essential: the sample space is far too large to enumerate, but the counting formula gives the exact size, and the probability follows by division.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROBABILITY USING PERMUTATIONS (ORDER MATTERS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Some probability problems involve ordered outcomes  PINs, passwords, seating arrangements, race finishes  and in these cases the sample space is the set of sequences, counted with permutations. The procedure is the same as for combinations: count the sample space with nPr (or n! for a full arrangement), count the event, and divide.

The key decision is the order test from the permutations topic: does changing the order of the items create a different outcome? For a PIN, yes, so the count is a permutation. For a committee, no, so the count is a combination. The order test determines which formula to use for both the numerator and the denominator, and the consistency rule requires that the same choice be made for both.

Worked Example 6 (PIN Guessing): A 4-digit PIN is formed from digits 0–9 with no repeated digits. What is the probability that a random guess gets it right on the first try?
- n(S) = 10P4 = 10 × 9 × 8 × 7 = 5,040.
- Only 1 PIN is correct: n(E) = 1.
- P(correct) = 1 / 5,040 ≈ 0.000198.

The PIN example shows the permutation-based probability at small scale. The sample space is all 4-digit sequences with no repeats, counted with 10P4 = 5,040. Only one sequence is the correct PIN, so the probability of guessing correctly on the first try is 1/5,040 ≈ 0.02%. The example also illustrates the consistency rule: if the denominator counts sequences (because the order of the digits matters for a PIN), then the numerator must count sequences too, and the single correct PIN is a single sequence. Using combinations in both numerator and denominator would give the same final probability in this case, because both are 1, but in general mixing the two methods produces a wrong factor of r!.

Worked Example 7 (Seating Arrangement): 5 friends (including Alice and Bob) sit randomly in 5 seats in a row. What is the probability Alice sits in Seat 1 and Bob sits in Seat 2?
- n(S) = 5! = 120.
- Fix Alice in Seat 1 and Bob in Seat 2; the remaining 3 friends can sit in 3! = 6 ways.
- P(E) = 6 / 120 = 1 / 20 = 0.05.

The seating example is the standard permutation-based probability. The sample space is all 5! = 120 seatings of the 5 friends. The favorable event is the seating in which Alice is in Seat 1 and Bob in Seat 2; once those two are fixed, the remaining 3 friends can be arranged in 3! = 6 ways, so n(E) = 6. The probability is 6/120 = 1/20 = 5%. The example shows the technique of counting the event by fixing the constrained positions and permuting the rest  a technique that is used constantly in seating and ordering problems.

Worked Example 8 (Race with fixed positions): 8 runners finish a race in random order. What is the probability that Alice finishes 1st, Bob finishes 2nd, and Carol finishes 3rd?
- n(S) = 8! = 40,320.
- Fix Alice, Bob, and Carol in the first three positions; the remaining 5 runners can finish in 5! = 120 ways.
- P(E) = 120 / 40,320 = 1 / 336 ≈ 0.0030.

The race example extends the seating technique. The sample space is all 8! = 40,320 possible finish orders, and the favorable event is the orders in which the three named runners occupy the first three positions in a specific order. Once the three positions are fixed, the remaining 5 runners can be arranged in 5! = 120 ways, so the probability is 120/40,320 = 1/336 ≈ 0.30%. The example also shows the connection to permutations of subsets: the count of ways to choose and arrange the first three finishers is 8P3 = 336, which is the reciprocal of the probability, because the specific order is one of the 336 possible orders of the first three.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE CONSISTENCY RULE: MATCHING NUMERATOR AND DENOMINATOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The single most important discipline in this topic is consistency between the numerator and the denominator. The rule is simple: if the denominator counts unordered groups, the numerator must count unordered groups; if the denominator counts ordered sequences, the numerator must count ordered sequences. Mixing the two produces a probability that is wrong by a factor of r!, and it is the single most common error in the topic.

The reason the rule matters is that probability is a ratio, and the ratio is only meaningful if the two counts are measuring the same kind of thing. A ratio of combinations to permutations, or permutations to combinations, is a ratio of two different units  like dividing a distance in miles by a time in hours and calling the result a distance. The consistency rule ensures that the units match, so that the ratio is a genuine fraction of the sample space.

The rule can be enforced by a simple procedure: choose the counting method for the denominator first, then use the same method for the numerator. If the problem naturally describes the favorable event in terms of a different method  for example, if the denominator is a combination but the event is described as an ordered sequence  convert one of them to match the other before dividing. The conversion is always a multiplication or division by r!, and the final probability is the same either way as long as the two counts are consistent.

Worked Example 9 (Consistency in practice): A 5-card hand is dealt from a 52-card deck. What is the probability that the hand is the ace, king, queen, jack, and ten of spades, in that order?
- If the denominator counts unordered hands (52C5 = 2,598,960), the numerator must count unordered hands that match the description. But the description specifies an order, so the unordered count is 1 (the single set of those five specific cards).
- P = 1 / 52C5 = 1 / 2,598,960.
- Alternatively, if the denominator counts ordered deals (52P5 = 311,875,200), the numerator must count ordered deals matching the description. There is exactly 1 such ordered deal.
- P = 1 / 52P5 = 1 / 311,875,200.
- The two results differ by a factor of 5! = 120, which is the number of orderings of the same five cards. But wait  these describe different events. The first event is "the hand is those five cards, in any order"; the second event is "the hand is those five cards, in that specific order". The probabilities are different because the events are different.

The example is subtle and worth studying closely. The first probability (1/2,598,960) is the probability that the unordered hand consists of those five specific cards. The second probability (1/311,875,200) is the probability that the ordered deal produces those five specific cards in that specific order. The second event is a subset of the first, so its probability is smaller by a factor of 5! = 120  the number of orderings of the five cards. Both computations are correct for their respective events, and the difference between them is not an error but a difference in the events being measured. The example shows why the consistency rule is really a statement about the event, not just about the arithmetic: the numerator and denominator must count outcomes in a way that is consistent with the event whose probability is being computed.

Worked Example 10 (A mixed-method error): A student computes the probability of being dealt a 5-card flush as 13C5 / 52P5. What is wrong with this computation?
- The denominator counts ordered deals (52P5), while the numerator counts unordered flushes (13C5).
- The units do not match, so the ratio is not a probability.
- The correct computation, using combinations for both, is 13C5 / 52C5 ≈ 0.000495.
- Alternatively, using permutations for both, the numerator would be 13P5 and the denominator 52P5, giving the same probability.

The example shows the mixed-method error in its most common form. The student used a combination for the numerator because the flush is naturally described as a set of 5 cards, but used a permutation for the denominator because the cards are dealt in some order. The resulting ratio is not the probability of a flush; it is smaller than the correct answer by a factor of 5! = 120, because the numerator counts each flush once while the denominator counts each deal 5! times. The correction is to use the same method for both, which restores the correct probability.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE COMPLEMENT METHOD FOR "AT LEAST ONE" PROBLEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problems that ask for the probability of "at least one" are usually much easier to solve with the complement method: compute the probability of "none" and subtract from 1. The reason is that "at least one" is a union of several cases  one, two, three, ...  while "none" is a single case. The complement method converts a multi-case counting problem into a single-case counting problem, which is exactly what combinations are good at.

The method is:
1. Count the total outcomes: n(S).
2. Count the outcomes with none of the event: n(none).
3. P(at least one) = 1 − n(none)/n(S).

The counting in step 2 uses combinations whenever the outcomes are unordered selections. The technique is the same as in the combinations topic, and the only difference is that the counts are now used as numerators and denominators in a probability.

Worked Example 11 (Quality control  already shown): The complement of "at least one defective" is "no defective", and the probability is 1 − 8C3/10C3 = 1 − 56/120 = 8/15 ≈ 53.3%.

The quality-control example is the standard illustration. The direct count of "at least one defective" would require counting the cases of exactly 1, exactly 2, and exactly 3 defective phones, which is three separate combination calculations. The complement is a single combination calculation, 8C3, and the subtraction gives the answer. The example shows why the complement method is preferred for "at least one" problems: it is faster and less error-prone.

Worked Example 12 (Card hand  at least one ace): What is the probability that a random 5-card hand contains at least one ace?
- n(S) = 52C5 = 2,598,960.
- Hands with no aces: 48C5 = 1,712,304.
- P(at least one ace) = 1 − 1,712,304/2,598,960 ≈ 1 − 0.6588 ≈ 0.3412, about 34.1%.

The card example is a classic application of the complement method. Computing the probability of at least one ace directly would require counting hands with exactly 1, exactly 2, exactly 3, and exactly 4 aces, which is four separate calculations. The complement  hands with no aces  is a single combination, 48C5, and the answer is 1 − 48C5/52C5 ≈ 34.1%. The example shows the complement method at the scale of a full deck, where the sample space is nearly 2.6 million hands and the direct count would be impractical.

Worked Example 13 (Committee with a constraint): A club has 7 women and 5 men. A 3-person committee is chosen at random. What is the probability the committee has at least one man?
- n(S) = 12C3 = 220.
- Committees with no men (all women): 7C3 = 35.
- P(at least one man) = 1 − 35/220 = 185/220 = 37/44 ≈ 0.841, about 84.1%.

The committee example shows the complement method applied to a mixed-group selection. The complement of "at least one man" is "no men", which means the all-women committees. There are 7C3 = 35 of them, so the probability of at least one man is 1 − 35/220 = 185/220 = 37/44 ≈ 84.1%. The example also shows that the complement of "at least one man" is not "at least one woman"  the two events are not complements of each other, because both can occur simultaneously. The complement is specifically "no men", which is a distinct event.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from mixing counting methods or from misidentifying the event.

• Using a combination in the numerator and a permutation in the denominator, or vice versa. This is the most common error in the topic, and it produces a probability that is wrong by a factor of r!. The fix is to choose the counting method for the denominator first and use the same method for the numerator.

• Forgetting that the two counts must describe the same kind of outcome. If the denominator counts all possible 5-card hands, the numerator must count the favorable 5-card hands; if the denominator counts all possible ordered deals, the numerator must count the favorable ordered deals. The two counts must be in the same units.

• Using the wrong count for a multi-group event. The number of committees with 2 women and 1 man is 7C2 × 5C1, not 7C2 + 5C1. The choices from different groups are combined by multiplication, not addition.

• Forgetting the complement for "at least one" problems. Computing "at least one" directly is usually much harder than computing "none" and subtracting. The complement method is almost always the right approach.

• Misidentifying the complement. The complement of "at least one man" is "no men", not "at least one woman". The complement is the event that the condition fails, which is a single, specific case.

• Using the wrong formula for with/without replacement. The combination and permutation formulas assume without replacement. If the problem involves replacement, the count is n^r, and the formulas in this topic do not apply.

• Forgetting to simplify the probability. A probability such as 35/220 should be simplified to 7/44. The simplified form is easier to compare and to interpret, and it is the standard form for a final answer.

• Rounding too early. If the probability is computed as a decimal, rounding in intermediate steps can produce a slightly wrong answer. The exact fraction should be kept until the final step, and the decimal should be rounded only for interpretation.

Every one of these errors disappears if the problem is analyzed carefully before any computation: identify the event, identify the sample space, choose the counting method, apply it consistently to both, and simplify the result.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Use nCr in both numerator and denominator when order doesn't matter; use nPr when order matters. The order test from the permutations topic determines which method to use, and it must be applied to both the numerator and the denominator.

• Consistency is crucial: if the denominator counts unordered groups (nCr), the numerator must also count unordered groups! Mixing the two produces a probability that is wrong by a factor of r!, and it is the most common error in the topic.

• For "at least one" probabilities, compute 1 - P(none) using combinations. The complement method converts a multi-case counting problem into a single-case counting problem, which is faster and less error-prone.

• The sample space is the set of all equally likely outcomes, and its size is the denominator of the probability. The event is the subset of outcomes that satisfy the condition, and its size is the numerator.

• Multi-group events are counted by multiplying the combinations from each group. The number of committees with a particular composition is the product of the combinations for each group.

• The complement of "at least one X" is "no X", not "at least one of something else". The complement is the event that the condition fails, which is a single, specific case.

• The combination and permutation formulas assume without replacement. If the problem involves replacement, the count is n^r, and a different method is required.

• Exact probabilities are computed with exact counts, and the result should be kept as a fraction until the final step. Rounding is for interpretation, not for computation.

• Probability with permutations and combinations is the tool for answering questions about large sample spaces that cannot be listed. It is the practical payoff of the counting formulas, and it is the foundation of poker probabilities, lottery odds, quality-control sampling, and random selection in committees and games.

• The discipline of identifying the event, identifying the sample space, choosing the counting method, and applying it consistently is what separates a correct probability from a plausible-looking wrong one. The arithmetic is simple; the modeling is where the skill lies.
`,
  examples: [
    "Probability of drawing 2 Aces from a 52-card deck (without replacement): 4C2 / 52C2 = 6 / 1,326 = 1 / 221.",
    "Probability of winning a 6/49 lottery with one ticket: 1 / 49C6 = 1 / 13,983,816.",
    "Choosing 2 red and 1 blue marble from 4 red and 3 blue: (4C2 × 3C1) / 7C3 = (6 × 3) / 35 = 18 / 35.",
    "Probability of a 5-card hand being all Hearts: 13C5 / 52C5 = 1,287 / 2,598,960 ≈ 0.000495.",
    "4 runners finish in random order; probability Alice is 1st and Bob is 2nd: 2! / 4! = 2 / 24 = 1 / 12.",
    "Committee of 3 from 7 women and 5 men, all women: 7C3 / 12C3 = 35 / 220 = 7 / 44 ≈ 0.159.",
    "Committee of 3 from 7 women and 5 men, 2 women and 1 man: (7C2 × 5C1) / 12C3 = 105 / 220 = 21 / 44 ≈ 0.477.",
    "Quality control: 2 defective in 10, pick 3, at least 1 defective: 1 − 8C3/10C3 = 1 − 56/120 = 8/15 ≈ 0.533.",
    "4-digit PIN from 0–9 with no repeats, probability of guessing correctly: 1 / 10P4 = 1 / 5,040 ≈ 0.000198.",
    "5 friends in a row, Alice in Seat 1 and Bob in Seat 2: 3! / 5! = 6 / 120 = 1 / 20 = 0.05.",
    "8 runners, Alice 1st, Bob 2nd, Carol 3rd: 5! / 8! = 120 / 40,320 = 1 / 336 ≈ 0.0030.",
    "5-card flush probability: 4 × 13C5 / 52C5 = 5,148 / 2,598,960 ≈ 0.00198.",
    "5-card hand with at least one ace: 1 − 48C5/52C5 ≈ 1 − 0.6588 ≈ 0.3412.",
    "Committee of 3 from 7 women and 5 men, at least one man: 1 − 7C3/12C3 = 1 − 35/220 = 37/44 ≈ 0.841.",
    "Royal flush probability: 4 / 52C5 = 4 / 2,598,960 ≈ 1 in 649,740.",
    "Mixed-method error: 13C5 / 52P5 is wrong by a factor of 5!; the correct combination probability is 13C5 / 52C5.",
    "Deck consistency: probability that an unordered hand is a specific 5-card set is 1/52C5; probability of the same set in a specific order is 1/52P5, smaller by 5!.",
    "At least one six in four rolls: 1 − (5/6)^4 ≈ 0.5177, a complement-method probability without combinations.",
  ],
};

export default topic;