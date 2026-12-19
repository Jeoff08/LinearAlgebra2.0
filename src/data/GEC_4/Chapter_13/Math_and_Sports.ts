const topic = {
  id: "math-and-sports",
  title: "Math and Sports",
  summary:
    "Sports analytics and biomechanics apply probability, averages, rates, projectile geometry, and tournament combinatorics to evaluate performance and strategy.",
  details: `
Modern sports rely heavily on mathematics both on the field (projectile motion, launch angles, and court geometry) and in the front office (player statistics, win probabilities, and tournament scheduling). The connection is not incidental: every sport has an underlying quantitative structure, and understanding it is the difference between a casual fan and an analyst. Batting averages, shooting percentages, expected value, launch angles, tournament brackets, and Elo ratings are all mathematical objects, and the teams that use them well have a measurable competitive advantage.

The topic is worth studying because it shows mathematics in action not as an abstract exercise, but as a practical tool for evaluating performance and making strategic decisions. The same ratio (hits per at-bat) that defines a baseball player's career can be used to decide a contract; the same expected-value calculation that compares a 3-point shot to a 2-point shot can be used to design an offense; the same combinatorics that counts tournament games can be used to schedule a league. The mathematics is the common language behind sports analytics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. RATES, AVERAGES, AND PERFORMANCE METRICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sports statistics are built from ratios, weighted averages, and expected values. Each metric is a mathematical summary of performance, and each has its own strengths and limitations.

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

The batting average is worth understanding as the oldest and simplest rate statistic. It is hits divided by at-bats, and it measures how often a player gets a hit when they come to the plate (excluding walks, sacrifices, and other plate appearances that are not at-bats). The traditional .300 threshold is a cultural benchmark, but the metric has a known limitation: it treats a single and a home run as equally valuable (both count as one hit), which is why modern analytics use weighted metrics like slugging percentage and on-base plus slugging (OPS).

The on-base percentage is worth understanding as a more complete measure of offensive contribution. It counts hits, walks, and hit-by-pitch (all the ways a player reaches base) and divides by all plate appearances (excluding sacrifice flies). The OBP is always higher than the batting average (since walks are included in the numerator but not the denominator), and it is a better predictor of run scoring. The formula is a weighted average in disguise: each component (hit, walk, hit-by-pitch) is weighted equally, and the denominator is the total opportunities.

The true shooting percentage is worth understanding as a weighted efficiency metric. It accounts for the fact that a 3-point field goal is worth more than a 2-point field goal, and that a free throw is worth 1 point. The formula divides total points by the "effective" number of shooting opportunities (field goal attempts plus 0.44 times free throw attempts), where the 0.44 factor approximates the fraction of free throw attempts that represent a possession. The result is a percentage that can be compared across players with different shot mixes.

The expected value calculation is worth understanding as the strategic core of modern basketball. A shot's expected value is the points per attempt it produces, which is the point value times the shooting percentage. A 3-point shot at 36% produces 1.08 points per attempt; a 2-point shot at 50% produces 1.00 point per attempt. The 3-point shot is more efficient, which is why modern offenses emphasize it. The same logic applies to other sports: a football team's decision to go for it on fourth down is an expected-value calculation, and a baseball team's decision to sacrifice bunt is an expected-run calculation.

Worked Example 1 (Batting average):
A baseball player has 42 hits in 140 at-bats. What is the player's batting average? If the player gets 3 hits in the next 10 at-bats, what is the new average?
- Step 1: Initial BA = 42 / 140 = 0.300 (.300).
- Step 2: New BA = (42 + 3) / (140 + 10) = 45 / 150 = 0.300 (.300   unchanged, since 3/10 = .300!).
- Conclusion: the batting average stays at .300 because the new performance (3 for 10) matches the existing average.

The example shows the batting-average computation and the "weighted average" property. The new average is not the simple average of the old average and the new rate it is the total hits divided by the total at-bats. When the new rate equals the old rate, the average stays the same. The example is worth studying because it is the simplest rate statistic, and because the "3 for 10" coincidence is a useful check on the arithmetic.

Worked Example 2 (On-base percentage):
A player has 120 hits, 50 walks, 5 hit-by-pitch, 400 at-bats, and 10 sacrifice flies. What is the OBP?
- Numerator: 120 + 50 + 5 = 175.
- Denominator: 400 + 50 + 5 + 10 = 465.
- OBP = 175 / 465 ≈ 0.376 (.376).
- Conclusion: the player's OBP is about .376, higher than their batting average (120/400 = .300) because walks and hit-by-pitch are included.

The example shows the OBP computation. The OBP is higher than the batting average because it includes walks and hit-by-pitch in the numerator and the denominator. The example is worth studying because the OBP formula is more complex than the BA formula, and because the difference between the two metrics is instructive.

Worked Example 3 (True shooting percentage):
A basketball player scores 25 points on 8 field goal attempts and 10 free throw attempts. What is the TS%?
- TS% = 25 / [2 × (8 + 0.44 × 10)] = 25 / [2 × (8 + 4.4)] = 25 / [2 × 12.4] = 25 / 24.8 ≈ 1.008 = 100.8%.
- Conclusion: the player's TS% is about 100.8%, which is very high (the league average is around 55–58%).

The example shows the TS% computation. The result is above 100%, which is possible because the player scored 25 points on an "effective" 12.4 shooting possessions (25 / 12.4 ≈ 2.02 points per possession). The example is worth studying because the 0.44 factor and the factor of 2 are easy to forget, and because the result above 100% is a reminder that the metric is not a literal percentage.

Worked Example 4 (Expected value of a 3-point shot):
A player makes 38% of their 3-point shots. What is the expected value per shot?
- EV = 3 × 0.38 = 1.14 points per shot.
- Conclusion: each 3-point attempt is worth about 1.14 points on average.

The example shows the EV computation for a 3-point shot. The point value (3) is multiplied by the shooting percentage (0.38), and the result is the average points per attempt. The example is worth studying because it is the simplest strategic calculation, and because the result (1.14) can be compared to the EV of a 2-point shot.

Worked Example 5 (Comparing a 3-point shot to a 2-point shot):
A player makes 38% of 3-point shots and 52% of 2-point shots. Which shot has the higher expected value?
- 3-point EV = 3 × 0.38 = 1.14.
- 2-point EV = 2 × 0.52 = 1.04.
- Conclusion: the 3-point shot has the higher EV (1.14 > 1.04), so it is the better shot (in isolation).

The example shows the EV comparison. The 3-point shot is more efficient despite the lower shooting percentage, because the extra point compensates for the lower accuracy. The example is worth studying because it is the core argument for the modern 3-point revolution in basketball, and because the comparison is easy to compute.

Worked Example 6 (Weighted average combining two rates):
A player has a .280 batting average in 300 at-bats in the first half of the season and a .320 average in 200 at-bats in the second half. What is the overall average?
- First half hits: 0.280 × 300 = 84.
- Second half hits: 0.320 × 200 = 64.
- Total hits: 84 + 64 = 148.
- Total at-bats: 300 + 200 = 500.
- Overall BA = 148 / 500 = 0.296 (.296).
- Conclusion: the overall average is .296, not the simple average (.300) of the two halves.

The example shows the weighted-average computation. The overall average is not the simple average of the two rates it is the total hits divided by the total at-bats, which weights the first half more heavily (300 at-bats vs. 200). The example is worth studying because combining rates is a common task in sports analytics, and because the simple average is a tempting but wrong shortcut.

Worked Example 7 (Earned run average):
A pitcher allows 45 earned runs in 180 innings pitched. What is the ERA?
- ERA = (45 × 9) / 180 = 405 / 180 = 2.25.
- Conclusion: the pitcher's ERA is 2.25 (earned runs per 9 innings).

The example shows the ERA computation. The ERA is a rate statistic that normalizes earned runs to a 9-inning game, so it can be compared across pitchers with different innings totals. The example is worth studying because the multiplication by 9 is easy to forget, and because the ERA is one of the most famous rate statistics in sports.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROJECTILE MOTION AND GEOMETRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a ball (or javelin, or shot put) is launched with initial speed v at angle θ above horizontal (ignoring air resistance):

• Horizontal Range: R = (v² × sin(2θ)) / g
  - Maximum range on level ground occurs at θ = 45° (since sin(90°) = 1).

• Optimal basketball free-throw arcs enter the hoop at around 45°–52° because a steeper angle gives the ball a larger effective target opening in the 18-inch circular rim.

The projectile-motion formula is worth understanding as the physics of a launched object. The range depends on the square of the initial speed (so doubling the speed quadruples the range), on the launch angle (through sin(2θ)), and inversely on the gravitational acceleration g (about 9.8 m/s² on Earth). The formula assumes no air resistance, which is an approximation real projectiles are affected by drag, spin, and wind but it captures the essential geometry and is accurate enough for many coaching applications.

The 45° maximum is worth understanding as a calculus result. The function sin(2θ) reaches its maximum of 1 when 2θ = 90°, i.e., θ = 45°. For any other angle, sin(2θ) < 1, so the range is smaller. The result is symmetric: 30° and 60° give the same range (sin(60°) = sin(120°) = √3/2), which is why a 30° launch and a 60° launch with the same speed land at the same distance. The 45° angle is the unique maximum, and it is the "optimal" angle for maximum range on level ground.

The basketball free-throw application is worth understanding as an example where the optimal angle is NOT 45°. The free throw is not a maximum-range problem the hoop is at a fixed distance and height, and the goal is to enter the hoop with a large margin of error. A steeper entry angle (closer to vertical) presents a larger effective target (the ball "sees" more of the rim opening), so the optimal free-throw angle is higher than 45° typically 45°–52° for the entry angle. The example shows that "optimal" depends on the objective: maximum range is different from maximum accuracy.

The court geometry is worth understanding as the fixed constraints of the game. A basketball court is 94 feet long and 50 feet wide; the free-throw line is 15 feet from the backboard; the hoop is 10 feet high and 18 inches in diameter. A baseball diamond has 90-foot base paths; a tennis court is 78 feet long and 27 (or 36) feet wide. These dimensions are the geometric constraints within which the projectile motion occurs, and they determine the feasible launch angles and speeds.

Worked Example 8 (Maximum range):
A ball is launched at 20 m/s. What is the maximum horizontal range (ignoring air resistance)?
- R = (v² × sin(2θ)) / g. Maximum at θ = 45°, so sin(90°) = 1.
- R = (20² × 1) / 9.8 = 400 / 9.8 ≈ 40.8 meters.
- Conclusion: the maximum range is about 40.8 meters.

The example shows the maximum-range computation. The speed is squared, the angle is set to 45°, and the result is divided by g. The example is worth studying because it is the standard projectile-motion calculation, and because the speed-squared dependence is important (doubling the speed quadruples the range).

Worked Example 9 (Range at 30°):
A ball is launched at 20 m/s at 30°. What is the range?
- R = (20² × sin(60°)) / 9.8 = (400 × 0.866) / 9.8 ≈ 346.4 / 9.8 ≈ 35.3 meters.
- Conclusion: the range at 30° is about 35.3 meters, less than the 45° maximum (40.8 meters).

The example shows the range at a non-optimal angle. The angle 30° gives sin(60°) ≈ 0.866, which is less than 1, so the range is smaller than the 45° maximum. The example is worth studying because it shows the effect of the angle, and because 30° and 60° give the same range (a symmetry worth verifying).

Worked Example 10 (Range at 60°):
A ball is launched at 20 m/s at 60°. What is the range?
- R = (20² × sin(120°)) / 9.8 = (400 × 0.866) / 9.8 ≈ 35.3 meters.
- Conclusion: the range at 60° is the same as at 30° (35.3 meters).

The example verifies the 30°/60° symmetry. The sine function satisfies sin(60°) = sin(120°), so the two angles give the same range. The example is worth studying because the symmetry is a useful check, and because it shows that the 45° maximum is unique (all other angle pairs give smaller ranges).

Worked Example 11 (Speed needed for a target range):
A ball must travel 50 meters. What launch speed is needed at 45°?
- R = v² / g (at 45°, sin(90°) = 1), so v² = R × g = 50 × 9.8 = 490, and v = √490 ≈ 22.1 m/s.
- Conclusion: the ball must be launched at about 22.1 m/s.

The example shows the reverse computation. Given the target range and the optimal angle, the required speed is found by solving for v. The example is worth studying because reverse problems are common in coaching (e.g., "how fast must the throw be to reach home plate?"), and because the square root is the key step.

Worked Example 12 (Basketball free-throw angle):
A free throw is released from 7 feet high and 15 feet from the basket (hoop at 10 feet). Why is the optimal entry angle steeper than 45°?
- The hoop is a horizontal circle of diameter 18 inches. A ball entering at a steep angle "sees" an effective opening that is larger than the actual diameter (the projection of the circle onto the ball's path).
- A shallower angle reduces the effective opening, so the margin for error is smaller.
- Conclusion: a steeper entry angle (45°–52°) gives a larger effective target and a higher probability of a made shot.

The example explains the basketball application. The optimal angle is not the maximum-range angle (45°) but a steeper angle that maximizes the "effective target" of the hoop. The example is worth studying because it shows that the optimal angle depends on the objective, and because it connects projectile geometry to a familiar sport.

Worked Example 13 (Court geometry):
A basketball court is 94 feet long. A player at the opposite free-throw line is 15 feet from the basket. How far is the player from the far baseline?
- The court is 94 feet long. The free-throw line is 15 feet from the backboard on the near end, so the player is 94 − 15 = 79 feet from the far baseline.
- Conclusion: the player is 79 feet from the far baseline.

The example shows a simple court-geometry computation. The distances are fixed by the rules, and the arithmetic is straightforward. The example is worth studying because court geometry is the fixed backdrop for all the projectile calculations, and because the dimensions are easy to look up.

Worked Example 14 (Baseball diamond distance):
A baseball diamond is a square with 90-foot sides. What is the distance from home plate to second base?
- The distance is the diagonal of the square: √(90² + 90²) = 90√2 ≈ 127.3 feet.
- Conclusion: the distance from home to second is about 127.3 feet.

The example shows the baseball-diamond geometry. The diagonal of the square is the distance from home to second, and the Pythagorean theorem gives the result. The example is worth studying because the 127.3-foot distance is a standard baseball fact, and because the Pythagorean theorem is the natural tool.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. TOURNAMENT SCHEDULING AND COMBINATORICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Tournament scheduling is a combinatorial problem: how many games are needed, how many rounds, and how the bracket is structured.

• Single-Elimination Tournament (n teams):
  Every game eliminates exactly 1 team. To crown 1 champion, n − 1 teams must be eliminated, so:
    Total Games = n − 1
  (For example, the 64-team NCAA March Madness main bracket requires 64 − 1 = 63 games.)

• Round-Robin Tournament (n teams, everyone plays everyone once):
  Modeled by the complete graph K_n:
    Total Games = n(n − 1) / 2

The single-elimination formula is worth understanding as a conservation argument. Each game eliminates exactly one team, and the tournament ends when only one team remains, so the number of games must equal the number of teams eliminated (n − 1). The argument is independent of the bracket structure it does not matter how the teams are paired, the total is always n − 1.

The round-robin formula is worth understanding as the edge count of a complete graph. Every pair of teams plays exactly once, so the number of games is the number of pairs, which is n(n − 1)/2 (the same formula as the edge count of K_n). The formula counts each game once, and the division by 2 accounts for the fact that a game between A and B is the same as a game between B and A.

The number of rounds is worth understanding as a separate question. A single-elimination tournament with n teams requires ⌈log₂(n)⌉ rounds (the ceiling of the base-2 logarithm), because each round halves the number of remaining teams. For 64 teams, log₂(64) = 6 rounds; for 32 teams, log₂(32) = 5 rounds; for a non-power-of-2 like 48 teams, ⌈log₂(48)⌉ = 6 rounds (with byes in the first round).

The double round-robin is worth understanding as a simple extension. If each pair of teams plays twice (home and away), the number of games doubles: 2 × n(n − 1)/2 = n(n − 1). The formula is used in soccer leagues (e.g., the English Premier League has 20 teams and 20 × 19 = 380 games per season).

Worked Example 15 (Single-elimination tournament):
A single-elimination tournament has 32 teams. How many games are played?
- Total games = 32 − 1 = 31.
- Conclusion: 31 games are needed to crown a champion.

The example shows the single-elimination computation. The number of games is n − 1, and for 32 teams it is 31. The example is worth studying because it is the simplest tournament computation, and because the result can be verified by counting the rounds (5 rounds with 16, 8, 4, 2, 1 games, totaling 31).

Worked Example 16 (Round-robin tournament):
A round-robin tournament has 12 teams. How many games are played?
- Total games = 12 × 11 / 2 = 132 / 2 = 66.
- Conclusion: 66 games are played.

The example shows the round-robin computation. The formula n(n − 1)/2 gives 66 for 12 teams. The example is worth studying because the round-robin is common in league play, and because the formula is the edge count of K₁₂.

Worked Example 17 (Double round-robin):
A 10-team soccer league plays a double round-robin (each team plays every other team twice). How many total games are played?
- Single round-robin games = 10 × 9 / 2 = 45.
- Double round-robin = 2 × 45 = 90.
- Conclusion: 90 games are played.

The example shows the double round-robin computation. The single round-robin count is doubled, and the result is 90 games. The example is worth studying because the double round-robin is the standard format for many soccer leagues, and because the doubling is a simple but important step.

Worked Example 18 (Number of rounds):
A single-elimination tournament has 64 teams. How many rounds are there?
- Number of rounds = log₂(64) = 6.
- Conclusion: 6 rounds are needed (with 32, 16, 8, 4, 2, and 1 games in each round).

The example shows the round-count computation. The number of rounds is the base-2 logarithm of the number of teams (when n is a power of 2). The example is worth studying because the round count determines the tournament's duration, and because the log₂ relationship is a useful formula.

Worked Example 19 (Non-power-of-2 tournament):
A single-elimination tournament has 48 teams. How many games and rounds are needed?
- Games = 48 − 1 = 47.
- Rounds = ⌈log₂(48)⌉ = ⌈5.585⌉ = 6.
- Conclusion: 47 games and 6 rounds are needed (with byes in the first round to bring the field to 32 teams).

The example shows the non-power-of-2 case. The number of games is still n − 1, but the number of rounds requires the ceiling function because 48 is not a power of 2. The example is worth studying because real tournaments often have non-power-of-2 fields, and because the bye structure is the standard solution.

Worked Example 20 (Round-robin with 20 teams):
The English Premier League has 20 teams and plays a double round-robin. How many games are played in a season?
- Single round-robin = 20 × 19 / 2 = 190.
- Double round-robin = 2 × 190 = 380.
- Conclusion: 380 games are played in a season.

The example shows the Premier League computation. The double round-robin gives 380 games, which is the actual number of matches in a Premier League season. The example is worth studying because it connects the formula to a real league, and because the result is easy to verify.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ELO RATINGS AND WIN PROBABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Elo ratings are a dynamic measure of team or player strength. After every match, the winner's rating increases and the loser's rating decreases, with the amount depending on the expected outcome.

• Expected score for player A against player B:
  E_A = 1 / (1 + 10^((R_B − R_A) / 400))

• Rating update after a match:
  R_A' = R_A + K × (S_A − E_A)
  where S_A is the actual score (1 for a win, 0.5 for a draw, 0 for a loss) and K is a tuning constant (often 16–32).

The Elo system is worth understanding as a probabilistic model of strength. The expected score E_A is the probability that A wins (or the expected score in a draw-allowed game), and it depends only on the rating difference. A 400-point difference corresponds to a 10:1 expected win ratio (E_A ≈ 0.909), and a 200-point difference corresponds to about a 3:1 ratio (E_A ≈ 0.76). The formula is a logistic function, which is the natural model for binary outcomes.

The rating update is worth understanding as a "surprise-weighted" adjustment. If A wins when expected (S_A = 1, E_A close to 1), the update is small; if A wins when not expected (S_A = 1, E_A close to 0), the update is large. The K-factor controls the learning rate: a large K makes ratings move quickly (good for new players or volatile leagues), while a small K makes them stable (good for established players).

The win-probability interpretation is worth understanding as the practical use of Elo. Given two ratings, the expected score is the probability that A wins (ignoring draws), which can be used for betting odds, match predictions, and tournament simulations. The formula is not exact it is a model but it is remarkably accurate across many sports and games.

Worked Example 21 (Expected score from Elo):
Player A has rating 1600 and player B has rating 1400. What is the expected score for A?
- E_A = 1 / (1 + 10^((1400 − 1600)/400)) = 1 / (1 + 10^(−0.5)) = 1 / (1 + 0.316) ≈ 1 / 1.316 ≈ 0.760.
- Conclusion: A is expected to score about 0.76 (i.e., win about 76% of the time, or score 0.76 points per game in a draw-allowed system).

The example shows the expected-score computation. The 200-point difference gives an expected score of about 0.76, which is the "3:1 favorite" interpretation. The example is worth studying because it is the standard Elo calculation, and because the logistic formula is the core of the system.

Worked Example 22 (Rating update after an upset):
Player A (1600) loses to player B (1400). With K = 32, what is A's new rating?
- E_A ≈ 0.760 (from the previous example), S_A = 0 (A lost).
- R_A' = 1600 + 32 × (0 − 0.760) = 1600 − 24.3 = 1575.7.
- Conclusion: A's rating drops to about 1576.

The example shows the rating update after an upset. The loss is "surprising" (A was expected to win), so the rating change is large (about 24 points). The example is worth studying because it shows the surprise-weighted adjustment, and because the upset is the case where Elo is most informative.

Worked Example 23 (Rating update after an expected win):
Player A (1600) beats player B (1400). With K = 32, what is A's new rating?
- E_A ≈ 0.760, S_A = 1 (A won).
- R_A' = 1600 + 32 × (1 − 0.760) = 1600 + 7.7 = 1607.7.
- Conclusion: A's rating rises to about 1608.

The example shows the rating update after an expected win. The win is "expected" (A was the favorite), so the rating change is small (about 8 points). The example is worth studying because it shows the asymmetry between upsets and expected results, and because the small change reflects the model's confidence in the existing ratings.

Worked Example 24 (Win probability from Elo):
Player A (1800) vs. player B (1600). What is the probability that A wins (ignoring draws)?
- E_A = 1 / (1 + 10^((1600 − 1800)/400)) = 1 / (1 + 10^(−0.5)) ≈ 0.760.
- Conclusion: A wins about 76% of the time.

The example restates the expected-score computation as a win probability. The 200-point difference gives a 76% win probability, which is the standard interpretation. The example is worth studying because the win probability is the most practical output of the Elo system, and because the 200-point/76% correspondence is a useful rule of thumb.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. MATH AND SPORTS IN CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The mathematical tools in this topic are used across a wide range of sports and applications.

• Sabermetrics (baseball): The statistical analysis of baseball, popularized by Bill James and the book/film *Moneyball*. Sabermetrics uses batting average, OBP, slugging percentage, OPS, and advanced metrics like wins above replacement (WAR) to evaluate players.

• Analytics in basketball: The "3-point revolution" is driven by expected-value calculations. Teams now emphasize 3-point shooting and layups (the two highest-EV shots) and de-emphasize mid-range jump shots (the lowest-EV shot).

• Projectile motion in coaching: Coaches use launch-angle data to optimize throwing, kicking, and shooting mechanics. In track and field, the optimal release angle for a shot put or javelin is close to 45° (adjusted for release height and air resistance).

• Tournament design: Single-elimination and round-robin formats are chosen based on the number of teams, the time available, and the fairness requirements. The combinatorics determines the number of games and the bracket structure.

• Elo ratings in chess and esports: The Elo system was developed for chess and is now used in many competitive games (including esports, tennis, and soccer). It provides a principled way to rank players and predict match outcomes.

• Sports betting: Bookmakers use probability models (including Elo-based models) to set odds. The odds are the inverse of the implied probability, adjusted for the bookmaker's margin.

The variety of applications is worth emphasizing because it shows that the math-sports connection is not a single idea but a family of ideas. Each sport has its own statistics, its own geometry, and its own strategic calculations, and the tools in this topic are the common foundation.

Worked Example 25 (Moneyball-style comparison):
Player A has a .280 batting average and a .360 OBP. Player B has a .300 batting average and a .330 OBP. Which player is more valuable offensively (by OBP)?
- Player A's OBP (.360) is higher than Player B's (.330).
- Despite the lower batting average, Player A reaches base more often, which is more valuable for run scoring.
- Conclusion: Player A is more valuable offensively by OBP, even though Player B has the higher batting average.

The example shows the Moneyball-style analysis. The OBP is a better measure of offensive contribution than the batting average, and the player with the higher OBP is more valuable even with a lower BA. The example is worth studying because it illustrates the sabermetric approach, and because it shows why traditional statistics can be misleading.

Worked Example 26 (3-point revolution):
A team takes 30 2-point shots (at 50%) and 20 3-point shots (at 36%). What is the expected total points?
- 2-point points: 30 × 0.50 × 2 = 30.
- 3-point points: 20 × 0.36 × 3 = 21.6.
- Total expected points: 30 + 21.6 = 51.6.
- If the team instead took all 50 shots as 2-pointers (at 50%), the expected points would be 50 × 0.50 × 2 = 50.
- Conclusion: the 3-point-heavy strategy produces more expected points (51.6 vs. 50).

The example shows the expected-points comparison. The 3-point shots add about 1.6 expected points over the all-2-point strategy, which is the marginal value of the 3-point shot. The example is worth studying because it quantifies the 3-point revolution, and because the arithmetic is easy to follow.

Worked Example 27 (Elo-based match prediction):
Team A has Elo 1700 and team B has Elo 1500. What is the probability that A wins?
- E_A = 1 / (1 + 10^((1500 − 1700)/400)) = 1 / (1 + 10^(−0.5)) ≈ 0.760.
- Conclusion: A wins about 76% of the time.

The example shows an Elo-based prediction. The 200-point difference gives a 76% win probability, which can be used for betting, seeding, or simulation. The example is worth studying because it is the practical use of Elo, and because the 200-point/76% rule is easy to remember.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the rate formulas or misinterpreting the projectile geometry.

• Averaging rates by simple average instead of weighted average. The overall batting average is total hits divided by total at-bats, not the simple average of the per-period averages. The weighted average is required whenever the denominators differ.

• Confusing batting average with on-base percentage. BA counts only hits and at-bats; OBP includes walks and hit-by-pitch. The two are different metrics, and OBP is always higher (for a player with walks).

• Forgetting the factor of 9 in ERA. ERA is earned runs per 9 innings, so the formula is (earned runs × 9) / innings pitched. Omitting the 9 gives earned runs per inning, which is a different number.

• Using the wrong point value in expected-value calculations. A 3-point shot is worth 3 points, not 2; a free throw is worth 1 point, not 2. The point value must match the shot type.

• Assuming the 45° angle is always optimal. The 45° angle maximizes horizontal range on level ground, but it is not always the optimal angle for a specific target (e.g., a basketball free throw, where a steeper angle is better). The objective determines the optimal angle.

• Forgetting the speed-squared dependence. The range is proportional to v², so doubling the speed quadruples the range. Linear extrapolation (doubling the speed doubles the range) is wrong.

• Using the single-elimination formula for a round-robin. The single-elimination formula is n − 1; the round-robin formula is n(n − 1)/2. Mixing them up gives a wrong game count.

• Forgetting to double for a double round-robin. A double round-robin has twice the games of a single round-robin. The factor of 2 is easy to forget.

• Miscomputing the number of rounds. The number of rounds is ⌈log₂(n)⌉, not n/2 or log₂(n) rounded down. For non-power-of-2 fields, the ceiling is required.

• Confusing Elo expected score with win probability in draw-allowed games. The expected score E_A is the expected fraction of points (1 for a win, 0.5 for a draw, 0 for a loss), not the win probability. In a draw-allowed game, the win probability is lower than the expected score.

• Using the wrong K-factor in Elo. The K-factor controls the learning rate, and different sports use different values (chess often uses 16–32; some online systems use larger values). Using the wrong K gives wrong rating updates.

• Assuming Elo ratings are absolute. Elo ratings are relative only the difference matters, not the absolute values. A 200-point difference is the same whether the ratings are 1600/1400 or 2000/1800.

Every one of these errors disappears if the rate formulas are applied with the correct denominators, the projectile objective is kept clear (maximum range vs. specific target), and the tournament and Elo formulas are used with their full structure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Sports statistics use ratios, weighted averages, and expected value to guide tactical decisions. Batting average is hits/at-bats; OBP includes walks and hit-by-pitch; TS% weights field goals and free throws.

• Expected value is the strategic core of modern sports: a 3-point shot at 36% (EV = 1.08) beats a 2-point shot at 50% (EV = 1.00), which is why modern basketball emphasizes 3-point shooting.

• Weighted averages are required when combining rates with different denominators. The overall batting average is total hits divided by total at-bats, not the simple average of the per-period averages.

• Projectile motion: R = (v² × sin(2θ))/g. Maximum horizontal range on level ground occurs at θ = 45° (since sin(90°) = 1). The range is proportional to v², so doubling the speed quadruples the range.

• The 45° angle is not always optimal for a specific target like a basketball hoop, a steeper entry angle (45°–52°) gives a larger effective target and a higher probability of success.

• A single-elimination tournament with n teams always requires n − 1 games, because each game eliminates one team and n − 1 teams must be eliminated.

• A single round-robin tournament with n teams requires n(n − 1)/2 games (the edge count of K_n). A double round-robin doubles this to n(n − 1).

• The number of rounds in a single-elimination tournament is ⌈log₂(n)⌉, the ceiling of the base-2 logarithm of the number of teams.

• Elo ratings update team strength dynamically: E_A = 1/(1 + 10^((R_B − R_A)/400)), and R_A' = R_A + K × (S_A − E_A). A 400-point difference corresponds to a 10:1 expected win ratio; a 200-point difference corresponds to about 3:1.

• Elo is a probabilistic model of strength, and the expected score E_A is the probability that A wins (ignoring draws). The rating update is surprise-weighted: upsets cause large changes, expected results cause small changes.

• Sports analytics applies these tools across baseball (sabermetrics), basketball (3-point revolution), track and field (launch angles), tournament design (single-elimination vs. round-robin), and competitive gaming (Elo ratings).

• The mathematics of sports is the mathematics of decision-making under uncertainty: expected value, probability, geometry, and combinatorics are the tools, and the decisions they inform are the strategy.

• The same ratio that defines a player's career (batting average) can be used to evaluate a contract; the same expected-value calculation that compares shots can be used to design an offense; the same combinatorics that counts games can be used to schedule a league.
`,
  examples: [
    "Expected value: Shooting 38% from three-point range yields 3 × 0.38 = 1.14 points per shot, beating 52% from two-point range (1.04 pts).",
    "A single-elimination tournament with 32 teams takes 32 - 1 = 31 games (and 5 rounds, since 2^5 = 32).",
    "A 12-team single round-robin tournament requires 12(11) / 2 = 66 games.",
    "A marathon runner finishing 42.195 km in 2 hours 30 minutes (2.5 hr) averages 42.195 / 2.5 = 16.88 km/hr.",
    "In baseball, a .285 batting average means 285 hits per 1,000 at-bats.",
    "A player with 42 hits in 140 at-bats has a .300 average; adding 3 hits in 10 at-bats keeps the average at .300 (45/150).",
    "A player with 120 hits, 50 walks, 5 hit-by-pitch, 400 at-bats, and 10 sacrifice flies has an OBP of 175/465 ≈ .376.",
    "A basketball player scoring 25 points on 8 field goal attempts and 10 free throw attempts has a TS% of 25/[2×(8+4.4)] ≈ 100.8%.",
    "A 38% 3-point shooter has an EV of 3 × 0.38 = 1.14 points per shot; a 52% 2-point shooter has an EV of 2 × 0.52 = 1.04.",
    "A player with a .280 average in 300 at-bats and a .320 average in 200 at-bats has an overall average of (84+64)/500 = .296.",
    "A pitcher with 45 earned runs in 180 innings has an ERA of (45×9)/180 = 2.25.",
    "A ball launched at 20 m/s at 45° has a maximum range of 20²/9.8 ≈ 40.8 meters.",
    "A ball launched at 20 m/s at 30° has a range of (400×sin 60°)/9.8 ≈ 35.3 meters, the same as at 60°.",
    "A ball needing to travel 50 meters at 45° must be launched at √(50×9.8) ≈ 22.1 m/s.",
    "The distance from home plate to second base on a 90-foot diamond is 90√2 ≈ 127.3 feet.",
    "A single-elimination tournament with 64 teams requires 63 games and 6 rounds (log₂ 64 = 6).",
    "A 12-team round-robin requires 12×11/2 = 66 games; a 10-team double round-robin requires 2×45 = 90 games.",
    "The English Premier League (20 teams, double round-robin) plays 2×(20×19/2) = 380 games per season.",
    "A single-elimination tournament with 48 teams requires 47 games and 6 rounds (with byes in the first round).",
    "Player A (1600) vs. player B (1400): E_A = 1/(1+10^(−0.5)) ≈ 0.760, so A is expected to score about 0.76.",
    "If A (1600) loses to B (1400) with K=32, A's new rating is 1600 + 32×(0−0.760) ≈ 1576.",
    "If A (1600) beats B (1400) with K=32, A's new rating is 1600 + 32×(1−0.760) ≈ 1608.",
    "Player A (1800) vs. player B (1600): A wins about 76% of the time.",
    "A Moneyball-style comparison: a .280/.360 player is more valuable than a .300/.330 player by OBP, despite the lower batting average.",
    "A team taking 30 2-pointers at 50% and 20 3-pointers at 36% has an expected 51.6 points, versus 50 for 50 2-pointers at 50%.",
    "The 3-point revolution is driven by EV: a 36% 3-point shooter (1.08 pts/shot) beats a 50% 2-point shooter (1.00 pts/shot).",
  ],
};

export default topic;