const topic = {
  id: "math-and-the-environment",
  title: "Math and the Environment",
  summary:
    "Mathematical models use exponential and logistic growth, capture-recapture sampling, and carbon-footprint calculations to monitor ecosystems and sustainability.",
  details: `
Environmental scientists rely on mathematical modeling to track wildlife populations, estimate biodiversity, measure energy consumption, and project climate trends. The environment is a complex system of interacting populations, resources, and energy flows, and mathematics is the language that makes these interactions precise, predictable, and manageable. A wildlife manager needs to know whether a population is growing or shrinking; a conservation biologist needs to estimate how many individuals remain in a habitat; a policymaker needs to compare the carbon footprint of different choices. Each of these questions is fundamentally mathematical.

The theme connecting the topics in this section is the modeling of change over time and the estimation of quantities that cannot be counted directly. Exponential and logistic growth describe how populations change; the Rule of 70 gives a quick estimate of doubling time; capture-recapture estimates a population from a sample; carbon-footprint calculations convert activity into environmental impact. Together they form a toolkit for understanding and managing environmental systems, and they are used every day by ecologists, conservationists, and policymakers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. POPULATION MODELING: EXPONENTIAL VS. LOGISTIC GROWTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Exponential Growth Model (unlimited resources):
  P(t) = P₀ × e^(rt)   or   P(t) = P₀ × (1 + r)^t
  where P₀ is initial population, r is growth rate, and t is time.
  - Doubling Time (Rule of 70): T_double ≈ 70 / (growth rate in %).

• Logistic Growth Model (limited resources / carrying capacity K):
  Real ecosystems cannot grow forever; food, water, and space impose a Carrying Capacity (K) the maximum population an environment can sustainably support.
  Growth slows down as P approaches K, forming an S-shaped (sigmoidal) curve:
    Rate of change is proportional to P × (1 − P/K).

The exponential model is worth understanding as the "ideal case" of population growth. It assumes unlimited resources, no predators, no disease, and no competition conditions that are never exactly true in nature but are approximately true for short periods when a population is small relative to its resources. The model predicts explosive growth: the population doubles in a fixed time (the doubling time), and the doubling repeats indefinitely. The Rule of 70 is a convenient approximation of the doubling time: divide 70 by the growth rate (as a percentage) to get the approximate doubling time in years. The rule comes from the fact that ln(2) ≈ 0.693, and 70 is a convenient round number close to 100 × ln(2).

The logistic model is worth understanding as the "realistic case." It adds the carrying capacity K, which is the maximum population the environment can sustain. When the population is small (P ≪ K), the factor (1 − P/K) is close to 1, and the growth is approximately exponential. As P approaches K, the factor approaches 0, and the growth slows to a stop. The result is an S-shaped curve: rapid growth at first, then slowing, then leveling off at K. The logistic model is the standard model for populations with limited resources, and it is used to model everything from bacteria in a petri dish to deer in a forest.

The carrying capacity is worth understanding as an emergent property of the environment, not a fixed constant. It depends on food availability, water, space, predators, disease, and competition, and it can change over time as the environment changes. The logistic model treats K as a constant for simplicity, but real ecosystems are more complex. The model is still useful as a first approximation, and it captures the essential dynamics: growth is fast when resources are plentiful, and it slows when resources become scarce.

Worked Example 1 (Exponential growth of algae):
An invasive algae patch covers 12 m² of a pond and grows by 14% per week. Estimate its doubling time and its area after 3 weeks.
- Step 1: Doubling time ≈ 70 / 14 = 5 weeks.
- Step 2: Area after 3 weeks: A = 12 × (1.14)³ ≈ 12 × 1.4815 ≈ 17.78 m².
- Conclusion: the algae doubles about every 5 weeks, and after 3 weeks it covers about 17.78 m².

The example shows both the Rule of 70 and the exponential growth formula. The doubling time is an estimate (5 weeks), and the area after 3 weeks is an exact computation. The example is worth studying because it combines both tools, and because the algae scenario is a realistic invasive-species problem.

Worked Example 2 (Rule of 70 with different rates):
A population grows at 3.5% per year. How long does it take to double? What about 7% per year?
- At 3.5%: doubling time ≈ 70 / 3.5 = 20 years.
- At 7%: doubling time ≈ 70 / 7 = 10 years.
- Conclusion: doubling the growth rate halves the doubling time.

The example shows the inverse relationship between growth rate and doubling time. The Rule of 70 makes the relationship transparent: T ≈ 70/r, so doubling r halves T. The example is worth studying because it shows the rule's convenience, and because the inverse relationship is a useful intuition.

Worked Example 3 (Exponential growth computation):
A bacteria colony starts with 500 cells and doubles every 3 hours. How many cells are there after 12 hours?
- Number of doublings = 12 / 3 = 4.
- Population = 500 × 2⁴ = 500 × 16 = 8,000 cells.
- Conclusion: after 12 hours, the colony has 8,000 cells.

The example shows the exponential growth computation with a doubling time. The number of doublings is the elapsed time divided by the doubling time, and the population is the initial population times 2 raised to that power. The example is worth studying because it is the simplest exponential growth calculation, and because the result (8,000) is easy to verify.

Worked Example 4 (Logistic growth interpretation):
A forest has a carrying capacity of K = 2,000 deer. The current population is 1,900. How does the growth rate compare to when the population was 500?
- At P = 500: (1 − P/K) = 1 − 500/2000 = 0.75, so growth is 75% of the maximum rate.
- At P = 1,900: (1 − P/K) = 1 − 1900/2000 = 0.05, so growth is only 5% of the maximum rate.
- Conclusion: the growth rate is much slower near the carrying capacity.

The example shows the logistic growth factor (1 − P/K). Near the carrying capacity, the factor is small, so the growth is slow. The example is worth studying because it quantifies the "slowing down" that the logistic model predicts, and because the factor is the key to the model's behavior.

Worked Example 5 (Logistic growth computation):
A population of 100 rabbits lives in a meadow with carrying capacity K = 1,000 and intrinsic growth rate r = 0.2 per year. Using the logistic growth rate dP/dt = rP(1 − P/K), estimate the population growth rate at the current population.
- dP/dt = 0.2 × 100 × (1 − 100/1000) = 0.2 × 100 × 0.9 = 18 rabbits per year.
- Conclusion: the population is growing at about 18 rabbits per year at the current size.

The example shows the logistic growth-rate computation. The rate is the product of r, P, and (1 − P/K), and the result is the instantaneous growth rate. The example is worth studying because it shows the differential equation in action, and because the computation is straightforward.

Worked Example 6 (Comparing exponential and logistic):
A population of 50 bacteria doubles every hour in a petri dish. The dish can support at most 5,000 bacteria (carrying capacity). After 6 hours, how many bacteria are there under exponential growth, and what does the logistic model predict?
- Exponential: 50 × 2⁶ = 50 × 64 = 3,200 bacteria.
- Logistic: the population would start slowing as it approaches 5,000, so the actual count would be somewhat less than 3,200 (but still close, since 3,200 is still below the carrying capacity).
- Conclusion: the exponential model is a good approximation until the population approaches K.

The example compares the two models. The exponential model gives 3,200 after 6 hours, and the logistic model would give a similar value because the population is still below K. The example is worth studying because it shows when the exponential approximation is valid, and because it illustrates the transition between the two models.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CAPTURE-RECAPTURE (LINCOLN-PETERSEN INDEX)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

How do biologists count fish in a lake or deer in a forest without catching every single one? They use the Capture-Recapture method:

Step 1: Capture and tag M animals, then release them back into the habitat.
Step 2: Later, capture a second random sample of size n, and count how many (m) carry a tag.
Step 3: Set up a proportion assuming the tagged fraction in the sample equals the tagged fraction in the whole population N:
  M / N ≈ m / n   =>   N ≈ (M × n) / m

The capture-recapture method is worth understanding as a sampling technique. The key assumption is that the tagged animals mix randomly with the untagged population, so the proportion of tagged animals in the second sample is representative of the proportion in the whole population. If this assumption holds, the proportion M/N (tagged fraction in the population) equals m/n (tagged fraction in the sample), and solving for N gives the estimate.

The assumptions are worth understanding because they determine when the method is valid. The method assumes: (1) the population is closed (no immigration, emigration, births, or deaths between the two samples), (2) the tags are not lost, (3) the tagged animals mix randomly with the untagged population, and (4) the second sample is random. If any of these assumptions fails, the estimate can be biased. For example, if tagged animals are more likely to be recaught (because they are less wary of traps), the estimate will be too small; if they are more likely to die (because the tags are harmful), the estimate will be too large.

The Lincoln-Petersen index is worth understanding as the simplest capture-recapture estimator. It is the formula N ≈ (M × n)/m, and it is the standard starting point for population estimation. More sophisticated estimators (Schnabel, Jolly-Seber, etc.) handle open populations, multiple samples, and imperfect detection, but the Lincoln-Petersen index is the foundation.

The formula can be rearranged in useful ways. If M = 80, n = 100, and m = 16, then N ≈ (80 × 100)/16 = 500. If the biologist wants a more precise estimate, they can increase M (tag more animals) or n (sample more animals), which reduces the sampling error. The precision of the estimate depends on the sample sizes, and larger samples give more reliable estimates.

Worked Example 7 (Capture-recapture of trout):
Biologists catch and tag 80 trout in a lake and release them. A week later, they catch 100 trout and find that 16 of them have tags. Estimate the total trout population.
- M = 80, n = 100, m = 16.
- N ≈ (80 × 100) / 16 = 8,000 / 16 = 500 trout.
- Conclusion: the estimated population is 500 trout.

The example is the standard capture-recapture computation. The tagged fraction in the sample (16/100 = 16%) is assumed to equal the tagged fraction in the population (80/N), and solving for N gives 500. The example is worth studying because it is the simplest application, and because the numbers (80, 100, 16) give a clean answer.

Worked Example 8 (Capture-recapture of turtles):
Researchers tag 50 turtles in a pond. Later, they capture 60 turtles and find that 10 are tagged. Estimate the total turtle population.
- M = 50, n = 60, m = 10.
- N ≈ (50 × 60) / 10 = 3000 / 10 = 300 turtles.
- Conclusion: the estimated population is 300 turtles.

The example shows another capture-recapture computation. The numbers give a clean estimate (300), and the computation is the same as the previous example. The example is worth studying because it reinforces the method, and because the turtle scenario is a common conservation application.

Worked Example 9 (Capture-recapture with a higher recapture rate):
Biologists tag 100 deer. Later, they sample 150 deer and find 30 tagged. Estimate the population.
- M = 100, n = 150, m = 30.
- N ≈ (100 × 150) / 30 = 15000 / 30 = 500 deer.
- Conclusion: the estimated population is 500 deer.

The example shows a case with a higher recapture count. The tagged fraction in the sample (30/150 = 20%) is higher than in the previous examples, which gives a smaller population estimate (500). The example is worth studying because it shows how the recapture rate affects the estimate, and because the computation is straightforward.

Worked Example 10 (Capture-recapture with a low recapture rate):
Biologists tag 200 fish. Later, they sample 200 fish and find only 10 tagged. Estimate the population.
- M = 200, n = 200, m = 10.
- N ≈ (200 × 200) / 10 = 40000 / 10 = 4,000 fish.
- Conclusion: the estimated population is 4,000 fish.

The example shows a low recapture rate. The tagged fraction in the sample (10/200 = 5%) is small, which gives a large population estimate (4,000). The example is worth studying because it shows that a low recapture rate implies a large population, and because the estimate is less precise when m is small.

Worked Example 11 (Checking the assumption):
A biologist tags 50 fish and later samples 100 fish, finding 25 tagged. Is the capture-recapture estimate reasonable?
- N ≈ (50 × 100) / 25 = 5000 / 25 = 200 fish.
- But 25 out of 100 tagged is 25%, and 50 tagged out of 200 total is also 25%, so the estimate is consistent.
- However, if the tagged fish are more likely to be recaught (e.g., because they are less wary), the estimate of 200 may be too low.
- Conclusion: the estimate is consistent with the data, but the assumptions must be checked.

The example emphasizes the assumptions of the method. The arithmetic gives 200, but the validity of the estimate depends on the random-mixing assumption. The example is worth studying because it shows that the formula alone is not enough the biologist must also consider whether the assumptions are satisfied.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CARBON FOOTPRINT AND RESOURCE RATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sustainability calculations convert everyday energy use into CO₂ equivalents using unit rates:

• Example: Burning 1 gallon of gasoline produces roughly 8.89 kg (19.6 lb) of CO₂.

• Driving a car that gets 30 miles per gallon (mpg) for 12,000 miles per year uses:
  12,000 ÷ 30 = 400 gallons → 400 × 8.89 = 3,556 kg (≈ 3.56 metric tons) of CO₂.

The carbon-footprint calculation is worth understanding as a chain of unit conversions. The activity (miles driven) is converted to fuel use (gallons) by dividing by the fuel efficiency (mpg), and the fuel use is converted to emissions (kg CO₂) by multiplying by the emission factor (8.89 kg/gallon). The result is the annual CO₂ emissions, which can be compared across activities or used to set reduction targets.

The emission factor is worth understanding as a physical constant. Burning 1 gallon of gasoline produces about 8.89 kg of CO₂ because gasoline is mostly carbon (about 87% by weight), and each carbon atom combines with two oxygen atoms to form CO₂. The factor is a standard value used in carbon accounting, and it is the same regardless of the vehicle the vehicle's fuel efficiency determines how many gallons are burned, but the emission factor is fixed.

The fuel-efficiency calculation is worth understanding as a lever for reducing emissions. Switching from a 20 mpg car to a 40 mpg car halves the fuel use, which halves the emissions. The example is worth studying because it shows the direct relationship between fuel efficiency and carbon footprint, and because it is a practical way to reduce emissions.

The water-conservation calculation is worth understanding as another unit-rate application. A dripping faucet loses water at a constant rate (e.g., 0.5 mL/min), and the total loss is the rate times the time. The calculation converts the rate to a daily or annual total, which makes the waste tangible. The example is worth studying because it shows that small rates can add up to large totals over time.

Worked Example 12 (Carbon footprint of driving):
A car gets 30 mpg and is driven 12,000 miles per year. How much CO₂ does it produce?
- Gallons used = 12,000 / 30 = 400.
- CO₂ produced = 400 × 8.89 = 3,556 kg ≈ 3.56 metric tons.
- Conclusion: the car produces about 3.56 metric tons of CO₂ per year.

The example is the standard carbon-footprint computation. The miles are converted to gallons, and the gallons are converted to CO₂. The example is worth studying because it is the most common carbon-footprint calculation, and because the result (3.56 tons) is a realistic annual figure for a typical car.

Worked Example 13 (Switching to a more efficient car):
A driver switches from a 20 mpg car to a 40 mpg car and drives 10,000 miles per year. How much CO₂ is saved?
- Old car: 10,000 / 20 = 500 gallons → 500 × 8.89 = 4,445 kg.
- New car: 10,000 / 40 = 250 gallons → 250 × 8.89 = 2,222.5 kg.
- Savings: 4,445 − 2,222.5 = 2,222.5 kg ≈ 2.22 metric tons.
- Conclusion: the switch saves about 2.22 metric tons of CO₂ per year.

The example shows the effect of improving fuel efficiency. Halving the fuel use halves the emissions, and the savings are substantial. The example is worth studying because it quantifies the benefit of a practical change, and because the calculation is a direct application of the carbon-footprint formula.

Worked Example 14 (Carbon footprint of a flight):
A round-trip flight from New York to London produces about 1,000 kg of CO₂ per passenger (a rough estimate). If a traveler takes 2 such flights per year, what is their annual flight footprint?
- 2 × 1,000 = 2,000 kg = 2 metric tons.
- Conclusion: the traveler's annual flight footprint is about 2 metric tons.

The example shows a carbon-footprint estimate for air travel. The per-flight estimate (1,000 kg) is a rough figure, and the annual total is the per-flight figure times the number of flights. The example is worth studying because air travel is a major component of many carbon footprints, and because the calculation is simple.

Worked Example 15 (Water conservation):
A faucet drips at 10 drops per minute, and each drop is about 0.05 mL. How much water is wasted in a year?
- Drip rate = 10 × 0.05 = 0.5 mL/min.
- Daily waste = 0.5 × 60 × 24 = 720 mL/day.
- Annual waste = 720 × 365 = 262,800 mL ≈ 263 liters.
- Conclusion: the dripping faucet wastes about 263 liters of water per year.

The example shows the water-conservation computation. The drip rate is converted to a daily total, then to an annual total. The example is worth studying because it shows how a small rate adds up over time, and because the result (263 liters) is a tangible amount of waste.

Worked Example 16 (Carbon footprint of electricity):
A household uses 10,000 kWh of electricity per year. If the grid emits 0.5 kg CO₂ per kWh, what is the annual CO₂ footprint?
- CO₂ = 10,000 × 0.5 = 5,000 kg = 5 metric tons.
- Conclusion: the household's electricity footprint is 5 metric tons of CO₂ per year.

The example shows the electricity carbon-footprint computation. The kWh usage is multiplied by the grid emission factor, and the result is the annual CO₂. The example is worth studying because electricity is a major component of household footprints, and because the calculation is a simple multiplication.

Worked Example 17 (Comparing transportation options):
A person can commute 10 miles each way by car (25 mpg) or by bus. The car produces 8.89 kg CO₂ per gallon; the bus produces about 0.1 kg CO₂ per passenger-mile. Which commute has the lower footprint?
- Car: 20 miles/day / 25 mpg = 0.8 gallons/day → 0.8 × 8.89 = 7.11 kg CO₂/day.
- Bus: 20 miles × 0.1 kg/mile = 2 kg CO₂/day.
- Conclusion: the bus commute produces about 2 kg CO₂/day, versus 7.11 kg for the car a savings of about 5.11 kg/day.

The example compares two transportation options. The car's footprint is computed from fuel use, and the bus's footprint is computed from the per-passenger-mile rate. The example is worth studying because it shows how to compare options, and because the bus is clearly the lower-footprint choice.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. BIODIVERSITY AND ECOSYSTEM MODELING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Beyond population growth and carbon footprints, mathematics is used to measure biodiversity and model ecosystem interactions.

• Species Richness and Diversity: The simplest measure of biodiversity is species richness (the number of species in a habitat). A more sophisticated measure is the Shannon diversity index:
  H = −Σ p_i × ln(p_i)
  where p_i is the proportion of individuals belonging to species i. Higher H means more diverse.

• Predator-Prey Models (Lotka-Volterra): The populations of predators and prey interact in a cycle. The equations are:
  dP/dt = αP − βPQ (prey)
  dQ/dt = δPQ − γQ (predators)
  where P is prey, Q is predator, and α, β, δ, γ are positive constants. The solutions are oscillations: when prey are abundant, predators grow; when predators are abundant, prey decline; and the cycle repeats.

• Invasive Species: Exponential growth models are used to predict the spread of invasive species, and logistic models are used to predict the eventual equilibrium.

The Shannon diversity index is worth understanding as a measure of both richness and evenness. A habitat with many species, each with similar abundance, has a high H; a habitat with one dominant species has a low H. The index is used in conservation biology to compare habitats and to monitor changes over time.

The Lotka-Volterra model is worth understanding as the simplest predator-prey model. The equations capture the feedback between the two populations: more prey means more food for predators, which increases the predator population; more predators means more predation, which decreases the prey population. The result is a cycle, and the cycle is the model's most distinctive prediction.

Worked Example 18 (Species richness):
A forest has 5 species of birds, and a meadow has 8 species. Which has higher species richness?
- Species richness is simply the number of species.
- The meadow (8 species) has higher richness than the forest (5 species).
- Conclusion: the meadow has higher species richness.

The example shows the simplest biodiversity measure. Species richness is just a count, and the comparison is trivial. The example is worth studying because it is the starting point for biodiversity measurement, and because it is easy to compute.

Worked Example 19 (Shannon diversity index):
A habitat has two species, with 90 individuals of species A and 10 of species B. What is the Shannon diversity index?
- p_A = 0.9, p_B = 0.1.
- H = −(0.9 × ln 0.9 + 0.1 × ln 0.1) = −(0.9 × (−0.105) + 0.1 × (−2.303)) = −(−0.0945 − 0.2303) = 0.3248.
- Conclusion: H ≈ 0.325, which is low (the habitat is dominated by one species).

The example shows the Shannon index computation. The index is low because one species dominates (90% of individuals). The example is worth studying because it shows the index's sensitivity to evenness, and because the computation involves logarithms.

Worked Example 20 (Shannon diversity with even abundance):
A habitat has two species, with 50 individuals of each. What is the Shannon diversity index?
- p_A = 0.5, p_B = 0.5.
- H = −(0.5 × ln 0.5 + 0.5 × ln 0.5) = −(0.5 × (−0.693) + 0.5 × (−0.693)) = 0.693.
- Conclusion: H ≈ 0.693, which is higher than the previous example (the habitat is more even).

The example shows the effect of evenness. The index is higher when the species are equally abundant. The example is worth studying because it contrasts with the previous example, and because it shows that H measures both richness and evenness.

Worked Example 21 (Lotka-Volterra cycle):
In a predator-prey system, the prey population grows when predators are few, and the predator population grows when prey are abundant. This creates a cycle: prey increase → predators increase → prey decrease → predators decrease → prey increase → ... The cycle repeats indefinitely in the basic model.

The example describes the Lotka-Volterra cycle qualitatively. The cycle is the model's key prediction, and it is observed in real predator-prey systems (e.g., lynx and hare). The example is worth studying because it shows the model's behavior without requiring the differential equations, and because the cycle is an emergent property of the interactions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. MATH AND THE ENVIRONMENT IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The mathematical tools in this topic are used across a wide range of environmental applications.

• Wildlife management: Population models (exponential and logistic) are used to set hunting quotas, plan conservation efforts, and predict the effects of habitat loss.

• Conservation biology: Capture-recapture is used to estimate endangered populations, and biodiversity indices are used to prioritize habitats for protection.

• Climate science: Carbon-footprint calculations and emission models are used to project temperature rise and to evaluate mitigation strategies.

• Energy policy: The comparison of transportation options and electricity sources is a carbon-footprint calculation, and it informs decisions about subsidies, regulations, and infrastructure.

• Invasive species management: Exponential and logistic models predict the spread of invasive species and the effectiveness of control measures.

• Fisheries: The logistic model is the basis for the maximum sustainable yield (MSY) concept, which determines how many fish can be harvested without depleting the population.

The variety of applications is worth emphasizing because it shows that the math-environment connection is not a single idea but a family of ideas. Each environmental problem has its own model, its own data, and its own decisions, and the tools in this topic are the common foundation.

Worked Example 22 (Maximum sustainable yield):
In a logistic fishery, the maximum sustainable yield (MSY) occurs at half the carrying capacity (K/2). If a fish population has K = 10,000 and is currently at 5,000, it is at the MSY point. Harvesting at the MSY rate keeps the population stable at K/2.

The example shows the MSY concept. The MSY is the largest catch that can be sustained indefinitely, and it occurs at K/2 in the logistic model. The example is worth studying because it is a key concept in fisheries management, and because it shows the logistic model's practical application.

Worked Example 23 (Habitat loss):
A forest with a carrying capacity of 1,000 deer loses half its area to development. Assuming the carrying capacity scales with area, what is the new K?
- New K = 1,000 × 0.5 = 500 deer.
- Conclusion: the habitat can now support only 500 deer.

The example shows how habitat loss affects carrying capacity. The K scales with the available area, so losing half the area halves the K. The example is worth studying because habitat loss is a major threat to biodiversity, and because the calculation is simple.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the growth formulas or misunderstanding the capture-recapture assumptions.

• Using the Rule of 70 with a rate expressed as a decimal instead of a percentage. The rule is T ≈ 70 / r%, where r% is the growth rate as a percentage. Using the decimal (e.g., 0.035 instead of 3.5) gives a doubling time 100 times too large.

• Assuming exponential growth continues forever. Real populations are limited by resources, so the exponential model is only valid for short periods or small populations. The logistic model is more realistic for long-term projections.

• Forgetting the carrying capacity in logistic growth. The logistic model requires K, and ignoring it reduces the model to exponential growth (which is wrong for long-term projections).

• Confusing the growth rate r with the doubling time. The growth rate is a percentage per unit time; the doubling time is a number of time units. They are related by the Rule of 70, but they are not the same quantity.

• Using the capture-recapture formula without checking the assumptions. The method assumes a closed population, random mixing, no tag loss, and a random second sample. If any assumption fails, the estimate can be biased.

• Confusing the tagged count M with the total population N. M is the number of animals tagged in the first sample, N is the estimated total population. The formula estimates N, not M.

• Forgetting the units in carbon-footprint calculations. The emission factor is in kg CO₂ per gallon, the fuel efficiency is in miles per gallon, and the distance is in miles. The units must cancel correctly to give kg CO₂.

• Confusing CO₂ with CO₂ equivalent (CO₂e). Different greenhouse gases have different global warming potentials (GWP), and CO₂e is a common unit that expresses all gases in terms of CO₂. The 8.89 kg/gallon figure is for CO₂ alone; a full carbon footprint may include other gases.

• Assuming a dripping faucet is negligible. A small drip rate (0.5 mL/min) adds up to about 263 liters per year, which is not negligible. Small rates over long times can produce large totals.

• Using the Shannon index without understanding what it measures. The Shannon index H measures both richness and evenness, not just the number of species. A habitat with many species but one dominant species can have a low H.

• Applying the Lotka-Volterra model to a system that does not match its assumptions. The model assumes no carrying capacity, no other species, and simple predator-prey interactions. Real ecosystems are more complex, and the model is a simplification.

Every one of these errors disappears if the formulas are applied with the correct units (percentage vs. decimal, kg vs. tons), the assumptions of the models are checked, and the distinction between different quantities (rate vs. time, tagged vs. total) is kept clear.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Exponential growth models rapid unchecked expansion; the Rule of 70 estimates doubling time as 70 / (% rate). The exponential model is valid for short periods or small populations.

• Logistic growth incorporates carrying capacity K, producing an S-curve that levels off as resources tighten. The growth rate is proportional to P × (1 − P/K).

• Capture-recapture estimates total wildlife population via N ≈ (M × n) / m. The method assumes a closed population, random mixing, no tag loss, and a random second sample.

• Dimensional analysis and emission rates quantify carbon footprints and guide conservation decisions. Burning 1 gallon of gasoline produces about 8.89 kg of CO₂.

• The carbon footprint of driving is (miles / mpg) × 8.89 kg CO₂/gallon. Switching to a more efficient car reduces the footprint proportionally.

• Biodiversity is measured by species richness (a count) and the Shannon diversity index H = −Σ p_i ln(p_i), which accounts for both richness and evenness.

• Predator-prey models (Lotka-Volterra) predict cycles: prey increase → predators increase → prey decrease → predators decrease → prey increase.

• The maximum sustainable yield (MSY) in a logistic fishery occurs at half the carrying capacity (K/2).

• Habitat loss reduces carrying capacity proportionally: losing half the area halves K.

• Small rates over long times can produce large totals (a dripping faucet wastes about 263 liters per year).

• Carbon-footprint calculations convert activity (miles, kWh) to environmental impact (kg CO₂) using unit rates, and they can compare options (car vs. bus, efficient vs. inefficient).

• The math-environment connection spans population modeling, wildlife estimation, biodiversity measurement, carbon accounting, and ecosystem modeling.

• The tools in this topic are the foundation for environmental decision-making: they quantify the effects of conservation, development, and energy choices.
`,
  examples: [
    "Rule of 70: A population growing at 3.5% per year doubles in roughly 70 / 3.5 = 20 years.",
    "Capture-recapture: Tagging 50 turtles, then sampling 60 turtles and finding 10 tagged gives N ≈ (50 × 60) / 10 = 300 turtles.",
    "If a forest has carrying capacity K = 2,000 deer, growth slows sharply once the population nears 2,000.",
    "Switching from a 20 mpg car to a 40 mpg car over 10,000 miles cuts fuel use from 500 to 250 gallons, halving CO2 emissions.",
    "Water conservation: Fixing a faucet dripping 10 drops/min (≈ 0.5 mL/min) saves 0.5 × 60 × 24 = 720 mL/day (≈ 263 L/year).",
    "An algae patch growing at 14% per week has a doubling time of 70/14 = 5 weeks; after 3 weeks it grows from 12 m² to 12 × 1.14³ ≈ 17.78 m².",
    "A population growing at 7% per year doubles in 70/7 = 10 years; at 3.5%, it doubles in 20 years.",
    "A bacteria colony starting at 500 cells and doubling every 3 hours has 500 × 2⁴ = 8,000 cells after 12 hours.",
    "A deer population at 1,900 with K = 2,000 has a growth factor (1 − 1900/2000) = 0.05, so growth is only 5% of the maximum rate.",
    "A rabbit population of 100 with r = 0.2 and K = 1,000 grows at 0.2 × 100 × 0.9 = 18 rabbits per year.",
    "A 30 mpg car driven 12,000 miles per year produces 400 × 8.89 = 3,556 kg ≈ 3.56 metric tons of CO₂.",
    "A 20 mpg car driven 10,000 miles produces 4,445 kg CO₂; a 40 mpg car produces 2,222.5 kg, a savings of about 2.22 metric tons.",
    "A household using 10,000 kWh per year at 0.5 kg CO₂/kWh produces 5,000 kg = 5 metric tons of CO₂.",
    "A bus commute of 20 miles at 0.1 kg CO₂/passenger-mile produces 2 kg CO₂, versus 7.11 kg for a 25 mpg car.",
    "A habitat with 90 individuals of species A and 10 of species B has a Shannon index H ≈ 0.325 (low diversity, dominated by one species).",
    "A habitat with 50 individuals of each of two species has H ≈ 0.693 (higher diversity, even abundance).",
    "In a logistic fishery with K = 10,000, the maximum sustainable yield occurs at K/2 = 5,000 fish.",
    "A forest with K = 1,000 deer that loses half its area has a new K = 500 deer.",
    "The capture-recapture estimate is N ≈ (M × n)/m; tagging 100 deer, sampling 150, and finding 30 tagged gives 500 deer.",
    "Tagging 200 fish, sampling 200, and finding 10 tagged gives N ≈ 4,000 fish (a low recapture rate implies a large population).",
    "A population of 50 bacteria doubling every hour reaches 50 × 2⁶ = 3,200 after 6 hours (exponential model), close to the carrying capacity of 5,000.",
    "A dripping faucet at 0.5 mL/min wastes 720 mL/day, or about 263 liters per year.",
    "The Rule of 70 is an approximation: the exact doubling time is ln(2)/r ≈ 0.693/r, and 70 is a convenient round number close to 100 × 0.693.",
    "Carbon-footprint units must cancel: (miles) / (miles/gallon) = gallons; gallons × (kg CO₂/gallon) = kg CO₂.",
    "The Shannon index H = −Σ p_i ln(p_i) measures both richness and evenness; a habitat with many species but one dominant species can have a low H.",
  ],
};

export default topic;