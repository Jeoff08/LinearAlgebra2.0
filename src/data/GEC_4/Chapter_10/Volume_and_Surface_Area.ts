const topic = {
  id: "volume-and-surface-area",
  title: "Volume and Surface Area",
  summary:
    "Volume measures the 3D capacity inside solids in cubic units, while surface area measures the total 2D area covering their outer faces in square units.",
  details: `
Three-dimensional solids—such as boxes, cans, cones, and balls—have two primary measurements: Volume (how much space is inside, measured in cubic units) and Surface Area (how much material covers the outside, measured in square units).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PRISMS AND CYLINDERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For any prism or cylinder with base area B and perpendicular height h:
  Volume: V = B × h

• Rectangular Solid (length l, width w, height h):
  - Volume: V = l × w × h
  - Surface Area: SA = 2lw + 2lh + 2wh

• Cube (side s):
  - Volume: V = s^3
  - Surface Area: SA = 6s^2

• Right Circular Cylinder (radius r, height h):
  - Volume: V = πr^2h
  - Surface Area: SA = 2πr^2 + 2πrh   (two circular bases + curved side)

Worked Example 1:
Find the volume and surface area of a cylindrical soup can with radius 4 cm and height 10 cm. (Leave in terms of π, then approximate with π ≈ 3.14.)
Step 1: Volume = π(4^2)(10) = 160π ≈ 502.4 cm^3.
Step 2: Surface Area = 2π(4^2) + 2π(4)(10) = 32π + 80π = 112π ≈ 351.68 cm^2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PYRAMIDS AND CONES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A pyramid or cone has exactly ONE-THIRD the volume of a prism or cylinder with the same base area B and height h:
  V = (1/3) × B × h

• Square-Based Pyramid (base side s, height h):
  V = (1/3) × s^2 × h

• Right Circular Cone (radius r, height h, slant height l = sqrt(r^2 + h^2)):
  - Volume: V = (1/3)πr^2h
  - Surface Area: SA = πr^2 + πrl

Worked Example 2:
A cone-shaped paper cup has radius 3 cm and height 8 cm. How much water can it hold? (Use π ≈ 3.14.)
Step 1: V = (1/3)π(3^2)(8) = (1/3)π(9)(8) = 24π ≈ 75.36 cm^3 (75.36 mL).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SPHERES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For a sphere (ball) with radius r:
• Volume: V = (4/3)πr^3
• Surface Area: SA = 4πr^2

Worked Example 3:
A basketball has a radius of 12 cm. Find its volume and surface area in terms of π.
Step 1: V = (4/3)π(12^3) = (4/3)π(1,728) = 2,304π cm^3 (≈ 7,238.2 cm^3).
Step 2: SA = 4π(12^2) = 4π(144) = 576π cm^2 (≈ 1,809.6 cm^2).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Volume is measured in cubic units (cm^3, m^3, ft^3); surface area is measured in square units (cm^2, m^2, ft^2).
• Prisms and cylinders: V = Bh.
• Pyramids and cones: V = (1/3)Bh.
• Sphere: V = (4/3)πr^3 and SA = 4πr^2.
• Surface area equals the sum of the areas of all outer faces and curved surfaces.
`,
  examples: [
    "A shipping box 5 m × 3 m × 2 m has volume 30 m^3 and surface area 2(15 + 10 + 6) = 62 m^2.",
    "A cube with edge 4 in. has volume 4^3 = 64 in.^3 and surface area 6(4^2) = 96 in.^2.",
    "A cylinder with radius 5 cm and height 12 cm has volume π(25)(12) = 300π ≈ 942.5 cm^3.",
    "A square pyramid with base 6 m × 6 m and height 10 m has volume (1/3)(36)(10) = 120 m^3.",
    "A sphere of radius 3 ft has volume (4/3)π(27) = 36π ft^3 and surface area 4π(9) = 36π ft^2.",
  ],
};

export default topic;
