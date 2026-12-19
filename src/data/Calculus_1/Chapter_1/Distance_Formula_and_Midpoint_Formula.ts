// filename: distance-and-midpoint-calculus.ts

const topic = {
  id: "distance-and-midpoint-calculus",
  title: "Distance Formula and Midpoint Formula A Calculus Perspective",
  summary:
    "The Distance Formula (from the Pythagorean Theorem) and the Midpoint Formula (coordinate averaging), developed into their calculus roles: secant lines and average rate of change, arc length, the Midpoint Rule for numerical integration, centroids, distance in n-dimensions, and the distance interpretation of limits.",
  details: `
The Distance Formula and the Midpoint Formula are foundational tools in coordinate geometry. In a calculus course, however, they are not isolated formulas they are the seeds of some of the most important ideas in differential and integral calculus. This expanded treatment traces each formula from its geometric origin to its calculus applications.

  • Distance Formula: How far apart are two points?   d = √((x₂ - x₁)² + (y₂ - y₁)²)

  • Midpoint Formula: What point is exactly halfway?   M = ((x₁ + x₂)/2, (y₁ + y₂)/2)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DISTANCE FORMULA AND ITS PYTHAGOREAN ORIGIN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For points A(x₁, y₁) and B(x₂, y₂), the straight-line distance is:

  d = √((x₂ - x₁)² + (y₂ - y₁)²)

Derivation from the Pythagorean Theorem:
  • Draw a horizontal segment of length |x₂ - x₁| and a vertical segment of length |y₂ - y₁|.
  • These form the legs of a right triangle.
  • The segment AB is the hypotenuse d.
  • Pythagoras: (x₂ - x₁)² + (y₂ - y₁)² = d²
  • Take the non-negative square root: d = √((x₂ - x₁)² + (y₂ - y₁)²)

Calculus view: the two squared terms are the squared coordinate changes. Writing Δx = x₂ - x₁ and Δy = y₂ - y₁, the formula reads

  d = √(Δx² + Δy²)

This is the distance traveled along a straight chord between two points the geometric quantity that, when shrunk to infinitesimal scale, becomes the differential of arc length ds = √(dx² + dy²). Every arc-length integral in calculus is the continuous limit of repeated applications of this formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROPERTIES OF DISTANCE (WHY IT BEHAVES WELL IN CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Distance, as defined above, satisfies the metric axioms:

  (i)   Non-negativity:      d(A, B) ≥ 0
  (ii)  Definiteness:        d(A, B) = 0  ⇔  A = B
  (iii) Symmetry:            d(A, B) = d(B, A)
  (iv)  Triangle inequality: d(A, C) ≤ d(A, B) + d(B, C)

These are exactly the properties needed to do analysis on the plane: they define the Euclidean metric. The triangle inequality, in particular, is what makes ε–δ arguments work bounding "distance to a limit" by splitting through an intermediate point. The Distance Formula is the two-dimensional prototype of a norm, and the properties above carry over verbatim to norms in higher dimensions.

Order of points does not matter:
  (x₂ - x₁)² = (x₁ - x₂)²
so d(A, B) = d(B, A). Distance is always non-negative: d ≥ 0, with d = 0 only when the points coincide.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE DISTANCE FORMULA AS THE ENGINE OF THE SECANT LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider two points on the graph of y = f(x): P(x₁, f(x₁)) and Q(x₂, f(x₂)).

  • Horizontal change:  Δx = x₂ - x₁
  • Vertical change:    Δy = f(x₂) - f(x₁)
  • Distance PQ:        √(Δx² + Δy²)   (the Distance Formula)
  • Slope of secant PQ: Δy / Δx = (f(x₂) - f(x₁)) / (x₂ - x₁)

The slope is the average rate of change of f on [x₁, x₂]. Taking the limit as x₂ → x₁ (equivalently Δx → 0) gives the derivative:

  f'(x₁) = lim (Δx→0) [f(x₁ + Δx) - f(x₁)] / Δx

So the Distance Formula's components Δx and Δy are exactly the raw ingredients of the difference quotient. The derivative is the limiting slope of a chord whose endpoints are placed by the Distance Formula; the distance itself becomes infinitesimal, giving ds.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FROM CHORDS TO ARC LENGTH (INTEGRATION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Take a curve y = f(x) and approximate it by a chain of straight chords between sample points (xᵢ₋₁, f(xᵢ₋₁)) and (xᵢ, f(xᵢ)). Each chord's length, by the Distance Formula, is

  Δsᵢ = √( (Δxᵢ)² + (Δyᵢ)² )

The total polygonal length is Σ Δsᵢ. In the limit as the partition becomes infinitely fine (max Δxᵢ → 0), the sum becomes an integral:

  Arc length  =  ∫ from a to b √(1 + (dy/dx)²) dx

Derivation sketch: factor Δx out of the chord length,
  Δsᵢ = √(1 + (Δyᵢ/Δxᵢ)²) · Δxᵢ,
and let Δyᵢ/Δxᵢ → dy/dx in the limit. The Distance Formula applied to infinitesimals gives ds = √(dx² + dy²), which is the single most important application of the distance idea in calculus.

For parametric curves (x(t), y(t)), the same reasoning gives

  Arc length  =  ∫ from t₀ to t₁ √( (dx/dt)² + (dy/dt)² ) dt

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE MIDPOINT FORMULA AND AVERAGING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For A(x₁, y₁) and B(x₂, y₂):

  M = ( (x₁ + x₂)/2 , (y₁ + y₂)/2 )

This is the coordinate-wise arithmetic mean of the endpoints. Geometrically, M lies on segment AB and divides it into two equal halves. In one dimension, the midpoint of a and b is simply (a + b)/2 the average and the two-dimensional formula applies this average separately to each coordinate.

The midpoint is a convex combination: M = (1/2)A + (1/2)B. This is a special case of the weighted-average idea that reappears throughout calculus (centroids, centers of mass, expected values).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE MIDPOINT RULE FOR NUMERICAL INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The midpoint formula is the backbone of one of the standard numerical integration schemes. To approximate ∫ from a to b f(x) dx:

  1. Divide [a, b] into n equal subintervals of width Δx = (b - a)/n.
  2. For each subinterval [xᵢ₋₁, xᵢ], compute the midpoint
       mᵢ = (xᵢ₋₁ + xᵢ)/2.
  3. Approximate the area of that strip by a rectangle of height f(mᵢ):

  Midpoint Rule:   ∫ from a to b f(x) dx  ≈  Σ from i=1 to n  f(mᵢ) · Δx

Error analysis (calculus-level fact): if f is twice continuously differentiable, the Midpoint Rule has error

  |E_M|  ≤  (b - a) · M₂ · (Δx)² / 24,   where M₂ = max |f''(x)| on [a, b].

The Midpoint Rule typically converges as O(Δx²) one order better than the Trapezoidal Rule for the same number of intervals precisely because evaluating at the midpoint cancels the first-order error term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. DISTANCE AS THE MEANING OF A LIMIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Distance Formula is what gives the definition of a limit its meaning:

  lim (x→a) f(x) = L   ⇔   for every ε > 0 there is δ > 0 such that
                            0 < |x - a| < δ  ⇒  |f(x) - L| < ε

Here |x - a| is the one-dimensional distance on the x-axis, and |f(x) - L| is the one-dimensional distance on the y-axis. In higher dimensions, the same definition uses the distance formula: ‖(x, y) - (a, b)‖ = √((x-a)² + (y-b)²). Continuity, convergence, and differentiability are all statements about distances shrinking to zero.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. CENTROIDS AND CENTERS OF MASS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The midpoint formula generalizes directly to centroids. For n points (xᵢ, yᵢ):

  Centroid  =  ( (1/n) Σ xᵢ ,  (1/n) Σ yᵢ )

For a region bounded by curves, the centroid coordinates are

  x̄ = (1/A) ∫ x f(x) dx,     ȳ = (1/A) ∫ (1/2) f(x)² dx,

where A = ∫ f(x) dx is the area. The common thread is the same averaging principle behind the midpoint formula: a "center" is an average position. A centroid is the continuous analogue of a midpoint the integral replaces the finite sum, but the average idea is unchanged.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. DISTANCE IN n DIMENSIONS AND GENERAL NORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Distance Formula extends naturally to ℝⁿ:

  d(P, Q) = √( (x₂ - x₁)² + (y₂ - y₁)² + ... + (z₂ - z₁)² )

This Euclidean distance is the norm ‖P - Q‖. Special cases:

  • n = 1:  |x₂ - x₁|          (absolute value)
  • n = 2:  √(Δx² + Δy²)       (Distance Formula)
  • n = 3:  √(Δx² + Δy² + Δz²) (3D distance)

In multivariable calculus, the distance function is used to define open balls, neighborhoods, continuity, gradients, and level sets. The V-shaped graph of |x| (from the absolute-value topic) is the n = 1 case of distance; the cone z = √(x² + y²) is the n = 2 case.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE DISTANCE AND MIDPOINT TOGETHER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let A(1, 2) and B(5, 5).

  Distance:
    d = √((5 - 1)² + (5 - 2)²)
      = √(4² + 3²)
      = √(16 + 9)
      = √25
      = 5

  Midpoint:
    M = ( (1 + 5)/2 , (2 + 5)/2 )
      = (6/2, 7/2)
      = (3, 3.5)

  Check: d(A, M) = √((3-1)² + (3.5-2)²) = √(4 + 2.25) = √6.25 = 2.5 = d/2.
  The midpoint is exactly half the distance from each endpoint as guaranteed.

Now apply the same two points in a calculus context:
  Slope of secant through A and B:  Δy/Δx = (5 - 2)/(5 - 1) = 3/4.
  Average rate of change of y on [1, 5]:  3/4.
  The chord length is 5; as B → A, this chord becomes the tangent segment
  whose limiting slope is dy/dx at A, and whose infinitesimal length ds
  yields the arc-length element.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. SPECIAL CASES (AXIS-ALIGNED SEGMENTS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Horizontal segment (y₁ = y₂):
  d = |x₂ - x₁|,     M = ( (x₁ + x₂)/2 , y₁ )

Vertical segment (x₁ = x₂):
  d = |y₂ - y₁|,     M = ( x₁ , (y₁ + y₂)/2 )

These are the one-dimensional Distance and Midpoint Formulas. They also show why the absolute value appears naturally as the n = 1 distance, and why the Midpoint Rule in one dimension is just (a + b)/2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMPARING DISTANCE AND MIDPOINT (CALCULUS MEANING)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Distance Formula                Midpoint Formula
  ──────────────────────────────  ──────────────────────────────
  Output: a scalar (number)       Output: an ordered pair (point)
  Answers: how far apart?         Answers: where is the center?
  Basis: Pythagorean Theorem      Basis: arithmetic averaging
  Calculus uses:                  Calculus uses:
    • secant lengths / slopes        • Midpoint Rule for integrals
    • arc-length elements ds         • centroid / center-of-mass
    • ε–δ distance bounds            • Riemann sum sample points
    • limits & continuity            • symmetry and convex combinations

The two formulas work from the same coordinates but answer complementary questions: one measures magnitude of separation, the other locates the average position.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Distance:           d = √((x₂ - x₁)² + (y₂ - y₁)²)
  Midpoint:           M = ( (x₁ + x₂)/2 , (y₁ + y₂)/2 )
  Horizontal distance: |x₂ - x₁|
  Vertical distance:   |y₂ - y₁|
  Secant slope:        Δy/Δx = (y₂ - y₁)/(x₂ - x₁)
  Arc-length element:  ds = √(dx² + dy²) = √(1 + (dy/dx)²) dx
  Arc length:          L = ∫ from a to b √(1 + (f'(x))²) dx
  Midpoint Rule:       ∫ from a to b f(x) dx ≈ Δx · Σ f(mᵢ),  mᵢ = midpoint of [xᵢ₋₁, xᵢ]
  Midpoint-rule error: |E_M| ≤ (b - a) · max|f''| · (Δx)² / 24
  Centroid (points):   ( (1/n)Σxᵢ , (1/n)Σyᵢ )
  n-dimensional distance: d = √( Σ (Δxᵢ)² )
  Limit meaning:       |f(x) - L| < ε  is a distance statement

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Distance Formula:   How far apart?   →  the geometry behind derivatives, arc length, and limits.
  Midpoint Formula:   Where is center? →  the averaging behind numerical integration and centroids.

In calculus the Distance Formula becomes the arc-length element ds = √(dx² + dy²) and the difference quotient's raw material (Δx, Δy). The Midpoint Formula becomes the Midpoint Rule for numerical integration and the basis for centroids and centers of mass. Both formulas are the finite, straight-line prototypes of the continuous ideas of calculus: shrink the interval, sum the pieces, take the limit and the discrete formulas become integrals and derivatives.

  The most important ideas to remember:

    1. The Distance Formula is the Pythagorean Theorem in coordinates.
       In the infinitesimal limit it gives arc length.

    2. The Midpoint Formula is coordinate averaging.
       In the summation limit it gives the Midpoint Rule and centroids.

    3. Distance is the language of limits, continuity, and analysis:
       all of ε–δ is a statement about distances shrinking to zero.
  `,
  examples: [
    "Distance between (1,2) and (5,5): √((5-1)² + (5-2)²) = √(16+9) = 5",
    "Midpoint between (1,2) and (5,5): ((1+5)/2, (2+5)/2) = (3, 3.5)",
    "Check: d(A,M) = √((3-1)² + (3.5-2)²) = 2.5 = d/2",
    "Secant slope through (1,2) and (5,5): Δy/Δx = 3/4 = average rate of change",
    "Derivative as limit: f'(x) = lim(Δx→0) Δy/Δx the secant slope shrinks to the tangent",
    "Arc length: L = ∫ from a to b √(1 + (f'(x))²) dx, derived from ds = √(dx² + dy²)",
    "Parametric arc length: L = ∫ √((dx/dt)² + (dy/dt)²) dt",
    "Midpoint Rule: ∫ from a to b f(x) dx ≈ Δx · Σ f(mᵢ), mᵢ = (xᵢ₋₁ + xᵢ)/2",
    "Midpoint Rule error bound: |E_M| ≤ (b-a)·max|f''|·(Δx)²/24 second-order accuracy",
    "Centroid of n points: ((1/n)Σxᵢ, (1/n)Σyᵢ) the midpoint idea averaged over many points",
    "Centroid of a region: x̄ = (1/A)∫x f(x)dx, ȳ = (1/A)∫(1/2)f(x)²dx",
    "n-dimensional distance: d = √(Σ(Δxᵢ)²) Euclidean norm",
    "Limit definition uses distance: 0 < |x-a| < δ ⇒ |f(x)-L| < ε",
    "Horizontal segment (2,4)-(8,4): d = |8-2| = 6, M = (5,4)",
    "Vertical segment (3,2)-(3,8): d = |8-2| = 6, M = (3,5)",
    "Triangle inequality for distance: d(A,C) ≤ d(A,B) + d(B,C)",
  ],
};

export default topic;