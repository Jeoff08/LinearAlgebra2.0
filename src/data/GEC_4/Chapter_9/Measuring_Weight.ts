// filename: measuring-weight.ts

const topic = {
  id: "measuring-weight",
  title: "Measuring Weight",
  summary:
    "Mass measures the amount of matter in an object using grams and kilograms, directly linked to water's volume and density in the metric system.",
  details: `
In everyday conversation, the terms weight and mass are often used interchangeably. Technically, mass is the amount of matter in an object (which stays constant anywhere in the universe), whereas weight is the gravitational force acting on that mass. On Earth's surface, mass and weight are directly proportional, and the metric system measures mass using grams and kilograms. The distinction matters in physics and in space travel an astronaut's mass is the same on the Moon as on Earth, but the astronaut weighs about one-sixth as much but for everyday measurement on Earth, the two concepts can be treated as interchangeable, and the words are used that way in most practical contexts.

The metric system's treatment of mass is one of its most elegant features, because mass is directly connected to volume through water. One cubic centimeter of pure water has a mass of one gram, one cubic decimeter (one liter) has a mass of one kilogram, and one cubic meter has a mass of one metric ton. These are not approximations they are the historical and practical basis of the metric system and they are the reason the metric system is so convenient for problems that involve both volume and mass. A tank whose volume is known in liters has a mass in kilograms that is numerically equal to its volume, and a container whose volume is known in cubic centimeters has a mass in grams that is numerically equal to its volume. No conversion factor is needed, because the units were designed to fit together.

The customary system has no comparable elegance. Ounces, pounds, and short tons are related by factors that must be memorized (16 ounces in a pound, 2,000 pounds in a short ton), and the conversions to metric are approximate because the customary units are defined by their own conventions rather than by metric definitions. The most useful conversion factors are 1 ounce ≈ 28.35 grams, 1 pound ≈ 453.6 grams ≈ 0.4536 kilograms, 1 kilogram ≈ 2.205 pounds, and 1 short ton ≈ 907.2 kilograms ≈ 0.907 metric tons. These factors are the bridge between the two systems, and they are worth memorizing because they appear in cooking, medicine, travel, and trade.

This topic covers the metric units of mass and their relationships, the water connection between mass and volume, the computation of mass from volume and volume from mass, the customary units of weight and their relationships, the metric–customary weight conversions, the distinction between mass and weight, and a set of common errors that produce wrong conversions or wrong units.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. METRIC UNITS OF MASS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The primary metric units of mass are:
- Milligram (mg) = 0.001 g   used for tiny amounts such as medication dosages
- Gram (g) = base unit   about the mass of a standard paperclip or raisin
- Kilogram (kg) = 1,000 g   official SI base unit; used for body weight, groceries, and luggage
- Metric ton (tonne, t) = 1,000 kg = 1,000,000 g   used for vehicles, cargo, and large quantities

The ladder of metric mass units is decimal, with each step a factor of 1,000 rather than the factor of 10 that appears in the length ladder. This difference is worth emphasizing, because it is the source of the most common error in this topic: a student who remembers that "a metric prefix step is a factor of 10" may apply that factor to mass and get an answer that is off by a factor of 100. The reason for the difference is historical and conventional: the metric prefixes were assigned to mass at a coarser granularity than to length, so the practical units people use are 1,000 apart rather than 10 apart. The ladder is: mg → g → kg → t, with each arrow a factor of 1,000.

The kilogram is the official SI base unit of mass, and it is the only SI base unit that still uses a prefix. This is a historical quirk the gram was originally the base unit, but the kilogram was found to be a more practical size for scientific work and it means that the kilogram, not the gram, is the anchor of the metric mass system. The gram and the metric ton are defined relative to the kilogram, and the milligram is defined relative to the gram. The hierarchy is worth knowing because it explains why the kilogram is the base unit and why the other units are defined the way they are.

The metric ton is worth distinguishing from the short ton and the long ton, because the three units are different and the confusion is common in trade and shipping. The metric ton (tonne, t) is 1,000 kg. The short ton (U.S. ton) is 2,000 lb, which is about 907.2 kg. The long ton (British ton) is 2,240 lb, which is about 1,016 kg. The metric ton is the unit used in most of the world and in international trade, while the short ton is the unit used in the United States. The approximate conversion 1 short ton ≈ 0.907 metric tons is worth remembering because it appears in shipping, agriculture, and construction.

Worked Example 1 (Milligrams to grams): A vitamin tablet contains 500 mg of Vitamin C. How many grams is this?
- Divide by 1,000 (since 1 g = 1,000 mg): 500 ÷ 1,000 = 0.5 g.
- Interpretation: the tablet contains 0.5 grams of Vitamin C.

The example shows the smallest step of the metric ladder. The conversion is a division by 1,000, which moves the decimal point three places to the left. The example is worth studying because medication dosages are commonly given in milligrams, and because the conversion to grams is often needed for comparison with other quantities.

Worked Example 2 (Kilograms to grams): Convert 4.6 kg to grams.
- Multiply by 1,000 (since 1 kg = 1,000 g): 4.6 × 1,000 = 4,600 g.
- Interpretation: 4.6 kilograms is 4,600 grams.

The example shows a single-step conversion in the opposite direction. The multiplication by 1,000 moves the decimal point three places to the right, and the result is the same quantity expressed in a smaller unit. The example is worth studying because the kilogram-to-gram conversion is the most common metric mass conversion in practice, and because the direction of the operation (multiply for larger-to-smaller, divide for smaller-to-larger) is a common source of error.

Worked Example 3 (Grams to milligrams): Convert 75,000 mg to grams.
- Divide by 1,000 (since 1 g = 1,000 mg): 75,000 ÷ 1,000 = 75 g.
- Interpretation: 75,000 milligrams is 75 grams.

The example shows the reverse of the milligram-to-gram conversion. The division by 1,000 moves the decimal point three places to the left, and the result of 75 g is a plausible mass for a small object (a slice of bread, for example). The example is worth studying because it reinforces the ladder structure and because the direction of the operation is the same as in the milligram-to-gram case.

Worked Example 4 (Metric tons to kilograms): A shipment of rice weighs 3.2 metric tons. How many kilograms is this?
- Multiply by 1,000 (since 1 t = 1,000 kg): 3.2 × 1,000 = 3,200 kg.
- Interpretation: the shipment weighs 3,200 kilograms.

The example shows the largest step of the metric ladder. The multiplication by 1,000 converts tons to kilograms, and the result of 3,200 kg is a realistic mass for a shipment of rice. The example is worth studying because the metric ton is the unit used for large quantities in trade and shipping, and because the ton-to-kilogram conversion is the most common large-scale mass conversion in practice.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE WATER CONNECTION: MASS AND VOLUME
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the most useful features of the metric system is how pure water (at 4°C, its maximum density) connects length, volume, and mass:
- 1 cm³ of water = 1 mL of water = 1 gram (g)
- 1 dm³ of water = 1 L of water = 1 kilogram (kg)
- 1 m³ of water = 1 kL of water = 1,000 kg = 1 metric ton (t)

The water connection is worth understanding at the level of the definitions, because it is not a coincidence and it is not an approximation. The metric system was designed so that the mass of a unit volume of water would be a simple multiple of the mass unit, and the definitions were chosen to make the identities exact. One gram was originally defined as the mass of one cubic centimeter of pure water at 4°C, and the other identities follow from that definition. The identities are now exact by convention even though the definitions have been refined, and they are the basis for the elegance of the metric system in volume–mass problems.

The temperature 4°C is worth noting, because water's density is not constant. Water is densest at about 4°C, where its density is almost exactly 1 gram per cubic centimeter, and it becomes less dense at higher and lower temperatures (which is why ice floats). The identities above are exact only at 4°C, and they are slightly off at other temperatures. For everyday purposes, the difference is negligible, and the identities are used as if they were exact. In scientific work, the temperature must be specified, and the density of water at the working temperature is looked up or measured.

The water connection makes it possible to solve volume–mass problems without any conversion factor, simply by using the identities. If the volume is known in liters, the mass is numerically equal to the volume in kilograms. If the volume is known in cubic centimeters, the mass is numerically equal to the volume in grams. If the volume is known in cubic meters, the mass is numerically equal to the volume in metric tons. This is why the metric system is so convenient for chemistry, engineering, and nutrition problems: the volume and the mass are the same number in different units.

Worked Example 5 (Liters to kilograms): A cylindrical water tank holds 250 liters of water. What is the mass of the water in kilograms?
- 1 liter of water has a mass of 1 kg.
- Therefore, 250 L of water has a mass of 250 kg.
- Interpretation: the tank holds 250 kilograms of water.

The example is the simplest application of the water connection. The volume is given in liters, and the mass is numerically equal in kilograms. The example is worth studying because it shows the identity in action without any arithmetic beyond copying the number, and because 250 liters is a realistic size for a household water tank or a hot water heater.

Worked Example 6 (Milliliters to grams): A 1.5-liter bottle of water contains how many grams of water?
- 1 L of water = 1 kg, so 1.5 L of water = 1.5 kg.
- 1.5 kg = 1,500 g.
- Interpretation: the bottle contains 1.5 kilograms, or 1,500 grams, of water.

The example combines the water connection with the kilogram-to-gram conversion. The volume in liters gives the mass in kilograms directly, and the kilogram-to-gram conversion gives the mass in grams. The example is worth studying because it shows how the water connection combines with the metric ladder, and because 1.5 liters is a common bottle size and 1.5 kg is a plausible mass to hold.

Worked Example 7 (Cubic centimeters to grams): A recipe calls for 250 cm³ of water. What is the mass of this water in grams?
- 1 cm³ of water has a mass of 1 g.
- Therefore, 250 cm³ of water has a mass of 250 g.
- Interpretation: the recipe calls for 250 grams of water.

The example applies the water connection at the smallest scale. The volume is given in cubic centimeters, and the mass is numerically equal in grams. The example is worth studying because cooking and baking often use both volume and mass measurements, and because the water connection makes the two interchangeable for water and other liquids with a density close to 1 g/cm³.

Worked Example 8 (Cubic meters to metric tons): A swimming pool holds 48 m³ of water. What is the mass of the water in metric tons?
- 1 m³ of water = 1,000 kg = 1 metric ton.
- Therefore, 48 m³ of water = 48 metric tons.
- Interpretation: the pool holds 48 metric tons of water.

The example applies the water connection at the largest scale. The volume in cubic meters gives the mass in metric tons directly, and the result of 48 metric tons is a realistic mass for a swimming pool. The example is worth studying because swimming pools are often specified in cubic meters, and because the water connection makes the mass calculation trivial the mass in tons is numerically equal to the volume in cubic meters.

Worked Example 9 (Container capacity and mass): A rectangular tank is 80 cm long, 40 cm wide, and 50 cm high. How many kilograms of water does it hold when completely full?
- Step 1: Volume = 80 × 40 × 50 = 160,000 cm³.
- Step 2: 1 cm³ of water = 1 g, so the mass is 160,000 g.
- Step 3: Convert to kilograms: 160,000 ÷ 1,000 = 160 kg.
- Interpretation: the tank holds 160 kilograms of water when completely full.

The example combines the volume computation from the previous topic with the water connection. The volume is computed in cubic centimeters, the mass is read off in grams using the water identity, and the result is converted to kilograms. The example is worth studying because it shows the full workflow for a container problem, and because the answer of 160 kg is a plausible mass for a full aquarium of that size.

Worked Example 10 (Mass from density, not just water): A block of aluminum has a volume of 100 cm³ and a density of 2.7 g/cm³. What is its mass?
- Mass = density × volume = 2.7 g/cm³ × 100 cm³ = 270 g.
- Interpretation: the block of aluminum has a mass of 270 grams.

The example extends the water connection to materials other than water. The general relationship is mass = density × volume, and the water connection is the special case where the density is 1 g/cm³. The example is worth studying because it shows that the water connection is not a special trick but a specific case of the general density relationship, and because densities of common materials (aluminum 2.7 g/cm³, iron 7.9 g/cm³, lead 11.3 g/cm³) are useful benchmarks.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. METRIC AND CUSTOMARY WEIGHT CONVERSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Common Approximate Conversions:
- 1 ounce (oz) ≈ 28.35 grams (g)
- 1 pound (lb) ≈ 453.6 grams ≈ 0.4536 kilograms (kg)
- 1 kilogram (kg) ≈ 2.205 pounds (lb)
- 1 short ton (U.S., 2,000 lb) ≈ 907.2 kg ≈ 0.907 metric tons (t)

The customary units of weight form a ladder of their own, and it is worth knowing the relationships within the customary system before converting to metric. The ladder is: 1 pound = 16 ounces, 1 short ton = 2,000 pounds, and 1 long ton = 2,240 pounds. These relationships are exact within the customary system, and they are worth memorizing because they appear in cooking, shipping, and everyday measurement. The conversions to metric are approximate because the customary units are defined by their own conventions rather than by metric definitions.

The most useful conversion factor is 1 kg ≈ 2.205 lb, because it appears most often in real-world problems (body weight, luggage, produce). The next most useful is 1 lb ≈ 453.6 g, which appears in cooking and in the nutrition facts on food packages. The ounce conversion (1 oz ≈ 28.35 g) appears in cooking and in small-quantity measurements, and the short-ton conversion appears in shipping, agriculture, and construction.

The factors 2.205 and 0.4536 are reciprocals, and the reciprocal relationship is worth knowing because it lets you convert in either direction with confidence. If 1 kg = 2.205 lb, then 1 lb = 1/2.205 kg ≈ 0.4536 kg. Similarly, if 1 oz = 28.35 g, then 1 g ≈ 0.0353 oz. The reciprocals are useful for checking the arithmetic: a conversion followed by a reverse conversion should recover the original value.

Worked Example 11 (Pounds to kilograms): An athlete weighs 165 pounds. What is the athlete's mass in kilograms? (Round to one decimal place.)
- Divide by 2.205 lb/kg (or multiply by 0.4536 kg/lb): 165 ÷ 2.205 ≈ 74.8 kg.
- Interpretation: the athlete's mass is about 74.8 kilograms.

The example is the standard pounds-to-kilograms conversion. The two methods dividing by 2.205 or multiplying by 0.4536 give the same result because the two factors are reciprocals. The example is worth studying because body weight is the most common pounds-to-kilograms conversion in practice, and because the result of 74.8 kg is a plausible mass for an adult athlete.

Worked Example 12 (Kilograms to pounds): A checked suitcase weighs 23 kg at the airport. How many pounds is this?
- Multiply by 2.205 lb/kg: 23 × 2.205 = 50.715 ≈ 50.7 lb.
- Interpretation: the suitcase weighs about 50.7 pounds.

The example shows the reverse conversion: from kilograms to pounds. The multiplication by 2.205 is the direct conversion, and the result of about 50.7 lb is a realistic weight for a checked suitcase. The example is worth studying because luggage limits are often given in kilograms in international travel and in pounds in domestic travel, so the conversion between the two is a practical skill.

Worked Example 13 (Pounds to kilograms, cooking scale): A 5-pound bag of flour has a mass of how many kilograms?
- Multiply by 0.4536 kg/lb: 5 × 0.4536 = 2.268 ≈ 2.27 kg.
- Interpretation: the bag of flour has a mass of about 2.27 kilograms.

The example shows the pounds-to-kilograms conversion in a cooking context. The factor of 0.4536 is the direct conversion, and the result of about 2.27 kg is a realistic mass for a bag of flour. The example is worth studying because flour and other baking ingredients are often sold in 5-pound bags in the United States and in 1-kg or 2.5-kg bags elsewhere, so the conversion is a practical skill.

Worked Example 14 (Ounces to grams): An 8-ounce steak weighs about how many grams?
- Multiply by 28.35 g/oz: 8 × 28.35 = 226.8 g.
- Interpretation: the steak weighs about 227 grams.

The example shows the ounces-to-grams conversion. The factor of 28.35 is the standard conversion, and the result of about 227 g is a realistic mass for a steak. The example is worth studying because ounces are common in American cooking and in food labeling, and because the conversion to grams is useful for readers who use metric measurements.

Worked Example 15 (Short tons to metric tons): A shipment of gravel weighs 15 short tons. What is its mass in metric tons? (Round to two decimal places.)
- Multiply by 0.907 t/short ton: 15 × 0.907 = 13.605 ≈ 13.61 metric tons.
- Interpretation: the shipment weighs about 13.61 metric tons.

The example shows the short-ton-to-metric-ton conversion. The factor of 0.907 is the standard conversion, and the result of about 13.61 metric tons is a realistic mass for a shipment of gravel. The example is worth studying because short tons and metric tons are both used in shipping and construction, and because mixing them up produces errors of about 10%.

Worked Example 16 (Newborn baby weight): A newborn baby weighs 3.4 kg. What is the baby's weight in pounds?
- Multiply by 2.205 lb/kg: 3.4 × 2.205 = 7.497 ≈ 7.5 lb.
- Interpretation: the baby weighs about 7.5 pounds.

The example shows the kilograms-to-pounds conversion for a familiar context. The factor of 2.205 is the standard conversion, and the result of about 7.5 lb is a realistic birth weight. The example is worth studying because birth weights are often reported in both kilograms and pounds, and because the conversion is easy to check against the benchmark of about 2.2 pounds per kilogram.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. MASS VS. WEIGHT: THE CONCEPTUAL DISTINCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The distinction between mass and weight is worth stating precisely, because it is the conceptual core of the topic and because the two words are used interchangeably in everyday language.

Mass is the amount of matter in an object. It is an intrinsic property of the object, and it does not change when the object moves from one place to another. An object with a mass of 1 kilogram has a mass of 1 kilogram on Earth, on the Moon, in deep space, and anywhere else in the universe. Mass is measured in kilograms (and grams, milligrams, and metric tons) in the metric system, and in slugs in the English engineering system (though the slug is rarely used in everyday contexts).

Weight is the gravitational force acting on an object. It depends on both the object's mass and the strength of the gravitational field it is in. The same object weighs different amounts on the Moon, on Mars, and on Jupiter, because the gravitational field strength is different on each. Weight is measured in newtons in the SI system, and in pounds in the customary system. The relationship is W = mg, where W is weight, m is mass, and g is the acceleration due to gravity (about 9.8 m/s² on Earth).

On Earth's surface, mass and weight are directly proportional, and the everyday use of the words treats them as interchangeable. A "5-pound bag of flour" has a mass of about 2.27 kg and weighs about 5 pounds on Earth. The same bag on the Moon would weigh less than a pound, but its mass would still be 2.27 kg. This is why the metric system uses mass as its primary quantity mass is the property that is intrinsic to the object, and it is the one that matters for most scientific and everyday purposes.

The conceptual distinction is worth stating in the key takeaways even though most practical problems do not require it, because it is the kind of distinction that makes the subject coherent. The metric system measures mass, and the customary system measures weight, and the two are treated as interchangeable only because the Earth's gravitational field is approximately constant for everyday purposes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CHOOSING THE RIGHT APPROACH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The conversions in this topic are not interchangeable, and the choice among them depends on the units involved and the direction of the conversion.

• Use the metric ladder when converting between metric mass units (mg, g, kg, t). Each step is a factor of 1,000, and the decimal point moves three places per step.

• Use the water connection when the problem involves both the volume and the mass of water (or a liquid with a density close to 1 g/cm³). The identities 1 cm³ = 1 g, 1 L = 1 kg, and 1 m³ = 1 t are exact and need no conversion factor.

• Use the density relationship when the problem involves a material other than water. Mass = density × volume, and the density must be given or looked up.

• Use the approximate metric–customary factors when converting between the two systems. The factors are 28.35 g/oz, 453.6 g/lb, 2.205 lb/kg, and 0.907 metric tons/short ton, and the results should be rounded to reflect their precision.

• Use the customary ladder when converting within the customary system. 1 lb = 16 oz and 1 short ton = 2,000 lb are exact within the customary system.

Worked Example 17 (Choosing the approach): For each situation, state which approach is most appropriate and explain why.
- Converting 4.6 kg to grams: use the metric ladder (multiply by 1,000), because both units are metric and the conversion is a single step.
- Finding the mass of 250 L of water: use the water connection (1 L = 1 kg), because the material is water and the identity is exact.
- Finding the mass of a 100 cm³ block of aluminum: use the density relationship (mass = 2.7 g/cm³ × 100 cm³), because the material is not water and the density must be used.
- Converting 165 lb to kilograms: use the approximate factor (divide by 2.205), because the conversion crosses from customary to metric and the factor is approximate.
- Converting 3 lb to ounces: use the customary ladder (multiply by 16), because both units are customary and the relationship is exact.

The example shows the choice of approach applied to five situations. In each case, the choice follows from the units involved and the material being weighed. The example is worth studying because it shows that the choice is a decision, not a formula, and because the decision determines whether the answer should be rounded.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from using the wrong factor for the metric ladder or from mixing up the direction of a conversion.

• Using a factor of 10 or 100 for a metric mass conversion instead of 1,000. The metric mass ladder is coarser than the length ladder: each step is a factor of 1,000, not 10. A student who applies a factor of 10 to a kilogram-to-gram conversion gets 100 g instead of 1,000 g, which is off by a factor of 10.

• Multiplying when the conversion requires division, or vice versa. Converting from a smaller unit to a larger unit (mg to g, g to kg) requires division, and converting from a larger unit to a smaller unit (kg to g, g to mg) requires multiplication. The direction of the operation follows the direction of the conversion.

• Confusing the metric ton with the short ton or the long ton. The metric ton is 1,000 kg, the short ton is 2,000 lb (about 907 kg), and the long ton is 2,240 lb (about 1,016 kg). Mixing them up produces errors of about 10%, and the difference is significant in trade and shipping.

• Using the water connection for materials other than water. The identities 1 cm³ = 1 g, 1 L = 1 kg, and 1 m³ = 1 t apply to pure water at 4°C. For other materials, the density must be used, and the mass will be different even for the same volume. A liter of honey has a mass of about 1.4 kg, not 1 kg.

• Using the reciprocal conversion factor in the wrong direction. The factors 2.205 and 0.4536 are reciprocals, and using the wrong one inverts the answer. The check is to ask whether the conversion should increase or decrease the number: pounds to kilograms should decrease (since a kilogram is heavier than a pound), and kilograms to pounds should increase.

• Forgetting to convert to consistent units before computing. A problem that mixes pounds and kilograms, or ounces and grams, must have the units converted to a common system before any arithmetic is done. Mixing units in a single computation is a common source of errors.

• Rounding too early in a multi-step conversion. Rounding the intermediate results can accumulate error, especially when the conversion factor is not a clean number. Carry extra digits through the intermediate steps and round only the final answer.

• Reporting the answer without units. A mass answer must have mass units (mg, g, kg, t, oz, lb). A number without units is incomplete and can be misinterpreted.

• Using the approximate factors as if they were exact. The factors 28.35 g/oz, 453.6 g/lb, and 2.205 lb/kg are approximations, and the result should be rounded to reflect that. Reporting 165 pounds as 74.82993197 kilograms implies more precision than the conversion factor supports.

Every one of these errors disappears if the metric ladder is applied with the correct factor of 1,000, the direction of the operation is checked against the direction of the conversion, and the answer is verified by converting back to the original unit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Mass is the amount of matter in an object and does not change with location. Weight is the gravitational force acting on the mass and does change with location. On Earth, the two are directly proportional and are used interchangeably in everyday language.

• Mass is measured in milligrams (mg), grams (g), kilograms (kg), and metric tons (t), scaling by factors of 1,000 between these common units. The metric mass ladder is coarser than the length ladder, so a prefix step is a factor of 1,000, not 10.

• The kilogram is the official SI base unit of mass, and it is the only SI base unit that uses a prefix. The gram and the metric ton are defined relative to the kilogram.

• For pure water at 4°C: 1 mL = 1 g, 1 L = 1 kg, and 1 m³ = 1,000 kg = 1 metric ton. These identities are exact by design and make volume–mass problems trivial for water.

• For materials other than water, mass = density × volume, and the density must be given or looked up. The water connection is the special case where the density is 1 g/cm³.

• Key customary conversions: 1 kg ≈ 2.205 lb, 1 lb ≈ 0.4536 kg ≈ 453.6 g, 1 oz ≈ 28.35 g, and 1 short ton ≈ 0.907 metric tons.

• The factors 2.205 and 0.4536 are reciprocals, and so are 0.907 and 1.102. Knowing both directions of a conversion is useful for checking the arithmetic.

• Converting from a smaller unit to a larger unit requires division, and converting from a larger unit to a smaller unit requires multiplication. The direction of the operation follows the direction of the conversion.

• The metric ton, the short ton, and the long ton are three different units, and mixing them up produces errors of about 10%. The metric ton is 1,000 kg, the short ton is 2,000 lb, and the long ton is 2,240 lb.

• The check on any conversion is to convert back to the original unit. If the conversion back does not recover the original number, the factor or the operation is wrong.

• The water connection is the reason the metric system is so convenient for problems that involve both volume and mass: the volume in liters is numerically equal to the mass in kilograms, and the volume in cubic centimeters is numerically equal to the mass in grams, with no conversion factor needed.

• The choice among the metric ladder, the water connection, the density relationship, and the approximate metric–customary factors depends on the units involved and the material being weighed. The choice is a decision, not a formula, and the decision determines whether the answer should be rounded.
`,
  examples: [
    "Convert 4.6 kg to grams: 4.6 × 1,000 = 4,600 g.",
    "Convert 75,000 mg to grams: 75,000 ÷ 1,000 = 75 g.",
    "Convert 3.2 metric tons to kilograms: 3.2 × 1,000 = 3,200 kg.",
    "A 500 mg vitamin tablet contains 500 ÷ 1,000 = 0.5 g of Vitamin C.",
    "A 1.5-liter bottle of water contains 1.5 kg (1,500 g) of water, because 1 L of water = 1 kg.",
    "A 250-liter water tank holds 250 kg of water, because 1 L of water = 1 kg.",
    "A 48 m³ swimming pool holds 48 metric tons of water, because 1 m³ of water = 1 metric ton.",
    "A rectangular tank of 80 cm × 40 cm × 50 cm has volume 160,000 cm³, which is 160,000 g = 160 kg of water.",
    "A block of aluminum with volume 100 cm³ and density 2.7 g/cm³ has mass 2.7 × 100 = 270 g.",
    "A 5-pound bag of flour has a mass of about 5 × 0.4536 ≈ 2.27 kg.",
    "A newborn baby weighing 3.4 kg weighs about 3.4 × 2.205 ≈ 7.5 lb.",
    "An 8-ounce steak weighs about 8 × 28.35 ≈ 226.8 g.",
    "An athlete weighing 165 lb has a mass of about 165 ÷ 2.205 ≈ 74.8 kg.",
    "A 23 kg suitcase weighs about 23 × 2.205 ≈ 50.7 lb.",
    "A 15-short-ton shipment of gravel has a mass of about 15 × 0.907 ≈ 13.61 metric tons.",
    "Each metric mass prefix step is a factor of 1,000: 1 kg = 1,000 g, 1 g = 1,000 mg, and 1 t = 1,000 kg.",
    "The kilogram is the only SI base unit that uses a prefix; the gram and the metric ton are defined relative to the kilogram.",
    "The metric ton (1,000 kg), the short ton (2,000 lb ≈ 907 kg), and the long ton (2,240 lb ≈ 1,016 kg) are three different units; mixing them up produces errors of about 10%.",
    "For pure water at 4°C, 1 cm³ = 1 mL = 1 g, 1 dm³ = 1 L = 1 kg, and 1 m³ = 1 kL = 1 metric ton.",
    "The water connection is exact by design, but the identities are slightly off at other temperatures; the difference is negligible for everyday purposes.",
    "For a material other than water, mass = density × volume. Honey has a density of about 1.4 g/cm³, so 1 L of honey has a mass of about 1.4 kg, not 1 kg.",
    "The factors 2.205 lb/kg and 0.4536 kg/lb are reciprocals, so converting in either direction is possible with confidence; a round-trip conversion should recover the original value.",
    "The metric mass ladder is coarser than the length ladder: a prefix step is a factor of 1,000 for mass, but only 10 for length and 100 for area.",
    "Mass is intrinsic to an object and does not change with location; weight depends on the gravitational field. On Earth the two are proportional, and the words are used interchangeably in everyday language.",
  ],
};

export default topic;