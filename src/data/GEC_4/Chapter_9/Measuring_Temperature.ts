const topic = {
  id: "measuring-temperature",
  title: "Measuring Temperature",
  summary:
    "Temperature measures thermal energy using the Fahrenheit, Celsius, and Kelvin scales, with linear formulas allowing exact conversions among all three.",
  details: `
Temperature measures how hot or cold an object is, reflecting the average kinetic energy of its particles. Three temperature scales are widely used today: Fahrenheit (°F), Celsius (°C), and Kelvin (K).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE THREE TEMPERATURE SCALES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Fahrenheit (°F): Used primarily for weather, cooking, and everyday measurements in the United States.
  - Water freezes at 32°F
  - Water boils at 212°F
  - Normal human body temperature ≈ 98.6°F

• Celsius (°C): Used worldwide in everyday life and across the metric system.
  - Water freezes at 0°C
  - Water boils at 100°C
  - Normal human body temperature ≈ 37°C
  - Notice there are 100 degrees between freezing and boiling in Celsius, compared to 180 degrees (212 - 32) in Fahrenheit.

• Kelvin (K): The official SI unit of temperature, used in physics, chemistry, and astronomy.
  - Absolute zero (0 K, the coldest possible temperature where molecular motion ceases) = -273.15°C
  - Water freezes at 273.15 K (often approximated as 273 K)
  - Water boils at 373.15 K (approx. 373 K)
  - Note: Kelvin does NOT use a degree symbol (°); it is written simply as K.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONVERTING BETWEEN CELSIUS AND FAHRENHEIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Because the span between freezing and boiling is 180°F versus 100°C, the ratio is 180/100 = 9/5 (or 1.8), and the scales are offset by 32° at freezing:

• Celsius to Fahrenheit:
  F = (9/5)C + 32   or   F = 1.8C + 32

• Fahrenheit to Celsius:
  C = (5/9)(F - 32)

Worked Example 1:
Convert 25°C (a pleasant room/spring day) to Fahrenheit.
Step 1: Substitute C = 25 into F = 1.8C + 32:
  F = 1.8(25) + 32 = 45 + 32 = 77°F.

Worked Example 2:
A fever thermometer reads 102.2°F. What is this temperature in Celsius?
Step 1: Substitute F = 102.2 into C = (5/9)(F - 32):
  C = (5/9)(102.2 - 32) = (5/9)(70.2)
Step 2: Multiply:
  70.2 ÷ 9 = 7.8;  5 × 7.8 = 39°C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONVERTING BETWEEN CELSIUS AND KELVIN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
One degree Celsius has the exact same size as one Kelvin; the two scales are simply shifted by 273.15:
• Celsius to Kelvin:  K = C + 273.15
• Kelvin to Celsius:  C = K - 273.15

Worked Example 3:
Liquid nitrogen boils at 77.35 K. What is this temperature in degrees Celsius?
Step 1: Subtract 273.15:
  C = 77.35 - 273.15 = -195.8°C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. QUICK MENTAL BENCHMARKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Helpful everyday reference points:
• -40°C = -40°F (the only temperature where both scales match!)
• 0°C = 32°F (freezing point of water)
• 10°C = 50°F (cool jacket weather)
• 20°C = 68°F (comfortable room temperature)
• 30°C = 86°F (warm summer day)
• 37°C = 98.6°F (normal body temperature)
• 100°C = 212°F (boiling point of water)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Celsius sets 0°C at water's freezing point and 100°C at its boiling point; Fahrenheit sets them at 32°F and 212°F.
• Use F = (9/5)C + 32 to convert Celsius to Fahrenheit, and C = (5/9)(F - 32) to convert Fahrenheit to Celsius.
• Kelvin starts at absolute zero (-273.15°C) and uses the same step size as Celsius: K = C + 273.15.
`,
  examples: [
    "Convert 35°C to Fahrenheit: F = 1.8(35) + 32 = 63 + 32 = 95°F.",
    "Convert 68°F to Celsius: C = (5/9)(68 - 32) = (5/9)(36) = 20°C.",
    "Convert -40°C to Fahrenheit: F = 1.8(-40) + 32 = -72 + 32 = -40°F.",
    "Convert 100°C to Kelvin: K = 100 + 273.15 = 373.15 K.",
    "Convert 300 K to Celsius: C = 300 - 273.15 = 26.85°C.",
    "A baking recipe calling for 350°F corresponds to (5/9)(350 - 32) ≈ 176.7°C (usually set to 175°C or 180°C).",
  ],
};

export default topic;
