// filename: TheHyperbola.ts

const topic = {
  id: "the-hyperbola",
  title: "The Hyperbola A Calculus Perspective",
  summary:
    "A conic section consisting of two branches, defined as the locus of points whose absolute difference of distances to two fixed foci is constant. This treatment develops the double-cone origin, the focus-directrix definition, the standard equations (horizontal and vertical), all key parts (center, vertices, foci, transverse axis, conjugate axis, asymptotes, latus rectum, eccentricity), the relation c² = a² + b², the derivation of the asymptotes, the reflection property, implicit differentiation (dy/dx = b²x/(a²y)), the tangent-line equation, the parametric form (a sec θ, b tan θ), the applications to navigation (LORAN/GPS), astronomy, optics, engineering, and the structural comparison with the ellipse and parabola.",
  details: `
A hyperbola is a conic section consisting of two separate branches. It is the locus of points for which the absolute difference of the distances to two fixed points the foci is constant. Equivalently, it is the curve cut from a double cone by a plane that intersects both nappes. It is the conic with eccentricity greater than 1, the conic with asymptotes, and the conic that arises naturally in any inverse-square or time-difference context (navigation, orbital mechanics, optics).

The one-sentence idea:

  |PF₁ − PF₂| = 2a the absolute difference of distances to two foci is
  constant is what defines a hyperbola and generates every one of its
  properties.

The one-formula summary:

  DEFINITION:       |PF₁ − PF₂| = 2a   (constant > 0).
  HORIZONTAL FORM:  (x − h)²/a² − (y − k)²/b² = 1.
  VERTICAL FORM:    (y − k)²/a² − (x − h)²/b² = 1.
  FOCAL RELATION:   c² = a² + b²       (contrast with ellipse: c² = a² − b²).
  ECCENTRICITY:     e = c/a > 1.
  ASYMPTOTES (horizontal):  y − k = ±(b/a)(x − h).
  ASYMPTOTES (vertical):    y − k = ±(a/b)(x − h).
  LATUS RECTUM:     2b²/a.
  PARAMETRIC:       x = h + a sec θ,  y = k + b tan θ.
  IMPLICIT DERIVATIVE:  dy/dx = (b²/a²) · (x − h)/(y − k)   [horizontal form].
  TANGENT AT (x₀, y₀):  (x₀ − h)(x − h)/a² − (y₀ − k)(y − k)/b² = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DEFINITION FOCAL DIFFERENCE CONSTANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A hyperbola is the set of all points P in the plane for which the absolute difference of the distances to two fixed points F₁ and F₂ (the foci) is a positive constant:

  |PF₁ − PF₂| = 2a,   with a > 0.

  THE TWO BRANCHES:

    The equation |PF₁ − PF₂| = 2a splits into two branches:

      • Right branch:  PF₁ − PF₂ = +2a  (distances to the nearer focus
        minus the farther focus equals 2a).
      • Left branch:   PF₁ − PF₂ = −2a  (the reverse difference).

    Each branch is a continuous curve, and the two branches are mirror
    images across the perpendicular bisector of the segment F₁F₂.

  THE CONSTANT 2a:

    The constant is denoted 2a rather than a for a reason: a = half the
    difference, which becomes the distance from the center to each vertex
    in the standard equation (§3). The letter a is the "semi-transverse
    axis" the distance from the center to a vertex.

  WHY A HYPERBOLA, NOT AN ELLIPSE:

    The ellipse is defined by the *sum* of distances being constant:
      PF₁ + PF₂ = 2a.
    The hyperbola is defined by the *difference*:
      |PF₁ − PF₂| = 2a.

    The algebraic structure differs by a sign but that sign changes the
    entire geometry: the ellipse is a closed oval, the hyperbola is two
    open branches.

  THE DEGENERATE CASE:

    If the constant equals 0 (rather than being positive), the "curve"
    collapses to the perpendicular bisector of F₁F₂ the two branches
    coincide as a single line. This is the degenerate hyperbola (a
    single straight line), analogous to a degenerate conic in the
    general theory of conics. It is excluded by requiring 2a > 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE DOUBLE-CONE ORIGIN AS A CONIC SECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A hyperbola is one of the four (nondegenerate) conic sections obtained by cutting a double cone (two cones joined apex-to-apex) with a plane.

  THE FOUR CONICS (by plane inclination):

    • Circle:     plane perpendicular to the axis of the cone.
    • Ellipse:    plane tilted but intersecting only one nappe (closes back).
    • Parabola:   plane parallel to a generator (slant side) of the cone.
    • Hyperbola:  plane steep enough to intersect *both* nappes.

  WHY THE HYPERBOLA HAS TWO BRANCHES:

    The plane cuts the upper cone in one branch and the lower cone in the
    other branch. The two branches are the cross-sections of the two
    nappes hence the "two separate branches" that distinguish the
    hyperbola from the circle, ellipse, and parabola (each of which is a
    single connected curve).

  THE ECCENTRICITY PERSPECTIVE:

    On the focus-directrix definition (eccentricity e = PF/PD, the ratio
    of the distance to the focus over the distance to the directrix):

      • e = 0:     circle.
      • 0 < e < 1: ellipse.
      • e = 1:     parabola.
      • e > 1:     hyperbola.

    The hyperbola is the "e > 1" conic the plane is "steep" relative to
    the cone.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE STANDARD FORMS HORIZONTAL AND VERTICAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two standard orientations, centered at (h, k):

  HORIZONTAL HYPERBOLA opens left and right:

    (x − h)² / a²  −  (y − k)² / b²  =  1.

    The positive term is the x-term. The branches open along the x-axis
    (through the transverse axis which is horizontal).

    Center:      (h, k).
    Vertices:    (h − a, k) and (h + a, k).
    Foci:        (h − c, k) and (h + c, k),   with c² = a² + b².
    Asymptotes:  y − k = ±(b/a)(x − h).
    Directrices: x = h ± a²/c.

  VERTICAL HYPERBOLA opens up and down:

    (y − k)² / a²  −  (x − h)² / b²  =  1.

    The positive term is the y-term. The branches open along the y-axis.

    Center:      (h, k).
    Vertices:    (h, k − a) and (h, k + a).
    Foci:        (h, k − c) and (h, k + c),   with c² = a² + b².
    Asymptotes:  y − k = ±(a/b)(x − h).
    Directrices: y = k ± a²/c.

  THE RULE FOR IDENTIFYING THE ORIENTATION:

    Look at which term is *positive*:

      x² term positive  ⇒  horizontal hyperbola  (opens left/right).
      y² term positive  ⇒  vertical hyperbola    (opens up/down).

    Equivalently: the variable that appears with the positive coefficient
    is the axis along which the branches open. The positive-term variable
    is the one that *ranges over the vertex direction*.

  CONTRAST WITH THE ELLIPSE:

    Ellipse:  (x − h)²/a² + (y − k)²/b² = 1   (a *sum*, a plus sign).
    Hyperbola: (x − h)²/a² − (y − k)²/b² = 1   (a *difference*, a minus
              sign).

    Same denominators, opposite sign in the middle. The plus-sign version
    is a closed curve; the minus-sign version is two open branches.

  THE STANDARD-FORM DENOMINATORS:

    In both forms, a² is always the denominator of the *positive* term
    (so a is the distance from center to vertex, the semi-transverse axis),
    and b² is the denominator of the negative term (the semi-conjugate axis).
    The relation c² = a² + b² holds regardless of orientation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY PARTS CENTER, VERTICES, FOCI, AXES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  CENTER (h, k):

    The midpoint of the transverse axis and also the midpoint of the
    segment joining the two foci. It is the point of symmetry of the
    hyperbola (the curve is centrally symmetric about it).

    For a centered hyperbola (h, k) = (0, 0), the curve is symmetric
    under (x, y) → (−x, −y).

  TRANSVERSE AXIS:

    The segment through the vertices and the foci, of length 2a.

    It *does* intersect the hyperbola (at the vertices) and marks the
    direction in which the branches open. For a horizontal hyperbola, the
    transverse axis is horizontal; for a vertical hyperbola, it is
    vertical.

  CONJUGATE AXIS:

    The segment perpendicular to the transverse axis, through the center,
    of length 2b.

    The conjugate axis does *not* intersect the hyperbola but its
    endpoints define the rectangle used for sketching (§7) and the slopes
    of the asymptotes (§6).

  VERTICES (h ± a, k) or (h, k ± a):

    The two points where the hyperbola intersects the transverse axis.
    They are the "turning points" the closest points of the curve to the
    center.

  FOCI (h ± c, k) or (h, k ± c):

    The two fixed points defining the hyperbola. They lie *outside* the
    vertices (since c > a), along the transverse axis extended.

  THE FOCAL RELATIONSHIP:

    c² = a² + b².

    Since b² > 0, this gives c² > a², so c > a the foci are always
    beyond the vertices. In the ellipse, c² = a² − b² gives c < a the
    foci are inside the vertices. The sign flip is what distinguishes the
    two curves topologically.

  THE SEMI-AXES:

    • a = semi-transverse axis (half the length of the transverse axis).
    • b = semi-conjugate axis (half the length of the conjugate axis).
    • c = focal distance (distance from center to each focus).

    The three quantities a, b, c form a *right triangle*: the hypotenuse
    is c, the legs are a and b. This right triangle is the key to the
    rectangle method (§7) and the asymptotes (§6).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. ECCENTRICITY e = c/a > 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION:

    e = c / a.

  RANGE:

    Since c² = a² + b² and b² > 0, we have c > a, so:

      e = c/a > 1.

    The hyperbola is the conic with eccentricity strictly greater than 1
    (in contrast with the ellipse 0 < e < 1, the parabola e = 1, and the
    circle e = 0).

  GEOMETRIC MEANING:

    Eccentricity measures how "open" or "spread out" the hyperbola is:

      • e close to 1:  the hyperbola is very narrow the branches hug the
        transverse axis and the asymptotes are steep.
      • e large:       the hyperbola is very wide the branches are far
        apart, and the asymptotes are shallow.

    In terms of the asymptotes:  slope = b/a = √(e² − 1). So e determines
    the asymptote slope directly.

  WORKED EXAMPLE:

    For x²/16 − y²/9 = 1: a = 4, b = 3, c = 5, e = 5/4 = 1.25.
    Narrow hyperbola (e close to 1) with steep-ish asymptotes (slope 3/4).

    For x²/4 − y²/9 = 1: a = 2, b = 3, c = √13 ≈ 3.606, e = √13/2 ≈ 1.803.
    Wider hyperbola with steeper asymptotes (slope 3/2).

    For x²/9 − y²/81 = 1: a = 3, b = 9, c = √90 ≈ 9.487, e ≈ 3.162.
    Very wide hyperbola with shallow asymptotes (slope 3).

  THE ECCENTRICITY AS THE FOCUS-DIRECTRIX RATIO:

    Every nondegenerate conic can be defined by PF/PD = e (focus-distance
    over directrix-distance). For the hyperbola, e > 1 means the point is
    always farther from the focus than from the directrix. This is the
    same ratio that enters the directrix formulas (§3): the directrix is
    at x = h ± a²/c = h ± a/e, so e determines the directrix distance.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE ASYMPTOTES DERIVATION AND INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The hyperbola has two asymptotes: straight lines the branches approach as they extend to infinity. They are the "guiding lines" that define the hyperbola's spread.

  THE FORMULAS:

    For horizontal hyperbola (x − h)²/a² − (y − k)²/b² = 1:

      y − k = ±(b/a)(x − h).

    For vertical hyperbola (y − k)²/a² − (x − h)²/b² = 1:

      y − k = ±(a/b)(x − h).

    Note the swap: for the horizontal hyperbola the slope is b/a; for the
    vertical hyperbola the slope is a/b.

  THE DERIVATION (for the horizontal case):

    Solve the standard form for y:

      (y − k)²/b² = (x − h)²/a² − 1
      (y − k)²    = (b²/a²)(x − h)² − b²
      y − k       = ±√[(b²/a²)(x − h)² − b²]
                  = ±(b/a)√[(x − h)² − (a²/b²) b²]
                  = ±(b/a)(x − h) √[1 − a²/(x − h)²].

    As |x − h| → ∞, the radicand a²/(x − h)² → 0, so:

      y − k  →  ±(b/a)(x − h).

    The branches approach the two lines y − k = ±(b/a)(x − h).

  THE "RECTANGLE" CONSTRUCTION:

    Draw the rectangle centered at (h, k) with horizontal half-width a
    and vertical half-height b:

      x ∈ [h − a, h + a],  y ∈ [k − b, k + b].

    The diagonals of this rectangle have slopes ±b/a (horizontal
    hyperbola) and they are exactly the asymptotes. The hyperbola
    branches pass through the vertices (h ± a, k) and approach the
    diagonals as they extend outward.

  THE VERTICAL CASE:

    The same rectangle works but the diagonals have slopes ±a/b, so
    the asymptote formula is y − k = ±(a/b)(x − h).

  THE ASYMPTOTES DO NOT INTERSECT THE HYPERBOLA:

    The branches approach but never reach the asymptotes because the
    radicand √[1 − a²/(x − h)²] is always < 1 for finite x, so the actual
    y-value is always strictly inside the asymptote bounds. The branches
    are "sandwiched" between the two asymptotes and asymptotically
    approach them.

  THE RELATIONSHIP TO THE HYPERBOLA'S DERIVATIVE:

    Differentiating the standard form implicitly (§11):

      dy/dx = (b²/a²) · (x − h)/(y − k)   horizontal hyperbola.

    As |x − h| → ∞, the hyperbola becomes asymptotic to the lines with
    slope ±b/a. The asymptote slope b/a is exactly the limiting value of
    dy/dx as the curve goes to infinity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE RECTANGLE METHOD FOR SKETCHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The rectangle method is a systematic way to sketch a hyperbola.

  PROCEDURE:

    Step 1 Plot the center (h, k).

    Step 2 Draw the rectangle: horizontal extent a units in each
             direction (for a horizontal hyperbola) and vertical extent b
             units in each direction.

    Step 3 Draw the two diagonals of the rectangle. These are the
             asymptotes (slopes ±b/a for horizontal).

    Step 4 Mark the vertices at the left and right midpoints of the
             rectangle (for a horizontal hyperbola: (h ± a, k)).

    Step 5 Draw the two branches: each branch passes through its vertex
             and asymptotically approaches the two diagonals as it
             extends outward. The branch is "sandwiched" inside the
             wedge formed by the asymptotes, curving toward them at
             infinity.

  FOR A VERTICAL HYPERBOLA:

    The rectangle has horizontal extent b and vertical extent a. The
    diagonals have slopes ±a/b. The vertices are at the top and bottom
    midpoints of the rectangle: (h, k ± a). The branches open up and down.

  THE SHAPE OF EACH BRANCH:

    Each branch is "half" of the curve. For the horizontal hyperbola:

      • Right branch:  passes through (h + a, k), curves upward along the
        upper asymptote and downward along the lower asymptote, and is
        symmetric about the horizontal line y = k.
      • Left branch:   mirror image of the right branch across the
        vertical line x = h.

    The two branches never meet (they are separated by the conjugate
    axis). They are the cross-sections of the two nappes of the double
    cone (§2).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE HORIZONTAL HYPERBOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: analyze x²/16 − y²/9 = 1.

  Step 1 Identify the orientation.

    The x² term is positive, so it is a horizontal hyperbola
    (opens left and right).

  Step 2 Center.

    No shift terms → center (0, 0).

  Step 3 Semi-axes.

    a² = 16  ⇒  a = 4.
    b² = 9   ⇒  b = 3.

  Step 4 Focal distance.

    c² = a² + b² = 16 + 9 = 25  ⇒  c = 5.

  Step 5 Vertices.

    Horizontal hyperbola → vertices at (±a, 0) = (±4, 0).

  Step 6 Foci.

    Foci at (±c, 0) = (±5, 0).

  Step 7 Asymptotes.

    Horizontal → slopes ±b/a = ±3/4. Lines through the center:

      y = (3/4)x    and    y = −(3/4)x.

  Step 8 Eccentricity.

    e = c/a = 5/4 = 1.25.

  Step 9 Latus rectum.

    2b²/a = 2(9)/4 = 18/4 = 4.5.

  Step 10 Directrices.

    x = ±a²/c = ±16/5 = ±3.2.

  THE GRAPH:

    Two branches passing through (±4, 0), opening left and right,
    approaching the lines y = ±(3/4)x. Foci at (±5, 0), just outside the
    vertices. The rectangle for sketching spans x ∈ [−4, 4], y ∈ [−3, 3],
    with diagonals y = ±(3/4)x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE VERTICAL HYPERBOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: analyze y²/16 − x²/9 = 1.

  Orientation:  y² positive → vertical hyperbola (opens up and down).
  Center:       (0, 0).
  a² = 16 → a = 4.
  b² = 9  → b = 3.
  c² = 16 + 9 = 25  ⇒  c = 5.
  Vertices:     (0, ±4).
  Foci:         (0, ±5).
  Asymptotes:   y = ±(a/b)x = ±(4/3)x.
  Eccentricity: e = 5/4 = 1.25.
  Latus rectum: 2b²/a = 18/4 = 4.5.
  Directrices:  y = ±a²/c = ±16/5.

  THE GRAPH:

    Two branches passing through (0, 4) and (0, −4), opening up and down,
    approaching the lines y = ±(4/3)x. The rectangle for sketching spans
    x ∈ [−3, 3], y ∈ [−4, 4], with diagonals y = ±(4/3)x.

  THE CONTRAST WITH THE HORIZONTAL EXAMPLE:

    Same a, b, c, e, same latus rectum, same directrix distance but the
    orientation is rotated 90°: the transverse axis is vertical, the
    vertices are on the y-axis, and the asymptote slope is a/b = 4/3
    instead of b/a = 3/4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. LATUS RECTUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The latus rectum is the chord through a focus, perpendicular to the transverse axis, with endpoints on the hyperbola.

  LENGTH:

    2b²/a.

    For a horizontal hyperbola, the latus rectum at the focus (h + c, k)
    is a vertical segment of length 2b²/a, with endpoints on the hyperbola
    at:

      x = h + c,  y = k ± b²/a.

    For a vertical hyperbola, the latus rectum is horizontal.

  DERIVATION (horizontal case):

    Substitute x = h + c into the standard equation:

      (c/a)² − (y − k)²/b² = 1
      c²/a² − 1 = (y − k)²/b²
      (c² − a²)/a² = (y − k)²/b²
      b²/a² = (y − k)²/b²            (using c² − a² = b²)
      (y − k)² = b⁴/a²
      y − k = ±b²/a.

    So the two endpoints are (h + c, k ± b²/a) a vertical segment of
    length 2b²/a. ✓

  THE COMPARISON WITH THE ELLIPSE:

    For the ellipse, the latus rectum has length 2b²/a as well but with
    a being the semi-major axis. For the hyperbola, a is the semi-transverse
    axis. The formula is the same; the interpretation of a differs.

  ROLE IN CONIC THEORY:

    The latus rectum appears in the focus-directrix definition and in the
    polar equation of the conic. For a conic with eccentricity e and
    semi-latus rectum ℓ = b²/a, the polar equation is:

      r = ℓ / (1 + e cos θ)     (with focus at the origin).

    For the hyperbola, e > 1, and this polar equation traces both branches.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. IMPLICIT DIFFERENTIATION OF A HYPERBOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative dy/dx of a hyperbola is computed by implicit differentiation.

  HORIZONTAL HYPERBOLA:  (x − h)²/a² − (y − k)²/b² = 1.

    Differentiate both sides with respect to x:

      (2(x − h))/a² − (2(y − k) · dy/dx)/b² = 0
      (2(x − h))/a² = (2(y − k) · dy/dx)/b²
      dy/dx = b²(x − h) / [a²(y − k)].

    THE FORMULA:

      dy/dx = (b²/a²) · (x − h)/(y − k).

  VERTICAL HYPERBOLA:  (y − k)²/a² − (x − h)²/b² = 1.

    Differentiating:

      (2(y − k) · dy/dx)/a² − (2(x − h))/b² = 0
      dy/dx = a²(x − h) / [b²(y − k)].

    THE FORMULA:

      dy/dx = (a²/b²) · (x − h)/(y − k).

  UNDEFINED WHERE:

    The derivative is undefined where y = k i.e., where the hyperbola
    crosses the line y = k (the horizontal line through the center). For
    the horizontal hyperbola, this is at the vertices; for the vertical
    hyperbola, this is at points on the branches off to the sides.

    At those points the tangent is vertical (infinite slope).

  ZERO WHERE:

    The derivative is zero where x = h i.e., where the hyperbola crosses
    the line x = h (the vertical line through the center). For the vertical
    hyperbola, this is at the vertices; for the horizontal hyperbola, this
    is at points on the branches above and below.

    At those points the tangent is horizontal.

  THE ASYMPTOTE CHECK:

    As |x − h| → ∞ along the curve, the ratio (x − h)/(y − k) approaches
    a/b (for the horizontal hyperbola), so:

      dy/dx → (b²/a²)(a/b) = b/a.

    This matches the asymptote slope. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE TANGENT LINE TO A HYPERBOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

At a point (x₀, y₀) on a hyperbola, the tangent line has the equation:

  HORIZONTAL:  (x₀ − h)(x − h)/a² − (y₀ − k)(y − k)/b² = 1.

  VERTICAL:    (y₀ − k)(y − k)/a² − (x₀ − h)(x − h)/b² = 1.

  DERIVATION (horizontal case):

    The slope at (x₀, y₀) is:

      m = dy/dx at (x₀, y₀) = b²(x₀ − h) / [a²(y₀ − k)].

    Using point-slope:

      y − y₀ = [b²(x₀ − h) / (a²(y₀ − k))] (x − x₀).

    Multiply both sides by (y₀ − k)/b²:

      (y₀ − k)(y − y₀)/b² = (x₀ − h)(x − x₀)/a².

    Expand and use the identity (x₀ − h)²/a² − (y₀ − k)²/b² = 1 to
    simplify. The result is:

      (x₀ − h)(x − h)/a² − (y₀ − k)(y − k)/b² = 1.

    This is the hyperbola analogue of the ellipse tangent formula with
    a minus sign instead of a plus sign. ✓

  THE MEMORY RULE:

    Replace the square terms in the hyperbola equation with products of
    the half-sum and half-difference with the point of tangency:

      (x − h)² → (x₀ − h)(x − h).
      (y − k)² → (y₀ − k)(y − k).

    This is the "T = 0" or "polar" form of the conic tangent identical
    in structure to the ellipse tangent, but with the minus sign preserved.

  THE NORMAL LINE:

    Slope of the normal = −1/m = −a²(y₀ − k)/[b²(x₀ − h)]. Through (x₀, y₀).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE PARAMETRIC FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A hyperbola can be parameterised using sec and tan:

  HORIZONTAL (centered at origin):  x = a sec θ,  y = b tan θ.

  VERTICAL (centered at origin):    x = b tan θ,  y = a sec θ.

  CHECK:  Substitute into the standard equation:

    (a sec θ)²/a² − (b tan θ)²/b² = sec²θ − tan²θ = 1. ✓

    (Using the identity 1 + tan²θ = sec²θ, so sec²θ − tan²θ = 1.)

  THE PARAMETER θ:

    As θ ranges over (−π/2, π/2), the right branch of the horizontal
    hyperbola is traced out. As θ ranges over (π/2, 3π/2), the left
    branch is traced out.

    At θ = 0:  (a sec 0, b tan 0) = (a, 0) the right vertex.
    At θ → π/2⁻:  sec θ → +∞ and tan θ → +∞ the right branch goes
    to infinity along the upper asymptote.
    At θ → −π/2⁺:  sec θ → +∞ and tan θ → −∞ the right branch goes
    to infinity along the lower asymptote.
    At θ = π:  (a sec π, b tan π) = (−a, 0) the left vertex.

  THE PARAMETRIC DERIVATIVE:

    dx/dθ = a sec θ tan θ.
    dy/dθ = b sec² θ.
    dy/dx = (dy/dθ)/(dx/dθ) = (b sec² θ)/(a sec θ tan θ) = (b/a) · (sec θ/tan θ) = (b/a) · (1/sin θ) = (b/a) csc θ.

    So:

      dy/dx = (b/a) csc θ.

    At θ = π/2 (approach to infinity along the asymptote), csc θ → 1,
    so dy/dx → b/a the asymptote slope. ✓

  THE ARC LENGTH ELEMENT:

    ds = √(dx² + dy²) = √(a² sec²θ tan²θ + b² sec⁴θ) dθ.

    This is the integrand for arc length of a hyperbola usually an
    elliptic integral, except for special cases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE REFLECTION PROPERTY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The hyperbola has an optical reflection property, analogous to the
reflection property of the ellipse.

  THE PROPERTY:

    A ray directed toward one focus of a hyperbola reflects off the
    hyperbola as if it came from the other focus. Equivalently: the
    tangent line at any point P on the hyperbola bisects the angle
    between the lines PF₁ and PF₂ (extended).

  THE CONTRAST WITH THE ELLIPSE:

    • Ellipse: rays from one focus reflect to the other focus (a ray
      *from* F₁ *toward* P reflects *toward* F₂ same side of the
      tangent).
    • Hyperbola: rays *toward* one focus reflect as if *from* the other
      focus the reflection appears to originate from the *other*
      branch's focus (opposite side of the tangent).

  APPLICATIONS:

    • Cassegrain telescope a hyperbolic secondary mirror reflects light
      from the primary mirror toward the eyepiece (at the other focus of
      the hyperbola).
    • Radio interferometry hyperbolic antenna arrays.
    • Optics of hyperbolic lenses and mirrors.
    • A ray passing through one focus of a hyperbolic mirror is directed
      away as if coming from the other focus.

  THE SOUND-LOCATION ANALOGUE:

    A sound emitted at one focus of a hyperbolic reflector is reflected
    as if from the other focus the same principle as parabolic
    reflectors, but with two foci instead of one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE DIFFERENCE-OF-DISTANCES PROPERTY AND ITS CONSEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For any point P on the hyperbola:

  |PF₁ − PF₂| = 2a.

  THE ALGEBRAIC DERIVATION:

    Take the standard equation (x − h)²/a² − (y − k)²/b² = 1 and place the
    foci at (±c, 0) with c = √(a² + b²). The distance formulas give:

      PF₁ = √[(x + c)² + y²].
      PF₂ = √[(x − c)² + y²].

    Simplifying |PF₁ − PF₂| using the hyperbola equation gives the
    constant 2a. The computation is the reverse of the derivation of the
    standard form (§16).

  THE SIGN SPLITS THE BRANCHES:

    On the right branch (where x > h):   PF₁ − PF₂ = 2a.
      P is *closer* to F₁ (the nearer focus) and farther from F₂.
    On the left branch (where x < h):    PF₁ − PF₂ = −2a.
      P is *closer* to F₂ and farther from F₁.

    Each branch corresponds to one sign of the difference hence the two
    separate curves.

  THE CONSEQUENCE FOR NAVIGATION:

    The difference-of-distances property is the geometric foundation of
    LORAN and the hyperbolic positioning systems (including the
    mathematical basis for GPS trilateration in the time-difference form):

      If two radio transmitters emit simultaneously, a receiver at a
      point P measures the time difference of arrival Δt. This determines
      the difference of distances:

        PF₁ − PF₂ = c · Δt       (where c is the signal speed).

      The locus of points satisfying this difference is one branch of a
      hyperbola with foci at the two transmitters.

    Using three transmitters (two independent time differences) gives
    two hyperbolas, whose intersection locates the receiver. This is how
    LORAN and similar systems work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. DERIVATION OF THE STANDARD FORM FROM THE FOCAL DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard form (x²/a²) − (y²/b²) = 1 can be *derived* from the focal
definition |PF₁ − PF₂| = 2a by algebraic manipulation.

  SETUP:

    Place the foci at (c, 0) and (−c, 0), so the center is at (0, 0) and
    the transverse axis is along the x-axis (horizontal hyperbola). Then
    the vertices are at (±a, 0) with a < c.

    For a point P = (x, y) on the right branch (PF₁ − PF₂ = +2a):

      √[(x − c)² + y²] − √[(x + c)² + y²] = 2a  (using the convention
      F₁ = (c, 0), F₂ = (−c, 0) note the sign depends on convention; the
      algebra is the same).

  THE ALGEBRAIC REDUCTION (sketch):

    Step 1 Move one radical to the other side:

      √[(x − c)² + y²] = 2a + √[(x + c)² + y²].

    Step 2 Square both sides:

      (x − c)² + y² = 4a² + 4a √[(x + c)² + y²] + (x + c)² + y².

    Step 3 Simplify the left side using (x − c)² − (x + c)² = −4cx:

      −4cx = 4a² + 4a √[(x + c)² + y²] − 4cx + ...  (after cancelling
      the y² terms and (x² + c²) terms from both sides).

    Step 4 Divide by 4a:

      (c/a) x + a = √[(x + c)² + y²]   (with appropriate sign).

    Step 5 Square again:

      (c²/a²) x² + 2cx + a² = x² + 2cx + c² + y².

    Step 6 Cancel 2cx:

      (c²/a²) x² + a² = x² + c² + y².

    Step 7 Rearrange:

      (c²/a²) x² − x² − y² = c² − a².

    Step 8 Factor:

      (c² − a²) x² / a² − y² = c² − a².

    Step 9 Divide by (c² − a²) (using c² − a² = b²):

      x²/a² − y²/b² = 1.  ✓

  THE RELATION c² = a² + b²:

    In Step 9, we set b² = c² − a², which is positive because c > a. This
    is the focal relation for the hyperbola the sign is opposite to
    the ellipse's c² = a² − b², because the hyperbola requires c > a.

  THE VERTICAL CASE:

    Swapping the roles of x and y gives (y²/a²) − (x²/b²) = 1 for the
    vertical hyperbola.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. HYPERBOLA VS. ELLIPSE STRUCTURAL COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  PROPERTY              ELLIPSE                          HYPERBOLA
  ─────────────────────────────────────────────────────────────────────────────
  Definition            PF₁ + PF₂ = 2a (sum)             |PF₁ − PF₂| = 2a (difference)
  Shape                 Closed oval                      Two separate branches
  Standard equation     (x−h)²/a² + (y−k)²/b² = 1       (x−h)²/a² − (y−k)²/b² = 1
  Focal relation        c² = a² − b²                     c² = a² + b²
  Position of foci      Inside the curve (c < a)         Outside the vertices (c > a)
  Eccentricity          0 < e < 1                        e > 1
  Asymptotes            None                             Two asymptotes (y−k = ±(b/a)(x−h))
  Distance property     Sum of distances constant        Difference of distances constant
  Parametric            (a cos θ, b sin θ)               (a sec θ, b tan θ)
  Implicit dy/dx        −b²x/(a²y)                       b²x/(a²y)   [horizontal]
  Tangent at (x₀,y₀)    x₀x/a² + y₀y/b² = 1              x₀x/a² − y₀y/b² = 1
  Latus rectum          2b²/a                            2b²/a
  Reflection            Rays from F₁ → P → F₂             Rays toward F₁ → P reflect as if from F₂
  Directrix             x = h ± a²/c (inside 2a)          x = h ± a²/c (outside 2a)
  Conic section         Plane intersects one nappe        Plane intersects both nappes
  Sign in equation      Plus sign between terms           Minus sign between terms

  THE UNIFYING PRINCIPLE:

    Every property of the hyperbola is a sign-flipped version of the
    corresponding property of the ellipse. The single change a plus
    becoming a minus flips:

      • Closed curve → open branches.
      • Inside foci → outside foci.
      • e < 1 → e > 1.
      • No asymptotes → two asymptotes.
      • Sum of distances → difference of distances.
      • Plus in the tangent equation → minus in the tangent equation.
      • Elliptic parameterisation → hyperbolic parameterisation.

    The two conics are "mirror twins" same algebra, opposite sign,
    completely different geometry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. HYPERBOLA VS. PARABOLA BRIEF COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The hyperbola and parabola are both open curves, but they differ:

  PROPERTY              PARABOLA                          HYPERBOLA
  ─────────────────────────────────────────────────────────────────────────────
  Definition            PF = PD (focus and directrix)     |PF₁ − PF₂| = 2a
  Foci                  One focus                         Two foci
  Branches              One branch                        Two branches
  Eccentricity          e = 1                             e > 1
  Asymptotes            None                              Two asymptotes
  Standard form         y² = 4px (or x² = 4py)           (x−h)²/a² − (y−k)²/b² = 1
  Implicit dy/dx        For y² = 4px:  dy/dx = 2p/y       dy/dx = b²x/(a²y)
  Tangent at (x₀,y₀)    y₀y = 2p(x + x₀)                  x₀x/a² − y₀y/b² = 1
  Latus rectum          4p                                2b²/a
  Reflection            Parallel rays → focus             Rays toward one focus → as if from the other
  Conic section         Plane parallel to a generator     Plane through both nappes

  THE UNIFYING VIEW: ALL THREE CONICS

    The three conics (ellipse, parabola, hyperbola) share the focus-directrix
    definition PF = e·PD:

      • e < 1: ellipse     (closed, two foci, sum of distances).
      • e = 1: parabola    (open, one focus, equal distances to focus and
                            directrix).
      • e > 1: hyperbola   (open, two branches, difference of distances).

    The eccentricity e is the single parameter distinguishing them it
    interpolates smoothly from the circle (e = 0) through ellipse (0 < e < 1),
    parabola (e = 1), and hyperbola (e > 1). Every formula standard form,
    tangent, latus rectum, reflection is a continuous function of e
    across the three cases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. REAL-WORLD APPLICATIONS OF THE HYPERBOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  NAVIGATION AND POSITIONING (LORAN, GPS, hyperbolic navigation):

    Two radio transmitters emit a signal. A receiver measures the
    time-difference of arrival Δt. The set of positions with this
    time-difference is one branch of a hyperbola with the two transmitters
    as foci. With three transmitters (two independent hyperbolas), the
    intersection locates the receiver.

    This is the original application of hyperbolic curves in practical
    navigation LORAN (Long Range Navigation) has been in use since the
    1940s. The same principle appears in acoustic positioning (underwater
    or indoor) and in the modern hyperbolic form of satellite trilateration.

  ASTRONOMY AND ORBITAL MECHANICS:

    A celestial body moving under the inverse-square gravitational force
    of the Sun follows a conic section:

      • e < 1:  ellipse a bound orbit (planet, periodic comet).
      • e = 1:  parabola the critical escape trajectory.
      • e > 1:  hyperbola an unbound trajectory (an interstellar comet
                 or a spacecraft on a flyby).

    A spacecraft passing through the Solar System on an unbound trajectory
    traces a hyperbola the hyperbolic excess velocity (the asymptotic
    speed at infinity) is the spacecraft's speed beyond the Sun's
    gravitational influence.

  ENGINEERING COOLING TOWERS:

    The profile of a natural-draft cooling tower is a hyperboloid of one
    sheet the surface of revolution of a hyperbola around its conjugate
    axis. The hyperbolic shape provides structural efficiency (the
    ruled-surface geometry resists wind loads well) and air-flow
    characteristics (the flared top promotes natural draft).

  OPTICS HYPERBOLIC MIRRORS:

    In a Cassegrain telescope, the primary mirror is a parabola and the
    secondary mirror is a hyperbola. The parabolic primary reflects
    parallel incoming light toward the primary focus; the hyperbolic
    secondary reflects it toward a final focus behind the primary mirror,
    which is more convenient for the instrument package. The hyperbolic
    reflection property (§14) is what makes this work.

    Hyperbolic lenses (in combination with spherical lenses) correct
    spherical aberration one surface is hyperbolic.

  ACOUSTICS HYPERBOLIC REFLECTORS:

    A hyperbolic reflector can be used to direct sound or radio waves
    from one focus to the other useful in directional antennas,
    hyperbolic horns, and acoustic focusing.

  STRUCTURAL GEOMETRY:

    The hyperboloid of one sheet is a ruled surface: it contains two
    families of straight lines. This makes it a natural shape for
    structures that can be built from straight members (steel beams,
    cables) hence the use in cooling towers, some roof structures, and
    the "hyperboloid" towers of Antoni Gaudí and Vladimir Shukhov.

  ECONOMICS HYPERBOLIC DEMAND CURVES:

    Some demand curves have the form xy = constant a rectangular
    hyperbola. The derivative is dy/dx = −y/x the price elasticity of
    demand depends only on the exponent of the price-quantity relation,
    not on the levels.

  SIGNAL PROCESSING:

    Hyperbolic functions appear in the analysis of dispersive media and
    in the Fourier transform of certain signals.

  MATHEMATICS ITSELF:

    The hyperbola's implicit derivative (dy/dx = b²x/(a²y)) and its
    tangent-line formula are prototypes for the general algebraic curve
    tangent problem, which generalises to implicit differentiation of any
    algebraic relation F(x, y) = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WORKED EXAMPLE FINDING THE EQUATION FROM GIVEN DATA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the equation of the horizontal hyperbola centered at (1, 2) with vertices at (4, 2) and (−2, 2), and foci at (6, 2) and (−4, 2).

  Step 1 Center: midpoint of foci and vertices → (1, 2).

  Step 2 a: half the distance between vertices.
    Distance between vertices = |4 − (−2)| = 6 → a = 3.

  Step 3 c: half the distance between foci.
    Distance between foci = |6 − (−4)| = 10 → c = 5.

  Step 4 b² from c² = a² + b²:
    b² = c² − a² = 25 − 9 = 16 → b = 4.

  Step 5 Orientation: horizontal (vertices horizontally apart).

  Step 6 Standard equation:

    (x − 1)²/9 − (y − 2)²/16 = 1.

  Step 7 Asymptotes:

    y − 2 = ±(4/3)(x − 1).

  Step 8 Eccentricity: e = c/a = 5/3 ≈ 1.667.

  Step 9 Latus rectum: 2b²/a = 32/3 ≈ 10.67.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ANALYZING A HYPERBOLA FROM ITS EQUATION:

    Step 1 Write the equation in standard form (divide if necessary
             so the right side is 1).

    Step 2 Identify orientation: which term has the positive sign?
             x² positive → horizontal; y² positive → vertical.

    Step 3 Read off (h, k) from the shift terms.

    Step 4 Extract a² (positive-term denominator) and b² (negative-term
             denominator). Take square roots for a and b.

    Step 5 Compute c = √(a² + b²).

    Step 6 List vertices (h ± a, k) or (h, k ± a).

    Step 7 List foci (h ± c, k) or (h, k ± c).

    Step 8 Write asymptotes: y − k = ±(b/a)(x − h) for horizontal, or
             y − k = ±(a/b)(x − h) for vertical.

    Step 9 Compute eccentricity e = c/a.

    Step 10 Compute latus rectum 2b²/a.

    Step 11 Directrices: x = h ± a²/c (horizontal) or y = k ± a²/c
              (vertical).

  CONSTRUCTING AN EQUATION FROM DATA:

    Step 1 Identify center (from symmetry, or from given midpoint
             data).

    Step 2 Identify orientation (from vertices or foci arrangement, or
             from a sketch).

    Step 3 Determine a: half the vertex distance.

    Step 4 Determine c: half the focus distance (if given).

    Step 5 Determine b: from c² = a² + b² (if c is known) or from the
             asymptote slope b/a (if asymptotes are given) or from the
             latus rectum 2b²/a.

    Step 6 Write the standard equation.

    Step 7 Verify: plug in a known point if available (a point on the
             hyperbola should satisfy the equation).

  FINDING TANGENT LINE AT (x₀, y₀):

    Step 1 Verify (x₀, y₀) is on the hyperbola.

    Step 2 Compute dy/dx via implicit differentiation:

      dy/dx = (b²/a²) · (x₀ − h)/(y₀ − k)   (horizontal)
      dy/dx = (a²/b²) · (x₀ − h)/(y₀ − k)   (vertical).

    Step 3 Point-slope form:  y − y₀ = m(x − x₀).

    Step 4 Alternatively, use the polar tangent form:

      (x₀ − h)(x − h)/a² − (y₀ − k)(y − k)/b² = 1   (horizontal).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Using c² = a² − b² (the ellipse formula) for a hyperbola.
    Hyperbola: c² = a² + b². Ellipse: c² = a² − b². Confusing them gives
    an imaginary c for the hyperbola (or a real c for the ellipse, but
    with the wrong value).

  Mistake 2: Assuming c < a.
    For a hyperbola c > a. The foci are outside the vertices. If c < a,
    the curve would be an ellipse.

  Mistake 3: Confusing transverse and conjugate axes.
    Transverse axis (length 2a) passes through vertices and foci. Conjugate
    axis (length 2b) does not intersect the hyperbola. In the equation,
    the denominator of the *positive* term is a², the denominator of the
    *negative* term is b².

  Mistake 4: Misidentifying the orientation.
    The positive term determines orientation. x²/a² − y²/b² = 1 opens
    left-right (horizontal). y²/a² − x²/b² = 1 opens up-down (vertical).
    Getting this backwards gives wrong vertices, foci, and asymptotes.

  Mistake 5: Writing the asymptote slope backwards.
    Horizontal hyperbola:  slope = b/a.
    Vertical hyperbola:    slope = a/b.
    The asymptote slope is the ratio of *conjugate* to *transverse* for
    horizontal, that's b/a; for vertical, it's a/b.

  Mistake 6: Thinking the hyperbola intersects its asymptotes.
    The branches approach the asymptotes asymptotically but never cross
    them. The asymptotes are lines the curve gets arbitrarily close to
    but never touches.

  Mistake 7: Forgetting the absolute value in |PF₁ − PF₂| = 2a.
    Without the absolute value, the equation gives only one branch (or
    is not symmetric). The full hyperbola requires both branches, hence
    the absolute value.

  Mistake 8: Using the ellipse tangent formula for a hyperbola.
    Ellipse:  x₀x/a² + y₀y/b² = 1.
    Hyperbola: x₀x/a² − y₀y/b² = 1.
    The sign flip is essential. Getting it wrong gives a tangent line
    that does not touch the hyperbola.

  Mistake 9: Computing the implicit derivative with the wrong sign.
    Ellipse:  dy/dx = −b²x/(a²y).
    Hyperbola: dy/dx = +b²x/(a²y).
    The ellipse has a minus; the hyperbola has a plus. (For the horizontal
    hyperbola in standard form.) The sign flip comes from the sign flip in
    the equation.

  Mistake 10: Forgetting the shift terms (h, k).
    If the hyperbola is centered at (h, k) rather than the origin, all
    coordinates must be expressed relative to the center: vertices at
    (h ± a, k), foci at (h ± c, k), asymptotes y − k = ±(b/a)(x − h).
    Forgetting the shifts gives the answer for a centered hyperbola.

  Mistake 11: Confusing the semi-transverse (a) with the semi-conjugate (b).
    In the standard form (x − h)²/a² − (y − k)²/b² = 1 (horizontal), a
    is the horizontal semi-axis (distance from center to vertex along the
    transverse axis), b is the vertical semi-axis. Reversing them gives
    wrong vertices and wrong asymptotes.

  Mistake 12: Misreading eccentricity's range.
    Hyperbola: e > 1. Ellipse: 0 < e < 1. Parabola: e = 1. Circle: e = 0.
    The four conics have distinct eccentricity ranges confusing them
    misidentifies the conic.

  Mistake 13: Forgetting the parametric form uses sec and tan.
    Ellipse:  (a cos θ, b sin θ).
    Hyperbola: (a sec θ, b tan θ).
    Using sin/cos for a hyperbola gives points on an ellipse, not a
    hyperbola.

  Mistake 14: Forgetting the absolute value in the latus rectum.
    The latus rectum length is 2b²/a (positive). The endpoints are at
    y = k ± b²/a the ± is essential because there are two endpoints
    (top and bottom of the chord through the focus).

  Mistake 15: Misidentifying the "a" in the latus rectum formula.
    In the ellipse, the latus rectum is 2b²/a with a the semi-major axis.
    In the hyperbola, it is 2b²/a with a the semi-transverse axis. Same
    formula, but a's role differs (major vs transverse).

  Mistake 16: Confusing a hyperbola with two parabolas.
    A hyperbola has two foci and two branches that approach asymptotes.
    A parabola has one focus and one branch that does not approach any
    asymptote. They are different conic sections with different eccentricity
    (e > 1 vs. e = 1).

  Mistake 17: Forgetting the double-cone origin.
    The hyperbola is the conic from a plane cutting *both* nappes. If you
    only cut one nappe, you get a single branch (which is not a complete
    hyperbola). The two branches are not separate curves chosen artificially
   they are the natural result of cutting both nappes.

  Mistake 18: Assuming the hyperbola is a function.
    A hyperbola is a relation, not a function it fails the vertical
    line test (each branch alone is a function, but the whole hyperbola
    is not). The equation (x − h)²/a² − (y − k)²/b² = 1 defines y as two
    branches of a multi-valued relation. Implicit differentiation handles
    this without splitting into branches.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION:
    |PF₁ − PF₂| = 2a     (absolute difference of distances to two foci).

  STANDARD FORMS (centered at (h, k)):

    HORIZONTAL (opens left/right):
      (x − h)²/a² − (y − k)²/b² = 1.
      Vertices:  (h ± a, k).
      Foci:      (h ± c, k).
      Asymptotes: y − k = ±(b/a)(x − h).
      Directrices: x = h ± a²/c.

    VERTICAL (opens up/down):
      (y − k)²/a² − (x − h)²/b² = 1.
      Vertices:  (h, k ± a).
      Foci:      (h, k ± c).
      Asymptotes: y − k = ±(a/b)(x − h).
      Directrices: y = k ± a²/c.

  FOCAL RELATION:
    c² = a² + b².    c > a.

  ECCENTRICITY:
    e = c/a.    e > 1.

  LATUS RECTUM:
    2b²/a.

  PARAMETRIC FORM (centered at origin):
    Horizontal:  x = a sec θ,  y = b tan θ.
    Vertical:    x = b tan θ,  y = a sec θ.
    Identity check: sec²θ − tan²θ = 1.

  IMPLICIT DERIVATIVE:
    Horizontal:  dy/dx = (b²/a²) · (x − h)/(y − k).
    Vertical:    dy/dx = (a²/b²) · (x − h)/(y − k).
    Undefined at y = k (vertical tangent).
    Zero at x = h (horizontal tangent).
    Asymptotic slope as |x − h| → ∞: ±b/a (horizontal) or ±a/b (vertical).

  TANGENT LINE AT (x₀, y₀) ON THE HYPERBOLA:
    Horizontal:  (x₀ − h)(x − h)/a² − (y₀ − k)(y − k)/b² = 1.
    Vertical:    (y₀ − k)(y − k)/a² − (x₀ − h)(x − h)/b² = 1.

  REFLECTION PROPERTY:
    A ray directed toward one focus reflects off the hyperbola as if it
    came from the other focus.

  DIFFERENCE-OF-DISTANCES PROPERTY:
    For any P on the hyperbola, |PF₁ − PF₂| = 2a.
    On the right branch (x > h):   PF₁ − PF₂ = +2a.
    On the left branch  (x < h):   PF₁ − PF₂ = −2a.

  IDENTIFY ORIENTATION:
    x² term positive  ⇒  horizontal (opens left/right).
    y² term positive  ⇒  vertical   (opens up/down).

  CONIC COMPARISON:
    Circle:     e = 0.
    Ellipse:    0 < e < 1.    c² = a² − b².
    Parabola:   e = 1.
    Hyperbola:  e > 1.        c² = a² + b².

  WORKED EXAMPLE:
    x²/16 − y²/9 = 1:
      Center: (0, 0).
      a = 4, b = 3, c = 5.
      Vertices: (±4, 0).
      Foci: (±5, 0).
      Asymptotes: y = ±(3/4)x.
      Eccentricity: e = 5/4 = 1.25.
      Latus rectum: 2b²/a = 18/4 = 4.5.
      Directrices: x = ±16/5.

    y²/16 − x²/9 = 1:
      Center: (0, 0).
      a = 4, b = 3, c = 5.
      Vertices: (0, ±4).
      Foci: (0, ±5).
      Asymptotes: y = ±(4/3)x.
      Eccentricity: e = 5/4 = 1.25.

  SHIFTED EXAMPLE:
    (x − 1)²/9 − (y − 2)²/16 = 1:
      Center: (1, 2).
      a = 3, b = 4, c = 5.
      Vertices: (−2, 2) and (4, 2).
      Foci: (−4, 2) and (6, 2).
      Asymptotes: y − 2 = ±(4/3)(x − 1).
      Eccentricity: e = 5/3 ≈ 1.667.
      Latus rectum: 2b²/a = 32/3 ≈ 10.667.

  APPLICATIONS:
    • Navigation:  LORAN, GPS hyperbolic positioning, acoustic location.
    • Astronomy:  unbound cometary and spacecraft trajectories.
    • Engineering:  cooling towers (hyperboloid of one sheet), structural
      hyperboloids.
    • Optics:  Cassegrain telescope secondary mirror, hyperbolic lenses.
    • Acoustics:  hyperbolic reflectors and horn antennas.
    • Economics:  rectangular hyperbola demand curves.
    • Mathematics:  prototype for implicit differentiation of algebraic
      curves.

  CONNECTIONS TO CALCULUS:
    • Implicit differentiation (dy/dx = b²x/(a²y)).
    • Tangent line formulas (the polar form of the conic tangent).
    • Parametric equations and arc length (elliptic integrals appear for
      the arc length of a hyperbola).
    • Conic sections in analytic geometry (ellipse, parabola, hyperbola,
      circle).
    • The focus-directrix definition PF = e·PD covers all three conics.
    • Asymptotics: the hyperbola approaches its asymptotes as |x| → ∞,
      giving the asymptote slope b/a as the limiting derivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  A hyperbola is the conic section defined by the constant difference of
  distances to two foci: |PF₁ − PF₂| = 2a. It has two branches, an
  eccentricity greater than 1, and two asymptotes. Its standard equation
  is (x − h)²/a² − (y − k)²/b² = 1 (horizontal) or (y − k)²/a² − (x − h)²/b²
  = 1 (vertical), with focal relation c² = a² + b².

The five operational truths:

  1. The focal difference is the definition.
       |PF₁ − PF₂| = 2a is the geometric rule that defines the hyperbola.
       It splits into two branches (one for each sign of the difference),
       and it generates every other formula: the standard form (by
       squaring and simplifying), the focal relation c² = a² + b² (by
       setting b² = c² − a²), the eccentricity e = c/a (from the ratio of
       focal distance to vertex distance), and the reflection property (by
       the optical property of the difference of distances).

  2. The standard form has a minus sign, not a plus.
       The hyperbola is (x − h)²/a² − (y − k)²/b² = 1, not +. The minus
       sign is what distinguishes the hyperbola from the ellipse (which
       has +). Everything else the denominators a², b², the center
       (h, k), the orientation determined by which term is positive is
       the same. The ellipse and hyperbola are the same algebra with
       opposite sign, and the sign flip cascades through every formula:
       c² = a² + b² vs c² = a² − b², e > 1 vs e < 1, no asymptotes vs
       two asymptotes, sum of distances vs difference of distances.

  3. c² = a² + b², so c > a.
       Unlike the ellipse (c² = a² − b², c < a), the hyperbola has the
       focal distance c larger than the semi-transverse axis a. The foci
       lie outside the vertices a geometric necessity that reflects
       the "unbounded" nature of the curve. The asymptote slope b/a is
       the direct consequence: b² = c² − a², so b/a = √(e² − 1), and
       the eccentricity e = c/a controls the "spread" of the branches.

  4. The asymptotes are the branches' "guide lines."
       The two lines y − k = ±(b/a)(x − h) (horizontal) or ±(a/b)(x − h)
       (vertical) are the diagonals of the rectangle spanned by a and b.
       The branches approach these lines asymptotically as |x − h| → ∞
       but never cross them. The implicit derivative dy/dx → b/a as the
       curve goes to infinity the asymptote slope is the limiting
       derivative, connecting the algebra of the asymptote to the calculus
       of the derivative.

  5. The hyperbola is a relation, not a function.
       The equation (x − h)²/a² − (y − k)²/b² = 1 does not define y as a
       single function of x it defines a curve with two branches, one
       above and one below the transverse axis (for vertical) or one left
       and one right (for horizontal). Each branch alone is a function,
       but the full hyperbola is not. Implicit differentiation handles
       this without splitting into branches: dy/dx = b²(x − h)/[a²(y − k)]
       applies to both branches simultaneously, and the tangent-line
       formula (x₀ − h)(x − h)/a² − (y₀ − k)(y − k)/b² = 1 is the
       algebraically unified tangent formula for the entire curve.

The connection to the rest of calculus:

  The hyperbola is the prototype of the algebraic curve that is not a
  function, and its analysis introduces several key calculus ideas:

    • Implicit differentiation: dy/dx = b²x/(a²y) the derivative of a
      curve defined implicitly, computed by differentiating the equation
      and solving for dy/dx. This is the same technique used for circles,
      ellipses, and any algebraic curve F(x, y) = 0.

    • Tangent-line formula: the polar form (x₀ − h)(x − h)/a² − (y₀ − k)
      (y − k)/b² = 1 generalises to any conic. The "+ " in the ellipse
      version and "−" in the hyperbola version are the two cases of the
      same algebraic pattern.

    • Asymptotes and limits at infinity: the asymptotes arise as limits
      of the hyperbola's equation as x → ±∞. The slope b/a is the limit
      of dy/dx as the curve extends to infinity a "limit at infinity"
      for an implicitly defined curve.

    • Parametric equations: (a sec θ, b tan θ) parameterises the hyperbola
      and gives dx/dθ, dy/dθ, and dy/dx = (b/a) csc θ an application of
      the parametric derivative to a non-function curve.

    • Arc length: the integral of √(dx² + dy²) along the hyperbola is an
      elliptic integral one of the classic examples where elementary
      functions fail to integrate, and special functions are required.

    • Conic section theory: the hyperbola completes the family (circle,
      ellipse, parabola, hyperbola) unified by eccentricity e. Every
      formula is a continuous function of e, and the four conics are
      four cases of the same focus-directrix definition PF = e·PD.

  Beyond calculus:

    • Navigation (LORAN, GPS): the difference-of-distances property gives
      hyperbolic positioning curves.
    • Astronomy and spaceflight: unbound trajectories (e > 1) are
      hyperbolas the trajectory of an interstellar comet or a spacecraft
      on a flyby.
    • Engineering: cooling towers, structural hyperboloids, hyperbolic
      gears.
    • Optics: Cassegrain telescope, hyperbolic lenses, hyperbolic mirrors.
    • Economics: rectangular hyperbola demand curves.

  The single most important formula:
    |PF₁ − PF₂| = 2a,
    (x − h)²/a² − (y − k)²/b² = 1,
    c² = a² + b²,
    e = c/a > 1.

  The single most important idea:
    A hyperbola is two open branches whose difference of distances to two
    fixed points is constant. It is the conic with a minus sign in its
    standard equation the sign flip from the ellipse, cascading through
    every formula (c² = a² + b², e > 1, asymptotes y − k = ±(b/a)(x − h),
    tangent formula with a minus). The asymptotes, the implicit derivative
    b²x/(a²y), and the reflection property are its defining calculus-level
    features. The hyperbola is the geometric home of the difference-of-
    distances principle, which appears in navigation, astronomy, optics,
    and engineering wherever two-focus-difference (time difference, energy
    difference, path difference) governs behaviour.
  `,
  examples: [
    "x²/16 − y²/9 = 1 → center (0,0), a=4, b=3, c=5, vertices (±4,0), foci (±5,0), asymptotes y = ±(3/4)x, e = 5/4 = 1.25",
    "y²/16 − x²/9 = 1 → center (0,0), a=4, b=3, c=5, vertices (0,±4), foci (0,±5), asymptotes y = ±(4/3)x, e = 5/4 = 1.25",
    "Shifted hyperbola: (x−1)²/9 − (y−2)²/16 = 1 → center (1,2), a=3, b=4, c=5, vertices (−2,2) and (4,2), foci (−4,2) and (6,2), asymptotes y−2 = ±(4/3)(x−1), e = 5/3",
    "Focal relation: c² = a² + b² for x²/16 − y²/9 = 1, c² = 16 + 9 = 25 → c = 5",
    "Ellipse: c² = a² − b² (c < a); Hyperbola: c² = a² + b² (c > a)",
    "Eccentricity e = c/a > 1: for a=4, c=5, e = 5/4 = 1.25",
    "Latus rectum: 2b²/a for a=4, b=3 → 2·9/4 = 4.5",
    "Directrices: x = ±a²/c = ±16/5 = ±3.2 (horizontal form)",
    "Focal difference property: |PF₁ − PF₂| = 2a for x²/16 − y²/9 = 1, |PF₁ − PF₂| = 8",
    "Implicit derivative: for x²/16 − y²/9 = 1, dy/dx = (9/16)(x/y) = 9x/(16y)",
    "Tangent line at (4, 0) on x²/16 − y²/9 = 1: using the polar form (4·x)/16 − (0·y)/9 = 1 → x/4 = 1 → x = 4 (vertical tangent at the vertex)",
    "Tangent line at (5, 9/4) on x²/16 − y²/9 = 1: (5x)/16 − (9/4 · y)/9 = 1 → 5x/16 − y/4 = 1 → 5x − 4y = 16",
    "Parametric form: x = 4 sec θ, y = 3 tan θ satisfies x²/16 − y²/9 = 1 because sec²θ − tan²θ = 1",
    "Parametric derivative: dx/dθ = 4 sec θ tan θ, dy/dθ = 3 sec²θ, dy/dx = (3/4) csc θ",
    "Asymptote check via derivative: as |x| → ∞, dy/dx = 9x/(16y) → 9/(16 · (3/4)) = 9·4/(16·3) = 3/4 = b/a ✓",
    "Hyperbola opens horizontally if x² term is positive; vertically if y² term is positive",
    "Rectangular (equilateral) hyperbola: x² − y² = a² has b = a, asymptotes y = ±x (perpendicular), e = √2",
    "Reflection property: a ray toward one focus reflects off the hyperbola as if from the other focus (used in Cassegrain telescopes)",
    "Navigation (LORAN/GPS): time-difference of arrival determines PF₁ − PF₂ = c·Δt, giving a hyperbolic positioning curve",
    "Astronomy: e > 1 trajectory is unbound hyperbolic trajectories for interstellar comets and flyby spacecraft",
    "Engineering: hyperboloid of one sheet the surface of a natural-draft cooling tower (hyperbola revolved around its conjugate axis)",
    "Optics: hyperbolic secondary mirror in Cassegrain telescopes; hyperbolic lenses for spherical aberration correction",
    "Economics: rectangular hyperbola demand curve xy = k has dy/dx = −y/x (elasticity) derivative is the ratio of the coordinates",
    "Ellipse vs hyperbola: PF₁+PF₂ = 2a (sum) vs |PF₁−PF₂| = 2a (difference); c² = a²−b² (c<a) vs c² = a²+b² (c>a); e<1 vs e>1; no asymptotes vs two asymptotes",
    "Parabola vs hyperbola: e = 1 vs e > 1; one branch vs two branches; one focus vs two foci; no asymptote vs two asymptotes",
    "Double cone origin: the hyperbola is the conic cut by a plane through both nappes (hence two branches); the ellipse, parabola, and circle come from cutting one nappe only",
    "Focus-directrix unification: PF = e·PD defines circle (e=0), ellipse (0<e<1), parabola (e=1), hyperbola (e>1)",
    "Common error: using c² = a² − b² for a hyperbola (gives imaginary c) must use c² = a² + b²",
    "Common error: assuming c < a for hyperbola c > a (foci outside vertices)",
    "Common error: confusing transverse axis (2a, contains vertices and foci) with conjugate axis (2b, does not intersect curve)",
    "Common error: writing the asymptote slope as a/b for a horizontal hyperbola must be b/a",
    "Common error: applying the ellipse tangent formula (with plus sign) to a hyperbola must use minus sign",
    "Common error: forgetting the absolute value in |PF₁ − PF₂| = 2a without it, only one branch is described",
    "Common error: writing (x−h)²/a² + (y−k)²/b² = 1 (ellipse form) instead of the hyperbola's minus form",
    "Common error: assuming the hyperbola is a function it is a relation with two branches, handled by implicit differentiation",
    "Procedure (analyze equation): write in standard form → identify orientation → extract (h,k), a, b → compute c → list vertices, foci, asymptotes, e, latus rectum",
    "Procedure (construct equation): identify center → orientation → a → c → b = √(c²−a²) → write standard form → verify with a known point",
    "Procedure (tangent line at a point): verify point on curve → compute dy/dx via implicit differentiation → point-slope form, or use the polar form (x₀−h)(x−h)/a² − (y₀−k)(y−k)/b² = 1",
  ],
};

export default topic;