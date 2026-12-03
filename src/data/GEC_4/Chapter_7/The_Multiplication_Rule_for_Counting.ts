// filename: the-multiplication-rule-for-counting.ts

const topic = {
  id: "the-multiplication-rule-for-counting",
  title: "The Multiplication Rule for Counting",
  summary: "Use the Fundamental Counting Principle to count total outcomes across multi-stage decisions, with and without repetition.",
  details: `
When a task consists of a sequence of choices, listing every possible outcome by hand quickly becomes impractical. The Multiplication Rule for Counting—also called the Fundamental Counting Principle (FCP)—gives us a fast, exact way to count total possibilities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE FUNDAMENTAL COUNTING PRINCIPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
If a process can be broken into k sequential steps, where:
- Step 1 has n1 choices,
- Step 2 has n2 choices,
- ...
- Step k has nk choices,

then the total number of possible outcomes is:
  Total Outcomes = n1 × n2 × ... × nk

Worked Example (Outfits):
You have 4 shirts, 3 pairs of pants, and 2 pairs of shoes. How many different outfits can you make?
  Total outfits = 4 × 3 × 2 = 24.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. COUNTING WITH REPETITION VS. WITHOUT REPETITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Always check whether items can be reused (with replacement/repetition) or not (without replacement/repetition).

Worked Example (PINs and Passwords):
How many 4-digit PINs can be formed using the digits 0–9:
(a) If digits CAN be repeated?
    10 × 10 × 10 × 10 = 10^4 = 10,000 PINs.
(b) If digits CANNOT be repeated?
    10 × 9 × 8 × 7 = 5,040 PINs.

Worked Example (License Plates):
A license plate has 3 uppercase letters followed by 4 digits. Repetition is allowed.
  Total plates = 26 × 26 × 26 × 10 × 10 × 10 × 10 = 26^3 × 10^4 = 17,576 × 10,000 = 175,760,000.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. RESTRICTIONS AND SPECIAL CONDITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When a problem has restrictions (e.g., "must be even," "cannot start with 0"), handle the restricted positions FIRST!

Worked Example:
How many 3-digit EVEN numbers greater than or equal to 100 can be formed from the digits {1, 2, 3, 4, 5} if repetition is NOT allowed?
- Step 1 (Last digit, must be even): {2, 4} -> 2 choices.
- Step 2 (First digit, any remaining): 4 choices left.
- Step 3 (Middle digit, any remaining): 3 choices left.
Total = 2 × 4 × 3 = 24 numbers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Multiply the number of choices at each stage: n1 × n2 × ... × nk.
- With repetition: the number of choices stays the same at each step.
- Without repetition: the number of choices decreases by 1 at each step.
- Always fill the most restricted positions first before filling the remaining positions.
`,
  examples: [
    "A restaurant offers 3 appetizers, 5 entrees, and 4 desserts: 3 × 5 × 4 = 60 three-course meals.",
    "Flipping a coin 5 times yields 2 × 2 × 2 × 2 × 2 = 2^5 = 32 possible sequences.",
    "A 4-character password using digits 0–9 with repetition allowed has 10^4 = 10,000 possibilities.",
    "A 4-digit code using 0–9 without repetition has 10 × 9 × 8 × 7 = 5,040 possibilities.",
    "Arranging 5 different books on a shelf: 5 × 4 × 3 × 2 × 1 = 120 ways."
  ],
};

export default topic;
