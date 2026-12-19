// filename: apportionment-methods.ts

const topic = {
  id: "apportionment-methods",
  title: "Apportionment Methods",
  summary:
    "Four classical apportionment methods Hamilton's, Jefferson's, Adams's, and Webster's use either largest remainders or modified divisors to assign whole-number seats.",
  details: `
Once standard quotas are calculated, we must turn fractional quotas into whole-number seat counts that sum to the exact total M. This is the apportionment problem, and it is one of the oldest and most consequential problems in applied mathematics. Four classic methods all developed by early American statesmen are used to solve this problem: Hamilton's, Jefferson's, Adams's, and Webster's. Each method produces a valid apportionment (whole-number seats that sum to M), but they can produce different apportionments from the same data, and the differences are not minor they can change which states gain or lose seats, and they were the subject of fierce political battles in the early United States.

The apportionment problem arises whenever a fixed number of seats must be divided among groups in proportion to their populations. The United States House of Representatives is the canonical example: the Constitution requires that seats be apportioned among the states according to their populations, and the total number of seats is fixed by law. The same problem arises in allocating delegates to a convention, seats on a school board, or resources among departments. The mathematical question is how to round the fractional quotas (which are exact proportions) into whole numbers without introducing bias, and the answer turns out to be surprisingly subtle.

The standard divisor and standard quota are the starting point of every method, and they are worth stating explicitly. The standard divisor SD is the total population P divided by the total number of seats M: SD = P/M. The standard quota SQ_i for group i is the group's population P_i divided by the standard divisor: SQ_i = P_i/SD = P_i × M/P. The standard quota is the exact share that the group would receive if fractional seats were allowed, and it is the quantity that every method attempts to round. The sum of the standard quotas is exactly M, by construction, so the rounding problem is a matter of distributing the fractional parts.

The four methods differ in how they handle the fractional parts, and the differences are the heart of the topic. Hamilton's method rounds every quota down and then distributes the leftover seats to the groups with the largest fractional parts. This is the "largest remainder" approach, and it has the intuitive appeal of being a direct rounding of the standard quotas. The divisor methods (Jefferson, Adams, and Webster) take a different approach: they adjust the divisor itself until the rounded quotas sum to M. Jefferson rounds down with a smaller divisor, Adams rounds up with a larger divisor, and Webster rounds to the nearest integer with a divisor near the standard one. The divisor methods are more complex to compute, but they have mathematical properties that the largest-remainder method lacks, and the choice among them is a choice among different notions of fairness.

The historical context is worth knowing because it explains why there are four methods and why the choice matters. Hamilton's method was proposed by Alexander Hamilton and was used in the early United States, but it was criticized for the "Alabama paradox" the possibility that increasing the total number of seats could cause a state to lose a seat. Jefferson's method was proposed by Thomas Jefferson and favored larger states; Adams's method was proposed by John Quincy Adams and favored smaller states; Webster's method was proposed by Daniel Webster and was nearly unbiased. The Huntington-Hill method, which uses a geometric mean, was adopted in 1941 and is still used today. The history is a case study in how mathematical choices have political consequences, and it is worth knowing because it shows that apportionment is not just a computation but a decision about fairness.

This topic covers the standard divisor and standard quota, Hamilton's method and the largest-remainder principle, the divisor methods and their rounding rules, the Jefferson, Adams, and Webster methods in detail, the Huntington-Hill method and its geometric-mean rounding, the biases of each method, the Alabama paradox and the quota rule, and a set of common errors that produce wrong apportionments or wrong seat counts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. HAMILTON'S METHOD (LARGEST REMAINDER METHOD)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Step 1: Calculate the standard divisor SD and each group's standard quota SQ.
Step 2: Give each group its Lower Quota (floor of SQ).
Step 3: If seats remain unassigned, award one extra seat at a time to the groups with the LARGEST fractional remainders (decimal parts) until all M seats are distributed.

Hamilton's method is the most intuitive of the four, because it is a direct rounding of the standard quotas. Every group first receives the whole-number part of its quota (the floor), and the leftover seats are distributed to the groups whose fractional parts are largest. The logic is that the groups with the largest fractional parts are the ones that were "shortchanged" the most by the rounding down, so they should receive the leftover seats first. The method is sometimes called the "largest remainder method" for this reason.

The fractional remainders are the decimal parts of the standard quotas, and they are the quantity that determines who gets the leftover seats. A group with a remainder of 0.87 is closer to receiving its next whole seat than a group with a remainder of 0.27, so the group with the 0.87 remainder gets the leftover seat first. The remainders are compared in descending order, and seats are awarded one at a time until all M seats are distributed.

The method always produces a valid apportionment the lower quotas sum to no more than M, and the leftover seats are exactly the difference between M and the sum of the lower quotas. The number of leftover seats is always less than the number of groups (since each group's remainder is less than 1, and the remainders sum to an integer), so the awarding process always terminates. The method is easy to compute and easy to explain, which is why it was popular in the early United States.

Worked Example 1 (Hamilton's method): Apportion 15 seats among three states with populations A = 2,580, B = 3,240, C = 4,180 (Total P = 10,000).
- SD = 10,000 / 15 = 666.67.
- SQ_A = 2,580 / 666.67 = 3.87 → Lower = 3, remainder = 0.87.
- SQ_B = 3,240 / 666.67 = 4.86 → Lower = 4, remainder = 0.86.
- SQ_C = 4,180 / 666.67 = 6.27 → Lower = 6, remainder = 0.27.
- Sum of lower quotas = 3 + 4 + 6 = 13 (2 seats left).
- Largest remainders: A (0.87) and B (0.86) each get +1 seat.
- Final Hamilton apportionment: A = 4, B = 5, C = 6.

The example is the standard Hamilton computation. The standard divisor is computed, the standard quotas are computed, the lower quotas are assigned, and the leftover seats are distributed to the largest remainders. The example is worth studying because it shows the full method in one problem, and because the final apportionment (4, 5, 6) is easy to verify (it sums to 15).

Worked Example 2 (Hamilton with three leftover seats): Apportion 10 seats among four states with populations A = 1,000, B = 2,000, C = 3,000, D = 4,000 (Total P = 10,000).
- SD = 10,000 / 10 = 1,000.
- SQ_A = 1.00, SQ_B = 2.00, SQ_C = 3.00, SQ_D = 4.00.
- All quotas are whole numbers, so the lower quotas are 1, 2, 3, 4 and the sum is 10.
- No leftover seats, so the apportionment is A = 1, B = 2, C = 3, D = 4.

The example shows the special case where all quotas are whole numbers. When the quotas are exact integers, Hamilton's method produces the exact apportionment with no leftover seats. The example is worth studying because it is the simplest possible Hamilton case, and because it shows that the method is well-defined even when the remainders are all zero.

Worked Example 3 (Hamilton with a tie for the last seat): Apportion 5 seats among three states with populations A = 1,000, B = 1,000, C = 1,000.
- SD = 3,000 / 5 = 600.
- SQ_A = 1,000 / 600 = 1.667, SQ_B = 1.667, SQ_C = 1.667.
- Lower quotas: 1, 1, 1 (sum = 3, 2 seats left).
- All remainders are 0.667, so all three states tie for the two leftover seats.
- A tie-breaking rule is needed (e.g., alphabetical order, or a random draw).

The example shows the tie case in Hamilton's method. When several states have the same remainder, the method does not specify which one gets the leftover seat, so a tie-breaking rule is needed. The example is worth studying because ties are possible and because the choice of tie-breaking rule can affect the outcome.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DIVISOR METHODS: JEFFERSON, ADAMS, AND WEBSTER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Instead of adjusting remainders, divisor methods adjust the Standard Divisor to a Modified Divisor (MD) so that the rounded modified quotas sum directly to M:

- Jefferson's Method (Round DOWN / Lower Quotas): Find a modified divisor MD (smaller than SD) such that rounding every modified quota (P_i / MD) DOWN gives a sum equal to M.
- Adams's Method (Round UP / Upper Quotas): Find a modified divisor MD (larger than SD) such that rounding every modified quota (P_i / MD) UP gives a sum equal to M.
- Webster's Method (Round to NEAREST): Find a modified divisor MD (near SD) such that rounding every modified quota (P_i / MD) to the NEAREST whole number (0.5 and above rounds up) gives a sum equal to M.
- Huntington-Hill Method (used by the U.S. House of Representatives since 1941): Rounds at the geometric mean √(L × U) rather than the arithmetic midpoint L + 0.5.

The divisor methods are worth understanding as a family because they share a common structure: choose a divisor, compute the modified quotas, round them according to the method's rule, and check whether the sum is M. If the sum is too small, decrease the divisor (which increases the quotas); if the sum is too large, increase the divisor (which decreases the quotas). The search for the right divisor is the computational work of the divisor methods, and it is the reason they are more involved than Hamilton's method.

The direction of the divisor adjustment is worth understanding because it is the source of each method's bias. Jefferson rounds down, so it needs a smaller divisor to make the quotas larger enough that the rounded-down sum reaches M. A smaller divisor inflates the quotas, and it inflates the larger quotas proportionally more than the smaller ones, so Jefferson's method tends to favor larger states. Adams rounds up, so it needs a larger divisor to make the quotas smaller enough that the rounded-up sum is not too large. A larger divisor deflates the quotas, and it deflates the smaller quotas proportionally more than the larger ones, so Adams's method tends to favor smaller states. Webster rounds to the nearest integer, which is a symmetric rule, so Webster's method is nearly unbiased.

The rounding rules are the defining feature of each divisor method, and they are worth stating precisely. Jefferson rounds down (floor), Adams rounds up (ceiling), Webster rounds to the nearest integer (with 0.5 rounding up), and Huntington-Hill rounds at the geometric mean √(L × U) rather than the arithmetic midpoint L + 0.5. The geometric-mean rule is more favorable to smaller states than Webster's rule, which is why Huntington-Hill was adopted as a compromise between the larger-state bias of Jefferson and the smaller-state bias of Adams.

Worked Example 4 (Jefferson's method): Using the same 3 states (A = 2,580, B = 3,240, C = 4,180; M = 15; SD = 666.67), find the Jefferson apportionment by trying MD = 600.
- A: 2,580 / 600 = 4.30 → 4.
- B: 3,240 / 600 = 5.40 → 5.
- C: 4,180 / 600 = 6.97 → 6.
- Sum = 4 + 5 + 6 = 15, so MD = 600 works.
- Jefferson apportionment: A = 4, B = 5, C = 6.

The example shows the Jefferson computation with a trial divisor. The divisor of 600 is smaller than the standard divisor of 666.67, which makes the quotas larger, and the rounded-down sum is exactly 15. The example is worth studying because it shows the trial-and-error nature of the divisor methods, and because the result (4, 5, 6) matches Hamilton's in this case though it does not always.

Worked Example 5 (Jefferson with a different divisor): Using the same three states, what happens if MD = 590 is tried?
- A: 2,580 / 590 = 4.37 → 4.
- B: 3,240 / 590 = 5.49 → 5.
- C: 4,180 / 590 = 7.08 → 7.
- Sum = 4 + 5 + 7 = 16, which is too many seats.
- So MD = 590 is too small; the correct divisor is between 590 and 600.

The example shows the effect of a divisor that is too small. The sum is 16, which exceeds the 15 seats, so the divisor must be increased. The example is worth studying because it shows the direction of the adjustment: if the rounded-down sum is too large, increase the divisor; if it is too small, decrease the divisor.

Worked Example 6 (Adams's method): Using the same three states (A = 2,580, B = 3,240, C = 4,180; M = 15; SD = 666.67), find the Adams apportionment by trying MD = 700.
- A: 2,580 / 700 = 3.69 → 4 (round up).
- B: 3,240 / 700 = 4.63 → 5 (round up).
- C: 4,180 / 700 = 5.97 → 6 (round up).
- Sum = 4 + 5 + 6 = 15, so MD = 700 works.
- Adams apportionment: A = 4, B = 5, C = 6.

The example shows the Adams computation with a trial divisor. The divisor of 700 is larger than the standard divisor, which makes the quotas smaller, and the rounded-up sum is exactly 15. The example is worth studying because it shows the Adams rounding rule (round up) and because the result (4, 5, 6) again matches the other methods in this case.

Worked Example 7 (Webster's method): Using the same three states (A = 2,580, B = 3,240, C = 4,180; M = 15; SD = 666.67), find the Webster apportionment by trying MD = SD = 666.67.
- A: 3.87 → 4 (round to nearest).
- B: 4.86 → 5 (round to nearest).
- C: 6.27 → 6 (round to nearest).
- Sum = 4 + 5 + 6 = 15, so MD = 666.67 works.
- Webster apportionment: A = 4, B = 5, C = 6.

The example shows the Webster computation with the standard divisor itself. The standard divisor produces quotas that already round to 15 seats, so no adjustment is needed. The example is worth studying because it shows the Webster rounding rule (round to nearest) and because it shows that the standard divisor sometimes works without modification.

Worked Example 8 (Webster rounding: 0.49 vs 0.50): A modified quota is 5.49. What does it round to under Webster's method? What about 5.50?
- 5.49 rounds to 5, because 0.49 is less than 0.5.
- 5.50 rounds to 6, because 0.50 rounds up under Webster's rule.
- The cutoff is exactly 0.5, and the rounding is to the nearest integer.

The example shows the Webster rounding rule at the critical cutoff. The 0.5 boundary is where the rounding decision changes, and the example is worth studying because the boundary is the source of the "round half up" convention and because it determines the outcome in close cases.

Worked Example 9 (Huntington-Hill rounding): A modified quota is 5.45. Under Huntington-Hill, what does it round to? (The geometric mean of 5 and 6 is √30 ≈ 5.477.)
- The quota of 5.45 is less than the geometric mean of 5.477, so it rounds down to 5.
- Under Webster's rule, 5.45 would round down to 5 as well (since 0.45 < 0.5), but the cutoff is different: 5.48 would round up under Huntington-Hill but down under Webster.
- The geometric mean cutoff is slightly higher than the arithmetic midpoint, which favors smaller states.

The example shows the Huntington-Hill rounding rule. The cutoff is the geometric mean of the two adjacent integers, not the arithmetic midpoint, and the difference matters for quotas near 0.5. The example is worth studying because it shows the subtle difference between Webster and Huntington-Hill, and because the geometric-mean cutoff is the reason Huntington-Hill favors smaller states.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. COMPARING THE METHODS AND THEIR BIASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The four methods can produce different apportionments from the same data, and the differences are not random each method has a systematic bias. Jefferson's method tends to favor larger states, Adams's method tends to favor smaller states, and Webster's method is nearly unbiased. Hamilton's method is unbiased in the sense that it does not systematically favor large or small states, but it has a different problem: the Alabama paradox, in which increasing the total number of seats can cause a state to lose a seat.

The bias of each method is worth understanding because it explains why the choice of method is a political decision, not just a mathematical one. Jefferson's smaller divisor inflates all quotas, but it inflates the larger quotas proportionally more, so large states gain. Adams's larger divisor deflates all quotas, but it deflates the smaller quotas proportionally more, so small states lose less. Webster's nearest-integer rounding is symmetric, so it does not systematically favor either group. The biases are the reason the methods were debated so fiercely, and they are the reason the choice of method is still a live issue in apportionment.

The Alabama paradox is the most famous pathology of Hamilton's method, and it is worth understanding as a warning about the largest-remainder approach. The paradox occurs when an increase in the total number of seats causes a state to lose a seat a result that seems impossible but is mathematically possible under Hamilton's method. The paradox is a consequence of the remainder ordering: when the total number of seats changes, the standard divisor changes, and the remainders change with it, so a state that had a large remainder under one total can have a small remainder under another. The paradox was a major argument against Hamilton's method, and it is one of the reasons the divisor methods were preferred.

The quota rule is another property that distinguishes the methods, and it is worth stating precisely. A method satisfies the quota rule if every state's final apportionment is either the floor or the ceiling of its standard quota (that is, it does not receive more than its upper quota or fewer than its lower quota). Hamilton's method always satisfies the quota rule, because it assigns the lower quota and then awards the leftover seats to the largest remainders. The divisor methods do not always satisfy the quota rule Jefferson can give a state more than its upper quota, and Adams can give a state less than its lower quota but they avoid the Alabama paradox. The trade-off between the quota rule and the paradox is the central theoretical issue in apportionment, and it is worth knowing because it explains why no method is universally accepted as "correct."

Worked Example 10 (Comparing methods): For the three states (A = 2,580, B = 3,240, C = 4,180; M = 15), all four methods give the same apportionment (4, 5, 6). When can the methods differ?
- The methods differ when the rounding decisions are close, or when the standard quotas have remainders near 0.5.
- In this example, the remainders are 0.87, 0.86, and 0.27, which are far enough from 0.5 that all methods agree.
- When remainders are near 0.5, the divisor methods can disagree with Hamilton, and with each other.

The example shows a case where the methods agree. The example is worth studying because it is a reminder that the methods do not always differ, and because the conditions for disagreement (remainders near 0.5) are worth knowing.

Worked Example 11 (Alabama paradox): State A has a population such that its standard quota is 3.49 when M = 10 and 3.51 when M = 11. Under Hamilton's method, can State A lose a seat when the total increases from 10 to 11?
- Under M = 10: A's lower quota is 3, and its remainder is 0.49. It gets the leftover seat only if 0.49 is among the largest remainders.
- Under M = 11: A's lower quota is 3, and its remainder is 0.51. It gets the leftover seat only if 0.51 is among the largest remainders.
- The paradox occurs if A gets a seat under M = 10 but not under M = 11, which is possible if the other states' remainders change unfavorably.
- The Alabama paradox is a real possibility under Hamilton's method.

The example describes the Alabama paradox. The paradox is not guaranteed in every case it requires specific population values but it is possible, and it was the reason Hamilton's method fell out of favor. The example is worth studying because the paradox is the most famous pathology in apportionment, and because it shows that a method that seems fair can violate basic monotonicity.

Worked Example 12 (Quota rule violation): Under Jefferson's method, can a state receive more than its upper quota?
- Yes. Jefferson's method rounds down with a smaller divisor, which inflates the quotas.
- If a state's standard quota is 4.2 and the modified divisor is small enough, the modified quota can exceed 4.5, and Jefferson's rounding down gives 4, which is within the quota rule. But if the modified quota exceeds 5, Jefferson gives 5, which is above the upper quota.
- Jefferson's method can violate the upper quota for large states, which is a consequence of its large-state bias.

The example shows how Jefferson's method can violate the quota rule. The violation is possible when the modified quota is pushed above the next integer, which happens for large states when the divisor is small. The example is worth studying because the quota rule is a basic fairness property, and because its violation is a serious criticism of Jefferson's method.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CHOOSING THE RIGHT METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The methods are not interchangeable, and the choice among them depends on the properties that are valued: the quota rule, the avoidance of the Alabama paradox, and the balance between large and small states.

• Use Hamilton's method when the largest-remainder principle is desired and the Alabama paradox is not a concern. Hamilton's method is simple, always satisfies the quota rule, and produces an apportionment that is a direct rounding of the standard quotas.

• Use Jefferson's method when the larger states' interests are to be favored, or when the divisor-method approach is preferred. Jefferson's method avoids the Alabama paradox but violates the upper quota for large states.

• Use Adams's method when the smaller states' interests are to be favored, or when the divisor-method approach is preferred. Adams's method avoids the Alabama paradox but violates the lower quota for small states.

• Use Webster's method when a nearly unbiased apportionment is desired. Webster's method is nearly unbiased, avoids the Alabama paradox, and is often considered the fairest of the classical methods.

• Use Huntington-Hill when the official U.S. House method is required, or when a compromise between the biases of Jefferson and Adams is desired. Huntington-Hill uses the geometric-mean rounding and is the current method for the U.S. House of Representatives.

Worked Example 13 (Choosing the method): For each situation, state which method is most appropriate and explain why.
- A small organization wants a simple, intuitive apportionment: Hamilton's method, because it is the easiest to compute and explain.
- A country wants to favor its larger states: Jefferson's method, because it systematically favors larger states.
- A country wants to favor its smaller states: Adams's method, because it systematically favors smaller states.
- A country wants a nearly unbiased apportionment: Webster's method, because it is nearly unbiased.
- The U.S. House of Representatives must apportion its seats: Huntington-Hill, because it is the method mandated by law since 1941.

The example shows the choice of method applied to five situations. In each case, the choice follows from the property that is valued. The example is worth studying because the choice is a decision, not a formula, and because the decision has political consequences.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the rounding rules or from confusing the divisor methods.

• Rounding the standard quotas without adjusting the divisor in the divisor methods. The divisor methods require a modified divisor, not the standard divisor, and the modified divisor is found by trial and error. Using the standard divisor and rounding gives the wrong apportionment in many cases.

• Adjusting the divisor in the wrong direction. If the rounded sum is too small, decrease the divisor (which increases the quotas); if the rounded sum is too large, increase the divisor (which decreases the quotas). Reversing the direction produces a divisor that makes the sum worse, not better.

• Using the wrong rounding rule for each method. Jefferson rounds down, Adams rounds up, Webster rounds to nearest, and Huntington-Hill rounds at the geometric mean. Using the wrong rule produces a completely different apportionment.

• Forgetting that the modified quotas must sum to M. The whole point of the divisor methods is to make the rounded quotas sum to M, and a divisor that does not achieve this is not the correct divisor.

• Confusing Hamilton's method with a divisor method. Hamilton's method adjusts the remainders, not the divisor. The divisor methods adjust the divisor, not the remainders. The two approaches are different, and mixing them up produces a wrong apportionment.

• Miscomputing the standard divisor. The standard divisor is P/M, where P is the total population and M is the total seats. Using the wrong total or the wrong seat count produces wrong quotas and a wrong apportionment.

• Confusing the lower quota with the upper quota. The lower quota is the floor of the standard quota, and the upper quota is the ceiling. Hamilton assigns the lower quotas first and then awards leftover seats; the divisor methods use rounding rules that may give the lower quota, the upper quota, or neither.

• Assuming all methods give the same apportionment. The methods can differ, especially when remainders are near 0.5. Assuming they agree without checking is a common error.

• Forgetting the tie-breaking rule. Ties can occur in Hamilton's method and in the divisor methods, and the method does not specify how to break them. A tie-breaking rule must be chosen, and the choice can affect the outcome.

• Reporting the apportionment without verifying the sum. The final apportionment must sum to M. A sum that does not equal M signals an arithmetic error or a wrong divisor.

Every one of these errors disappears if the method's rounding rule is applied correctly, the divisor is adjusted in the right direction, and the final sum is verified against M.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Hamilton's Method assigns lower quotas first, then awards leftover seats to the largest decimal remainders. It is simple, always satisfies the quota rule, but can suffer the Alabama paradox.

• Divisor methods adjust the divisor to MD so the rounded quotas sum to M:
  - Jefferson's Method rounds DOWN (uses MD ≤ SD) and tends to favor larger states.
  - Adams's Method rounds UP (uses MD ≥ SD) and tends to favor smaller states.
  - Webster's Method rounds to the NEAREST integer and is nearly unbiased.
  - Huntington-Hill Method rounds at the geometric mean √(L × U) and is the current U.S. House method.

• The standard divisor is SD = P/M, and the standard quota is SQ_i = P_i/SD. The sum of the standard quotas is exactly M.

• The divisor methods require trial and error to find the modified divisor: if the rounded sum is too small, decrease the divisor; if it is too large, increase the divisor.

• Jefferson's method tends to favor larger states; Adams's method tends to favor smaller states; Webster's method is nearly unbiased; Huntington-Hill is a compromise between the biases of Jefferson and Adams.

• The Alabama paradox is the possibility that increasing the total number of seats causes a state to lose a seat. It is possible under Hamilton's method but not under the divisor methods.

• The quota rule says that every state's final apportionment should be either the floor or the ceiling of its standard quota. Hamilton's method always satisfies the quota rule; the divisor methods do not always.

• The trade-off between the quota rule and the Alabama paradox is the central theoretical issue in apportionment: no method satisfies both, and the choice of method is a choice about which property to prioritize.

• The choice among the methods is a political decision, not just a mathematical one. The biases of the methods have real consequences for which states gain or lose seats, and the history of apportionment is a case study in how mathematical choices have political consequences.

• The U.S. House of Representatives has used the Huntington-Hill method since 1941, and the other methods are historical alternatives that illustrate the range of possible approaches to the apportionment problem.
`,
  examples: [
    "Hamilton's Method: if lower quotas sum to 48 for 50 seats, the 2 states with the highest decimal remainders each receive 1 extra seat.",
    "In Jefferson's Method, if the sum of rounded-down quotas is too small, decrease the modified divisor MD to make the quotas larger.",
    "In Adams's Method, if the sum of rounded-up quotas is too large, increase the modified divisor MD to make the quotas smaller.",
    "In Webster's Method, a modified quota of 5.49 rounds to 5, while 5.51 rounds to 6.",
    "The U.S. House of Representatives uses the Huntington-Hill method, a divisor method using geometric means.",
    "Apportion 15 seats among states with populations 2,580, 3,240, and 4,180: SD = 666.67, and the standard quotas are 3.87, 4.86, and 6.27.",
    "Hamilton's method for the three states: lower quotas 3, 4, 6 sum to 13, and the two largest remainders (0.87 and 0.86) each get a seat, giving 4, 5, 6.",
    "Jefferson's method with MD = 600 gives quotas 4.30, 5.40, and 6.97, which round down to 4, 5, 6 and sum to 15.",
    "Adams's method with MD = 700 gives quotas 3.69, 4.63, and 5.97, which round up to 4, 5, 6 and sum to 15.",
    "Webster's method with MD = SD = 666.67 gives quotas 3.87, 4.86, and 6.27, which round to 4, 5, 6 and sum to 15.",
    "When all standard quotas are whole numbers (e.g., 1.00, 2.00, 3.00, 4.00), no leftover seats remain and the apportionment is exact.",
    "A tie in Hamilton's method occurs when several states have the same remainder; a tie-breaking rule is needed.",
    "A modified quota of 5.45 rounds down under Huntington-Hill (geometric mean ≈ 5.477) but would also round down under Webster.",
    "A modified quota of 5.48 rounds up under Huntington-Hill (above 5.477) but down under Webster (below 5.5), showing the difference between the two methods.",
    "The Alabama paradox: increasing the total seats can cause a state to lose a seat under Hamilton's method.",
    "Jefferson's method can violate the upper quota for large states because its small divisor inflates the quotas.",
    "Adams's method can violate the lower quota for small states because its large divisor deflates the quotas.",
    "Webster's method is nearly unbiased because its nearest-integer rounding is symmetric.",
    "Huntington-Hill is a compromise between Jefferson's larger-state bias and Adams's smaller-state bias.",
    "Hamilton's method always satisfies the quota rule because it assigns lower quotas and then awards leftover seats to the largest remainders.",
    "The trade-off between the quota rule and the Alabama paradox is the central theoretical issue in apportionment.",
    "The choice of apportionment method is a political decision, not just a mathematical one, because the biases have real consequences.",
    "The standard divisor is P/M, and the standard quota is P_i/SD; the sum of the standard quotas is exactly M.",
    "If the rounded sum is too small, decrease the divisor; if it is too large, increase the divisor.",
    "The U.S. House of Representatives has used Huntington-Hill since 1941, but the other methods are historical alternatives that illustrate the range of possible approaches.",
    "A final apportionment must sum to M; a sum that does not equal M signals an arithmetic error or a wrong divisor.",
    "Ties in Hamilton's method or in the divisor methods require a tie-breaking rule, and the choice of rule can affect the outcome.",
    "The geometric mean √(L × U) is always between L and L + 0.5, which is why Huntington-Hill favors smaller states relative to Webster.",
  ],
};

export default topic;