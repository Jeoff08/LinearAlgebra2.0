// filename: fairness-in-apportionment-methods.ts

const topic = {
  id: "fairness-in-apportionment-methods",
  title: "Fairness in Apportionment Methods",
  summary:
    "Apportionment methods are judged by the Quota Rule and three paradoxes (Alabama, Population, and New-States), leading to the Balinski-Young Impossibility Theorem.",
  details: `
Just as voting methods face fairness trade-offs, apportionment methods can exhibit surprising mathematical flaws called paradoxes or violate the Quota Rule. This topic is the companion to the apportionment methods topic, and it answers the natural next question: now that we have four methods, which one is "fair"? The answer is more subtle than it first appears. Each of the four classical methods Hamilton's, Jefferson's, Adams's, and Webster's satisfies some fairness properties and violates others, and the trade-offs among them are not a matter of taste or political preference alone. They are mathematical, and they culminate in a theorem that says no apportionment method can be fair in every sense at once.

The Quota Rule is the first fairness property, and it is the one that most people would consider obvious. The standard quota for a state is the exact share it would receive if fractional seats were allowed, and the Quota Rule says that the state's final whole-number seat count should be either the floor or the ceiling of that exact share its lower quota or its upper quota. A state whose standard quota is 10.2 should receive either 10 seats or 11 seats, not 9 and not 12. The rule is a direct statement of proportionality: a state should not be rounded more than one seat away from its exact share, because anything more would be a serious distortion of the "one person, one vote" principle.

The paradoxes are the second family of fairness properties, and they are counterintuitive because they violate monotonicity the idea that more should not produce less. The Alabama paradox says that increasing the total number of seats can cause a state to lose a seat, which seems impossible but is mathematically possible under Hamilton's method. The Population paradox says that a state whose population grows faster than another state's can lose a seat to the slower-growing state, which violates the idea that faster growth should be rewarded. The New-States paradox says that adding a new state with its fair share of new seats can cause an existing state to lose a seat to another existing state, which violates the idea that the existing states should be unaffected by the addition. The three paradoxes are the most famous pathologies in apportionment, and they are the reason the divisor methods were preferred over Hamilton's method despite Hamilton's satisfaction of the Quota Rule.

The central tension is the trade-off between the Quota Rule and the paradoxes, and it is worth stating precisely because it is the heart of the topic. Hamilton's method satisfies the Quota Rule but can exhibit all three paradoxes. The divisor methods (Jefferson, Adams, Webster, and Huntington-Hill) never exhibit the paradoxes but can violate the Quota Rule. No method satisfies both, and the Balinski-Young Impossibility Theorem proves that this is not a failure of imagination it is a mathematical impossibility. The theorem is the apportionment analogue of Arrow's Impossibility Theorem in voting theory, and it says that any apportionment method with three or more states must sacrifice either the Quota Rule or one of the paradox-free properties. The choice among methods is therefore a choice about which fairness property to prioritize, and the choice is unavoidable.

The historical context is worth knowing because it explains why the theorem matters. The Alabama paradox was discovered in the 1880 U.S. Census, when increasing the House from 299 to 300 seats would have caused Alabama's seats to drop from 8 to 7 under Hamilton's method. The paradox was a scandal, and it led to the adoption of divisor methods. The Population and New-States paradoxes were discovered later, and they reinforced the case against Hamilton's method. The Balinski-Young theorem, proved in 1982, showed that the search for a method that satisfies all fairness properties was doomed from the start, and it settled the theoretical question that the historical debates had been circling for a century.

This topic covers the Quota Rule and its formal statement, the lower and upper quotas and their computation, the satisfaction and violation of the Quota Rule by each method, the three apportionment paradoxes and their definitions, the historical examples that motivated them, the properties of the divisor methods that make them paradox-free, the Balinski-Young Impossibility Theorem and its statement, the comparison of the methods across all fairness properties, and a set of common errors that produce wrong conclusions about fairness.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE QUOTA RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Quota Rule: Every group's final seat count must be either its Lower Quota or its Upper Quota (computed using the Standard Divisor SD).

The lower quota is the floor of the standard quota, and the upper quota is the ceiling. If a state's standard quota is SQ = 10.2, its lower quota is 10 and its upper quota is 11. The Quota Rule requires the final apportionment to be either 10 or 11, and a final apportionment of 9 or 12 would be a violation. The rule is worth stating with the exact inequality: a method satisfies the Quota Rule if, for every state i, the final apportionment a_i satisfies floor(SQ_i) ≤ a_i ≤ ceiling(SQ_i).

- Hamilton's Method ALWAYS satisfies the Quota Rule (by design, it starts at the Lower Quota and adds at most 1 seat to any group).
- Jefferson's, Adams's, and Webster's Methods CAN ALL VIOLATE the Quota Rule!
  - Jefferson's Method can give a large state MORE than its Upper Quota (Upper Quota violation).
  - Adams's Method can give a state LESS than its Lower Quota (Lower Quota violation).
  - Webster's Method can occasionally violate either, though rarely in practice.

The reason Hamilton's method always satisfies the Quota Rule is structural: the method assigns each state its lower quota, and then awards at most one extra seat to any state. Since the lower quota is the floor of the standard quota and one extra seat is the upper quota, the final apportionment is always either the floor or the ceiling. The property is a direct consequence of the method's construction, not an accident, and it is the main theoretical advantage of Hamilton's method.

The reason the divisor methods can violate the Quota Rule is also structural: the divisor methods adjust the divisor, which changes the modified quotas, and the rounded modified quotas are not constrained to be within one of the standard quotas. Jefferson's smaller divisor inflates the modified quotas, and for large states the inflation can push the modified quota above the upper quota, so the rounded-down result can exceed the upper quota. Adams's larger divisor deflates the modified quotas, and for small states the deflation can push the modified quota below the lower quota, so the rounded-up result can be below the lower quota. The violations are not accidents they are the price of the paradox-free properties, and the Balinski-Young theorem says the price is unavoidable.

Worked Example 1 (Computing lower and upper quotas): A state has a standard quota of 10.2. What are its lower and upper quotas, and what final apportionments satisfy the Quota Rule?
- Lower quota = floor(10.2) = 10.
- Upper quota = ceiling(10.2) = 11.
- The Quota Rule requires a final apportionment of 10 or 11; 9 and 12 violate the rule.

The example is the simplest illustration of the Quota Rule. The lower and upper quotas are computed from the standard quota, and the allowed final apportionments are the two integers between them. The example is worth studying because the Quota Rule is the central fairness property in the topic, and because the computation of the lower and upper quotas is the first step in checking whether a method satisfies it.

Worked Example 2 (Upper Quota violation): A state has a standard quota of 10.2 (so its upper quota is 11), but Jefferson's Method awards it 12 seats. Does this violate the Quota Rule?
- The upper quota is 11, and the final apportionment is 12.
- Since 12 > 11, the apportionment violates the upper quota.
- Jefferson's method can produce this violation for large states, because its small divisor inflates the modified quota above the upper quota.

The example shows a Jefferson upper-quota violation. The state's exact share is 10.2, but it receives 12 seats, which is two seats more than its upper quota. The example is worth studying because it shows the specific way Jefferson's method violates the Quota Rule, and because the violation is a serious fairness problem for the state that is over-represented (and for the states that are under-represented to compensate).

Worked Example 3 (Lower Quota violation): A state has a standard quota of 4.8 (so its lower quota is 4), but Adams's Method awards it 3 seats. Does this violate the Quota Rule?
- The lower quota is 4, and the final apportionment is 3.
- Since 3 < 4, the apportionment violates the lower quota.
- Adams's method can produce this violation for small states, because its large divisor deflates the modified quota below the lower quota.

The example shows an Adams lower-quota violation. The state's exact share is 4.8, but it receives 3 seats, which is one seat below its lower quota. The example is worth studying because it shows the specific way Adams's method violates the Quota Rule, and because the violation is the mirror image of the Jefferson violation it favors small states at the expense of fairness.

Worked Example 4 (Hamilton satisfies the Quota Rule): A state has a standard quota of 6.7. Under Hamilton's Method, what are the possible final apportionments, and do they satisfy the Quota Rule?
- Lower quota = 6, upper quota = 7.
- Hamilton's method assigns the lower quota (6) first, and may award one extra seat (giving 7) if the remainder is among the largest.
- The final apportionment is always 6 or 7, which satisfies the Quota Rule.

The example shows why Hamilton's method always satisfies the Quota Rule. The method's construction assign the lower quota, then award at most one extra seat guarantees that the final apportionment is within the quota range. The example is worth studying because it shows the structural reason for Hamilton's satisfaction of the rule, not just the fact.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE THREE APPORTIONMENT PARADOXES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Even though Hamilton's Method always obeys the Quota Rule, it suffers from three notorious paradoxes:

1. Alabama Paradox:
   Increasing the TOTAL number of seats M (with populations unchanged) causes a state to LOSE a seat!
   (Historical note: After the 1880 U.S. Census, increasing the House from 299 to 300 seats would have caused Alabama's seats to drop from 8 to 7 under Hamilton's method.)

2. Population Paradox:
   A state whose population grows FASTER than another state's population actually LOSES a seat to the slower-growing state.

3. New-States Paradox:
   Adding a new state with its fair share of new seats (e.g., adding 5 seats for a state whose quota is 5) causes an existing state's seat count to shift one old state loses a seat to another old state!

The three paradoxes are all violations of monotonicity, and they are worth understanding as different versions of the same underlying problem. The Alabama paradox is a violation of "more seats should not hurt any state." The Population paradox is a violation of "faster growth should not hurt a state relative to a slower-growing state." The New-States paradox is a violation of "adding a state should not change the relative apportionment of the existing states." Each paradox is counterintuitive, and each is a genuine possibility under Hamilton's method.

The Alabama paradox is the most famous of the three, and it is worth understanding at the level of the remainder ordering. When the total number of seats increases, the standard divisor changes (since SD = P/M and M has increased, SD decreases), and the standard quotas change with it. The remainders change too, and a state that had a large remainder under one total can have a small remainder under another. If the state's remainder falls out of the top group, it loses the extra seat it would have received, even though the total number of seats increased. The paradox is possible because the remainder ordering is not stable under changes in M, and it is a fundamental flaw of the largest-remainder approach.

The Population paradox is worth understanding as a comparison between two states over time. Suppose State A and State B both have populations that grow, and State A's population grows faster than State B's. Under Hamilton's method, State A can lose a seat to State B, even though State A's share of the total population increased. The paradox is possible because the standard divisor changes when the total population changes, and the remainders change with it, so a state that grew faster can still fall out of the top remainder group. The paradox is a violation of the idea that relative population growth should be rewarded.

The New-States paradox is worth understanding as a comparison between the existing states when a new state is added. Suppose a new state is added with a population such that its standard quota is exactly 5, and 5 new seats are added to accommodate it. The new state receives its 5 seats, as expected. But the addition changes the standard divisor (since both P and M change), and the remainders of the existing states change, so one existing state can lose a seat to another existing state. The paradox is a violation of the idea that the existing states should be unaffected by the addition of a new state with its fair share.

The divisor methods are immune to all three paradoxes, and the reason is structural. The divisor methods do not use remainders; they use a modified divisor and a rounding rule, and the rounding is applied to the modified quotas directly. When the total number of seats changes, the modified divisor changes, but the rounding rule is applied consistently, and the state's apportionment changes in the expected direction. The paradoxes are a pathology of the remainder approach, and the divisor methods avoid them by not using remainders at all.

Worked Example 5 (Alabama paradox): Total seats increase from 50 to 51, and under Hamilton's Method State X's apportionment drops from 7 to 6. Does this violate the expected behavior?
- Yes, it is the Alabama paradox.
- Increasing the total seats should not cause any state to lose a seat.
- The paradox is possible under Hamilton's method but not under the divisor methods.

The example shows the Alabama paradox in its simplest form. The total seats increase, but State X loses a seat, which violates the idea that more seats should not hurt any state. The example is worth studying because the paradox is the most famous pathology of Hamilton's method, and because the contrast with the divisor methods is the key to the topic.

Worked Example 6 (Population paradox): State A grows by 5% and State B grows by 1%, yet under Hamilton's Method State A loses a seat to State B. Does this violate the expected behavior?
- Yes, it is the Population paradox.
- A state that grows faster should not lose a seat to a state that grows slower.
- The paradox is possible under Hamilton's method but not under the divisor methods.

The example shows the Population paradox. State A grows faster than State B, but it loses a seat to State B, which violates the idea that faster growth should be rewarded. The example is worth studying because the paradox is a comparison over time, and because it shows that the standard divisor's change can have counterintuitive effects.

Worked Example 7 (New-States paradox): Adding a new state with 3 new seats causes an existing state to lose 1 seat to another existing state. Does this violate the expected behavior?
- Yes, it is the New-States paradox.
- Adding a new state with its fair share of new seats should not change the relative apportionment of the existing states.
- The paradox is possible under Hamilton's method but not under the divisor methods.

The example shows the New-States paradox. The new state receives its fair share, but an existing state loses a seat to another existing state, which violates the idea that the existing states should be unaffected. The example is worth studying because the paradox is a comparison between the existing states, and because it shows that the addition of a new state can have unintended consequences.

Worked Example 8 (Divisor methods avoid the paradoxes): Under Webster's Method, can the Alabama paradox occur?
- No. The divisor methods are immune to the Alabama, Population, and New-States paradoxes.
- The reason is structural: the divisor methods use a modified divisor and a consistent rounding rule, not a remainder ordering, so the paradoxes cannot arise.
- The immunity to the paradoxes is the main theoretical advantage of the divisor methods.

The example shows the divisor methods' immunity to the paradoxes. The immunity is a structural property, not an accident, and it is the reason the divisor methods are preferred despite their Quota Rule violations. The example is worth studying because it shows the trade-off between the Quota Rule and the paradox-free properties, and because the trade-off is the central theme of the topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE BALINSKI-YOUNG IMPOSSIBILITY THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In 1982, mathematicians Michel Balinski and Peyton Young proved a theorem parallel to Arrow's theorem in voting:

Balinski-Young Impossibility Theorem:
It is mathematically IMPOSSIBLE for any apportionment method to simultaneously satisfy the Quota Rule AND avoid all three paradoxes (Alabama, Population, New-States) when there are 3 or more states.

The theorem is the central result of the topic, and it is worth understanding as a statement about the limits of fairness. The theorem does not say that the four classical methods are flawed it says that any method is flawed, in the sense that no method can satisfy all the fairness properties at once. The impossibility is not a failure of the methods; it is a property of the problem. The theorem is the apportionment analogue of Arrow's Impossibility Theorem, and it is the reason the choice among methods is a choice among trade-offs rather than a search for the "correct" method.

The theorem's conditions are worth stating precisely. It applies when there are three or more states, which is the realistic case for any apportionment problem of interest. It requires the method to satisfy the Quota Rule, which is the most basic fairness property. And it requires the method to avoid all three paradoxes, which are the most basic monotonicity properties. The theorem says that no method can satisfy all of these conditions simultaneously, so any method must sacrifice at least one.

The theorem's consequences are worth spelling out. Hamilton's method satisfies the Quota Rule but fails the paradox-free condition (it exhibits all three paradoxes). The divisor methods satisfy the paradox-free condition but fail the Quota Rule (Jefferson can violate the upper quota, Adams can violate the lower quota, and Webster can violate either in rare cases). No method satisfies both, and the theorem says that this is not a coincidence but a necessity. The choice among methods is therefore a choice about which property to prioritize, and the choice has real consequences for which states gain or lose seats.

Summary Comparison Table:
- Hamilton's Method:
  - Quota Rule: ALWAYS satisfied
  - Alabama / Population / New-States Paradoxes: CAN OCCUR
- Divisor Methods (Jefferson, Adams, Webster, Huntington-Hill):
  - Quota Rule: CAN BE VIOLATED
  - Alabama / Population / New-States Paradoxes: NEVER OCCUR

The comparison table is the practical summary of the topic, and it is worth memorizing as a compact statement of the trade-off. The table has two rows and two columns: the rows are the method families (Hamilton and the divisor methods), and the columns are the fairness properties (the Quota Rule and the paradox-free condition). Each family satisfies one column and fails the other, and the table is the clearest way to see the trade-off.

Worked Example 9 (Applying the theorem): A state legislator proposes a new apportionment method that satisfies the Quota Rule and avoids the Alabama paradox. Can the method also avoid the Population and New-States paradoxes?
- No. By the Balinski-Young Impossibility Theorem, no method can satisfy the Quota Rule and avoid all three paradoxes.
- If the method satisfies the Quota Rule and avoids the Alabama paradox, it must fail either the Population paradox or the New-States paradox (or both).
- The theorem is a mathematical constraint, not a limitation of the proposer's imagination.

The example shows the theorem applied to a hypothetical proposal. The proposal is impossible by the theorem, and the example is worth studying because it shows the theorem's practical consequence: any proposal that claims to satisfy all the fairness properties is either mistaken or violates one of the conditions (for example, by having fewer than three states).

Worked Example 10 (Hamilton's trade-off): Hamilton's Method satisfies the Quota Rule but can exhibit the Alabama paradox. Is there a way to modify Hamilton's Method to avoid the Alabama paradox while keeping the Quota Rule?
- No. By the Balinski-Young theorem, no method can satisfy both the Quota Rule and the paradox-free condition.
- Any modification that avoids the Alabama paradox must sacrifice the Quota Rule.
- The trade-off is unavoidable, and Hamilton's method's satisfaction of the Quota Rule is the reason it cannot avoid the paradox.

The example shows the trade-off from Hamilton's side. The method's satisfaction of the Quota Rule is the source of its paradox vulnerability, and the two properties cannot be combined. The example is worth studying because it shows that the trade-off is not a matter of choosing a better method it is a matter of choosing which property to prioritize.

Worked Example 11 (Divisor methods' trade-off): Jefferson's Method avoids the three paradoxes but can violate the upper quota. Is there a way to modify Jefferson's Method to satisfy the Quota Rule while keeping the paradox-free property?
- No. By the Balinski-Young theorem, no method can satisfy both the Quota Rule and the paradox-free condition.
- Any modification that satisfies the Quota Rule must sacrifice the paradox-free property.
- The trade-off is unavoidable, and Jefferson's method's paradox-free property is the reason it can violate the Quota Rule.

The example shows the trade-off from the divisor methods' side. The methods' paradox-free property is the source of their Quota Rule vulnerability, and the two properties cannot be combined. The example is worth studying because it completes the symmetry of the trade-off: Hamilton sacrifices the paradoxes for the Quota Rule, and the divisor methods sacrifice the Quota Rule for the paradoxes.

Worked Example 12 (Choosing a method under the theorem): A country must choose an apportionment method. Its constitution requires the Quota Rule. Which method family should it use, and what does it sacrifice?
- The country should use Hamilton's method, because it is the only classical method that always satisfies the Quota Rule.
- The country must accept that the Alabama, Population, and New-States paradoxes can occur.
- The theorem says the country cannot have both, so the constitutional requirement forces the choice.

The example shows the theorem's consequence for a constitutional choice. The country's requirement of the Quota Rule forces it to use Hamilton's method, and the paradoxes are the price. The example is worth studying because it shows that the theorem is not just a mathematical curiosity it has real consequences for institutional design.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. COMPARING THE METHODS ACROSS ALL FAIRNESS PROPERTIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The four classical methods can be compared across all the fairness properties, and the comparison is the practical summary of the topic. The properties are the Quota Rule, the Alabama paradox, the Population paradox, and the New-States paradox, and the comparison shows which methods satisfy which properties.

• Hamilton's Method satisfies the Quota Rule and fails all three paradoxes (they can occur).
• Jefferson's Method fails the Quota Rule (upper-quota violation possible) and avoids all three paradoxes.
• Adams's Method fails the Quota Rule (lower-quota violation possible) and avoids all three paradoxes.
• Webster's Method fails the Quota Rule (rarely, but possible) and avoids all three paradoxes.
• Huntington-Hill Method fails the Quota Rule (rarely, but possible) and avoids all three paradoxes.

The comparison is worth understanding as a table, and the table is the practical takeaway of the topic. The Hamilton row satisfies the Quota Rule but fails the paradox column. The divisor rows satisfy the paradox column but fail the Quota Rule. The Balinski-Young theorem says that no row can satisfy both columns, and the table is the concrete illustration of the theorem.

The comparison also shows the differences among the divisor methods. All four divisor methods avoid the paradoxes, but they differ in how they violate the Quota Rule. Jefferson's method violates the upper quota (for large states), Adams's method violates the lower quota (for small states), and Webster's and Huntington-Hill's methods rarely violate either. The differences among the divisor methods are differences of bias, not differences of the fundamental trade-off, and the choice among them is a choice about which states to favor.

Worked Example 13 (Comparing two methods): Compare Hamilton's Method and Webster's Method on the Quota Rule and the Alabama paradox.
- Hamilton's Method: satisfies the Quota Rule, but the Alabama paradox can occur.
- Webster's Method: can violate the Quota Rule, but the Alabama paradox never occurs.
- The comparison is the trade-off in miniature: each method satisfies one property and fails the other.

The example compares the two methods on the two properties. The comparison is the trade-off in its simplest form, and the example is worth studying because it shows the trade-off without the complications of the other methods.

Worked Example 14 (Comparing two divisor methods): Compare Jefferson's Method and Adams's Method on the Quota Rule.
- Jefferson's Method can violate the upper quota (for large states).
- Adams's Method can violate the lower quota (for small states).
- Both methods avoid the three paradoxes, but their Quota Rule violations have opposite biases.

The example compares the two divisor methods on the Quota Rule. The comparison shows that the divisor methods are not identical they have opposite biases and the example is worth studying because the choice among the divisor methods is a choice about which states to favor.

Worked Example 15 (The full comparison): For each method, state whether it satisfies the Quota Rule and whether it avoids the three paradoxes.
- Hamilton: Quota Rule satisfied; paradoxes can occur.
- Jefferson: Quota Rule can be violated (upper); paradoxes avoided.
- Adams: Quota Rule can be violated (lower); paradoxes avoided.
- Webster: Quota Rule can be violated (rarely); paradoxes avoided.
- Huntington-Hill: Quota Rule can be violated (rarely); paradoxes avoided.
- The comparison is the full table, and the Balinski-Young theorem says that no method can satisfy both columns.

The example shows the full comparison across all methods. The comparison is the practical summary of the topic, and the example is worth studying because it consolidates the entire topic into a single table.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from confusing the Quota Rule with the paradoxes or from misremembering which method satisfies which property.

• Confusing the Quota Rule with the paradoxes. The Quota Rule is about the final apportionment being within one seat of the exact share, while the paradoxes are about monotonicity (more seats, faster growth, or a new state causing a state to lose a seat). The two are different properties, and a method can satisfy one and fail the other.

• Assuming Hamilton's method is "the fair one" because it satisfies the Quota Rule. Hamilton's method satisfies the Quota Rule but can exhibit all three paradoxes, which are serious fairness violations. The method is not unambiguously fair it is fair in one dimension and unfair in another.

• Assuming the divisor methods are "unfair" because they can violate the Quota Rule. The divisor methods avoid the paradoxes, which is a major fairness property. The methods are fair in one dimension and unfair in another, and the trade-off is the point.

• Misremembering which divisor method violates which quota. Jefferson's method violates the upper quota (for large states), Adams's method violates the lower quota (for small states), and Webster's and Huntington-Hill's methods rarely violate either. The distinctions are worth keeping straight.

• Forgetting that the Balinski-Young theorem requires three or more states. The theorem's impossibility applies only when there are at least three states, and with one or two states some methods may satisfy both properties. The condition is worth remembering because the theorem is often stated without it.

• Assuming the theorem says "no method is fair." The theorem says that no method satisfies all the fairness properties simultaneously. It does not say that the methods are arbitrary or that the choice does not matter it says that the choice is a trade-off, and the trade-off has real consequences.

• Confusing the Alabama paradox with the Population paradox. The Alabama paradox is about changing the total number of seats, while the Population paradox is about changing populations. The two are different scenarios, and mixing them up produces wrong conclusions.

• Confusing the Population paradox with the New-States paradox. The Population paradox is about existing states with changing populations, while the New-States paradox is about adding a new state. The two are different scenarios, and the distinction matters for the analysis.

• Assuming that the paradoxes are only theoretical. The Alabama paradox was actually observed in the 1880 U.S. Census, and the other paradoxes are genuine possibilities. The paradoxes are not hypothetical they have happened and can happen again.

• Forgetting the historical context. The paradoxes were discovered in the context of the U.S. House of Representatives, and the Balinski-Young theorem was proved in 1982. The history is worth knowing because it explains why the theorem matters and why the choice of method is a live issue.

Every one of these errors disappears if the properties are kept distinct, the methods are compared explicitly, and the Balinski-Young theorem is understood as a statement about trade-offs rather than a statement about the impossibility of fairness.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• The Quota Rule requires each state to receive either its Lower Quota or Upper Quota. A method that gives a state more than its upper quota or less than its lower quota violates the rule.

• Hamilton's Method always obeys the Quota Rule, but can trigger the Alabama, Population, or New-States paradoxes. The satisfaction of the Quota Rule is structural, and the paradox vulnerability is the price.

• Divisor methods (Jefferson, Adams, Webster, Huntington-Hill) are immune to the three paradoxes, but can violate the Quota Rule. Jefferson violates the upper quota (large states), Adams violates the lower quota (small states), and Webster and Huntington-Hill rarely violate either.

• The Alabama paradox is the possibility that increasing the total number of seats causes a state to lose a seat. It was observed in the 1880 U.S. Census and was a major argument against Hamilton's method.

• The Population paradox is the possibility that a state whose population grows faster than another state's loses a seat to the slower-growing state. It is a violation of the idea that faster growth should be rewarded.

• The New-States paradox is the possibility that adding a new state with its fair share of new seats causes an existing state to lose a seat to another existing state. It is a violation of the idea that the existing states should be unaffected by the addition.

• The Balinski-Young Impossibility Theorem proves that no apportionment method can simultaneously satisfy the Quota Rule and avoid all three paradoxes when there are three or more states.

• The theorem is the apportionment analogue of Arrow's Impossibility Theorem in voting theory, and it says that the choice among methods is a choice about which fairness property to prioritize.

• The choice among methods is not a search for the "correct" method it is a choice among trade-offs. Hamilton's method prioritizes the Quota Rule; the divisor methods prioritize the paradox-free properties.

• The U.S. House of Representatives uses the Huntington-Hill method, which is a divisor method that avoids the paradoxes and has a geometric-mean rounding rule that is a compromise between the biases of Jefferson and Adams.

• The history of apportionment is a case study in how mathematical choices have political consequences. The paradoxes were discovered in the context of the U.S. House, and the Balinski-Young theorem settled the theoretical question that the historical debates had been circling for a century.

• The Balinski-Young theorem does not say that fairness is impossible it says that fairness in all dimensions at once is impossible. The choice among methods is a choice about which dimensions of fairness to prioritize, and the choice has real consequences for which states gain or lose seats.
`,
  examples: [
    "Upper Quota Violation: A state has Standard Quota 10.2 (so U = 11), but Jefferson's Method awards it 12 seats.",
    "Lower Quota Violation: A state has Standard Quota 4.8 (so L = 4), but Adams's Method awards it 3 seats.",
    "Alabama Paradox: Total seats increase from 50 to 51, yet State X's apportionment under Hamilton's Method drops from 7 to 6.",
    "Population Paradox: State A grows by 5% and State B grows by 1%, yet under Hamilton's Method State A loses a seat to State B.",
    "New-States Paradox: Adding a new state with 3 new seats causes an existing state to lose 1 seat to another existing state.",
    "Because divisor methods are free of paradoxes, the U.S. Congress switched from Hamilton's Method to divisor methods.",
    "The Quota Rule requires a state with standard quota 10.2 to receive 10 or 11 seats, not 9 and not 12.",
    "Hamilton's Method satisfies the Quota Rule because it assigns the lower quota and awards at most one extra seat to any state.",
    "Jefferson's Method can violate the upper quota because its smaller divisor inflates the modified quotas above the upper quota for large states.",
    "Adams's Method can violate the lower quota because its larger divisor deflates the modified quotas below the lower quota for small states.",
    "Webster's Method and Huntington-Hill's Method rarely violate the Quota Rule, but they can in principle.",
    "The Alabama paradox was observed in the 1880 U.S. Census, when increasing the House from 299 to 300 seats would have caused Alabama to drop from 8 to 7 seats.",
    "The Balinski-Young Impossibility Theorem: no apportionment method can simultaneously satisfy the Quota Rule and avoid all three paradoxes with three or more states.",
    "The Balinski-Young theorem is the apportionment analogue of Arrow's Impossibility Theorem in voting theory.",
    "The theorem's conditions are: at least three states, the Quota Rule, and the avoidance of all three paradoxes. No method can satisfy all three conditions.",
    "Hamilton's Method satisfies the Quota Rule and can exhibit all three paradoxes; the divisor methods avoid the paradoxes and can violate the Quota Rule.",
    "The trade-off between the Quota Rule and the paradox-free property is unavoidable, and the choice among methods is a choice about which property to prioritize.",
    "The U.S. House of Representatives uses the Huntington-Hill method, which is a divisor method that avoids the paradoxes and has a geometric-mean rounding rule.",
    "The choice among the divisor methods is a choice about which states to favor: Jefferson favors large states, Adams favors small states, and Webster is nearly unbiased.",
    "A proposal that claims to satisfy both the Quota Rule and all three paradoxes is impossible by the Balinski-Young theorem, unless it has fewer than three states.",
    "The historical paradoxes were discovered in the context of the U.S. House, and the Balinski-Young theorem settled the theoretical question in 1982.",
    "The Quota Rule is a proportionality property, while the paradoxes are monotonicity properties; the two are different and a method can satisfy one and fail the other.",
    "Confusing the Quota Rule with the paradoxes is the most common error in the topic; the two are distinct fairness properties.",
    "The Alabama paradox is about changing the total seats, the Population paradox is about changing populations, and the New-States paradox is about adding a new state three different scenarios.",
    "A method that satisfies the Quota Rule and avoids the Alabama paradox must still fail either the Population or the New-States paradox, by the Balinski-Young theorem.",
    "The choice among apportionment methods is a choice among trade-offs, not a search for the 'correct' method; the Balinski-Young theorem is the proof of this.",
    "The paradoxes are not hypothetical the Alabama paradox was actually observed in 1880, and the other paradoxes are genuine possibilities.",
  ],
};

export default topic;