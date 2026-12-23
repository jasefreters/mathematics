---
name: lesson-builder
description: Build or check a unit of I do and We do maths boards for this site from a NSW Department of Education unit. Use when asked to add, extend or check a unit or lesson here.
---

# Maths lesson builder

`CLAUDE.md` lists the tools and data fields. This is the order to work in.

1. **Read the department's unit in full**, resources included. List each lesson's learning intention, success criteria, the examples it models and the misconceptions it names. Ask Jason for the unit if it isn't supplied. Don't rebuild it from memory.
2. **Plan, then stop for approval.** One table: lesson, success criteria (10 words or fewer), I do steps, We do steps, and the tool for each. An I do models one idea at a time with the thinking shown. The We do uses new numbers in the same order, then one step that catches the main misconception.
3. **Build one lesson** in `units/<stage><year>-unit<N>.js`, copied from the newest unit. Prefer a tool the class can move over a still picture. Add a new tool only if none fits.
4. **Work out every answer twice**, in different ways, before typing it in. Check that drawings match their labels: angle sizes, tick marks, clock hands.
5. **Test**: `node --test tests/*.test.js`, then look at each step at projector size. Show Jason the first lesson before building the rest.
6. **Finish**: add the unit to the table in `README.md`, credit the source unit, and bump every `?v=` in `index.html`.

Use NSW terms and outcomes. Skip Common Core codes, US state questions and US spelling.
