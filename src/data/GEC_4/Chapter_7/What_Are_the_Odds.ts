// filename: what-are-the-odds.ts

const topic = {
  id: "what-are-the-odds",
  title: "What Are the Odds?",
  summary:
    "Distinguish probability from odds, compute odds in favor and odds against from outcome counts and from probabilities, convert in both directions between odds and probability, compute fair payouts from odds, and avoid the common errors that come from confusing the two concepts.",
  details: `
In everyday speech, people often use "odds" and "probability" interchangeably, but mathematically they are defined differently. Probability compares favorable outcomes to ALL outcomes, whereas odds compare favorable outcomes to UNFAVORABLE outcomes. This distinction is small in definition but large in consequence: a probability of 0.5 corresponds to odds of 1:1, a probability of 0.9 corresponds to odds of 9:1, and a probability of 0.01 corresponds to odds of 1:99. Reading a probability as odds, or odds as a probability, is one of the most common and most consequential errors in everyday reasoning about risk.

The difference matters because odds and probability answer subtly different questions. Probability answers "out of all the possible outcomes, what fraction are favorable?" Odds answer "for every favorable outcome, how many unfavorable outcomes are there?" The two questions are related — each determines the other — but they are not the same, and the numbers they produce can look very different. A 90% chance of rain is a probability; the odds in favor of rain are 9:1. A 1-in-100 chance of a side effect is a probability; the odds against the side effect are 99:1. Both are correct descriptions of the same situation, but they emphasize different aspects of it.

The concept of odds is closely tied to betting, and this is where the everyday use of the word comes from. When a bookmaker offers "5 to 1 odds" on a horse, the bookmaker is saying that a $1 bet will win $5 in profit if the horse wins. The "5" in "5 to 1" is the profit for every "1" staked, which corresponds to odds against winning of 5:1, which corresponds to a probability of 1/6 ≈ 16.7%. The bookmaker's odds are not the same as the probability of winning, but they are related, and the relationship is what the "fair payout" concept formalizes: a fair bet pays out in proportion to the odds against winning, so that the expected value is zero.

The distinction between odds and probability also matters for interpreting risk. A 1 in 100 chance of a bad outcome is a probability; the odds against the outcome are 99:1. A 1 in 1,000 chance is a probability; the odds against are 999:1. The odds-against form emphasizes the number of ways the bad outcome can fail to occur, which is a natural way to think about risk in many contexts. A doctor describing a 1 in 1,000 side effect as "999 to 1 against" is emphasizing that the vast majority of patients do not experience it, which is a different framing from "1 in 1,000" — even though the two describe exactly the same risk.

This topic covers the definition of odds in favor and odds against, the conversion from outcome counts to odds, the conversion from odds to probability and back, the use of odds in fair betting and payouts, the distinction between odds and probability in real-world contexts, and the common errors that arise from confusing the two.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. ODDS IN FAVOR AND ODDS AGAINST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let an event E have probability P(E) and complement probability P(E') = 1 - P(E).

- Odds in Favor of E:
  Odds in favor = P(E) : P(E')  =  (Favorable outcomes) : (Unfavorable outcomes)

- Odds Against E:
  Odds against = P(E') : P(E)  =  (Unfavorable outcomes) : (Favorable outcomes)

The definitions are reciprocal in the sense that the odds in favor of E are the same as the odds against E', and vice versa. This reciprocal relationship is worth remembering because it means that a problem stated in terms of "odds against" can be converted to "odds in favor" by simply swapping the two numbers, and either form can be used to compute the probability.

The phrase "in favor" refers to the event itself being the favorable side, and "against" refers to the event being the unfavorable side. In a betting context, "odds in favor" means the bettor believes the event will happen, and "odds against" means the bettor believes it will not. In a probability context, both are just descriptions of the same underlying probability, and the choice of wording is a matter of emphasis rather than substance.

Always simplify ratios to lowest whole numbers!

The simplification is the same as reducing a fraction: divide both numbers by their greatest common factor. Odds of 12:40 simplify to 3:10, odds of 40:12 simplify to 10:3, and odds of 6:2 simplify to 3:1. Simplified odds are easier to read and to compare, and they are the standard form for a final answer. The simplification is straightforward, but it is worth doing carefully because unsimplified odds can look like different probabilities even when they are not.

The order of the numbers matters. Odds in favor of 3:10 and odds against of 3:10 describe different events (one is the same as odds against of 10:3), and reversing the order changes the meaning. The convention is that the first number corresponds to the side being emphasized — favorable for "in favor," unfavorable for "against" — and the second number corresponds to the opposite side. A quick check: if the event is more likely than not, the odds in favor should have a larger first number; if the event is less likely than not, the odds in favor should have a smaller first number.

Worked Example 1 (Rolling a Die): Find the odds in favor of and against rolling a 5 on a 6-sided die.
- Favorable outcomes: {5} → 1.
- Unfavorable outcomes: {1, 2, 3, 4, 6} → 5.
- Odds in favor of rolling a 5 = 1:5 (read "1 to 5").
- Odds against rolling a 5 = 5:1 (read "5 to 1").

The die example shows the simplest possible odds computation. The event has 1 favorable outcome and 5 unfavorable outcomes, so the odds in favor are 1:5 and the odds against are 5:1. The probability of the event is 1/6 ≈ 16.7%, which is consistent with the odds in favor of 1:5, because 1/(1+5) = 1/6. The example is worth checking with the conversion formula: the probability is the favorable count divided by the total count, which is 1/6, and the conversion back to odds gives 1:5, confirming the relationship.

Worked Example 2 (Drawing a Face Card): There are 12 face cards (J, Q, K of 4 suits) in a 52-card deck, and 40 non-face cards. Find the odds in favor of and against drawing a face card.
- Odds in favor of a face card = 12:40 = 3:10.
- Odds against a face card = 40:12 = 10:3.

The card example shows the odds computation with larger numbers and the simplification step. The odds in favor of 12:40 simplify to 3:10 by dividing both numbers by 4. The probability of a face card is 12/52 = 3/13 ≈ 23.1%, which is consistent with the odds in favor of 3:10, because 3/(3+10) = 3/13. The example is worth studying because it shows the odds and the probability using different fractions — 3:10 versus 3/13 — which look similar but are not the same. This is the most common source of confusion in the topic, and the card example makes it visible.

Worked Example 3 (Drawing a Spade): There are 13 spades and 39 non-spades in a 52-card deck. Find the odds in favor of and against drawing a spade.
- Odds in favor = 13:39 = 1:3.
- Odds against = 39:13 = 3:1.
- P(spade) = 13/52 = 1/4 = 0.25.

The spade example shows a case where the odds and the probability are easy to confuse. The odds in favor of 1:3 and the probability of 1/4 describe the same event, and the two numbers 1/3 and 1/4 are different. The probability is the fraction of the total that is favorable, while the odds are the ratio of favorable to unfavorable. The example is worth studying because the "1:3" odds look like "1 out of 3," but they actually mean "1 favorable for every 3 unfavorable," which is 1 out of 4 total. This is the single most common misreading of odds, and the spade example illustrates it clearly.

Worked Example 4 (Converting from probability): If the probability of an event is 0.75, find the odds in favor and the odds against.
- P(E) = 0.75 = 3/4, so P(E') = 0.25 = 1/4.
- Odds in favor = P(E) : P(E') = 3/4 : 1/4 = 3 : 1.
- Odds against = P(E') : P(E) = 1/4 : 3/4 = 1 : 3.

The example shows the conversion from probability to odds in the simplest case. The probability of 3/4 corresponds to odds in favor of 3:1, because the ratio of the probability to its complement is 3/4 to 1/4, which simplifies to 3:1. The odds against are the reciprocal, 1:3. The check is that the probability recovered from the odds in favor is 3/(3+1) = 3/4, which matches the original probability, confirming the conversion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONVERTING BETWEEN ODDS AND PROBABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If the odds in favor of E are a : b:
  P(E) = a / (a + b)
  P(E') = b / (a + b)

If the odds against E are b : a:
  P(E) = a / (a + b)

The conversion from odds to probability is a simple division: the numerator is the favorable count, and the denominator is the total count (favorable plus unfavorable). The formula is a direct translation of the definition of odds: odds in favor of a:b mean there are a favorable outcomes for every b unfavorable outcomes, so the total number of outcomes is a + b, and the probability is a/(a + b).

The conversion from probability to odds is the reverse: write the probability as a fraction, and the odds in favor are the numerator to the difference between the denominator and the numerator. Equivalently, the odds in favor are P(E) : (1 − P(E)), which is the probability to its complement. The conversion is useful when a problem gives a probability and asks for odds, or when a problem gives odds and asks for a probability, and the two conversions should be practiced until they are automatic.

The most important thing to remember is the direction of the conversion. The denominator of the probability formula is a + b, the sum of the favorable and unfavorable counts, not just the favorable count. A common error is to compute a/b instead of a/(a + b), which gives the odds ratio rather than the probability. The ratio a/b is the odds, and the probability is a/(a + b). Confusing the two produces an answer that is systematically too large (since b < a + b), and the error can be substantial when a and b are close.

Worked Example 5 (Odds to probability): If the odds in favor of a team winning are 3:2, what is the probability they win?
- P(win) = 3 / (3 + 2) = 3/5 = 0.60 (60%).

The example shows the odds-to-probability conversion in the simplest case. The odds in favor are 3:2, so the favorable count is 3 and the unfavorable count is 2, giving a total of 5. The probability is 3/5 = 0.60, which is greater than 0.5, consistent with the odds being in favor. The check is to convert back: a probability of 0.60 gives odds in favor of 0.60 : 0.40 = 3 : 2, as required.

Worked Example 6 (Odds against to probability): If the odds against a horse winning are 7:2, what is the probability the horse wins?
- "Odds against 7:2" means 7 unfavorable to 2 favorable.
- P(win) = 2 / (7 + 2) = 2/9 ≈ 22.2%.

The example shows the odds-against conversion, which is the form most often used in betting. The phrase "odds against 7:2" means the unfavorable count is 7 and the favorable count is 2, so the probability of winning is the favorable count divided by the total, which is 2/9 ≈ 22.2%. The key step is to identify the direction: "against" means the first number is unfavorable and the second is favorable, so the favorable count is the second number. Reversing the direction produces 7/9 ≈ 77.8%, which is the probability of losing, not winning.

Worked Example 7 (Probability to odds): If the probability of rain is 30% (0.30), find the odds in favor of rain.
- P(rain) = 3/10, P(no rain) = 7/10.
- Odds in favor = 3:7.

The example shows the probability-to-odds conversion with a decimal probability. The probability of 0.30 is written as the fraction 3/10, and the complement is 7/10. The odds in favor are the ratio of the probability to its complement, which is 3:7. The check is to convert back: odds in favor of 3:7 give a probability of 3/(3+7) = 3/10 = 0.30, as required. The example also shows that a probability below 0.5 produces odds in favor with a smaller first number (3:7), which is consistent with the event being less likely than not.

Worked Example 8 (Fractional probability to odds): If the probability of an event is 5/8, find the odds in favor and the odds against.
- P(E) = 5/8, so P(E') = 3/8.
- Odds in favor = 5:3.
- Odds against = 3:5.

The example shows the conversion with a fractional probability that is not in simplest form as a ratio. The probability of 5/8 means there are 5 favorable outcomes for every 8 total, so there are 3 unfavorable outcomes. The odds in favor are 5:3, and the odds against are 3:5. The check is to convert back: odds in favor of 5:3 give a probability of 5/(5+3) = 5/8, as required.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ODDS AND FAIR PAYOUTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In fair betting, payout odds match the odds against winning. If odds against winning are b : a, a fair bet of $a wins a profit of $b (plus your $a stake back). For example, at 5:1 odds against, a $10 bet wins $50 in profit (receiving $60 total).

The fair-payout concept connects the odds of an event to the money that should change hands on a bet. The idea is that a bet is fair if the expected value is zero: the amount won times the probability of winning should equal the amount lost times the probability of losing. If the odds against winning are b:a, the probability of winning is a/(a + b) and the probability of losing is b/(a + b), and the fair payout is b for every a staked, because b × a/(a + b) = a × b/(a + b). The two sides of the expected-value equation are equal, so the bet is fair.

The payout convention is worth memorizing: at b:1 odds against, a $1 bet wins $b in profit, and the bettor receives $b + $1 total (the profit plus the original stake). The odds are stated as "against," so the first number is the profit and the second number is the stake. At 5:1 odds against, a $1 bet wins $5 in profit, and the bettor receives $6 total. At 2:1 odds against, a $1 bet wins $2 in profit, and the bettor receives $3 total. At 1:1 odds against, a $1 bet wins $1 in profit, and the bettor receives $2 total — an even-money bet.

The fairness of the payout is a mathematical statement about expected value, not a statement about whether the bet will actually win. A fair bet can win or lose on any given play; the fairness is a property of the average over many plays. A bettor who consistently takes fair bets will neither gain nor lose on average, while a bettor who takes unfavorable bets will lose on average and a bettor who takes favorable bets will gain on average. The odds are the mechanism by which the fairness is determined, and understanding them is the key to evaluating any bet.

Worked Example 9 (Fair payout): A bet offers 7:2 odds against winning. What is a fair profit on a $20 bet, and what is the total payout if the bet wins?
- Odds against are 7:2, so the profit per unit staked is 7/2 = 3.5.
- Fair profit on $20: $20 × 3.5 = $70.
- Total payout: $70 + $20 = $90.

The example shows the fair-payout calculation in the general case where the odds are not 1:1 or 5:1. The odds against of 7:2 mean the profit is 7/2 times the stake, so a $20 stake wins $70 in profit, and the total received is $90. The example is worth studying because it shows how to handle odds that are not integers: the profit is the first number divided by the second number, times the stake.

Worked Example 10 (Expected value of a bet): A bet offers 5:1 odds against winning. What is the probability of winning, and what is the expected value of a $10 bet?
- P(win) = 1/(5 + 1) = 1/6.
- P(lose) = 5/6.
- Profit if win: $50. Loss if lose: $10.
- E = (1/6)(50) + (5/6)(−10) = 50/6 − 50/6 = 0.
- The bet is fair.

The example shows the expected-value calculation that justifies the fair-payout rule. The probability of winning is 1/6 and the probability of losing is 5/6. The profit if win is $50, and the loss if lose is $10. The expected value is (1/6)(50) + (5/6)(−10) = 0, which confirms that the bet is fair. The example also shows the connection between odds and expected value: the fair payout is exactly the payout that makes the expected value zero, which is why the payout rule works.

Worked Example 11 (Unfair bet): A bet offers 3:1 odds against winning on an event with probability 1/2. What is the expected value of a $10 bet?
- P(win) = 1/2, P(lose) = 1/2.
- Profit if win: $30. Loss if lose: $10.
- E = (1/2)(30) + (1/2)(−10) = 15 − 5 = $10.
- The bet has a positive expected value for the bettor, because the odds (3:1) are more favorable than the probability (1/2, which corresponds to 1:1 odds).

The example shows a bet that is not fair, and it shows how to detect unfairness. The probability of winning is 1/2, but the odds against winning are 3:1, which corresponds to a probability of 1/4 for a fair bet. The payout is more generous than the probability justifies, so the bettor has a positive expected value of $10 per $10 bet. The example is worth studying because it shows the direction of unfairness: a bet is favorable to the bettor when the payout odds are higher than the fair odds, and unfavorable when the payout odds are lower.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ODDS IN EVERYDAY CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The distinction between odds and probability is not just a mathematical nicety; it matters in everyday reasoning about risk, health, and finance. A medical study might report that a treatment reduces the risk of an adverse event from 2% to 1%, which is a probability statement. The same result could be reported as "the odds of the event are halved," which is an odds statement. The two statements are both true, but they emphasize different things: the probability statement describes the absolute risk, and the odds statement describes the relative change.

The relative-versus-absolute distinction is one of the most important applications of odds and probability. A 50% reduction in odds sounds dramatic, but if the original probability was 2%, the new probability is about 1%, which is a 1 percentage point reduction in absolute risk. The odds have halved, but the probability has changed by only 1 point. Both descriptions are correct, but they lead to very different intuitions, and the choice between them can significantly affect how a risk is perceived. The ability to convert between odds and probability is therefore a form of risk literacy, not just a mathematical exercise.

A similar issue arises with diagnostic tests and screening programs. A test that has a 95% detection rate for a disease does not mean that a person who tests positive has a 95% chance of having the disease; that depends on the prevalence of the disease, and the two probabilities can be very different. The detection rate is a conditional probability (the probability of a positive test given the disease), and the probability of the disease given a positive test is a different conditional probability, related to the first by the odds form of Bayes' theorem. The odds form is particularly convenient for this kind of updating: the prior odds of the disease are multiplied by the likelihood ratio of the test to give the posterior odds, which can then be converted back to a probability. The conversion between odds and probability is therefore not an isolated skill but a tool that is used in the most important applications of probability to medicine and public health.

Worked Example 12 (Absolute versus relative risk): A treatment reduces the probability of an adverse event from 4% to 2%. What is the reduction in absolute risk, the reduction in relative risk, and the reduction in odds?
- Absolute risk reduction: 4% − 2% = 2 percentage points.
- Relative risk reduction: (4% − 2%) / 4% = 50%.
- Odds before: 4/96 ≈ 0.0417. Odds after: 2/98 ≈ 0.0204. Odds ratio: 0.0204 / 0.0417 ≈ 0.49, a 51% reduction in odds.
- All three are correct, but they describe the change in different ways.

The example shows the difference between the three common ways of describing a risk reduction. The absolute risk reduction is the simplest and most intuitive: the probability falls from 4% to 2%, a drop of 2 percentage points. The relative risk reduction is the more dramatic-sounding number: the probability is halved, a 50% reduction. The odds ratio is close to the relative risk reduction in this case, but not identical, because odds ratios and risk ratios are different measures. All three numbers describe the same change, but they emphasize different aspects of it, and reading a study requires knowing which is being reported.

Worked Example 13 (Odds form of Bayes' theorem): A disease has a prevalence of 1 in 1,000. A test detects the disease 99% of the time (sensitivity) and has a 5% false positive rate. If a person tests positive, what is the probability they have the disease?
- Prior odds of disease: 1:999 (from the prevalence).
- Likelihood ratio: sensitivity / false positive rate = 0.99 / 0.05 = 19.8.
- Posterior odds: 1:999 × 19.8 = 19.8:999 ≈ 1:50.5.
- Posterior probability: 1/(1 + 50.5) ≈ 0.019, about 1.9%.
- Despite the positive test, the probability of disease is only about 2%, because the disease is rare.

The example shows the odds form of Bayes' theorem, which is one of the most powerful applications of odds. The prior odds of the disease are 1:999, because the prevalence is 1 in 1,000. The likelihood ratio is the ratio of the true positive rate to the false positive rate, which is 0.99 / 0.05 = 19.8. Multiplying the prior odds by the likelihood ratio gives the posterior odds of about 1:50.5, which corresponds to a probability of about 1.9%. The result is surprising to many people: a positive test on a 99%-sensitive test still leaves the probability of disease below 2%, because the disease is so rare that false positives outnumber true positives. The example shows why the odds form is so useful for this kind of reasoning, and why the distinction between odds and probability is not just academic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from confusing odds with probability or from reversing the direction of the odds.

• Reading odds as probability. Odds of 1:3 do not mean a probability of 1/3; they mean 1 favorable for every 3 unfavorable, which is a probability of 1/4. The spade example illustrates this clearly, and it is the most common error in the topic.

• Computing a/b instead of a/(a + b) when converting odds to probability. The denominator of the probability is the sum of the favorable and unfavorable counts, not just the favorable count. Using a/b gives the odds ratio, which is larger than the probability.

• Confusing odds in favor with odds against. The two are reciprocals, and reversing the direction produces a probability that is the complement of the correct one. Reading "odds against 7:2" as "odds in favor 7:2" gives a probability of 7/9 instead of 2/9.

• Forgetting to simplify the odds. Odds of 12:40 should be simplified to 3:10. Unsimplified odds are not wrong, but they are harder to read and to compare, and they can obscure the relationship to the probability.

• Using the wrong denominator in the fair-payout calculation. The fair payout at b:a odds against is b for every a staked, so a $10 bet at 5:1 wins $50, not $60. The $10 stake is returned, but it is not profit.

• Confusing the profit with the total payout. At 5:1 odds against, a $10 bet wins $50 in profit and receives $60 total. The "odds" refer to the profit, not the total, and confusing the two overstates the payout.

• Treating odds as probabilities in expected-value calculations. The expected value formula uses probabilities, not odds. Converting the odds to probability first is usually the cleaner approach, and it avoids the errors that come from mixing the two.

• Assuming that odds and probability must both be between 0 and 1. Probability is between 0 and 1, but odds can be any positive ratio, including ratios with numbers greater than 1. Odds of 5:1 are perfectly valid, and treating them as a probability greater than 1 is a category error.

Every one of these errors disappears if the definitions are applied carefully, the direction of the odds is identified explicitly, and the conversion formula is written out before substituting. The discipline of writing "odds in favor = favorable : unfavorable" before computing is the most effective defense against these errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Odds in favor = Favorable : Unfavorable; Odds against = Unfavorable : Favorable. The two are reciprocals, and reversing the direction produces a probability that is the complement of the correct one.

• If odds in favor are a : b, then P(E) = a / (a + b). The denominator is the sum of the favorable and unfavorable counts, not just the favorable count. The most common error is to use a/b instead of a/(a + b).

• Always check whether a problem gives "odds in favor" or "odds against" before converting to probability. The phrase "odds against 7:2" means 7 unfavorable to 2 favorable, so the probability of the event is 2/9, not 7/9.

• The probability-to-odds conversion is P(E) : (1 − P(E)), which is the probability to its complement. A probability of 3/4 gives odds in favor of 3:1, and a probability of 0.30 gives odds in favor of 3:7.

• Fair payout odds match the odds against winning. At b:a odds against, a fair bet of $a wins a profit of $b, and the bettor receives $b + $a total. At 5:1 odds against, a $10 bet wins $50 in profit and receives $60 total.

• The fair-payout rule is a consequence of expected value. The payout that makes the expected value zero is the payout that matches the odds against winning, which is why the rule works.

• Odds can be any positive ratio, not just a number between 0 and 1. Odds of 5:1 or 99:1 are perfectly valid, and treating them as probabilities is a category error.

• The distinction between odds and probability matters in everyday reasoning about risk. A 50% reduction in odds is not the same as a 50% reduction in probability, and a positive test on a 99%-sensitive test does not imply a 99% probability of disease.

• The odds form of Bayes' theorem is a powerful tool for updating probabilities with evidence. Prior odds × likelihood ratio = posterior odds, and the posterior odds can be converted back to a probability.

• Odds and probability are two descriptions of the same underlying uncertainty. Each is correct, and each emphasizes a different aspect of the situation. Fluency in converting between them is a form of risk literacy, not just a mathematical skill.
`,
  examples: [
    "Drawing a Spade (13 Spades, 39 non-Spades): odds in favor are 13:39 = 1:3.",
    "Odds against drawing a Spade are 39:13 = 3:1.",
    "If odds in favor of an event are 4:5, its probability is 4 / (4 + 5) = 4/9.",
    "If odds against an event are 9:1, its probability is 1 / (9 + 1) = 1/10 = 10%.",
    "If P(E) = 0.75 = 3/4, then odds in favor of E are 3:1.",
    "Rolling a 5 on a die: odds in favor 1:5, odds against 5:1, probability 1/6.",
    "Drawing a face card: odds in favor 12:40 = 3:10, probability 12/52 = 3/13.",
    "Odds in favor 3:2 correspond to P = 3/5 = 0.60.",
    "Odds against 7:2 correspond to P = 2/9 ≈ 0.222.",
    "P(rain) = 0.30 corresponds to odds in favor 3:7.",
    "P(E) = 5/8 corresponds to odds in favor 5:3 and odds against 3:5.",
    "Fair profit at 7:2 odds against on a $20 bet is $70, with a total payout of $90.",
    "Expected value at 5:1 odds against on a $10 bet: (1/6)(50) + (5/6)(−10) = 0, so the bet is fair.",
    "Unfair bet: 3:1 odds against on a p = 0.5 event gives E = (1/2)(30) + (1/2)(−10) = $10.",
    "Absolute vs. relative risk: a risk falling from 4% to 2% is a 2-point absolute reduction, a 50% relative reduction, and about a 51% odds reduction.",
    "Bayes via odds: prevalence 1:999, likelihood ratio 19.8, posterior odds 1:50.5, posterior probability ≈ 1.9%.",
    "Misreading odds: 1:3 odds in favor is a probability of 1/4, not 1/3.",
    "Profit vs. payout: 5:1 odds against on a $10 bet wins $50 in profit and returns $60 total.",
    "Odds greater than 1 are valid: 99:1 odds against a rare event is perfectly normal.",
    "Reciprocal relation: odds in favor of E are the same as odds against E', and vice versa.",
  ],
};

export default topic;