const topic = {
  id: "voting-methods",
  title: "Voting Methods",
  summary:
    "Different voting methods plurality, Borda count, plurality with elimination, and pairwise comparison can produce different winners from the exact same preference ballots.",
  details: `
When an election has only two candidates, simple majority rule (more than 50% of the votes) is clear and straightforward. When there are three or more candidates, however, voters can rank their preferences on a preference ballot, and several distinct methods exist to determine a winner. The methods do not always agree, and the disagreements are not bugs they are the mathematical heart of social choice theory. Understanding the methods, and the fairness criteria they satisfy or violate, is what makes the topic both interesting and consequential.

The central difficulty is that "the will of the people" is not a single well-defined quantity when there are three or more candidates. A candidate can be the first choice of the most voters and simultaneously be the last choice of an even larger majority. A candidate can beat every opponent head-to-head and still lose under a different method. The methods differ in which aspects of the ballots they emphasize: first-place support, overall ranking position, majority thresholds, or head-to-head dominance. Choosing a method is therefore choosing which notion of fairness to prioritize, and that choice has real consequences.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PREFERENCE TABLES, MAJORITY, AND PLURALITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A preference schedule (preference table) groups identical ranked ballots together, showing how many voters chose each ranking from 1st choice down to last choice. The table is the input to every voting method in this topic, and the methods differ only in how they read it.

• Majority Winner: A candidate who receives MORE than 50% of the first-place votes.
• Plurality Winner: The candidate who receives the MOST first-place votes even if that candidate does not have a majority (> 50%).

The distinction between majority and plurality is the first conceptual hurdle. A majority winner is always a plurality winner, but a plurality winner is not always a majority winner. In a three-candidate race with first-place totals of 40%, 35%, and 25%, the 40% candidate is the plurality winner but has no majority. The plurality method awards the seat anyway, while plurality with elimination (Section 3) would redistribute the 25% candidate's votes and hold a second round.

Worked Example 1 (Preference Table):
Suppose 37 voters rank three candidates (A, B, C) as follows:
  14 voters: 1st A, 2nd B, 3rd C
  12 voters: 1st B, 2nd C, 3rd A
  11 voters: 1st C, 2nd B, 3rd A

Under the Plurality Method:
  A has 14 first-place votes, B has 12, C has 11.
  Winner: Candidate A (even though 23 out of 37 voters 62% ranked A last!).

The example is deliberately striking. Candidate A wins under plurality with only 14 of 37 first-place votes (about 38%), while a combined 23 voters (62%) rank A dead last. The example is worth studying because it shows the central weakness of plurality: it ignores all ranking information below first place, and it can elect a candidate who is broadly disliked. The example is not a contrived edge case it is a realistic pattern in multi-candidate elections, and it is the reason the other methods exist.

Worked Example 2 (Majority check): In the 37-voter example, does Candidate A have a majority?
- Majority threshold: more than 37/2 = 18.5, so at least 19 votes.
- A has 14 first-place votes, which is less than 19.
- A does NOT have a majority; A is only the plurality winner.

The example shows the difference between majority and plurality. The threshold is computed as more than half the voters, and A's 14 votes fall short. The example is worth studying because the majority threshold is used again in plurality with elimination, and because the distinction between the two concepts is a common source of confusion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. BORDA COUNT METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In the Borda Count Method, every ranking earns points. For n candidates:
• 1st place = n points (or n − 1 points)
• 2nd place = n − 1 points (or n − 2 points)
• ...
• Last place = 1 point (or 0 points)

Both point scales always produce the exact same winner, because the two scales differ by a constant (1 point) for every candidate. The constant cancels out in the comparison, so the winner is invariant to the choice of scale.

Borda count is worth understanding as a consensus method. Unlike plurality, it rewards candidates who are ranked reasonably high by many voters, not just candidates who are ranked first by a plurality. A candidate who is everyone's second choice can win under Borda count even if no one ranks them first, which is both the method's strength (it rewards broad acceptability) and its weakness (it can elect a candidate with little enthusiastic support).

Worked Example 3 (Borda count on the 37-voter table):
Using the same 37-voter table above (3 points for 1st, 2 for 2nd, 1 for 3rd):
• A: 14(3) + 12(1) + 11(1) = 42 + 12 + 11 = 65 points
• B: 14(2) + 12(3) + 11(2) = 28 + 36 + 22 = 86 points
• C: 14(1) + 12(2) + 11(3) = 14 + 24 + 33 = 71 points
Winner under Borda Count: Candidate B!

The example shows Borda count producing a different winner from plurality on the exact same ballots. Candidate A won under plurality but finishes last under Borda count, while Candidate B wins. The reversal is not a computation error it is a genuine consequence of the method. The example is worth studying because it demonstrates the central claim of the topic: different methods, applied to identical ballots, can produce different winners.

Worked Example 4 (Borda count with the alternative scale): Recompute the 37-voter Borda count using 2 points for 1st, 1 for 2nd, and 0 for 3rd.
• A: 14(2) + 12(0) + 11(0) = 28 + 0 + 0 = 28
• B: 14(1) + 12(2) + 11(1) = 14 + 24 + 11 = 49
• C: 14(0) + 12(1) + 11(2) = 0 + 12 + 22 = 34
Winner under Borda Count: Candidate B (same winner as before).

The example verifies the scale-invariance claim. The point totals differ by a constant per voter (each voter distributes 3 points in the first scale and 3 points in the second scale across the candidates in this case; in general, each scale adds the same total per ballot), so the ranking of candidates is unchanged. The example is worth studying because it confirms that the choice of point scale does not affect the winner, and because it is a useful computational check.

Worked Example 5 (Borda count with four candidates): A 40-voter election has four candidates with the following rankings:
  15 voters: 1st A, 2nd B, 3rd C, 4th D
  10 voters: 1st B, 2nd C, 3rd D, 4th A
  15 voters: 1st C, 2nd D, 3rd A, 4th B
Using the 4-3-2-1 scale, find the Borda winner.
• A: 15(4) + 10(1) + 15(2) = 60 + 10 + 30 = 100
• B: 15(3) + 10(4) + 15(1) = 45 + 40 + 15 = 100
• C: 15(2) + 10(3) + 15(4) = 30 + 30 + 60 = 120
• D: 15(1) + 10(2) + 15(3) = 15 + 20 + 45 = 80
Winner under Borda Count: Candidate C with 120 points.

The example shows a four-candidate Borda count and introduces a tie between A and B for second place. The winner (C) is clear, but the tie shows that Borda count can produce ties for non-winning positions, which is a useful reminder that ties are not limited to the winner's circle. The example is worth studying because it exercises the full 4-3-2-1 scale and because the tie is a realistic outcome.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. PLURALITY WITH ELIMINATION (INSTANT-RUNOFF VOTING)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In Plurality with Elimination:
Step 1: Check if any candidate has a majority (> 50%) of first-place votes. If yes, that candidate wins.
Step 2: If no majority exists, eliminate the candidate with the FEWEST first-place votes.
Step 3: Transfer those eliminated voters' ballots to their next highest-ranked remaining candidate, and recount. Repeat until a candidate achieves a majority.

Plurality with elimination is worth understanding as a "sequential plurality" method. It addresses the spoiler problem of plain plurality by ensuring that the winner has majority support among the remaining candidates. The method is also called instant-runoff voting (IRV) or ranked-choice voting, and it is used in real elections (including national elections in Australia and Ireland, and municipal elections in several U.S. cities).

Worked Example 6 (Plurality with elimination on the 37-voter table):
Using the 37-voter table (majority requires 19 votes):
• Round 1: A = 14, B = 12, C = 11. No majority. Eliminate C (fewest, 11 votes).
• Round 2: C's 11 voters had B as their 2nd choice, so B gains 11 votes:
  A = 14, B = 12 + 11 = 23.
  Winner under Plurality with Elimination: Candidate B (with 23/37 > 50%).

The example shows elimination producing the same winner as Borda count (B) and a different winner from plurality (A). The transfer step is the key: C's voters preferred B over A, so B gains all 11 votes. The example is worth studying because it shows the transfer mechanism in action, and because the transfer depends on the ranking information that plurality ignores.

Worked Example 7 (Plurality with elimination where the transfer is split): Suppose 50 voters rank three candidates as follows:
  20 voters: 1st A, 2nd B, 3rd C
  18 voters: 1st B, 2nd A, 3rd C
  12 voters: 1st C, 2nd A, 3rd B
Find the plurality-with-elimination winner.
- Majority threshold: more than 25, so at least 26.
- Round 1: A = 20, B = 18, C = 12. No majority. Eliminate C.
- Round 2: C's 12 voters prefer A over B, so A gains 12 votes: A = 32, B = 18.
- Winner: A with 32/50 > 50%.

The example shows a transfer that goes to the second-place candidate (A) and produces a majority. The example is worth studying because it shows that the eliminated candidate's second choices can consolidate behind either leader, and because the majority threshold is checked after the transfer.

Worked Example 8 (Plurality with elimination with a first-round majority): Suppose 40 voters rank three candidates as follows:
  22 voters: 1st A, 2nd B, 3rd C
  10 voters: 1st B, 2nd C, 3rd A
  8 voters: 1st C, 2nd B, 3rd A
Find the plurality-with-elimination winner.
- Majority threshold: more than 20, so at least 21.
- Round 1: A = 22, B = 10, C = 8. A has a majority (22 > 20).
- Winner: A immediately; no elimination round is needed.

The example shows the short-circuit case where a candidate wins on the first round. The method checks for a majority before eliminating anyone, and the check succeeds. The example is worth studying because the short-circuit is easy to overlook, and because it shows that plurality with elimination does not always eliminate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PAIRWISE COMPARISON METHOD (COPELAND'S METHOD)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every candidate is compared head-to-head against every other candidate:
• Win a head-to-head matchup = 1 point
• Tie = 0.5 points
• Loss = 0 points
With n candidates, there are n(n − 1)/2 total matchups.

Pairwise comparison is worth understanding as the most "direct" method: it compares candidates on the ballots where both are present, ignoring the other candidates. A candidate who beats every other candidate head-to-head is called a Condorcet winner, and pairwise comparison always elects the Condorcet winner when one exists (because the Condorcet winner wins all their matchups). The method's weakness is that a Condorcet winner does not always exist the classic example is a three-way cycle where A beats B, B beats C, and C beats A.

Worked Example 9 (Pairwise comparison on the 37-voter table):
Using the 37-voter table:
• A vs. B: A is preferred by 14 voters; B is preferred by 12 + 11 = 23 voters -> B wins (1 pt).
• A vs. C: A is preferred by 14 voters; C is preferred by 12 + 11 = 23 voters -> C wins (1 pt).
• B vs. C: B is preferred by 14 + 12 = 26 voters; C is preferred by 11 voters -> B wins (1 pt).
Totals: B = 2 pts, C = 1 pt, A = 0 pts.
Winner under Pairwise Comparison: Candidate B!

The example shows pairwise comparison producing the same winner as Borda count and plurality with elimination (B). Candidate B beats both A and C head-to-head, so B is the Condorcet winner. The example is worth studying because it shows the head-to-head computation in full, and because it shows that the Condorcet winner can differ from the plurality winner.

Worked Example 10 (Pairwise comparison with a cycle): Suppose 30 voters rank three candidates as follows:
  10 voters: 1st A, 2nd B, 3rd C
  10 voters: 1st B, 2nd C, 3rd A
  10 voters: 1st C, 2nd A, 3rd B
Find the pairwise comparison outcome.
• A vs. B: A preferred by 10 + 10 = 20; B preferred by 10. A wins (1 pt).
• A vs. C: A preferred by 10; C preferred by 10 + 10 = 20. C wins (1 pt).
• B vs. C: B preferred by 10 + 10 = 20; C preferred by 10. B wins (1 pt).
Totals: A = 1, B = 1, C = 1. All tied with 1 point.

The example shows the classic Condorcet cycle. Each candidate beats one opponent and loses to another, so no Condorcet winner exists, and all three candidates tie with 1 point under pairwise comparison. The example is worth studying because the cycle is the fundamental obstruction to pairwise comparison, and because it shows that the method can produce a tie even when the ballots are perfectly balanced.

Worked Example 11 (Pairwise comparison with four candidates): A 60-voter election has four candidates and the following preference table:
  20 voters: A > B > C > D
  15 voters: B > C > D > A
  25 voters: C > D > A > B
Find the pairwise comparison scores and the winner.
• A vs. B: A preferred by 20; B preferred by 15 + 25 = 40. B wins.
• A vs. C: A preferred by 20; C preferred by 15 + 25 = 40. C wins.
• A vs. D: A preferred by 20; D preferred by 15 + 25 = 40. D wins.
• B vs. C: B preferred by 20 + 15 = 35; C preferred by 25. B wins.
• B vs. D: B preferred by 20 + 15 = 35; D preferred by 25. B wins.
• C vs. D: C preferred by 20 + 25 = 45; D preferred by 15. C wins.
Totals: B = 3, C = 2, D = 1, A = 0.
Winner: B (beats everyone except C, and the cycle does not involve B's loss to A).

Wait, let me recheck. B vs. C: B is preferred by 20 (A>B>C>D) + 15 (B>C>D>A) = 35. C is preferred by 25 (C>D>A>B). B wins. B vs. D: B preferred by 20 + 15 = 35. D preferred by 25. B wins. B vs. A: B preferred by 15 + 25 = 40. A preferred by 20. B wins. So B beats A, C, D   B is the Condorcet winner with 3 points.

The example shows pairwise comparison with four candidates and a clear Condorcet winner (B). The example is worth studying because it exercises the n(n−1)/2 = 6 matchups and because the winner is unambiguous despite the multi-candidate field.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. FAIRNESS CRITERIA AND ARROW'S IMPOSSIBILITY THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The voting methods are judged against a set of fairness criteria, and the criteria are worth understanding because they explain why no single method is universally accepted. The most commonly discussed criteria are:

• Majority Criterion: If a candidate has a majority of first-place votes, that candidate should win. Plurality, plurality with elimination, and pairwise comparison satisfy this criterion in their usual forms; Borda count can violate it because a candidate with a majority of first-place votes can still lose on points.

• Condorcet Criterion: If a candidate beats every other candidate head-to-head, that candidate should win. Pairwise comparison satisfies this by construction; plurality, Borda count, and plurality with elimination can violate it.

• Monotonicity Criterion: If a candidate wins an election, and then some voters change their ballots to rank that candidate higher (with no other changes), the candidate should still win. Plurality, Borda count, and pairwise comparison satisfy this; plurality with elimination can violate it (the "non-monotonicity" paradox).

• Independence of Irrelevant Alternatives (IIA): If a candidate wins, and then a non-winning candidate is removed from the ballots, the same candidate should still win. Pairwise comparison and Borda count satisfy this in some forms; plurality and plurality with elimination can violate it.

Arrow's Impossibility Theorem is the central result of social choice theory: no ranked voting method can satisfy all of a small set of reasonable fairness criteria simultaneously (specifically, no method can satisfy IIA, Pareto efficiency, and non-dictatorship at the same time when there are three or more candidates). The theorem is worth understanding because it explains why the methods disagree: each method satisfies some criteria and violates others, and the choice of method is a choice of which criteria to prioritize.

Worked Example 12 (Majority criterion violation under Borda): Suppose 100 voters rank three candidates as follows:
  60 voters: 1st A, 2nd C, 3rd B
  40 voters: 1st B, 2nd A, 3rd C
A has a majority (60 > 50) of first-place votes. Does Borda count elect A?
• Borda (3-2-1): A = 60(3) + 40(2) = 180 + 80 = 260; B = 60(1) + 40(3) = 60 + 120 = 180; C = 60(2) + 40(1) = 120 + 40 = 160.
• Borda winner: A. The majority criterion is satisfied in this example.

The example is a positive check: Borda count can satisfy the majority criterion when the majority candidate is also ranked well by the minority. But the criterion can be violated in other configurations (for instance, when the majority candidate is ranked last by a substantial minority), which is why the majority criterion is not a theorem for Borda count.

Worked Example 13 (Condorcet criterion violation under plurality): Suppose 100 voters rank three candidates as follows:
  40 voters: 1st A, 2nd B, 3rd C
  35 voters: 1st B, 2nd C, 3rd A
  25 voters: 1st C, 2nd B, 3rd A
Who is the Condorcet winner, and who wins under plurality?
• Head-to-head: A vs. B: A = 40, B = 35 + 25 = 60. B wins. A vs. C: A = 40, C = 35 + 25 = 60. C wins. B vs. C: B = 40 + 35 = 75, C = 25. B wins.
• B beats everyone head-to-head, so B is the Condorcet winner.
• Plurality: A = 40, B = 35, C = 25. A wins.
The plurality method violates the Condorcet criterion: it elects A, not the Condorcet winner B.

The example shows the Condorcet criterion violation that motivates pairwise comparison. The Condorcet winner (B) loses under plurality because B is not the first choice of enough voters, even though B beats every opponent head-to-head. The example is worth studying because it shows the criterion in action, and because it is the standard argument for Condorcet methods.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misreading the preference table or misapplying a method's rules.

• Confusing majority with plurality. A majority requires MORE than 50%; a plurality requires only the most first-place votes. A candidate can be the plurality winner without a majority, and the majority threshold is used again in plurality with elimination.

• Using the wrong Borda point scale. The scale must assign points to every rank, and the winner is invariant to whether the scale starts at 0 or 1 but the scale must be applied consistently to every ballot.

• Forgetting to transfer votes in plurality with elimination. The method is not just "eliminate the last-place candidate"; the eliminated candidate's voters must be reassigned to their next highest-ranked remaining candidate before the next round.

• Eliminating more than one candidate at a time. The method eliminates one candidate per round and recounts, because the transfer can change which candidate is in last place.

• Counting a pairwise matchup by first-place votes only. A head-to-head matchup counts every voter's preference between the two candidates, using the full ranking, not just the first-place votes.

• Reporting a Condorcet winner when none exists. A candidate who beats every opponent head-to-head is a Condorcet winner; a three-way cycle produces no Condorcet winner, and the pairwise comparison method then produces a tie or a winner by points, not a Condorcet winner.

• Assuming the methods must agree. Different methods can legitimately produce different winners on the same ballots, and that is the point of the topic. A disagreement is not an error; it is the phenomenon.

• Confusing the winner under one method with the "true" winner. There is no method-independent "true" winner when there are three or more candidates; the winner depends on the method, and the choice of method is a normative choice.

• Forgetting the majority threshold in a small election. In a 37-voter election, a majority is 19 votes (more than 18.5), not 18.5 votes, and not 18 votes.

• Treating a tie as a win. A tie is a tie; reporting one of the tied candidates as the winner without a tie-breaking rule is an error.

Every one of these errors disappears if the preference table is read carefully, the method's rules are applied step by step, and the distinction between majority and plurality is kept clear.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A preference table groups identical ranked ballots together and is the input to every voting method in this topic.

• Majority requires more than 50% of first-place votes; plurality requires only the most first-place votes. A plurality winner is not necessarily a majority winner.

• Plurality counts only first-place votes; a candidate can win without a majority, and can even win while being ranked last by a majority of voters.

• Borda Count rewards broad consensus by assigning points to all ranked positions. The winner is invariant to whether the point scale starts at 0 or 1.

• Plurality with Elimination (instant runoff) drops the weakest candidate and redistributes votes until someone reaches a majority. The method can satisfy the majority criterion but can violate monotonicity.

• Pairwise Comparison pits every pair of candidates head-to-head. A candidate who beats every other candidate head-to-head is the Condorcet winner, and pairwise comparison elects the Condorcet winner when one exists.

• A Condorcet cycle (A beats B, B beats C, C beats A) can occur, in which case no Condorcet winner exists and pairwise comparison can produce a tie.

• Different voting methods applied to the exact same ballots can legitimately yield different winners. This is the central phenomenon of the topic.

• The fairness criteria (majority, Condorcet, monotonicity, IIA) are the standards against which the methods are judged, and no method satisfies all of them.

• Arrow's Impossibility Theorem shows that no ranked voting method can satisfy all of a small set of reasonable fairness criteria simultaneously when there are three or more candidates.

• The choice of voting method is a normative choice about which fairness criteria to prioritize, and the choice has real consequences for who wins.

• Real-world applications include ranked-choice voting in municipal elections, Condorcet methods in some organizations, and Borda count in academic and sports rankings.

• The number of pairwise matchups with n candidates is n(n − 1)/2; for 5 candidates, that is 10 matchups.
`,
  examples: [
    "In a 100-voter election, a majority requires at least 51 votes, whereas a plurality winner might win with 36 votes against 34 and 30.",
    "In a 37-voter election, a majority requires 19 votes (more than 18.5), not 18.5 votes and not 18 votes.",
    "With 4 candidates using Borda Count (4, 3, 2, 1 points), a candidate with ten 1st-place and five 2nd-place votes earns 10(4) + 5(3) = 55 points.",
    "With 5 candidates, Pairwise Comparison requires 5(4)/2 = 10 head-to-head matchups.",
    "In Instant-Runoff Voting with 45 voters, the elimination rounds stop as soon as a candidate reaches 23 or more first-place votes.",
    "Different voting methods applied to the exact same ballots can legitimately yield different winners.",
    "In the 37-voter example, Plurality elects A (14 first-place votes), while Borda Count, Plurality with Elimination, and Pairwise Comparison all elect B.",
    "In the 37-voter example, Candidate A wins under plurality with only 38% of first-place votes, while 62% of voters rank A last.",
    "In the 37-voter example, the Borda count totals are A = 65, B = 86, and C = 71, so B wins.",
    "In the 37-voter example, Plurality with Elimination eliminates C (11 votes) and transfers C's 11 votes to B, giving B a 23–14 majority.",
    "In the 37-voter example, Pairwise Comparison gives B 2 points, C 1 point, and A 0 points, so B is the Condorcet winner.",
    "In a 30-voter example with 10 voters ranking each of A, B, and C first, Pairwise Comparison produces a three-way cycle with A, B, and C all scoring 1 point.",
    "A Condorcet winner beats every other candidate head-to-head; a Condorcet cycle means no Condorcet winner exists.",
    "Plurality can violate the Condorcet criterion: in a 100-voter example, B beats everyone head-to-head but A wins under plurality with 40 first-place votes.",
    "Borda count can violate the majority criterion when the majority candidate is ranked last by a substantial minority.",
    "Plurality with Elimination can violate monotonicity: a candidate can lose after some voters rank them higher.",
    "Arrow's Impossibility Theorem shows that no ranked voting method satisfies all reasonable fairness criteria simultaneously.",
    "The choice of voting method is a normative choice about which fairness criteria to prioritize, and it affects who wins.",
    "Ranked-choice voting (Plurality with Elimination) is used in national elections in Australia and Ireland and in several U.S. municipal elections.",
    "Pairwise Comparison elects the Condorcet winner when one exists, which is why it is the standard Condorcet method.",
    "In a four-candidate Pairwise Comparison, there are 6 head-to-head matchups, and a candidate who wins all 6 is the Condorcet winner.",
    "A tie in Pairwise Comparison (as in a three-way cycle) must be resolved by a tie-breaking rule, not by declaring one of the tied candidates the winner.",
    "The Borda count winner is invariant to whether the point scale is n, n−1, ..., 1 or n−1, n−2, ..., 0.",
    "Plurality with Elimination checks for a majority before eliminating, so a first-round majority short-circuits the method.",
    "Confusing the standard quota with the final apportionment is a category error; in voting, confusing the plurality winner with the majority winner is the analogous error.",
    "The preference table is the input to every voting method; the methods differ only in how they read it.",
  ],
};

export default topic;