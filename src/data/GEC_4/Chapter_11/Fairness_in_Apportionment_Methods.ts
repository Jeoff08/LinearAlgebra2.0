const topic = {
  id: "fairness-in-apportionment-methods",
  title: "Fairness in Apportionment Methods",
  summary:
    "Apportionment methods are judged by the Quota Rule and three paradoxes (Alabama, Population, and New-States), leading to the Balinski-Young Impossibility Theorem.",
  details: `
Just as voting methods face fairness trade-offs, apportionment methods can exhibit surprising mathematical flaws called paradoxes or violate the Quota Rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE QUOTA RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Quota Rule: Every group's final seat count must be either its Lower Quota or its Upper Quota (computed using the Standard Divisor SD).

• Hamilton's Method ALWAYS satisfies the Quota Rule (by design, it starts at the Lower Quota and adds at most 1 seat to any group).
• Jefferson's, Adams's, and Webster's Methods CAN ALL VIOLATE the Quota Rule!
  - Jefferson's Method can give a large state MORE than its Upper Quota (Upper Quota violation).
  - Adams's Method can give a state LESS than its Lower Quota (Lower Quota violation).
  - Webster's Method can occasionally violate either, though rarely in practice.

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
   Adding a new state with its fair share of new seats (e.g., adding 5 seats for a state whose quota is 5) causes an existing state's seat count to shift—one old state loses a seat to another old state!

Divisor methods (Jefferson, Adams, Webster, Huntington-Hill) NEVER suffer from the Alabama, Population, or New-States paradoxes!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE BALINSKI-YOUNG IMPOSSIBILITY THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In 1982, mathematicians Michel Balinski and Peyton Young proved a theorem parallel to Arrow's theorem in voting:

Balinski-Young Impossibility Theorem:
It is mathematically IMPOSSIBLE for any apportionment method to simultaneously satisfy the Quota Rule AND avoid all three paradoxes (Alabama, Population, New-States) when there are 3 or more states.

Summary Comparison Table:
• Hamilton's Method:
  - Quota Rule: ALWAYS satisfied
  - Alabama / Population / New-States Paradoxes: CAN OCCUR
• Divisor Methods (Jefferson, Adams, Webster, Huntington-Hill):
  - Quota Rule: CAN BE VIOLATED
  - Alabama / Population / New-States Paradoxes: NEVER OCCUR

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• The Quota Rule requires each state to receive either its Lower Quota or Upper Quota.
• Hamilton's Method always obeys the Quota Rule, but can trigger the Alabama, Population, or New-States paradoxes.
• Divisor methods (Jefferson, Adams, Webster) are immune to the three paradoxes, but can violate the Quota Rule.
• The Balinski-Young Theorem proves no apportionment method can satisfy both the Quota Rule and all non-paradox conditions at once.
`,
  examples: [
    "Upper Quota Violation: A state has Standard Quota 10.2 (so U = 11), but Jefferson's Method awards it 12 seats.",
    "Alabama Paradox: Total seats increase from 50 to 51, yet State X's apportionment under Hamilton's Method drops from 7 to 6.",
    "Population Paradox: State A grows by 5% and State B grows by 1%, yet under Hamilton's Method State A loses a seat to State B.",
    "New-States Paradox: Adding a new state with 3 new seats causes an existing state to lose 1 seat to another existing state.",
    "Because divisor methods are free of paradoxes, the U.S. Congress switched from Hamilton's Method to divisor methods.",
  ],
};

export default topic;
