// filename: fairness-in-voting-methods.ts

const topic = {
  id: "fairness-in-voting-methods",
  title: "Fairness in Voting Methods",
  summary:
    "Four fundamental fairness criteria evaluate voting systems, culminating in Arrow's Impossibility Theorem, which proves no ranked voting method satisfies all four simultaneously.",
  details: `
Because different voting methods can produce different winners from the same set of ballots, mathematicians evaluate voting systems against four standard Fairness Criteria. This topic is the companion to the voting methods topic, and it answers the natural next question: now that we have several methods, which one is "fair"? The answer is more subtle than it first appears. Each of the standard methods plurality, Borda count, plurality with elimination, and pairwise comparison satisfies some fairness criteria and violates others, and the trade-offs among them are not a matter of taste or political preference alone. They are mathematical, and they culminate in a theorem that says no ranked voting method can be fair in every sense at once.

The four fairness criteria are the standards against which voting methods are judged, and they are worth stating precisely because the rest of the topic depends on them. The Majority Criterion says that a candidate who receives a majority of first-place votes must win. The Condorcet Criterion says that a candidate who beats every other candidate in head-to-head matchups (a Condorcet winner) must win. The Monotonicity Criterion says that ranking a winning candidate higher on some ballots must not cause that candidate to lose. The Independence of Irrelevant Alternatives (IIA) Criterion says that removing a non-winning candidate from the race must not change the winner. Each criterion captures a different intuition about fairness, and each is independently compelling.

The reason the criteria are interesting is that no standard voting method satisfies all of them, and the violations are not edge cases they are structural. The Borda count can violate the Majority Criterion, plurality with elimination can violate Monotonicity, and all four standard methods can violate IIA. The violations are worth understanding because they explain why different voting methods produce different winners, and because they show that the choice of method is a choice about which fairness properties to prioritize.

Arrow's Impossibility Theorem is the culminating result, and it is worth understanding as a statement about the limits of fairness. The theorem says that no ranked voting system with three or more candidates can simultaneously satisfy all four fairness criteria unless the system is a dictatorship, in which one voter decides everything. The theorem is the voting analogue of the Balinski-Young theorem in apportionment, and it is one of the most important results in social choice theory. It does not say that elections are hopeless; it says that the choice among voting methods is a choice among trade-offs, and the choice is unavoidable.

The historical context is worth knowing because it explains why the theorem matters. Kenneth Arrow proved the theorem in 1951, and it won him the Nobel Prize in Economics in 1972. The theorem was a shock to social scientists who had hoped that a "correct" voting method could be designed, and it settled the theoretical question that had been debated since the Marquis de Condorcet and Jean-Charles de Borda in the 18th century. The theorem is the reason the choice of voting method is a live political issue, and it is the reason different countries use different methods.

This topic covers the four fairness criteria and their precise statements, the satisfaction and violation of each criterion by each standard voting method, the spoiler effect and the IIA violation, the Condorcet winner and the Condorcet cycle, the monotonicity violation of plurality with elimination, Arrow's Impossibility Theorem and its conditions, the dictatorship exception, and a set of common errors that produce wrong conclusions about fairness.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE FOUR FAIRNESS CRITERIA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Majority Criterion: If a candidate receives a majority (> 50%) of first-place votes, that candidate MUST win.
   - Satisfied by: Plurality, Plurality with Elimination, Pairwise Comparison.
   - Violated by: Borda Count (a candidate with 51% first-place votes can still lose if ranked last on the other 49% of ballots!).

2. Condorcet Criterion (Head-to-Head Criterion): If a candidate beats every other candidate in head-to-head pairwise matchups (a Condorcet winner), that candidate MUST win the election.
   - Satisfied by: Pairwise Comparison.
   - Violated by: Plurality, Borda Count, and Plurality with Elimination.

3. Monotonicity Criterion: If voters change their ballots to rank a winning candidate HIGHER (without changing the relative order of other candidates), that candidate MUST still win.
   - Satisfied by: Plurality, Borda Count, Pairwise Comparison.
   - Violated by: Plurality with Elimination! (In rare cases, ranking a candidate higher can change who gets eliminated first, causing the original winner to lose to a tougher opponent in the final round.)

4. Independence of Irrelevant Alternatives (IIA) Criterion: If a non-winning ("irrelevant") candidate drops out of the race or is disqualified, and the election is recounted without that candidate, the original winner MUST still win.
   - Violated by: ALL FOUR standard voting methods! (Plurality, Borda Count, Plurality with Elimination, and Pairwise Comparison can all fail IIA.)

The four criteria are worth keeping distinct because they capture different intuitions. The Majority Criterion is about the simplest possible fairness property: the candidate most people put first should win. The Condorcet Criterion is about head-to-head comparisons: the candidate who would beat everyone in a one-on-one race should win. The Monotonicity Criterion is about the relationship between rankings and outcomes: supporting a candidate more should not hurt them. The IIA Criterion is about the independence of the outcome from irrelevant alternatives: the presence or absence of a candidate who does not win should not change who does win.

The satisfaction table is worth memorizing as a compact summary of the topic. Plurality satisfies Majority and Monotonicity but violates Condorcet and IIA. Borda count satisfies Monotonicity but violates Majority, Condorcet, and IIA. Plurality with elimination satisfies Majority but violates Condorcet, Monotonicity, and IIA. Pairwise comparison satisfies Majority, Condorcet, and Monotonicity but violates IIA. No method satisfies all four, which is the point of Arrow's theorem.

Worked Example 1 (Majority Criterion): Candidate A receives 52% of first-place votes, but Candidate B wins the Borda count. Does this violate the Majority Criterion?
- Yes. The Majority Criterion requires a candidate with a majority of first-place votes to win.
- Since Candidate A has 52% of first-place votes and does not win, the Borda count violates the Majority Criterion.
- The violation is possible because the Borda count considers all rankings, not just first-place votes.

The example shows a Borda count violation of the Majority Criterion. The candidate with the majority of first-place votes loses because the Borda count weights all positions, and the majority candidate is ranked low on the other ballots. The example is worth studying because it shows the specific way the Borda count violates the criterion, and because it explains why the violation is possible.

Worked Example 2 (Condorcet Criterion): Candidate A beats Candidate B 60-40 and Candidate C 55-45 in head-to-head matchups. Does the Condorcet Criterion require Candidate A to win?
- Yes. Candidate A is the Condorcet winner (it beats every other candidate head-to-head).
- The Condorcet Criterion requires the Condorcet winner to win the election.
- Pairwise comparison satisfies this criterion; plurality, Borda count, and plurality with elimination can violate it.

The example shows the Condorcet Criterion in action. The Condorcet winner is identified by the head-to-head matchups, and the criterion requires that candidate to win. The example is worth studying because the Condorcet Criterion is the most demanding of the four, and because it is the criterion that pairwise comparison is designed to satisfy.

Worked Example 3 (Monotonicity Criterion): A candidate wins an election under plurality with elimination. Some voters who ranked the candidate second change their ballots to rank the candidate first. Does the Monotonicity Criterion require the candidate to still win?
- Yes. The Monotonicity Criterion says that ranking a winning candidate higher must not cause the candidate to lose.
- Plurality with elimination can violate this criterion in rare cases, because the change in rankings can change who gets eliminated first.
- The violation is counterintuitive but mathematically possible.

The example shows the Monotonicity Criterion and its violation by plurality with elimination. The criterion is about the relationship between rankings and outcomes, and the violation is the surprising result that supporting a candidate more can hurt them. The example is worth studying because the violation is the least intuitive of the four, and because it is the reason plurality with elimination is not monotonic.

Worked Example 4 (IIA Criterion): Candidate C is a non-winner in a plurality election. Candidate C drops out, and the recount produces a different winner. Does this violate the IIA Criterion?
- Yes. The IIA Criterion requires that removing a non-winning candidate must not change the winner.
- If the winner changes when C drops out, the method violates the IIA Criterion.
- All four standard voting methods can violate IIA.

The example shows the IIA Criterion and its violation. The criterion is about the independence of the outcome from irrelevant alternatives, and the violation is the spoiler effect. The example is worth studying because IIA is the criterion that all four methods fail, and because the spoiler effect is the most familiar real-world consequence of the violation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WORKED EXAMPLE: VIOLATING IIA (THE SPOILER EFFECT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose 10 voters rank candidates A, B, and C:
  4 voters: A > B > C
  3 voters: B > C > A
  3 voters: C > B > A

Step 1: Under Plurality:
  A = 4, B = 3, C = 3 → Winner is A.
Step 2: Suppose C (a non-winner) drops out, and we recount the same preferences:
  4 voters: A > B
  6 voters: B > A (the 3 B-voters and 3 C-voters both prefer B over A)
Step 3: Now B wins 6 to 4!
Because removing a losing candidate (C) changed the winner from A to B, Plurality violates the Independence of Irrelevant Alternatives Criterion.

The example is the canonical illustration of the spoiler effect, and it is worth working through carefully because it is the most famous violation in the topic. The key is that Candidate C is a non-winner under plurality (C has 3 first-place votes, fewer than A's 4), but C's presence in the race changes the winner from B to A. When C drops out, the voters who ranked C first transfer their support to B, and B wins 6 to 4. The removal of an irrelevant alternative (C) changes the outcome, which is exactly what IIA forbids.

The spoiler effect is worth understanding as a real-world phenomenon, not just a mathematical curiosity. In plurality elections, a minor third-party candidate can split the vote of one major party, causing the other major party to win even though the first party's candidate would have won a head-to-head race. The phenomenon is well-documented in U.S. elections, and it is the reason some people advocate for different voting methods. The mathematical violation of IIA is the formal version of the spoiler effect, and the example shows why the two are connected.

The example is also worth studying because it shows that the violation is not an edge case it is a direct consequence of the plurality method's disregard for rankings beyond first place. The plurality method only counts first-place votes, so the removal of a candidate can change the first-place counts of the remaining candidates, and the winner can change as a result. The Borda count and other methods that use full rankings are less susceptible to the spoiler effect, but they can still violate IIA in other ways, which is the point of Arrow's theorem.

Worked Example 5 (Spoiler effect with a different distribution): Suppose 10 voters rank candidates A, B, and C:
  4 voters: A > C > B
  3 voters: B > A > C
  3 voters: C > A > B
Under plurality, who wins? What happens if C drops out?
- Plurality: A = 4, B = 3, C = 3, so A wins.
- With C out: 4 voters prefer A > B, 3 voters prefer B > A, and 3 voters prefer A > B (since C's voters prefer A over B).
- So A gets 7 votes and B gets 3, and A wins.
- In this case, removing C does not change the winner, so the example does not violate IIA.

The example shows a case where the spoiler effect does not occur. The removal of C does not change the winner, so IIA is satisfied in this case. The example is worth studying because it shows that the violation is not automatic it depends on the distribution of preferences and because it clarifies the conditions under which the violation occurs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ARROW'S IMPOSSIBILITY THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In 1951, economist Kenneth Arrow proved a landmark result (for which he later won the Nobel Prize):

Arrow's Impossibility Theorem:
For any election with three or more candidates, it is mathematically IMPOSSIBLE to design a ranked voting system that always satisfies all four fairness criteria (Majority, Condorcet, Monotonicity, and IIA) at the same time unless the system is a dictatorship (one voter decides everything).

The theorem is the central result of the topic, and it is worth understanding as a statement about the limits of fairness. The theorem does not say that the four criteria are individually unreasonable it says that no method can satisfy all of them at once. The impossibility is not a failure of any particular method; it is a property of the problem. The theorem is the voting analogue of the Balinski-Young theorem in apportionment, and it is one of the most important results in social choice theory.

The theorem's conditions are worth stating precisely. It applies to ranked voting systems, in which voters rank the candidates rather than just choosing one. It applies when there are three or more candidates, which is the realistic case for any election of interest. It requires the method to satisfy the four fairness criteria simultaneously. And it allows one exception: a dictatorship, in which one voter's preferences determine the outcome. The exception is worth understanding because it shows that the theorem is not vacuous a dictatorship does satisfy the criteria, but at the cost of every other voter's preferences.

The theorem's consequences are worth spelling out. Since no method can satisfy all four criteria, every method must violate at least one. Plurality violates Condorcet and IIA. Borda count violates Majority, Condorcet, and IIA. Plurality with elimination violates Condorcet, Monotonicity, and IIA. Pairwise comparison violates IIA. The violations are the price of the method's other properties, and the choice among methods is a choice about which violations to accept.

The theorem does not say that elections are hopeless it says that the choice among voting methods is a choice among trade-offs. The choice is not arbitrary; different methods have different properties, and the properties matter for different purposes. A method that satisfies the Condorcet Criterion is better for choosing a consensus candidate; a method that satisfies the Majority Criterion is better for choosing a popular candidate; a method that satisfies Monotonicity is better for encouraging honest voting. The theorem says that no method can do all of these things at once, and the choice is a matter of which properties are most important for the decision at hand.

Worked Example 6 (Applying the theorem): A city council proposes a new voting method and claims it satisfies all four fairness criteria. Is this possible?
- No. By Arrow's Impossibility Theorem, no ranked voting method with three or more candidates can satisfy all four criteria.
- The proposal is either mistaken, or it violates one of the criteria, or it has fewer than three candidates, or it is a dictatorship.
- The theorem is a mathematical constraint, not a limitation of the proposer's imagination.

The example shows the theorem applied to a hypothetical proposal. The proposal is impossible by the theorem, and the example is worth studying because it shows the theorem's practical consequence: any proposal that claims to satisfy all four criteria is either mistaken or violates one of the conditions.

Worked Example 7 (The dictatorship exception): A voting system in which one voter's preferences determine the outcome satisfies all four criteria. Does this contradict Arrow's theorem?
- No. Arrow's theorem explicitly allows the dictatorship exception.
- The theorem says that no non-dictatorial method satisfies all four criteria, but a dictatorship does satisfy them (trivially, because the dictator's preferences are the outcome).
- The exception is the reason the theorem is stated as "unless the system is a dictatorship."

The example shows the dictatorship exception. The exception is the reason the theorem is stated with a caveat, and the example is worth studying because it shows that the theorem is precise it rules out non-dictatorial methods, not all methods.

Worked Example 8 (Choosing a method under the theorem): A country must choose a voting method. Its constitution requires the Condorcet Criterion. Which method family should it use, and what does it sacrifice?
- The country should use pairwise comparison, because it is the only standard method that satisfies the Condorcet Criterion.
- The country must accept that pairwise comparison can violate IIA (when there is a Condorcet cycle or a spoiler effect).
- The theorem says the country cannot have both, so the constitutional requirement forces the choice.

The example shows the theorem's consequence for a constitutional choice. The country's requirement of the Condorcet Criterion forces it to use pairwise comparison, and the IIA violation is the price. The example is worth studying because it shows that the theorem is not just a mathematical curiosity it has real consequences for institutional design.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. COMPARING THE METHODS ACROSS ALL FAIRNESS CRITERIA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The four standard methods can be compared across all four fairness criteria, and the comparison is the practical summary of the topic.

• Plurality:
  - Majority: Satisfied.
  - Condorcet: Violated.
  - Monotonicity: Satisfied.
  - IIA: Violated.

• Borda Count:
  - Majority: Violated.
  - Condorcet: Violated.
  - Monotonicity: Satisfied.
  - IIA: Violated.

• Plurality with Elimination:
  - Majority: Satisfied.
  - Condorcet: Violated.
  - Monotonicity: Violated.
  - IIA: Violated.

• Pairwise Comparison:
  - Majority: Satisfied.
  - Condorcet: Satisfied.
  - Monotonicity: Satisfied.
  - IIA: Violated.

The comparison is worth understanding as a table, and the table is the practical takeaway of the topic. Each method satisfies some criteria and violates others, and no method satisfies all four. The table is the concrete illustration of Arrow's theorem, and it shows the trade-offs that the theorem says are unavoidable.

The comparison also shows the differences among the methods. Plurality satisfies Majority and Monotonicity but violates Condorcet and IIA. Borda count satisfies only Monotonicity. Plurality with elimination satisfies only Majority. Pairwise comparison satisfies Majority, Condorcet, and Monotonicity but violates IIA. The differences are the reason different methods produce different winners, and the reason the choice of method matters.

Worked Example 9 (Comparing two methods): Compare Plurality and Pairwise Comparison on the four criteria.
- Plurality: satisfies Majority and Monotonicity, violates Condorcet and IIA.
- Pairwise Comparison: satisfies Majority, Condorcet, and Monotonicity, violates IIA.
- Pairwise Comparison satisfies more criteria than Plurality, but it is also more complex to administer.

The example compares the two methods. The comparison shows that Pairwise Comparison satisfies more criteria, but the example is worth studying because the trade-off is not just about the number of criteria it is also about the complexity of the method and the practical considerations of administering it.

Worked Example 10 (Comparing two methods with different strengths): Compare Borda Count and Plurality with Elimination on the four criteria.
- Borda Count: satisfies Monotonicity, violates Majority, Condorcet, and IIA.
- Plurality with Elimination: satisfies Majority, violates Condorcet, Monotonicity, and IIA.
- Neither method dominates the other each satisfies a different criterion.

The example compares two methods that have different strengths. The comparison shows that the choice between them depends on which criteria are most important, and the example is worth studying because it shows that the trade-off is not always a matter of one method being better than another.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE CONDORCET CYCLE AND ITS CONSEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Condorcet cycle occurs when the head-to-head preferences are cyclic: A beats B, B beats C, and C beats A. The cycle is worth understanding because it is the reason pairwise comparison can violate IIA, and because it is the reason a Condorcet winner does not always exist.

The cycle is possible whenever there are three or more candidates and the voters' preferences are divided in a particular way. A classic example is the "rock-paper-scissors" pattern, in which A beats B, B beats C, and C beats A. In such a case, no candidate is the Condorcet winner, because each candidate loses to at least one other. The Condorcet Criterion cannot be satisfied in the usual sense, because there is no Condorcet winner to satisfy it.

The cycle is the reason pairwise comparison can violate IIA. When there is a cycle, the winner of pairwise comparison depends on the order in which the matchups are conducted or on the tie-breaking rule, and the removal of a candidate can change the cycle and therefore the winner. The violation is not a flaw of the method it is a consequence of the cyclic preferences, which are the voters' own doing. The theorem says that no method can avoid this kind of violation in all cases, and the cycle is the concrete illustration.

Worked Example 11 (Condorcet cycle): Three candidates A, B, and C, with preferences:
  3 voters: A > B > C
  2 voters: B > C > A
  2 voters: C > A > B
Is there a Condorcet winner?
- Head-to-head: A beats B (3 + 2 = 5 to 2), B beats C (3 + 2 = 5 to 2), and C beats A (2 + 2 = 4 to 3).
- The preferences are cyclic: A beats B, B beats C, C beats A.
- There is no Condorcet winner, because each candidate loses to at least one other.

The example shows a Condorcet cycle. The head-to-head preferences form a cycle, and no candidate is the Condorcet winner. The example is worth studying because the cycle is the reason the Condorcet Criterion is not always satisfiable, and because it is the source of the IIA violation in pairwise comparison.

Worked Example 12 (Cycle and IIA violation): In the cycle above, suppose candidate C drops out. Who wins the pairwise comparison between A and B?
- With C out, the preferences are:
  3 voters: A > B
  2 voters: B > A
  2 voters: A > B (since C's voters prefer A over B)
- A wins 5 to 2.
- The removal of C changes the winner from "no clear winner" (cycle) to A, which is a change in outcome and therefore an IIA violation.

The example shows the IIA violation in the presence of a cycle. The removal of C changes the outcome, which is exactly what IIA forbids. The example is worth studying because it shows the connection between the Condorcet cycle and the IIA violation, and because it shows that the violation is not a flaw of the method but a consequence of the cyclic preferences.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from confusing the criteria or from misremembering which method satisfies which property.

• Confusing the four criteria. The Majority Criterion is about first-place votes, the Condorcet Criterion is about head-to-head matchups, the Monotonicity Criterion is about ranking a winner higher, and the IIA Criterion is about removing a non-winner. The four are distinct, and mixing them up produces wrong conclusions.

• Assuming a method that satisfies one criterion satisfies all. No method satisfies all four criteria (by Arrow's theorem), so a method that satisfies one criterion must violate at least one other. Assuming otherwise is the most common error.

• Misremembering which method violates which criterion. Plurality violates Condorcet and IIA. Borda count violates Majority, Condorcet, and IIA. Plurality with elimination violates Condorcet, Monotonicity, and IIA. Pairwise comparison violates IIA. The table is worth memorizing.

• Assuming Arrow's theorem says "no method is fair." The theorem says no method satisfies all four criteria it does not say the methods are arbitrary. The choice among methods is a choice among trade-offs, and the trade-offs have real consequences.

• Forgetting the dictatorship exception. Arrow's theorem allows a dictatorship, which satisfies all four criteria trivially. The exception is worth remembering because it shows the theorem is precise.

• Forgetting the three-candidate condition. Arrow's theorem applies only when there are three or more candidates. With one or two candidates, some methods may satisfy all four criteria, and the theorem's impossibility does not apply.

• Confusing the Condorcet winner with the plurality winner. The Condorcet winner is the candidate who beats everyone head-to-head, and the plurality winner is the candidate with the most first-place votes. The two can be different, and the Condorcet Criterion says the Condorcet winner should win.

• Assuming a Condorcet winner always exists. The Condorcet winner exists only when the head-to-head preferences are not cyclic. A cycle means no candidate beats everyone, and the Condorcet Criterion cannot be satisfied in the usual sense.

• Confusing the spoiler effect with a general IIA violation. The spoiler effect is the specific IIA violation that occurs when a non-winning candidate's presence changes the winner. IIA is the general criterion, and the spoiler effect is one way it can be violated.

• Assuming the Borda count is monotonic because it uses full rankings. The Borda count is monotonic, but the plurality with elimination method (which also uses full rankings) is not. The use of full rankings does not guarantee monotonicity.

• Forgetting that the IIA violation is possible for all four methods. All four standard methods can violate IIA, including pairwise comparison. The violation is not unique to plurality.

Every one of these errors disappears if the criteria are kept distinct, the methods are compared explicitly, and Arrow's theorem is understood as a statement about trade-offs rather than a statement about the impossibility of fairness.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• The four fairness criteria are Majority, Condorcet, Monotonicity, and Independence of Irrelevant Alternatives (IIA). Each captures a different intuition about fairness, and no method satisfies all four.

• The Majority Criterion requires a candidate with a majority of first-place votes to win. Plurality, plurality with elimination, and pairwise comparison satisfy it; Borda count violates it.

• The Condorcet Criterion requires the candidate who beats everyone head-to-head to win. Only pairwise comparison satisfies it; the other three methods violate it.

• The Monotonicity Criterion requires ranking a winner higher to not cause the winner to lose. Plurality, Borda count, and pairwise comparison satisfy it; plurality with elimination violates it.

• The IIA Criterion requires removing a non-winner to not change the winner. All four standard methods violate it, which is the most famous result in the topic.

• The spoiler effect is the specific IIA violation that occurs when a non-winning candidate's presence changes the winner. The canonical example is the 10-voter, 3-candidate plurality election in which removing C changes the winner from A to B.

• A Condorcet cycle occurs when the head-to-head preferences are cyclic (A beats B, B beats C, C beats A). The cycle means no Condorcet winner exists, and it is the reason pairwise comparison can violate IIA.

• Arrow's Impossibility Theorem proves that no ranked voting method with three or more candidates can satisfy all four fairness criteria simultaneously, unless the method is a dictatorship.

• The theorem is the voting analogue of the Balinski-Young theorem in apportionment, and it says that the choice among voting methods is a choice among trade-offs.

• The theorem does not say that elections are hopeless it says that no method can be fair in every sense at once. The choice among methods is a choice about which fairness properties to prioritize, and the choice has real consequences for which candidates win.

• The dictatorship exception is the reason the theorem is stated with a caveat. A dictatorship satisfies all four criteria trivially, but at the cost of every other voter's preferences.

• The three-candidate condition is essential. With one or two candidates, some methods may satisfy all four criteria, and the theorem's impossibility does not apply.

• The history of the theorem is worth knowing: Kenneth Arrow proved it in 1951, and it won him the Nobel Prize in Economics in 1972. The theorem settled a question that had been debated since the 18th century, and it is the reason the choice of voting method is a live political issue.
`,
  examples: [
    "Majority Criterion violation: Candidate A gets 52% of 1st-place votes (ranked last on the remaining 48%), yet loses Borda Count to Candidate B who is everyone's 2nd choice.",
    "IIA violation (spoiler effect): Adding a minor third-party candidate splits votes and flips the plurality winner from B to A.",
    "Condorcet Criterion: If A beats B 60-40 and A beats C 55-45, A is the Condorcet winner and should win.",
    "Monotonicity: Shifting votes in favor of a winner should never cause that winner to lose yet Instant-Runoff Voting can occasionally fail this.",
    "Arrow's Impossibility Theorem applies whenever there are 3 or more candidates.",
    "Plurality satisfies Majority and Monotonicity but violates Condorcet and IIA.",
    "Borda count satisfies Monotonicity but violates Majority, Condorcet, and IIA.",
    "Plurality with elimination satisfies Majority but violates Condorcet, Monotonicity, and IIA.",
    "Pairwise comparison satisfies Majority, Condorcet, and Monotonicity but violates IIA.",
    "No method satisfies all four criteria, which is the content of Arrow's Impossibility Theorem.",
    "The spoiler effect: 4 voters rank A > B > C, 3 rank B > C > A, and 3 rank C > B > A. Under plurality, A wins (4 votes), but if C drops out, B wins (6 to 4).",
    "A Condorcet cycle: 3 voters rank A > B > C, 2 rank B > C > A, and 2 rank C > A > B. A beats B, B beats C, and C beats A, so no Condorcet winner exists.",
    "In the cycle above, removing C changes the winner from 'no clear winner' to A, which is an IIA violation.",
    "A dictatorship satisfies all four criteria trivially, which is the exception in Arrow's theorem.",
    "With one or two candidates, some methods may satisfy all four criteria, so Arrow's theorem does not apply.",
    "The Majority Criterion requires a candidate with more than 50% of first-place votes to win, and the Borda count can violate this.",
    "The Condorcet Criterion requires the candidate who beats everyone head-to-head to win, and only pairwise comparison satisfies it.",
    "The Monotonicity Criterion requires ranking a winner higher to not cause the winner to lose, and plurality with elimination can violate this.",
    "The IIA Criterion requires removing a non-winner to not change the winner, and all four standard methods can violate it.",
    "Confusing the Condorcet winner with the plurality winner is a common error; the two can be different candidates.",
    "Assuming a Condorcet winner always exists is a common error; a cycle means no candidate beats everyone.",
    "Assuming a method that satisfies one criterion satisfies all is a common error; Arrow's theorem says no method satisfies all four.",
    "The history: Arrow proved the theorem in 1951 and won the Nobel Prize in Economics in 1972.",
    "The theorem is the voting analogue of the Balinski-Young theorem in apportionment.",
    "The choice among voting methods is a choice among trade-offs, not a search for the 'correct' method.",
    "The spoiler effect is a real-world phenomenon, not just a mathematical curiosity; it has been observed in U.S. elections.",
    "The Borda count's violation of the Majority Criterion is possible because it considers all rankings, not just first-place votes.",
    "Pairwise comparison's IIA violation is possible when there is a Condorcet cycle, which changes the outcome when a candidate is removed.",
    "The three-candidate condition is essential for Arrow's theorem; with fewer candidates, the impossibility does not apply.",
  ],
};

export default topic;