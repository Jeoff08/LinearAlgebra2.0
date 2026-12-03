const topic = {
  id: "math-and-sports",
  title: "Math and Sports",
  summary:
    "Sports analytics and biomechanics apply probability, averages, rates, projectile geometry, and tournament combinatorics to evaluate performance and strategy.",
  details: `
Modern sports rely heavily on mathematics—both on the field (projectile motion, launch angles, and court geometry) and in the front office (player statistics, win probabilities, and tournament scheduling).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. RATES, AVERAGES, AND PERFORMANCE METRICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Batting Average (Baseball):
  BA = (Hits) / (At-Bats)   (traditionally rounded to three decimal places, e.g., .300)
• On-Base Percentage (OBP):
  OBP = (Hits + Walks + Hit-by-Pitch) / (At-Bats + Walks + Hit-by-Pitch + Sacrifice Flies)
• True Shooting Percentage (Basketball):
  TS% = Points / [2 × (Field Goal Attempts + 0.44 × Free Throw Attempts)]
• Expected Value in Strategy:
  In basketball, a 3-point shooter making 36% of 3-point shots averages:
    EV = 3 × 0.36 = 1.08 points per shot.
  A 2-point shooter making 50% of 2-point shots averages:
    EV = 2 × 0.50 = 1.00 points per shot.
  This explains why modern basketball emphasizes 3-point shooting!

Worked Example 1:
A baseball player has 42 hits in 140 at-bats. What is the player's batting average? If the player gets 3 hits in the next 10 at-bats, what is the new average?
Step 1: Initial BA = 42 / 140 = 0.300 (.300).
Step 2: New BA = (42 + 3) / (140 + 10) = 45 / 150 = 0.300 (.300 — unchanged, since 3/10 = .300!).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROJECTILE MOTION AND GEOMETRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When a ball (or javelin, or shot put) is launched with initial speed v at angle θ above horizontal (ignoring air resistance):
• Horizontal Range: R = (v^2 × sin(2θ)) / g
  - Maximum range on level ground occurs at θ = 45° (since sin(90°) = 1).
• Optimal basketball free-throw arcs enter the hoop at around 45°–52° because a steeper angle gives the ball a larger effective target opening in the 18-inch circular rim.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. TOURNAMENT SCHEDULING AND COMBINATORICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Single-Elimination Tournament (n teams):
  Every game eliminates exactly 1 team. To crown 1 champion, n - 1 teams must be eliminated, so:
    Total Games = n - 1
  (For example, the 64-team NCAA March Madness main bracket requires 64 - 1 = 63 games.)
• Round-Robin Tournament (n teams, everyone plays everyone once):
  Modeled by the complete graph K_n:
    Total Games = n(n - 1) / 2

Worked Example 2:
A 10-team soccer league plays a double round-robin (each team plays every other team twice: home and away). How many total games are played?
Step 1: Single round-robin games = 10(9) / 2 = 45 games.
Step 2: Double round-robin = 2 × 45 = 90 games.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Sports statistics use ratios, weighted averages, and expected value to guide tactical decisions.
• Projectile motion peaks in horizontal range at a 45° launch angle (neglecting air drag).
• A single-elimination tournament with n teams always requires n - 1 games; a single round-robin requires n(n - 1)/2 games.
• Elo ratings and win-probability models update team strength dynamically after every match.
`,
  examples: [
    "Expected value: Shooting 38% from three-point range yields 3 × 0.38 = 1.14 points per shot, beating 52% from two-point range (1.04 pts).",
    "A single-elimination tournament with 32 teams takes 32 - 1 = 31 games (and 5 rounds, since 2^5 = 32).",
    "A 12-team single round-robin tournament requires 12(11) / 2 = 66 games.",
    "A marathon runner finishing 42.195 km in 2 hours 30 minutes (2.5 hr) averages 42.195 / 2.5 = 16.88 km/hr.",
    "In baseball, a .285 batting average means 285 hits per 1,000 at-bats.",
  ],
};

export default topic;
