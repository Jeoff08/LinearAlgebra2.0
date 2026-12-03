// filename: hindu-arabic-positional-system.ts

const topic = {
  id: "hindu-arabic-positional-system",
  title: "Hindu-Arabic Positional System",
  summary: "Understand the base-10 Hindu-Arabic numeration system, place values using powers of 10, expanded form, and the crucial role of zero as a placeholder.",
  details: `
The numeration system used worldwide today—using the ten digits 0, 1, 2, 3, 4, 5, 6, 7, 8, 9—is called the Hindu-Arabic positional system. Developed in India and transmitted to Europe through Arab mathematicians, its brilliance lies in combining just ten symbols with place value.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. KEY FEATURES OF THE HINDU-ARABIC SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Base 10 (Decimal System): Grouping is done in powers of 10. Ten units of any place value equal one unit of the next place to the left.
2. Ten Digits: Only ten symbols (0, 1, 2, 3, 4, 5, 6, 7, 8, 9) are needed to write any number, no matter how large or small.
3. Positional (Place Value): The value of a digit depends on its position in the numeral. For example, the digit 5 in 52 means 50, whereas in 5,200 it means 5,000.
4. Zero as a Placeholder: The digit 0 indicates an empty place value (e.g., in 407, the 0 shows there are zero tens, distinguishing 407 from 47).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PLACE VALUE CHART AND POWERS OF 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Each position represents a power of 10:
  ... | 10⁵ | 10⁴ | 10³ | 10² | 10¹ | 10⁰ | . | 10⁻¹ | 10⁻² | 10⁻³ | ...

Whole-number places (moving left from the decimal point):
• 10⁰ = 1 (Ones)
• 10¹ = 10 (Tens)
• 10² = 100 (Hundreds)
• 10³ = 1,000 (Thousands)
• 10⁴ = 10,000 (Ten-thousands)
• 10⁵ = 100,000 (Hundred-thousands)
• 10⁶ = 1,000,000 (Millions)

Decimal places (moving right from the decimal point):
• 10⁻¹ = 1/10 = 0.1 (Tenths)
• 10⁻² = 1/100 = 0.01 (Hundredths)
• 10⁻³ = 1/1,000 = 0.001 (Thousandths)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. EXPANDED FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Writing a number in expanded form shows the sum of each digit multiplied by its corresponding power of 10.

Worked Example 1: Write 46,083 in expanded form.
  46,083 = (4 × 10⁴) + (6 × 10³) + (0 × 10²) + (8 × 10¹) + (3 × 10⁰)
         = (4 × 10,000) + (6 × 1,000) + (0 × 100) + (8 × 10) + (3 × 1)
         = 40,000 + 6,000 + 80 + 3.

Worked Example 2: Write 305.47 in expanded form.
  305.47 = (3 × 10²) + (0 × 10¹) + (5 × 10⁰) + (4 × 10⁻¹) + (7 × 10⁻²)
         = 300 + 5 + 4/10 + 7/100.

Worked Example 3 (Reverse): Write (7 × 10⁵) + (2 × 10³) + (9 × 10⁰) in standard form.
Notice that 10⁴, 10², and 10¹ are missing, so we insert 0 as placeholders:
  702,009.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• The Hindu-Arabic system is a base-10 positional system using digits 0–9.
• A digit's value = (digit) × (place value power of 10).
• Zero is essential as a placeholder to keep all other digits in their proper positions.
`,
  examples: [
    "In 78,432, the digit 8 is in the thousands place (10³), so its value is 8 × 1,000 = 8,000.",
    "Expanded form of 5,902: (5 × 10³) + (9 × 10²) + (0 × 10¹) + (2 × 10⁰).",
    "Standard form of (3 × 10⁴) + (6 × 10²) + (5 × 10⁰) is 30,605.",
    "Expanded form of 12.35: (1 × 10¹) + (2 × 10⁰) + (3 × 10⁻¹) + (5 × 10⁻²).",
    "Zero as placeholder: In 1,040, zeros indicate no hundreds and no ones.",
    "10 times shift: Multiplying 45 by 10 shifts each digit one place to the left, giving 450.",
  ],
};

export default topic;
