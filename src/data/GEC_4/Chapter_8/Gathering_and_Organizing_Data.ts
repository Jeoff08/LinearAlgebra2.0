// filename: gathering-and-organizing-data.ts

const topic = {
  id: "gathering-and-organizing-data",
  title: "Gathering and Organizing Data",
  summary: "Distinguish populations from samples, classify data types, evaluate sampling methods, and organize raw data into frequency distributions.",
  details: `
Statistics begins with collecting reliable data and organizing it into a clear structure. How data is gathered determines whether conclusions are trustworthy or biased.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. POPULATIONS, SAMPLES, AND DATA TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Population: The entire group of individuals or objects of interest.
- Sample: A subset of the population from which data is actually collected.
- Parameter: A numerical summary of a population (e.g., population mean mu).
- Statistic: A numerical summary of a sample (e.g., sample mean x-bar).

Types of Data:
- Qualitative (Categorical): Labels or categories (eye color, major, blood type).
- Quantitative (Numerical): Counts or measurements (height, test score, age).
  - Discrete: Countable values with gaps (number of siblings: 0, 1, 2, ...).
  - Continuous: Measurable values on a continuum (weight, temperature, time).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SAMPLING METHODS AND BIAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Good samples are representative of the population:
1. Simple Random Sample (SRS): Every member and every group of size n has an equal chance of selection (e.g., drawing names from a hat).
2. Stratified Sample: Divide the population into subgroups (strata) like class year, then take a random sample from EACH stratum.
3. Cluster Sample: Divide the population into clusters (e.g., city blocks), randomly select a few clusters, and survey EVERYONE in those chosen clusters.
4. Systematic Sample: Select every k-th individual from a list (e.g., every 10th customer).

Biased Methods to Avoid:
- Convenience Sampling (surveying only people nearby) and Voluntary Response Sampling (online polls where only strongly opinionated people respond) often produce skewed results.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FREQUENCY AND RELATIVE FREQUENCY DISTRIBUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A frequency distribution groups raw data into classes (intervals) and counts how many values fall in each class.
- Frequency (f): The count of data values in a class.
- Relative Frequency: f / n (proportion or percentage of the total n).
- Cumulative Frequency: Running total of frequencies up through that class.

Worked Example (Quiz Scores out of 10 for 20 students):
Suppose scores are grouped into classes:
- 5–6: Frequency = 4  | Relative Freq = 4/20 = 20% | Cumulative = 4
- 7–8: Frequency = 10 | Relative Freq = 10/20 = 50% | Cumulative = 14
- 9–10: Frequency = 6 | Relative Freq = 6/20 = 30% | Cumulative = 20
Total = 20 (100%).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- A population is the whole group; a sample is the measured subset.
- Quantitative data can be discrete (counted) or continuous (measured).
- Random, stratified, cluster, and systematic sampling reduce selection bias; convenience and voluntary samples introduce bias.
- Frequency tables summarize large datasets using counts (f), relative frequencies (f/n), and cumulative totals.
`,
  examples: [
    "Surveying 200 students out of a university of 15,000: the 15,000 students are the population, and the 200 are the sample.",
    "Number of cars in a parking lot is discrete quantitative data; car weight in pounds is continuous quantitative data.",
    "Selecting 25 freshmen, 25 sophomores, 25 juniors, and 25 seniors at random is a stratified sample.",
    "Inspecting every 50th bottle on an assembly line is a systematic sample.",
    "If 12 out of 40 survey respondents chose Option A, its relative frequency is 12 / 40 = 0.30 (30%)."
  ],
};

export default topic;
