// filename: measuring-temperature.ts

const topic = {
  id: "measuring-temperature",
  title: "Measuring Temperature",
  summary:
    "Temperature measures thermal energy using the Fahrenheit, Celsius, and Kelvin scales, with linear formulas allowing exact conversions among all three.",
  details: `
Temperature measures how hot or cold an object is, reflecting the average kinetic energy of its particles. It is one of the most familiar physical quantities we check it before going outside, set it on ovens and thermostats, and read it on thermometers when we are sick and yet it is also one of the most subtle, because "temperature" is not the same as "heat" and because three different scales are in everyday use around the world. This topic is about the three scales, the relationships among them, and the conversions that connect them.

The three scales in use today are Fahrenheit (°F), Celsius (°C), and Kelvin (K). Fahrenheit is used primarily for weather, cooking, and everyday measurements in the United States. Celsius is used worldwide in everyday life and across the metric system. Kelvin is the official SI unit of temperature, used in physics, chemistry, and astronomy, and it is the scale in which absolute zero the coldest possible temperature is zero. The three scales measure the same physical quantity, so any temperature on one scale can be converted exactly to any other, and the conversions are linear.

The reason the conversions are linear is worth understanding, because it explains the structure of the formulas. Temperature scales are defined by two fixed points the freezing and boiling points of water and by the number of degrees between them. On the Celsius scale, water freezes at 0°C and boils at 100°C, so there are 100 degrees between the two fixed points. On the Fahrenheit scale, water freezes at 32°F and boils at 212°F, so there are 180 degrees between the same two points. The ratio of the degree sizes is therefore 180/100 = 9/5, and the offset between the scales is the 32° difference at freezing. Those two numbers the ratio 9/5 and the offset 32 are the entire content of the Celsius–Fahrenheit conversion, and every conversion formula can be derived from them.

The Kelvin scale is different in kind from the other two. It is an absolute scale, meaning its zero is absolute zero the temperature at which molecular motion ceases rather than an arbitrary fixed point like the freezing point of water. Because the Kelvin degree is defined to be the same size as the Celsius degree, the Kelvin scale is simply the Celsius scale shifted by 273.15: the freezing point of water is 273.15 K, the boiling point is 373.15 K, and absolute zero is 0 K. This is why the Celsius–Kelvin conversion is pure addition and subtraction, and why Kelvin has no negative values: absolute zero is the floor, and nothing can be colder.

This topic covers the three temperature scales and their fixed points, the Celsius–Fahrenheit conversion in both directions, the Celsius–Kelvin conversion in both directions, the Fahrenheit–Kelvin conversion as a combination of the other two, the mental benchmarks that make temperature intuitive, the meaning of absolute zero and the reason Kelvin has no negatives, and a set of common errors that produce wrong conversions or wrong signs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE THREE TEMPERATURE SCALES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Fahrenheit (°F): Used primarily for weather, cooking, and everyday measurements in the United States.
- Water freezes at 32°F
- Water boils at 212°F
- Normal human body temperature ≈ 98.6°F

Celsius (°C): Used worldwide in everyday life and across the metric system.
- Water freezes at 0°C
- Water boils at 100°C
- Normal human body temperature ≈ 37°C
- Notice there are 100 degrees between freezing and boiling in Celsius, compared to 180 degrees (212 − 32) in Fahrenheit.

Kelvin (K): The official SI unit of temperature, used in physics, chemistry, and astronomy.
- Absolute zero (0 K, the coldest possible temperature where molecular motion ceases) = −273.15°C
- Water freezes at 273.15 K (often approximated as 273 K)
- Water boils at 373.15 K (approx. 373 K)
- Note: Kelvin does NOT use a degree symbol (°); it is written simply as K.

The fixed points are worth committing to memory because they anchor all three scales. Water's freezing and boiling points are the natural reference points for any temperature scale, and the two points define the scale completely once the degree size and the offset are chosen. Fahrenheit chose 32° and 212°; Celsius chose 0° and 100°; and Kelvin chose absolute zero as its zero and kept the Celsius degree size. The three scales therefore agree on the physical facts water freezes and boils at the same physical temperatures on all three but disagree on the numbers assigned to those facts.

The degree sizes are the key to the conversions. The span from freezing to boiling is 180 degrees on the Fahrenheit scale and 100 degrees on the Celsius scale, so one Celsius degree is 180/100 = 9/5 of a Fahrenheit degree. Equivalently, one Fahrenheit degree is 5/9 of a Celsius degree. This ratio is why the Celsius–Fahrenheit formulas contain the fractions 9/5 and 5/9, and it is the single number that makes the conversions work. The Kelvin degree is the same size as the Celsius degree, which is why the Celsius–Kelvin conversion has no fraction in it only the 273.15 offset.

The notational difference between Kelvin and the other two scales is worth emphasizing. Fahrenheit and Celsius use the degree symbol (°F and °C), but Kelvin does not: a temperature of 300 kelvin is written "300 K," not "300°K." The reason is historical and conventional, but the practical point is that the absence of the degree symbol is a signal that Kelvin is an absolute scale rather than a relative one. A temperature in Kelvin is a count of degrees above absolute zero, not a position relative to an arbitrary reference point, and the notation reflects that distinction.

Worked Example 1 (Identifying the scales' fixed points): For each scale, state the freezing point and boiling point of water.
- Fahrenheit: freezing 32°F, boiling 212°F.
- Celsius: freezing 0°C, boiling 100°C.
- Kelvin: freezing 273.15 K, boiling 373.15 K.
- The span is 180°F, 100°C, and 100 K respectively Kelvin and Celsius have the same degree size, while Fahrenheit's degree is smaller (5/9 of a Celsius degree).

The example is the reference table for the scales. The fixed points and the spans are stated for each scale, and the relationship between the spans is noted. The example is worth studying because every conversion in the topic depends on these fixed points, and because the different spans (180, 100, and 100) are the source of the 9/5 ratio in the Celsius–Fahrenheit conversion. A student who knows the fixed points can reconstruct the conversion formulas from first principles.

Worked Example 2 (Understanding the ratio 9/5): Explain why the Celsius–Fahrenheit conversion contains the factor 9/5.
- Between freezing and boiling, there are 180 Fahrenheit degrees and 100 Celsius degrees.
- The ratio is 180/100 = 9/5, so a span of 1 Celsius degree equals a span of 9/5 Fahrenheit degrees.
- The offset of 32°F accounts for the fact that the two scales put their freezing points at different numbers (0°C vs. 32°F).
- The conversion is therefore F = (9/5)C + 32.

The example derives the conversion formula from the fixed points. The ratio of the degree sizes is 9/5, the offset is 32, and the formula combines the two. The example is worth studying because it shows that the formula is not arbitrary it follows from the definitions of the scales and because a student who can derive the formula can also remember it more reliably than a student who only memorizes it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONVERTING BETWEEN CELSIUS AND FAHRENHEIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because the span between freezing and boiling is 180°F versus 100°C, the ratio is 180/100 = 9/5 (or 1.8), and the scales are offset by 32° at freezing:

- Celsius to Fahrenheit:
  F = (9/5)C + 32   or   F = 1.8C + 32

- Fahrenheit to Celsius:
  C = (5/9)(F − 32)

The two formulas are inverses of each other, and the inverse relationship is worth seeing explicitly. If you convert a Celsius temperature to Fahrenheit and then convert the result back to Celsius, you should recover the original number. This is true for any pair of inverse formulas, and it is a useful check on the arithmetic: a conversion that does not round-trip has an error somewhere. The round-trip check is the single most practical safeguard against the most common conversion mistakes.

The order of operations in the formulas matters. In the Celsius-to-Fahrenheit direction, you multiply by 9/5 first and then add 32. In the Fahrenheit-to-Celsius direction, you subtract 32 first and then multiply by 5/9. The order is not interchangeable: multiplying before subtracting (or adding before multiplying) produces a wrong answer. The reason is the structure of the conversion the offset and the scaling act in a specific order and the formulas encode that order. A useful mnemonic is that the Celsius-to-Fahrenheit direction "scales, then shifts," while the Fahrenheit-to-Celsius direction "unshifts, then unscales."

Worked Example 3 (Celsius to Fahrenheit): Convert 25°C (a pleasant room/spring day) to Fahrenheit.
- Step 1: Substitute C = 25 into F = 1.8C + 32.
- F = 1.8(25) + 32 = 45 + 32 = 77°F.
- Check: 77°F is a little above room temperature, which is consistent with 25°C being a pleasant spring day.

The example is the standard Celsius-to-Fahrenheit conversion. The multiplication is done first (1.8 × 25 = 45), and the offset is added second (45 + 32 = 77). The example is worth studying because the order of operations is the most common source of error in this direction, and because the check that 77°F is a plausible spring day temperature confirms that the answer is reasonable.

Worked Example 4 (Fahrenheit to Celsius): A fever thermometer reads 102.2°F. What is this temperature in Celsius?
- Step 1: Substitute F = 102.2 into C = (5/9)(F − 32).
- C = (5/9)(102.2 − 32) = (5/9)(70.2).
- Step 2: Multiply: 70.2 ÷ 9 = 7.8; 5 × 7.8 = 39°C.
- Interpretation: 39°C is a significant fever (normal is about 37°C), which is consistent with 102.2°F being a high temperature.

The example is the standard Fahrenheit-to-Celsius conversion. The subtraction is done first (102.2 − 32 = 70.2), and the multiplication by 5/9 is done second (70.2 × 5/9 = 39). The example is worth studying because the order of operations is the opposite of the other direction, and because the interpretation of 39°C as a fever confirms that the answer is reasonable. The arithmetic is also worth examining: dividing by 9 first and then multiplying by 5 is often easier than multiplying by 5 and then dividing by 9, because 70.2 ÷ 9 = 7.8 is an exact decimal.

Worked Example 5 (Converting a negative temperature): Convert −40°C to Fahrenheit.
- F = 1.8(−40) + 32 = −72 + 32 = −40°F.
- The result is −40°F, which is the same number as the Celsius temperature.
- −40 is the unique temperature at which the Fahrenheit and Celsius scales agree.

The example shows the special case where the two scales coincide. The conversion produces the same number it started with, which is a mathematical curiosity and a memorable benchmark. The example is worth studying because −40° is the only temperature at which the two scales agree, and because solving the equation F = C with the conversion formula gives −40 as the unique solution. The benchmark is worth remembering because it is an easy check on the conversion formulas: if you plug in −40 and do not get −40 back, something is wrong.

Worked Example 6 (Round-trip check): Convert 68°F to Celsius and then back to Fahrenheit.
- Forward: C = (5/9)(68 − 32) = (5/9)(36) = 20°C.
- Back: F = 1.8(20) + 32 = 36 + 32 = 68°F.
- The round trip recovers the original value, which confirms that both conversions were done correctly.

The example shows the round-trip check in action. The forward conversion gives 20°C, and the back conversion gives 68°F, which is the original value. The example is worth studying because the round-trip check is the single most practical safeguard against conversion errors, and because 68°F = 20°C is a useful benchmark (room temperature) that is easy to remember and easy to verify.

Worked Example 7 (Cooking conversion): A baking recipe calls for 350°F. What is this temperature in Celsius, and what should the oven be set to on a Celsius oven?
- C = (5/9)(350 − 32) = (5/9)(318) ≈ 176.7°C.
- The exact conversion is about 176.7°C, but ovens are usually set in increments of 5°C or 10°C, so the practical setting is 175°C or 180°C.
- The rounding is a reminder that exact conversions and practical settings are different: the exact value is 176.7°C, but the nearest oven setting is 175°C or 180°C.

The example shows a conversion in a practical context where rounding is necessary. The exact value is about 176.7°C, but ovens are not that precise, so the practical answer is 175°C or 180°C. The example is worth studying because real-world conversions often require rounding to the precision of the available instrument, and because the distinction between the exact conversion and the practical setting is worth keeping in mind.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONVERTING BETWEEN CELSIUS AND KELVIN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One degree Celsius has the exact same size as one Kelvin; the two scales are simply shifted by 273.15:
- Celsius to Kelvin:  K = C + 273.15
- Kelvin to Celsius:  C = K − 273.15

The Celsius–Kelvin conversion is the simplest of the three pairs, because it involves no ratio only a shift. The reason is that the two scales use the same degree size, so a change of 1°C is a change of 1 K, and the only difference between them is where they put their zero. Celsius puts its zero at the freezing point of water, and Kelvin puts its zero at absolute zero, so converting between them is a matter of adding or subtracting the 273.15-degree gap.

The number 273.15 is the modern exact value, and it is worth understanding where it comes from. Absolute zero is the temperature at which all molecular motion ceases, and it was first estimated and then measured precisely by scientists in the 19th and early 20th centuries. The current value is −273.15°C, and the Kelvin scale is defined so that 0 K is absolute zero and 1 K is the same size as 1°C. The 273.15 offset is therefore not a round number by accident it is the measured value of the temperature gap between the freezing point of water and absolute zero.

The fact that Kelvin has no negative values is a direct consequence of its zero being absolute zero. A temperature of 0 K is the coldest possible temperature, and nothing can be colder, so there are no negative Kelvin temperatures. This is a physically meaningful property and a useful check on conversions: if a Kelvin-to-Celsius conversion produces a negative Celsius value, that is fine (Celsius can be negative), but if a Celsius-to-Kelvin conversion produces a negative Kelvin value, something is wrong the Celsius value must be below −273.15 for that to happen, and no real temperature is.

Worked Example 8 (Celsius to Kelvin): Convert 100°C to Kelvin.
- K = 100 + 273.15 = 373.15 K.
- Check: 373.15 K is the boiling point of water on the Kelvin scale, which is consistent with 100°C being the boiling point on the Celsius scale.

The example is the standard Celsius-to-Kelvin conversion. The formula is pure addition, and the result of 373.15 K is the boiling point of water on the Kelvin scale. The example is worth studying because it shows that the conversion has no ratio component the degree sizes are the same and because the result is a known fixed point, which serves as a check on the arithmetic.

Worked Example 9 (Kelvin to Celsius): Liquid nitrogen boils at 77.35 K. What is this temperature in degrees Celsius?
- C = 77.35 − 273.15 = −195.8°C.
- Interpretation: liquid nitrogen is extremely cold, and −195.8°C is close to its well-known boiling point of about −196°C.

The example is the standard Kelvin-to-Celsius conversion. The subtraction is the whole computation, and the result of −195.8°C is a physically meaningful temperature (the boiling point of liquid nitrogen). The example is worth studying because it shows a Kelvin-to-Celsius conversion producing a negative Celsius value, which is normal and expected the negative sign is not an error.

Worked Example 10 (Converting room temperature to Kelvin): A room is at 20°C. What is this in Kelvin?
- K = 20 + 273.15 = 293.15 K.
- Interpretation: room temperature is about 293 K, which is roughly 20 degrees above the freezing point of water.

The example shows a Celsius-to-Kelvin conversion at a familiar temperature. The result of 293.15 K is a typical room temperature on the Kelvin scale, and the interpretation (about 20 degrees above freezing) is a useful way to make sense of the number. The example is worth studying because Kelvin temperatures are often unfamiliar and a comparison to a known reference point helps make them meaningful.

Worked Example 11 (Absolute zero): What is 0 K in Celsius and in Fahrenheit?
- Celsius: C = 0 − 273.15 = −273.15°C.
- Fahrenheit: F = 1.8(−273.15) + 32 = −491.67 + 32 = −459.67°F.
- Interpretation: absolute zero is −273.15°C and −459.67°F, the coldest possible temperature on each scale.

The example converts absolute zero to the other two scales. The Celsius value is −273.15°C, and the Fahrenheit value is −459.67°F. The example is worth studying because absolute zero is the defining feature of the Kelvin scale, and because the conversions show how the three scales relate at the coldest possible temperature. The Fahrenheit value of −459.67°F is also a useful benchmark: it is the Fahrenheit equivalent of absolute zero.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CONVERTING BETWEEN FAHRENHEIT AND KELVIN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Fahrenheit–Kelvin conversion is not usually memorized directly, because it can be done in two steps via Celsius. The two-step approach is less error-prone than a single combined formula, and it uses the formulas that are already known.

- Fahrenheit to Kelvin:  F → C (subtract 32, multiply by 5/9) → K (add 273.15)
- Kelvin to Fahrenheit:  K → C (subtract 273.15) → F (multiply by 9/5, add 32)

The two-step method is worth using because it reduces the number of formulas to remember and because each step is independently checkable. A student who tries to memorize a single Fahrenheit–Kelvin formula often mixes up the order of the operations, and the two-step method avoids that by breaking the conversion into two simpler steps.

Worked Example 12 (Fahrenheit to Kelvin): Convert 98.6°F (normal body temperature) to Kelvin.
- Step 1: F → C: C = (5/9)(98.6 − 32) = (5/9)(66.6) = 37°C.
- Step 2: C → K: K = 37 + 273.15 = 310.15 K.
- Interpretation: normal body temperature is about 310 K.

The example shows the two-step Fahrenheit-to-Kelvin conversion. The Fahrenheit temperature is first converted to Celsius (37°C, which is a known benchmark), and the Celsius temperature is then converted to Kelvin (310.15 K). The example is worth studying because the intermediate value of 37°C is a familiar benchmark, which serves as a check on the first step, and because the two-step method is the recommended approach for Fahrenheit–Kelvin conversions.

Worked Example 13 (Kelvin to Fahrenheit): The surface of the sun is about 5,800 K. What is this in Fahrenheit?
- Step 1: K → C: C = 5,800 − 273.15 = 5,526.85°C.
- Step 2: C → F: F = 1.8(5,526.85) + 32 = 9,948.33 + 32 ≈ 9,980°F.
- Interpretation: the sun's surface is about 9,980°F, which is consistent with the well-known figure of about 10,000°F.

The example shows the two-step Kelvin-to-Fahrenheit conversion on a very large temperature. The Kelvin temperature is converted to Celsius first, and the Celsius temperature is then converted to Fahrenheit. The result of about 9,980°F is consistent with the commonly cited figure of 10,000°F for the sun's surface, which is a useful check. The example is worth studying because it shows the two-step method on a non-familiar temperature, and because it shows that the method scales to any magnitude.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. QUICK MENTAL BENCHMARKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Helpful everyday reference points:
- −40°C = −40°F (the only temperature where both scales match!)
- 0°C = 32°F (freezing point of water)
- 10°C = 50°F (cool jacket weather)
- 20°C = 68°F (comfortable room temperature)
- 30°C = 86°F (warm summer day)
- 37°C = 98.6°F (normal body temperature)
- 100°C = 212°F (boiling point of water)

The benchmarks are worth memorizing because they make temperature conversions intuitive. A student who knows that 20°C = 68°F can estimate other conversions by comparing to 20°C, and a student who knows that 37°C = 98.6°F can sanity-check any body-temperature conversion. The benchmarks are the mental anchor points that make the formulas meaningful, and they are the practical answer to the question "what does this temperature feel like?"

The benchmarks are also useful for checking conversions. If a conversion of 25°C produces a Fahrenheit value far from 77°F (the value between 68°F and 86°F), something is wrong. The benchmarks bracket the everyday temperature range, and any conversion in that range should fall between the appropriate benchmarks. This bracketing check is a quick way to catch gross errors without redoing the arithmetic.

Worked Example 14 (Using benchmarks to check a conversion): A student converts 30°C to Fahrenheit and gets 54°F. Is this plausible?
- The benchmark says 30°C = 86°F.
- The student's answer of 54°F is far from 86°F, so it is wrong.
- The likely error is multiplying by 5/9 instead of 9/5, or subtracting 32 instead of adding it. The correct conversion is F = 1.8(30) + 32 = 54 + 32 = 86°F.

The example shows the benchmarks used as a check. The benchmark value of 86°F is the correct answer, and the student's answer of 54°F is far enough off to be caught immediately. The example is worth studying because the benchmarks make errors visible without redoing the arithmetic, and because the diagnostic (multiplying by the wrong fraction) is a common error that the benchmarks catch.

Worked Example 15 (Interpolating between benchmarks): A temperature is reported as 25°C. Estimate its Fahrenheit value using the benchmarks, and check with the formula.
- The benchmarks bracket 25°C between 20°C = 68°F and 30°C = 86°F.
- The midpoint of the Celsius interval is 25°C, and the midpoint of the Fahrenheit interval is (68 + 86)/2 = 77°F.
- So 25°C should be about 77°F.
- Formula check: F = 1.8(25) + 32 = 45 + 32 = 77°F, which matches the estimate.

The example shows the benchmarks used for estimation. The temperature of 25°C falls between the benchmarks of 20°C and 30°C, and the midpoint of the Fahrenheit interval is 77°F, which is the correct answer. The example is worth studying because it shows that the benchmarks can be used for quick estimates, and because the linearity of the conversion means that midpoints in Celsius correspond to midpoints in Fahrenheit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from reversing the order of operations or using the wrong fraction.

• Adding 32 before multiplying by 9/5. The correct order for Celsius to Fahrenheit is to multiply first and add 32 second. Adding 32 first gives a wrong answer, and the error is easy to catch with the benchmarks.

• Multiplying by 9/5 before subtracting 32. The correct order for Fahrenheit to Celsius is to subtract 32 first and multiply by 5/9 second. Multiplying first gives a wrong answer.

• Using 5/9 instead of 9/5, or vice versa. The two fractions are reciprocals, and using the wrong one produces an answer that is off by a factor of (9/5)² ≈ 3.24. The direction of the conversion determines which fraction to use: Celsius to Fahrenheit multiplies by 9/5, and Fahrenheit to Celsius multiplies by 5/9.

• Forgetting the 32° offset. The offset is the difference between the freezing points on the two scales, and omitting it produces an answer that is off by 32 Fahrenheit degrees (or 32 × 5/9 Celsius degrees).

• Adding 273.15 in the wrong direction for Celsius–Kelvin. Celsius to Kelvin adds 273.15, and Kelvin to Celsius subtracts it. Reversing the direction gives an answer that is off by 547 degrees.

• Using 273 instead of 273.15 when precision is needed. The approximation 273 is fine for rough work, but it introduces an error of 0.15 K, which matters when the temperature is small or when the answer is reported to one decimal place.

• Forgetting that Kelvin has no degree symbol. A temperature in Kelvin is written "300 K," not "300°K" or "300 degrees Kelvin." The notation is a convention, but it is a convention that matters in scientific writing.

• Reporting a negative Kelvin temperature. Negative Kelvin temperatures are physically impossible, because 0 K is absolute zero. A negative Kelvin result means the Celsius value is below −273.15, which no real temperature is, so the result signals an arithmetic error.

• Forgetting to take the absolute value when reporting a temperature difference. Temperature differences are magnitudes and are always non-negative, even if the temperatures themselves are negative. A difference of 10 degrees is 10 degrees, not −10 degrees.

Every one of these errors disappears if the order of operations is applied in the correct sequence, the direction of the conversion is checked against the direction of the formula, and the answer is verified against the benchmarks.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Celsius sets 0°C at water's freezing point and 100°C at its boiling point; Fahrenheit sets them at 32°F and 212°F. The span is 100 Celsius degrees and 180 Fahrenheit degrees, so the ratio of the degree sizes is 9/5.

• Use F = (9/5)C + 32 to convert Celsius to Fahrenheit, and C = (5/9)(F − 32) to convert Fahrenheit to Celsius. The order of operations matters: scale then shift for Celsius to Fahrenheit, and unshift then unscale for Fahrenheit to Celsius.

• Kelvin starts at absolute zero (−273.15°C) and uses the same step size as Celsius: K = C + 273.15 and C = K − 273.15. The conversion is pure addition and subtraction, with no ratio.

• Absolute zero is 0 K, −273.15°C, and −459.67°F. It is the coldest possible temperature, and it is the reason Kelvin has no negative values.

• Fahrenheit–Kelvin conversions are best done in two steps via Celsius, because the two-step method is less error-prone than a single combined formula.

• The benchmarks (−40°C = −40°F, 0°C = 32°F, 10°C = 50°F, 20°C = 68°F, 30°C = 86°F, 37°C = 98.6°F, 100°C = 212°F) make temperature conversions intuitive and provide a quick check on the arithmetic.

• −40° is the unique temperature at which Fahrenheit and Celsius agree, and it is a useful check on the conversion formulas.

• Kelvin does not use a degree symbol: a temperature is written "300 K," not "300°K."

• The round-trip check converting a value to another scale and back is the most practical safeguard against conversion errors.

• Temperature conversions are linear because the scales are defined by two fixed points and a constant degree size. The ratio 9/5 and the offset 32 (for Celsius–Fahrenheit) and the offset 273.15 (for Celsius–Kelvin) encode the entire conversion.
`,
  examples: [
    "Convert 25°C to Fahrenheit: F = 1.8(25) + 32 = 45 + 32 = 77°F.",
    "Convert 35°C to Fahrenheit: F = 1.8(35) + 32 = 63 + 32 = 95°F.",
    "Convert 68°F to Celsius: C = (5/9)(68 − 32) = (5/9)(36) = 20°C.",
    "A fever thermometer reading 102.2°F is C = (5/9)(102.2 − 32) = (5/9)(70.2) = 39°C.",
    "Convert −40°C to Fahrenheit: F = 1.8(−40) + 32 = −72 + 32 = −40°F, the unique temperature where the scales agree.",
    "Convert 100°C to Kelvin: K = 100 + 273.15 = 373.15 K, the boiling point of water on the Kelvin scale.",
    "Convert 0°C to Kelvin: K = 0 + 273.15 = 273.15 K, the freezing point of water on the Kelvin scale.",
    "Convert 300 K to Celsius: C = 300 − 273.15 = 26.85°C.",
    "Liquid nitrogen boils at 77.35 K, which is C = 77.35 − 273.15 = −195.8°C.",
    "A room at 20°C is K = 20 + 273.15 = 293.15 K.",
    "Absolute zero is 0 K = −273.15°C = −459.67°F, the coldest possible temperature on all three scales.",
    "A baking recipe calling for 350°F corresponds to (5/9)(350 − 32) ≈ 176.7°C, usually set to 175°C or 180°C on a Celsius oven.",
    "Normal body temperature is 98.6°F = 37°C = 310.15 K.",
    "The surface of the sun is about 5,800 K, which is about 5,526.85°C and about 9,980°F.",
    "The 20°C and 30°C benchmarks can be used to estimate 25°C: the midpoint of 68°F and 86°F is 77°F, which matches the formula result.",
    "A benchmark check catches a wrong conversion: 30°C should be 86°F, so an answer of 54°F is immediately suspect.",
    "The ratio 9/5 comes from the 180-degree span between freezing and boiling on the Fahrenheit scale divided by the 100-degree span on the Celsius scale.",
    "The 32° offset in the Celsius–Fahrenheit conversion comes from the 32°F freezing point of water versus the 0°C freezing point.",
    "The 273.15 offset in the Celsius–Kelvin conversion is the measured gap between the freezing point of water and absolute zero.",
    "The order of operations matters: in Celsius to Fahrenheit, multiply by 9/5 first and add 32 second; in Fahrenheit to Celsius, subtract 32 first and multiply by 5/9 second.",
    "The round-trip check: 68°F → 20°C → 68°F, which recovers the original value and confirms both conversions.",
    "Kelvin has no degree symbol: a temperature of 300 kelvin is written 300 K, not 300°K.",
    "A negative Kelvin result signals an arithmetic error, because negative Kelvin temperatures are physically impossible.",
    "The 273 approximation is fine for rough work, but the exact value 273.15 matters when the answer is reported to one decimal place.",
  ],
};

export default topic;