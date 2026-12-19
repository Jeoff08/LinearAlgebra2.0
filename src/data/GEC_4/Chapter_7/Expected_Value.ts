// filename: expected-value.ts

const topic = {
  id: "expected-value",
  title: "Expected Value",
  summary:
    "Calculate the expected value of a discrete random variable as a probability-weighted average, evaluate games of chance and lotteries using expected net gain, apply expected value to insurance and business decisions, distinguish expected value from the outcome of any single trial, and identify fair games and the common errors that make expected-value reasoning unreliable.",
  details: `
Expected value (E(X) or mu) is the long-run average outcome of a random experiment if it were repeated many times. It is a weighted average where each possible value is weighted by its probability. This is one of the most powerful and most misunderstood ideas in probability. It is powerful because it converts a whole probability distribution  a list of outcomes and their probabilities  into a single number that summarizes the distribution. It is misunderstood because that single number is not a prediction of any particular outcome. The expected value of a die roll is 3.5, but you will never roll a 3.5. The expected value of a lottery ticket is negative, but someone still wins. The expected value of an insurance policy is negative for the buyer, but the buyer may still be glad to have it. Understanding what expected value does and does not tell you is the entire art of using it correctly.

The concept is the foundation of decision-making under uncertainty, and it appears wherever risk and reward must be weighed. Casinos use it to set the house edge. Insurers use it to set premiums. Investors use it to evaluate portfolios. Businesses use it to decide whether to launch a product, drill a well, or settle a lawsuit. Engineers use it in reliability analysis, and statisticians use it as the basis of estimation and hypothesis testing. The formula is simple  multiply each outcome by its probability and add  but the interpretation is subtle, and the subtlety is where most errors occur.

The central interpretive point is that expected value is a long-run average, not a single-trial prediction. If you play a game with an expected net gain of -$1, you will not lose exactly $1 on each play; you will win some plays and lose others, but over many plays the average loss per play will approach $1. This is the Law of Large Numbers applied to expected value: the average of many independent repetitions converges to the expected value. The convergence is the reason expected value is useful for decisions that are repeated many times (insurance, casino games, portfolio investing) and less useful for decisions that are made once (a single lottery ticket, a single bet on a horse race).

The second interpretive point is that expected value is a summary of the distribution, not the whole distribution. Two games can have the same expected value but very different risk profiles: one might pay a small amount almost every time, and the other might pay a large amount rarely and nothing most of the time. Expected value alone does not distinguish between these, and a decision-maker who cares about risk  as most people do  needs more than expected value. The variance, the range of outcomes, and the worst-case loss all matter, and the expected value is only the first piece of the picture.

This topic covers the expected value formula and its interpretation, the computation of expected net gain in games of chance and lotteries, the evaluation of insurance policies and business decisions, the distinction between expected value and single-trial outcomes, the concept of a fair game, and the common errors that make expected-value reasoning unreliable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE EXPECTED VALUE FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If a random variable X can take values x1, x2, ..., xk with probabilities P(x1), P(x2), ..., P(xk):

  E(X) = x1·P(x1) + x2·P(x2) + ... + xk·P(xk) = sum of [ x · P(x) ]

The formula is a weighted average, and the weights are the probabilities. Each outcome contributes to the expected value in proportion to how likely it is. An outcome that happens half the time contributes half its value, on average, to the long-run result; an outcome that happens once in a thousand tries contributes one-thousandth of its value. The sum of these contributions is the long-run average outcome per trial.

The requirement that the probabilities sum to 1 is what makes the formula a weighted average rather than just a sum. If the probabilities summed to something other than 1, the result would not be an average of the outcomes; it would be a scaled sum with no meaningful interpretation. The rule that the probabilities of all outcomes in the sample space sum to 1 is therefore essential to the expected value formula, and a probability distribution that does not satisfy it is not a valid distribution.

Note: The expected value does NOT have to be one of the possible outcomes (for example, the expected value of a single die roll is 3.5, even though you can never roll 3.5!).

The observation that the expected value need not be an achievable outcome is the most important thing to understand about the concept. The expected value is a property of the distribution, not of any single outcome. A die roll can be 1, 2, 3, 4, 5, or 6, and the expected value of 3.5 describes the center of that distribution  the value around which the outcomes cluster in the long run. The fact that 3.5 is not a possible outcome does not make it meaningless; it makes it a summary, like an average height that need not equal any particular person's height.

Worked Example 1 (Rolling a die): Find the expected value of a single roll of a fair six-sided die.
- E(X) = 1(1/6) + 2(1/6) + 3(1/6) + 4(1/6) + 5(1/6) + 6(1/6).
- E(X) = (1 + 2 + 3 + 4 + 5 + 6) / 6 = 21/6 = 3.5.

The die example is the standard introduction to expected value. Each outcome has probability 1/6, so the expected value is the sum of the outcomes divided by 6, which is 3.5. The result is intuitive: the die is symmetric around 3.5, so the long-run average should be 3.5. The check is to notice that if you rolled the die many times, the average of the rolls would approach 3.5, with the deviations above and below canceling out.

Worked Example 2 (A non-symmetric distribution): A random variable takes the value 1 with probability 0.5, the value 2 with probability 0.3, and the value 10 with probability 0.2. Find the expected value.
- E(X) = 1(0.5) + 2(0.3) + 10(0.2).
- E(X) = 0.5 + 0.6 + 2.0 = 3.1.

The example shows that the expected value can be pulled away from the center of the distribution by a rare but large outcome. The values 1 and 2 are the most common, but the value 10 with probability 0.2 contributes 2.0 to the expected value  more than either of the other outcomes  and pulls the average up to 3.1. This is the same mechanism that makes lottery tickets have positive expected gross value but negative expected net value: the rare jackpot contributes a lot to the expected gross value, but the ticket cost is paid every time.

Worked Example 3 (Expected value with net gain): A coin game pays $10 for heads and $0 for tails, and costs $6 to play. Find the expected net gain.
- Gross expected value: 10(0.5) + 0(0.5) = $5.00.
- Net expected value: $5.00 - $6.00 = -$1.00.
- On average, the player loses $1.00 per play.

The example shows the crucial step of subtracting the cost to play. The gross expected value of $5.00 is the average payout, but the player pays $6.00 for the privilege of playing, so the net expected value is -$1.00. The distinction between gross and net is the source of most confusion in evaluating games: a game with a high average payout can still be a losing proposition if the cost is higher. Always subtract the cost.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EXPECTED VALUE IN GAMES AND LOTTERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When evaluating a game or raffle, always use NET GAIN (Winnings minus Cost of Ticket) or subtract the ticket cost at the end. A game is called a FAIR GAME if E(Net Gain) = $0.

The concept of a fair game is the benchmark against which all games of chance are judged. A fair game is one in which the expected net gain is zero  neither the player nor the house has an advantage. In practice, almost no casino game is fair; the house takes a small edge on every bet, and that edge, multiplied over many bets, is how casinos make money. The house edge is the negative of the player's expected net gain, expressed as a percentage of the wager. A game with an expected net gain of -$0.05 per $1 bet has a house edge of 5%.

The computation of expected net gain requires listing all possible outcomes, their net values, and their probabilities. The net value of each outcome is the amount the player receives minus the cost of playing. The probabilities must sum to 1, and they must account for all outcomes, including the losing outcomes. The losing outcomes are often the ones that dominate the expected value, because they are the most common, and omitting them or underestimating their probability produces an overestimate of the expected value.

Worked Example 4 (Charity Raffle): A raffle sells 1,000 tickets at $5 each. There is one $2,000 grand prize and two $500 second prizes. Find the expected net value of buying one ticket.
- Grand prize net gain: $2,000 - $5 = +$1,995  (probability 1/1000).
- Second prize net gain: $500 - $5 = +$495    (probability 2/1000).
- Losing ticket net gain: -$5                 (probability 997/1000).

E(Net Gain) = 1995(1/1000) + 495(2/1000) + (-5)(997/1000)
            = (1995 + 990 - 4985) / 1000
            = -2000 / 1000 = -$2.00.

On average, each ticket loses $2.00 (which goes to the charity!).

The raffle example is the standard illustration of expected net gain. The computation has three outcomes  grand prize, second prize, and losing ticket  each with a net gain and a probability. The grand prize contributes +$1.995, the second prizes contribute +$0.99, and the losing tickets contribute -$4.985. The sum is -$2.00, which means the average ticket loses $2.00. The loss goes to the charity, which is the point of a charity raffle: the buyer is donating to the charity while getting a small chance at a prize. The expected value is negative for the buyer, but the buyer may still consider the purchase worthwhile because of the charitable purpose.

Worked Example 5 (Casino game  roulette): In American roulette, a player bets $1 on red. There are 18 red slots, 18 black slots, and 2 green slots (0 and 00), for a total of 38 slots. A winning bet pays $1 (the player gets the original $1 back plus $1). Find the expected net gain.
- Win: net gain +$1, probability 18/38.
- Lose: net gain -$1, probability 20/38.
- E(Net Gain) = 1(18/38) + (-1)(20/38) = (18 - 20)/38 = -2/38 ≈ -$0.0526.
- The house edge is about 5.26%.

The roulette example shows the house edge in a real casino game. The player wins $1 with probability 18/38 and loses $1 with probability 20/38, so the expected net gain is -$0.0526 per dollar bet. The house edge of 5.26% is the average profit the casino makes on every dollar wagered. Over many bets, the player's average loss per bet approaches $0.0526, which is why casinos are profitable and why no betting system can overcome the edge in the long run.

Worked Example 6 (Lottery): A lottery ticket costs $2 and offers a 1-in-10,000,000 chance of winning $10,000,000. What is the expected net gain?
- Win: net gain $10,000,000 - $2 = $9,999,998, probability 1/10,000,000.
- Lose: net gain -$2, probability 9,999,999/10,000,000.
- E(Net Gain) ≈ 9,999,998/10,000,000 - 2(9,999,999/10,000,000).
- E(Net Gain) ≈ 1.00 - 2.00 = -$1.00.
- The player loses about $1.00 per ticket on average, which is 50% of the ticket price.

The lottery example shows the extreme house edge of a large-jackpot lottery. The jackpot is enormous, but the probability of winning is so small that the expected gross value is only about $1.00, which is less than the $2.00 ticket price. The player loses about 50% of the ticket price on average, which is why lotteries are often described as a tax on people who are bad at math. The example also illustrates the point that a large prize does not make a game favorable: the prize must be large enough relative to its probability to offset the cost of the ticket.

Worked Example 7 (Fair game design): A charity wants to design a raffle that is fair, meaning the expected net gain for the buyer is $0. It will sell 1,000 tickets at $5 each and offer one grand prize. What should the grand prize be?
- Total revenue from ticket sales: 1,000 × $5 = $5,000.
- For the game to be fair, the expected payout must equal the expected cost, so the grand prize must equal the total revenue.
- Grand prize = $5,000.
- Check: E(Net) = 5000(1/1000) + (-5)(999/1000) = 5 - 4.995 = $0.005 ≈ $0.

The fair-game design example shows how expected value is used to set prizes. For the raffle to be fair, the prize must equal the total revenue from ticket sales, which is $5,000. In practice, charities set prizes lower than this, so the raffle raises money. The example also shows the relationship between expected value and the prize structure: the expected value is determined by the total payout divided by the number of tickets, minus the ticket price.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. EXPECTED VALUE IN INSURANCE AND BUSINESS DECISIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Insurance companies set premiums above expected payouts to cover expenses and earn a profit.

Insurance is a business built on expected value. The insurer collects premiums from many policyholders, pays out claims to the few who suffer losses, and keeps the difference as profit. The premium is set above the expected payout so that the insurer's expected value is positive. For the policyholder, the expected value is negative  the premium is higher than the expected claim  but the policy still serves a purpose: it converts a small probability of a large loss into a certain small cost. The policyholder is paying for the reduction of risk, not for a positive expected return, and that is a rational trade for most people.

The buyer's expected value in an insurance policy is the expected benefit minus the premium. The expected benefit is the probability of the loss multiplied by the size of the loss. If the probability is small and the loss is large, the expected benefit may be much smaller than the premium, and the buyer's expected value is negative. This is not a flaw in the insurance; it is the nature of insurance as a risk-transfer product. The buyer is paying the insurer to bear the risk, and the insurer charges a premium that covers the expected loss plus a margin for expenses and profit.

Worked Example 8 (Extended Warranty): A $200 extended warranty on a laptop covers a $1,200 repair. If there is a 10% (0.10) chance the laptop needs that repair during the warranty period, what is the expected net value to the buyer?
- Repair needed (prob 0.10): net value = $1,200 - $200 = +$1,000.
- No repair needed (prob 0.90): net value = -$200.
- E(Buyer) = 1000(0.10) + (-200)(0.90) = 100 - 180 = -$80.
- On average, the buyer loses $80 (and the warranty seller expects to profit $80 per policy).

The warranty example is the standard illustration of insurance economics. The buyer's expected value is -$80, which means the warranty seller's expected profit is +$80 per policy. The buyer pays $200 for a policy that has an expected benefit of only $120 (0.10 × $1,200). The warranty is still valuable to a buyer who cannot afford a $1,200 repair, because it converts a possible large loss into a certain small cost. But a buyer who can afford the repair is paying $80 on average for the protection, and that is a real cost.

Worked Example 9 (Business decision under uncertainty): A company is considering a project that will cost $500,000. There is a 30% chance the project succeeds and earns $2,000,000 in profit, and a 70% chance it fails and earns $0. Should the company proceed?
- Expected profit if successful: $2,000,000 - $500,000 = $1,500,000, probability 0.30.
- Expected profit if failed: $0 - $500,000 = -$500,000, probability 0.70.
- E(Profit) = 0.30 × $1,500,000 + 0.70 × (-$500,000) = $450,000 - $350,000 = $100,000.
- The expected profit is positive, so the project is favorable on expected-value grounds.

The business example shows how expected value is used in capital budgeting and project evaluation. The project has a positive expected profit of $100,000, so it is worth pursuing on average. But the decision is not automatic: the company must consider whether it can absorb the $500,000 loss if the project fails, whether the probability estimates are reliable, and whether the risk profile of the project fits the company's strategy. Expected value is the first criterion, not the only one.

Worked Example 10 (Comparing two investments): Investment A has a 60% chance of gaining $50 and a 40% chance of losing $30. Investment B has a 100% chance of gaining $15. Which has the higher expected value?
- E(A) = 50(0.60) + (-30)(0.40) = 30 - 12 = $18.
- E(B) = 15(1.00) = $15.
- Investment A has the higher expected value ($18 versus $15), but it also carries risk of loss.

The comparison shows the limits of expected value as a decision criterion. Investment A has a higher expected return, but it can lose money, while Investment B is guaranteed to gain $15. A risk-averse investor might prefer B despite its lower expected value, because the certainty is worth the $3 difference in expected return. The expected value tells you which investment has the higher average return, but it does not tell you which investment is better for a particular investor. Risk tolerance, time horizon, and other factors also matter.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EXPECTED VALUE VERSUS SINGLE-TRIAL OUTCOMES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most common misunderstanding of expected value is to treat it as a prediction of what will happen in a single trial. Expected value is a long-run average, and it describes what happens over many repetitions, not what happens on any one of them. A lottery ticket with an expected net gain of -$1.00 does not mean the buyer will lose exactly $1.00; the buyer will almost certainly lose the full $2.00 (the most likely outcome) and will occasionally win a large prize. The expected value is an average of these outcomes over many trials, not a description of any single trial.

The Law of Large Numbers is what makes the long-run interpretation precise. As the number of trials grows, the average of the outcomes approaches the expected value. The convergence is not exact for any finite number of trials, but the fluctuations shrink as the number of trials grows, and the probability that the average is close to the expected value increases. This is why expected value is useful for decisions that are repeated many times (insurance, casino games, portfolio investing) and less useful for one-time decisions (a single lottery ticket, a single bet).

The distinction between expected value and single-trial outcome has practical consequences for decision-making. A decision with a positive expected value can have a high probability of a bad outcome, and a decision with a negative expected value can have a high probability of a good outcome. The expected value captures the balance, but the distribution captures the risk. A complete decision analysis considers both.

Worked Example 11 (Expected value versus likely outcome): A game pays $100 with probability 0.01 and costs $2 to play. Find the expected net gain and the most likely outcome.
- E(Net Gain) = 100(0.01) + (-2)(0.99) = 1 - 1.98 = -$0.98.
- The most likely outcome is losing $2, with probability 0.99.
- The expected loss is $0.98, less than the $2 loss that happens 99% of the time, because the rare $98 win pulls the average up.

The example illustrates the difference between expected value and the most likely outcome. The most likely outcome is a loss of $2, but the expected loss is only $0.98, because the rare large win pulls the average up. A player who plays once will almost certainly lose $2; a player who plays 10,000 times will lose about $0.98 per play on average. The expected value describes the long-run average, not the single-trial result.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from omitting outcomes, using gross instead of net values, or misinterpreting the result.

• Forgetting to subtract the cost to play. The expected value of the winnings is not the same as the expected net gain. Always subtract the cost to play, or use net values for each outcome.

• Omitting the losing outcomes. The losing outcomes are often the most likely, and they dominate the expected value. A computation that includes only the winning outcomes will overstate the expected value dramatically.

• Using probabilities that do not sum to 1. The probabilities must account for all outcomes and sum to 1. If they do not, the computation is incomplete or the probabilities are wrong.

• Treating expected value as a single-trial prediction. Expected value is a long-run average. A single trial can produce any of the outcomes, and the expected value does not predict which one.

• Ignoring the distribution of outcomes. Two games can have the same expected value but very different risk profiles. A complete analysis considers the range of outcomes and the probability of loss, not just the expected value.

• Assuming a fair game is a guaranteed break-even. A fair game has E(Net Gain) = 0, but the outcome of a single play is random. A fair game can produce a large win or a large loss in any single play; the expected value is zero only over many plays.

• Confusing expected value with the most likely outcome. The expected value is a weighted average, and it can be quite different from the most likely outcome, especially when the distribution is skewed by rare large values.

• Using expected value for decisions that cannot be repeated. Expected value is most useful when the decision is repeated many times. For a one-time decision, the distribution of outcomes  especially the worst case  may be more important than the expected value.

Every one of these errors disappears if all outcomes are listed, their probabilities are verified to sum to 1, the cost to play is subtracted, and the result is interpreted as a long-run average rather than a single-trial prediction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Expected value is a probability-weighted average: E(X) = sum of x · P(x). Each outcome contributes to the expected value in proportion to its probability.

• It represents the long-run average over many repetitions, not the result of a single trial. The Law of Large Numbers guarantees that the average of many trials converges to the expected value.

• The expected value need not be a possible outcome. The expected value of a die roll is 3.5, which is not a possible roll; the expected value is a summary of the distribution, not a prediction of any single trial.

• Always account for the cost to play (ticket price, bet, premium) when computing expected net gain. The gross expected value is the average payout; the net expected value subtracts the cost.

• A game is fair if and only if E(Net Gain) = 0. Most casino games are not fair; the house edge is the negative of the player's expected net gain, expressed as a percentage of the wager.

• Expected value is the foundation of insurance pricing. The insurer sets the premium above the expected payout so that the insurer's expected value is positive. The policyholder's expected value is negative, but the policy still serves the purpose of transferring risk.

• Expected value is a useful criterion for decisions that are repeated many times, but it is not the only criterion. For one-time decisions or for decisions where risk matters, the distribution of outcomes  especially the probability and magnitude of losses  must also be considered.

• Two investments can have the same expected value but very different risk profiles. Expected value alone does not distinguish between them, and a complete analysis considers the full distribution.

• The most likely outcome and the expected value can be very different. A lottery ticket is most likely to lose the full ticket price, but its expected loss is smaller because of the rare large prizes.

• Expected value is the mathematical expression of the idea that a decision should be evaluated by weighing each possible outcome by its probability. It is the single most useful tool for decision-making under uncertainty, provided it is used with an understanding of what it does and does not measure.
`,
  examples: [
    "Expected value of rolling a fair 6-sided die: (1+2+3+4+5+6)/6 = 3.5.",
    "Flipping a coin where Heads pays $10 and Tails pays $0: E(X) = 10(0.5) + 0(0.5) = $5.00.",
    "If that coin game costs $6 to play, expected net gain is $5 - $6 = -$1.00 per game.",
    "A $100 investment has a 60% chance of gaining $50 and a 40% chance of losing $30: E(Gain) = 50(0.6) - 30(0.4) = $18.",
    "A raffle with 500 $2 tickets and one $400 prize has E(Net) = 400(1/500) - 2 = $0.80 - $2 = -$1.20.",
    "Non-symmetric distribution: values 1 (p=0.5), 2 (p=0.3), 10 (p=0.2) give E(X) = 0.5 + 0.6 + 2.0 = 3.1.",
    "Charity raffle: 1,000 $5 tickets, one $2,000 prize, two $500 prizes → E(Net) = -$2.00.",
    "Roulette on red: E(Net) = 1(18/38) - 1(20/38) ≈ -$0.0526, a house edge of 5.26%.",
    "Lottery: $2 ticket, 1-in-10,000,000 chance of $10,000,000 → E(Net) ≈ -$1.00.",
    "Extended warranty: $200 premium, 10% chance of $1,200 repair → E(Buyer) = -$80.",
    "Business project: $500,000 cost, 30% chance of $2,000,000 profit, 70% chance of $0 → E(Profit) = $100,000.",
    "Comparing investments: 60% chance of +$50 and 40% chance of -$30 gives E = $18, versus a guaranteed $15.",
    "Fair-game design: 1,000 $5 tickets require a $5,000 prize for E(Net) = $0.",
    "Expected vs. most likely: $2 ticket with 1% chance of $100 has E(Net) = -$0.98, but the most likely outcome is losing $2.",
    "Die roll with a loaded die: P(6) = 0.5 and P(1..5) = 0.1 each gives E(X) = 6(0.5) + (1+2+3+4+5)(0.1) = 3.0 + 1.5 = 4.5.",
    "Insurance: a $500 premium for a 1% chance of a $40,000 loss gives E(Buyer) = 0.01(40,000) - 500 = 400 - 500 = -$100.",
    "Zero expected value with risk: a game pays $100 with p=0.5 and -$100 with p=0.5, E = $0, but the outcomes are far from the expected value.",
    "Expected value of a sum: E(X + Y) = E(X) + E(Y) for any two random variables, regardless of dependence.",
  ],
};

export default topic;