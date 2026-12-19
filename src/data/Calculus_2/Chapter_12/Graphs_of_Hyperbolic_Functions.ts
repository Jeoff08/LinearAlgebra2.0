// filename: graphs-of-hyperbolic-functions-calculus.ts

const topic = {
  id: "graphs-of-hyperbolic-functions-calculus",
  title: "Graphs of Hyperbolic Functions A Calculus Perspective",
  summary:
    "The graphs of sinh, cosh, tanh, coth, sech, and csch encode the calculus of the hyperbolic functions: sinh and cosh are each other's derivatives and satisfy y'' = y, giving exponential growth and the catenary; tanh is bounded between y = ±1 with horizontal asymptotes; coth, sech, and csch have asymptotes from the zeros of sinh and cosh; the graphs display odd/even symmetry, concavity, monotonicity, and the limits at infinity that underpin the hyperbolic substitutions and the inverse hyperbolic functions. This treatment develops each graph's calculus profile, the derivative-and-second-derivative reading of every curve, the asymptote classification, the inverse hyperbolic graphs, the catenary and relativistic applications, and the standard pitfalls.",
  details: `
The graphs of the hyperbolic functions are the geometric face of the hyperbolic calculus. Unlike the trigonometric functions, the hyperbolic functions are not periodic they are built from e^x and e^−x, so their graphs describe exponential growth, exponential decay, and the interplay between the two. The six graphs are the standard test cases for reading derivatives, concavity, asymptotes, monotonicity, and limits at infinity, and they are the visual key to the hyperbolic substitutions, the inverse hyperbolic functions, the catenary, and the y'' = y differential equation.

  • sinh x:   odd, increasing, range ℝ, passes (0, 0), derivative cosh x.
  • cosh x:   even, minimum (0, 1), range [1, ∞), derivative sinh x.
  • tanh x:   odd, increasing, range (−1, 1), horizontal asymptotes y = ±1, derivative sech² x ≥ 0.
  • coth x:   odd, decreasing on each branch, vertical asymptote x = 0, horizontal y = ±1.
  • sech x:   even, maximum (0, 1), range (0, 1], horizontal asymptote y = 0, derivative −sech x tanh x.
  • csch x:   odd, vertical asymptote x = 0, horizontal y = 0, derivative −csch x coth x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE GRAPH AS A CALCULUS OBJECT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A graph of a hyperbolic function is not merely a picture it is a compact encoding of f, f', and f'' simultaneously:

  • THE HEIGHT of the graph at x gives f(x).
  • THE SLOPE of the tangent line at x gives f'(x).
  • THE CURVATURE (concavity) of the graph at x gives the sign of f''(x).
  • THE BEHAVIOR AT ±∞ gives the horizontal asymptotes (limits at infinity).
  • THE VERTICAL BREAKS give the vertical asymptotes (infinite limits).
  • THE SYMMETRY (about the y-axis or the origin) gives parity.

Every property of a hyperbolic function is therefore readable from its graph, and every feature of the graph is computable from the derivatives. This is the general principle of calculus: the graph is the visual form of the function, and its features are the visual form of the derivatives.

  The reading of a graph:

    Increasing         ⇔  f' > 0.
    Decreasing         ⇔  f' < 0.
    Local minimum      ⇔  f' = 0 with f' changing − to +.
    Local maximum      ⇔  f' = 0 with f' changing + to −.
    Concave up         ⇔  f'' > 0.
    Concave down       ⇔  f'' < 0.
    Inflection point   ⇔  f'' changes sign.
    Horizontal asymptote y = L  ⇔  lim(x→±∞) f(x) = L.
    Vertical asymptote x = a    ⇔  lim(x→a) f(x) = ±∞.
    Odd function       ⇔  f(−x) = −f(x)  (symmetric about the origin).
    Even function      ⇔  f(−x) = f(x)   (symmetric about the y-axis).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE GRAPH OF sinh x ODD, INCREASING, EXPONENTIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition:  sinh x = (e^x − e^−x)/2.

Graph shape:  an S-shaped curve passing through the origin, qualitatively like x³ near the origin but growing exponentially as x moves away from 0. It is unbounded in both directions.

Sample values:

  x        −2      −1      0      1      2
  sinh x  −3.627  −1.175   0     1.175  3.627

Calculus profile:

  • Domain:    (−∞, ∞).
  • Range:     (−∞, ∞).
  • Symmetry:  odd sinh(−x) = −sinh x.  The graph is symmetric about the origin.
  • Intercept: (0, 0).
  • Derivative:  f'(x) = cosh x > 0 for all x.  The function is strictly increasing on ℝ.
  • Second derivative:  f''(x) = sinh x.  The sign of sinh x is negative for x < 0 and positive for x > 0.
    Concave down on (−∞, 0), concave up on (0, ∞).
  • Inflection point:  (0, 0), where f'' changes sign.
  • Critical points:  none f'(x) = cosh x ≥ 1 > 0 everywhere.
  • Asymptotes:  none.  But the *rate of growth* is exponential:
      sinh x ~ e^x / 2  as x → ∞,   sinh x ~ −e^−x / 2  as x → −∞.
  • End behavior:  sinh x → ∞ as x → ∞;  sinh x → −∞ as x → −∞.

The graph is the hyperbolic analogue of the sine's "rise and fall," but without the return sinh grows without bound in both directions. The absence of critical points follows from cosh x ≥ 1 > 0, which is the visual statement that the graph has no horizontal tangents.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE GRAPH OF cosh x EVEN, MINIMUM AT (0, 1), THE CATENARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition:  cosh x = (e^x + e^−x)/2.

Graph shape:  a smooth U-shaped curve with a minimum at (0, 1). It is qualitatively like a parabola near the origin but grows exponentially as x moves away from 0. In physics, the graph is the shape of an ideal hanging cable the **catenary**.

Sample values:

  x        −2      −1      0      1      2
  cosh x   3.762   1.543   1     1.543  3.762

Calculus profile:

  • Domain:    (−∞, ∞).
  • Range:     [1, ∞).  The minimum value is 1 (at x = 0).
  • Symmetry:  even cosh(−x) = cosh x.  The graph is symmetric about the y-axis.
  • Intercept: (0, 1).
  • Derivative:  f'(x) = sinh x.  Since sinh x < 0 for x < 0 and sinh x > 0 for x > 0:
      cosh is decreasing on (−∞, 0), increasing on (0, ∞).
  • Critical point:  x = 0 with f'(0) = 0 the minimum.
  • Second derivative:  f''(x) = cosh x > 0 for all x.  The function is concave up on ℝ.
  • Inflection points:  none f'' never changes sign.
  • Asymptotes:  none.  But:
      cosh x ~ e^x / 2  as x → ∞,   cosh x ~ e^−x / 2  as x → −∞.
  • End behavior:  cosh x → ∞ as x → ±∞.

The graph is the hyperbolic analogue of the cosine's "oscillate up and down," but without the oscillation cosh grows without bound on both sides. The minimum at (0, 1) and the even symmetry are the visual statements that cosh is symmetric about the y-axis and bounded below by 1.

The catenary:  a uniform flexible cable hanging between two supports forms the graph y = a cosh(x/a) a scaled, shifted cosh. The Gateway Arch in St. Louis is an inverted catenary (a negative cosh). This is the physical reason the cosh graph is so important: it is the equilibrium shape of a hanging cable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE GRAPH OF tanh x BOUNDED, S-SHAPED, ASYMPTOTES y = ±1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition:  tanh x = sinh x / cosh x = (e^x − e^−x)/(e^x + e^−x).

Graph shape:  an S-shaped curve passing through the origin, bounded between y = −1 and y = 1. The graph approaches the horizontal asymptotes y = 1 and y = −1 but never reaches them.

Sample values:

  x        −2       −1       0      1       2
  tanh x  −0.964   −0.762   0     0.762   0.964

Calculus profile:

  • Domain:    (−∞, ∞).
  • Range:     (−1, 1).  The function never equals ±1.
  • Symmetry:  odd tanh(−x) = −tanh x.  Symmetric about the origin.
  • Intercept: (0, 0).
  • Derivative:  f'(x) = sech² x > 0 for all x.  Strictly increasing on ℝ.
  • Second derivative:  f''(x) = −2 sech² x tanh x.  The sign of f'' is the negative of the sign of tanh x:
      for x > 0: f'' < 0 (concave down).
      for x < 0: f'' > 0 (concave up).
  • Inflection point:  (0, 0), where f'' changes sign.
  • Critical points:  none f'(x) = sech² x ≥ 0 and equals 0 only in the limit x → ±∞.
  • Horizontal asymptotes:  y = 1 (as x → ∞) and y = −1 (as x → −∞).
  • Vertical asymptotes:  none.
  • End behavior:  tanh x → 1 as x → ∞;  tanh x → −1 as x → −∞.

The bounded range is the defining feature of tanh: it is the only hyperbolic function whose range is a finite interval. This is why tanh appears in models of saturation tanh x is the "saturation function" that increases linearly near 0 and levels off to ±1 at large |x|.

The rapidity connection:  in special relativity, the rapidity φ is defined by tanh φ = v/c. The graph of tanh maps the real line (rapidity) to the interval (−1, 1) (velocity as a fraction of the speed of light). This is the geometric reason tanh is the natural velocity parameter: it linearises the Lorentz transformation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE GRAPH OF coth x TWO BRANCHES, VERTICAL ASYMPTOTE x = 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition:  coth x = cosh x / sinh x.

The denominator sinh x vanishes at x = 0, so the function is undefined at 0. The graph has two separate branches one on (−∞, 0) and one on (0, ∞).

Sample values:

  x          −2       −1        1        2
  coth x   −1.037   −1.313    1.313    1.037

Calculus profile:

  • Domain:    (−∞, 0) ∪ (0, ∞).  Undefined at x = 0.
  • Range:     (−∞, −1) ∪ (1, ∞).  Never takes values in [−1, 1].
  • Symmetry:  odd coth(−x) = −coth x.  Symmetric about the origin.
  • Derivative:  f'(x) = −csch² x < 0 for all x ≠ 0.  Decreasing on each branch.
  • Second derivative:  f''(x) = 2 csch² x coth x.  Sign equals sign of coth x:
      for x > 0: f'' > 0 (concave up).
      for x < 0: f'' < 0 (concave down).
  • Inflection points:  none (the sign change of f'' occurs at x = 0, where the
    function is undefined).
  • Critical points:  none f'(x) = −csch² x is never zero.
  • Vertical asymptote:  x = 0.  As x → 0⁺, coth x → ∞;  as x → 0⁻, coth x → −∞.
  • Horizontal asymptotes:  y = 1 (as x → ∞) and y = −1 (as x → −∞).
  • End behavior:  coth x → 1 as x → ∞;  coth x → −1 as x → −∞.

The vertical asymptote at x = 0 is an infinite discontinuity of the second kind. The two branches are the visual statement that coth is undefined at 0 and diverges to opposite infinities on the two sides the standard "opposite-sign infinite limits" pattern.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE GRAPH OF sech x BELL-SHAPED, MAXIMUM AT (0, 1)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition:  sech x = 1 / cosh x.

Graph shape:  a smooth bell-shaped hill centered at x = 0, with maximum value 1 at (0, 1), decaying to 0 on both sides. It is qualitatively like a Gaussian (the bell curve of statistics), but with a different decay rate (exponential in |x|, not quadratic).

Sample values:

  x          −2       −1       0      1       2
  sech x   0.266    0.648    1     0.648   0.266

Calculus profile:

  • Domain:    (−∞, ∞).
  • Range:     (0, 1].  Maximum 1 at x = 0. Never equals 0.
  • Symmetry:  even sech(−x) = sech x.  Symmetric about the y-axis.
  • Intercept: (0, 1).
  • Derivative:  f'(x) = −sech x tanh x.  The sign of f' is the negative of the sign of tanh x:
      for x > 0: f' < 0 (decreasing).
      for x < 0: f' > 0 (increasing).
  • Critical point:  x = 0 with f'(0) = 0 the maximum.
  • Second derivative:  f''(x) = sech x (sech² x − tanh² x) = sech x (1 − 2 tanh² x) the sign
    changes at tanh x = ±1/√2, i.e., at x = ±artanh(1/√2) ≈ ±0.881.  So there are
    two inflection points, symmetric about the y-axis.
  • Horizontal asymptote:  y = 0 (as x → ±∞).  sech x → 0 from above on both sides.
  • End behavior:  sech x → 0 as x → ±∞.

The bell shape is the combination of: (a) the even symmetry, (b) the unique maximum at (0, 1), (c) the horizontal asymptote y = 0, and (d) the two inflection points where the concavity changes. The sech graph is the classic "soliton shape" in mathematical physics the profile of a solitary wave.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE GRAPH OF csch x TWO BRANCHES, VERTICAL ASYMPTOTE x = 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition:  csch x = 1 / sinh x.

The denominator sinh x vanishes at x = 0, so the function is undefined at 0. The graph has two separate branches one on (−∞, 0) and one on (0, ∞) mirror images of each other through the origin.

Sample values:

  x          −2       −1        1        2
  csch x   −0.276   −0.851    0.851    0.276

Calculus profile:

  • Domain:    (−∞, 0) ∪ (0, ∞).  Undefined at x = 0.
  • Range:     (−∞, 0) ∪ (0, ∞).  Never equals 0.
  • Symmetry:  odd csch(−x) = −csch x.  Symmetric about the origin.
  • Derivative:  f'(x) = −csch x coth x.  On (0, ∞): csch > 0 and coth > 0, so f' < 0
    decreasing.  On (−∞, 0): csch < 0 and coth < 0, so f' < 0 decreasing.
    So the function is decreasing on each branch.
  • Critical points:  none f' never zero.
  • Vertical asymptote:  x = 0.  As x → 0⁺, csch x → ∞;  as x → 0⁻, csch x → −∞.
  • Horizontal asymptote:  y = 0 (as x → ±∞).
  • End behavior:  csch x → 0 as x → ±∞.

The two branches mirror each other about the origin. The vertical asymptote at x = 0 and the horizontal asymptote y = 0 are the visual statements that csch has a singularity at 0 and decays to 0 at infinity. The sign of the branches positive for x > 0, negative for x < 0 is the visual statement of the odd symmetry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE COMPLETE COMPARISON TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FUNCTION   SHAPE           DOMAIN         RANGE              SYMMETRY      ASYMPTOTES             MONOTONICITY
  ────────   ─────────────   ────────────   ────────────────   ──────────    ────────────────────   ────────────────
  sinh x     S-shaped        ℝ              ℝ                  odd           none                   increasing
  cosh x     U-shaped        ℝ              [1, ∞)             even          none                   min at (0, 1)
  tanh x     bounded S       ℝ              (−1, 1)            odd           y = ±1                 increasing
  coth x     two branches    ℝ \ {0}        (−∞,−1)∪(1,∞)      odd           x = 0, y = ±1          decreasing on each
  sech x     bell-shaped     ℝ              (0, 1]             even          y = 0                  max at (0, 1)
  csch x     two branches    ℝ \ {0}        ℝ \ {0}            odd           x = 0, y = 0           decreasing on each

The table is the compact summary of the six graphs. Each row combines the shape, the domain/range, the symmetry, the asymptotes, and the monotonicity the complete calculus profile of the function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. READING THE DERIVATIVES FROM THE GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative of each hyperbolic function is a *different* hyperbolic function, and the graph of the derivative is the graph of the slope of the original:

  Original graph     Slope (derivative) graph     Reading
  ────────────────   ─────────────────────────    ──────────────────────────────────────
  sinh x             cosh x                       sinh is increasing everywhere; slope
                                                  ranges from 1 (at 0) to ∞ (as x → ±∞).
  cosh x             sinh x                       cosh decreases on (−∞, 0), increases on
                                                  (0, ∞); slope 0 at the minimum (0, 1).
  tanh x             sech² x                      tanh is increasing everywhere; slope is
                                                  positive but tends to 0 at ±∞.
  coth x             −csch² x                     coth is decreasing on each branch; slope
                                                  is negative and blows up at x = 0.
  sech x             −sech x tanh x               sech increases on (−∞, 0), decreases on
                                                  (0, ∞); slope 0 at the maximum (0, 1).
  csch x             −csch x coth x               csch is decreasing on each branch; slope
                                                  is negative and blows up at x = 0.

The visual reading:

  • If the graph is increasing, the derivative is positive (the slope function is above the axis).
  • If the graph is decreasing, the derivative is negative.
  • Where the graph has a horizontal tangent, the derivative is zero.
  • Where the graph has a vertical asymptote, the derivative blows up.

The sinh–cosh pair is the cleanest example: each function is the derivative of the other, so each graph is the slope graph of the other. This is the visual form of the identity (sinh x)' = cosh x and (cosh x)' = sinh x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. READING THE SECOND DERIVATIVES CONCAVITY AND INFLECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The second derivative gives the concavity of the graph:

  sinh x:     f'' = sinh x.
              Concave down for x < 0, concave up for x > 0.
              Inflection at (0, 0) where sinh x changes sign.

  cosh x:     f'' = cosh x > 0 everywhere.
              Concave up on all of ℝ.
              No inflection point.

  tanh x:     f'' = −2 sech² x tanh x.
              Sign of f'' = −sign of tanh x.
              Concave up for x < 0, concave down for x > 0.
              Inflection at (0, 0).

  coth x:     f'' = 2 csch² x coth x.
              Sign of f'' = sign of coth x.
              Concave down for x < 0, concave up for x > 0.
              No inflection (the sign change would be at x = 0, where the
              function is undefined).

  sech x:     f'' = sech x (1 − 2 tanh² x).
              Sign changes at tanh² x = 1/2, i.e., at x = ±artanh(1/√2) ≈ ±0.881.
              Concave up near x = 0, concave down for |x| > 0.881.
              Two inflection points, symmetric about the y-axis.

  csch x:     f'' = csch x (csch² x + coth² x) = csch x (1 + 2 csch² x) (using
              coth² = 1 + csch²).
              Sign of f'' = sign of csch x.
              Concave down for x < 0, concave up for x > 0.
              No inflection (sign change would be at x = 0, where f is undefined).

The concavity reads directly from the shapes:

  • cosh is always concave up (a "cup" shape).
  • sinh is concave down on the left, concave up on the right the S-curve.
  • tanh is concave up on the left, concave down on the right the S-curve that
    flips the sinh pattern (because tanh has a minus sign in its second derivative).
  • sech is concave up near the peak and concave down far from the peak the
    bell curve.
  • coth and csch have no inflection because the concavity "would" flip at 0,
    but the function does not exist there.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. ASYMPTOTES THE LIMITS AT INFINITY AND AT ZERO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The asymptotes of the hyperbolic graphs encode the limits at infinity and the vertical limits at 0:

  HORIZONTAL ASYMPTOTES (limits at infinity):

    tanh x → 1 as x → ∞,   tanh x → −1 as x → −∞.
    coth x → 1 as x → ∞,   coth x → −1 as x → −∞.
    sech x → 0 as x → ±∞.
    csch x → 0 as x → ±∞.

    sinh x → ∞ as x → ∞,   sinh x → −∞ as x → −∞.  (No horizontal asymptote.)
    cosh x → ∞ as x → ±∞.                        (No horizontal asymptote.)

  VERTICAL ASYMPTOTES (infinite limits at 0):

    coth x → ∞ as x → 0⁺,   coth x → −∞ as x → 0⁻.  (Vertical asymptote x = 0.)
    csch x → ∞ as x → 0⁺,   csch x → −∞ as x → 0⁻.  (Vertical asymptote x = 0.)

    sinh x → 0 as x → 0 (continuous, no asymptote).
    cosh x → 1 as x → 0 (continuous, no asymptote).
    tanh x → 0 as x → 0 (continuous, no asymptote).
    sech x → 1 as x → 0 (continuous, no asymptote).

The asymptote structure is the geometric statement of the limits:

  • tanh and coth have the same horizontal asymptotes (y = ±1) because tanh x =
    sinh x/cosh x and coth x = cosh x/sinh x are reciprocals of each other
    (and their limits at infinity are reciprocals: 1 and −1 are self-reciprocal
    in this sense).
  • sech and csch have the same horizontal asymptote (y = 0) because they are
    1/cosh x and 1/sinh x respectively, and both cosh and sinh grow without
    bound as x → ±∞.
  • coth and csch have the vertical asymptote x = 0 because they both have
    sinh x in the denominator, and sinh 0 = 0.

The asymptotes are therefore determined by the zeros of the denominators:

  sinh x = 0  at x = 0  ⇒  coth and csch have the vertical asymptote x = 0.
  cosh x = 0  nowhere on ℝ  ⇒  sech and tanh have no vertical asymptote.

The horizontal asymptotes are determined by the growth rates of e^x and e^−x:

  sinh x ~ e^x/2,  cosh x ~ e^x/2 as x → ∞  ⇒  tanh x → 1,  coth x → 1 as x → ∞.
  sinh x ~ −e^−x/2,  cosh x ~ e^−x/2 as x → −∞  ⇒  tanh x → −1,  coth x → −1 as x → −∞.
  1/cosh x ~ 2e^−x → 0 as x → ±∞  ⇒  sech x → 0.
  1/sinh x ~ 2e^−x (or −2e^x) → 0 as x → ±∞  ⇒  csch x → 0.

The asymptote analysis is therefore the combination of (a) the zeros of the denominators and (b) the exponential growth/decay at ±∞. This is the same analysis that appears in every rational-like function with exponential components.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. SYMMETRY ODD FUNCTIONS AND EVEN FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The hyperbolic functions split into two parity classes:

  ODD (symmetric about the origin):  sinh x,  tanh x,  coth x,  csch x.
    f(−x) = −f(x).
    The graph of an odd function is invariant under a 180° rotation about the origin.

  EVEN (symmetric about the y-axis):  cosh x,  sech x.
    f(−x) = f(x).
    The graph of an even function is the mirror image of its right half.

Consequences for the calculus:

  • The derivative of an odd function is even:
      (sinh x)' = cosh x (even).
      (tanh x)' = sech² x (even).
      (coth x)' = −csch² x (even).
      (csch x)' = −csch x coth x (even: csch odd × coth odd = even).
  • The derivative of an even function is odd:
      (cosh x)' = sinh x (odd).
      (sech x)' = −sech x tanh x (odd: sech even × tanh odd = odd).

The parity of the hyperbolic functions is the same as the parity of the corresponding trigonometric functions:

  sin, tan, cot, csc: odd.  cos, sec: even.
  sinh, tanh, coth, csch: odd.  cosh, sech: even.

This is not a coincidence: the parity is determined by the structure of the definitions (the e^x ± e^−x form). The "odd" combinations (e^x − e^−x) give odd functions; the "even" combinations (e^x + e^−x) give even functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE INVERSE HYPERBOLIC GRAPHS THE REFLECTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each hyperbolic function has an inverse on its monotone branch. The inverse hyperbolic graphs are the reflections of the corresponding hyperbolic graphs across the line y = x. They are the same shape rotated 90° and reflected, with the domain and range interchanged.

  sinh⁻¹ x:  domain ℝ,  range ℝ.  Odd.  Shape: like sinh x, rotated.
    (sinh⁻¹ x)' = 1/√(x² + 1).
    (sinh⁻¹ x)'' = −x/(x² + 1)^(3/2).
    Concave down for x > 0, concave up for x < 0, inflection at (0, 0).

  cosh⁻¹ x:  domain [1, ∞),  range [0, ∞).  Not even or odd (restricted branch).
    (cosh⁻¹ x)' = 1/√(x² − 1).
    (cosh⁻¹ x)'' = −x/(x² − 1)^(3/2).
    Concave down on (1, ∞).  Vertical tangent at (1, 0).

  tanh⁻¹ x:  domain (−1, 1),  range ℝ.  Odd.
    (tanh⁻¹ x)' = 1/(1 − x²).
    (tanh⁻¹ x)'' = 2x/(1 − x²)².
    Concave up for x > 0, concave down for x < 0, inflection at (0, 0).
    Vertical asymptotes at x = ±1.

  coth⁻¹ x:  domain (−∞, −1) ∪ (1, ∞),  range ℝ \ {0}.  Odd.
    (coth⁻¹ x)' = 1/(1 − x²) (negative on the branch).
    (coth⁻¹ x)'' = 2x/(1 − x²)².
    Horizontal asymptote y = 0, vertical asymptote x = ±1.

  sech⁻¹ x:  domain (0, 1],  range [0, ∞).
    (sech⁻¹ x)' = −1/(x√(1 − x²)).
    (sech⁻¹ x)'' = (1 + x²)/(x² (1 − x²)^(3/2)) > 0.
    Concave up on (0, 1).  Vertical tangent at (1, 0).  Vertical asymptote at x = 0.

  csch⁻¹ x:  domain (−∞, 0) ∪ (0, ∞),  range (−∞, 0) ∪ (0, ∞).  Odd.
    (csch⁻¹ x)' = −1/(|x|√(1 + x²)).
    Concave down for x > 0, concave up for x < 0.  Horizontal asymptote y = 0,
    vertical asymptote x = 0.

The inverse hyperbolic graphs are the visual form of the inverse hyperbolic functions and their derivatives. They are used in the hyperbolic substitution for integrals (arcsinh and arccosh appear as the antiderivatives of 1/√(x² + 1) and 1/√(x² − 1)).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE CATENARY AND RELATIVISTIC APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CATENARY the shape of a hanging cable:

  A uniform flexible cable hanging between two supports forms the graph
  y = a cosh(x/a), where a is a constant determined by the tension and the
  linear density. The graph is the cosh curve scaled horizontally by a and
  vertically by a.

  Properties of the catenary:
    • Minimum at (0, a).
    • Even symmetry (symmetric about the y-axis).
    • Rises exponentially as |x| → ∞.
    • The slope at any point is sinh(x/a).
    • The arc length from 0 to x is a sinh(x/a).

  The Gateway Arch in St. Louis (Missouri) is an inverted catenary: the curve
  y = −a cosh(x/a) + b, chosen by its designer Eero Saarinen to give a
  structurally optimal shape.

  The catenary is the solution of the differential equation y'' = (1/a²) y
  with the boundary conditions y(0) = a and y'(0) = 0. This is the y'' = y
  equation of the hyperbolic functions, rescaled.

SPECIAL RELATIVITY rapidity and the Lorentz transformation:

  The rapidity φ of a boost with velocity v is defined by:
    tanh φ = v/c,
    cosh φ = γ = 1/√(1 − v²/c²)   (the Lorentz factor),
    sinh φ = γ v/c.

  The Lorentz transformation from frame (ct, x) to frame (ct', x') is a
  hyperbolic rotation in the (ct, x) plane:
    ct' = ct cosh φ − x sinh φ,
    x'  = −ct sinh φ + x cosh φ.

  This is the hyperbolic analogue of a rotation (which uses cos θ and sin θ).
  The transformation is a "rotation by rapidity φ" in Minkowski spacetime,
  parametrized by the hyperbolic functions with the hyperbolic identity
  cosh² φ − sinh² φ = 1.

  The rapidity is unbounded: as v → c, φ → ∞. The tanh graph maps the real
  line (rapidity) to the interval (−1, 1) (velocity as a fraction of c). This
  is why tanh is the natural velocity parameter: it linearizes the relativistic
  addition of velocities.

The catenary and the rapidity are the two most prominent physical applications
of the hyperbolic graphs. Both are consequences of the y'' = y equation and
the exponential definitions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Identify the graph:

  Which hyperbolic function has minimum value 1 at x = 0?
  Answer: cosh x.  (Even, U-shaped, minimum at (0, 1).)

Problem 2 Identify the graph:

  Which hyperbolic function has horizontal asymptotes y = 1 and y = −1?
  Answer: tanh x (and coth x).  tanh x passes through (0, 0); coth x has a
  vertical asymptote at x = 0.

Problem 3 Identify the graph:

  Which hyperbolic function has a vertical asymptote at x = 0 and a horizontal
  asymptote at y = 0, and is odd?
  Answer: csch x.  (Two branches, odd symmetry, both asymptotes.)

Problem 4 Find the derivative from the graph:

  The graph of sinh x is increasing everywhere with slope 1 at the origin.
  What is the slope at x = 1?  cosh(1) ≈ 1.543.

Problem 5 Concavity:

  On which interval is tanh x concave down?
  f''(x) = −2 sech² x tanh x < 0 when tanh x > 0, i.e., for x > 0.
  Answer: (0, ∞).

Problem 6 Inflection point:

  At what point does sinh x change concavity?
  f''(x) = sinh x changes sign at x = 0.  Inflection at (0, 0).

Problem 7 Asymptote:

  Find lim(x→∞) sech x and lim(x→−∞) sech x.
  Both limits are 0.  Horizontal asymptote y = 0.

Problem 8 Vertical asymptote:

  Find lim(x→0⁺) coth x and lim(x→0⁻) coth x.
  lim(x→0⁺) coth x = ∞,  lim(x→0⁻) coth x = −∞.  Vertical asymptote x = 0.

Problem 9 Catenary:

  The Gateway Arch (Missouri) has the shape of an inverted catenary
  y = 211.5 − 68.8 cosh(0.0100333 x) for −96.85 ≤ x ≤ 96.85 (in feet).
  At x = 0 the height is 211.5 − 68.8 = 142.7 feet (the minimum).
  At x = ±96.85 the height is 211.5 − 68.8 cosh(0.9718) ≈ 211.5 − 68.8(1.5065)
  ≈ 211.5 − 103.6 = 107.9 feet.  The height difference (142.7 − 107.9) ≈ 34.8 feet
  is the "rise" of the inverted catenary from the arch's highest point to the
  tops of the legs.

Problem 10 Rapidity:

  A particle moves at v = 0.6 c.  Find its rapidity φ and Lorentz factor γ.
  tanh φ = 0.6 ⇒ φ = arctanh(0.6) = (1/2) ln((1 + 0.6)/(1 − 0.6)) = (1/2) ln(4) = ln 2 ≈ 0.6931.
  cosh φ = γ = 1/√(1 − 0.36) = 1/√0.64 = 1/0.8 = 1.25.
  sinh φ = γ · (v/c) = 1.25 × 0.6 = 0.75.
  Check: cosh² φ − sinh² φ = 1.25² − 0.75² = 1.5625 − 0.5625 = 1. ✔

These examples cover the full pipeline: identifying graphs, reading derivatives, reading concavity, finding inflection points, computing limits for asymptotes, applying the catenary, and applying the rapidity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing sinh and cosh at the origin.
    sinh(0) = 0,  cosh(0) = 1.  sinh passes through (0, 0); cosh has minimum (0, 1).

  Mistake 2: Forgetting that cosh is bounded below.
    cosh x ≥ 1 for all x.  The range is [1, ∞), not ℝ.

  Mistake 3: Forgetting that tanh is bounded.
    tanh x ∈ (−1, 1).  The range is (−1, 1), not ℝ.

  Mistake 4: Forgetting that coth has a vertical asymptote.
    coth x is undefined at x = 0 (because sinh 0 = 0); vertical asymptote x = 0.

  Mistake 5: Forgetting that csch has a vertical asymptote.
    csch x is undefined at x = 0 (because sinh 0 = 0); vertical asymptote x = 0.

  Mistake 6: Confusing sech and csch.
    sech x = 1/cosh x defined everywhere, even, maximum at (0, 1).
    csch x = 1/sinh x undefined at 0, odd, two branches.

  Mistake 7: Mis-stating the parity of tanh.
    tanh is odd (symmetric about origin).  tanh(−x) = −tanh x.

  Mistake 8: Mis-stating the parity of sech.
    sech is even (symmetric about y-axis).  sech(−x) = sech x.

  Mistake 9: Confusing the horizontal asymptotes of tanh with coth.
    Both have y = ±1.  But tanh is defined at x = 0 (passes through origin);
    coth has a vertical asymptote at x = 0.

  Mistake 10: Forgetting the minus sign in the derivative of coth.
    (coth x)' = −csch² x.  The minus sign is essential.

  Mistake 11: Confusing the derivative of sinh with the derivative of sin.
    (sinh x)' = cosh x (no minus sign), while (sin x)' = cos x.

  Mistake 12: Confusing the derivative of cosh with the derivative of cos.
    (cosh x)' = sinh x (no minus sign), while (cos x)' = −sin x.  This is the
    single most important difference.

  Mistake 13: Forgetting the sign of the second derivative of tanh.
    f''(x) = −2 sech² x tanh x.  Concave down for x > 0, concave up for x < 0.

  Mistake 14: Forgetting the inflection points of sech.
    sech has two inflection points at x = ±artanh(1/√2) ≈ ±0.881 not just one,
    and not none.

  Mistake 15: Misidentifying the catenary's shape.
    The catenary is a cosh curve (U-shaped, upward).  The Gateway Arch is an
    *inverted* catenary (a negative cosh shifted upward).

  Mistake 16: Mis-stating the rapidity relation.
    tanh φ = v/c.  The rapidity φ is unbounded (φ → ∞ as v → c), which is why
    tanh maps ℝ to (−1, 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  sinh x:
    Graph shape:    S-shaped through (0, 0), increasing, unbounded.
    Domain / Range: ℝ / ℝ.
    Symmetry:       odd (origin).
    Derivative:     cosh x.
    Second deriv:   sinh x.  Concave down on (−∞, 0), up on (0, ∞).
    Inflection:     (0, 0).
    Asymptotes:     none.
    End behavior:   sinh x → ±∞ as x → ±∞.

  cosh x:
    Graph shape:    U-shaped, minimum at (0, 1), unbounded.
    Domain / Range: ℝ / [1, ∞).
    Symmetry:       even (y-axis).
    Derivative:     sinh x.
    Second deriv:   cosh x > 0.  Concave up everywhere.
    Inflection:     none.
    Asymptotes:     none.
    End behavior:   cosh x → ∞ as x → ±∞.
    Application:    catenary (hanging cable).

  tanh x:
    Graph shape:    bounded S-shaped through (0, 0).
    Domain / Range: ℝ / (−1, 1).
    Symmetry:       odd (origin).
    Derivative:     sech² x ≥ 0.  Increasing.
    Second deriv:   −2 sech² x tanh x.  Concave up on (−∞, 0), down on (0, ∞).
    Inflection:     (0, 0).
    Asymptotes:     y = 1 (x → ∞), y = −1 (x → −∞).
    End behavior:   tanh x → ±1 as x → ±∞.
    Application:    rapidity in special relativity (tanh φ = v/c).

  coth x:
    Graph shape:    two branches, one on (−∞, 0), one on (0, ∞).
    Domain / Range: ℝ \ {0} / (−∞, −1) ∪ (1, ∞).
    Symmetry:       odd (origin).
    Derivative:     −csch² x < 0.  Decreasing on each branch.
    Second deriv:   2 csch² x coth x.  Concave down on (−∞, 0), up on (0, ∞).
    Inflection:     none (undefined at 0).
    Asymptotes:     x = 0 (vertical), y = ±1 (horizontal).
    End behavior:   coth x → ±1 as x → ±∞.

  sech x:
    Graph shape:    bell-shaped, maximum at (0, 1), decays to 0 at ±∞.
    Domain / Range: ℝ / (0, 1].
    Symmetry:       even (y-axis).
    Derivative:     −sech x tanh x.  Increasing on (−∞, 0), decreasing on (0, ∞).
    Second deriv:   sech x (1 − 2 tanh² x).  Concave up near 0, down for
                    |x| > artanh(1/√2) ≈ 0.881.
    Inflection:     two points at x = ±artanh(1/√2) ≈ ±0.881.
    Asymptotes:     y = 0 (horizontal).
    End behavior:   sech x → 0 as x → ±∞.
    Application:    soliton shape.

  csch x:
    Graph shape:    two branches, one on (−∞, 0), one on (0, ∞).
    Domain / Range: ℝ \ {0} / ℝ \ {0}.
    Symmetry:       odd (origin).
    Derivative:     −csch x coth x.  Decreasing on each branch.
    Second deriv:   csch x (1 + 2 csch² x).  Concave down on (−∞, 0), up on (0, ∞).
    Inflection:     none (undefined at 0).
    Asymptotes:     x = 0 (vertical), y = 0 (horizontal).
    End behavior:   csch x → 0 as x → ±∞.

  SAMPLE VALUES
    sinh(1) ≈ 1.175,  sinh(2) ≈ 3.627.
    cosh(1) ≈ 1.543,  cosh(2) ≈ 3.762.
    tanh(1) ≈ 0.762,  tanh(2) ≈ 0.964.
    coth(1) ≈ 1.313,  coth(2) ≈ 1.037.
    sech(1) ≈ 0.648,  sech(2) ≈ 0.266.
    csch(1) ≈ 0.851,  csch(2) ≈ 0.276.

  APPLICATIONS
    Catenary: y = a cosh(x/a) hanging cable, Gateway Arch (inverted).
    Rapidity: tanh φ = v/c, cosh φ = γ, sinh φ = γ v/c.
    Hyperbolic geometry: parametrization of the hyperbola x² − y² = 1.

  COMMON MISTAKES
    Confusing sinh and cosh at the origin; forgetting cosh is bounded below by 1;
    forgetting tanh is bounded; forgetting the vertical asymptote of coth and csch;
    confusing sech and csch; mis-stating the parity of tanh and sech; confusing
    the horizontal asymptotes of tanh and coth; forgetting the minus sign in
    (coth x)'; confusing (sinh x)' with (sin x)' and (cosh x)' with (cos x)';
    forgetting the sign of f'' for tanh; forgetting the two inflection points of
    sech; misidentifying the catenary as U-shaped vs. inverted; mis-stating the
    rapidity relation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The graphs of the hyperbolic functions encode the full calculus of the
  hyperbolic functions: each graph is the slope graph of the next, each graph's
  concavity is the sign of the next, and each graph's asymptotes are the limits
  at infinity or at the zeros of the denominator. The hyperbolic functions are
  the exponential counterpart of the trigonometric functions, with the crucial
  sign difference (cosh)' = sinh (no minus sign).

The five operational truths:

  1. The graphs encode the derivatives.
       sinh and cosh are each other's derivatives, so each graph is the slope
       graph of the other. The sinh graph is increasing everywhere (slope cosh
       ≥ 1); the cosh graph has a minimum at (0, 1) (slope sinh = 0 there) and
       is concave up everywhere (second derivative cosh > 0).

  2. The bounded functions tanh, sech have horizontal asymptotes.
       tanh x → ±1 as x → ±∞; sech x → 0 as x → ±∞. The bounds are the visual
       statement that these functions approach finite limits at infinity, in
       contrast to sinh and cosh which grow without bound.

  3. The functions with sinh in the denominator have a vertical asymptote at x = 0.
       coth and csch are undefined at x = 0 (since sinh 0 = 0). The vertical
       asymptote at x = 0 is the visual statement of the infinite limits
       coth x → ±∞ and csch x → ±∞ as x → 0 ±.

  4. The symmetry determines the parity.
       sinh, tanh, coth, csch are odd (symmetric about the origin);
       cosh, sech are even (symmetric about the y-axis). The parity is the
       visual statement of f(−x) = ±f(x), and it explains the sign structure
       of the derivatives (odd's derivative is even, even's derivative is odd).

  5. The y'' = y equation is the catenary and the rapidity.
       sinh and cosh solve y'' = y, which is the differential equation of the
       catenary (hanging cable) and of the rapidity in special relativity
       (tanh φ = v/c). The graphs of cosh (U-shaped) and tanh (bounded S-shaped)
       are therefore the visual forms of the two most important physical
       applications of the hyperbolic functions.

The graphs of the hyperbolic functions are the visual form of the hyperbolic
calculus. They are the standard test cases for reading derivatives, concavity,
asymptotes, monotonicity, and limits at infinity, and they are the visual key
to the hyperbolic substitutions, the inverse hyperbolic functions, the catenary,
and the rapidity. Master the six graphs sinh, cosh, tanh, coth, sech, csch
with their domains, ranges, symmetries, asymptotes, derivatives, and second
derivatives, and the entire hyperbolic calculus becomes a visual exercise in
reading the six standard curves.
  `,
  examples: [
    "sinh x: S-shaped, odd, passes (0, 0), range ℝ, derivative cosh x, no asymptotes",
    "cosh x: U-shaped, even, minimum (0, 1), range [1, ∞), derivative sinh x, no asymptotes",
    "tanh x: bounded S-shaped, odd, passes (0, 0), range (−1, 1), horizontal asymptotes y = ±1, derivative sech² x ≥ 0",
    "coth x: two branches, odd, undefined at 0, range (−∞,−1)∪(1,∞), vertical asymptote x = 0, horizontal y = ±1, derivative −csch² x < 0",
    "sech x: bell-shaped, even, maximum (0, 1), range (0, 1], horizontal asymptote y = 0, derivative −sech x tanh x",
    "csch x: two branches, odd, undefined at 0, range ℝ \\ {0}, vertical asymptote x = 0, horizontal y = 0, derivative −csch x coth x",
    "Sample values: sinh(1) ≈ 1.175, cosh(1) ≈ 1.543, tanh(1) ≈ 0.762, coth(1) ≈ 1.313, sech(1) ≈ 0.648, csch(1) ≈ 0.851",
    "sinh(2) ≈ 3.627, cosh(2) ≈ 3.762, tanh(2) ≈ 0.964, coth(2) ≈ 1.037, sech(2) ≈ 0.266, csch(2) ≈ 0.276",
    "Derivative reading: sinh graph is the slope graph of cosh, and cosh is the slope graph of sinh",
    "Concavity: cosh concave up everywhere; sinh concave down on (−∞,0), up on (0,∞); inflection (0,0)",
    "Concavity: tanh concave up on (−∞,0), down on (0,∞); inflection (0,0)",
    "Concavity: sech concave up near 0, down for |x| > artanh(1/√2) ≈ 0.881; two inflection points",
    "Horizontal asymptotes: tanh x → ±1 as x → ±∞; sech x → 0 as x → ±∞; csch x → 0 as x → ±∞",
    "Vertical asymptotes: coth and csch both have x = 0 (because sinh 0 = 0)",
    "Symmetry: sinh, tanh, coth, csch odd; cosh, sech even",
    "Derivative parity: odd f ⇒ even f'; even f ⇒ odd f'",
    "cosh x ~ e^x/2 as x → ∞, ~ e^−x/2 as x → −∞",
    "sinh x ~ e^x/2 as x → ∞, ~ −e^−x/2 as x → −∞",
    "Catenary: y = a cosh(x/a) hanging cable; Gateway Arch (Missouri) is inverted catenary",
    "Catenary ODE: y'' = (1/a²) y with y(0) = a, y'(0) = 0",
    "Rapidity: tanh φ = v/c, cosh φ = γ = 1/√(1 − v²/c²), sinh φ = γ v/c",
    "Lorentz transformation as hyperbolic rotation: ct' = ct cosh φ − x sinh φ, x' = −ct sinh φ + x cosh φ",
    "Hyperbolic geometry: x = cosh t, y = sinh t parametrizes hyperbola x² − y² = 1",
    "Inverse hyperbolic graphs: reflections of sinh, cosh, tanh across y = x",
    "sinh⁻¹ x: domain ℝ, range ℝ, odd, derivative 1/√(x² + 1), inflection (0,0)",
    "cosh⁻¹ x: domain [1,∞), range [0,∞), derivative 1/√(x² − 1), concave down, vertical tangent at (1,0)",
    "tanh⁻¹ x: domain (−1,1), range ℝ, odd, derivative 1/(1 − x²), vertical asymptotes x = ±1",
    "coth⁻¹ x: domain (−∞,−1)∪(1,∞), odd, derivative 1/(1 − x²) (negative on branch)",
    "sech⁻¹ x: domain (0,1], range [0,∞), derivative −1/(x√(1 − x²)), concave up",
    "csch⁻¹ x: domain (−∞,0)∪(0,∞), odd, derivative −1/(|x|√(1 + x²))",
    "Worked example: which function has minimum value 1 at x = 0? cosh x",
    "Worked example: which function has horizontal asymptotes y = ±1? tanh x and coth x",
    "Worked example: which function has vertical asymptote x = 0 and horizontal y = 0 and is odd? csch x",
    "Worked example: slope of sinh at x = 1 is cosh(1) ≈ 1.543",
    "Worked example: tanh is concave down on (0, ∞)",
    "Worked example: lim(x→∞) sech x = 0 and lim(x→−∞) sech x = 0",
    "Worked example: lim(x→0⁺) coth x = ∞ and lim(x→0⁻) coth x = −∞",
    "Worked example: rapidity of v = 0.6c is φ = ln 2 ≈ 0.6931, γ = 1.25, sinh φ = 0.75",
    "Worked example: Gateway Arch height difference (inverted catenary) ≈ 34.8 ft",
    "Common error: confusing sinh and cosh at origin sinh(0) = 0, cosh(0) = 1",
    "Common error: forgetting cosh x ≥ 1 range [1, ∞), not ℝ",
    "Common error: forgetting tanh x ∈ (−1, 1) bounded range",
    "Common error: forgetting coth and csch have vertical asymptote at x = 0",
    "Common error: confusing sech with csch sech defined everywhere; csch undefined at 0",
    "Common error: mis-stating parity tanh is odd; sech is even",
    "Common error: confusing horizontal asymptotes of tanh and coth both y = ±1, but only coth has vertical asymptote x = 0",
    "Common error: forgetting the minus sign in (coth x)' = −csch² x",
    "Common error: confusing (sinh x)' = cosh x with (sin x)' = cos x, or (cosh x)' = sinh x with (cos x)' = −sin x",
    "Common error: forgetting the sign of f'' for tanh f'' = −2 sech² x tanh x",
    "Common error: forgetting sech has two inflection points at x = ±artanh(1/√2) ≈ ±0.881",
    "Common error: misidentifying the catenary cosh is U-shaped; Gateway Arch is inverted",
    "Common error: mis-stating rapidity tanh φ = v/c, not tan φ = v/c",
  ],
};

export default topic;