// filename: visualizing-data.ts

const topic = {
  id: "visualizing-data",
  title: "Visualizing Data",
  summary: "Choose and interpret appropriate statistical graphs bar graphs, pie charts, histograms, stem-and-leaf plots, line graphs and spot misleading visuals.",
  details: `
A well-chosen graph reveals patterns, trends, and outliers immediately, in a way that a table of numbers cannot. A poorly chosen graph hides the pattern, and a deliberately misleading graph can distort it. This topic is about both sides of that coin: choosing the right graph for the data, and reading graphs critically so that you are not fooled by the ones that are badly designed or intentionally deceptive.

The first decision in graphing is the type of data. Categorical data eye color, blood type, favorite car brand consist of categories or labels, and the natural summaries are counts and proportions by category. Quantitative data heights, incomes, test scores, temperatures consist of numerical measurements, and the natural summaries are distributions, centers, spreads, and shapes. Time-series data are quantitative data measured at successive points in time, and they have their own natural graph because the time order is the point. The choice of graph follows from the type of data: bar graphs and pie charts for categorical, histograms and stem-and-leaf plots for quantitative, line graphs for time-series. Using the wrong graph for the data is the most fundamental graphing error, and it is worth learning the mapping before learning the details of any one graph.

The second decision is what the graph should reveal. A bar graph reveals the relative sizes of categories. A pie chart reveals parts of a whole. A histogram reveals the shape, center, and spread of a quantitative distribution. A stem-and-leaf plot reveals the same shape but preserves the exact data values. A line graph reveals trends and patterns over time. Each graph has a particular strength, and choosing among them is a matter of matching the graph's strength to the question being asked. A histogram can show the shape of a distribution but cannot show the exact values; a stem-and-leaf plot can show both, at the cost of being harder to read for large datasets. A pie chart can show parts of a whole but is poor at comparing categories that are close in size.

The third decision is scale and design, and this is where most misleading graphs go wrong. The vertical axis of a bar graph should start at zero, because the height of the bar encodes the quantity and a truncated axis distorts the encoding. A bar graph whose y-axis starts at 95% can make a 2% difference look like a 200% difference, because the bars' heights are in a ratio of 2 to 1 even though the quantities differ by 2 percentage points. The same logic applies to 2D and 3D pictographs: doubling both the height and the width of an icon quadruples its area, so the visual impression exaggerates the difference by a factor of four. A critical reader checks the axis scales and the starting points before drawing conclusions from a graph.

This topic covers the graphs for categorical data (bar graphs, Pareto charts, and pie charts), the graphs for quantitative data (histograms, stem-and-leaf plots, dot plots, and line graphs), the shapes of distributions (symmetric, right-skewed, left-skewed, uniform, and bimodal), the computation of pie chart angles, the reading of stem-and-leaf plots, the design of histograms, the common ways graphs mislead (truncated axes, unequal bin widths, and area-exaggerating pictographs), and a set of common errors that produce wrong or misleading graphs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. GRAPHS FOR CATEGORICAL DATA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Categorical data consist of categories or labels, and the natural summaries are the counts or proportions in each category. Three graphs are commonly used.

Bar Graph: Uses separated bars whose heights represent the frequency or relative frequency of each category. The bars have gaps between them because the categories are distinct and not on a continuous scale. The height of each bar encodes the count or proportion, and the bars can be arranged in any order though sorting them by height is often more informative than the original order.

Pareto Chart: A bar graph ordered from tallest to shortest bar, highlighting the "vital few" top categories. The Pareto chart is a special case of the bar graph with the bars sorted in descending order, and its purpose is to make the most important categories visually dominant. It is named after Vilfredo Pareto, who observed that a small number of causes often account for a large proportion of the effects (the "80/20 rule"). The sorted order is the defining feature: a bar graph sorted by height is a Pareto chart, and a bar graph in arbitrary order is not.

Pie Chart (Circle Graph): Shows parts of a whole as slices of a 360-degree circle. Each category's slice angle is proportional to its relative frequency, so the whole circle represents 100% of the data. The slice angle for a category is computed as:

  Slice Angle = (Relative Frequency) × 360 degrees.

The pie chart is the natural graph for parts of a whole, and it is the most intuitive way to show that several categories together make up a single total. Its weakness is that the human eye is poor at comparing angles and areas, so a pie chart with several slices of similar size is harder to read than a bar graph. When the goal is to compare categories, a bar graph is usually better; when the goal is to show composition, a pie chart is usually better.

Worked Example 1 (Computing pie chart angles): A survey of favorite ice cream flavors has the following results: chocolate 30%, vanilla 25%, strawberry 20%, and other 25%. Find the central angle for each slice.
- Chocolate: 0.30 × 360 = 108°.
- Vanilla: 0.25 × 360 = 90°.
- Strawberry: 0.20 × 360 = 72°.
- Other: 0.25 × 360 = 90°.
- Check: 108 + 90 + 72 + 90 = 360°, so the angles sum to a full circle.

The example shows the standard computation of pie chart angles. Each relative frequency is multiplied by 360, and the four angles sum to 360 as a check. The example is worth studying because the pie chart angle formula is the only arithmetic in this topic, and because the check that the angles sum to 360 catches arithmetic errors before they reach the graph. A slice that is 30% of the data spans 108°, which is a little less than one-third of the circle, and the visual impression should match that proportion.

Worked Example 2 (Bar graph vs. pie chart): A dataset has five categories with relative frequencies 40%, 25%, 15%, 12%, and 8%. Which graph is more appropriate for comparing the categories, and which for showing the composition?
- A bar graph is better for comparing the categories, because the bars' heights can be compared directly and the differences among the smaller categories are easy to see.
- A pie chart is better for showing that the five categories together make up 100%, because the whole circle represents the total.
- Either graph is defensible, but the bar graph is more precise for comparison and the pie chart is more intuitive for composition.

The example shows the choice between the two graphs for categorical data. The two graphs answer slightly different questions: the bar graph answers "how do the categories compare?" and the pie chart answers "what is the composition of the whole?" The example is worth studying because the choice is a judgment call, and because the two graphs are often used interchangeably when they should not be. A pie chart with five slices is readable, but a pie chart with fifteen slices is not, and a bar graph is the better choice in that case.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. GRAPHS FOR QUANTITATIVE DATA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Quantitative data consist of numerical measurements, and the natural summaries are distributions, centers, spreads, and shapes. Three graphs are commonly used, plus the dot plot as a simpler alternative to the stem-and-leaf plot.

Histogram: Looks like a bar graph, except the bars touch because the horizontal axis is a continuous numerical scale divided into equal-width class intervals (bins). The height of each bar is the frequency of values in that bin, and the touching bars signal that the bins are adjacent intervals on a continuous scale rather than distinct categories. The choice of bin width matters: too few bins hides the shape, and too many bins makes the histogram look noisy. A good histogram has enough bins to show the shape and not so many that the shape is lost, and a common rule of thumb is to use between 5 and 20 bins depending on the size of the dataset.

The shape of a histogram is described with the vocabulary of distributions:
- Symmetric (Bell-shaped): The left and right sides mirror each other, and the mean and median are approximately equal.
- Right-skewed (Positively skewed): A long tail stretches to the RIGHT, meaning there are a few unusually large values. The mean is greater than the median. Household incomes are the classic example.
- Left-skewed (Negatively skewed): A long tail stretches to the LEFT, meaning there are a few unusually small values. The mean is less than the median. Easy exam scores are a common example.
- Uniform: All bins have roughly the same height, and there is no center or peak.
- Bimodal: Two distinct peaks, which often indicates that two different groups have been mixed together.

Stem-and-Leaf Plot: Preserves every exact data value while showing the distribution's shape. Each number is split into a "stem" (the leading digits) and a "leaf" (the last digit), and the leaves are listed in order next to each stem. The result is a plot that looks like a histogram turned on its side, but with the exact values visible. The stem-and-leaf plot is the ideal graph for small datasets, where the exact values matter and a histogram would lose them.

  Example: 47 has stem 4 and leaf 7. The row "6 | 2 5 8" represents the data values 62, 65, and 68.

Dot Plot: A simpler alternative to the stem-and-leaf plot in which each data value is represented by a dot placed above its position on a number line. The dot plot shows the shape of the distribution and the exact values, and it is the easiest graph to construct for a small dataset. It is particularly useful for showing repeated values, because the dots stack up and the frequency is visible at a glance.

Line Graph (Time-Series): Plots measurements against time on the horizontal axis to reveal trends, cycles, or seasonal patterns. The horizontal axis is time (days, months, years), and the vertical axis is the measured value. The line connecting the points emphasizes the sequence and the direction of change, which is why line graphs are the standard for time-series data. A line graph is appropriate only when the horizontal axis is time or another ordered sequence; connecting points in a scatter plot, where the horizontal axis is not ordered, is usually a mistake.

Worked Example 3 (Reading a stem-and-leaf plot): The stem-and-leaf plot below shows exam scores. Describe the shape and identify the median.

  5 | 2 4
  6 | 1 5 7 9
  7 | 0 2 3 6 8 8
  8 | 1 4 5
  9 | 0 2

- The scores are 52, 54, 61, 65, 67, 69, 70, 72, 73, 76, 78, 78, 81, 84, 85, 90, 92.
- There are 17 scores, so the median is the 9th value: 73.
- The distribution has a single peak in the 70s and tails on both sides, with a slightly longer tail on the left (the scores range from 52 to 92, and the low end is farther from the center). The shape is roughly symmetric.

The example shows how to read a stem-and-leaf plot. The stems are the tens digits and the leaves are the ones digits, and the exact values are reconstructed by combining them. The median is found by counting to the middle value, which is easy because the plot is already sorted. The example is worth studying because the stem-and-leaf plot is the graph that preserves the exact values, and because reading it requires reconstructing the data, which is a skill worth practicing.

Worked Example 4 (Reading a histogram shape): A histogram of household incomes in a city shows most of the data clustered between $20,000 and $80,000, with a long tail stretching to the right up to $500,000. Describe the shape and the relationship between the mean and median.
- Shape: right-skewed (the long tail is on the right).
- The mean is greater than the median, because the few very high incomes pull the mean up but do not affect the median.
- The median is the better description of the typical household, and the mean overstates it.

The example shows the standard reading of a right-skewed histogram. The long right tail is the signature of right-skewness, and the mean-median relationship follows from it. The example is worth studying because it connects the graph to the summary measures: the shape of the histogram determines whether the mean or the median is the better description of the typical value, and the graph makes the skewness visible in a way that the numbers alone do not.

Worked Example 5 (Reading a bimodal histogram): A histogram of adult heights in a coed dormitory shows two distinct peaks, one around 64 inches and one around 70 inches. What does the bimodal shape suggest?
- The two peaks likely correspond to the two sexes, with the lower peak being the women's heights and the higher peak being the men's heights.
- The bimodality indicates that two different groups have been mixed together in the dataset.
- The overall mean and median would fall between the two peaks and would describe neither group well.

The example shows the interpretation of a bimodal histogram. The two peaks are the signature of a mixture of two groups, and the example identifies the groups from the context. The example is worth studying because the bimodal shape is easy to miss if the data are summarized only by the mean and median, and because it shows that a single "typical value" can be misleading when the data contain two distinct subgroups.

Worked Example 6 (Choosing a graph for quantitative data): A researcher has a small dataset of 20 exam scores and wants a graph that shows both the shape of the distribution and the exact values. Which graph is most appropriate?
- A stem-and-leaf plot is the best choice, because it shows the shape of the distribution and preserves every exact value.
- A dot plot would also work, and it is even easier to construct.
- A histogram would show the shape but would lose the exact values; a bar graph would be inappropriate because the scores are quantitative, not categorical.

The example shows the choice of graph for quantitative data. The stem-and-leaf plot and the dot plot are the two graphs that preserve the exact values, and the stem-and-leaf plot is the more compact of the two. The example is worth studying because the choice depends on the size of the dataset and the purpose of the graph: small datasets are best shown with stem-and-leaf plots or dot plots, while large datasets are better shown with histograms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. GRAPHS FOR TIME-SERIES DATA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Line Graph (Time-Series): Plots measurements against time on the horizontal axis to reveal trends, cycles, or seasonal patterns. The line connecting the points emphasizes the sequence and the direction of change.

The line graph is the natural choice when the horizontal axis is time, because the order of the points matters and the connecting line makes the trend visible. The trend can be upward (the values are increasing over time), downward (decreasing), or flat (no trend), and the graph can also reveal cycles (repeating patterns) and seasonal patterns (repeating patterns at the same time each year). The line graph is the standard graph for economic indicators, weather data, population data, and any other quantity measured repeatedly over time.

The line graph's weakness is that it can be misleading if the vertical axis is truncated. A line graph whose y-axis starts at a high value can make a small change look dramatic, because the line's slope depends on the axis scale as well as on the data. The same data plotted on a zero-based axis might look almost flat, while the truncated axis makes it look steep. This is why line graphs should be read with attention to the vertical axis, and why a zero baseline is the honest default.

Worked Example 7 (Choosing a line graph): A dataset records the monthly unemployment rate from January 2015 to December 2025. Which graph is most appropriate?
- A line graph, because the data are measured over time and the trend is the point of the graph.
- The horizontal axis is time (months), and the vertical axis is the unemployment rate.
- A histogram would not be appropriate because the data are ordered in time, and the time order is the most important feature.

The example shows the choice of graph for time-series data. The time order is the defining feature, and the line graph is the graph that displays it. The example is worth studying because time-series data are quantitative but are not well served by a histogram: the histogram would collapse the time order and lose the trend, which is the most interesting feature of the data.

Worked Example 8 (Reading a truncated line graph): A line graph of a company's stock price shows a dramatic upward spike from 2019 to 2025. The vertical axis starts at $95 and the price rises from $96 to $104. Is the spike as dramatic as it looks?
- The truncated axis exaggerates the visual change: the price rises by $8 (about 8.3%), but the graph makes it look like a doubling because the axis starts near the data.
- On a zero-based axis, the line would be nearly flat, and the increase would look much more modest.
- The graph is misleading because the vertical axis does not start at zero.

The example shows the danger of a truncated vertical axis in a line graph. The price change is real but modest, and the truncated axis makes it look dramatic. The example is worth studying because the truncation is the most common form of misleading graph, and because the same data can be made to look dramatic or flat depending on where the axis starts. A critical reader checks the axis before drawing conclusions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. SPOTTING MISLEADING GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Always inspect graphs critically for visual distortions. There are three common ways graphs mislead.

1. Truncated Vertical Axis: Starting the y-axis at 50 instead of 0 makes small differences look huge. If two bars represent values of 100 and 102 but the axis starts at 95, the second bar appears to be about twice as tall as the first, even though the values differ by only 2%. The distortion comes from the height of the bars being proportional to the distance from the axis start, not to the value itself. The fix is to start the axis at zero, or to use a graph (such as a dot plot) that does not encode quantity by bar height.

2. Unequal Bin Widths in a Histogram: Distorts areas and perceived frequencies. If the bins are not all the same width, a wide bin will contain more values than a narrow bin even if the density is the same, and the taller bar will misrepresent the density. The fix is to use equal-width bins, or to plot the density (frequency divided by bin width) on the vertical axis rather than the raw frequency.

3. 2D/3D Pictographs: Doubling the height AND width of an icon quadruples its area, exaggerating the difference. A picture of a coin that is twice as tall and twice as wide as another is four times as large in area, and the visual impression is of a 4-to-1 difference even when the underlying quantities differ by only 2-to-1. The fix is to scale the icons by area rather than by height, or to use a simple bar graph instead of a pictograph.

Worked Example 9 (Detecting a truncated axis): A bar graph shows the approval ratings of two candidates. Candidate A's bar reaches 98% and Candidate B's bar reaches 96%, but the y-axis starts at 95%. How misleading is the graph?
- The bars appear to be in a ratio of about 3 to 1, because the height of A's bar above the axis is 3 units and the height of B's bar is 1 unit.
- The actual values differ by 2 percentage points, so the visual ratio of 3-to-1 exaggerates the difference by a factor of about 3.
- The graph is misleading, and a zero-based axis would show the bars as nearly equal.

The example shows the truncated-axis distortion in a realistic case. The two candidates' ratings differ by only 2 percentage points, but the truncated axis makes the difference look much larger. The example is worth studying because the truncation is subtle the axis starts at 95%, not at zero and because the graph looks authoritative even though it is misleading. The fix is straightforward: start the axis at zero, and the bars will be nearly equal.

Worked Example 10 (Detecting unequal bins): A histogram of test scores uses bins of width 10 for scores 0–80 but a single bin of width 20 for scores 80–100. Why is this misleading?
- The wide bin for 80–100 will contain twice as many possible values as the narrow bins, so it will appear taller even if the density of scores is the same.
- The area of the wide bar overstates the frequency in that range, and the shape of the distribution is distorted.
- The fix is to use equal-width bins throughout, or to plot density on the vertical axis.

The example shows the unequal-bin distortion. The wide bin covers twice the range of the narrow bins, so it contains more values and produces a taller bar, which makes the high end of the distribution look more crowded than it is. The example is worth studying because the distortion is easy to miss the bars all look like bars and because the fix is simple: use equal-width bins, or plot density rather than frequency.

Worked Example 11 (Detecting area exaggeration): A pictograph shows the sales of two products using pictures of coins. The coin for Product A is twice as tall and twice as wide as the coin for Product B. Product A's sales are actually twice Product B's. How misleading is the pictograph?
- The coin for Product A has 2 × 2 = 4 times the area of the coin for Product B.
- The visual impression is of a 4-to-1 difference, but the actual difference is 2-to-1.
- The pictograph exaggerates the difference by a factor of 2, because the icon is scaled by height and width rather than by area.

The example shows the area-exaggeration distortion. The icon's area grows as the square of its linear dimensions, so doubling both dimensions quadruples the area and exaggerates the difference. The example is worth studying because pictographs are common in advertising and news, and because the exaggeration is easy to miss if you look only at the height of the icons. The fix is to scale the icons by area rather than by height, or to use a simple bar graph.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CHOOSING THE RIGHT GRAPH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graphs in this topic are not interchangeable, and the choice among them depends on the type of data and the purpose of the graph.

• Use a bar graph when the data are categorical and the goal is to compare the frequencies of the categories.

• Use a Pareto chart when the data are categorical and the goal is to highlight the most important categories. The sorted order is the point.

• Use a pie chart when the data are categorical and the goal is to show the parts of a whole. The whole circle represents the total, and the slices represent the categories.

• Use a histogram when the data are quantitative and the goal is to show the shape, center, and spread of the distribution. The bins are equal-width intervals on a continuous scale.

• Use a stem-and-leaf plot when the data are quantitative, the dataset is small, and the exact values matter. The plot shows the shape and preserves the values.

• Use a dot plot when the data are quantitative, the dataset is small, and the graph should be quick to construct and easy to read.

• Use a line graph when the data are measured over time and the goal is to show trends, cycles, or seasonal patterns. The horizontal axis is time.

• Check the axis before trusting a graph. A truncated vertical axis, unequal bin widths, or an area-exaggerating pictograph can make a small difference look large or a large difference look small.

Worked Example 12 (Choosing the graph): For each situation, state which graph is most appropriate and explain why.
- Comparing the frequencies of five blood types: a bar graph, because the data are categorical and the goal is comparison.
- Showing that four regions make up a country's total population: a pie chart, because the goal is to show parts of a whole.
- Showing the distribution of 200 exam scores: a histogram, because the data are quantitative and the dataset is large.
- Showing the exact values of 15 exam scores: a stem-and-leaf plot, because the data are quantitative and the dataset is small.
- Showing the unemployment rate over the past 10 years: a line graph, because the data are a time series.

The example shows the choice of graph applied to five situations. In each case, the choice follows from the type of data (categorical, quantitative, or time-series) and the purpose of the graph (comparison, composition, shape, exact values, or trend). The example is worth studying because it shows that the choice is a decision, not a formula, and because the decision should be made before the graph is drawn.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from choosing the wrong graph for the data or from reading a graph without checking its scales.

• Using a bar graph for quantitative data. Bar graphs are for categories, and the gaps between bars signal that the categories are distinct. A quantitative variable should be shown with a histogram or a stem-and-leaf plot, where the bars touch because the scale is continuous.

• Using a histogram for categorical data. Histograms are for quantitative data with equal-width bins. Categorical data have no natural order or width, so a histogram is the wrong tool; a bar graph is the right one.

• Connecting the points in a scatter plot. A scatter plot shows pairs of values with no inherent order, and connecting the points implies a sequence that is not there. A line graph is for time-series data, where the order matters.

• Starting a bar graph's vertical axis above zero. The height of a bar encodes the quantity, and a truncated axis distorts the encoding. A bar graph should start at zero unless there is a compelling reason not to, and the reason should be stated.

• Using unequal bin widths in a histogram. Unequal bins distort the frequencies and the shape of the distribution. Equal-width bins (or a density plot) are the honest alternative.

• Scaling pictograph icons by height and width instead of by area. The area grows as the square of the linear dimensions, so scaling both dimensions exaggerates the difference. Icons should be scaled by area.

• Reading a pie chart with too many slices. A pie chart with many small slices is hard to read, and the eye is poor at comparing angles. A bar graph is the better choice when there are many categories or when the categories are close in size.

• Forgetting that a histogram's bin width is a choice. Different bin widths can reveal different features of the same data, and the bin width should be chosen to show the shape without being so fine that the shape is lost in noise.

• Confusing the frequency and the density in a histogram. The frequency is the count in a bin, and the density is the frequency divided by the bin width. When the bins are equal width, the two are proportional, but when the bins are unequal, the density is the honest measure.

Every one of these errors disappears if the type of data is identified first, the graph is chosen to match the data and the question, and the axis scales are checked before the graph is interpreted.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Use bar graphs and pie charts for categorical data; use histograms, stem-and-leaf plots, and dot plots for quantitative data; use line graphs for time-series data.

• A bar graph compares categories, a Pareto chart is a sorted bar graph that highlights the most important categories, and a pie chart shows parts of a whole.

• The slice angle of a pie chart is (relative frequency) × 360°. The angles should sum to 360°.

• Histogram bars touch because the horizontal axis is a continuous numerical scale divided into equal-width bins. Bar graph bars have gaps because the categories are distinct.

• The shape of a histogram is described as symmetric, right-skewed, left-skewed, uniform, or bimodal. Right-skewed distributions have a long right tail, and left-skewed distributions have a long left tail.

• In a right-skewed distribution, the mean is greater than the median. In a left-skewed distribution, the mean is less than the median. In a symmetric distribution, the mean and median are approximately equal.

• A stem-and-leaf plot preserves every exact data value while showing the distribution's shape. It is the ideal graph for small datasets where the exact values matter.

• A line graph is the standard graph for time-series data, because it emphasizes the trend and the order of the points over time.

• Always check axis scales and starting points (the zero baseline) to avoid being misled by visual exaggerations. A truncated axis, unequal bin widths, or an area-exaggerating pictograph can distort the message.

• Choose the graph to match the data and the question. The choice is a decision, not a formula, and the right graph reveals the pattern while the wrong graph hides it.
`,
  examples: [
    "In a pie chart, a category representing 15% of responses has a central angle of 0.15 × 360 = 54 degrees.",
    "In a pie chart, a category representing 25% of responses has a central angle of 90 degrees, which is a quarter of the circle.",
    "In a stem-and-leaf plot, the row '6 | 2 5 8' represents the data values 62, 65, and 68.",
    "In a stem-and-leaf plot, the row '7 | 0 2 3 6 8 8' represents 70, 72, 73, 76, 78, and 78.",
    "A histogram of home prices with a few multi-million-dollar mansions is right-skewed, and the mean price is greater than the median price.",
    "A histogram of scores on an easy exam where most students scored in the 80s and 90s and a few scored much lower is left-skewed, and the mean is less than the median.",
    "A histogram of adult heights in a coed dormitory is bimodal, with one peak for women and one for men.",
    "A bar graph whose y-axis starts at 95% instead of 0% exaggerates a 2% difference between bars, making a 3-to-1 visual ratio out of a 1.02-to-1 actual ratio.",
    "Tracking monthly unemployment rates from 2015 to 2025 is best displayed with a line graph, because the data are a time series.",
    "A Pareto chart of complaint types sorted from most to least frequent highlights the 'vital few' categories that account for most of the complaints.",
    "A pictograph that doubles both the height and the width of an icon quadruples the icon's area, exaggerating a 2-to-1 difference into a 4-to-1 visual impression.",
    "A histogram with unequal bin widths distorts the frequencies: a bin that is twice as wide as the others will appear taller even if the density is the same.",
    "A bar graph is the right choice for comparing five blood types; a pie chart is the right choice for showing that four regions make up a whole country's population.",
    "A stem-and-leaf plot is the right choice for a small dataset of 15 exam scores, because it shows the shape and preserves the exact values.",
    "A dot plot is a simpler alternative to the stem-and-leaf plot for small datasets, and it makes repeated values easy to see.",
    "A line graph with a vertical axis starting at $95 exaggerates an $8 increase in a stock price from $96 to $104, making a modest 8.3% change look dramatic.",
    "A histogram with too few bins hides the shape of the distribution, and a histogram with too many bins makes the shape look noisy; 5 to 20 bins is a common range.",
    "Connecting the points in a scatter plot is a mistake, because the points have no inherent order; a line graph is for time-series data, where the order matters.",
    "A pie chart with fifteen slices is hard to read, and a bar graph is the better choice when there are many categories.",
    "The check on a pie chart is that the slice angles sum to 360°; if they do not, the relative frequencies are wrong or the angles were computed incorrectly.",
    "The zero baseline is the honest default for a bar graph, and a truncated axis should be justified explicitly when it is used.",
  ],
};

export default topic;