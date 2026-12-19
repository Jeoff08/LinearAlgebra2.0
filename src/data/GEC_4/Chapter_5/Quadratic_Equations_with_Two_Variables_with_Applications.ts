// filename: quadratic-equations-with-two-variables-with-applications.ts

const topic = {
  id: "quadratic-equations-with-two-variables-with-applications",
  title: "Quadratic Equations with Two Variables with Applications",
  summary:
    "Analyze and graph parabolas of the form y = ax² + bx + c, convert between standard and vertex form, find vertices, axes of symmetry and intercepts, solve quadratic equations by factoring and the quadratic formula, and apply quadratic models to projectile motion, area, and revenue optimization.",
  details: `
When a variable is squared, relationships become curved rather than straight. A quadratic equation in two variables, y = ax² + bx + c (with a ≠ 0), graphs as a U-shaped curve called a parabola, and that curve is the simplest and most important nonlinear model in all of algebra. Where a linear model describes a quantity that changes at a constant rate (a car cruising at 60 miles per hour covers 60 more miles every hour, forever), a quadratic model describes a quantity whose rate of change is itself changing at a constant rate  an object speeding up or slowing down under gravity, the area of a rectangle as one side grows while the perimeter stays fixed, the profit of a company as it raises its price and loses customers in proportion. The parabola is the shape of a thrown ball, the path of water from a fountain, the cross-section of a satellite dish and of a suspension-bridge cable, and the graph behind every optimization problem in which the quantity being maximized is the product of two related quantities. The study of these curves goes back to the ancient Greeks  Apollonius of Perga wrote an entire treatise on conic sections around 200 BCE  but their practical power became clear only in the scientific revolution, when Galileo showed that a projectile follows a parabolic path and Newton explained why: constant acceleration produces a quadratic position function. Since then, parabolas have become the workhorse of applied mathematics, appearing in physics, engineering, economics, and business.

The central insight of this topic is that a parabola is completely determined by a small amount of information  the direction it opens, how wide it is, and where its turning point sits. Once you can locate the vertex (the turning point), the axis of symmetry (the vertical line through it), and the intercepts (where the curve crosses the axes), you can sketch the entire curve and, more importantly, answer real questions: How high does the ball go? When does it hit the ground? What price maximizes revenue? What dimensions give the largest possible area? This topic covers the two standard algebraic forms of a parabola and how to move between them, the three main techniques for solving quadratic equations (factoring, the square root property, and the quadratic formula), a systematic graphing procedure, and detailed worked applications to projectile motion and optimization.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. STANDARD AND VERTEX FORMS OF A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Standard Form: y = ax² + bx + c  (a ≠ 0)

Standard form is the "expanded" form of a quadratic. It is what you get when you multiply everything out, and it is the form in which most real-world models are first presented, because the constant c usually has a direct physical meaning (the starting height of a projectile, the fixed cost of a business, the base revenue of a product line). From standard form you can read off three things immediately: the direction the parabola opens, the y-intercept, and (with a tiny calculation) the axis of symmetry.

• Direction of Opening:
  - If a > 0, the parabola opens UPWARD and the vertex is a MINIMUM.
  - If a < 0, the parabola opens DOWNWARD and the vertex is a MAXIMUM.

The sign of a is the single most important feature of the parabola, because it tells you whether the vertex represents the smallest or the largest value the function ever takes. When a > 0, the arms of the parabola rise forever on both sides, so the vertex is the lowest point on the graph  this is the shape you get from an area function, a cost function, or any quantity you want to minimize. When a < 0, the arms fall forever, so the vertex is the highest point  this is the shape of a projectile's height, a company's revenue as price increases, and every quantity you want to maximize. In applications, this single sign often answers the question before any calculation is done: if you are looking for a maximum and a is positive, you have set the model up incorrectly.

The magnitude of a controls how "wide" or "narrow" the parabola is. If |a| > 1 the parabola is stretched vertically (narrower, steeper); if 0 < |a| < 1 it is compressed vertically (wider, flatter). If |a| = 1 the parabola is the "standard" width. All parabolas are geometrically similar (they are all scaled copies of one another), so a only changes the scale, never the fundamental shape.

• y-intercept: Set x = 0 → (0, c).

The y-intercept is the easiest point on the entire graph to find, because substituting x = 0 makes the ax² and bx terms vanish, leaving y = c. In applications, this is the "initial value": the height of the ball at the moment it is released, the revenue when the price is zero, the cost when zero units are produced. It is always exactly one point, and it is always on the vertical axis.

• Axis of Symmetry: Vertical line x = -b / (2a).

Every parabola is symmetric about a vertical line passing through its vertex. If you fold the graph along this line, the two halves coincide. This symmetry is why the vertex's x-coordinate is so central: it is the "mirror line" of the whole picture. The formula h = -b / (2a) comes directly from completing the square on y = ax² + bx + c (see below), and it is worth memorizing because it appears in every quadratic application.

• Vertex (h, k):
  h = -b / (2a),   and   k = a(h)² + b(h) + c.

The vertex is the point (h, k) where h is the axis-of-symmetry value and k is the function value there. You find h first from the formula, then substitute h back into the original equation to get k. There is a shortcut worth knowing: k = c - b²/(4a), which you get by substituting h into the standard form and simplifying. The shortcut is convenient but error-prone, so most people find k by substitution, which is more transparent and easier to check.

Vertex Form: y = a(x - h)² + k

Vertex form displays the vertex explicitly: the point (h, k) can be read straight off the equation, and the axis of symmetry is x = h. This is why it is called vertex form. Note the sign convention carefully: in y = a(x - h)² + k, the number subtracted inside the parentheses is h itself. So y = 2(x - 3)² + 5 has vertex (3, 5), while y = 2(x + 3)² + 5, which is really y = 2(x - (-3))² + 5, has vertex (-3, 5). Sign errors here are the single most common mistake in this topic.

Vertex form is also the easiest form to graph by hand, because it is a sequence of transformations of the basic parabola y = x²: multiply by a (vertical stretch or compression, plus reflection if a < 0), then shift right or left by h, then shift up or down by k. Reading the graph as a stack of transformations makes sketching quick and makes it obvious why the vertex lands where it does.

Converting Between Forms (Completing the Square):
To rewrite y = ax² + bx + c in vertex form, complete the square on the x-terms. The procedure is always the same, and it is worth doing once carefully by hand.

Worked Example: Write y = 2x² - 12x + 11 in vertex form and identify the vertex.
• Factor the leading coefficient out of the x-terms: y = 2(x² - 6x) + 11.
• Take half of the coefficient of x (-6 → -3), square it (9), and add and subtract it inside: y = 2(x² - 6x + 9 - 9) + 11.
• Pull the subtracted term out of the parentheses, remembering to multiply by the 2: y = 2(x² - 6x + 9) - 18 + 11.
• Factor the perfect square and simplify: y = 2(x - 3)² - 7.
• Vertex: (3, -7), axis of symmetry x = 3, opens upward (a = 2 > 0), so the minimum value is -7.

Check with the standard-form formula: h = -b/(2a) = -(-12)/(2·2) = 12/4 = 3, and k = 2(3)² - 12(3) + 11 = 18 - 36 + 11 = -7. Both routes give the same answer, as they must.

The two forms are therefore not different objects but two views of the same object. Standard form is best when you know the coefficients from a model (cost per unit, initial height, and so on) and want the y-intercept and the direction of opening at a glance. Vertex form is best when you want the maximum or minimum and the axis of symmetry at a glance. A complete analysis of a parabola uses both: standard form to find the y-intercept and check the direction, vertex form (or the h/k formulas) to find the turning point, and either to find the x-intercepts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SOLVING QUADRATIC EQUATIONS (FINDING X-INTERCEPTS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The x-intercepts of y = ax² + bx + c are the points where the curve crosses the horizontal axis, which is exactly where y = 0. So finding x-intercepts and solving the quadratic equation ax² + bx + c = 0 are the same task. There are three standard methods, and which one you choose depends on the numbers and on what you want to know.

1. Factoring (Zero-Product Property):
   If A · B = 0, then A = 0 or B = 0.
   Example: x² - 5x + 6 = 0 → (x - 2)(x - 3) = 0 → x = 2 or x = 3.

Factoring is the fastest method when it works, and it is the only method that gives you a clean algebraic statement of the structure of the quadratic. The logic is the zero-product property: if a product of two numbers is zero, at least one of them must be zero. So once you have written ax² + bx + c as a product of two linear factors, each factor is set to zero and solved separately, giving the two x-intercepts in seconds. For y = x² - 5x + 6, the factorization (x - 2)(x - 3) tells you immediately that the parabola crosses at x = 2 and x = 3, and by symmetry its vertex must be halfway between them at x = 2.5.

The limitation of factoring is that it only works cleanly when the roots are rational and reasonably small. Most real applications produce quadratics whose roots involve square roots, and for those you should go straight to the quadratic formula rather than hunting for factors that do not exist in the integers.

2. The Square Root Property:
   If (x - h)² = d with d ≥ 0, then x - h = ±√d, so x = h ± √d.

This method is the natural companion of vertex form: once the quadratic is written as a(x - h)² + k = 0, isolating the square gives (x - h)² = -k/a, and taking square roots gives the two solutions, which are symmetric about x = h. This makes the symmetry of the parabola completely explicit  the two x-intercepts are always equidistant from the axis of symmetry. If -k/a < 0, the equation has no real solutions, which matches the fact that a vertex lying entirely above or below the axis means the parabola never crosses it.

3. Quadratic Formula (works for all quadratics):
   x = [-b ± √(b² - 4ac)] / (2a)

The quadratic formula solves every quadratic equation, regardless of whether the roots are rational, irrational, or complex. It is derived by completing the square on the general form ax² + bx + c = 0, and it is worth memorizing exactly, with the whole numerator over 2a  a very common error is to divide only the square-root term by 2a.

The Discriminant Δ = b² - 4ac tells how many real x-intercepts exist:
• Δ > 0: 2 distinct real x-intercepts (the parabola crosses the axis twice).
• Δ = 0: 1 real x-intercept (the vertex sits exactly on the x-axis).
• Δ < 0: 0 real x-intercepts (the parabola does not cross the x-axis).

The discriminant is the quantity under the square root, and it is the fastest way to answer "how many solutions should I expect?" before doing any real work. Geometrically, it is measuring how the vertex sits relative to the horizontal axis: when Δ > 0 the vertex is on the opposite side of the axis from the direction of opening, so the arms must cross it twice; when Δ = 0 the vertex is on the axis, so the curve just touches it; when Δ < 0 the vertex and the arms are on the same side, so the curve never reaches the axis. In applications, a negative discriminant is meaningful rather than a mistake: it means, for instance, that the projectile never reaches the ground within the model, or that the price never drives demand to exactly zero.

Worked Example 1: Find the vertex, y-intercept, and x-intercepts of y = x² - 4x - 5.
• Opens upward (a = 1 > 0), so the vertex is a minimum.
• Vertex: h = -(-4)/(2·1) = 4/2 = 2;  k = (2)² - 4(2) - 5 = 4 - 8 - 5 = -9. Vertex is (2, -9).
• Axis of symmetry: x = 2.
• y-intercept: set x = 0 → (0, -5).
• x-intercepts (set y = 0): x² - 4x - 5 = 0 → (x - 5)(x + 1) = 0 → x = 5 or x = -1 → (5, 0) and (-1, 0).
• Check the symmetry: the intercepts 5 and -1 are symmetric about 2, since 2 - (-1) = 3 and 5 - 2 = 3. This is exactly what the axis of symmetry predicts, and it is a good final check on every parabola you analyze.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. GRAPHING A PARABOLA: A FIVE-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A parabola is a curve, but it is a very rigid curve: it is completely determined by its vertex, its opening direction, its width, and its symmetry. That means a good sketch needs only a handful of correctly computed points, and the following procedure guarantees that you never miss one.

1. Determine the direction of opening from the sign of a, and note whether the vertex will be a maximum or a minimum.
2. Find the vertex (h, k), either by the formula h = -b/(2a) followed by substitution, or by completing the square into vertex form.
3. Find the y-intercept by setting x = 0, giving (0, c).
4. Find the x-intercepts by solving ax² + bx + c = 0, using the discriminant first to decide whether any exist.
5. Plot the vertex, intercepts, and one or two additional symmetric points (choose x-values one or two units to the left and right of the vertex), then draw the smooth U-shaped curve through them.

Step 5 is worth emphasizing because many sketches come out wrong for a purely mechanical reason: a parabola is not made of straight segments between the points you computed. The curve is smooth and symmetric, and the points on either side of the vertex must be mirror images of one another. If your left-side point and your right-side point are not equidistant from the axis of symmetry with the same height, something is wrong with the calculation, not with the drawing. When the x-intercepts do not exist (Δ < 0), the vertex plus the y-intercept plus two symmetric points are enough to sketch a faithful picture.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. APPLICATIONS: PROJECTILE MOTION & OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because the vertex is the highest point (when a < 0) or lowest point (when a > 0), finding the vertex solves maximum/minimum problems. This is the single most useful fact in the entire topic: every question of the form "what is the greatest..." or "what is the least..." that can be modeled by a quadratic reduces to locating a vertex. The geometry does the optimization for you.

Worked Example 2 (Projectile Height): A ball is thrown upward with height h(t) = -16t² + 64t + 5 (height in feet, time t in seconds).
1. When does it reach its maximum height?
   t = -b / (2a) = -64 / (2(-16)) = -64 / -32 = 2 seconds.
2. What is the maximum height?
   h(2) = -16(2)² + 64(2) + 5 = -64 + 128 + 5 = 69 feet.

The coefficient -16 deserves explanation. It is half of the acceleration due to gravity in feet per second squared (32 ft/s²), and it appears because the height of a freely falling object is h(t) = -½gt² + v₀t + h₀, which is a quadratic in t. The coefficient of t² is negative, so the parabola opens downward and the vertex is the highest point of the flight  exactly what we expect physically. Here the initial velocity is v₀ = 64 ft/s and the release height is h₀ = 5 ft, and the numbers cooperate nicely: the ball peaks at t = 2 s at 69 ft.

The same model answers the other natural questions. When does the ball hit the ground? Set h(t) = 0 and solve -16t² + 64t + 5 = 0 with the quadratic formula: t = [-64 ± √(4096 + 320)]/(-32) = [-64 ± √4416]/(-32), giving t ≈ 4.08 s (taking the positive root). What is the height after 1 second? h(1) = -16 + 64 + 5 = 53 ft, which is below the peak  and by symmetry, the ball is also at 53 ft at t = 3 s, since 1 and 3 are equidistant from the axis of symmetry t = 2. That symmetry check is a good habit in every projectile problem.

Worked Example 3 (Maximum Area): A farmer has 120 meters of fencing to enclose a rectangular pen against a barn (only 3 sides need fencing). Find the maximum area.
• Let x = width of the two fenced sides, so the length is 120 - 2x.
• Area A(x) = x(120 - 2x) = 120x - 2x² = -2x² + 120x.
• Vertex at x = -120 / (2(-2)) = -120 / (-4) = 30 meters.
• Maximum Area = A(30) = -2(30)² + 120(30) = -1800 + 3600 = 1,800 square meters.
• The other dimension is 120 - 2(30) = 60 meters, so the optimal pen is 30 m by 60 m.

This example is worth studying closely because it shows the two distinct skills in every optimization problem. The first skill is modeling: you must translate the verbal description into a quadratic. The constraint "120 meters of fencing for three sides" means 2x + L = 120, so L = 120 - 2x; the quantity to be maximized is area, which is width times length, so A = x(120 - 2x). The moment you multiply two quantities that both depend on x, a quadratic appears  this is the typical origin of quadratics in optimization. The second skill is solving: once you have A(x) = -2x² + 120x, the vertex formula gives the optimal width, and substitution gives the maximum area.

The result also carries a general lesson worth remembering: for a fixed perimeter, the rectangle of maximum area is a square. Here, the three fenced sides total 120 m, and the optimum splits them so that the two widths are 30 m each and the single length is 60 m  the pen that is twice as long as it is wide, which is the square-halved-against-the-barn analogue of that principle. Recognizing such patterns helps you sanity-check an answer, since a maximum area that comes out absurdly small or a width larger than the total fencing is a sign that the model or the algebra has gone wrong.

Worked Example 4 (Revenue Optimization): A company sells a product at price p and finds that the quantity demanded is q = 200 - 4p. Find the price that maximizes revenue.
• Revenue R = p · q = p(200 - 4p) = -4p² + 200p.
• Vertex at p = -200 / (2(-4)) = 25.
• Maximum revenue = -4(25)² + 200(25) = -2500 + 5000 = 2,500.
• At p = 25, the quantity demanded is q = 200 - 4(25) = 100 units, so R = 25 · 100 = 2,500, as a check.

Revenue problems are the business counterpart of the fencing problem, and they follow exactly the same logic: revenue is price times quantity, and when quantity is a linear function of price, revenue becomes a downward-opening quadratic in price. The vertex gives the revenue-maximizing price. The interpretation of the endpoints is also instructive: at p = 0 revenue is zero (you give the product away), and at p = 50 revenue is again zero (the demand model says nobody buys at that price). The maximum therefore lies strictly between the two x-intercepts, which is the geometric meaning of the vertex lying halfway between the roots.

In every one of these applications, the domain of the model is a practical restriction, not the whole real line. Time cannot be negative, dimensions cannot be negative, and quantity demanded cannot be negative. So after computing the vertex and the intercepts, always ask which portion of the parabola actually describes the situation, and report the answer only for values in that portion. A projectile's height function, for instance, is physically meaningful only from launch until impact, even though the parabola continues forever in both directions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• y = ax² + bx + c graphs as a parabola opening upward (a > 0) or downward (a < 0). The sign of a also tells you immediately whether the vertex is a minimum (a > 0) or a maximum (a < 0), which in applications is the difference between a lowest cost and a greatest height.

• The vertex x-coordinate is h = -b / (2a); plug h back into the equation to get k. The vertex is the turning point of the graph and the solution to every unconstrained optimization question the model can answer.

• Vertex form y = a(x - h)² + k displays the vertex directly as (h, k). Converting from standard form by completing the square is the standard algebraic bridge between the two forms, and both forms should give the same h and k.

• The axis of symmetry is the vertical line x = h. It is not decoration: it guarantees that the two x-intercepts are equidistant from it, that points on the graph come in mirror-image pairs, and that the vertex sits exactly halfway between the roots. Use it as a constant check on your work.

• x-intercepts are found by solving ax² + bx + c = 0, by factoring (fast when the roots are rational), by the square root property (natural from vertex form), or by the quadratic formula (always works). The formula is x = [-b ± √(b² - 4ac)] / (2a), with the entire numerator over 2a.

• The discriminant Δ = b² - 4ac counts the real x-intercepts before you do any work: Δ > 0 gives two, Δ = 0 gives one (vertex on the axis), and Δ < 0 gives none (the parabola never crosses the axis). A negative discriminant is a geometric statement about the graph, not an error.

• Optimization and projectile peak problems are solved by finding the vertex. Maximum area, maximum revenue, maximum height, and minimum cost all reduce to h = -b/(2a) followed by substitution, because the vertex is by definition the extreme value of a quadratic.

• Always respect the practical domain. Time, length, price, and quantity are usually restricted to non-negative or bounded intervals, so the algebraic solution must be interpreted against the real-world range of the variable before it is reported as the answer.

• The parabola is the fundamental nonlinear model: linear functions model constant rates of change, and quadratic functions model constant acceleration or constant second differences. Mastering the four features  opening direction, vertex, axis of symmetry, and intercepts  lets you analyze any quadratic relationship and answer the applied questions that come with it.
`,
  examples: [
    "Vertex of y = 2x² - 8x + 3: h = 8/4 = 2, k = 2(4) - 16 + 3 = -5 → vertex (2, -5), minimum value -5.",
    "Solve by factoring: x² + 7x + 12 = 0 → (x + 3)(x + 4) = 0 → x = -3 or x = -4.",
    "Quadratic formula on x² - 2x - 4 = 0: x = [2 ± √(4 + 16)]/2 = [2 ± √20]/2 = 1 ± √5.",
    "Discriminant of y = x² + 4x + 5: Δ = 16 - 20 = -4 < 0 → no real x-intercepts; vertex (-2, 1) is above the x-axis.",
    "Complete the square: y = x² - 6x + 4 → y = (x - 3)² - 5 → vertex (3, -5), axis x = 3.",
    "Minimum cost C(x) = x² - 10x + 40 occurs at x = 10/2 = 5 units, with C(5) = 25 - 50 + 40 = 15.",
    "Vertex form: y = -3(x - 1)² + 7 opens downward with maximum value 7 at x = 1, axis of symmetry x = 1.",
    "y-intercept of y = -2x² + 5x - 9 is (0, -9); the parabola opens downward, so the vertex lies above it.",
    "Projectile h(t) = -16t² + 96t peaks at t = 96/32 = 3 s with height h(3) = -144 + 288 = 144 ft.",
    "Fencing 40 m into a rectangular pen with 3 fenced sides: A(x) = x(40 - 2x) has its vertex at x = 10, giving a maximum area of 200 m².",
  ],
};

export default topic;