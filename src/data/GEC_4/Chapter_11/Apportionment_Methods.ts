const topic = {
  id: "apportionment-methods",
  title: "Apportionment Methods",
  summary:
    "Four classical apportionment methods—Hamilton's, Jefferson's, Adams's, and Webster's—use either largest remainders or modified divisors to assign whole-number seats.",
  details: `
Once standard quotas are calculated, we must turn fractional quotas into whole-number seat counts that sum to the exact total M. Four classic methods—all developed by early American statesmen—are used to solve this problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. HAMILTON'S METHOD (LARGEST REMAINDER METHOD)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Step 1: Calculate the standard divisor SD and each group's standard quota SQ.
Step 2: Give each group its Lower Quota (floor of SQ).
Step 3: If seats remain unassigned, award one extra seat at a time to the groups with the LARGEST fractional remainders (decimal parts) until all M seats are distributed.

Worked Example 1 (Hamilton's Method):
Apportion 15 seats among three states with populations A = 2,580, B = 3,240, C = 4,180 (Total P = 10,000).
• SD = 10,000 / 15 = 666.67.
• SQ_A = 2,580 / 666.67 = 3.87  -> Lower = 3, remainder = 0.87
• SQ_B = 3,240 / 666.67 = 4.86  -> Lower = 4, remainder = 0.86
• SQ_C = 4,180 / 666.67 = 6.27  -> Lower = 6, remainder = 0.27
Sum of lower quotas = 3 + 4 + 6 = 13 (2 seats left).
Largest remainders: A (0.87) and B (0.86) each get +1 seat.
Final Hamilton apportionment: A = 4, B = 5, C = 6.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DIVISOR METHODS: JEFFERSON, ADAMS, AND WEBSTER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Instead of adjusting remainders, divisor methods adjust the Standard Divisor to a Modified Divisor (MD) so that the rounded modified quotas sum directly to M:

• Jefferson's Method (Round DOWN / Lower Quotas):
  Find a modified divisor MD (smaller than SD) such that rounding every modified quota (P_i / MD) DOWN gives a sum equal to M.

• Adams's Method (Round UP / Upper Quotas):
  Find a modified divisor MD (larger than SD) such that rounding every modified quota (P_i / MD) UP gives a sum equal to M.

• Webster's Method (Round to NEAREST):
  Find a modified divisor MD (near SD) such that rounding every modified quota (P_i / MD) to the NEAREST whole number (0.5 and above rounds up) gives a sum equal to M.

• Huntington-Hill Method (used by the U.S. House of Representatives since 1941):
  Rounds at the geometric mean sqrt(L × U) rather than the arithmetic midpoint L + 0.5.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WORKED EXAMPLE 2: JEFFERSON'S & WEBSTER'S METHODS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Using the same 3 states (A = 2,580, B = 3,240, C = 4,180; M = 15; SD = 666.67):

Jefferson's Method (round DOWN):
Try MD = 600:
• A: 2,580 / 600 = 4.30 -> 4
• B: 3,240 / 600 = 5.40 -> 5
• C: 4,180 / 600 = 6.97 -> 6
Sum = 4 + 5 + 6 = 15! (Works!)
Jefferson apportionment: A = 4, B = 5, C = 6. (Notice that if MD = 590, C would get 7!)

Webster's Method (round to NEAREST):
With SD = 666.67, the rounded quotas are 3.87 -> 4, 4.86 -> 5, 6.27 -> 6.
Sum = 4 + 5 + 6 = 15!
Because SD itself already sums to 15 when rounded to the nearest integer, MD = SD = 666.67 works immediately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Hamilton's Method assigns lower quotas first, then awards leftover seats to the largest decimal remainders.
• Divisor methods adjust the divisor to MD so the rounded quotas sum to M:
  - Jefferson's Method rounds DOWN (uses MD <= SD).
  - Adams's Method rounds UP (uses MD >= SD).
  - Webster's Method rounds to the NEAREST integer.
• Jefferson's Method tends to favor larger states; Adams's Method tends to favor smaller states; Webster's is nearly unbiased.
`,
  examples: [
    "Hamilton's Method: if lower quotas sum to 48 for 50 seats, the 2 states with the highest decimal remainders each receive 1 extra seat.",
    "In Jefferson's Method, if the sum of rounded-down quotas is too small, decrease the modified divisor MD to make the quotas larger.",
    "In Adams's Method, if the sum of rounded-up quotas is too large, increase the modified divisor MD to make the quotas smaller.",
    "In Webster's Method, a modified quota of 5.49 rounds to 5, while 5.51 rounds to 6.",
    "The U.S. House of Representatives uses the Huntington-Hill method, a divisor method using geometric means.",
  ],
};

export default topic;
