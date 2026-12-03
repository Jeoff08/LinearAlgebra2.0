const topic = {
  id: "fairness-in-voting-methods",
  title: "Fairness in Voting Methods",
  summary:
    "Four fundamental fairness criteria evaluate voting systems, culminating in Arrow's Impossibility Theorem, which proves no ranked voting method satisfies all four simultaneously.",
  details: `
Because different voting methods can produce different winners from the same set of ballots, mathematicians evaluate voting systems against four standard Fairness Criteria.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE FOUR FAIRNESS CRITERIA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Majority Criterion:
   If a candidate receives a majority (> 50%) of first-place votes, that candidate MUST win.
   • Satisfied by: Plurality, Plurality with Elimination, Pairwise Comparison.
   • Violated by: Borda Count (a candidate with 51% first-place votes can still lose if ranked last on the other 49% of ballots!).

2. Condorcet Criterion (Head-to-Head Criterion):
   If a candidate beats every other candidate in head-to-head pairwise matchups (a Condorcet winner), that candidate MUST win the election.
   • Satisfied by: Pairwise Comparison.
   • Violated by: Plurality, Borda Count, and Plurality with Elimination.

3. Monotonicity Criterion:
   If voters change their ballots to rank a winning candidate HIGHER (without changing the relative order of other candidates), that candidate MUST still win.
   • Satisfied by: Plurality, Borda Count, Pairwise Comparison.
   • Violated by: Plurality with Elimination! (In rare cases, ranking a candidate higher can change who gets eliminated first, causing the original winner to lose to a tougher opponent in the final round.)

4. Independence of Irrelevant Alternatives (IIA) Criterion:
   If a non-winning ("irrelevant") candidate drops out of the race or is disqualified, and the election is recounted without that candidate, the original winner MUST still win.
   • Violated by: ALL FOUR standard voting methods! (Plurality, Borda Count, Plurality with Elimination, and Pairwise Comparison can all fail IIA.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WORKED EXAMPLE: VIOLATING IIA (THE SPOILER EFFECT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Suppose 10 voters rank candidates A, B, and C:
  4 voters: A > B > C
  3 voters: B > C > A
  3 voters: C > B > A

Step 1: Under Plurality:
  A = 4, B = 3, C = 3 -> Winner is A.
Step 2: Suppose C (a non-winner) drops out, and we recount the same preferences:
  4 voters: A > B
  6 voters: B > A  (the 3 B-voters and 3 C-voters both prefer B over A)
Step 3: Now B wins 6 to 4!
Because removing a losing candidate (C) changed the winner from A to B, Plurality violates the Independence of Irrelevant Alternatives Criterion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ARROW'S IMPOSSIBILITY THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In 1951, economist Kenneth Arrow proved a landmark result (for which he later won the Nobel Prize):

Arrow's Impossibility Theorem:
For any election with three or more candidates, it is mathematically IMPOSSIBLE to design a ranked voting system that always satisfies all four fairness criteria (Majority, Condorcet, Monotonicity, and IIA) at the same time—unless the system is a dictatorship (one voter decides everything).

This does NOT mean elections are hopeless; rather, it explains why societies must choose which fairness properties matter most for a given decision.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• The four fairness criteria are Majority, Condorcet, Monotonicity, and Independence of Irrelevant Alternatives (IIA).
• Borda Count can violate the Majority Criterion; Plurality with Elimination can violate Monotonicity.
• Only Pairwise Comparison guarantees both Majority and Condorcet winners, yet it can still violate IIA (when there is a Condorcet cycle/tie).
• Arrow's Impossibility Theorem proves no ranked voting method can satisfy all four criteria simultaneously.
`,
  examples: [
    "Majority Criterion violation: Candidate A gets 52% of 1st-place votes (ranked last on the remaining 48%), yet loses Borda Count to Candidate B who is everyone's 2nd choice.",
    "IIA violation (spoiler effect): Adding a minor third-party candidate splits votes and flips the plurality winner from B to A.",
    "Condorcet Criterion: If A beats B 60-40 and A beats C 55-45, A is the Condorcet winner and should win.",
    "Monotonicity: Shifting votes in favor of a winner should never cause that winner to lose—yet Instant-Runoff Voting can occasionally fail this.",
    "Arrow's Impossibility Theorem applies whenever there are 3 or more candidates.",
  ],
};

export default topic;
