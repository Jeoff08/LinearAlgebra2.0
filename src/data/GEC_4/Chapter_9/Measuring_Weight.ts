const topic = {
  id: "measuring-weight",
  title: "Measuring Weight",
  summary:
    "Mass measures the amount of matter in an object using grams and kilograms, directly linked to water's volume and density in the metric system.",
  details: `
In everyday conversation, the terms weight and mass are often used interchangeably. Technically, mass is the amount of matter in an object (which stays constant anywhere in the universe), whereas weight is the gravitational force acting on that mass. On Earth's surface, mass and weight are directly proportional, and the metric system measures mass using grams and kilograms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. METRIC UNITS OF MASS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The primary metric units of mass are:
• Milligram (mg) = 0.001 g — used for tiny amounts such as medication dosages
• Gram (g) = base unit — about the mass of a standard paperclip or raisin
• Kilogram (kg) = 1,000 g — official SI base unit; used for body weight, groceries, and luggage
• Metric ton (tonne, t) = 1,000 kg = 1,000,000 g — used for vehicles, cargo, and large quantities

Worked Example 1:
A vitamin tablet contains 500 mg of Vitamin C. How many grams is this?
Step 1: Divide by 1,000 (since 1 g = 1,000 mg):
  500 ÷ 1,000 = 0.5 g.

Worked Example 2:
A shipment of rice weighs 3.2 metric tons. How many kilograms is this?
Step 1: Multiply by 1,000 (since 1 t = 1,000 kg):
  3.2 × 1,000 = 3,200 kg.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE WATER CONNECTION: MASS AND VOLUME
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
One of the most useful features of the metric system is how pure water (at 4°C, its maximum density) connects length, volume, and mass:
• 1 cm^3 of water = 1 mL of water = 1 gram (g)
• 1 dm^3 of water = 1 L of water = 1 kilogram (kg)
• 1 m^3 of water = 1 kL of water = 1,000 kg = 1 metric ton (t)

This means if you know the volume of water in a container, you immediately know its mass!

Worked Example 3:
A cylindrical water tank holds 250 liters of water. What is the mass of the water in kilograms?
Step 1: 1 liter of water has a mass of 1 kg.
Step 2: Therefore, 250 L of water has a mass of 250 kg.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. METRIC AND CUSTOMARY WEIGHT CONVERSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Common Approximate Conversions:
• 1 ounce (oz) ≈ 28.35 grams (g)
• 1 pound (lb) ≈ 453.6 grams ≈ 0.4536 kilograms (kg)
• 1 kilogram (kg) ≈ 2.205 pounds (lb)
• 1 short ton (U.S., 2,000 lb) ≈ 907.2 kg ≈ 0.907 metric tons (t)

Worked Example 4:
An athlete weighs 165 pounds. What is the athlete's mass in kilograms? (Round to one decimal place.)
Step 1: Divide by 2.205 lb/kg (or multiply by 0.4536 kg/lb):
  165 ÷ 2.205 ≈ 74.8 kg.

Worked Example 5:
A checked suitcase weighs 23 kg at the airport. How many pounds is this?
Step 1: Multiply by 2.205 lb/kg:
  23 × 2.205 = 50.715 ≈ 50.7 lb.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Mass is measured in milligrams (mg), grams (g), kilograms (kg), and metric tons (t), scaling by factors of 1,000 between these common units.
• For pure water: 1 mL = 1 g, 1 L = 1 kg, and 1 m^3 = 1,000 kg = 1 metric ton.
• Key customary conversions: 1 kg ≈ 2.205 lb, 1 lb ≈ 0.454 kg, and 1 oz ≈ 28.35 g.
`,
  examples: [
    "Convert 4.6 kg to grams: 4.6 × 1,000 = 4,600 g.",
    "Convert 75,000 mg to grams: 75,000 ÷ 1,000 = 75 g.",
    "A 1.5-liter bottle of water contains 1.5 kg (1,500 g) of water.",
    "A 5-pound bag of flour has a mass of about 5 × 0.4536 ≈ 2.27 kg.",
    "A newborn baby weighing 3.4 kg weighs about 3.4 × 2.205 ≈ 7.5 lb.",
    "An 8-ounce steak weighs about 8 × 28.35 ≈ 226.8 g.",
  ],
};

export default topic;
