// filename: standard-divisors-standard-quotas-and-the-apportionment-problem.ts

const topic = {
  id: "standard-divisors-standard-quotas-and-the-apportionment-problem",
  title: "Standard Divisors, Standard Quotas, and the Apportionment Problem",
  summary:
    "Apportionment divides a fixed number of indivisible seats proportionally among groups based on population, starting with the standard divisor and each group's standard quota.",
  details: `
The apportionment problem asks how to fairly divide a fixed number of identical, indivisible items (such as seats in a legislature, nurses on hospital shifts, or buses across routes) among groups of different sizes (such as states or departments) in proportion to their populations. It is one of the oldest problems in applied mathematics, and it is one of the most consequential: the apportionment of the U.S. House of Representatives is mandated by the Constitution, and the methods used to carry it out have been debated, revised, and litigated for more than two centuries.

The indivisibility of the seats is what makes the problem hard. If seats could be divided fractionally, the solution would be trivial: each group would receive its exact proportional share, and the sum of the shares would be exactly M. But a state cannot have 3.72 representatives, and a hospital cannot schedule 2.4 nurses. The seats must be whole numbers, and the whole numbers must sum to M. The apportionment problem is the problem of rounding the exact shares into whole numbers in a way that is as fair as possible.

The standard divisor and standard quota are the starting point of every apportionment method. The standard divisor SD is the average number of people represented by one seat: SD = P/M, where P is the total population and M is the total number of seats. The standard quota SQ_i for group i is the group's population divided by the standard divisor: SQ_i = P_i/SD. The standard quota is the exact share that the group would receive if fractional seats were allowed, and it is the quantity that every method attempts to round. The sum of the standard quotas is exactly M, by construction, which is why the rounding problem is a matter of distributing the fractional parts.

The lower quota and upper quota are the two whole numbers that bracket the standard quota. The lower quota L is the floor of the standard quota (rounded down), and the upper quota U is the ceiling (rounded up). If the standard quota is already a whole number, the lower and upper quotas are equal to it. The Quota Rule is the natural fairness expectation that every group's final apportionment should be either its lower quota or its upper quota, and it is the standard against which the apportionment methods are judged in the companion topic on fairness.

The core difficulty is the leftover-seat problem, and it is worth understanding because it is the reason the topic exists. When the lower quotas are summed, the total is usually less than M, because the fractional parts of the standard quotas have been discarded. The difference between M and the sum of the lower quotas is the number of leftover seats, and the apportionment problem is the problem of deciding which groups should receive them. The choice is not trivial: different methods give the leftover seats to different groups, and the differences can change which groups gain or lose seats. The companion topics on apportionment methods and on fairness in apportionment methods explore the different ways of solving this problem and the trade-offs among them.

This topic covers the core definitions of the standard divisor, standard quota, lower quota, and upper quota, the computation of each quantity with worked examples, the property that the standard quotas sum to M, the leftover-seat problem, the Quota Rule and its formal statement, the distinction between the standard quota and the final apportionment, the connection between apportionment and the real-world problems it models, and a set of common errors that produce wrong divisors, wrong quotas, or wrong conclusions about fairness.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE CORE DEFINITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we are apportioning M total seats among groups (states) with populations P₁, P₂, ..., Pₙ, and total population P = P₁ + P₂ + ... + Pₙ.

1. Standard Divisor (SD): The average number of people represented by one seat:
   SD = (Total Population) / (Total Number of Seats) = P / M

2. Standard Quota (SQ): The exact (usually fractional) number of seats a group deserves based on its population:
   SQ_i = (Group i's Population) / (Standard Divisor) = P_i / SD

3. Lower Quota (L) and Upper Quota (U): Because you cannot award a fraction of a seat (no one gets 3.72 representatives):
   - Lower Quota (L): The standard quota rounded DOWN to the nearest whole number (floor).
   - Upper Quota (U): The standard quota rounded UP to the nearest whole number (ceiling).
   (If a standard quota is already an exact whole number, then L = U = SQ.)

The standard divisor is worth understanding as a rate rather than just a number. It is the number of people per seat, and it has units of "people per seat." A standard divisor of 400 means that, on average, each seat represents 400 people. The divisor is the same for every group, which is what makes the apportionment proportional: a group with twice the population of another group has twice the standard quota.

The standard quota is worth understanding as the group's exact proportional share. It is the number of seats the group would receive if seats were divisible, and it is computed by dividing the group's population by the standard divisor. The standard quota has units of seats, and it is usually a decimal. The sum of the standard quotas is exactly M, which is the key property that makes the apportionment problem well-posed: the exact shares always add up to the total, so the only question is how to round them.

The lower and upper quotas are the two whole numbers that bracket the standard quota. The lower quota is the floor, and the upper quota is the ceiling. The difference between them is either 0 (if the standard quota is a whole number) or 1 (if it is not). The Quota Rule says that the final apportionment should be either the lower quota or the upper quota, and the rule is the standard fairness expectation that the apportionment methods are judged against.

Worked Example 1 (Computing the standard divisor): A country has 10,000,000 people and 200 seats. Find the standard divisor.
- SD = P / M = 10,000,000 / 200 = 50,000 people per seat.
- Interpretation: on average, each seat represents 50,000 people.

The example is the simplest standard-divisor computation. The total population is divided by the total number of seats, and the result is the number of people per seat. The example is worth studying because the standard divisor is the first quantity computed in every apportionment problem, and because the units (people per seat) clarify what the divisor represents.

Worked Example 2 (Computing a standard quota): Using the standard divisor from Worked Example 1 (SD = 50,000), find the standard quota for a state with a population of 385,000.
- SQ = P_i / SD = 385,000 / 50,000 = 7.70 seats.
- Interpretation: the state would receive 7.70 seats if seats were divisible.

The example is the simplest standard-quota computation. The state's population is divided by the standard divisor, and the result is the state's exact proportional share. The example is worth studying because the standard quota is the quantity that every apportionment method attempts to round, and because the decimal result (7.70) is typical of standard quotas.

Worked Example 3 (Computing lower and upper quotas): For a standard quota of 7.70, find the lower quota and the upper quota.
- Lower quota = floor(7.70) = 7.
- Upper quota = ceiling(7.70) = 8.
- The Quota Rule requires the final apportionment to be either 7 or 8.

The example shows the lower and upper quota computation. The floor and ceiling of the standard quota give the two whole numbers that bracket it, and the Quota Rule restricts the final apportionment to those two values. The example is worth studying because the lower and upper quotas are the basis for the Quota Rule, and because the computation is trivial once the standard quota is known.

Worked Example 4 (Standard quota that is already a whole number): A state has a standard quota of 12.00. Find its lower and upper quotas.
- Lower quota = 12, upper quota = 12.
- Since the standard quota is already a whole number, the lower and upper quotas are equal.
- The state's apportionment is 12, and the Quota Rule is satisfied trivially.

The example shows the special case where the standard quota is an exact integer. The lower and upper quotas are equal, and the Quota Rule is satisfied automatically. The example is worth studying because the integer case is easy to overlook, and because the equality of the lower and upper quotas is a useful check on the computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WORKED EXAMPLE: CALCULATING SD AND SQ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A college student senate has 20 seats to apportion among four academic divisions based on enrollment:
- Arts: 1,250 students
- Business: 2,400 students
- Science: 3,150 students
- Engineering: 1,200 students

Step 1: Find the total population P:
  P = 1,250 + 2,400 + 3,150 + 1,200 = 8,000 students.

Step 2: Find the Standard Divisor (SD):
  SD = 8,000 / 20 = 400 students per seat.

Step 3: Find each division's Standard Quota (SQ = Population / 400), Lower Quota, and Upper Quota:
- Arts:        1,250 / 400 = 3.125   (Lower = 3, Upper = 4)
- Business:    2,400 / 400 = 6.000   (Lower = 6, Upper = 6)
- Science:     3,150 / 400 = 7.875   (Lower = 7, Upper = 8)
- Engineering: 1,200 / 400 = 3.000   (Lower = 3, Upper = 3)

Notice the sum of the Standard Quotas:
  3.125 + 6.000 + 7.875 + 3.000 = 20.000 (always equals M!).
Notice the sum of the Lower Quotas:
  3 + 6 + 7 + 3 = 19 seats (1 seat short of 20!).
That leftover seat (or seats) is the heart of the apportionment problem: which division should get the extra seat Arts (0.125) or Science (0.875)?

The example is the standard full apportionment computation, and it is worth working through carefully because it shows every step of the problem. The total population is computed first, then the standard divisor, then the standard quotas, then the lower and upper quotas, and finally the sum of the lower quotas and the leftover seats. The example is worth studying because it shows the complete workflow in one problem, and because the leftover-seat problem is the motivation for the apportionment methods in the companion topic.

The example also illustrates the key property that the standard quotas sum to M. The sum is 3.125 + 6.000 + 7.875 + 3.000 = 20.000, which is exactly the total number of seats. The property is not a coincidence it follows from the definition of the standard divisor and it is worth verifying on every problem because an error in the standard divisor or in a standard quota will show up as a sum that is not M.

The example also illustrates the leftover-seat problem. The sum of the lower quotas is 19, which is one seat short of 20. The leftover seat must go to one of the divisions, and the choice is not obvious: Arts has a remainder of 0.125 and Science has a remainder of 0.875, so a natural choice is Science (the larger remainder), but other methods might choose differently. The choice is the subject of the apportionment methods topic, and the example is worth studying because it shows why the choice is not trivial.

Worked Example 5 (Full apportionment with a different total): A company has 10 delivery vans to apportion among four routes with average daily package counts of 120, 180, 250, and 450. Find the standard divisor, the standard quotas, and the lower and upper quotas.
- Total population: P = 120 + 180 + 250 + 450 = 1,000 packages.
- Standard divisor: SD = 1,000 / 10 = 100 packages per van.
- Standard quotas:
  - Route A: 120 / 100 = 1.20 (L = 1, U = 2).
  - Route B: 180 / 100 = 1.80 (L = 1, U = 2).
  - Route C: 250 / 100 = 2.50 (L = 2, U = 3).
  - Route D: 450 / 100 = 4.50 (L = 4, U = 5).
- Sum of standard quotas: 1.20 + 1.80 + 2.50 + 4.50 = 10.00.
- Sum of lower quotas: 1 + 1 + 2 + 4 = 8, so 2 seats are leftover.

The example shows a full apportionment computation with a different context. The packages-per-van interpretation makes the standard divisor concrete, and the leftover-seat problem is again visible (2 seats leftover). The example is worth studying because it shows the generality of the apportionment problem the same mathematics applies to delivery vans, nurses, buses, or legislative seats and because the computation is the same regardless of the context.

Worked Example 6 (Finding a missing population): In the student senate example, the total population is 8,000, the total seats are 20, and three divisions have populations 1,250, 2,400, and 3,150. Find the fourth division's population.
- Total of the three known populations: 1,250 + 2,400 + 3,150 = 6,800.
- Fourth population: 8,000 − 6,800 = 1,200.
- Check: the four populations sum to 8,000, which is the total.

The example shows a reverse computation: finding a missing population from the total. The computation is a simple subtraction, and the check confirms the result. The example is worth studying because reverse problems are common in apportionment, and because the total-population check is a useful habit.

Worked Example 7 (Finding a missing standard quota): In the student senate example, three divisions have standard quotas 3.125, 6.000, and 7.875. Find the fourth division's standard quota.
- Total of the three known quotas: 3.125 + 6.000 + 7.875 = 17.000.
- Fourth quota: 20 − 17 = 3.000.
- Check: the four quotas sum to 20, which is the total number of seats.

The example shows a reverse computation: finding a missing standard quota from the total. The computation uses the property that the standard quotas sum to M, and the check confirms the result. The example is worth studying because the sum-to-M property is the key check on any apportionment computation, and because the reverse problem is a good way to test understanding of the property.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE QUOTA RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A natural fairness expectation is the Quota Rule: Every group's final apportioned number of seats should be either its Lower Quota or its Upper Quota (never less than L and never more than U).

In the example above, Science has SQ = 7.875, so under the Quota Rule it should receive either 7 or 8 seats never 6 or 9.

The Quota Rule is worth understanding as the most basic fairness property of apportionment, and it is worth distinguishing from the other fairness properties in the companion topic. The Quota Rule says that the final apportionment should not be more than one seat away from the exact share. It is a proportionality condition, not a monotonicity condition: it does not say anything about what happens when populations change or seats are added or removed; it only says that the final number should be within one of the exact share.

The Quota Rule is satisfied by some methods and violated by others, and the companion topic on fairness explores which methods satisfy it and why. Hamilton's method always satisfies the Quota Rule because it starts at the lower quota and adds at most one seat to any group. The divisor methods (Jefferson, Adams, Webster, and Huntington-Hill) can violate the Quota Rule because their modified divisors can push the modified quotas outside the lower-upper range. The trade-off between the Quota Rule and the paradox-free properties is the central theme of the fairness topic, and the Quota Rule is the property that the largest-remainder method uniquely satisfies.

Worked Example 8 (Checking the Quota Rule): In the student senate example, Science has SQ = 7.875 and its final apportionment is 7. Does this satisfy the Quota Rule?
- Lower quota = 7, upper quota = 8.
- Final apportionment = 7, which is the lower quota.
- The Quota Rule is satisfied because 7 is between the lower and upper quotas.

The example shows a Quota Rule check that passes. The final apportionment is the lower quota, which is within the allowed range. The example is worth studying because the Quota Rule check is the standard fairness test, and because the check is easy to perform once the lower and upper quotas are known.

Worked Example 9 (Quota Rule violation): Suppose Science receives 9 seats instead of 7. Does this satisfy the Quota Rule?
- Lower quota = 7, upper quota = 8.
- Final apportionment = 9, which is greater than the upper quota.
- The Quota Rule is violated because 9 > 8.

The example shows a Quota Rule violation. The final apportionment is 9, which is above the upper quota of 8, so the Quota Rule is violated. The example is worth studying because the violation is what the fairness topic explores, and because the check is the same as in the previous example compare the final apportionment to the lower and upper quotas.

Worked Example 10 (Quota Rule with an integer quota): Business has SQ = 6.000 and receives 6 seats. Does this satisfy the Quota Rule?
- Lower quota = 6, upper quota = 6.
- Final apportionment = 6, which equals both the lower and upper quotas.
- The Quota Rule is satisfied because 6 is between the lower and upper quotas (in fact, it equals both).

The example shows the integer case of the Quota Rule. When the standard quota is a whole number, the lower and upper quotas are equal, and the only way to satisfy the Quota Rule is to receive exactly that number. The example is worth studying because the integer case is easy to overlook, and because the check is the same as in the non-integer case.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE SUM-TO-M PROPERTY AND ITS CONSEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard quotas always sum to exactly M, and the property is worth understanding because it is the foundation of every apportionment method.

  SQ₁ + SQ₂ + ... + SQₙ = M

The proof is a one-line computation: each standard quota is P_i/SD, so the sum is (P₁ + P₂ + ... + Pₙ)/SD = P/SD = P/(P/M) = M. The property is exact, not approximate, and it holds for every apportionment problem regardless of the number of groups or the number of seats.

The sum-to-M property has two important consequences. First, it means that the apportionment problem is well-posed: the exact shares always add up to the total, so the only question is how to round them. If the standard quotas did not sum to M, the problem would be ill-defined, because there would be no way to distribute the seats exactly. Second, it means that the sum of the lower quotas is always less than or equal to M, and the difference is the number of leftover seats. The leftover seats are the seats that must be assigned by the apportionment method, and the sum-to-M property guarantees that the number of leftover seats is an integer between 0 and n − 1 (where n is the number of groups).

The leftover-seat count is worth understanding because it determines the difficulty of the apportionment problem. If the sum of the lower quotas is exactly M, there are no leftover seats and the apportionment is determined. If the sum is less than M, there are leftover seats and the method must decide which groups receive them. The number of leftover seats is always less than the number of groups, because each group's fractional part is less than 1 and the fractional parts sum to an integer, so the sum of the fractional parts is an integer between 0 and n − 1.

Worked Example 11 (Verifying the sum-to-M property): In the student senate example, verify that the standard quotas sum to 20.
- 3.125 + 6.000 + 7.875 + 3.000 = 20.000.
- The sum is exactly 20, which is the total number of seats.
- The property is confirmed.

The example verifies the sum-to-M property on the student senate data. The sum is exactly 20, which is the total number of seats. The example is worth studying because the sum-to-M check is the most important verification in any apportionment computation, and because an error in the standard divisor or in a standard quota will show up as a sum that is not M.

Worked Example 12 (Counting the leftover seats): In the student senate example, the sum of the lower quotas is 19 and the total seats are 20. How many leftover seats are there?
- Leftover seats = M − (sum of lower quotas) = 20 − 19 = 1.
- There is 1 leftover seat, which must be assigned to one of the divisions.
- The number of leftover seats is always less than the number of groups (here, 4), which is 1 < 4.

The example shows the leftover-seat count. The difference between the total seats and the sum of the lower quotas is the number of leftover seats, and the example is worth studying because the leftover-seat count is the quantity that the apportionment methods must resolve.

Worked Example 13 (Leftover seats in the delivery-van example): In the delivery-van example (M = 10, lower quotas 1, 1, 2, 4), how many leftover seats are there?
- Sum of lower quotas = 1 + 1 + 2 + 4 = 8.
- Leftover seats = 10 − 8 = 2.
- There are 2 leftover seats, which must be assigned to two of the four routes.

The example shows the leftover-seat count in a different context. The sum of the lower quotas is 8, the total seats are 10, and the leftover seats are 2. The example is worth studying because the leftover-seat count is a property of the data, not of the method, and because the count is the same regardless of how the leftover seats are assigned.

Worked Example 14 (No leftover seats): Suppose a small apportionment problem has standard quotas 2.00, 3.00, and 5.00, with M = 10. How many leftover seats are there?
- Sum of lower quotas = 2 + 3 + 5 = 10.
- Leftover seats = 10 − 10 = 0.
- There are no leftover seats, and the apportionment is determined.

The example shows the special case where there are no leftover seats. The standard quotas are all integers, so the lower quotas sum to M and the apportionment is exact. The example is worth studying because the no-leftover case is the simplest case, and because it shows that the apportionment problem is trivial when the quotas are integers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE APPORTIONMENT PROBLEM IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The apportionment problem is not just a mathematical exercise it is a model of real-world problems in many domains. The U.S. House of Representatives is the canonical example, but the same mathematics applies to any situation in which a fixed number of indivisible resources must be divided proportionally among groups.

• Legislative apportionment: The U.S. House of Representatives, state legislatures, and city councils all apportion seats among districts based on population. The Constitution requires that seats be apportioned according to population, and the methods used have been debated since the founding.

• Resource allocation: Hospitals apportion nurses among shifts based on patient counts, schools apportion teachers among grades based on enrollment, and transit agencies apportion buses among routes based on ridership. The standard divisor and standard quota apply in each case, with the "population" being the relevant demand measure.

• Representation in organizations: Student senates, corporate boards, and international assemblies apportion votes or seats among member groups based on size. The same mathematics applies, and the same fairness questions arise.

The generality of the apportionment problem is worth emphasizing because it explains why the topic matters. The methods are not just for legislative seats they are for any situation in which proportional representation is required and the resources are indivisible. The same trade-offs (the Quota Rule, the paradoxes, the biases of the methods) apply in each case, and understanding them is a form of mathematical literacy that is useful in many domains.

Worked Example 15 (Apportionment in a hospital): A hospital has 30 nurses to apportion among four shifts with patient counts of 40, 60, 80, and 120. Find the standard divisor and the standard quotas.
- Total patients: P = 40 + 60 + 80 + 120 = 300.
- Standard divisor: SD = 300 / 30 = 10 patients per nurse.
- Standard quotas:
  - Shift A: 40 / 10 = 4.00 (L = 4, U = 4).
  - Shift B: 60 / 10 = 6.00 (L = 6, U = 6).
  - Shift C: 80 / 10 = 8.00 (L = 8, U = 8).
  - Shift D: 120 / 10 = 12.00 (L = 12, U = 12).
- Sum of quotas: 4 + 6 + 8 + 12 = 30, so there are no leftover seats.

The example shows the apportionment computation in a hospital context. The patient counts are the "populations," and the nurses are the "seats." The quotas are all integers, so the apportionment is exact and there are no leftover seats. The example is worth studying because it shows the generality of the apportionment problem and because the integer quotas make the computation clean.

Worked Example 16 (Apportionment in a school district): A school district has 50 teachers to apportion among four schools with enrollments of 320, 480, 560, and 640. Find the standard divisor, the standard quotas, and the number of leftover seats.
- Total enrollment: P = 320 + 480 + 560 + 640 = 2,000.
- Standard divisor: SD = 2,000 / 50 = 40 students per teacher.
- Standard quotas:
  - School A: 320 / 40 = 8.00 (L = 8, U = 8).
  - School B: 480 / 40 = 12.00 (L = 12, U = 12).
  - School C: 560 / 40 = 14.00 (L = 14, U = 14).
  - School D: 640 / 40 = 16.00 (L = 16, U = 16).
- Sum of quotas: 8 + 12 + 14 + 16 = 50, so there are no leftover seats.

The example shows the apportionment computation in a school context. The enrollments are the "populations," and the teachers are the "seats." The quotas are all integers, so the apportionment is exact. The example is worth studying because it shows the same mathematics in a different context, and because the integer quotas make the computation clean.

Worked Example 17 (Apportionment with leftover seats): A city has 15 buses to apportion among four routes with daily ridership of 1,200, 1,800, 2,400, and 3,600. Find the standard divisor, the standard quotas, and the number of leftover seats.
- Total ridership: P = 1,200 + 1,800 + 2,400 + 3,600 = 9,000.
- Standard divisor: SD = 9,000 / 15 = 600 riders per bus.
- Standard quotas:
  - Route A: 1,200 / 600 = 2.00 (L = 2, U = 2).
  - Route B: 1,800 / 600 = 3.00 (L = 3, U = 3).
  - Route C: 2,400 / 600 = 4.00 (L = 4, U = 4).
  - Route D: 3,600 / 600 = 6.00 (L = 6, U = 6).
- Sum of quotas: 2 + 3 + 4 + 6 = 15, so there are no leftover seats.

The example shows the apportionment computation in a transit context. The ridership is the "population," and the buses are the "seats." The quotas are all integers, so the apportionment is exact. The example is worth studying because it shows the same mathematics in a third context, and because the clean integer quotas make the computation easy to verify.

Worked Example 18 (Apportionment with a fractional quota): A city has 10 buses to apportion among four routes with daily ridership of 1,100, 1,900, 2,500, and 3,500. Find the standard divisor, the standard quotas, and the leftover seats.
- Total ridership: P = 1,100 + 1,900 + 2,500 + 3,500 = 9,000.
- Standard divisor: SD = 9,000 / 10 = 900 riders per bus.
- Standard quotas:
  - Route A: 1,100 / 900 = 1.222 (L = 1, U = 2).
  - Route B: 1,900 / 900 = 2.111 (L = 2, U = 3).
  - Route C: 2,500 / 900 = 2.778 (L = 2, U = 3).
  - Route D: 3,500 / 900 = 3.889 (L = 3, U = 4).
- Sum of quotas: 1.222 + 2.111 + 2.778 + 3.889 = 10.000.
- Sum of lower quotas: 1 + 2 + 2 + 3 = 8, so there are 2 leftover seats.

The example shows an apportionment problem with fractional quotas and leftover seats. The standard quotas are not integers, so the lower quotas sum to 8 and there are 2 leftover seats. The example is worth studying because the fractional quotas are the typical case, and because the leftover-seat problem is the motivation for the apportionment methods.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from miscomputing the standard divisor or confusing the standard quota with the final apportionment.

• Dividing the total population by the number of groups instead of the number of seats. The standard divisor is P/M, not P/n. Using the number of groups gives a divisor that is too large, and the standard quotas will be too small.

• Dividing the group population by the total population instead of the standard divisor. The standard quota is P_i/SD, not P_i/P. The latter gives a proportion, not a seat count.

• Confusing the standard quota with the final apportionment. The standard quota is the exact fractional share, and the final apportionment is the whole number assigned by the method. The two are different, and reporting the standard quota as the final apportionment is a category error.

• Forgetting to round down for the lower quota or up for the upper quota. The lower quota is the floor, and the upper quota is the ceiling. Rounding in the wrong direction produces a quota that does not bracket the standard quota, and the Quota Rule check becomes meaningless.

• Assuming the lower quotas always sum to M. The lower quotas sum to M only when all the standard quotas are integers. In general, the lower quotas sum to less than M, and the difference is the leftover seats.

• Forgetting to check that the standard quotas sum to M. The sum-to-M property is the most important check on an apportionment computation, and a sum that is not M signals an arithmetic error.

• Using the wrong total population. The total population is the sum of all the group populations, and using a partial sum or a rounded total produces wrong quotas.

• Confusing the Quota Rule with the paradoxes. The Quota Rule is about the final apportionment being within one seat of the exact share, while the paradoxes are about monotonicity (more seats, faster growth, or a new state causing a state to lose a seat). The two are different fairness properties.

• Reporting a fractional number of seats. The final apportionment must be a whole number, because seats are indivisible. Reporting 3.72 seats as the final answer is a category error, even though 3.72 is a valid standard quota.

• Assuming the Quota Rule is always satisfied. The Quota Rule is satisfied by Hamilton's method but can be violated by the divisor methods. Assuming the rule is satisfied without checking is a common error in the fairness analysis.

Every one of these errors disappears if the standard divisor is computed correctly, the standard quotas are verified to sum to M, and the distinction between the standard quota and the final apportionment is kept clear.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Apportionment distributes M indivisible seats proportionally across populations. The indivisibility of the seats is what makes the problem hard, because the exact shares are fractional.

• Standard Divisor: SD = Total Population / Total Seats. The standard divisor is the average number of people per seat, and it has units of people per seat.

• Standard Quota: SQ = Group Population / SD. The standard quota is the exact fractional share the group would receive if seats were divisible, and it has units of seats.

• Lower Quota rounds SQ down; Upper Quota rounds SQ up. The lower quota is the floor, and the upper quota is the ceiling. If SQ is an integer, L = U = SQ.

• The standard quotas always sum to M. This is the most important check on any apportionment computation, and an error in the standard divisor or in a standard quota will show up as a sum that is not M.

• The lower quotas usually sum to less than M, and the difference is the number of leftover seats. The apportionment problem is the problem of deciding which groups receive the leftover seats.

• The Quota Rule requires each group's final apportionment to be either its lower quota or its upper quota. The rule is the most basic fairness property of apportionment, and it is satisfied by Hamilton's method but can be violated by the divisor methods.

• Because standard quotas are rarely whole numbers, different apportionment methods exist to decide how to handle the fractional remainders. The methods differ in their rounding rules, their biases, and their fairness properties.

• The apportionment problem models real-world problems in many domains: legislative seats, hospital nurses, school teachers, and transit buses. The same mathematics applies in each case, and the same fairness questions arise.

• The standard divisor and standard quota are the starting point of every apportionment method. The methods in the companion topic Hamilton's, Jefferson's, Adams's, Webster's, and Huntington-Hill all begin with these quantities and differ in how they round them.

• The sum-to-M property guarantees that the leftover-seat count is an integer between 0 and n − 1, where n is the number of groups. The count is a property of the data, not of the method.

• The Quota Rule is a proportionality condition, not a monotonicity condition. It says the final apportionment should be within one seat of the exact share, but it says nothing about what happens when populations change or seats are added.
`,
  examples: [
    "If a country has 10,000,000 people and 200 seats, the Standard Divisor is 10,000,000 / 200 = 50,000 people per seat.",
    "A state with 385,000 people and SD = 50,000 has Standard Quota 385,000 / 50,000 = 7.70.",
    "For SQ = 7.70, the Lower Quota is 7 and the Upper Quota is 8.",
    "The sum of all standard quotas always equals the total number of seats M.",
    "For SQ = 12.00 (an exact integer), both Lower Quota and Upper Quota equal 12.",
    "In the student senate example (M = 20, P = 8,000), SD = 400, and the standard quotas are 3.125, 6.000, 7.875, and 3.000.",
    "The student senate lower quotas sum to 19, leaving 1 leftover seat.",
    "In the delivery-van example (M = 10, P = 1,000), SD = 100, and the standard quotas are 1.20, 1.80, 2.50, and 4.50.",
    "The delivery-van lower quotas sum to 8, leaving 2 leftover seats.",
    "A hospital with 30 nurses for 300 patients has SD = 10 patients per nurse, and the standard quotas are 4, 6, 8, and 12.",
    "A school district with 50 teachers for 2,000 students has SD = 40 students per teacher, and the standard quotas are 8, 12, 14, and 16.",
    "A city with 15 buses for 9,000 riders has SD = 600 riders per bus, and the standard quotas are 2, 3, 4, and 6.",
    "A city with 10 buses for 9,000 riders has SD = 900 riders per bus, and the standard quotas are 1.222, 2.111, 2.778, and 3.889.",
    "The city with 10 buses has lower quotas 1, 2, 2, and 3, which sum to 8, leaving 2 leftover seats.",
    "The Quota Rule requires a state with SQ = 7.70 to receive either 7 or 8 seats, never 6 or 9.",
    "If a state with SQ = 7.875 receives 9 seats, it violates the Quota Rule (upper quota is 8).",
    "If a state with SQ = 6.000 receives 6 seats, it satisfies the Quota Rule trivially (L = U = 6).",
    "The sum-to-M property is checked by adding all the standard quotas; the result must equal M exactly.",
    "The leftover-seat count is M minus the sum of the lower quotas, and it is always less than the number of groups.",
    "The apportionment problem is trivial when all standard quotas are integers, because the lower quotas sum to M and there are no leftover seats.",
    "The standard divisor has units of people per seat, and the standard quota has units of seats.",
    "Dividing the group population by the total population gives a proportion, not a seat count; the correct divisor is the standard divisor.",
    "Confusing the standard quota with the final apportionment is a category error; the standard quota is fractional, and the final apportionment is a whole number.",
    "The Quota Rule is a proportionality condition, while the paradoxes are monotonicity conditions; the two are different fairness properties.",
    "The apportionment problem models legislative seats, hospital nurses, school teachers, and transit buses, and the same mathematics applies in each case.",
    "The sum-to-M property is exact, not approximate, and it holds for every apportionment problem regardless of the number of groups or seats.",
  ],
};

export default topic;