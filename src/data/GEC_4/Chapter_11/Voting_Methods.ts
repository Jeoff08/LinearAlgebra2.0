const topic = {
  id: "voting-methods",
  title: "Voting Methods",
  summary:
    "Different voting methods—plurality, Borda count, plurality with elimination, and pairwise comparison—can produce different winners from the exact same preference ballots.",
  details: `
When an election has only two candidates, simple majority rule (more than 50% of the votes) is clear and straightforward. When there are three or more candidates, however, voters can rank their preferences on a preference ballot, and several distinct methods exist to determine a winner.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PREFERENCE TABLES AND MAJORITY VS. PLURALITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A preference schedule (preference table) groups identical ranked ballots together, showing how many voters chose each ranking from 1st choice down to last choice.

• Majority Winner: A candidate who receives MORE than 50% of the first-place votes.
• Plurality Method: Each voter's first-place vote counts as 1 point; the candidate with the MOST first-place votes wins—even if that candidate does not have a majority (> 50%).

Worked Example 1 (Preference Table):
Suppose 37 voters rank three candidates (A, B, C) as follows:
  14 voters: 1st A, 2nd B, 3rd C
  12 voters: 1st B, 2nd C, 3rd A
  11 voters: 1st C, 2nd B, 3rd A

Under the Plurality Method:
  A has 14 first-place votes, B has 12, C has 11.
  Winner: Candidate A (even though 23 out of 37 voters—62%—ranked A last!).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. BORDA COUNT METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In the Borda Count Method, every ranking earns points. For n candidates:
• 1st place = n points (or n - 1 points)
• 2nd place = n - 1 points (or n - 2 points)
• ...
• Last place = 1 point (or 0 points)
(Both point scales always produce the exact same winner!)

Using the same 37-voter table above (3 points for 1st, 2 for 2nd, 1 for 3rd):
• A: 14(3) + 12(1) + 11(1) = 42 + 12 + 11 = 65 points
• B: 14(2) + 12(3) + 11(2) = 28 + 36 + 22 = 86 points
• C: 14(1) + 12(2) + 11(3) = 14 + 24 + 33 = 71 points
Winner under Borda Count: Candidate B!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. PLURALITY WITH ELIMINATION (INSTANT-RUNOFF VOTING)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In Plurality with Elimination:
Step 1: Check if any candidate has a majority (> 50%) of first-place votes. If yes, that candidate wins.
Step 2: If no majority exists, eliminate the candidate with the FEWEST first-place votes.
Step 3: Transfer those eliminated voters' ballots to their next highest-ranked remaining candidate, and recount. Repeat until a candidate achieves a majority.

Using the 37-voter table (majority requires 19 votes):
• Round 1: A = 14, B = 12, C = 11. No majority. Eliminate C (fewest, 11 votes).
• Round 2: C's 11 voters had B as their 2nd choice, so B gains 11 votes:
  A = 14, B = 12 + 11 = 23.
  Winner under Plurality with Elimination: Candidate B (with 23/37 > 50%).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PAIRWISE COMPARISON METHOD (COPELAND'S METHOD)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Every candidate is compared head-to-head against every other candidate:
• Win a head-to-head matchup = 1 point
• Tie = 0.5 points
• Loss = 0 points
With n candidates, there are n(n - 1) / 2 total matchups.

Using the 37-voter table:
• A vs. B: A is preferred by 14 voters; B is preferred by 12 + 11 = 23 voters -> B wins (1 pt).
• A vs. C: A is preferred by 14 voters; C is preferred by 12 + 11 = 23 voters -> C wins (1 pt).
• B vs. C: B is preferred by 14 + 12 = 26 voters; C is preferred by 11 voters -> B wins (1 pt).
Totals: B = 2 pts, C = 1 pt, A = 0 pts.
Winner under Pairwise Comparison: Candidate B!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Plurality counts only first-place votes; a candidate can win without a majority.
• Borda Count rewards broad consensus by assigning points to all ranked positions.
• Plurality with Elimination (instant runoff) drops the weakest candidate and redistributes votes until someone reaches a majority.
• Pairwise Comparison pits every pair of candidates head-to-head; a candidate who beats every other candidate head-to-head is called a Condorcet winner.
`,
  examples: [
    "In a 100-voter election, a majority requires at least 51 votes, whereas a plurality winner might win with 36 votes against 34 and 30.",
    "With 4 candidates using Borda Count (4, 3, 2, 1 points), a candidate with ten 1st-place and five 2nd-place votes earns 10(4) + 5(3) = 55 points.",
    "With 5 candidates, Pairwise Comparison requires 5(4)/2 = 10 head-to-head matchups.",
    "In Instant-Runoff Voting with 45 voters, the elimination rounds stop as soon as a candidate reaches 23 or more first-place votes.",
    "Different voting methods applied to the exact same ballots can legitimately yield different winners.",
  ],
};

export default topic;
