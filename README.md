# Maths Lessons

Interactive **I do** (explicit teaching) and **We do** (guided practice) boards for 5F's maths units, in the same design as [The Daily Dash](https://jasefreters.github.io/mathswarmup/). Put it on the projector, pick the lesson and part, and click a step to open it full screen.

**Live site:** https://jasefreters.github.io/mathematics/

## What's loaded

| Unit | Lessons |
| --- | --- |
| Stage 3 Year A Unit 19 – Shapes, angles and time | 1–6 (I do and We do) |
| Stage 3 Year A Unit 20 – Numbers and position | 1–6 (I do and We do) |

## How it works in class

- **Board:** every step of the I do or We do as a card. Blue cards are I do, teal cards are We do.
- **Step view:** click a card to open it full screen with its hands-on tool:
  - drag an angle arm (with or without a protractor), turn shapes, fold shapes over lines of symmetry
  - sort shapes by tapping a group and then each shape
  - jump along a time number line, slide between 12- and 24-hour time, slide minutes into decimal hours
  - tap two stations in a timetable to find the time between them
  - reveal modelled steps one at a time
- **Check** marks We do answers; a correct answer marks the card done (confetti on the board).
- **Show answer** reveals the answer or teacher note and models the strategy. **Answers** in the top bar shows them all. **LI & SC** shows the learning intention and success criteria.
- **Draw** (D) lets you write over a step. **Timer** stays on screen while a step is open.
- Keys: A answers, ← → steps, Esc back to the board.

Links can point straight at a step, for example `#u19-l3-ido-s4` (Unit 19, Lesson 3, I do, step 4).

## Adding a unit

Copy `units/s3a-unit19.js`, change the `id`, `label`, `eyebrow`, `li` and `lessons`, and add a `<script>` line for it in `index.html` before `app.js`. See [`CLAUDE.md`](CLAUDE.md) for the tools each step can use.

## Tests

`node --test tests/*.test.js` (Node 22 and Playwright with Chromium) opens every step and checks its answer.

## Credits

Content adapted from the NSW Department of Education *Mathematics Stage 3 Year A Unit 19* and *Unit 20* resources. © State of New South Wales (Department of Education), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
