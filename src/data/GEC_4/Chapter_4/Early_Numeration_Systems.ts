// filename: early-numeration-systems.ts

const topic = {
  id: "early-numeration-systems",
  title: "Early Numeration Systems",
  summary: "Explore additive, multiplicative, and positional numeration systems from ancient civilizations including Egyptian, Roman, Babylonian, and Mayan.",
  details: `
Before the Hindu-Arabic system became universal, ancient civilizations invented diverse ways to record numbers. Studying these early systems highlights the difference between additive, multiplicative, and positional numeration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. TYPES OF NUMERATION SYSTEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Additive System: The value of a numeral is simply the sum of the values of its symbols (order usually does not change the value).
• Multiplicative System: Uses multiplier symbols alongside base-power symbols (like 4 × 100) to avoid repeating symbols many times.
• Positional (Place-Value) System: The value of a symbol depends on its position in the numeral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. ANCIENT EGYPTIAN SYSTEM (ADDITIVE, BASE 10)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The Egyptians used hieroglyphs representing powers of 10:
• Staff (|) = 1
• Heel bone (∩) = 10
• Coil of rope (𓍢 / spiral) = 100
• Lotus flower = 1,000
• Pointing finger = 10,000
• Tadpole / Burbot fish = 100,000
• Astonished man = 1,000,000

To read an Egyptian numeral, simply add the values of all symbols shown.
Example: 2 lotus flowers + 3 spirals + 4 heel bones + 5 staffs
  = 2(1,000) + 3(100) + 4(10) + 5(1) = 2,345.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ROMAN NUMERAL SYSTEM (ADDITIVE WITH SUBTRACTIVE PRINCIPLE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Symbols:
  I = 1,  V = 5,  X = 10,  L = 50,  C = 100,  D = 500,  M = 1,000
  (A bar over a numeral multiplies its value by 1,000, e.g., V̄ = 5,000.)

Rules:
1. Additive Rule: When a symbol of smaller or equal value follows a larger one, add them (e.g., VI = 5 + 1 = 6; XVI = 10 + 5 + 1 = 16).
2. Subtractive Rule: When a smaller symbol precedes a larger one, subtract it. Only I, X, and C can be subtracted, and only in these six pairs:
   • IV = 4,  IX = 9
   • XL = 40, XC = 90
   • CD = 400, CM = 900

Worked Example 1: Convert MCMXCVIII to Hindu-Arabic.
  M = 1,000
  CM = 900
  XC = 90
  VIII = 8
  Total = 1,000 + 900 + 90 + 8 = 1998.

Worked Example 2: Convert 2,449 to Roman numerals.
  2,000 = MM,  400 = CD,  40 = XL,  9 = IX  →  MMCDXLIX.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. BABYLONIAN SYSTEM (POSITIONAL, BASE 60)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The Babylonians used a sexagesimal (base-60) positional system with only two cuneiform symbols:
• Vertical wedge (▼) = 1
• Corner wedge (◀) = 10

Place values are powers of 60: ..., 60² (3,600), 60¹ (60), 60⁰ (1).
A space separates place values. (Earlier Babylonian writing lacked a true zero, which could cause ambiguity.)

Worked Example 3: Convert the Babylonian numeral [◀▼▼] [◀◀◀▼] (base 60) to base 10.
  Left group (60¹ place): 10 + 2 = 12
  Right group (60⁰ place): 30 + 1 = 31
  Value = (12 × 60) + (31 × 1) = 720 + 31 = 751.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. MAYAN SYSTEM (MODIFIED BASE 20 WITH ZERO)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The Mayans wrote numerals vertically using three symbols:
• Dot (•) = 1
• Bar (—) = 5
• Shell = 0 (one of the earliest explicit zero symbols!)

Place values (bottom to top):
  1st (bottom): 1
  2nd: 20
  3rd: 18 × 20 = 360 (chosen to approximate the 365-day solar calendar!)
  4th: 18 × 20² = 7,200

Worked Example 4: A Mayan numeral has (from top to bottom): 2 dots, 1 bar + 3 dots, and a shell.
  Top (360s place): 2 × 360 = 720
  Middle (20s place): 8 × 20 = 160
  Bottom (1s place): 0 × 1 = 0
  Total = 720 + 160 + 0 = 880.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Egyptian: Base-10 additive system using hieroglyphs.
• Roman: Additive system with a subtractive principle (IV, IX, XL, XC, CD, CM).
• Babylonian: Base-60 positional system using wedges for 1 and 10.
• Mayan: Vertical modified base-20 system (1, 20, 360, 7200, ...) with a shell symbol for 0.
`,
  examples: [
    "Roman to Hindu-Arabic: CDXLIV = 400 + 40 + 4 = 444.",
    "Hindu-Arabic to Roman: 1,984 = 1000 + 900 + 80 + 4 = MCMLXXXIV.",
    "Egyptian: 1 lotus (1,000) + 4 coils (400) + 2 staffs (2) = 1,402.",
    "Babylonian (base 60): [2][15][40] = 2(3,600) + 15(60) + 40(1) = 7,200 + 900 + 40 = 8,140.",
    "Mayan (vertical 360, 20, 1): top = 1 bar (5), middle = 0 (shell), bottom = 2 bars + 1 dot (11) → 5(360) + 0(20) + 11(1) = 1,811.",
    "Why Roman numerals are hard for arithmetic: They lack place value and a zero.",
  ],
};

export default topic;
