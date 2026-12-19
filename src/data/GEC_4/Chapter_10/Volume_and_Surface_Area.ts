// filename: volume-and-surface-area.ts

const topic = {
  id: "volume-and-surface-area",
  title: "Volume and Surface Area",
  summary:
    "Volume measures the 3D capacity inside solids in cubic units, while surface area measures the total 2D area covering their outer faces in square units.",
  details: `
Three-dimensional solids such as boxes, cans, cones, and balls have two primary measurements: Volume (how much space is inside, measured in cubic units) and Surface Area (how much material covers the outside, measured in square units). The two measurements answer different questions about the same object, and keeping them straight is the first skill in this topic. Volume tells you how much water a can holds; surface area tells you how much metal is needed to make the can. Volume is a three-dimensional quantity (cubic units), and surface area is a two-dimensional quantity (square units). A solid can have a large volume and a small surface area (a sphere) or a small volume and a large surface area (a long, thin sheet), and the two properties are independent of each other.

The distinction between volume and surface area is worth emphasizing because it is the source of most of the errors in the topic. Students often compute one when the other is asked, or report a volume in square units, or a surface area in cubic units. The units are the warning sign: cubic units (cm³, m³, ft³) signal a volume, and square units (cm², m², ft²) signal a surface area. Reading the units of the answer is a quick check on whether the right measurement was computed, and the check is worth performing on every problem.

The organizing idea of the topic is the base-area-times-height formula. For any prism or cylinder, the volume is the base area B multiplied by the height h: V = B × h. This single formula covers rectangular solids, cubes, and cylinders, because each of them is a shape whose cross-section is constant from bottom to top. The formula is a generalization of the rectangle-area formula from the area topic: a prism is a rectangle extended into the third dimension, and its volume is the base area multiplied by the height. The rectangular solid and cube formulas are special cases of the prism formula, and the cylinder formula is the same formula with a circular base.

The pyramid and cone formulas are the second organizing idea. A pyramid or cone has exactly one-third the volume of a prism or cylinder with the same base area and height: V = (1/3) × B × h. The one-third factor is not arbitrary it is the result of a geometric argument (the pyramid can be dissected into three congruent pieces, or the cone is the limit of a stack of thin cylinders) and it is the same factor for every pyramid and every cone, regardless of the shape of the base. A square pyramid, a triangular pyramid, and a circular cone all have volume one-third of their corresponding prism or cylinder, and the formula is worth remembering as "one-third of the prism formula."

The sphere formulas are the third organizing idea, and they are the ones that do not follow from the prism or pyramid pattern. The volume of a sphere is (4/3)πr³, and the surface area is 4πr². The two formulas are related (the derivative of the volume with respect to r is the surface area), and they are both worth memorizing because spheres appear constantly in problems and in nature. The (4/3) factor and the 4 factor are the constants that make the formulas work, and they are worth remembering as part of the formulas rather than deriving them each time.

This topic covers the distinction between volume and surface area, the prism and cylinder formulas (V = Bh and SA = 2B + lateral area), the rectangular solid and cube formulas, the cylinder formulas, the pyramid and cone formulas (V = (1/3)Bh and the cone's surface area), the sphere formulas (V = (4/3)πr³ and SA = 4πr²), the slant height of a cone and its role in the surface area formula, the relationship between the prism and pyramid formulas, and a set of common errors that produce wrong volumes, wrong surface areas, or wrong units.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PRISMS AND CYLINDERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For any prism or cylinder with base area B and perpendicular height h:
  Volume: V = B × h

The prism formula is the most general of the volume formulas, and it is worth understanding as a generalization of the area formula. A prism is a shape with a constant cross-section: every horizontal slice through the prism has the same shape and area. The volume is therefore the base area multiplied by the height, because the prism is a stack of identical slices. A cylinder is the special case where the base is a circle, and the formula V = Bh becomes V = πr²h.

- Rectangular Solid (length l, width w, height h):
  - Volume: V = l × w × h
  - Surface Area: SA = 2lw + 2lh + 2wh

- Cube (side s):
  - Volume: V = s³
  - Surface Area: SA = 6s²

- Right Circular Cylinder (radius r, height h):
  - Volume: V = πr²h
  - Surface Area: SA = 2πr² + 2πrh   (two circular bases + curved side)

The surface area formulas are worth understanding as sums of the areas of the individual faces. A rectangular solid has six faces: two of length × width, two of length × height, and two of width × height. The surface area is the sum of those six face areas, which is why the formula is 2lw + 2lh + 2wh. A cube has six identical square faces, so its surface area is 6s². A cylinder has two circular bases (each of area πr²) and a curved side (which unrolls to a rectangle of dimensions 2πr by h, with area 2πrh), so its surface area is 2πr² + 2πrh.

The lateral area is the surface area minus the bases, and it is worth knowing as a separate quantity because some problems ask for it. For a rectangular solid, the lateral area is 2lh + 2wh (the four side faces). For a cylinder, the lateral area is 2πrh (the curved side only). The total surface area is the lateral area plus the base areas, and the distinction is worth keeping in mind because "surface area" usually means the total, while "lateral area" means the sides only.

Worked Example 1 (Volume and surface area of a rectangular solid): A shipping box is 5 m long, 3 m wide, and 2 m high. Find its volume and surface area.
- Volume: V = l × w × h = 5 × 3 × 2 = 30 m³.
- Surface area: SA = 2lw + 2lh + 2wh = 2(15) + 2(10) + 2(6) = 30 + 20 + 12 = 62 m².
- Interpretation: the box holds 30 cubic meters and has 62 square meters of surface.

The example is the standard rectangular-solid computation. The volume is the product of the three dimensions, and the surface area is the sum of the six face areas. The example is worth studying because the rectangular solid is the most familiar 3D shape, and because the two formulas are easy to verify by counting the faces.

Worked Example 2 (Volume and surface area of a cube): A cube has an edge of 4 inches. Find its volume and surface area.
- Volume: V = s³ = 4³ = 64 in.³.
- Surface area: SA = 6s² = 6(16) = 96 in.².
- Interpretation: the cube holds 64 cubic inches and has 96 square inches of surface.

The example shows the cube formulas as special cases of the rectangular-solid formulas. The volume is the side cubed, and the surface area is six times the side squared. The example is worth studying because the cube is the simplest 3D shape, and because the formulas are the simplest of the topic.

Worked Example 3 (Volume and surface area of a cylinder): Find the volume and surface area of a cylindrical soup can with radius 4 cm and height 10 cm. (Leave in terms of π, then approximate with π ≈ 3.14.)
- Step 1: Volume = π(4²)(10) = 160π ≈ 502.4 cm³.
- Step 2: Surface Area = 2π(4²) + 2π(4)(10) = 32π + 80π = 112π ≈ 351.68 cm².
- Interpretation: the can holds about 502.4 cm³ and has about 351.68 cm² of surface.

The example is the standard cylinder computation. The volume is πr²h, and the surface area is 2πr² + 2πrh. The example is worth studying because the soup can is a familiar real-world object, and because the two-part surface area formula (bases plus curved side) is worth practicing.

Worked Example 4 (Lateral area of a cylinder): A cylinder has a radius of 5 cm and a height of 12 cm. Find its lateral area and total surface area.
- Lateral area: LA = 2πrh = 2π(5)(12) = 120π ≈ 376.99 cm².
- Base area: 2πr² = 2π(25) = 50π ≈ 157.08 cm².
- Total surface area: SA = LA + 2πr² = 120π + 50π = 170π ≈ 534.07 cm².
- Interpretation: the curved side has about 377 cm², and the total surface is about 534 cm².

The example distinguishes the lateral area from the total surface area. The lateral area is the curved side only, and the total surface area adds the two circular bases. The example is worth studying because the distinction is a common source of confusion, and because the two quantities are both useful depending on the problem.

Worked Example 5 (Volume of a cylinder with a given diameter): A cylindrical tank has a diameter of 10 m and a height of 6 m. Find its volume.
- Step 1: The radius is half the diameter: r = 10/2 = 5 m.
- Step 2: V = πr²h = π(5²)(6) = 150π ≈ 471.24 m³.
- Interpretation: the tank holds about 471.24 cubic meters.

The example shows the diameter-to-radius conversion in a volume problem. The diameter must be halved before the volume formula is applied, and the example is worth studying because using the diameter directly in the formula would produce a volume that is four times too large.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PYRAMIDS AND CONES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A pyramid or cone has exactly ONE-THIRD the volume of a prism or cylinder with the same base area B and height h:
  V = (1/3) × B × h

The one-third factor is the defining feature of the pyramid and cone formulas, and it is worth understanding as a relationship between the pointed solids and the flat-topped solids. A pyramid fits inside a prism with the same base and height, and it occupies exactly one-third of the prism's volume. The same is true for a cone inside a cylinder. The relationship is exact, not approximate, and it holds for every pyramid and every cone, regardless of the shape of the base.

- Square-Based Pyramid (base side s, height h):
  V = (1/3) × s² × h

- Right Circular Cone (radius r, height h, slant height l = √(r² + h²)):
  - Volume: V = (1/3)πr²h
  - Surface Area: SA = πr² + πrl

The cone's surface area formula is worth a note because it involves the slant height l, not the vertical height h. The slant height is the distance from the apex of the cone to a point on the rim of the base, and it is computed from the radius and height using the Pythagorean theorem: l = √(r² + h²). The lateral surface area of a cone is πrl (not πrh), and the total surface area is the base area πr² plus the lateral area πrl. The distinction between slant height and vertical height is the most common source of error in cone surface area problems.

The slant height is the hypotenuse of a right triangle whose legs are the radius and the vertical height. The right triangle has r and h as legs, and l as the hypotenuse, so the Pythagorean theorem gives l² = r² + h². The computation of l is worth practicing because it is the first step of every cone surface area problem, and because it connects the cone topic to the Pythagorean theorem from the triangles topic.

Worked Example 6 (Volume of a cone): A cone-shaped paper cup has radius 3 cm and height 8 cm. How much water can it hold? (Use π ≈ 3.14.)
- Step 1: V = (1/3)π(3²)(8) = (1/3)π(9)(8) = 24π ≈ 75.36 cm³ (75.36 mL).
- Interpretation: the cup holds about 75.36 mL of water.

The example is the standard cone volume computation. The radius and height are substituted into the formula, and the result is one-third of the corresponding cylinder's volume. The example is worth studying because the paper cup is a familiar object, and because the one-third factor is the key to the computation.

Worked Example 7 (Volume of a square pyramid): A square pyramid has a base side of 6 m and a height of 10 m. Find its volume.
- Step 1: Base area B = s² = 6² = 36 m².
- Step 2: V = (1/3) × B × h = (1/3)(36)(10) = 120 m³.
- Interpretation: the pyramid has a volume of 120 cubic meters.

The example shows the square-pyramid volume computation. The base area is computed first, and then the one-third formula is applied. The example is worth studying because the pyramid is the most familiar pointed solid, and because the base-area step is the same as in the prism formula.

Worked Example 8 (Surface area of a cone): A cone has a radius of 3 cm and a height of 4 cm. Find its slant height and total surface area.
- Step 1: Slant height l = √(r² + h²) = √(9 + 16) = √25 = 5 cm.
- Step 2: Base area = πr² = π(9) = 9π cm².
- Step 3: Lateral area = πrl = π(3)(5) = 15π cm².
- Step 4: Total surface area = 9π + 15π = 24π ≈ 75.4 cm².
- Interpretation: the cone has a total surface area of about 75.4 cm².

The example shows the cone surface area computation in full. The slant height is found first using the Pythagorean theorem, and then the base area and lateral area are computed and added. The example is worth studying because the slant height is the step that students most often forget, and because the 3-4-5 triangle makes the computation clean.

Worked Example 9 (Cone with a non-triple slant height): A cone has a radius of 5 cm and a height of 9 cm. Find its total surface area. (Use π ≈ 3.14.)
- Step 1: Slant height l = √(25 + 81) = √106 ≈ 10.30 cm.
- Step 2: Base area = π(25) = 25π ≈ 78.5 cm².
- Step 3: Lateral area = π(5)(10.30) ≈ 51.5π ≈ 161.8 cm².
- Step 4: Total surface area ≈ 78.5 + 161.8 = 240.3 cm².
- Interpretation: the cone has a total surface area of about 240.3 cm².

The example shows a cone surface area computation with a non-integer slant height. The slant height is a square root that does not simplify, so the computation involves a decimal approximation. The example is worth studying because most real-world cones do not have integer slant heights, and because the rounding at the end is the standard practice.

Worked Example 10 (Comparing cone and cylinder volumes): A cone and a cylinder have the same radius (3 cm) and the same height (6 cm). Compare their volumes.
- Cylinder: V = π(3²)(6) = 54π ≈ 169.65 cm³.
- Cone: V = (1/3)π(3²)(6) = 18π ≈ 56.55 cm³.
- Ratio: the cone's volume is exactly one-third of the cylinder's volume (18π/54π = 1/3).
- Interpretation: three cones of water would fill the cylinder.

The example shows the one-third relationship between a cone and a cylinder with the same base and height. The ratio is exact, and the example is worth studying because it makes the one-third factor concrete, and because the "three cones fill the cylinder" image is a memorable way to remember the relationship.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SPHERES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a sphere (ball) with radius r:
- Volume: V = (4/3)πr³
- Surface Area: SA = 4πr²

The sphere formulas are the ones that do not follow from the prism or pyramid patterns, and they are worth memorizing as a pair. The volume is (4/3)πr³, and the surface area is 4πr². The two formulas are related: the derivative of the volume with respect to r is the surface area, which is a consequence of the fact that the surface area is the rate at which the volume grows as the radius increases. The relationship is a nice check on the formulas, and it is worth knowing because it connects the sphere to the calculus of rates.

The surface area formula 4πr² has a clean interpretation: it is four times the area of a great circle (a circle through the center of the sphere, with area πr²). The factor of 4 is exact, not approximate, and it is one of the surprising facts about spheres the surface area of a sphere is exactly four times the area of its shadow. The interpretation is worth remembering because it makes the formula more than an arbitrary constant.

The sphere's volume formula is the one that does not reduce to a simple relationship with the other solids, and it is worth treating as a standalone fact. The (4/3)πr³ formula gives the volume of the sphere directly, and the (4/3) factor is the constant that makes it work. The formula is worth memorizing because spheres appear constantly in problems, and because the volume of a hemisphere (half a sphere) is (2/3)πr³, which is a useful derived result.

Worked Example 11 (Volume and surface area of a sphere): A basketball has a radius of 12 cm. Find its volume and surface area in terms of π.
- Step 1: V = (4/3)π(12³) = (4/3)π(1,728) = 2,304π cm³ (≈ 7,238.2 cm³).
- Step 2: SA = 4π(12²) = 4π(144) = 576π cm² (≈ 1,809.6 cm²).
- Interpretation: the basketball has a volume of about 7,238 cm³ and a surface area of about 1,810 cm².

The example is the standard sphere computation. The volume is (4/3)πr³, and the surface area is 4πr². The example is worth studying because the basketball is a familiar object, and because the two formulas are both used in the same problem.

Worked Example 12 (Sphere with a given diameter): A sphere has a diameter of 10 cm. Find its volume and surface area. (Use π ≈ 3.14.)
- Step 1: The radius is half the diameter: r = 10/2 = 5 cm.
- Step 2: V = (4/3)π(5³) = (4/3)π(125) = (500/3)π ≈ 523.6 cm³.
- Step 3: SA = 4π(5²) = 4π(25) = 100π ≈ 314.2 cm².
- Interpretation: the sphere has a volume of about 523.6 cm³ and a surface area of about 314.2 cm².

The example shows the diameter-to-radius conversion in a sphere problem. The diameter must be halved before the formulas are applied, and the example is worth studying because using the diameter directly would produce a volume that is eight times too large (since (2r)³ = 8r³) and a surface area that is four times too large.

Worked Example 13 (Hemisphere): A hemisphere (half-sphere) has a radius of 6 cm. Find its volume and its curved surface area.
- Volume: V = (1/2)(4/3)π(6³) = (2/3)π(216) = 144π ≈ 452.4 cm³.
- Curved surface area: half of the sphere's surface area = (1/2)(4π(6²)) = 2π(36) = 72π ≈ 226.2 cm².
- Total surface area (including the flat base): 72π + π(6²) = 72π + 36π = 108π ≈ 339.3 cm².
- Interpretation: the hemisphere has a volume of about 452.4 cm³ and a total surface area of about 339.3 cm².

The example shows the hemisphere computation. The volume is half the sphere's volume, and the curved surface area is half the sphere's surface area, but the total surface area includes the flat circular base. The example is worth studying because the distinction between curved surface area and total surface area is easy to miss, and because the hemisphere is a common real-world shape (a dome, a bowl).

Worked Example 14 (Comparing sphere volume and surface area): A sphere has a radius of 3 ft. Find its volume and surface area, and note that they are numerically equal.
- Volume: V = (4/3)π(3³) = (4/3)π(27) = 36π ft³.
- Surface area: SA = 4π(3²) = 4π(9) = 36π ft².
- The two values are numerically equal (36π) but have different units (ft³ vs. ft²).
- Interpretation: the sphere's volume and surface area are numerically equal, which happens when r = 3 (since (4/3)r³ = 4r² implies r = 3).

The example shows a sphere whose volume and surface area are numerically equal. The equality is a coincidence of the radius being 3, and the example is worth studying because it is a memorable curiosity, and because the units are a reminder that the two quantities are fundamentally different despite the numerical coincidence.

Worked Example 15 (Sphere with a non-integer radius): A sphere has a radius of 2.5 cm. Find its volume and surface area. (Use π ≈ 3.14.)
- Volume: V = (4/3)π(2.5³) = (4/3)π(15.625) = (62.5/3)π ≈ 20.833π ≈ 65.4 cm³.
- Surface area: SA = 4π(2.5²) = 4π(6.25) = 25π ≈ 78.5 cm².
- Interpretation: the sphere has a volume of about 65.4 cm³ and a surface area of about 78.5 cm².

The example shows a sphere computation with a decimal radius. The formulas are the same, and the computation involves a decimal cube. The example is worth studying because real-world measurements are often decimals, and because the arithmetic with decimals is worth practicing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CHOOSING THE RIGHT FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The formulas in this topic are not interchangeable, and the choice among them depends on the shape of the solid and the measurement that is asked for.

• Use V = Bh for prisms and cylinders, where B is the base area and h is the perpendicular height. The formula applies to rectangular solids, cubes, and cylinders, and to any prism whose cross-section is constant.

• Use V = (1/3)Bh for pyramids and cones, where B is the base area and h is the perpendicular height. The formula applies to square pyramids, triangular pyramids, and circular cones, and the one-third factor is the same for all of them.

• Use V = (4/3)πr³ and SA = 4πr² for spheres. The formulas are standalone and do not follow from the prism or pyramid patterns.

• Use SA = 2lw + 2lh + 2wh for rectangular solids, SA = 6s² for cubes, and SA = 2πr² + 2πrh for cylinders. The surface area formulas are sums of the face areas.

• Use SA = πr² + πrl for cones, where l is the slant height (not the vertical height). The slant height is computed as l = √(r² + h²).

• Report the answer in the correct units: cubic units for volume, square units for surface area. The units are the warning sign for whether the right measurement was computed.

Worked Example 16 (Choosing the formula): For each situation, state which formula is appropriate and explain why.
- A rectangular box 4 m × 3 m × 2 m, find the volume: V = lwh = 24 m³, because the solid is a rectangular prism.
- A cylindrical tank with radius 2 m and height 5 m, find the volume: V = πr²h = 20π ≈ 62.83 m³, because the solid is a cylinder.
- A cone with radius 3 cm and height 7 cm, find the volume: V = (1/3)πr²h = 21π ≈ 65.97 cm³, because the solid is a cone.
- A sphere with radius 4 in., find the surface area: SA = 4πr² = 64π ≈ 201.06 in.², because the solid is a sphere.
- A cone with radius 3 cm and height 4 cm, find the surface area: SA = πr² + πrl = 9π + 15π = 24π ≈ 75.4 cm² (with l = 5), because the solid is a cone and the slant height is needed.

The example shows the choice of formula applied to five situations. In each case, the choice follows from the shape of the solid and the measurement that is asked for. The example is worth studying because the choice is a decision, not a formula, and because the decision should be made before the arithmetic is performed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from using the wrong formula, confusing volume and surface area, or misapplying the slant height.

• Confusing volume and surface area. Volume is the space inside (cubic units), and surface area is the material on the outside (square units). Computing one when the other is asked produces a wrong answer, and the units are the warning sign.

• Forgetting the one-third factor in the pyramid and cone formulas. The pyramid or cone volume is (1/3)Bh, not Bh. Omitting the one-third factor produces an answer that is three times too large.

• Using the vertical height instead of the slant height in the cone's surface area formula. The lateral surface area of a cone is πrl, where l is the slant height, not πrh. Using the vertical height produces an answer that is too small.

• Using the diameter instead of the radius in the sphere formulas. The formulas are (4/3)πr³ and 4πr², and using the diameter gives a volume that is eight times too large and a surface area that is four times too large.

• Forgetting to take the square root when finding the slant height. The slant height is l = √(r² + h²), not r² + h². Stopping at the sum leaves the answer in squared units and is wrong.

• Forgetting to include the base in the cylinder's surface area. The total surface area is 2πr² + 2πrh, not just 2πrh. Omitting the bases produces an answer that is too small.

• Mixing up the formulas for the rectangular solid and the cylinder. The rectangular solid uses l, w, and h, while the cylinder uses r and h. Using the wrong set of dimensions produces a wrong answer.

• Forgetting to halve the diameter before applying the formulas. The radius is half the diameter, and the formulas require the radius. Using the diameter directly produces answers that are too large.

• Reporting the answer without units or with the wrong units. A volume answer must have cubic units (cm³, m³, ft³), and a surface area answer must have square units (cm², m², ft²). A number without units is incomplete.

• Rounding too early in a multi-step problem. Rounding the intermediate results can accumulate error, especially when π and square roots are involved. Carry extra digits through the intermediate steps and round only the final answer.

• Assuming the solid is a prism when it is a pyramid. A pyramid has a pointed top, and its volume is one-third of the corresponding prism. Assuming it is a prism produces an answer that is three times too large.

• Forgetting that the hemisphere's total surface area includes the flat base. The curved surface area is half the sphere's surface area, but the total surface area adds the area of the circular base.

Every one of these errors disappears if the correct formula is identified before the computation is performed, the radius-versus-diameter conversion is checked, and the answer is verified against the expected magnitude and units.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Volume is measured in cubic units (cm³, m³, ft³); surface area is measured in square units (cm², m², ft²). The units are the quickest check on whether the right measurement was computed.

• Prisms and cylinders: V = Bh, where B is the base area and h is the perpendicular height. The formula applies to rectangular solids, cubes, and cylinders.

• Pyramids and cones: V = (1/3)Bh. The one-third factor is exact, and it reflects the fact that a pyramid or cone fits inside the corresponding prism or cylinder and occupies exactly one-third of its volume.

• Sphere: V = (4/3)πr³ and SA = 4πr². The formulas are standalone and do not follow from the prism or pyramid patterns.

• Surface area equals the sum of the areas of all outer faces and curved surfaces. For a rectangular solid, SA = 2lw + 2lh + 2wh; for a cube, SA = 6s²; for a cylinder, SA = 2πr² + 2πrh.

• The cone's surface area is SA = πr² + πrl, where l is the slant height (not the vertical height). The slant height is computed as l = √(r² + h²).

• The lateral area is the surface area minus the bases. For a cylinder, the lateral area is 2πrh; for a rectangular solid, it is 2lh + 2wh.

• The radius is half the diameter, and the formulas require the radius. Using the diameter directly produces answers that are too large by a factor of 8 (volume) or 4 (surface area).

• The one-third factor in the pyramid and cone formulas is worth remembering as "one-third of the prism formula." Three cones of water fill a cylinder with the same base and height.

• The sphere's surface area is exactly four times the area of its great circle, and its volume is the derivative-related companion to the surface area.

• The distinction between volume and surface area is the conceptual core of the topic: volume is a 3D measure of capacity, and surface area is a 2D measure of covering. They answer different questions, use different units, and are computed with different formulas.

• The choice among the prism, pyramid, cylinder, cone, and sphere formulas depends on the shape of the solid and the measurement that is asked for. The choice is a decision, not a formula, and the decision determines whether the answer is in cubic units or square units.
`,
  examples: [
    "A shipping box 5 m × 3 m × 2 m has volume 30 m³ and surface area 2(15 + 10 + 6) = 62 m².",
    "A cube with edge 4 in. has volume 4³ = 64 in.³ and surface area 6(4²) = 96 in.².",
    "A cylinder with radius 5 cm and height 12 cm has volume π(25)(12) = 300π ≈ 942.5 cm³.",
    "A cylinder with radius 5 cm and height 12 cm has surface area 2π(25) + 2π(5)(12) = 50π + 120π = 170π ≈ 534.1 cm².",
    "A square pyramid with base 6 m × 6 m and height 10 m has volume (1/3)(36)(10) = 120 m³.",
    "A cone with radius 3 cm and height 8 cm has volume (1/3)π(9)(8) = 24π ≈ 75.36 cm³.",
    "A cone with radius 3 cm and height 4 cm has slant height 5 cm and surface area 9π + 15π = 24π ≈ 75.4 cm².",
    "A sphere of radius 3 ft has volume (4/3)π(27) = 36π ft³ and surface area 4π(9) = 36π ft².",
    "A sphere of radius 12 cm has volume 2,304π ≈ 7,238.2 cm³ and surface area 576π ≈ 1,809.6 cm².",
    "A sphere with diameter 10 cm has radius 5 cm, volume (500/3)π ≈ 523.6 cm³, and surface area 100π ≈ 314.2 cm².",
    "A hemisphere with radius 6 cm has volume 144π ≈ 452.4 cm³ and total surface area 108π ≈ 339.3 cm².",
    "A cone and a cylinder with the same radius (3 cm) and height (6 cm) have volumes 18π and 54π, so the cone is exactly one-third of the cylinder.",
    "The cone's lateral area is πrl, not πrh; using the vertical height instead of the slant height produces an answer that is too small.",
    "The slant height is l = √(r² + h²), not r² + h²; stopping at the sum leaves the answer in squared units.",
    "Using the diameter instead of the radius in the sphere formulas gives a volume that is 8 times too large and a surface area that is 4 times too large.",
    "The cylinder's total surface area includes the two circular bases: SA = 2πr² + 2πrh, not just 2πrh.",
    "The pyramid or cone volume is (1/3)Bh, not Bh; omitting the one-third factor gives an answer that is 3 times too large.",
    "The rectangular solid's surface area is the sum of six faces: 2lw + 2lh + 2wh.",
    "The cube's surface area is 6s² because a cube has six identical square faces.",
    "A sphere with radius 3 has numerically equal volume and surface area (36π), but the units differ (ft³ vs. ft²).",
    "The sphere's surface area 4πr² is exactly four times the area of its great circle πr².",
    "The derivative of the sphere's volume (4/3)πr³ with respect to r is the surface area 4πr², which connects the two formulas.",
    "A hemisphere's total surface area includes the flat circular base: SA = 2πr² + πr² = 3πr².",
    "Volume answers are in cubic units (cm³, m³, ft³), and surface area answers are in square units (cm², m², ft²).",
    "A pyramid has a pointed top and one-third the volume of the corresponding prism; assuming it is a prism gives an answer that is 3 times too large.",
    "Rounding π too early in a multi-step volume problem can accumulate error; carry extra digits through the intermediate steps and round only the final answer.",
  ],
};

export default topic;