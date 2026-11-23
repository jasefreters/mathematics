/* Stage 3 Year A – Unit 19: Shapes, angles and time. I do and We do steps for 5F's six compressed lessons.
   Shapes are drawn in a 0–100 box (y runs down). */
(function () {
  window.UNITS = window.UNITS || [];

  // ---------- shapes
  const TRI = [
    { lab: "A", pts: [[5, 90], [95, 90], [50, 12]], ticks: [[0, 1, 1], [1, 2, 1], [2, 0, 1]] },
    { lab: "B", pts: [[10, 90], [90, 90], [10, 10]], ticks: [[0, 1, 1], [0, 2, 1]], right: [[0, 1, 2]] },
    { lab: "C", pts: [[5, 90], [95, 90], [30, 15]] },
    { lab: "D", pts: [[25, 92], [75, 92], [50, 5]], ticks: [[1, 2, 1], [2, 0, 1]] },
    { lab: "E", pts: [[10, 90], [95, 90], [10, 35]], right: [[0, 1, 2]] },
    { lab: "F", pts: [[0, 85], [100, 85], [30, 50]] },
  ];
  const bySides = [0, 1, 2, 1, 2, 2];   // equilateral, isosceles, scalene
  const byAngles = [0, 1, 0, 0, 1, 2];  // acute, right, obtuse
  const tri = cats => TRI.map((t, i) => Object.assign({}, t, { cat: cats[i] }));

  const SQUARE = { pts: [[15, 15], [85, 15], [85, 85], [15, 85]], ticks: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 1]], right: [[0, 1, 3], [1, 2, 0], [2, 3, 1], [3, 0, 2]] };
  const RECT = { pts: [[0, 25], [100, 25], [100, 75], [0, 75]], ticks: [[0, 1, 2], [2, 3, 2], [1, 2, 1], [3, 0, 1]], right: [[0, 1, 3], [1, 2, 0], [2, 3, 1], [3, 0, 2]] };
  const RHOMBUS = { pts: [[50, 0], [80, 50], [50, 100], [20, 50]], ticks: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 1]] };
  const HEX = { pts: [[98, 50], [74, 8.4], [26, 8.4], [2, 50], [26, 91.6], [74, 91.6]] };
  const HEX_IRR = { pts: [[10, 30], [60, 5], [95, 40], [80, 90], [30, 95], [5, 65]] };
  const PENT = { pts: [[50, 4], [95.65, 37.17], [78.21, 90.83], [21.79, 90.83], [4.35, 37.17]] };
  const OCT = { pts: [[96.2, 69.1], [69.1, 96.2], [30.9, 96.2], [3.8, 69.1], [3.8, 30.9], [30.9, 3.8], [69.1, 3.8], [96.2, 30.9]] };
  const EQ = TRI[0];

  // Numberless protractor: a full turn split into 36 equal parts.
  let spokes = "";
  for (let k = 0; k < 36; k++) {
    const a = k * 10 * Math.PI / 180;
    spokes += '<line x1="200" y1="200" x2="' + (200 + 170 * Math.cos(a)).toFixed(1) + '" y2="' + (200 - 170 * Math.sin(a)).toFixed(1) + '" stroke="#5A6885" stroke-width="' + (k % 9 === 0 ? 3 : 1) + '"/>';
  }
  for (let k = 0; k < 360; k++) {
    const a = k * Math.PI / 180, l = k % 10 === 0 ? 0 : 6;
    spokes += '<line x1="' + (200 + 170 * Math.cos(a)).toFixed(1) + '" y1="' + (200 - 170 * Math.sin(a)).toFixed(1) + '" x2="' + (200 + (176 + l) * Math.cos(a)).toFixed(1) + '" y2="' + (200 - (176 + l) * Math.sin(a)).toFixed(1) + '" stroke="#17233F" stroke-width="0.8"/>';
  }
  const NUMBERLESS = '<svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="182" fill="#FFF6C7" stroke="#17233F" stroke-width="2"/>' + spokes +
    '<text x="380" y="196" text-anchor="end" style="font-size:16px;font-weight:700">0°</text><text x="206" y="42" style="font-size:16px;font-weight:700">90°</text><text x="22" y="196" style="font-size:16px;font-weight:700">180°</text><text x="206" y="372" style="font-size:16px;font-weight:700">270°</text></svg>';

  const TIMETABLE = [["Sydney", "07:00"], ["Gosford", "08:30"], ["Newcastle", "09:30"], ["Gloucester", "11:30"], ["Wauchope", "13:45"], ["Kempsey", "14:30"], ["Coffs Harbour", "16:00"], ["Grafton", "17:15"], ["Casino", "18:45"]];

  window.UNITS.push({
    id: "u19",
    label: "Unit 19",
    eyebrow: "Year 5 · Stage 3 Year A · Unit 19",
    title: "Shapes, angles and time",
    li: "We are learning about shapes, angles and time durations.",
    source: "Adapted from NSW Department of Education Mathematics Stage 3 Year A Unit 19. © State of New South Wales (Department of Education), CC BY 4.0.",
    lessons: [
      // ======================================================= LESSON 1
      {
        title: "Classifying triangles and quadrilaterals",
        sc: ["I can name triangles by their equal sides.", "I can classify triangles and quadrilaterals in two ways.", "I can justify how shapes belong to several families."],
        ido: [
          { title: "Angle types", hint: "Drag", say: "We sort triangles by their angles, so let's revise angle types. Drag the arm and watch the name change.",
            tool: { kind: "angle", start: 50, presets: [[45, "Acute"], [90, "Right"], [130, "Obtuse"]] },
            answer: "Acute is less than 90°. A right angle is exactly 90°. Obtuse is between 90° and 180°." },
          { title: "Triangles by their sides", hint: "Tap", say: "Equal sides have matching dash marks. Tap each triangle to name it.",
            tool: { kind: "reveal", cols: 3, shapes: [
              Object.assign({}, TRI[0], { lab: "", name: "Equilateral" }), Object.assign({}, TRI[3], { lab: "", name: "Isosceles" }), Object.assign({}, TRI[2], { lab: "", name: "Scalene" })],
              notes: ["**Equilateral**: 3 equal sides and 3 equal angles. Latin *aequus* 'equal' + *latus* 'side'.", "**Isosceles**: 2 equal sides. The angles opposite them are equal. Greek *isos* 'equal'.", "**Scalene**: no equal sides and no equal angles. Greek *skalenos* 'uneven'."] },
            answer: "Equilateral – 3 equal sides. Isosceles – 2 equal sides. Scalene – no equal sides." },
          { title: "One triangle, two names", hint: "Watch", say: "A triangle can be named by its sides and by its angles.",
            tool: { kind: "steps", fig: { shape: { pts: [[60, 230], [260, 230], [60, 30]], ticks: [[0, 1, 1], [0, 2, 1]], right: [[0, 1, 2]] }, w: 320, h: 260 },
              items: ["Look at the sides. The dashes show 2 equal sides.", "2 equal sides, so it is **isosceles**.", "Look at the angles. The small square shows a right angle.", "So it is a **right-angled isosceles triangle** – one name for its sides, one for its angles."] },
            answer: "Right-angled isosceles triangle." },
          { title: "A square belongs to many families", hint: "Watch", say: "A square has the properties of other quadrilaterals too.",
            tool: { kind: "steps", fig: { shape: { pts: [[60, 30], [240, 30], [240, 210], [60, 210]], ticks: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 1]], right: [[0, 1, 3], [1, 2, 0], [2, 3, 1], [3, 0, 2]], arrows: [[3, 2, 1], [0, 1, 1], [0, 3, 2], [1, 2, 2]] }, w: 300, h: 240 },
              items: ["4 straight sides, so it is a **quadrilateral**.", "2 pairs of parallel sides (the arrows), so it is a **parallelogram**.", "4 right angles, so it is a **rectangle**.", "4 equal sides, so it is a **rhombus**.", "4 equal sides AND 4 right angles: a **square**."] },
            answer: "Square: quadrilateral, parallelogram, rectangle, rhombus." },
        ],
        wedo: [
          { title: "Sort by sides", hint: "Tap", say: "Sort each triangle by its sides. Look for the dash marks.",
            tool: { kind: "classify", cols: 3, cats: ["Equilateral", "Isosceles", "Scalene"], shapes: tri(bySides) },
            answer: "Equilateral: A. Isosceles: B, D. Scalene: C, E, F." },
          { title: "Sort by angles", hint: "Tap", say: "Now sort the same triangles by their angles.",
            tool: { kind: "classify", cols: 3, cats: ["Acute-angled", "Right-angled", "Obtuse-angled"], shapes: tri(byAngles) },
            answer: "Acute-angled: A, C, D. Right-angled: B, E. Obtuse-angled: F." },
          { title: "Every name for a rectangle", hint: "Tap", say: "A rectangle has opposite sides equal and parallel, and 4 right angles. Tap every name it can be called.",
            tool: [{ kind: "figure", shape: { pts: [[30, 50], [290, 50], [290, 170], [30, 170]], ticks: [[0, 1, 2], [2, 3, 2], [1, 2, 1], [3, 0, 1]], right: [[0, 1, 3], [1, 2, 0], [2, 3, 1], [3, 0, 2]] }, w: 320, h: 220 },
              { kind: "choose", multi: true, opts: ["Quadrilateral", "Parallelogram", "Rectangle", "Rhombus", "Square", "Kite"], ans: [0, 1, 2] }],
            answer: "Quadrilateral, parallelogram and rectangle. Not a rhombus or square – its sides are not all equal." },
        ],
      },
      // ======================================================= LESSON 2
      {
        title: "Properties of triangles and quadrilaterals",
        sc: ["I can find lines of symmetry in shapes.", "I can describe shapes by sides, angles and symmetry.", "I can use properties to identify and create shapes."],
        ido: [
          { title: "Lines of symmetry", hint: "Tap", say: "A line of symmetry splits a shape into 2 halves that match when you fold it. Tap each dashed line to fold the rectangle.",
            tool: { kind: "mirror", shape: { pts: [[60, 90], [340, 90], [340, 230], [60, 230]] }, lines: [[200, 40, 200, 280], [20, 160, 380, 160], [40, 80, 360, 240], [360, 80, 40, 240]] },
            answer: "2 lines of symmetry: across and down. The diagonals are not lines of symmetry – the folded half does not match." },
          { title: "Rotational symmetry", hint: "Tap", say: "Turn the rectangle a quarter turn at a time. How many times does it fit its outline in one full turn?",
            tool: { kind: "rotate", shape: { pts: [[60, 100], [340, 100], [340, 220], [60, 220]] }, center: [200, 160], step: 90 },
            answer: "It fits at 180° and 360°, so a rectangle has rotational symmetry of order 2." },
          { title: "Regular or irregular?", hint: "Tap", say: "A regular shape has ALL sides equal AND ALL angles equal. Tap each shape to decide.",
            tool: { kind: "reveal", cols: 3, shapes: [
              Object.assign({}, RECT, { name: "Irregular" }), Object.assign({}, RHOMBUS, { name: "Irregular" }), Object.assign({}, SQUARE, { name: "Regular" }),
              Object.assign({}, EQ, { lab: "", name: "Regular" }), Object.assign({}, HEX, { name: "Regular" }), Object.assign({}, HEX_IRR, { name: "Irregular" })],
              notes: ["Rectangle: equal angles, but the sides are not all equal – irregular.", "Rhombus: equal sides, but the angles are not all equal – irregular.", "Square: equal sides and equal angles – regular.", "Equilateral triangle: equal sides and equal angles – regular.", "Regular hexagon: 6 equal sides and 6 equal angles.", "This hexagon has different sides and angles – irregular."] },
            answer: "Regular: square, equilateral triangle, regular hexagon. Irregular: rectangle, rhombus, the uneven hexagon." },
          { title: "Describe a rectangle", hint: "Watch", say: "Describe a shape by its sides, angles and symmetry.",
            tool: { kind: "steps", fig: { shape: { pts: [[30, 50], [290, 50], [290, 170], [30, 170]], ticks: [[0, 1, 2], [2, 3, 2], [1, 2, 1], [3, 0, 1]], right: [[0, 1, 3], [1, 2, 0], [2, 3, 1], [3, 0, 2]] }, w: 320, h: 220 },
              items: ["**Sides:** opposite sides are equal and parallel.", "**Angles:** 4 right angles.", "**Line symmetry:** 2 lines.", "**Rotational symmetry:** order 2.", "**Regular?** No – the sides are not all equal."] },
            answer: "Opposite sides equal and parallel; 4 right angles; 2 lines of symmetry; order 2; irregular." },
        ],
        wedo: [
          { title: "Fold the square", hint: "Tap", say: "Test every dashed line. How many lines of symmetry does a square have?",
            tool: [{ kind: "mirror", shape: { pts: [[90, 50], [310, 50], [310, 270], [90, 270]] }, lines: [[200, 20, 200, 300], [60, 160, 340, 160], [70, 30, 330, 290], [330, 30, 70, 290]] },
              { kind: "inputs", fields: [{ label: "Lines of symmetry:", ans: [4] }] }],
            answer: "4 lines of symmetry: across, down and both diagonals." },
          { title: "Fold the kite", hint: "Tap", say: "How many lines of symmetry does this kite have?",
            tool: [{ kind: "mirror", shape: { pts: [[200, 30], [290, 130], [200, 290], [110, 130]], ticks: [[0, 1, 1], [0, 3, 1], [1, 2, 2], [2, 3, 2]] }, lines: [[200, 10, 200, 310], [80, 130, 320, 130]] },
              { kind: "inputs", fields: [{ label: "Lines of symmetry:", ans: [1] }] }],
            answer: "1 line of symmetry, from the top point to the bottom point." },
          { title: "Sort: regular or irregular", hint: "Tap", say: "Sort each polygon. Remember: regular means all sides AND all angles are equal.",
            tool: { kind: "classify", cols: 3, cats: ["Regular", "Irregular"], shapes: [
              Object.assign({}, HEX, { lab: "A", cat: 0 }), Object.assign({}, HEX_IRR, { lab: "B", cat: 1 }), Object.assign({}, PENT, { lab: "C", cat: 0 }),
              Object.assign({}, RECT, { lab: "D", cat: 1 }), Object.assign({}, RHOMBUS, { lab: "E", cat: 1 }), Object.assign({}, OCT, { lab: "F", cat: 0 })] },
            answer: "Regular: A (hexagon), C (pentagon), F (octagon). Irregular: B, D (rectangle), E (rhombus)." },
        ],
      },
      // ======================================================= LESSON 3
      {
        title: "Estimating angles and reading a protractor",
        sc: ["I can name angles and read a protractor.", "I can estimate then measure angles with a protractor.", "I can measure angles that do not start at zero."],
        ido: [
          { title: "Angles are turns", hint: "Tap", say: "An angle is the amount of turn between two arms that meet at a vertex.",
            tool: { kind: "angle", reflex: true, start: 0, presets: [[90, "Quarter turn"], [180, "Half turn"], [270, "Three-quarter turn"], [360, "Full turn"]], presetLabel: "Turn" },
            answer: "Quarter turn 90°, half turn 180°, three-quarter turn 270°, full turn 360°." },
          { title: "What is one degree?", hint: "Watch", say: "A full turn is split into 360 equal parts. Each part is one degree (1°).",
            tool: { kind: "steps", fig: { svg: NUMBERLESS }, items: ["A full turn is 360°.", "Each line on this numberless protractor is 10°, so there are 36 of them.", "1° is [1/360] of a full turn – very small!", "A protractor shows half a turn: 0° to 180°."] },
            answer: "1° is one 360th of a full turn." },
          { title: "Estimate with benchmarks", hint: "Drag", say: "Compare the angle with 90°, 180° and 270°. Estimate first, then show the size.",
            tool: { kind: "angle", reflex: true, start: 115, readout: "hide" },
            answer: "Say 'a bit more than a right angle, about 110°' before showing the size. Move the arm and repeat." },
          { title: "Reading a protractor", hint: "Drag", say: "Centre on the vertex. Line the base line up with one arm. Read the scale that starts at 0 on that arm.",
            tool: { kind: "angle", prot: true, scaleHint: true, start: 60 },
            answer: "The bottom arm sits on the blue 0, so we read the blue (inner) scale: 60°. The black scale says 120° – wrong scale!" },
          { title: "Starting from the left", hint: "Drag", say: "This time the arm sits on the left 0. Which scale do we read now?",
            tool: { kind: "angle", prot: true, scaleHint: true, base: "left", start: 50 },
            answer: "Read the black (outer) scale, which starts at 0 on the left: 50°." },
        ],
        wedo: [
          { title: "Measure the angle", hint: "Type", say: "Estimate first. Then find the scale that starts at 0 and read the angle.",
            tool: { kind: "angle", prot: true, fixed: true, start: 65, readout: "none", input: "Size:", names: false },
            answer: "65°. The arm sits on the blue 0, so read the blue scale." },
          { title: "40° or 140°?", hint: "Tap", say: "Is this angle 40° or 140°? How do you know?",
            tool: [{ kind: "angle", prot: true, fixed: true, start: 40, readout: "none", names: false }, { kind: "choose", opts: ["40°", "140°"], ans: 0 }],
            answer: "40°. The angle is acute (smaller than a right angle), and the blue scale starts at 0 on the arm." },
          { title: "Arm on the left", hint: "Type", say: "The arm sits on the left this time. Measure the angle.",
            tool: { kind: "angle", prot: true, fixed: true, base: "left", start: 35, readout: "none", input: "Size:", names: false },
            answer: "35°. Read the black scale, which starts at 0 on the left. 145° is the wrong scale." },
        ],
      },
      // ======================================================= LESSON 4
      {
        title: "Measuring and creating angles up to 360°",
        sc: ["I can measure and draw angles up to 180°.", "I can measure and draw reflex angles.", "I can find unknown angles using angle rules."],
        ido: [
          { title: "Special angles", hint: "Tap", say: "Three angles to remember: a right angle, a straight angle and an angle of revolution.",
            tool: { kind: "angle", reflex: true, start: 30, presets: [[90, "Right 90°"], [180, "Straight 180°"], [360, "Revolution 360°"]] },
            answer: "Right angle 90°, straight angle 180°, angle of revolution 360°." },
          { title: "Measuring a reflex angle", hint: "Watch", say: "A protractor only goes to 180°. Here's how to measure a reflex angle.",
            tool: { kind: "steps", fig: { angle: { reflex: true, start: 230 } }, items: ["The purple arc shows a reflex angle – more than 180°.", "Measure the smaller angle on the other side of the arms: 130°.", "A full turn is 360°.", "Reflex angle = 360° − 130° = 230°.", "Or: 180° + 50° = 230° (a straight angle plus the extra part)."] },
            answer: "230°." },
          { title: "Drawing an angle", hint: "Drag", say: "Draw a 130° angle: base line, vertex dot, centre the protractor, count up from 0, mark, then join.",
            tool: { kind: "angle", prot: true, scaleHint: true, start: 20, target: 130 },
            answer: "Count up the blue scale from 0 to 130 and join the mark to the vertex." },
          { title: "Angles on a straight line", hint: "Drag", say: "Drag the ray. What do you notice about the two angles?",
            tool: { kind: "split", mode: "line", rays: [65] },
            answer: "Angles on a straight line always add to 180°." },
          { title: "Angles at a point", hint: "Drag", say: "Now there are three rays meeting at a point. Drag them around.",
            tool: { kind: "split", mode: "point", rays: [20, 140, 250] },
            answer: "Angles at a point always add to 360°." },
        ],
        wedo: [
          { title: "Make 70°", hint: "Drag", say: "Use the protractor to move the arm to 70°. Then press Check.",
            tool: { kind: "angle", prot: true, start: 10, target: 70, readout: "hide" },
            answer: "Count up the blue scale from 0 to 70." },
          { title: "Make 290°", hint: "Drag", say: "Make a reflex angle of 290°. Hint: 360° − 290° = 70°, so the small angle on the other side is 70°.",
            tool: { kind: "angle", reflex: true, start: 200, target: 290, tol: 3, readout: "hide" },
            answer: "The arm sits 70° below the base arm (clockwise), so the reflex angle is 290°." },
          { title: "Find the missing angle", hint: "Type", say: "Two angles sit on a straight line. One is 47°. What is the other one?",
            tool: { kind: "split", mode: "line", rays: [47], fixed: true, hide: [1], input: "Missing angle:", answer: 133 },
            answer: "180° − 47° = 133°." },
        ],
      },
      // ======================================================= LESSON 5
      {
        title: "Elapsed time using bridging strategies",
        sc: ["I can find elapsed time to the quarter hour.", "I can calculate durations in 12- and 24-hour time.", "I can solve multi-step duration problems with timetables."],
        ido: [
          { title: "12-hour and 24-hour time", hint: "Drag", say: "After midday, add 12 to the hour to write 24-hour time. Midnight is 00:00.",
            tool: { kind: "day24", start: 940 },
            answer: "3:40 pm = 15:40. 7:25 pm = 19:25. 12:30 am = 00:30." },
          { title: "Bridging to the hour", hint: "Tap", say: "How long from 9:40 am to 1:25 pm? Jump to the next hour, then whole hours, then the last minutes.",
            tool: { kind: "jumps", start: 580, end: 805, fmt: "12" },
            answer: "+20 min to 10:00 am, +3 h to 1:00 pm, +25 min to 1:25 pm. Total: 3 h 45 min." },
          { title: "Counting back to a start time", hint: "Tap", say: "A 2 h 35 min trip ends at 14:10. When did it start? Count back: to the hour, whole hours, then minutes.",
            tool: { kind: "jumps", start: 850, end: 695, dir: -1, fmt: "24", hideEnd: true },
            answer: "Back 10 min to 14:00, back 2 h to 12:00, back 25 min to 11:35. It started at 11:35." },
          { title: "Time is not like other numbers", hint: "Watch", say: "Oscar says 14:10 − 11:35 is 2 h 75 min because 1410 − 1135 = 275. Is he right?",
            tool: { kind: "steps", items: ["An hour has 60 minutes, not 100.", "So we cannot subtract times like ordinary numbers.", "Bridge instead: 11:35 → 12:00 is 25 min.", "12:00 → 14:00 is 2 h. 14:00 → 14:10 is 10 min.", "Total: 2 h 35 min. Oscar is not correct."] },
            answer: "2 h 35 min." },
        ],
        wedo: [
          { title: "Sydney to Darwin", hint: "Type", say: "A plane took off from Sydney at 09:30 and landed in Darwin at 14:10. How long was the flight?",
            tool: [{ kind: "jumps", start: 570, end: 850, fmt: "24" }, { kind: "inputs", fields: [{ label: "Flight time:", ans: [4], unit: "h" }, { ans: [40], unit: "min" }] }],
            answer: "+30 min to 10:00, +4 h to 14:00, +10 min to 14:10. 4 h 40 min." },
          { title: "Melbourne to Brisbane", hint: "Type", say: "A plane left Melbourne at 11:30. It stopped in Sydney for 1 h 45 min, then landed in Brisbane at 15:25. How long was it flying?",
            tool: [{ kind: "jumps", start: 690, end: 925, fmt: "24" }, { kind: "inputs", fields: [{ label: "Whole trip:", ans: [3], unit: "h" }, { ans: [55], unit: "min" }, { label: "Flying time:", ans: [2], unit: "h" }, { ans: [10], unit: "min" }] }],
            answer: "Whole trip 11:30 → 15:25 = 3 h 55 min. Take away the 1 h 45 min stop: 2 h 10 min flying." },
        ],
      },
      // ======================================================= LESSON 6
      {
        title: "Time intervals as decimals",
        sc: ["I can write quarter and half hours as decimals.", "I can convert between minutes and decimal hours.", "I can solve timetable problems using decimal hours."],
        ido: [
          { title: "Parts of an hour", hint: "Drag", say: "1 hour is 60 minutes. Slide to see each part as a fraction and as a decimal.",
            tool: { kind: "hourbar", max: 60, start: 30, step: 1 },
            answer: "15 min = [1/4] h = 0.25 h. 30 min = [1/2] h = 0.5 h. 45 min = [3/4] h = 0.75 h." },
          { title: "Tenths of an hour", hint: "Drag", say: "60 ÷ 10 = 6, so every 6 minutes is one tenth of an hour.",
            tool: { kind: "hourbar", max: 60, start: 42, step: 6, tenths: true },
            answer: "6 min = 0.1 h, 18 min = 0.3 h, 42 min = 0.7 h, 48 min = 0.8 h." },
          { title: "David or Bec?", hint: "Tap", say: "The class wrote 1.5 hours in hours and minutes. David wrote 1 hour 30 minutes. Bec wrote 1 hour 50 minutes. Who is correct?",
            tool: [{ kind: "hourbar", max: 120, start: 90, step: 15 }, { kind: "choose", opts: ["David: 1 h 30 min", "Bec: 1 h 50 min"], ans: 0 }],
            answer: "David. 0.5 of an hour is half of 60 minutes, which is 30 minutes – not 50." },
          { title: "Timetable: Sydney to Gloucester", hint: "Tap", say: "Tap Sydney, then Gloucester. How long is the trip? Write it as a decimal.",
            tool: { kind: "timetable", rows: TIMETABLE, answerPick: [0, 3] },
            answer: "07:00 → 11:30 = 4 h 30 min = 4.5 hours." },
        ],
        wedo: [
          { title: "Quick-fire conversions", hint: "Type", say: "Write each time in hours as a decimal.",
            tool: { kind: "inputs", fields: [{ label: "45 min =", ans: [0.75], unit: "h" }, { label: "1 h 30 min =", ans: [1.5], unit: "h" }, { label: "12 min =", ans: [0.2], unit: "h" }, { label: "2 h 15 min =", ans: [2.25], unit: "h" }] },
            answer: "0.75 h, 1.5 h, 0.2 h, 2.25 h." },
          { title: "Newcastle to Casino", hint: "Type", say: "Nadia travelled from Newcastle to Casino. How long was the journey? Write it as a decimal.",
            tool: [{ kind: "timetable", rows: TIMETABLE, reveal: false, answerPick: [2, 8] }, { kind: "inputs", fields: [{ label: "Journey:", ans: [9.25], unit: "hours" }] }],
            answer: "09:30 → 18:45 = 9 h 15 min = 9.25 hours." },
        ],
      },
    ],
  });
})();
