# Maths Lessons — guidance for adding content

Static site (GitHub Pages from `main`): `index.html`, `styles.css`, `app.js`, one file per unit in `units/`. It shares the layout, fonts, top bar, cards and teacher tools of The Daily Dash (`jasefreters/mathswarmup`), but has its own pastel colour scheme: cream paper, lavender for I do, mint for We do, peach and pink accents. Colours live in the `:root` variables at the top of `styles.css` (including `--pas-*` pastels, `--scale-blue` for the protractor's inner scale, `--arc-*` and `--reflex-*` for angle arcs). Use those variables rather than hard-coded colours, and keep text dark enough to read on a projector.

## Lesson structure

Each lesson has `title`, `sc` (success criteria, 10 words or fewer, no group labels), `ido` steps and `wedo` steps. The unit has one learning intention (`li`). Only I do and We do go here — no Daily Number Sense, You do or conclusion.

## Steps

Each step: `title`, `say` (what the class reads, school font), `hint` (Watch, Drag, Tap, Type, Discuss), `tool` (one tool or a list), `answer` (teacher note for I do, answer for We do). Text can use `**bold**`, `*italic*` and `[3/4]` fractions.

Make every step hands-on. Tools in `app.js`:

- `steps` – figure plus steps revealed one at a time (modelling).
- `reveal` – tap shapes to show names; `notes` adds an explanation per shape.
- `classify` – tap a category, then shapes; checks each shape's `cat`.
- `mirror` – tap dashed lines to fold a shape; works out which are lines of symmetry.
- `rotate` – turn a shape by `step` degrees to find its order of rotational symmetry.
- `angle` – drag an arm. Options: `prot` (protractor), `base: "left"`, `scaleHint`, `reflex`, `presets`, `readout: "hide" | "none"`, `fixed`, `target` (check), `input` (type the size).
- `split` – angles on a straight line (`mode: "line"`) or at a point (`"point"`); `hide`, `input`, `answer` for missing angles.
- `day24` – 12-hour and 24-hour time slider.
- `jumps` – open number line for durations (`start`, `end` in minutes after midnight, `dir: -1` to count back, `hideEnd`).
- `hourbar` – minutes as fractions and decimals of an hour (`tenths` for 6-minute steps).
- `timetable` – tap two rows to find the time between them (`reveal: false` hides the working).
- `inputs`, `choose` (`multi` for select-all) – answer parts that decide Check.
- `figure` – a still shape or SVG.

Shapes are drawn in a 0–100 box (y down) with `ticks` (equal sides), `arrows` (parallel sides) and `right` (right-angle marks).

## Before publishing

Work out and verify every answer. Open every step in a browser, press Show answer, then Check, and confirm each We do passes. Bump the `?v=` stamp on every script and stylesheet tag in `index.html`.

## Tests

`node --test tests/*.test.js` (about 10 seconds) opens every step of every lesson, presses Show answer, then Check. Run it after adding or editing a unit.

To build a new unit, follow `.claude/skills/lesson-builder/SKILL.md`. The `k12-*` skills assume US standards: use the NSW syllabus and the department's units instead.
