const topic = {
  id: "math-and-medicine",
  title: "Math and Medicine",
  summary:
    "Mathematics underpins healthcare through dosage calculations, exponential drug decay and half-life, diagnostic test probabilities (Bayes' theorem), and epidemic modeling.",
  details: `
Accurate mathematics is literally life-saving in medicine—from calculating safe pediatric medication doses and IV drip rates to interpreting diagnostic lab tests and forecasting disease outbreaks.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DOSAGE AND IV DRIP RATE CALCULATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Many medications are prescribed by body weight (mg/kg) or delivered intravenously (mL/hr or drops/min):
• Weight-Based Dose:
  Total Dose = (Patient Weight in kg) × (Prescribed mg/kg)
• Liquid Volume to Administer:
  Volume (mL) = (Desired Dose) / (Concentration in mg/mL)
• IV Drip Rate (gtt/min, where gtt = drops):
  Drip Rate = (Total Volume in mL × Drop Factor in gtt/mL) / (Time in minutes)

Worked Example 1:
A child weighs 22 kg and is prescribed amoxicillin at 25 mg/kg per day, divided into two equal doses.
Step 1: Total daily dose = 22 × 25 = 550 mg/day.
Step 2: Single dose (twice daily) = 550 ÷ 2 = 275 mg per dose.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DRUG HALF-LIFE AND EXPONENTIAL DECAY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The body clears most drugs from the bloodstream at a rate proportional to the current amount present (exponential decay). The Half-Life (t_{1/2}) is the time required for the concentration of a drug in the body to decrease by 50%:
  A(t) = A_0 × (1/2)^(t / t_{1/2})

Worked Example 2:
A patient receives 400 mg of a medication whose half-life is 6 hours. How much remains in the bloodstream after 18 hours?
Step 1: Find the number of half-lives: 18 ÷ 6 = 3 half-lives.
Step 2: A(18) = 400 × (1/2)^3 = 400 × (1/8) = 50 mg.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DIAGNOSTIC TESTING: SENSITIVITY, SPECIFICITY, AND BAYES' THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
No medical test is 100% perfect:
• Sensitivity (True Positive Rate): Probability the test is positive GIVEN the patient has the disease.
• Specificity (True Negative Rate): Probability the test is negative GIVEN the patient is healthy.
• Positive Predictive Value (PPV): Probability a patient actually HAS the disease GIVEN a positive test result.

Crucial Insight: Even a very accurate test can produce many false positives if the disease is rare!

Worked Example 3:
A disease affects 1% of a population of 10,000 people (100 sick, 9,900 healthy). A test has 95% sensitivity and 95% specificity:
• Among 100 sick people: 95 test positive (true positives), 5 test negative.
• Among 9,900 healthy people: 95% test negative (9,405), and 5% test positive: 0.05 × 9,900 = 495 FALSE positives!
• Total positive tests = 95 + 495 = 590.
• Probability a positive test actually means disease (PPV) = 95 / 590 ≈ 16.1%!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Safe medication administration relies on unit conversions, weight-based dosing, and IV drip-rate formulas.
• Drug elimination follows exponential decay governed by half-life: A(t) = A_0 (1/2)^(t / h).
• Diagnostic test interpretation requires combining sensitivity, specificity, and disease prevalence (Bayes' Theorem).
• Epidemiology uses the basic reproduction number R_0 to determine whether an outbreak will grow (R_0 > 1) or fade out (R_0 < 1).
`,
  examples: [
    "If a drug concentration is 50 mg/5 mL (10 mg/mL) and a patient needs 35 mg, administer 35 / 10 = 3.5 mL.",
    "An IV of 1,000 mL over 8 hours (480 min) with drop factor 15 gtt/mL runs at (1000 × 15) / 480 ≈ 31 drops/min.",
    "Caffeine has a half-life of about 5 hours: 200 mg at noon drops to 100 mg at 5 PM and 50 mg at 10 PM.",
    "If a disease has R_0 = 3, each infected person infects 3 others on average, and herd immunity requires vaccinating 1 - 1/3 = 66.7% of the population.",
    "When a condition is very rare (e.g., 1 in 1,000), a positive screening test often requires a confirmatory follow-up test.",
  ],
};

export default topic;
