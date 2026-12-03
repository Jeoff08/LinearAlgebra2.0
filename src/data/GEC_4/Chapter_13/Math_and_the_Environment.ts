const topic = {
  id: "math-and-the-environment",
  title: "Math and the Environment",
  summary:
    "Mathematical models use exponential and logistic growth, capture-recapture sampling, and carbon-footprint calculations to monitor ecosystems and sustainability.",
  details: `
Environmental scientists rely on mathematical modeling to track wildlife populations, estimate biodiversity, measure energy consumption, and project climate trends.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. POPULATION MODELING: EXPONENTIAL VS. LOGISTIC GROWTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Exponential Growth Model (unlimited resources):
  P(t) = P_0 × e^(rt)   or   P(t) = P_0 × (1 + r)^t
  where P_0 is initial population, r is growth rate, and t is time.
  - Doubling Time (Rule of 70): T_double ≈ 70 / (growth rate in %).

• Logistic Growth Model (limited resources / carrying capacity K):
  Real ecosystems cannot grow forever; food, water, and space impose a Carrying Capacity (K)—the maximum population an environment can sustainably support.
  Growth slows down as P approaches K, forming an S-shaped (sigmoidal) curve:
    Rate of change is proportional to P × (1 - P/K).

Worked Example 1:
An invasive algae patch covers 12 m^2 of a pond and grows by 14% per week. Estimate its doubling time and its area after 3 weeks.
Step 1: Doubling time ≈ 70 / 14 = 5 weeks.
Step 2: Area after 3 weeks: A = 12 × (1.14)^3 ≈ 12 × 1.4815 ≈ 17.78 m^2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CAPTURE-RECAPTURE (LINCOLN-PETERSEN INDEX)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
How do biologists count fish in a lake or deer in a forest without catching every single one? They use the Capture-Recapture method:
Step 1: Capture and tag M animals, then release them back into the habitat.
Step 2: Later, capture a second random sample of size n, and count how many (m) carry a tag.
Step 3: Set up a proportion assuming the tagged fraction in the sample equals the tagged fraction in the whole population N:
  M / N ≈ m / n   =>   N ≈ (M × n) / m

Worked Example 2:
Biologists catch and tag 80 trout in a lake and release them. A week later, they catch 100 trout and find that 16 of them have tags. Estimate the total trout population.
Step 1: M = 80, n = 100, m = 16.
Step 2: N ≈ (80 × 100) / 16 = 8,000 / 16 = 500 trout.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CARBON FOOTPRINT AND RESOURCE RATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Sustainability calculations convert everyday energy use into CO2 equivalents using unit rates:
• Example: Burning 1 gallon of gasoline produces roughly 8.89 kg (19.6 lb) of CO2.
• Driving a car that gets 30 miles per gallon (mpg) for 12,000 miles per year uses:
  12,000 ÷ 30 = 400 gallons -> 400 × 8.89 = 3,556 kg (≈ 3.56 metric tons) of CO2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Exponential growth models rapid unchecked expansion; the Rule of 70 estimates doubling time as 70 / (% rate).
• Logistic growth incorporates carrying capacity K, producing an S-curve that levels off as resources tighten.
• Capture-recapture estimates total wildlife population via N ≈ (M × n) / m.
• Dimensional analysis and emission rates quantify carbon footprints and guide conservation decisions.
`,
  examples: [
    "Rule of 70: A population growing at 3.5% per year doubles in roughly 70 / 3.5 = 20 years.",
    "Capture-recapture: Tagging 50 turtles, then sampling 60 turtles and finding 10 tagged gives N ≈ (50 × 60) / 10 = 300 turtles.",
    "If a forest has carrying capacity K = 2,000 deer, growth slows sharply once the population nears 2,000.",
    "Switching from a 20 mpg car to a 40 mpg car over 10,000 miles cuts fuel use from 500 to 250 gallons, halving CO2 emissions.",
    "Water conservation: Fixing a faucet dripping 10 drops/min (≈ 0.5 mL/min) saves 0.5 × 60 × 24 = 720 mL/day (≈ 263 L/year).",
  ],
};

export default topic;
