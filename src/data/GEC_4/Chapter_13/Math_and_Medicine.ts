const topic = {
  id: "math-and-medicine",
  title: "Math and Medicine",
  summary:
    "Mathematics underpins healthcare through dosage calculations, exponential drug decay and half-life, diagnostic test probabilities (Bayes' theorem), and epidemic modeling.",
  details: `
Accurate mathematics is literally life-saving in medicine from calculating safe pediatric medication doses and IV drip rates to interpreting diagnostic lab tests and forecasting disease outbreaks. The arithmetic of medicine is not optional: a decimal-point error in a dosage calculation can harm a patient, a misread probability in a diagnostic test can lead to unnecessary anxiety or missed treatment, and a misunderstanding of epidemic growth can lead to public-health decisions that cost lives. This topic covers the four mathematical pillars of clinical practice: dosage calculation, pharmacokinetics (drug decay), diagnostic reasoning (Bayes' theorem), and epidemiology (epidemic modeling).

The theme connecting all four is that mathematics provides the tools for making decisions under uncertainty. A dose calculation converts a prescription (mg/kg) into a measurable volume (mL). A half-life calculation predicts how long a drug remains active. A Bayes calculation combines a test result with prior knowledge of disease prevalence to estimate the probability of disease. An epidemic model predicts whether an outbreak will grow or fade. In each case, the mathematics is the bridge between the raw data (weight, time, test result, case count) and the clinical decision (how much to give, when to redose, whether to treat, what public-health measures to take).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DOSAGE AND IV DRIP RATE CALCULATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Many medications are prescribed by body weight (mg/kg) or delivered intravenously (mL/hr or drops/min). The calculations are chains of unit conversions, and each step must be checked carefully.

• Weight-Based Dose:
  Total Dose = (Patient Weight in kg) × (Prescribed mg/kg)

• Liquid Volume to Administer:
  Volume (mL) = (Desired Dose) / (Concentration in mg/mL)

• IV Drip Rate (gtt/min, where gtt = drops):
  Drip Rate = (Total Volume in mL × Drop Factor in gtt/mL) / (Time in minutes)

The dosage calculation is worth understanding as a dimensional-analysis problem. Every quantity has units (kg, mg, mL, min, gtt), and the calculation must produce the correct units at each step. For example, the weight-based dose multiplies kg by mg/kg to get mg (the kg cancels). The liquid volume divides mg by mg/mL to get mL (the mg cancels). The drip rate multiplies mL by gtt/mL to get gtt, then divides by minutes to get gtt/min. Checking that the units cancel correctly is the single most important safety check in dosage calculation.

The weight-based dose is the most common pediatric calculation. Children have smaller body masses, and many drugs are dosed per kilogram to scale the dose appropriately. The formula is simple (weight × dose per kg), but the arithmetic must be precise a misplaced decimal point can produce a tenfold error. The "divided into equal doses" step adds another layer: if the daily dose is given twice a day, each dose is half the daily total; if four times a day, each dose is a quarter, and so on.

The liquid-volume calculation converts a dose in milligrams to a volume in milliliters. The conversion factor is the concentration (mg/mL), and the volume is the dose divided by the concentration. For example, a concentration of 50 mg / 5 mL is 10 mg/mL, so a 35 mg dose requires 35/10 = 3.5 mL. The concentration is often printed on the medication label, and misreading it is a common source of error.

The IV drip-rate calculation is the most unit-heavy of the three. The drop factor (gtt/mL) depends on the IV tubing (macrodrip vs. microdrip), and the time is usually given in hours but must be converted to minutes. The formula multiplies the volume by the drop factor to get the total number of drops, then divides by the time in minutes to get the rate in drops per minute. Rounding to the nearest whole drop is standard, since a fraction of a drop cannot be counted.

Worked Example 1 (Pediatric weight-based dose):
A child weighs 22 kg and is prescribed amoxicillin at 25 mg/kg per day, divided into two equal doses.
- Step 1: Total daily dose = 22 × 25 = 550 mg/day.
- Step 2: Single dose (twice daily) = 550 ÷ 2 = 275 mg per dose.
- Conclusion: the child receives 275 mg per dose, twice a day.

The example is the standard pediatric dosage computation. The weight-based dose is computed first, then divided by the dosing frequency. The example is worth studying because it is the most common pediatric calculation, and because the two-step structure (daily total, then per-dose) is typical of real prescriptions.

Worked Example 2 (Liquid volume from a dose):
A patient needs 35 mg of a liquid medication with concentration 50 mg / 5 mL. How many mL should be administered?
- Step 1: Convert the concentration to mg/mL: 50 mg / 5 mL = 10 mg/mL.
- Step 2: Volume = 35 mg / 10 mg/mL = 3.5 mL.
- Conclusion: administer 3.5 mL.

The example shows the liquid-volume computation. The concentration is first converted to mg/mL, then the dose is divided by the concentration. The example is worth studying because the concentration is often given as "X mg per Y mL" rather than "X mg/mL," and the conversion step is easy to forget.

Worked Example 3 (IV drip rate):
An IV of 1,000 mL is to be delivered over 8 hours (480 minutes) with a drop factor of 15 gtt/mL. What is the drip rate in drops per minute?
- Drip Rate = (1000 × 15) / 480 = 15000 / 480 = 31.25 gtt/min.
- Round to the nearest whole drop: 31 gtt/min.
- Conclusion: the IV runs at about 31 drops per minute.

The example shows the IV drip-rate computation. The volume is multiplied by the drop factor, then divided by the time in minutes. The example is worth studying because the time must be converted from hours to minutes, and because the rounding to whole drops is standard practice.

Worked Example 4 (IV drip rate with a microdrip):
An IV of 500 mL is to be delivered over 4 hours (240 minutes) with a drop factor of 60 gtt/mL (microdrip). What is the drip rate?
- Drip Rate = (500 × 60) / 240 = 30000 / 240 = 125 gtt/min.
- Conclusion: the IV runs at 125 drops per minute (microdrip delivers more drops per mL, so the rate is higher).

The example shows the microdrip case. The drop factor of 60 gtt/mL is typical of microdrip tubing, and the resulting rate is much higher than macrodrip. The example is worth studying because the drop factor varies with the tubing, and because the computation is the same regardless.

Worked Example 5 (Reverse computation finding the weight):
A child is prescribed 300 mg of a medication dosed at 15 mg/kg per day. What is the child's weight?
- Total daily dose = 300 mg.
- Weight = 300 mg / 15 mg/kg = 20 kg.
- Conclusion: the child weighs 20 kg.

The example shows a reverse computation. Given the dose and the mg/kg rate, the weight is the dose divided by the rate. The example is worth studying because reverse problems are common in clinical practice (e.g., checking whether a prescribed dose is appropriate for a patient's weight).

Worked Example 6 (Reverse computation finding the concentration):
A nurse administers 4 mL of a liquid to deliver a 200 mg dose. What is the concentration?
- Concentration = 200 mg / 4 mL = 50 mg/mL.
- Conclusion: the concentration is 50 mg/mL.

The example shows another reverse computation. Given the volume and the dose, the concentration is the dose divided by the volume. The example is worth studying because checking the concentration against the label is a standard safety practice.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DRUG HALF-LIFE AND EXPONENTIAL DECAY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The body clears most drugs from the bloodstream at a rate proportional to the current amount present (exponential decay). The Half-Life (t₁/₂) is the time required for the concentration of a drug in the body to decrease by 50%:

  A(t) = A₀ × (1/2)^(t / t₁/₂)

where A₀ is the initial amount, A(t) is the amount at time t, and t₁/₂ is the half-life.

The half-life formula is worth understanding as a special case of exponential decay. The general form is A(t) = A₀ e^(−kt), where k is the decay constant. The half-life is related to k by t₁/₂ = ln(2)/k ≈ 0.693/k. The base-1/2 form and the base-e form are equivalent; the base-1/2 form is easier for hand calculations (each half-life halves the amount), while the base-e form is easier for calculus and for solving for k.

The "halving" interpretation is the most intuitive way to use the formula. After one half-life, half remains; after two half-lives, a quarter; after three, an eighth; after n half-lives, (1/2)ⁿ of the original. This is why the first step in most half-life problems is to compute the number of half-lives: n = t / t₁/₂. If n is an integer, the amount is A₀/2ⁿ. If n is not an integer, the formula gives a fractional power.

The clinical significance is worth understanding. The half-life determines the dosing interval: a drug with a short half-life must be given frequently (or by continuous infusion) to maintain therapeutic levels, while a drug with a long half-life can be given less often. The half-life also determines how long a drug remains detectable after the last dose after about 5 half-lives, less than 3% remains, which is why "5 half-lives" is often cited as the washout period.

Worked Example 7 (Drug remaining after 3 half-lives):
A patient receives 400 mg of a medication whose half-life is 6 hours. How much remains in the bloodstream after 18 hours?
- Step 1: Find the number of half-lives: 18 ÷ 6 = 3 half-lives.
- Step 2: A(18) = 400 × (1/2)³ = 400 × (1/8) = 50 mg.
- Conclusion: 50 mg remains after 18 hours.

The example is the standard half-life computation. The number of half-lives is an integer, so the halving is straightforward. The example is worth studying because it is the simplest half-life problem, and because the arithmetic (400 → 200 → 100 → 50) can be checked mentally.

Worked Example 8 (Drug remaining after a non-integer number of half-lives):
A patient receives 200 mg of a drug with a half-life of 5 hours. How much remains after 12 hours?
- Step 1: Number of half-lives = 12 / 5 = 2.4.
- Step 2: A(12) = 200 × (1/2)^2.4.
- Compute (1/2)^2.4: (1/2)^2 = 0.25, and (1/2)^0.4 ≈ 0.7579, so (1/2)^2.4 ≈ 0.1895.
- A(12) ≈ 200 × 0.1895 ≈ 37.9 mg.
- Conclusion: about 38 mg remains after 12 hours.

The example shows the non-integer case. The exponent 2.4 is not a whole number, so the halving must be computed with a calculator (or approximated). The example is worth studying because real problems rarely have integer half-lives, and because the formula handles fractional exponents correctly.

Worked Example 9 (Finding the half-life):
A drug concentration drops from 500 mg to 125 mg in 9 hours. What is the half-life?
- Step 1: The ratio is 125/500 = 1/4 = (1/2)², so 2 half-lives have passed.
- Step 2: 2 half-lives = 9 hours, so 1 half-life = 4.5 hours.
- Conclusion: the half-life is 4.5 hours.

The example shows a reverse computation. The ratio of final to initial amount is 1/4, which is (1/2)², so exactly 2 half-lives have passed. The half-life is then the total time divided by 2. The example is worth studying because the reverse computation is common when the half-life is unknown, and because the "recognize the power of 1/2" step is a useful skill.

Worked Example 10 (Finding the decay constant):
A drug has a half-life of 8 hours. What is the decay constant k in A(t) = A₀ e^(−kt)?
- k = ln(2) / t₁/₂ = 0.693 / 8 ≈ 0.0866 per hour.
- Conclusion: k ≈ 0.0866 h⁻¹.

The example shows the relationship between half-life and decay constant. The decay constant is the rate constant in the exponential form, and it is computed as ln(2) divided by the half-life. The example is worth studying because the base-e form is used in pharmacokinetics and in calculus-based models, and because the conversion between the two forms is a standard skill.

Worked Example 11 (Caffeine half-life):
Caffeine has a half-life of about 5 hours. If someone drinks 200 mg at noon, how much caffeine remains at 10 PM?
- Step 1: Time elapsed = 10 hours. Number of half-lives = 10 / 5 = 2.
- Step 2: A(10) = 200 × (1/2)² = 200 × 1/4 = 50 mg.
- Conclusion: 50 mg remains at 10 PM.

The example shows a common real-world half-life computation. Caffeine's 5-hour half-life is widely cited, and the noon-to-10-PM interval is exactly 2 half-lives. The example is worth studying because it makes the abstract formula concrete, and because the 200 → 100 → 50 halving is easy to follow.

Worked Example 12 (Time to reach a threshold):
A patient receives 1000 mg of a drug with a half-life of 6 hours. How long until the amount drops below 100 mg?
- Step 1: We need 1000 × (1/2)^(t/6) < 100, so (1/2)^(t/6) < 0.1.
- Step 2: Take log base 2: t/6 > log₂(10) ≈ 3.32, so t > 19.93 hours.
- Step 3: Round up: about 20 hours.
- Conclusion: the amount drops below 100 mg after about 20 hours.

The example shows the threshold computation. The inequality is solved by taking logarithms, and the result is rounded up to ensure the threshold is crossed. The example is worth studying because threshold problems are common in dosing (e.g., "when is it safe to redose?"), and because the logarithm step is the key technique.

Worked Example 13 (Washout period):
A drug has a half-life of 12 hours. After how many hours is less than 5% of the original dose remaining?
- Step 1: We need (1/2)^(t/12) < 0.05.
- Step 2: log₂(20) ≈ 4.32, so t/12 > 4.32, t > 51.9 hours.
- Step 3: About 52 hours (roughly 4.3 half-lives).
- Conclusion: the washout period is about 52 hours.

The example shows the washout computation. The 5% threshold corresponds to about 4.3 half-lives, and the time is the half-life times the number of half-lives. The example is worth studying because the "5 half-lives" rule of thumb (which gives about 3% remaining) is a standard clinical approximation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DIAGNOSTIC TESTING: SENSITIVITY, SPECIFICITY, AND BAYES' THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

No medical test is 100% perfect. The performance of a diagnostic test is described by three probabilities:

• Sensitivity (True Positive Rate): Probability the test is positive GIVEN the patient has the disease.
  Sensitivity = P(Positive | Disease)

• Specificity (True Negative Rate): Probability the test is negative GIVEN the patient is healthy.
  Specificity = P(Negative | Healthy)

• Positive Predictive Value (PPV): Probability a patient actually HAS the disease GIVEN a positive test result.
  PPV = P(Disease | Positive)

Crucial Insight: Even a very accurate test can produce many false positives if the disease is rare!

The crucial insight is worth understanding as the "base rate fallacy." Sensitivity and specificity describe the test's behavior given the disease status, but the PPV reverses the conditioning: it describes the disease status given the test result. These are different probabilities, and confusing them is a classic error. Bayes' theorem is the mathematical tool that converts one into the other, using the disease prevalence (the base rate) as the link.

Bayes' theorem in this context:
  PPV = P(Disease | Positive) = [P(Positive | Disease) × P(Disease)] / P(Positive)

where P(Positive) = P(Positive | Disease) × P(Disease) + P(Positive | Healthy) × P(Healthy)
= Sensitivity × Prevalence + (1 − Specificity) × (1 − Prevalence).

The formula is worth understanding as a weighted average. The numerator is the true positive rate (sensitivity times prevalence). The denominator is the total positive rate (true positives plus false positives). The PPV is the fraction of positives that are true positives. When the disease is rare (small prevalence), the denominator is dominated by false positives, so the PPV is small even when sensitivity and specificity are high.

The "natural frequencies" approach is worth understanding as an alternative to the formula. Instead of plugging into Bayes' theorem, consider a hypothetical population of 10,000 people. The number of sick people is 10,000 × prevalence. The number of true positives is sick × sensitivity. The number of healthy people is 10,000 × (1 − prevalence). The number of false positives is healthy × (1 − specificity). The PPV is true positives divided by (true positives + false positives). This approach is more intuitive for most people and avoids the formula.

Worked Example 14 (PPV with a rare disease):
A disease affects 1% of a population of 10,000 people (100 sick, 9,900 healthy). A test has 95% sensitivity and 95% specificity.
- Among 100 sick people: 95 test positive (true positives), 5 test negative.
- Among 9,900 healthy people: 95% test negative (9,405), and 5% test positive: 0.05 × 9,900 = 495 FALSE positives.
- Total positive tests = 95 + 495 = 590.
- PPV = 95 / 590 ≈ 16.1%.
- Conclusion: only about 16% of positive tests are true positives, despite the test being 95% accurate in both directions.

The example is the standard base-rate demonstration. The disease is rare (1%), so the healthy population is large (9,900), and even a 5% false positive rate produces 495 false positives far more than the 95 true positives. The example is worth studying because it is the most striking illustration of the base-rate fallacy, and because it shows why confirmatory testing is needed for rare diseases.

Worked Example 15 (PPV with a common disease):
A disease affects 20% of a population. A test has 95% sensitivity and 95% specificity. What is the PPV?
- Suppose 10,000 people: 2,000 sick, 8,000 healthy.
- True positives: 0.95 × 2,000 = 1,900.
- False positives: 0.05 × 8,000 = 400.
- Total positives: 1,900 + 400 = 2,300.
- PPV = 1,900 / 2,300 ≈ 82.6%.
- Conclusion: the PPV is much higher (82.6%) when the disease is common.

The example contrasts with the rare-disease case. The same test (95% sensitivity, 95% specificity) gives a much higher PPV when the disease is common (20%). The example is worth studying because it shows that PPV depends on prevalence, not just on the test's sensitivity and specificity.

Worked Example 16 (Negative Predictive Value):
Using the rare-disease example (1% prevalence, 95% sensitivity, 95% specificity), what is the Negative Predictive Value (NPV) the probability a patient is healthy given a negative test?
- True negatives: 9,405.
- False negatives: 5.
- Total negatives: 9,405 + 5 = 9,410.
- NPV = 9,405 / 9,410 ≈ 99.95%.
- Conclusion: a negative test is highly reliable (NPV ≈ 99.95%) even though a positive test is not (PPV ≈ 16.1%).

The example shows the NPV computation. The NPV is very high when the disease is rare, because most people are healthy and the test correctly identifies them. The example is worth studying because it shows the asymmetry between PPV and NPV: a rare disease makes positives unreliable but negatives highly reliable.

Worked Example 17 (Bayes' theorem directly):
Using the rare-disease example (prevalence 1%, sensitivity 95%, specificity 95%), compute the PPV using Bayes' theorem.
- P(Disease) = 0.01, P(Healthy) = 0.99.
- P(Positive | Disease) = 0.95.
- P(Positive | Healthy) = 1 − 0.95 = 0.05.
- P(Positive) = 0.95 × 0.01 + 0.05 × 0.99 = 0.0095 + 0.0495 = 0.059.
- PPV = (0.95 × 0.01) / 0.059 = 0.0095 / 0.059 ≈ 0.161 = 16.1%.
- Conclusion: the PPV is 16.1%, matching the natural-frequencies computation.

The example shows Bayes' theorem in its algebraic form. The result matches the natural-frequencies computation, which confirms that the two methods are equivalent. The example is worth studying because it shows the formula in action, and because the "P(Positive) = 0.059" intermediate step is the key to the calculation.

Worked Example 18 (Effect of a better test):
Using the rare-disease example (1% prevalence) but with a test that has 99% sensitivity and 99% specificity, what is the PPV?
- P(Positive | Disease) = 0.99, P(Positive | Healthy) = 0.01.
- P(Positive) = 0.99 × 0.01 + 0.01 × 0.99 = 0.0099 + 0.0099 = 0.0198.
- PPV = (0.99 × 0.01) / 0.0198 = 0.0099 / 0.0198 = 0.5 = 50%.
- Conclusion: even with 99% sensitivity and specificity, the PPV is only 50% for a 1%-prevalence disease.

The example shows the effect of improving the test. The PPV rises from 16.1% to 50%, but it is still only a coin flip half of the positives are false positives. The example is worth studying because it shows that even very accurate tests can have low PPV for rare diseases, and because it quantifies the improvement.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EPIDEMIC MODELING AND THE BASIC REPRODUCTION NUMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Epidemiology uses mathematical models to predict the spread of infectious diseases. The simplest and most important quantity is the basic reproduction number R₀ (pronounced "R-naught").

• R₀ (Basic Reproduction Number): The average number of people that one infected person will infect in a completely susceptible population.

• R₀ > 1: The outbreak grows (each infected person infects more than one new person).
• R₀ = 1: The outbreak is stable (each infected person infects exactly one new person).
• R₀ < 1: The outbreak fades out (each infected person infects less than one new person).

• Herd Immunity Threshold: The fraction of the population that must be immune (through vaccination or prior infection) to prevent sustained spread:
  Herd Immunity Threshold = 1 − 1/R₀

The R₀ concept is worth understanding as the "threshold" of epidemic dynamics. The number R₀ is the product of three factors: the contact rate (how many people an infected person meets), the transmission probability per contact (how likely transmission is given a contact), and the duration of infectiousness (how long the person remains infectious). If R₀ > 1, the outbreak grows exponentially; if R₀ < 1, it dies out. The threshold R₀ = 1 is the boundary between growth and decay.

The herd immunity threshold is worth understanding as the "vaccination target." If a fraction p of the population is immune, the effective reproduction number is R₀ × (1 − p). Herd immunity is reached when R₀ × (1 − p) < 1, which gives p > 1 − 1/R₀. The threshold is the fraction that must be immune to bring the effective reproduction number below 1. For example, a disease with R₀ = 3 requires vaccinating 1 − 1/3 = 66.7% of the population.

The exponential growth of an outbreak is worth understanding as a consequence of R₀ > 1. If each infected person infects R₀ new people, the number of infected people multiplies by R₀ each generation (roughly each infectious period). After g generations, the number of infected people is approximately R₀^g times the initial number. This is why outbreaks can grow explosively: a disease with R₀ = 3 doubles roughly every 0.63 generations (since 3^0.63 ≈ 2), and the growth accelerates.

Worked Example 19 (R₀ interpretation):
A disease has R₀ = 3. What does this mean for the outbreak?
- Each infected person infects 3 others on average.
- Since R₀ > 1, the outbreak grows.
- After 1 generation: 3 new infections per case.
- After 2 generations: 3 × 3 = 9 new infections per case.
- After 3 generations: 3 × 3 × 3 = 27 new infections per case.
- Conclusion: the outbreak grows exponentially.

The example shows the R₀ interpretation. The number R₀ = 3 means each case produces 3 new cases per generation, and the growth is exponential. The example is worth studying because it is the simplest interpretation of R₀, and because the exponential growth is the key consequence.

Worked Example 20 (Herd immunity threshold):
A disease has R₀ = 3. What fraction of the population must be immune to achieve herd immunity?
- Herd immunity threshold = 1 − 1/R₀ = 1 − 1/3 = 2/3 ≈ 66.7%.
- Conclusion: about 67% of the population must be immune to prevent sustained spread.

The example shows the herd immunity computation. The threshold is 1 − 1/R₀, and for R₀ = 3 it is 66.7%. The example is worth studying because it is the standard public-health calculation, and because it explains why vaccination campaigns target specific coverage levels.

Worked Example 21 (Herd immunity for a more contagious disease):
A disease has R₀ = 5. What fraction must be immune?
- Threshold = 1 − 1/5 = 4/5 = 80%.
- Conclusion: 80% must be immune.

The example shows that higher R₀ requires higher vaccination coverage. A disease with R₀ = 5 requires 80% immunity, which is a demanding target. The example is worth studying because it shows the relationship between R₀ and the vaccination target, and because it explains why some diseases (like measles, with R₀ ≈ 12–18) require very high coverage (about 92–95%).

Worked Example 22 (Effective reproduction number):
A disease has R₀ = 4, and 50% of the population is immune. What is the effective reproduction number R_eff?
- R_eff = R₀ × (1 − p) = 4 × (1 − 0.5) = 4 × 0.5 = 2.
- Since R_eff = 2 > 1, the outbreak still grows.
- Conclusion: 50% immunity is not enough to stop a disease with R₀ = 4; the threshold is 1 − 1/4 = 75%.

The example shows the effective reproduction number. The immunity reduces R₀ by the factor (1 − p), and the result is compared to 1. The example is worth studying because it shows the effect of partial immunity, and because it explains why reaching the threshold matters.

Worked Example 23 (Outbreak growth):
A disease has R₀ = 2, and an outbreak starts with 10 cases. How many cases are there after 5 generations?
- Number of cases ≈ 10 × R₀^5 = 10 × 2^5 = 10 × 32 = 320.
- Conclusion: the outbreak grows from 10 to about 320 cases in 5 generations.

The example shows the exponential growth. Each generation multiplies the case count by R₀, so after g generations the count is approximately initial × R₀^g. The example is worth studying because it quantifies the explosive growth, and because the "generations" concept is the discrete analogue of continuous exponential growth.

Worked Example 24 (Outbreak decline):
A disease has R_eff = 0.8 (because of immunity or interventions). If there are 1,000 cases now, how many are there after 3 generations?
- Number ≈ 1000 × 0.8^3 = 1000 × 0.512 = 512.
- Conclusion: the outbreak declines from 1,000 to about 512 cases in 3 generations.

The example shows the decline when R_eff < 1. Each generation multiplies the case count by R_eff < 1, so the count shrinks. The example is worth studying because it shows the "fade out" case, and because the decline is the goal of public-health interventions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. MATH AND MEDICINE IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The four mathematical pillars of this topic dosage, half-life, diagnostics, and epidemiology are not isolated. They interact in clinical practice and in public-health decision-making.

• Dosage and half-life: The dosing interval is chosen based on the half-life. A drug with a 4-hour half-life must be given every 4–6 hours to maintain therapeutic levels; a drug with a 24-hour half-life can be given once a day. The half-life also determines the loading dose (a larger initial dose to reach therapeutic levels quickly) and the maintenance dose (the regular dose to sustain them).

• Diagnostics and epidemiology: The PPV of a test depends on the prevalence of the disease, which is estimated from epidemiological data. During an outbreak (high prevalence), a positive test is more reliable; in a low-prevalence setting (e.g., screening a healthy population), a positive test is less reliable. This is why screening programs often use confirmatory tests.

• Dosage and diagnostics: The dosage of a drug may depend on the results of diagnostic tests (e.g., renal function tests for drugs cleared by the kidneys). The mathematics of dosage and the mathematics of diagnostics are linked through the patient's physiological state.

• Epidemiology and public health: The R₀ value determines the vaccination target, the need for interventions (masking, distancing), and the expected trajectory of an outbreak. The mathematics of R₀ is the basis for public-health policy.

The interactions are worth emphasizing because they show that the four topics are not separate subjects but different aspects of the same quantitative approach to medicine. The same mathematical toolkit proportions, exponentials, probability, and dynamical models is applied to different clinical questions.

Worked Example 25 (Dosing interval from half-life):
A drug has a half-life of 6 hours, and the therapeutic range is between 4 and 16 mg/L. If the peak concentration is 16 mg/L, how long until the concentration drops to 4 mg/L?
- The concentration drops from 16 to 4, which is a factor of 1/4 = (1/2)², so 2 half-lives.
- 2 half-lives = 2 × 6 = 12 hours.
- Conclusion: the drug remains in the therapeutic range for about 12 hours, so the dosing interval should be about 12 hours.

The example shows the dosing-interval computation. The time to drop from the peak to the trough is the time for the concentration to fall by a factor equal to the peak/trough ratio, converted to half-lives. The example is worth studying because it connects half-life to the practical question of how often to dose.

Worked Example 26 (Screening in a low-prevalence setting):
A screening test for a disease with 0.1% prevalence has 99% sensitivity and 99% specificity. What is the PPV?
- Suppose 100,000 people: 100 sick, 99,900 healthy.
- True positives: 0.99 × 100 = 99.
- False positives: 0.01 × 99,900 = 999.
- Total positives: 99 + 999 = 1,098.
- PPV = 99 / 1,098 ≈ 9.0%.
- Conclusion: only about 9% of positive screening tests are true positives, so confirmatory testing is essential.

The example shows the screening problem in a low-prevalence setting. The disease is very rare (0.1%), so the healthy population is huge (99,900), and even a 1% false positive rate produces 999 false positives ten times the number of true positives. The example is worth studying because it is the strongest case of the base-rate fallacy, and because it explains why screening programs require confirmatory tests.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from unit mistakes, decimal-point errors, or misinterpreting probabilities.

• Forgetting to convert units. Weight must be in kg (not lb), time in minutes (not hours) for drip rates, and volume in mL (not L). A unit mismatch produces a wrong answer, often by a factor of 2.2 (lb to kg), 60 (hours to minutes), or 1000 (L to mL).

• Misplacing the decimal point. A tenfold error in a dosage calculation is a serious safety issue. Always check the answer against a rough estimate (e.g., a 20 kg child at 25 mg/kg should get about 500 mg, not 50 mg or 5000 mg).

• Forgetting to divide by the dosing frequency. A "daily dose" is not the same as a "per-dose" amount. If the daily dose is 550 mg and the drug is given twice daily, each dose is 275 mg, not 550 mg.

• Confusing concentration units. A concentration of "50 mg / 5 mL" is 10 mg/mL, not 50 mg/mL. Always convert to a single unit before dividing.

• Using the wrong drop factor. The drop factor depends on the IV tubing (macrodrip is typically 10, 15, or 20 gtt/mL; microdrip is 60 gtt/mL). Using the wrong factor produces a wrong drip rate.

• Confusing half-life with the time to eliminate the drug completely. The drug never reaches exactly zero (exponential decay is asymptotic), and the half-life is the time to halve the amount, not to eliminate it.

• Using the wrong number of half-lives. The number of half-lives is the elapsed time divided by the half-life, not the elapsed time itself. A common error is to use 18 hours instead of 3 half-lives.

• Confusing sensitivity with PPV. Sensitivity is P(Positive | Disease); PPV is P(Disease | Positive). These are different probabilities, and confusing them is the base-rate fallacy. The PPV depends on prevalence, while sensitivity does not.

• Forgetting the false positives. The PPV calculation must include both true positives and false positives. Omitting the false positives inflates the PPV.

• Assuming a test with high sensitivity and specificity has a high PPV. As the rare-disease examples show, a test can be 95% accurate in both directions and still have a PPV of only 16% when the disease is rare.

• Confusing R₀ with the actual growth rate. R₀ is the reproduction number in a fully susceptible population; the effective reproduction number R_eff is R₀ times the fraction susceptible. The actual growth rate depends on R_eff, not R₀ alone.

• Assuming R₀ < 1 means the disease is harmless. R₀ < 1 means the outbreak fades out, but it can still cause cases before fading. And R₀ can change with behavior, seasonality, or new variants.

• Using the wrong herd immunity formula. The threshold is 1 − 1/R₀, not 1/R₀ or 1 − R₀. A common error is to invert the ratio.

• Forgetting that the herd immunity threshold is a fraction, not a percentage. The threshold 1 − 1/R₀ is a fraction (e.g., 0.667), and it must be multiplied by 100 to get a percentage (66.7%).

Every one of these errors disappears if the units are tracked carefully, the decimal point is checked against a rough estimate, the definitions of sensitivity and PPV are kept distinct, and the formulas are applied with their full structure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Safe medication administration relies on unit conversions, weight-based dosing, and IV drip-rate formulas. The weight-based dose is weight × mg/kg; the liquid volume is dose ÷ concentration; the drip rate is (volume × drop factor) ÷ time in minutes.

• Drug elimination follows exponential decay governed by half-life: A(t) = A₀ (1/2)^(t / t₁/₂). After n half-lives, the amount is A₀/2ⁿ.

• The half-life is the time for the drug concentration to halve. After about 5 half-lives, less than 3% remains (the washout period).

• Diagnostic test interpretation requires combining sensitivity, specificity, and disease prevalence (Bayes' Theorem). Sensitivity is P(Positive | Disease); specificity is P(Negative | Healthy); PPV is P(Disease | Positive).

• Even a very accurate test can have a low PPV when the disease is rare, because the healthy population is large and produces many false positives.

• The natural-frequencies approach (considering a hypothetical population of 10,000) is an intuitive alternative to Bayes' theorem for computing PPV and NPV.

• Epidemiology uses the basic reproduction number R₀ to determine whether an outbreak will grow (R₀ > 1) or fade out (R₀ < 1).

• The herd immunity threshold is 1 − 1/R₀: the fraction of the population that must be immune to prevent sustained spread. For R₀ = 3, the threshold is 66.7%; for R₀ = 5, it is 80%.

• The effective reproduction number R_eff = R₀ × (1 − p) accounts for partial immunity or interventions. The outbreak grows if R_eff > 1 and declines if R_eff < 1.

• The four pillars interact: dosing intervals depend on half-life, PPV depends on prevalence (from epidemiology), and public-health decisions depend on R₀.

• A tenfold decimal error in a dosage calculation is a serious safety issue. Always check the answer against a rough estimate.

• Unit tracking (kg, mg, mL, min, gtt) is the most important safety check in dosage calculation.

• The base-rate fallacy (confusing sensitivity with PPV) is the most common error in diagnostic reasoning, and it is corrected by Bayes' theorem.

• The mathematics of medicine is the mathematics of decision-making under uncertainty: dosage converts prescriptions to volumes, half-life predicts drug levels, Bayes combines test results with prior knowledge, and R₀ predicts outbreak trajectories.
`,
  examples: [
    "If a drug concentration is 50 mg/5 mL (10 mg/mL) and a patient needs 35 mg, administer 35 / 10 = 3.5 mL.",
    "An IV of 1,000 mL over 8 hours (480 min) with drop factor 15 gtt/mL runs at (1000 × 15) / 480 ≈ 31 drops/min.",
    "Caffeine has a half-life of about 5 hours: 200 mg at noon drops to 100 mg at 5 PM and 50 mg at 10 PM.",
    "If a disease has R_0 = 3, each infected person infects 3 others on average, and herd immunity requires vaccinating 1 - 1/3 = 66.7% of the population.",
    "When a condition is very rare (e.g., 1 in 1,000), a positive screening test often requires a confirmatory follow-up test.",
    "A child weighing 22 kg prescribed 25 mg/kg/day in two doses gets 550 mg/day total, or 275 mg per dose.",
    "A concentration of 50 mg / 5 mL is 10 mg/mL, so a 35 mg dose requires 3.5 mL.",
    "An IV of 500 mL over 4 hours (240 min) with a 60 gtt/mL microdrip runs at (500 × 60) / 240 = 125 gtt/min.",
    "A child prescribed 300 mg at 15 mg/kg/day weighs 300 / 15 = 20 kg.",
    "A drug with half-life 6 hours: after 18 hours (3 half-lives), 400 mg becomes 400 × (1/2)^3 = 50 mg.",
    "A drug with half-life 5 hours: after 12 hours, 200 mg becomes 200 × (1/2)^2.4 ≈ 38 mg.",
    "If a drug concentration drops from 500 mg to 125 mg in 9 hours, the ratio 125/500 = (1/2)^2 means 2 half-lives have passed, so the half-life is 4.5 hours.",
    "A drug with half-life 8 hours has decay constant k = ln(2)/8 ≈ 0.0866 per hour.",
    "A drug with half-life 6 hours and initial dose 1000 mg drops below 100 mg after about 20 hours.",
    "A drug with half-life 12 hours has a washout period (less than 5% remaining) of about 52 hours.",
    "A disease at 1% prevalence with a 95%/95% test has PPV = 95 / 590 ≈ 16.1%.",
    "The same 95%/95% test on a 20% prevalence disease has PPV = 1900 / 2300 ≈ 82.6%.",
    "A 99%/99% test on a 1% prevalence disease has PPV = 9900 / 19800 = 50%.",
    "A 99%/99% test on a 0.1% prevalence disease has PPV = 99 / 1098 ≈ 9.0%.",
    "A disease with R_0 = 5 requires 1 - 1/5 = 80% immunity for herd immunity.",
    "A disease with R_0 = 4 and 50% immunity has R_eff = 4 × 0.5 = 2, so the outbreak still grows.",
    "An outbreak with R_0 = 2 starting from 10 cases reaches about 10 × 2^5 = 320 cases after 5 generations.",
    "An outbreak with R_eff = 0.8 starting from 1,000 cases declines to about 1000 × 0.8^3 = 512 cases after 3 generations.",
    "A drug with peak 16 mg/L and trough 4 mg/L has a peak/trough ratio of 4 = (1/2)^2, so the dosing interval is 2 half-lives; for a 6-hour half-life, that is 12 hours.",
    "The base-rate fallacy: confusing P(Positive | Disease) with P(Disease | Positive) is the most common diagnostic reasoning error.",
    "The natural-frequencies approach: for 10,000 people at 1% prevalence, 100 sick and 9,900 healthy, a 95%/95% test gives 95 true positives and 495 false positives, so PPV = 16.1%.",
  ],
};

export default topic;