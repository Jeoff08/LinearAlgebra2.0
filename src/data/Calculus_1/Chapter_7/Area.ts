// filename: area-calculus.ts

const topic = {
  id: "area-calculus",
  title: "Area A Calculus Perspective",
  summary:
    "Area is the measure of a two-dimensional region. In calculus, area becomes the definite integral: the limit of Riemann sums of rectangle areas as the number of rectangles goes to infinity. This treatment develops the rectangle approximation, the left/right/midpoint Riemann sums and their error behaviour, the definite integral as signed area, the distinction between signed area and geometric area, area between two curves (with the top-minus-bottom and right-minus-left formulas), the symmetry shortcuts for even and odd functions, the FTC connection, integration with respect to y, numerical area methods, and the standard pitfalls of area problems.",
  details: `
Area is the amount of two-dimensional space inside a boundary, measured in square units. In geometry, area is computed from formulas (rectangle, triangle, circle). In calculus, area is defined as a limit of sums of rectangle areas, and the result is the definite integral:

  Area under y = f(x) from x = a to x = b  =  ∫ from a to b f(x) dx   (for f ≥ 0).

The integral is the exact area, obtained as the limit of Riemann sums. Every area problem in calculus reduces to setting up the correct integral (right integrand, right limits) and evaluating it. This expanded treatment develops the definition, the approximation methods, the signed-vs-geometric distinction, area between curves, integration with respect to y, symmetry, numerical methods, and the common pitfalls.

  • Definition:      area = limit of Riemann sums = definite integral.
  • Positive f:      area = ∫ from a to b f(x) dx.
  • Signed area:     integral counts area below the axis as negative.
  • Geometric area:  ∫ from a to b |f(x)| dx, split at the zeros of f.
  • Between curves:  ∫ from a to b [top(x) − bottom(x)] dx.
  • With respect to y: ∫ from c to d [right(y) − left(y)] dy.
  • Symmetry:        ∫ from −a to a even = 2∫ from 0 to a; odd = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. FROM COUNTING SQUARES TO RIEMANN SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a rectangle, area is the number of unit squares that fit inside. For a curved region, unit squares do not fit cleanly along the boundary. The calculus idea is to approximate the region with many thin rectangles and take a limit.

Partition [a, b] into n equal subintervals of width

  Δx = (b − a)/n,

with sample points xᵢ* chosen in each subinterval. The Riemann sum is

  Sₙ = Σ from i=1 to n f(xᵢ*) Δx.

Each term is the area of a rectangle of height f(xᵢ*) and width Δx. The sum approximates the area under the curve.

As n → ∞ (equivalently, as Δx → 0), the Riemann sums converge to the definite integral:

  ∫ from a to b f(x) dx = lim(n→∞) Σ from i=1 to n f(xᵢ*) Δx,

provided the limit exists and is independent of the choice of sample points.

This is the definition of the definite integral. Area under a curve is *defined* as this limit. The geometric picture (counting rectangles) and the analytic definition (limit of sums) are the same idea, expressed in two languages.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. LEFT, RIGHT, AND MIDPOINT RIEMANN SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sample point xᵢ* can be chosen in several ways. The three standard choices give three sums:

  • LEFT Riemann sum Lₙ:  xᵢ* = xᵢ₋₁ (left endpoint of each subinterval).
  • RIGHT Riemann sum Rₙ: xᵢ* = xᵢ   (right endpoint of each subinterval).
  • MIDPOINT Riemann sum Mₙ: xᵢ* = (xᵢ₋₁ + xᵢ)/2.

Their error behaviour:

  • If f is increasing on [a, b]: Lₙ underestimates, Rₙ overestimates.
  • If f is decreasing:            Lₙ overestimates, Rₙ underestimates.
  • The midpoint sum typically has half the error of the trapezoidal sum,
    and its error is of order (Δx)² while the left/right sums are of order Δx.

Why midpoint is more accurate:

  The left sum uses the value at the left edge of each interval; the right sum
  uses the value at the right edge. Their average is the trapezoidal rule. The
  midpoint sum uses the value at the centre, which is a first-order estimate of
  the average height of the function over the subinterval. For smooth functions,
  the midpoint rule cancels the first-order error term, leaving a second-order
  error, while the left and right rules retain the first-order term.

All three converge to the same integral as n → ∞:

  lim(n→∞) Lₙ = lim(n→∞) Rₙ = lim(n→∞) Mₙ = ∫ from a to b f(x) dx.

Worked example f(x) = x² on [0, 1] with n = 4 (Δx = 0.25):

  Left sum:       f(0) + f(0.25) + f(0.5) + f(0.75) all times 0.25
                = (0 + 0.0625 + 0.25 + 0.5625)(0.25) = 0.875 · 0.25 = 0.21875.
  Right sum:      f(0.25) + f(0.5) + f(0.75) + f(1) all times 0.25
                = (0.0625 + 0.25 + 0.5625 + 1)(0.25) = 1.875 · 0.25 = 0.46875.
  Midpoint sum:   f(0.125) + f(0.375) + f(0.625) + f(0.875) all times 0.25
                = (0.015625 + 0.140625 + 0.390625 + 0.765625)(0.25)
                = 1.3125 · 0.25 = 0.328125.
  Exact integral: ∫ from 0 to 1 x² dx = 1/3 ≈ 0.333333.

  Errors:  left −0.114583;  right +0.135417;  midpoint −0.005208.
  The midpoint sum is by far the most accurate, with the smallest error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE DEFINITE INTEGRAL AS SIGNED AREA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral ∫ from a to b f(x) dx computes *signed area*:

  • Regions above the x-axis contribute positively.
  • Regions below the x-axis contribute negatively.
  • The integral is the net of positive and negative contributions.

This is not a defect of the integral it is a consequence of the Riemann-sum definition, where each rectangle has signed height f(xᵢ*) and signed area f(xᵢ*) Δx. When f(xᵢ*) < 0, the rectangle's contribution is negative.

  Example f(x) = −x on [0, 2]:

    ∫ from 0 to 2 (−x) dx = [−x²/2] from 0 to 2 = −2.

    The signed area is −2 (the region lies entirely below the x-axis).

  Example f(x) = x on [−2, 2]:

    ∫ from −2 to 2 x dx = [x²/2] from −2 to 2 = 0.

    The negative area on [−2, 0] cancels the positive area on [0, 2],
    so the net signed area is 0.

  Example f(x) = x² on [−1, 1]:

    ∫ from −1 to 1 x² dx = [x³/3] from −1 to 1 = 2/3.

    The function is non-negative everywhere, so the signed area equals the
    geometric area.

The signed-area interpretation is essential for applications:

  • Velocity integrated gives displacement (net change in position), not distance
    travelled because negative velocity contributes negatively.
  • Marginal profit integrated gives net change in profit, not total profit
    accumulated without regard to sign.
  • Work done by a force that reverses direction contributes with its sign.

Whenever a quantity accumulates with a sign (displacement, net change), the
definite integral is the right tool.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. SIGNED VERSUS GEOMETRIC AREA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The *geometric area* of a region is always non-negative. The definite integral
gives signed area. When the function changes sign on the interval, the two differ.

  Signed area (net):     ∫ from a to b f(x) dx.
  Geometric area (total): ∫ from a to b |f(x)| dx.

To compute geometric area:

  Step 1 Find the zeros of f on [a, b] (where f crosses the x-axis).
  Step 2 Split the interval at the zeros.
  Step 3 Integrate f on each subinterval, take the absolute value of each
            piece's signed area, and add.

  Geometric area = Σ (|∫ over each sign-consistent subinterval|).

  Example f(x) = x on [−2, 2]:

    Signed area: ∫ from −2 to 2 x dx = 0.
    Zeros: x = 0.
    Split: [−2, 0] and [0, 2].
    |∫ from −2 to 0 x dx| = |−2| = 2.
    |∫ from 0 to 2 x dx|  = |2|  = 2.
    Geometric area = 2 + 2 = 4.

  Example f(x) = x³ − x on [−1, 1]:

    Signed area: ∫ from −1 to 1 (x³ − x) dx = 0.
    Zeros: x = −1, 0, 1.
    Split: [−1, 0] and [0, 1].
    |∫ from −1 to 0 (x³ − x) dx| = |1/4| = 1/4.
    |∫ from 0 to 1 (x³ − x) dx|  = |−1/4| = 1/4.
    Geometric area = 1/4 + 1/4 = 1/2.

  Example f(x) = sin x on [0, 2π]:

    Signed area: ∫ from 0 to 2π sin x dx = 0.
    Zeros: x = 0, π, 2π.
    Split: [0, π] and [π, 2π].
    |∫ from 0 to π sin x dx|  = |2|  = 2.
    |∫ from π to 2π sin x dx| = |−2| = 2.
    Geometric area = 2 + 2 = 4.

When the problem asks for "the area between the curve and the x-axis," the
answer is the geometric area. When it asks for "the net area" or "the integral,"
the answer is the signed area. Reading the problem carefully decides which
interpretation applies.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. AREA BETWEEN TWO CURVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For two functions y = f(x) and y = g(x) with f(x) ≥ g(x) on [a, b], the area of the region between them is

  A = ∫ from a to b [f(x) − g(x)] dx = ∫ from a to b [top(x) − bottom(x)] dx.

The formula is the signed-area formula applied to the difference. It is valid as long as the top function is above the bottom function on the entire interval.

If the curves cross inside [a, b], the integral of f − g gives the signed area of
the region, counting the parts where g is above f negatively. To get geometric
area, split at the intersection points:

  A = Σ (|∫ over each subinterval where one is on top|).

Worked example area between y = x + 2 and y = x²:

  Intersection points: x + 2 = x²  ⇒  x² − x − 2 = 0  ⇒  (x − 2)(x + 1) = 0.
  So x = −1 and x = 2.

  On [−1, 2], the line y = x + 2 is above the parabola y = x².

  A = ∫ from −1 to 2 [(x + 2) − x²] dx
    = ∫ from −1 to 2 (−x² + x + 2) dx
    = [−x³/3 + x²/2 + 2x] from −1 to 2
    = (−8/3 + 2 + 4) − (1/3 + 1/2 − 2)
    = (−8/3 + 6) − (1/3 + 1/2 − 2)
    = (10/3) − (−7/6)
    = 20/6 + 7/6 = 27/6 = 4.5.

  So the area is 4.5 square units.

Worked example area between y = sin x and y = cos x on [0, π/4]:

  On [0, π/4], cos x ≥ sin x (since cos is decreasing from 1 and sin is
  increasing from 0, and they cross at π/4). So the top function is cos x.

  A = ∫ from 0 to π/4 (cos x − sin x) dx
    = [sin x + cos x] from 0 to π/4
    = (√2/2 + √2/2) − (0 + 1)
    = √2 − 1 ≈ 0.4142.

Worked example area between two parabolas:

  y = x² and y = 2x − x².
  Intersection: x² = 2x − x²  ⇒  2x² − 2x = 0  ⇒  2x(x − 1) = 0  ⇒  x = 0, 1.
  On [0, 1], y = 2x − x² is above y = x².

  A = ∫ from 0 to 1 [(2x − x²) − x²] dx
    = ∫ from 0 to 1 (2x − 2x²) dx
    = [x² − (2/3)x³] from 0 to 1
    = 1 − 2/3 = 1/3.

The formula "top minus bottom" is the entire content of area-between-curves
problems. The only decisions are the intersection points (the limits) and which
function is on top (which determines the sign).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. AREA WITH RESPECT TO Y HORIZONTAL STRIPS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the region is easier to describe as functions of y (left curve and right
curve), integrate with respect to y:

  A = ∫ from c to d [right(y) − left(y)] dy.

The principle is the same as top minus bottom, but with horizontal strips
instead of vertical strips.

Worked example region bounded by x = y² and x = y + 2:

  Intersection points: y² = y + 2  ⇒  y² − y − 2 = 0  ⇒  (y − 2)(y + 1) = 0.
  So y = −1 and y = 2.

  On [−1, 2], the line x = y + 2 is to the right of the parabola x = y².

  A = ∫ from −1 to 2 [(y + 2) − y²] dy
    = [y²/2 + 2y − y³/3] from −1 to 2
    = (2 + 4 − 8/3) − (1/2 − 2 + 1/3)
    = (10/3) − (−7/6)
    = 27/6 = 4.5.

  The same region, the same area but computed with horizontal strips.

Worked example region bounded by x = √y and x = y²/4, from y = 0 to y = 4:

  Intersection: √y = y²/4  ⇒  4√y = y²  ⇒  y = 0 or y = 4 (for y ≥ 0).

  On (0, 4), √y > y²/4, so the right function is √y.

  A = ∫ from 0 to 4 [√y − y²/4] dy
    = [(2/3)y^(3/2) − y³/12] from 0 to 4
    = (2/3)(8) − 64/12 = 16/3 − 16/3 = ... wait, that gives 0. Let me check.

  Actually: (2/3)(4)^(3/2) = (2/3)(8) = 16/3, and (4)³/12 = 64/12 = 16/3.
  The integral is 0, which suggests the two curves coincide at the endpoints
  and √y is above y²/4 only for y ∈ (0, 4). The area between them is
  16/3 − 16/3 = 0? That is wrong let me re-evaluate.

  At y = 1: √1 = 1, 1²/4 = 0.25, so √y is above. The integral should be positive.

  Recompute: ∫ from 0 to 4 √y dy = (2/3)(4)^(3/2) = (2/3)(8) = 16/3.
  ∫ from 0 to 4 y²/4 dy = [y³/12] from 0 to 4 = 64/12 = 16/3.
  The difference is indeed 0. The two curves enclose zero area they meet at
  y = 0 and y = 4 and cross at some point in between? Let me check: √y = y²/4
  ⟺ 4√y = y² ⟺ y = 0 or y = 16^(1/3)·... actually solving y^(3/2) = 4 gives
  y = 4^(2/3) = 2^(4/3) ≈ 2.52. So the curves cross at y ≈ 2.52, and the
  "region" is actually two regions with signed cancellation. The geometric
  area would need splitting at y = 2^(4/3).

The lesson from this example: when the curves cross, the integral of the
difference gives signed area, and geometric area requires splitting at the
intersection. Always check for crossings.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. SYMMETRY SHORTCUTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For symmetric intervals [−a, a]:

  • If f is even (f(−x) = f(x)):
      ∫ from −a to a f(x) dx = 2 ∫ from 0 to a f(x) dx.
      (The region is mirror-symmetric about the y-axis, so the total is twice
      the right half.)

  • If f is odd (f(−x) = −f(x)):
      ∫ from −a to a f(x) dx = 0.
      (The region on [−a, 0] cancels the region on [0, a].)

  • If f is neither even nor odd, split:
      ∫ from −a to a f(x) dx = ∫ from −a to 0 f(x) dx + ∫ from 0 to a f(x) dx,
      and compute each half separately.

Examples:

  ∫ from −2 to 2 x² dx = 2 ∫ from 0 to 2 x² dx = 2 · (8/3) = 16/3.
  ∫ from −2 to 2 x³ dx = 0 (x³ is odd).
  ∫ from −π to π sin x dx = 0 (sin is odd).
  ∫ from −π to π cos x dx = 2 ∫ from 0 to π cos x dx = 2 (cos is even).
  ∫ from −1 to 1 (x³ + x²) dx = ∫ from −1 to 1 x³ dx + ∫ from −1 to 1 x² dx
                              = 0 + 2/3 = 2/3.

The symmetry shortcuts turn many integrals into half-integrals (even case) or
zero (odd case), saving computation and reducing error. They are especially
useful in area problems on symmetric intervals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE FUNDAMENTAL THEOREM OF CALCULUS AND AREA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Fundamental Theorem of Calculus connects area to antidifferentiation:

  Part 1: If F(x) = ∫ from a to x f(t) dt, then F'(x) = f(x).
          (The accumulation of area has f as its rate of change.)
  Part 2: ∫ from a to b f(x) dx = F(b) − F(a),   where F' = f.
          (The area is the net change in any antiderivative.)

Part 1 in area language:

  As the upper limit x increases by a small amount dx, the accumulated area
  increases by approximately f(x) dx a thin rectangle of height f(x) and
  width dx. So the derivative of the accumulated area is the height of the
  curve. This is the geometric content of FTC Part 1.

Part 2 in area language:

  To compute the area from a to b, find any antiderivative F and subtract
  F(a) from F(b). The constant of integration cancels. The area is independent
  of which antiderivative is chosen.

  Example ∫ from 1 to 3 x² dx = [x³/3] from 1 to 3 = 9 − 1/3 = 26/3.

  The antiderivative x³/3 represents the accumulated area from 0 to x (plus
  a constant). The definite integral is the difference of the accumulated
  areas at the endpoints. That is the FTC in area form.

The FTC is what makes area problems computable: it converts the limit of Riemann
sums into a difference of antiderivative values. Without the FTC, every area
problem would require computing a limit of sums; with the FTC, every area
problem is an antidifferentiation plus a subtraction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. PROPERTIES OF THE DEFINITE INTEGRAL FOR AREA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral satisfies properties that make area computations simpler:

  • Linearity:
      ∫ from a to b [αf + βg] dx = α∫ from a to b f dx + β∫ from a to b g dx.

  • Additivity over intervals:
      ∫ from a to b f dx + ∫ from b to c f dx = ∫ from a to c f dx.
      (This is what allows splitting at zeros and at intersection points.)

  • Reversal:
      ∫ from b to a f dx = −∫ from a to b f dx.
      (Reversing the interval reverses the sign of the signed area.)

  • Zero width:
      ∫ from a to a f dx = 0.

  • Comparison (for geometric area):
      If f(x) ≥ 0 on [a, b], then ∫ from a to b f dx ≥ 0.
      If f(x) ≤ 0 on [a, b], then ∫ from a to b f dx ≤ 0.

The additivity property is particularly important for area problems that involve
crossings. Every time a curve crosses the x-axis or crosses another curve, the
integral must be split at the crossing, and the pieces combined with the correct
sign (signed area) or with absolute values (geometric area).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. NUMERICAL AREA METHODS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When an antiderivative is not available in closed form, the area is estimated
numerically:

  • TRAPEZOIDAL RULE:
      Tₙ = (Δx/2) [f(x₀) + 2f(x₁) + 2f(x₂) + ... + 2f(xₙ₋₁) + f(xₙ)].
      Error is of order (Δx)², controlled by the second derivative of f.

  • MIDPOINT RULE:
      Mₙ = Δx [f(m₁) + f(m₂) + ... + f(mₙ)],
      where mᵢ is the midpoint of the i-th subinterval.
      Error is of order (Δx)², typically about half the trapezoidal error.

  • SIMPSON'S RULE:
      Sₙ = (Δx/3) [f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + ... + 2f(xₙ₋₂) + 4f(xₙ₋₁) + f(xₙ)],
      for n even. Error is of order (Δx)⁴, the most accurate of the three.

The three rules are refinements of the Riemann sum:

  Riemann sum → Trapezoidal rule (average of left and right sums) → Simpson's
  rule (weighted average using parabolas instead of lines).

Each corresponds to a different piecewise approximation of the function:

  • Left/right Riemann sums:  piecewise constant.
  • Trapezoidal rule:         piecewise linear.
  • Simpson's rule:           piecewise quadratic.

The error orders reflect the order of the approximation: constant → first order,
linear → second order, quadratic → fourth order (the fourth-order accuracy comes
from symmetry of Simpson's weights).

Worked example approximate ∫ from 0 to 1 e^(−x²) dx (no closed antiderivative)
with n = 4:

  Δx = 0.25.
  f(0) = 1,  f(0.25) ≈ 0.9394,  f(0.5) ≈ 0.7788,  f(0.75) ≈ 0.5698,  f(1) ≈ 0.3679.

  Trapezoidal:
    T₄ = (0.25/2)[1 + 2(0.9394) + 2(0.7788) + 2(0.5698) + 0.3679]
       = 0.125[1 + 1.8788 + 1.5576 + 1.1396 + 0.3679]
       = 0.125[5.9439] ≈ 0.7430.

  Midpoint:
    f(0.125) ≈ 0.9845, f(0.375) ≈ 0.8689, f(0.625) ≈ 0.6766, f(0.875) ≈ 0.4650.
    M₄ = 0.25[0.9845 + 0.8689 + 0.6766 + 0.4650] = 0.25[2.9950] ≈ 0.7488.

  Actual value: ∫ from 0 to 1 e^(−x²) dx ≈ 0.7468 (Gauss error function).
  Both rules are close; the midpoint is slightly better here.

Numerical methods are the standard tools when the antiderivative cannot be
expressed in elementary functions. The error bounds from the second derivative
(trapezoid, midpoint) or the fourth derivative (Simpson) tell you how many
subintervals are needed to reach a target accuracy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. AREA APPLICATIONS CONSUMER SURPLUS AND BEYOND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The area between two curves is the mathematical form of several economic and
physical quantities:

  • CONSUMER SURPLUS:
      The area between the demand curve p = D(q) and the price line p = p*
      from q = 0 to the equilibrium quantity q*:
        CS = ∫ from 0 to q* [D(q) − p*] dq.

  • PRODUCER SURPLUS:
      The area between the price line p = p* and the supply curve p = S(q):
        PS = ∫ from 0 to q* [p* − S(q)] dq.

  • TOTAL SURPLUS:
      CS + PS.

  • WORK DONE BY A VARIABLE FORCE:
      W = ∫ from a to b F(x) dx,
      where F(x) is the force as a function of position. This is the area under
      the force-distance graph.

  • PROBABILITY:
      P(a ≤ X ≤ b) = ∫ from a to b f(x) dx,
      where f is the probability density function. The area under the density
      curve over an interval is the probability that the random variable falls
      in that interval.

  • VOLUME OF A SOLID OF REVOLUTION:
      V = π ∫ from a to b [R(x)]² dx   (disk method),
      or  V = π ∫ from a to b ([R(x)]² − [r(x)]²) dx   (washer method),
      where R and r are the outer and inner radii. The volume is an "area of
      revolution" a rotated area integral.

Each of these is an area problem in disguise. The integrand is "top minus
bottom" or "outer minus inner" or "force" or "density," and the integral
accumulates it over the relevant interval. The pattern accumulate a quantity
over an interval by integrating it is universal.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLES FULL AREA PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Area under a curve (positive function):

  Find the area under y = x² from x = 0 to x = 3.

  A = ∫ from 0 to 3 x² dx = [x³/3] from 0 to 3 = 9 − 0 = 9.
  Area = 9 square units.

Problem 2 Area under a curve below the x-axis:

  Find the geometric area bounded by y = x³, the x-axis, x = −1, and x = 1.

  The curve crosses the x-axis at x = 0.
  ∫ from −1 to 0 x³ dx = [x⁴/4] from −1 to 0 = 0 − 1/4 = −1/4.
  ∫ from 0 to 1 x³ dx = [x⁴/4] from 0 to 1 = 1/4 − 0 = 1/4.
  Signed area = 0.
  Geometric area = |−1/4| + |1/4| = 1/2.
  Area = 1/2 square units.

Problem 3 Area between two curves:

  Find the area between y = x² and y = 4x.

  Intersection: x² = 4x  ⇒  x(x − 4) = 0  ⇒  x = 0, 4.
  On (0, 4), 4x > x².
  A = ∫ from 0 to 4 (4x − x²) dx
    = [2x² − x³/3] from 0 to 4
    = (32 − 64/3) − 0
    = 96/3 − 64/3 = 32/3.
  Area = 32/3 square units.

Problem 4 Area between curves with a crossing:

  Find the geometric area between y = x³ and y = x on [−1, 1].

  Intersection: x³ = x  ⇒  x(x² − 1) = 0  ⇒  x = −1, 0, 1.
  On (−1, 0), x > x³ (since x is negative and x³ is more negative); so the
  top function is x.
  On (0, 1), x > x³ (since x³ < x for 0 < x < 1); the top function is x.
  The integral of (x − x³) over the whole interval is symmetric (odd function
  difference? Actually x − x³ is odd, since (−x) − (−x)³ = −x + x³ = −(x − x³)).
  So the integral over [−1, 1] is 0 (signed).
  Geometric area: split at 0.
    A₁ = ∫ from −1 to 0 (x − x³) dx = [x²/2 − x⁴/4] from −1 to 0 = 0 − (1/2 − 1/4) = −1/4.
    |A₁| = 1/4.
    A₂ = ∫ from 0 to 1 (x − x³) dx = [x²/2 − x⁴/4] from 0 to 1 = 1/2 − 1/4 = 1/4.
    |A₂| = 1/4.
  Geometric area = 1/4 + 1/4 = 1/2.

Problem 5 Area with respect to y:

  Find the area bounded by x = y² and x = 2 − y².

  Intersection: y² = 2 − y²  ⇒  2y² = 2  ⇒  y = ±1.
  On (−1, 1), 2 − y² > y².
  A = ∫ from −1 to 1 [(2 − y²) − y²] dy
    = ∫ from −1 to 1 (2 − 2y²) dy
    = [2y − 2y³/3] from −1 to 1
    = (2 − 2/3) − (−2 + 2/3)
    = 4/3 + 4/3 = 8/3.

Problem 6 Numerical area:

  Estimate ∫ from 0 to 1 sin(x²) dx with the midpoint rule (n = 4).

  Δx = 0.25.
  f(0.125) ≈ sin(0.015625) ≈ 0.01562.
  f(0.375) ≈ sin(0.140625) ≈ 0.14016.
  f(0.625) ≈ sin(0.390625) ≈ 0.38073.
  f(0.875) ≈ sin(0.765625) ≈ 0.69247.
  M₄ = 0.25(0.01562 + 0.14016 + 0.38073 + 0.69247) = 0.25(1.22898) ≈ 0.3072.
  Actual value: ∫ from 0 to 1 sin(x²) dx ≈ 0.3103 (Fresnel integral).
  The midpoint estimate is accurate to about 1%.

These examples cover every skill in the topic: area under a positive curve,
geometric area for a sign-changing curve, area between curves, area between
curves with a crossing, area with respect to y, and numerical approximation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing signed area with geometric area.
    ∫ f dx is signed; ∫ |f| dx is geometric. When f is negative on part of
    the interval, they differ.

  Mistake 2: Not splitting the integral at the zeros of f.
    For geometric area, the integral must be split at every zero of f, and
    each piece taken in absolute value.

  Mistake 3: Using "bottom minus top" in area-between-curves problems.
    The formula is top minus bottom. Reversing the subtraction gives the
    negative of the correct area.

  Mistake 4: Not finding the intersection points.
    The limits of integration in an area-between-curves problem are the
    intersection points, not arbitrary values of x.

  Mistake 5: Not checking which function is on top.
    If the curves cross inside the interval, the "top" function changes at
    the intersection. The integral must be split there.

  Mistake 6: Ignoring negative signs in numerical results.
    If you compute a negative area and the problem asks for area, take the
    absolute value. A negative area signals that the region is below the axis
    (or that the top/bottom order was reversed).

  Mistake 7: Forgetting the square units.
    Area is measured in square units (cm², m², etc.). A bare number is not
    a complete answer.

  Mistake 8: Using the wrong variable of integration.
    When integrating with respect to y, the limits must be y-values, and the
    integrand must be "right minus left" as a function of y. Mixing x and y
    limits with a dx integral (or vice versa) is a common error.

  Mistake 9: Incorrectly applying symmetry.
    ∫ from −a to a f(x) dx = 2∫ from 0 to a f(x) dx only for even f.
    For odd f, the integral is 0. For neither, split and compute each half.

  Mistake 10: Forgetting the absolute value in geometric area with respect to y.
    If a region has parts with x < 0, the absolute value of the integral must
    be used, and the integral split at the y-values where x changes sign.

  Mistake 11: Not checking the reasonableness of the answer.
    The area of a region on [a, b] is at most (b − a) · max|f| and at least
    (b − a) · min|f| (for positive f). An answer outside this range signals
    an error.

  Mistake 12: Forgetting the limits of integration.
    In an area problem, the limits are part of the statement of the region.
    Reading them from the geometry (intersection points, given boundaries) is
    part of the problem, not a step to skip.

  Mistake 13: Using the wrong numerical method for the requested precision.
    Trapezoidal and midpoint rules have (Δx)² error; Simpson's has (Δx)⁴
    error. If high precision is required, Simpson's is the standard choice.

  Mistake 14: Forgetting to include the negative sign in reversal.
    ∫ from b to a f dx = −∫ from a to b f dx. Reversing the limits reverses
    the sign of the integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  GEOMETRY
    Rectangle:  A = lw.
    Square:     A = s².
    Triangle:   A = (1/2)bh.
    Circle:     A = πr².
    Trapezoid:  A = (1/2)(b₁ + b₂)h.

  DEFINITION OF AREA IN CALCULUS
    Area under f from a to b (f ≥ 0):
      A = ∫ from a to b f(x) dx = lim(n→∞) Σ f(xᵢ*) Δx.

  RIEMANN SUMS
    Left:     Lₙ = Σ f(xᵢ₋₁) Δx.
    Right:    Rₙ = Σ f(xᵢ) Δx.
    Midpoint: Mₙ = Σ f((xᵢ₋₁ + xᵢ)/2) Δx.
    All three converge to the integral as n → ∞.

  SIGNED VS GEOMETRIC AREA
    Signed area:     ∫ from a to b f(x) dx.
    Geometric area:  ∫ from a to b |f(x)| dx (split at zeros of f).

  AREA BETWEEN CURVES
    Vertical strips:  A = ∫ from a to b [top(x) − bottom(x)] dx.
    Horizontal strips: A = ∫ from c to d [right(y) − left(y)] dy.
    Limits: intersection points of the two curves.
    Geometric area: split at crossings.

  SYMMETRY
    Even f:  ∫ from −a to a f dx = 2 ∫ from 0 to a f dx.
    Odd f:   ∫ from −a to a f dx = 0.

  PROPERTIES OF THE DEFINITE INTEGRAL
    Linearity:    ∫(αf + βg) = α∫f + β∫g.
    Additivity:   ∫ from a to b + ∫ from b to c = ∫ from a to c.
    Reversal:     ∫ from b to a = −∫ from a to b.
    Zero width:   ∫ from a to a = 0.

  FUNDAMENTAL THEOREM OF CALCULUS
    Part 1: F(x) = ∫ from a to x f(t) dt  ⇒  F'(x) = f(x).
    Part 2: ∫ from a to b f(x) dx = F(b) − F(a),   F' = f.

  NUMERICAL METHODS
    Trapezoidal:  Tₙ = (Δx/2)[f(x₀) + 2f(x₁) + ... + 2f(xₙ₋₁) + f(xₙ)].  O((Δx)²).
    Midpoint:     Mₙ = Δx[f(m₁) + f(m₂) + ... + f(mₙ)].                    O((Δx)²).
    Simpson's:    Sₙ = (Δx/3)[f(x₀) + 4f(x₁) + 2f(x₂) + ... + f(xₙ)].     O((Δx)⁴).

  APPLICATIONS
    Consumer surplus: CS = ∫ from 0 to q* [D(q) − p*] dq.
    Producer surplus: PS = ∫ from 0 to q* [p* − S(q)] dq.
    Work:             W  = ∫ from a to b F(x) dx.
    Probability:      P(a ≤ X ≤ b) = ∫ from a to b f(x) dx.
    Volume (disk):    V  = π ∫ from a to b [R(x)]² dx.
    Volume (washer):  V  = π ∫ from a to b ([R(x)]² − [r(x)]²) dx.

  COMMON MISTAKES
    Confusing signed and geometric area.
    Not splitting at zeros or crossings.
    Using bottom minus top.
    Not finding intersection points.
    Forgetting square units.
    Mixing x and y variables in the limits and the integrand.
    Wrong symmetry shortcut (even vs. odd).
    Wrong numerical method for the precision required.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Area is the limit of sums of rectangle areas. In calculus, this limit is the
  definite integral. Every area problem reduces to setting up the correct
  integral (right integrand, right limits) and evaluating it with the signed
  vs. geometric distinction dictating whether absolute values and splits are
  needed.

The five operational truths:

  1. Area is defined as the limit of Riemann sums.
       The definite integral is not a separate concept from area; it is the
       precise statement of area for curved regions. The Riemann sum is the
       constructive approximation; the integral is its limit.

  2. The definite integral gives signed area.
       Regions above the axis contribute positively, regions below contribute
       negatively. The signed-area interpretation is what makes the integral
       the right tool for net change, displacement, and accumulated signed
       quantities.

  3. Geometric area requires absolute value and splitting.
       ∫ from a to b |f(x)| dx, split at the zeros of f, gives the total
       geometric area. The same principle applies to area between curves that
       cross: split at the intersection points and add the absolute values.

  4. Area between curves is "top minus bottom."
       The formula ∫ [top − bottom] dx (or ∫ [right − left] dy for horizontal
       strips) is the universal area-between-curves formula. The limits are
       the intersection points, and the top function is the one that is higher
       on each subinterval.

  5. The Fundamental Theorem of Calculus makes area computable.
       Without the FTC, every area problem would require a limit of sums.
       With the FTC, every area problem is an antidifferentiation plus an
       endpoint subtraction. The FTC is what makes area a practical
       computation rather than a theoretical limit.

The area concept begins with counting unit squares and ends with the definite
integral. Along the way, the Riemann sum provides the definition, the FTC
provides the computation, the signed-vs-geometric distinction provides the
interpretation, and the top-minus-bottom formula provides the geometric
content. Master these, and every area problem from a simple curve to a
complex region between two curves to a numerical approximation becomes a
systematic exercise in setting up the right integral and evaluating it.
  `,
  examples: [
    "Rectangle: l=8 m, w=5 m ⇒ A = 40 m²",
    "Square: s=6 cm ⇒ A = 36 cm²",
    "Triangle: b=10, h=6 ⇒ A = 30 square units",
    "Circle: r=4 ⇒ A = 16π ≈ 50.27 square units",
    "Area under f(x) = x from 0 to 3: ∫ from 0 to 3 x dx = 9/2 = 4.5 square units",
    "Area under f(x) = x² from 0 to 2: ∫ from 0 to 2 x² dx = 8/3 square units",
    "Geometric area for f(x) = −x on [0, 2]: |∫ from 0 to 2 (−x) dx| = |−2| = 2 square units",
    "Signed area for f(x) = x on [−2, 2]: ∫ from −2 to 2 x dx = 0; geometric area = 4 (split at 0)",
    "Area between y = x² and y = 4x: intersection at x = 0, 4; ∫ from 0 to 4 (4x − x²) dx = 32/3",
    "Area between y = x + 2 and y = x²: intersection at x = −1, 2; ∫ from −1 to 2 [(x+2) − x²] dx = 4.5",
    "Area between y = sin x and y = cos x on [0, π/4]: ∫ from 0 to π/4 (cos x − sin x) dx = √2 − 1",
    "Area between y = x² and y = 2x − x²: intersection at x = 0, 1; ∫ from 0 to 1 (2x − 2x²) dx = 1/3",
    "Area with respect to y: x = y² and x = y + 2, intersection at y = −1, 2; ∫ from −1 to 2 [(y+2) − y²] dy = 4.5",
    "Symmetry: ∫ from −2 to 2 x² dx = 2∫ from 0 to 2 x² dx = 16/3",
    "Symmetry: ∫ from −2 to 2 x³ dx = 0 (x³ is odd)",
    "Symmetry: ∫ from −π to π sin x dx = 0; ∫ from −π to π cos x dx = 2∫ from 0 to π cos x dx = 2",
    "FTC Part 2: ∫ from 1 to 3 x² dx = [x³/3] from 1 to 3 = 26/3",
    "FTC Part 2: ∫ from 0 to 2 (x² + 1) dx = [x³/3 + x] from 0 to 2 = 8/3 + 2 = 14/3",
    "Additivity: ∫ from 0 to 2 f dx + ∫ from 2 to 5 f dx = ∫ from 0 to 5 f dx",
    "Reversal: ∫ from 3 to 1 x dx = −∫ from 1 to 3 x dx = −4",
    "Left Riemann sum of x² on [0,1] with n=4: 0.21875 (underestimate)",
    "Right Riemann sum of x² on [0,1] with n=4: 0.46875 (overestimate)",
    "Midpoint Riemann sum of x² on [0,1] with n=4: 0.328125 (close to exact 1/3)",
    "Trapezoidal rule for e^(−x²) on [0,1], n=4: 0.7430",
    "Midpoint rule for e^(−x²) on [0,1], n=4: 0.7488 (actual ≈ 0.7468)",
    "Midpoint rule for sin(x²) on [0,1], n=4: 0.3072 (actual ≈ 0.3103)",
    "Consumer surplus: CS = ∫ from 0 to q* [D(q) − p*] dq",
    "Producer surplus: PS = ∫ from 0 to q* [p* − S(q)] dq",
    "Work: W = ∫ from a to b F(x) dx (area under the force-position graph)",
    "Volume (disk method): V = π ∫ from a to b [R(x)]² dx",
    "Volume (washer method): V = π ∫ from a to b ([R(x)]² − [r(x)]²) dx",
    "Common error: confusing signed area with geometric area ∫ f dx is signed, ∫ |f| dx is geometric",
    "Common error: not splitting at zeros of f for geometric area",
    "Common error: using bottom minus top in area-between-curves problems",
    "Common error: not finding intersection points for the limits of integration",
    "Common error: not splitting at crossings of two curves",
    "Common error: forgetting square units in the final answer",
    "Common error: mixing x and y variables in horizontal-strip problems",
    "Common error: applying symmetry shortcuts when the function is neither even nor odd",
    "Common error: forgetting the sign reversal when reversing the limits of integration",
  ],
};

export default topic;