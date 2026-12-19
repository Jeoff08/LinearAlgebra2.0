// filename: the-binomial-distribution.ts

const topic = {
  id: "the-binomial-distribution",
  title: "The Binomial Distribution",
  summary:
    "Identify binomial experiments using the BINS criteria, compute exact probabilities with the binomial probability formula, find means and standard deviations, use the complement method for 'at least one' questions, and apply the distribution to coin flips, quality control, free throws, and guessing on tests.",
  details: `
Many real-world experiments consist of repeating the same yes/no trial multiple times — like flipping a coin 10 times, testing 20 light bulbs for defects, or guessing on 5 multiple-choice questions. The binomial distribution models the number of "successes" in such trials. It is one of the most important probability distributions in all of statistics, because a remarkable number of practical processes reduce to a sequence of independent yes/no trials: a manufacturing line produces a defective or non-defective item; a medical treatment succeeds or fails for each patient; a voter supports or opposes a candidate; a free-throw shooter makes or misses each shot. Whenever a process can be described this way, the binomial distribution gives exact probabilities for the number of successes.

The binomial distribution is the natural bridge between the simple probability rules and the more complex machinery of inferential statistics. It uses the multiplication rule to compute the probability of any specific sequence of successes and failures, and it uses the combination formula to count how many such sequences there are. The result is a single formula that contains both the probability rules and the counting rules, and understanding how the formula is assembled from those pieces is the best way to understand the distribution itself.

The four conditions for a binomial experiment are usually summarized by the acronym BINS: Binary outcomes, Independent trials, a fixed Number of trials, and the Same probability on every trial. The conditions are not decorative; each one is required for the formula to be correct. If the trials are not independent (for example, drawing cards without replacement), the formula does not apply, and a different distribution (the hypergeometric) is needed. If the probability changes from trial to trial (for example, drawing from a deck without replacement), the same probability condition fails. Checking the conditions before using the formula is therefore an essential part of the analysis, not an optional preliminary.

The mean and standard deviation of a binomial distribution have simple closed forms. The mean is np, which says that the expected number of successes is the number of trials times the probability of success on each trial. The standard deviation is sqrt(np(1p)), which measures how far the actual number of successes typically falls from the mean. These two numbers summarize the entire distribution — one describes its center and the other describes its spread — and they are used constantly in statistics, quality control, and decision-making.

This topic covers the four BINS conditions and how to check them, the binomial probability formula and its derivation from the multiplication and combination rules, the computation of exact probabilities for specific numbers of successes, the mean and standard deviation and their interpretation, "at least" and "at most" questions and the complement method, and a set of common errors that produce wrong probabilities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CONDITIONS FOR A BINOMIAL EXPERIMENT (BINS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An experiment is binomial if it satisfies all four BINS criteria:
- B (Binary): Each trial has only two outcomes: "success" or "failure."
- I (Independent): Trials do not affect each other.
- N (Number of trials fixed): There is a fixed number of trials, n.
- S (Same probability): The probability of success, p, stays constant on every trial (and failure probability is q = 1 - p).

The BINS criteria are the gatekeepers of the binomial formula. If all four hold, the formula applies and gives exact probabilities. If any one fails, the formula does not apply, and using it anyway produces an answer that looks reasonable but is wrong. Checking the conditions is therefore the first step in every binomial problem, and the check is usually quick once the habit is established.

• B — Binary. The requirement of two outcomes is not as restrictive as it sounds, because many multi-outcome situations can be reduced to two by grouping. A die roll has six outcomes, but the event "roll a six" versus "do not roll a six" is binary, and the binomial distribution can model the number of sixes in a fixed number of rolls. A medical treatment might have several outcomes (cure, improvement, no change, adverse reaction), but if the question is "did the patient recover?", the outcome is binary. The key is that the question being asked must have a yes/no answer on each trial.

• I — Independent. Independence means that the outcome of one trial does not affect the outcome of any other. Coin flips and die rolls are independent because the coin and die have no memory. Drawing cards without replacement is not independent, because removing a card changes the composition of the deck for the next draw. The independence condition is the one most often violated in practice, and it is the one that most often requires a different method when it fails.

• N — Fixed number of trials. The number of trials must be decided in advance and must not depend on the outcomes. A basketball player who shoots until she misses does not have a fixed number of trials, so the number of successes is not binomial. A player who shoots exactly 10 times does have a fixed number of trials, so the number of makes is binomial. The fixed-n condition is usually easy to check, and it is the reason the binomial formula has an n in it.

• S — Same probability. The probability of success must be the same on every trial. A fair coin has p = 0.5 on every flip; a die has p = 1/6 for "roll a six" on every roll. If the probability changes — because the deck is being depleted, or because the player is learning, or because the machine is wearing out — the condition fails, and the simple binomial formula does not apply.

Worked Example 1 (Checking BINS): For each situation, decide whether it is binomial, and identify which condition fails if it is not.
- Flipping a fair coin 10 times and counting heads: binomial. Binary (heads/tails), independent (coin has no memory), fixed n = 10, same p = 0.5.
- Drawing 5 cards without replacement and counting aces: not binomial. The trials are not independent (the deck changes) and the probability changes on each draw.
- Asking 20 randomly selected voters whether they support a candidate: binomial (approximately). Binary (support/not), independent (random selection), fixed n = 20, same p if the population is large relative to the sample.
- Rolling a die until you get a 6: not binomial. There is no fixed number of trials; the experiment ends when the first 6 appears (this is a geometric distribution).

The example shows that the BINS check is a matter of identifying which conditions hold and which fail. The first two situations are clean cases in each direction. The third is approximately binomial, which is common in survey sampling when the population is large. The fourth fails the fixed-n condition, which is the most commonly missed failure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE BINOMIAL PROBABILITY FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The probability of getting exactly x successes in n independent trials is:

  P(X = x) = nCx × p^x × (1 - p)^(n - x)

Where:
- n = number of trials
- x = number of successes (0, 1, 2, ..., n)
- p = probability of success on one trial
- 1 - p = q = probability of failure on one trial
- nCx = number of ways to choose which x trials are successes

The formula is worth understanding as a product of three factors, because each factor answers a different question. The factor nCx is the number of ways to choose which of the n trials are the successes; it comes from the combination formula and accounts for the fact that the successes can occur in any positions. The factor p^x is the probability of x successes in a specific set of positions, by the multiplication rule for independent events. The factor (1  p)^(n  x) is the probability of the remaining n  x failures in a specific set of positions, again by the multiplication rule. The product of the three factors is the total probability of exactly x successes, because the nCx specific arrangements are mutually exclusive and their probabilities add.

The derivation makes the formula less mysterious. A specific sequence of successes and failures — for example, S S F S F — has probability p × p × (1p) × p × (1p) = p^3 (1p)^2, because the trials are independent and the probabilities multiply. Every sequence with exactly 3 successes and 2 failures has the same probability, p^3 (1p)^2, because the order of the factors does not affect the product. There are nCx such sequences, so the probability of exactly 3 successes in 5 trials is nCx × p^3 (1p)^2. The general formula follows immediately, and it is worth reproducing this argument once by hand to see where each factor comes from.

Worked Example 2 (Coin Flips): A fair coin is flipped 5 times. Find the probability of getting exactly 3 Heads.
- n = 5, x = 3, p = 0.5, 1  p = 0.5.
- nCx = 5C3 = 10.
- P(X = 3) = 10 × (0.5)^3 × (0.5)^2 = 10 × 0.125 × 0.25 = 0.3125 (31.25%).

The example is the standard first illustration of the formula. There are 5C3 = 10 ways to choose which 3 of the 5 flips are heads, and each specific arrangement has probability (0.5)^3 (0.5)^2 = 0.03125. Multiplying gives 10 × 0.03125 = 0.3125, or 31.25%. The result is reasonable: 3 heads is a typical result for 5 flips, so the probability should be substantial but not overwhelming, and 31.25% fits.

Worked Example 3 (Multiple-Choice Guessing): A quiz has 4 multiple-choice questions, each with 5 options (1 correct). If you guess randomly on all 4, what is the probability of getting at least 3 correct?
- n = 4, p = 1/5 = 0.20, 1  p = 0.80.
- P(X = 3) = 4C3 × (0.2)^3 × (0.8)^1 = 4 × 0.008 × 0.8 = 0.0256.
- P(X = 4) = 4C4 × (0.2)^4 × (0.8)^0 = 1 × 0.0016 × 1 = 0.0016.
- P(X >= 3) = 0.0256 + 0.0016 = 0.0272 (2.72%).

The example shows how to handle "at least" questions by summing the relevant individual probabilities. The event "at least 3 correct" includes exactly 3 and exactly 4, which are mutually exclusive, so their probabilities add. The result of 2.72% is quite small, which makes sense: guessing correctly on a 5-option question is unlikely, and getting 3 or more correct out of 4 by guessing is even more unlikely. The example also shows that "at least" problems in the binomial context usually require summing a few probabilities, which is a straightforward extension of the formula.

Worked Example 4 (Quality Control): A manufacturing process produces items with a 10% defect rate. If 5 items are inspected, what is the probability that exactly 0 are defective?
- n = 5, x = 0, p = 0.10, 1  p = 0.90.
- P(X = 0) = 5C0 × (0.1)^0 × (0.9)^5 = 1 × 1 × 0.59049 = 0.59049.

The quality-control example shows the boundary case x = 0. The formula handles it correctly: 5C0 = 1, (0.1)^0 = 1, and (0.9)^5 = 0.59049, so the probability that none of the 5 items is defective is about 59%. The interpretation is intuitive: if 10% of items are defective, the chance that 5 randomly chosen items are all good is about 0.9^5, which is about 59%. The example also illustrates the complement method: the probability of at least 1 defective is 1  0.59049 = 0.40951, about 41%.

Worked Example 5 (A boundary case at x = n): If 70% of seeds germinate, what is the probability that all 3 seeds in a sample germinate?
- n = 3, x = 3, p = 0.70, 1  p = 0.30.
- P(X = 3) = 3C3 × (0.7)^3 × (0.3)^0 = 1 × 0.343 × 1 = 0.343.

The example shows the other boundary case, x = n. The formula gives 3C3 = 1 and (0.3)^0 = 1, so the probability reduces to (0.7)^3 = 0.343. The interpretation is direct: if each seed germinates with probability 0.70 and the seeds are independent, the probability that all three germinate is 0.70 × 0.70 × 0.70 = 0.343. The boundary cases are worth checking because they confirm that the formula reduces to the simple multiplication rule when the number of successes is all or nothing.

Worked Example 6 (A full distribution): A fair coin is flipped 4 times. Compute the full probability distribution for the number of heads.
- P(X = 0) = 4C0 (0.5)^0 (0.5)^4 = 1 × 1 × 0.0625 = 0.0625.
- P(X = 1) = 4C1 (0.5)^1 (0.5)^3 = 4 × 0.5 × 0.125 = 0.25.
- P(X = 2) = 4C2 (0.5)^2 (0.5)^2 = 6 × 0.25 × 0.25 = 0.375.
- P(X = 3) = 4C3 (0.5)^3 (0.5)^1 = 4 × 0.125 × 0.5 = 0.25.
- P(X = 4) = 4C4 (0.5)^4 (0.5)^0 = 1 × 0.0625 × 1 = 0.0625.
- Sum: 0.0625 + 0.25 + 0.375 + 0.25 + 0.0625 = 1.0000.

The full distribution is worth computing once because it shows the characteristic shape of the binomial distribution: a symmetric, bell-like pattern with the peak at the mean. For n = 4 and p = 0.5, the mean is np = 2, and the distribution is symmetric around 2, with the probabilities 0.0625, 0.25, 0.375, 0.25, 0.0625. The distribution sums to 1, as it must, and the probabilities for x and n  x are equal (P(X = 0) = P(X = 4), P(X = 1) = P(X = 3)), reflecting the symmetry of the fair coin.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. MEAN AND STANDARD DEVIATION OF A BINOMIAL DISTRIBUTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a binomial random variable X with parameters n and p:
- Mean (Expected number of successes): mu = n × p
- Variance: sigma^2 = n × p × (1 - p)
- Standard Deviation: sigma = sqrt(n × p × (1 - p))

The mean np has a direct interpretation: if each trial has probability p of success and there are n independent trials, the expected number of successes is the sum of the expected successes on each trial, which is np. This follows from the linearity of expected value, and it is the simplest of the three formulas. The mean is the center of the distribution, the value around which the number of successes tends to cluster.

The standard deviation sqrt(np(1p)) measures the spread. It is largest when p = 0.5, because that is when the outcomes are most uncertain, and it is smallest when p is close to 0 or 1, because that is when the outcome is nearly determined. The formula is worth understanding as a measure of how far the observed number of successes typically falls from the mean: about 68% of the time, the observed number falls within one standard deviation of the mean, and about 95% of the time within two standard deviations, by the empirical rule for bell-shaped distributions.

Worked Example 7 (Free Throws): A free-throw shooter makes 80% of her shots (p = 0.80) and shoots n = 50 times.
- Mean: mu = 50 × 0.80 = 40 makes.
- Standard Deviation: sigma = sqrt(50 × 0.80 × 0.20) = sqrt(8) ≈ 2.83 makes.
- Interpretation: She expects to make about 40 shots, and the typical deviation from 40 is about 2.83 makes.

The example is the standard application of the mean and standard deviation formulas. The interpretation is what makes the numbers useful: the player expects about 40 makes, and on any given night she is likely to make somewhere between about 37 and 43 (one standard deviation each way). The standard deviation of 2.83 is small relative to the mean of 40, which reflects the fact that 50 shots is a large enough sample that the proportion of makes will typically be close to 0.80.

Worked Example 8 (Coin Flips): A fair coin is flipped 100 times. Find the mean and standard deviation of the number of heads.
- Mean: mu = 100 × 0.5 = 50.
- Standard Deviation: sigma = sqrt(100 × 0.5 × 0.5) = sqrt(25) = 5.
- Interpretation: The expected number of heads is 50, and the typical deviation is about 5.

The coin example shows the same formulas in a symmetric case. The mean of 50 is intuitive: a fair coin should produce heads about half the time, so 50 heads out of 100 flips is the expected result. The standard deviation of 5 tells you that a result of 55 heads is one standard deviation above the mean, which is quite normal, while a result of 70 heads is four standard deviations above the mean, which would be extremely unusual and would suggest the coin is not fair.

Worked Example 9 (Defect Rate): A process has a 2% defect rate. If 500 items are produced, find the mean and standard deviation of the number of defects.
- Mean: mu = 500 × 0.02 = 10.
- Standard Deviation: sigma = sqrt(500 × 0.02 × 0.98) = sqrt(9.8) ≈ 3.13.
- Interpretation: The expected number of defects is 10, with a typical deviation of about 3.13.

The example shows the formulas in a small-p case, which is common in quality control. The mean of 10 defects out of 500 is intuitive: 2% of 500 is 10. The standard deviation of about 3.13 tells you that the number of defects typically falls between about 7 and 13, and a result of 20 defects would be more than three standard deviations above the mean — a signal that the process may have shifted.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. "AT LEAST," "AT MOST," AND THE COMPLEMENT METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Many binomial questions ask for the probability of "at least" or "at most" a certain number of successes. These questions are answered by summing the individual probabilities, but the sum can often be shortened by the complement method. The two rules are:

  P(X >= k) = P(X = k) + P(X = k+1) + ... + P(X = n)
  P(X >= k) = 1 - P(X <= k-1)   (complement method)
  P(X <= k) = P(X = 0) + P(X = 1) + ... + P(X = k)

The complement method is the key shortcut. "At least k" is the complement of "at most k  1," so the probability of at least k is 1 minus the probability of at most k  1. When k is small (for example, "at least 1"), the complement is a single probability P(X = 0), and the computation is much shorter than summing all the other probabilities.

The most important special case is "at least one," which is the complement of "none":

  P(at least one) = 1 - P(none) = 1 - P(X = 0) = 1 - (1 - p)^n

This formula is used constantly in practice. The probability of at least one defective item, at least one successful treatment, or at least one detection by a redundant sensor is computed by this method.

Worked Example 10 (At least one defective): A process has a 2% defect rate. If 20 items are inspected, what is the probability that at least one is defective?
- P(none defective) = P(X = 0) = 20C0 × (0.02)^0 × (0.98)^20 = 0.98^20 ≈ 0.6676.
- P(at least one) = 1  0.6676 ≈ 0.3324, about 33.2%.

The example shows the complement method for "at least one" in a small-p case. Computing the probability of at least one defective directly would require summing the probabilities for 1 through 20 defects, which is 20 separate calculations. The complement is a single calculation, 0.98^20 ≈ 0.6676, and the answer is 1  0.6676 ≈ 33.2%. The result is larger than many people expect, which is why "at least one" problems are worth studying: with 20 items and a 2% defect rate, the chance of seeing at least one defect is about one in three.

Worked Example 11 (At most k): A fair coin is flipped 10 times. What is the probability of getting at most 2 heads?
- P(X = 0) = 10C0 × (0.5)^0 × (0.5)^10 = 1/1024 ≈ 0.000977.
- P(X = 1) = 10C1 × (0.5)^1 × (0.5)^9 = 10/1024 ≈ 0.009766.
- P(X = 2) = 10C2 × (0.5)^2 × (0.5)^8 = 45/1024 ≈ 0.043945.
- P(X <= 2) = (1 + 10 + 45)/1024 = 56/1024 ≈ 0.0547, about 5.47%.

The example shows a direct sum for "at most" where the complement would be longer. The event "at most 2 heads" includes 0, 1, and 2 heads, and each probability is computed and added. The result of about 5.47% is small, which makes sense: with a fair coin, getting 2 or fewer heads in 10 flips is unusual, and the probability is correspondingly low. The example also shows that for "at most" with small k, the direct sum is usually faster than the complement.

Worked Example 12 (A range): In 8 free throws with p = 0.8, what is the probability of between 5 and 7 makes (inclusive)?
- P(X = 5) = 8C5 × (0.8)^5 × (0.2)^3 = 56 × 0.32768 × 0.008 ≈ 0.1468.
- P(X = 6) = 8C6 × (0.8)^6 × (0.2)^2 = 28 × 0.262144 × 0.04 ≈ 0.2936.
- P(X = 7) = 8C7 × (0.8)^7 × (0.2)^1 = 8 × 0.2097152 × 0.2 ≈ 0.3355.
- P(5 <= X <= 7) ≈ 0.1468 + 0.2936 + 0.3355 = 0.7759, about 77.6%.

The example shows a range calculation, which requires summing the probabilities for 5, 6, and 7 makes. The result of about 77.6% is sensible: with p = 0.8 and n = 8, the shooter expects about 6.4 makes, so the range 5 to 7 captures the central part of the distribution. The example also shows that range calculations can involve several terms, and that the complement method is only a shortcut when the range is a tail of the distribution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE SHAPE OF THE BINOMIAL DISTRIBUTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The binomial distribution has a characteristic shape that depends on n and p, and understanding the shape is useful for interpreting the probabilities and for checking whether a computed answer is reasonable.

• When p = 0.5, the distribution is symmetric around the mean np = n/2. The probabilities for x and n  x are equal, and the distribution looks like a bell curve.

• When p < 0.5, the distribution is skewed to the right, with the peak below the midpoint and a longer tail on the right. Small numbers of successes are more likely than large numbers.

• When p > 0.5, the distribution is skewed to the left, with the peak above the midpoint and a longer tail on the left. Large numbers of successes are more likely than small numbers.

• As n grows, the distribution becomes more bell-shaped and more concentrated around the mean, by the central limit theorem. The standard deviation grows like sqrt(n), which is slower than the mean, so the relative spread shrinks as n grows.

These shape facts are useful for sanity-checking computed probabilities. If p = 0.9 and n = 10, the most likely number of successes is 9, not 1, and the probability of 0 successes should be tiny. If a computed probability violates this expectation, an error has likely been made. The shape also matters for interpretation: a binomial distribution with a small p and a large n has a long right tail, which means that rare but large numbers of successes can occur with non-negligible probability, and that is exactly the scenario in quality control and epidemiology.

Worked Example 13 (Shape check): A process has p = 0.05 defect rate and n = 100 items. What is the most likely number of defects, and what is the approximate shape of the distribution?
- Mean: np = 100 × 0.05 = 5.
- The most likely number of defects is around 5 (the mode is close to np).
- The distribution is skewed to the right, with a long tail toward larger numbers of defects.
- A result of 15 defects would be far in the right tail, and would be a signal that the process has changed.

The example shows how the shape of the distribution informs interpretation. With p = 0.05 and n = 100, the expected number of defects is 5, and the distribution is skewed right, meaning that small numbers of defects are common and large numbers are rare but possible. A quality-control engineer who sees 15 defects should recognize that this is far in the tail of the expected distribution, and should investigate whether the process has shifted. The shape of the distribution is what makes such judgments possible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the formula or from forgetting to check the BINS conditions.

• Using the binomial formula when the trials are not independent. The formula assumes independence. For drawing without replacement, the trials are dependent, and the hypergeometric distribution is required instead.

• Forgetting the nCx factor. The factor nCx counts the number of ways to arrange the successes, and omitting it undercounts the probability by that factor. The formula is nCx × p^x × (1p)^(nx), not just p^x × (1p)^(nx).

• Using the wrong exponent. The factor p^x uses the number of successes, and the factor (1p)^(nx) uses the number of failures. Swapping them produces a probability for the wrong event.

• Forgetting to convert the probability to a decimal. A probability of 20% is p = 0.20, not p = 20. Using 20 in the formula produces an answer that is astronomically wrong.

• Computing "at least" by subtracting from the wrong probability. "At least k" is 1 minus "at most k  1," not 1 minus "at least k" or 1 minus P(X = k). The complement is the key, and identifying it correctly is essential.

• Confusing the mean and the mode. The mean is np, and it is the expected number of successes over many repetitions. The most likely number of successes (the mode) is near np but not always equal to it, especially when np is not an integer.

• Forgetting that the probabilities in a distribution sum to 1. A computed distribution that does not sum to 1 contains an error, and the sum is a useful check on the individual probabilities.

• Using the standard deviation as a probability. The standard deviation is a measure of spread, not a probability. It can be greater than 1, and treating it as a probability is a category error.

Every one of these errors disappears if the BINS conditions are checked first, the formula is written out before substituting, and the computed probabilities are checked for consistency (non-negative, summing to 1, in the expected range).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Check BINS: Binary outcomes, Independent trials, fixed N, Same probability p. If any of the four conditions fails, the binomial formula does not apply.

• Binomial formula: P(X = x) = nCx · p^x · (1 - p)^(n - x). The three factors are the number of arrangements (nCx), the probability of the successes (p^x), and the probability of the failures ((1p)^(nx)).

• Mean is mu = np, and standard deviation is sigma = sqrt(np(1 - p)). The mean is the center of the distribution, and the standard deviation is its spread.

• For "at least" or "at most" questions, sum the individual probabilities or use the complement 1 - P(X = 0). The complement method is especially useful for "at least one" problems.

• The distribution is symmetric when p = 0.5, skewed right when p < 0.5, and skewed left when p > 0.5. As n grows, the distribution becomes more bell-shaped and more concentrated around the mean.

• The binomial distribution is the bridge between the basic probability rules and inferential statistics. It uses the multiplication rule and the combination formula, and it is the foundation of quality control, survey sampling, and hypothesis testing for proportions.

• Exact probabilities for specific numbers of successes are computed by the formula, and ranges are computed by summing. The sum of the entire distribution is 1, which is a useful check.

• The mean and standard deviation summarize the distribution in two numbers. The mean describes where the distribution is centered, and the standard deviation describes how spread out it is.

• The binomial distribution is one of the most important and most widely used distributions in all of statistics. It is the natural model for any sequence of independent yes/no trials, and it is the starting point for the central limit theorem's application to proportions.
`,
  examples: [
    "Flipping 4 fair coins, P(exactly 2 Heads) = 4C2 × (0.5)^2 × (0.5)^2 = 6 × 0.0625 = 0.375.",
    "With p = 0.10 defect rate in n = 5 items, P(0 defective) = 5C0 × (0.1)^0 × (0.9)^5 = 0.59049.",
    "Mean number of sixes when rolling a die 60 times: mu = 60 × (1/6) = 10.",
    "Standard deviation for n = 100 coin flips (p = 0.5): sqrt(100 × 0.5 × 0.5) = sqrt(25) = 5.",
    "If 70% of seeds germinate, in 3 seeds P(all 3 germinate) = 3C3 × (0.7)^3 × (0.3)^0 = 0.343.",
    "5 coin flips, exactly 3 heads: 5C3 × (0.5)^5 = 10 × 0.03125 = 0.3125.",
    "4-question quiz with 5 options, at least 3 correct: 0.0256 + 0.0016 = 0.0272.",
    "Full distribution for 4 coin flips: 0.0625, 0.25, 0.375, 0.25, 0.0625 (sum = 1).",
    "Free-throw shooter at 80% on 50 shots: mu = 40, sigma = sqrt(8) ≈ 2.83.",
    "100 coin flips: mu = 50, sigma = 5; 55 heads is one standard deviation above the mean.",
    "Defect rate 2% with 500 items: mu = 10, sigma = sqrt(9.8) ≈ 3.13.",
    "At least one defective in 20 items at 2%: 1  0.98^20 ≈ 0.3324.",
    "At most 2 heads in 10 coin flips: (1 + 10 + 45)/1024 ≈ 0.0547.",
    "Between 5 and 7 makes in 8 free throws at p = 0.8: ≈ 0.1468 + 0.2936 + 0.3355 ≈ 0.7759.",
    "Shape check: p = 0.05 and n = 100 gives mu = 5, right-skewed, with 15 defects far in the tail.",
    "10% defect rate with 5 items: P(at least 1 defective) = 1  0.9^5 ≈ 0.40951.",
    "Loaded die: P(roll a 6) = 0.5 in 6 rolls; P(exactly 3 sixes) = 6C3 × (0.5)^3 × (0.5)^3 = 20 × 0.015625 = 0.3125.",
    "BINS failure: drawing cards without replacement is not binomial because the trials are dependent and p changes.",
  ],
};

export default topic;