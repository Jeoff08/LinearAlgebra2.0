const topic = {
  id: "standard-divisors-standard-quotas-and-the-apportionment-problem",
  title: "Standard Divisors, Standard Quotas, and the Apportionment Problem",
  summary:
    "Apportionment divides a fixed number of indivisible seats proportionally among groups based on population, starting with the standard divisor and each group's standard quota.",
  details: `
The apportionment problem asks how to fairly divide a fixed number of identical, indivisible items (such as seats in a legislature, nurses on hospital shifts, or buses across routes) among groups of different sizes (such as states or departments) in proportion to their populations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE CORE DEFINITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Suppose we are apportioning M total seats among groups (states) with populations P1, P2, ..., Pn, and total population P = P1 + P2 + ... + Pn.

1. Standard Divisor (SD):
   The average number of people represented by one seat:
     SD = (Total Population) / (Total Number of Seats) = P / M

2. Standard Quota (SQ):
   The exact (usually fractional) number of seats a group deserves based on its population:
     SQ_i = (Group i's Population) / (Standard Divisor) = P_i / SD

3. Lower Quota (L) and Upper Quota (U):
   Because you cannot award a fraction of a seat (no one gets 3.72 representatives):
   • Lower Quota (L): The standard quota rounded DOWN to the nearest whole number (floor).
   • Upper Quota (U): The standard quota rounded UP to the nearest whole number (ceiling).
   (If a standard quota is already an exact whole number, then L = U = SQ.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WORKED EXAMPLE: CALCULATING SD AND SQ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A college student senate has 20 seats to apportion among four academic divisions based on enrollment:
• Arts: 1,250 students
• Business: 2,400 students
• Science: 3,150 students
• Engineering: 1,200 students

Step 1: Find the total population P:
  P = 1,250 + 2,400 + 3,150 + 1,200 = 8,000 students.

Step 2: Find the Standard Divisor (SD):
  SD = 8,000 / 20 = 400 students per seat.

Step 3: Find each division's Standard Quota (SQ = Population / 400), Lower Quota, and Upper Quota:
• Arts:        1,250 / 400 = 3.125   (Lower = 3, Upper = 4)
• Business:    2,400 / 400 = 6.000   (Lower = 6, Upper = 6)
• Science:     3,150 / 400 = 7.875   (Lower = 7, Upper = 8)
• Engineering: 1,200 / 400 = 3.000   (Lower = 3, Upper = 3)

Notice the sum of the Standard Quotas:
  3.125 + 6.000 + 7.875 + 3.000 = 20.000 (always equals M!).
Notice the sum of the Lower Quotas:
  3 + 6 + 7 + 3 = 19 seats (1 seat short of 20!).
That leftover seat (or seats) is the heart of the apportionment problem: which division should get the extra seat—Arts (0.125) or Science (0.875)?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE QUOTA RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A natural fairness expectation is the Quota Rule:
Every group's final apportioned number of seats should be either its Lower Quota or its Upper Quota (never less than L and never more than U).

In the example above, Science has SQ = 7.875, so under the Quota Rule it should receive either 7 or 8 seats—never 6 or 9.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Apportionment distributes M indivisible seats proportionally across populations.
• Standard Divisor: SD = Total Population / Total Seats.
• Standard Quota: SQ = Group Population / SD.
• Lower Quota rounds SQ down; Upper Quota rounds SQ up.
• Because standard quotas are rarely whole numbers, different apportionment methods exist to decide how to handle the fractional remainders.
`,
  examples: [
    "If a country has 10,000,000 people and 200 seats, the Standard Divisor is 10,000,000 / 200 = 50,000 people per seat.",
    "A state with 385,000 people and SD = 50,000 has Standard Quota 385,000 / 50,000 = 7.70.",
    "For SQ = 7.70, the Lower Quota is 7 and the Upper Quota is 8.",
    "The sum of all standard quotas always equals the total number of seats M (up to rounding).",
    "For SQ = 12.00 (an exact integer), both Lower Quota and Upper Quota equal 12.",
  ],
};

export default topic;
