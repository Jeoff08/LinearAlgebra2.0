// filename: visualizing-data.ts

const topic = {
  id: "visualizing-data",
  title: "Visualizing Data",
  summary: "Choose and interpret appropriate statistical graphs—bar graphs, pie charts, histograms, stem-and-leaf plots, line graphs—and spot misleading visuals.",
  details: `
A well-chosen graph reveals patterns, trends, and outliers immediately. Choosing the right graph depends on whether your data is categorical, quantitative, or tracked over time.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. GRAPHS FOR CATEGORICAL DATA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Bar Graph: Uses separated bars whose heights represent frequency or relative frequency for each category.
- Pareto Chart: A bar graph ordered from tallest to shortest bar, highlighting the "vital few" top categories.
- Pie Chart (Circle Graph): Shows parts of a whole as slices of a 360-degree circle.
  Slice Angle = (Relative Frequency) × 360 degrees.
  Example: A category with 25% of the data gets 0.25 × 360 = 90 degrees.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. GRAPHS FOR QUANTITATIVE DATA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Histogram: Looks like a bar graph, EXCEPT the bars TOUCH because the horizontal axis is a continuous numerical scale divided into equal-width class intervals (bins).
  - Symmetric (Bell-shaped): Left and right sides mirror each other.
  - Right-skewed (Positively skewed): Long tail stretches to the RIGHT (e.g., household incomes).
  - Left-skewed (Negatively skewed): Long tail stretches to the LEFT (e.g., easy exam scores).
- Stem-and-Leaf Plot: Preserves every exact data value while showing the distribution's shape. Each number is split into a "stem" (leading digits) and a "leaf" (last digit).
  Example: 47 has stem 4 and leaf 7.
- Line Graph (Time-Series): Plots measurements against time on the horizontal axis to reveal trends, cycles, or seasonal patterns.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SPOTTING MISLEADING GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Always inspect graphs critically for visual distortions:
1. Truncated Vertical Axis: Starting the y-axis at 50 instead of 0 makes small differences look huge.
2. Unequal Bin Widths in a Histogram: Distorts areas and perceived frequencies.
3. 2D/3D Pictographs: Doubling the height AND width of an icon quadruples its area, exaggerating the difference.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Use bar graphs and pie charts for categorical data; use histograms, stem-and-leaf plots, and dot plots for quantitative data; use line graphs for time-series data.
- Histogram bars touch (numerical intervals), while bar graph bars have gaps (distinct categories).
- Always check axis scales and starting points (zero baseline) to avoid being misled by visual exaggerations.
`,
  examples: [
    "In a pie chart, a category representing 15% of responses has a central angle of 0.15 × 360 = 54 degrees.",
    "In a stem-and-leaf plot, the row '6 | 2 5 8' represents the data values 62, 65, and 68.",
    "A histogram of home prices with a few multi-million-dollar mansions is right-skewed.",
    "A bar graph whose y-axis starts at 95% instead of 0% exaggerates a 2% difference between bars.",
    "Tracking monthly unemployment rates from 2015 to 2025 is best displayed with a line graph."
  ],
};

export default topic;
