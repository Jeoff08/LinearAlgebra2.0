const topic = {
  id: "measuring-volume",
  title: "Measuring Volume",
  summary:
    "Volume measures three-dimensional space in cubic units, while capacity measures the fluid a container can hold—connected in the metric system by 1 cm^3 = 1 mL and 1 dm^3 = 1 L.",
  details: `
Volume measures the amount of three-dimensional space occupied by an object or enclosed within a container. Capacity refers specifically to the amount of liquid or pourable substance a container can hold. In the metric system, volume and capacity are directly and elegantly linked.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CUBIC UNITS AND CONVERTING VOLUME
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A cubic unit is a cube whose edges each have a length of 1 unit:
• 1 cm^3 (cubic centimeter, often written cc in medicine) is a 1 cm × 1 cm × 1 cm cube.
• 1 m^3 (cubic meter) is a 1 m × 1 m × 1 m cube.

Crucial Rule for Converting Volume Units:
When converting VOLUME units, you must cube the linear conversion factor (k^3)!
For example, since 1 m = 100 cm:
  1 m^3 = (100 cm)^3 = 100 × 100 × 100 cm^3 = 1,000,000 cm^3.

Similarly, since 1 cm = 10 mm:
  1 cm^3 = (10 mm)^3 = 1,000 mm^3.

Each single step on the metric prefix ladder shifts the decimal point by 3 places for volume!

Worked Example 1:
Convert 0.045 m^3 to cubic centimeters (cm^3).
Step 1: 1 m^3 = 1,000,000 cm^3.
Step 2: Multiply: 0.045 × 1,000,000 = 45,000 cm^3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONNECTING VOLUME AND CAPACITY IN THE METRIC SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The metric system defines capacity directly from cubic length units:
• 1 milliliter (mL) = 1 cubic centimeter (1 cm^3 = 1 cc)
• 1 liter (L) = 1 cubic decimeter (1 dm^3 = 1,000 cm^3)
• 1 kiloliter (kL) = 1,000 liters = 1 cubic meter (1 m^3)

These exact relationships make calculating how much water a tank or pool holds effortless.

Worked Example 2:
A rectangular aquarium is 80 cm long, 40 cm wide, and 50 cm high. How many liters of water does it hold when completely full?
Step 1: Calculate the volume in cm^3:
  V = 80 cm × 40 cm × 50 cm = 160,000 cm^3.
Step 2: Convert cm^3 to mL (1 cm^3 = 1 mL):
  160,000 cm^3 = 160,000 mL.
Step 3: Convert mL to liters (divide by 1,000):
  160,000 ÷ 1,000 = 160 liters.

Worked Example 3:
A swimming pool holds 48 m^3 of water. How many liters is this?
Step 1: Use 1 m^3 = 1,000 L.
Step 2: Multiply: 48 × 1,000 = 48,000 liters (or 48 kL).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. METRIC AND CUSTOMARY CAPACITY CONVERSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Common Approximate Conversions:
• 1 teaspoon (tsp) ≈ 5 mL
• 1 tablespoon (tbsp) ≈ 15 mL
• 1 fluid ounce (fl oz) ≈ 29.57 mL
• 1 cup ≈ 237 mL ≈ 0.24 L
• 1 U.S. gallon (gal) ≈ 3.785 L
• 1 liter (L) ≈ 1.057 quarts (qt) ≈ 0.264 gallons

Worked Example 4:
A car's fuel tank holds 14 U.S. gallons. How many liters is this? (Round to one decimal place.)
Step 1: Multiply by 3.785 L/gal:
  14 × 3.785 = 52.99 ≈ 53.0 liters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Volume is measured in cubic units; converting volume requires cubing the linear conversion factor (k^3).
• In the metric system, each prefix step corresponds to a factor of 1,000 (10^3) in volume.
• Key metric bridges: 1 cm^3 = 1 mL, 1,000 cm^3 = 1 L, and 1 m^3 = 1,000 L = 1 kL.
• One U.S. gallon is approximately 3.785 liters, and one teaspoon is about 5 mL.
`,
  examples: [
    "Convert 2.4 m^3 to cm^3: 2.4 × 1,000,000 = 2,400,000 cm^3.",
    "A medical syringe marked 5 cc holds 5 cm^3 = 5 mL of liquid.",
    "A 30 cm × 20 cm × 10 cm box has volume 6,000 cm^3, which equals 6 liters.",
    "Convert 750 mL to cubic centimeters: 750 mL = 750 cm^3 = 0.00075 m^3.",
    "A 2-liter soda bottle holds approximately 2 × 1.057 = 2.11 quarts.",
    "A 10-gallon fish tank holds about 10 × 3.785 = 37.85 liters of water.",
  ],
};

export default topic;
