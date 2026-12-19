// filename: gathering-and-organizing-data.ts

const topic = {
  id: "gathering-and-organizing-data",
  title: "Gathering and Organizing Data",
  summary:
    "Distinguish populations from samples and parameters from statistics, classify data as qualitative or quantitative (discrete or continuous), evaluate sampling methods for representativeness and bias, and organize raw data into frequency, relative frequency, and cumulative frequency distributions.",
  details: `
Statistics begins with collecting reliable data and organizing it into a clear structure. How data is gathered determines whether conclusions are trustworthy or biased. This is the foundational topic of the statistics sequence, and it is where the distinction between good and bad statistical reasoning is established. A statistical conclusion is only as good as the data behind it, and the data are only as good as the method used to gather them. A perfectly executed analysis of a biased sample produces a confident but wrong answer, while a simple analysis of a well-drawn sample produces a reliable one. Understanding how data are gathered and organized is therefore not preliminary bookkeeping  it is the part of statistics that determines whether everything else is worth doing.

The first distinction is between the population and the sample. The population is the entire group of individuals or objects that the question is about, and the sample is the subset that is actually measured. In almost every real situation, measuring the entire population is impossible or impractical, so a sample is drawn and the results are used to infer something about the population. The mean of the population is a parameter, and the mean of the sample is a statistic. The entire enterprise of inferential statistics is the science of using statistics to estimate parameters, and the quality of the estimate depends on how the sample was drawn. This is why the topic begins with the population-sample distinction: it is the frame that makes sense of everything that follows.

The second distinction is between the kinds of data that can be collected. Qualitative data record categories or labels, and quantitative data record counts or measurements. Quantitative data are further divided into discrete, which take countable values with gaps, and continuous, which take any value on a continuum. The distinction matters because different kinds of data support different kinds of analysis and different kinds of graphs. A bar chart is appropriate for categorical data, a histogram for continuous data, and a dot plot or stem-and-leaf plot for small discrete data sets. Choosing the wrong analysis for the data type is a common error, and it is avoided by classifying the data first.

The third and most important element of the topic is sampling method. A good sample is representative of the population, meaning that the sample's characteristics mirror the population's characteristics. A random sample is the gold standard, because randomization guarantees that the sample is not systematically biased toward any subgroup. Several specific sampling methods  simple random, stratified, cluster, and systematic  are used in practice, each with its own advantages and its own appropriate situation. Biased methods  convenience sampling and voluntary response sampling  are the ones to avoid, because they systematically over-represent certain parts of the population and under-represent others. Recognizing the difference between a representative sample and a biased one is the most practically important skill in the topic.

The fourth element is organizing the data once it is collected. Raw data are lists of numbers or categories, and they are not useful in that form. Organizing them into a frequency distribution  a table of classes and counts  makes the structure visible, and computing relative frequencies and cumulative frequencies adds information about proportions and running totals. The frequency distribution is the first step toward every graph and every summary statistic in the rest of the statistics sequence.

This topic covers the population-sample distinction and the parameter-statistic distinction, the classification of data as qualitative or quantitative and as discrete or continuous, the four main sampling methods and the two main biased methods, the construction of frequency, relative frequency, and cumulative frequency distributions, and a set of common errors that undermine the reliability of data.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. POPULATIONS, SAMPLES, AND DATA TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Population: The entire group of individuals or objects of interest.
- Sample: A subset of the population from which data is actually collected.
- Parameter: A numerical summary of a population (e.g., population mean mu).
- Statistic: A numerical summary of a sample (e.g., sample mean x-bar).

The population-sample distinction is the foundation of all statistical reasoning. The population is defined by the question being asked, not by the size of the group. If the question is "what is the average height of students at this school?", the population is all students at the school. If the question is "what is the average height of all high school students in the country?", the population is all high school students in the country. The population can be large or small, but it is always the entire group the question is about. The sample is the subset that is actually measured, and it is always smaller than the population (except when the population is so small that measuring all of it is feasible, in which case the sample is the population and a census is taken).

The parameter-statistic distinction follows directly from the population-sample distinction. A parameter is a numerical summary of the population, and it is usually unknown because measuring the entire population is usually impossible. A statistic is a numerical summary of the sample, and it is known because the sample is measured. The entire purpose of inferential statistics is to use the known statistic to estimate the unknown parameter, and the accuracy of the estimate depends on how representative the sample is. The Greek letters (μ for the population mean, σ for the population standard deviation) are conventionally used for parameters, and the Roman letters (x̄ for the sample mean, s for the sample standard deviation) are used for statistics. The notation is worth learning because it is used throughout the statistics sequence, and it prevents the confusion of treating a statistic as if it were a parameter.

Types of Data:
- Qualitative (Categorical): Labels or categories (eye color, major, blood type).
- Quantitative (Numerical): Counts or measurements (height, test score, age).
  - Discrete: Countable values with gaps (number of siblings: 0, 1, 2, ...).
  - Continuous: Measurable values on a continuum (weight, temperature, time).

The qualitative-quantitative distinction is the first classification of any data set, and it determines which summaries and graphs are appropriate. Qualitative data describe categories, and the appropriate summaries are counts and proportions (frequency distributions), with bar charts and pie charts as the appropriate graphs. Quantitative data describe counts or measurements, and the appropriate summaries are means, medians, and standard deviations, with histograms, dot plots, and box plots as the appropriate graphs.

The discrete-continuous distinction within quantitative data is the second classification, and it is about whether the values have gaps. Discrete data come from counting, and the possible values are separated by gaps  the number of siblings can be 0, 1, 2, 3, but not 1.5. Continuous data come from measuring, and the possible values form a continuum  a weight can be 150 pounds, 150.2 pounds, 150.23 pounds, and so on, limited only by the precision of the measurement. The distinction is not always clear-cut in practice (age is often recorded in whole years even though it is continuous), but it matters for choosing the right analysis, because continuous data support techniques that discrete data do not.

Worked Example 1 (Population and sample): A university has 15,000 students. A researcher surveys 200 of them about their study habits. Identify the population, the sample, and whether the average study time from the survey is a parameter or a statistic.
- Population: the 15,000 students at the university.
- Sample: the 200 surveyed students.
- The average study time from the survey is a statistic, because it is computed from the sample.
- The average study time of all 15,000 students would be a parameter, but it is unknown.

The example shows the four concepts in a concrete situation. The population is the entire group of interest, the sample is the measured subset, and the distinction between parameter and statistic is a distinction about which group the number describes. The example is worth studying because it shows that the same number (an average study time) can be a parameter or a statistic depending on whether it is computed from the population or the sample, and the interpretation of the number depends on which one it is.

Worked Example 2 (Classifying data): Classify each of the following as qualitative, discrete quantitative, or continuous quantitative.
- Eye color: qualitative (category).
- Number of cars in a parking lot: discrete quantitative (countable, with gaps).
- Car weight in pounds: continuous quantitative (measurable, on a continuum).
- Blood type: qualitative (category).
- Number of siblings: discrete quantitative (countable, with gaps).
- Time to run a mile: continuous quantitative (measurable, on a continuum).

The example shows the three-way classification in action. The key questions are: is the value a category or a number? If it is a number, does it come from counting (discrete) or measuring (continuous)? The three categories are exhaustive for the kinds of data encountered in introductory statistics, and the classification determines the appropriate summaries and graphs.

Worked Example 3 (Boundary cases): Is a test score out of 100 discrete or continuous? Is age in years discrete or continuous?
- A test score out of 100 is typically treated as discrete, because the possible values are the integers 0 through 100, with gaps between them. (If the score is reported to two decimal places, it is closer to continuous, but the usual convention is to treat it as discrete.)
- Age in years is technically continuous (time is a continuum), but when recorded in whole years it is treated as discrete for analysis. The underlying variable is continuous, but the recorded variable is discrete.

The example shows that the discrete-continuous distinction is sometimes a matter of how the data are recorded rather than the underlying variable. The classification should be based on the recorded values, because that is what the analysis uses. The example is worth studying because it shows that the distinction is a modeling decision as well as a mathematical fact, and the decision should be made in a way that supports the analysis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SAMPLING METHODS AND BIAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Good samples are representative of the population:

The concept of representativeness is the criterion by which sampling methods are judged. A representative sample is one whose characteristics mirror the population's characteristics, so that statistics computed from the sample are good estimates of the corresponding parameters. A non-representative sample is biased, meaning that it systematically differs from the population in some way, and statistics computed from it will be systematically wrong. The four standard sampling methods below are all designed to produce representative samples, and the two biased methods at the end are the ones to avoid.

1. Simple Random Sample (SRS): Every member and every group of size n has an equal chance of selection (e.g., drawing names from a hat).

The simple random sample is the gold standard of sampling, and every other probability sampling method is judged against it. The defining property is that every individual has the same chance of being selected, and every group of n individuals has the same chance of being the sample. In practice, an SRS is drawn using a random number generator or a table of random digits, not by actually drawing names from a hat (although the hat is a useful metaphor). The advantage of the SRS is that it is unbiased by construction, and the disadvantage is that it can be impractical when the population is geographically dispersed, because the selected individuals may be scattered across a large area.

2. Stratified Sample: Divide the population into subgroups (strata) like class year, then take a random sample from EACH stratum.

A stratified sample divides the population into homogeneous subgroups called strata  for example, by class year, gender, or region  and then draws a random sample from each stratum. The advantage is that the sample is guaranteed to include members of every stratum in proportion to the stratum's size in the population, which improves the precision of estimates when the strata differ from one another. Stratified sampling is used when the population is known to have natural subgroups that should be represented, and it is more efficient than an SRS of the same size when the strata are internally homogeneous and externally heterogeneous.

3. Cluster Sample: Divide the population into clusters (e.g., city blocks), randomly select a few clusters, and survey EVERYONE in those chosen clusters.

A cluster sample divides the population into groups called clusters, randomly selects a few clusters, and then measures every individual within the selected clusters. The advantage is practicality: it is often much easier to survey everyone in a few city blocks than to survey a random scattering of individuals across a whole city. The disadvantage is that cluster sampling usually produces less precise estimates than an SRS of the same size, because individuals within a cluster tend to be similar to one another, so the effective sample size is smaller than the number of individuals measured. Cluster sampling is used when the population is naturally grouped and when practicality outweighs precision.

4. Systematic Sample: Select every k-th individual from a list (e.g., every 10th customer).

A systematic sample selects every k-th individual from a list or a sequence, where k is chosen to produce the desired sample size. The advantage is simplicity: once the starting point is chosen at random, the sample is easy to draw. The disadvantage is that systematic sampling can be biased if the list has a periodic pattern that aligns with the sampling interval  for example, if every 10th item is defective because of a machine cycle. When the list is in random order, systematic sampling is approximately equivalent to an SRS, and the simplicity makes it a common choice in practice.

Biased Methods to Avoid:
- Convenience Sampling (surveying only people nearby) and Voluntary Response Sampling (online polls where only strongly opinionated people respond) often produce skewed results.

Convenience sampling and voluntary response sampling are the two main biased methods, and they are the ones most often encountered in everyday life. Convenience sampling surveys whoever is easiest to reach  students in the hallway, shoppers in the mall, people in the researcher's own social circle  and it systematically over-represents the parts of the population that are easy to reach. Voluntary response sampling relies on people choosing to respond, which over-represents people with strong opinions and under-represents everyone else. An online poll about a controversial issue, for example, typically attracts responses from people who feel strongly about the issue, so the results are skewed toward the extremes and do not reflect the population.

Worked Example 4 (Identifying sampling methods): For each situation, identify the sampling method used.
- A researcher selects 25 freshmen, 25 sophomores, 25 juniors, and 25 seniors at random from a university: stratified sample, because the population is divided into strata (class years) and a random sample is drawn from each.
- A quality inspector checks every 50th bottle on an assembly line: systematic sample, because every k-th item is selected.
- A city is divided into 20 blocks, 4 blocks are randomly selected, and every household in those 4 blocks is surveyed: cluster sample, because clusters (blocks) are randomly selected and everyone within them is measured.
- A researcher uses a random number generator to select 100 names from a list of 10,000 employees: simple random sample, because each employee has an equal chance and the selection is random.
- A poll is posted on a website and anyone can respond: voluntary response sample, which is biased.

The example shows the four probability sampling methods and one biased method in concrete situations. The key to identifying the method is to ask how the sample was selected: randomly from the whole population (SRS), randomly within pre-defined subgroups (stratified), randomly at the cluster level (cluster), every k-th (systematic), or self-selected (voluntary response). The example is worth studying because it shows that the same research goal can be pursued with different sampling methods, and the choice of method determines the properties of the resulting sample.

Worked Example 5 (Bias in practice): A researcher wants to estimate the average income of residents in a city. He stands outside a luxury apartment building and surveys people as they leave. What is wrong with this sample?
- The sample is a convenience sample: it includes only people who are leaving a luxury apartment building, which over-represents high-income residents.
- The sample is biased upward, so the estimated average income will be higher than the city's true average.
- A random sample of residents from the whole city would be representative, but the convenience sample is not.

The example shows bias in a concrete situation. The researcher's sample is biased because it is drawn from a location that is not representative of the city: the people leaving a luxury apartment building are, on average, higher-income than the city as a whole. The estimated average income will therefore be too high. The example is worth studying because it shows that bias is not a subtle statistical issue  it is a practical consequence of how the sample is drawn, and it can be recognized by asking whether every part of the population has a fair chance of being selected.

Worked Example 6 (Voluntary response bias): A news website posts a poll asking "Do you support the new tax?" and 5,000 people respond. Why might the result be misleading?
- The respondents are self-selected, so the poll measures the opinions of people who chose to respond, not the opinions of the population.
- People with strong opinions (either strongly for or strongly against) are more likely to respond, so the result is likely to be polarized.
- The poll is not a random sample, so the result cannot be reliably generalized to the population.

The example shows voluntary response bias in a familiar situation. Online polls are the most common form of voluntary response sampling, and their results are almost always misleading because the respondents are not representative of the population. The people who respond are those who feel strongly enough to click, which systematically over-represents the extremes. The example is worth studying because online polls are so common that their results are often treated as if they were scientific, and understanding why they are not is an important part of statistical literacy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FREQUENCY AND RELATIVE FREQUENCY DISTRIBUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A frequency distribution groups raw data into classes (intervals) and counts how many values fall in each class.
- Frequency (f): The count of data values in a class.
- Relative Frequency: f / n (proportion or percentage of the total n).
- Cumulative Frequency: Running total of frequencies up through that class.

The frequency distribution is the first step in organizing raw data, and it is the basis for every graph and every summary in the rest of the statistics sequence. The raw data  a list of 20 quiz scores, or a list of 1,000 measurements  are not useful in their raw form, because the pattern is buried in the details. Grouping the values into classes and counting how many fall into each class makes the pattern visible, and the resulting table is much easier to interpret than the raw list.

The three columns of a frequency distribution are the frequency, the relative frequency, and the cumulative frequency. The frequency is the raw count in each class. The relative frequency is the count divided by the total, which gives the proportion (or percentage) of the data in each class. The cumulative frequency is the running total of the frequencies up through the current class, which tells you how many values are at or below the upper boundary of the class. Each column answers a different question: the frequency asks "how many?", the relative frequency asks "what proportion?", and the cumulative frequency asks "how many so far?".

The choice of classes is a modeling decision, and it affects the appearance of the resulting distribution. Too few classes and the pattern is obscured; too many classes and the pattern is buried in noise. A common rule of thumb is to use between 5 and 20 classes, with the exact number depending on the size of the data set and the range of the values. The classes should be non-overlapping and exhaustive, so that every data value falls into exactly one class, and they should be of equal width when possible, so that the frequencies are comparable across classes.

Worked Example 7 (Quiz scores): A quiz is scored out of 10, and 20 students took it. The scores are grouped into three classes: 5–6, 7–8, and 9–10. The frequencies are 4, 10, and 6, respectively. Build the full frequency distribution.
- Class 5–6: f = 4, relative frequency = 4/20 = 0.20 (20%), cumulative frequency = 4.
- Class 7–8: f = 10, relative frequency = 10/20 = 0.50 (50%), cumulative frequency = 4 + 10 = 14.
- Class 9–10: f = 6, relative frequency = 6/20 = 0.30 (30%), cumulative frequency = 14 + 6 = 20.
- Total: f = 20, relative frequency = 1.00 (100%).

The example is the standard illustration of a frequency distribution. The three classes cover the range of the data, the frequencies sum to the total number of students, and the relative frequencies sum to 1 (or 100%). The cumulative frequency column shows that 14 of the 20 students scored 8 or below, and all 20 scored 10 or below, which is the interpretation of the cumulative column. The example is worth studying because it shows the three columns working together: the frequency gives the counts, the relative frequency gives the proportions, and the cumulative frequency gives the running totals.

Worked Example 8 (Interpreting the distribution): Using the quiz score distribution above, answer the following questions.
- How many students scored 7 or higher? 10 + 6 = 16 students (the 7–8 and 9–10 classes).
- What proportion of students scored 9 or higher? 6/20 = 0.30 (30%).
- How many students scored 6 or lower? 4 students (the 5–6 class, since it is the lowest class).
- What is the cumulative frequency up through the 7–8 class? 4 + 10 = 14 students.

The example shows how to read the frequency distribution to answer questions. The key is to identify which classes contain the values of interest and to use the appropriate column  frequency for counts, relative frequency for proportions, and cumulative frequency for "at or below" questions. The example is worth studying because it shows that the frequency distribution is not just a summary  it is a tool for answering specific questions about the data.

Worked Example 9 (Constructing a distribution from raw data): The following 15 test scores are given: 72, 85, 91, 68, 79, 88, 95, 73, 84, 90, 76, 82, 87, 94, 80. Construct a frequency distribution with classes of width 10.
- Classes: 60–69, 70–79, 80–89, 90–99.
- 60–69: 68 → f = 1.
- 70–79: 72, 73, 76, 79 → f = 4.
- 80–89: 80, 82, 84, 85, 87, 88 → f = 6.
- 90–99: 90, 91, 94, 95 → f = 4.
- Total: 1 + 4 + 6 + 4 = 15.
- Relative frequencies: 1/15 ≈ 6.7%, 4/15 ≈ 26.7%, 6/15 = 40%, 4/15 ≈ 26.7%.
- Cumulative frequencies: 1, 5, 11, 15.

The example shows the full process of constructing a frequency distribution from raw data. The first step is to choose the classes  here, a width of 10 starting at 60  and the second step is to count how many values fall into each class. The result is a table that summarizes the 15 scores, showing that the data are concentrated in the 80–89 class (6 scores, 40%) and that 11 of the 15 scores are 89 or below (cumulative frequency of 11). The example is worth studying because it shows the entire process, from raw data to organized table, in a single worked problem.

Worked Example 10 (Comparing distributions): Two classes take the same quiz, and their frequency distributions are given. Class A has frequencies 4, 10, 6 in the three classes; Class B has frequencies 8, 7, 5. Which class performed better?
- Class A: 4 in 5–6, 10 in 7–8, 6 in 9–10.
- Class B: 8 in 5–6, 7 in 7–8, 5 in 9–10.
- Class A has more students in the higher classes (10 + 6 = 16 in 7–10) than Class B (7 + 5 = 12 in 7–10).
- Class A performed better overall, because its distribution is shifted toward the higher scores.

The example shows the frequency distribution used to compare two groups. The comparison is not based on a single summary statistic but on the shape of the entire distribution. Class A's distribution is shifted toward the higher scores, with more students in the 7–8 and 9–10 classes, so Class A performed better overall. The example is worth studying because it shows that the frequency distribution captures the full shape of the data, not just a single number, and the shape is what supports a comparison between groups.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from confusing the population with the sample or from drawing a biased sample.

• Confusing the population with the sample. The population is the entire group of interest; the sample is the subset that is measured. A statistic describes the sample, and a parameter describes the population. Using the terms interchangeably produces confusion about what the numbers mean.

• Treating a statistic as a parameter. A sample mean is not the population mean; it is an estimate of it. Treating a statistic as if it were the exact parameter ignores sampling variability and overstates the confidence in the result.

• Classifying discrete data as continuous, or vice versa. The classification depends on whether the values have gaps or form a continuum, and it determines the appropriate analysis. Misclassifying the data leads to the wrong summary and the wrong graph.

• Using a convenience sample and treating it as random. Convenience samples are biased, and the bias is not corrected by having a large sample. A large biased sample is still biased; it just has a smaller random error on top of the bias.

• Confusing stratified and cluster sampling. Stratified sampling draws a random sample from EVERY stratum; cluster sampling draws a random sample of clusters and measures EVERYONE in the selected clusters. The two methods are often confused because both involve dividing the population into groups, but the selection is at different levels.

• Using unequal class widths in a frequency distribution. When classes have different widths, the frequencies are not directly comparable, and the resulting graph is misleading. Classes should be of equal width whenever possible.

• Forgetting that the relative frequencies sum to 1. A frequency distribution with relative frequencies that do not sum to 1 (or 100%) contains an error, and the sum is a useful check on the individual entries.

• Ignoring the source of the data. The most sophisticated analysis cannot rescue biased data. The first question to ask about any data set is how it was gathered, and the answer determines how much confidence the conclusions deserve.

Every one of these errors disappears if the population and sample are identified explicitly, the sampling method is described accurately, and the frequency distribution is checked against the total.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A population is the whole group; a sample is the measured subset. A parameter is a numerical summary of the population; a statistic is a numerical summary of the sample. The entire purpose of inferential statistics is to use statistics to estimate parameters.

• Quantitative data can be discrete (counted) or continuous (measured). Qualitative data are categorical. The classification determines the appropriate summaries and graphs, and misclassifying the data leads to the wrong analysis.

• Random, stratified, cluster, and systematic sampling reduce selection bias; convenience and voluntary samples introduce bias. A biased sample is not fixed by making it larger  a large biased sample is still biased.

• Stratified sampling draws a random sample from each stratum; cluster sampling draws a random sample of clusters and measures everyone in them. The distinction is at which level the randomization occurs.

• Frequency tables summarize large datasets using counts (f), relative frequencies (f/n), and cumulative totals. The frequency gives counts, the relative frequency gives proportions, and the cumulative frequency gives "at or below" totals.

• Relative frequencies sum to 1 (or 100%), and cumulative frequencies sum to the total n. These sums are useful checks on the table.

• The choice of classes affects the appearance of the distribution, and unequal class widths are misleading. Classes should be non-overlapping, exhaustive, and of equal width when possible.

• How data are gathered determines whether the conclusions are trustworthy. A biased sample produces confident but wrong conclusions, and no amount of analysis can correct the bias. The sampling method is the single most important determinant of the reliability of a statistical conclusion.

• The frequency distribution is the foundation of every graph and every summary statistic in the rest of the statistics sequence. Organizing the data is the first step toward analyzing it, and the quality of the organization determines the clarity of the analysis.
`,
  examples: [
    "Surveying 200 students out of a university of 15,000: the 15,000 students are the population, and the 200 are the sample.",
    "Number of cars in a parking lot is discrete quantitative data; car weight in pounds is continuous quantitative data.",
    "Selecting 25 freshmen, 25 sophomores, 25 juniors, and 25 seniors at random is a stratified sample.",
    "Inspecting every 50th bottle on an assembly line is a systematic sample.",
    "If 12 out of 40 survey respondents chose Option A, its relative frequency is 12 / 40 = 0.30 (30%).",
    "Eye color is qualitative; blood type is qualitative; number of siblings is discrete quantitative; time to run a mile is continuous quantitative.",
    "A quality inspector checks every 50th bottle: systematic sample. A city is divided into blocks and 4 blocks are selected: cluster sample.",
    "A website poll with 5,000 responses is a voluntary response sample and is biased toward people with strong opinions.",
    "Quiz scores: 4 in 5–6, 10 in 7–8, 6 in 9–10 → relative frequencies 20%, 50%, 30%; cumulative 4, 14, 20.",
    "From the quiz distribution, 16 of 20 students scored 7 or higher, and 30% scored 9 or higher.",
    "Raw scores 72, 85, 91, 68, 79, 88, 95, 73, 84, 90, 76, 82, 87, 94, 80 grouped in width-10 classes: 1, 4, 6, 4.",
    "Comparing two quiz distributions: Class A has 16 in the top two classes, Class B has 12, so Class A performed better.",
    "Population vs. statistic: the average study time of 200 surveyed students is a statistic; the average study time of all 15,000 students would be a parameter.",
    "Convenience sample outside a luxury apartment building over-represents high-income residents, so the average income estimate will be biased upward.",
    "Stratified vs. cluster: stratified draws a random sample from every stratum; cluster selects random clusters and measures everyone in them.",
    "Relative frequencies in a valid distribution sum to 1; if they sum to 0.95 or 1.05, an entry is wrong.",
    "Unequal class widths: a 0–4 class and a 5–19 class cannot be compared by frequency, because the widths differ.",
    "A large convenience sample is still biased: bias does not decrease with sample size, only random error does.",
    "Cumulative frequency of 14 in the 7–8 class means 14 students scored 8 or below.",
    "The choice of class width affects the histogram's shape: too few classes obscures the pattern; too many classes bury it in noise.",
  ],
};

export default topic;