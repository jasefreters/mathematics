/* Stage 3 Year A – Unit 20: integers and additive strategies, percentages, multiplication, division as fractions, coordinates.
   I do and We do for 5F's five compressed lessons. Each We do step has a route (dome, surface, orbit, all) that matches
   the Waratah Base route worksheets: the route's question is copied as the modelled question on its worksheet.
   Generated from the Unit 20 planning content; edit there or here. */
(function () {
  window.UNITS = window.UNITS || [];
  window.UNITS.push({
 "id": "u20",
 "label": "Unit 20",
 "eyebrow": "Year 5 · Stage 3 Year A · Unit 20",
 "title": "Numbers and position",
 "li": "We are learning to reason with numbers and position.",
 "source": "Adapted from NSW Department of Education Mathematics Stage 3 Year A Unit 20. © State of New South Wales (Department of Education), CC BY 4.0.",
 "lessons": [
  {
   "title": "Below zero: integers and addition and subtraction strategies",
   "sc": [
    "I can subtract past zero on a number line.",
    "I can choose a strategy and check by estimating.",
    "I can justify efficient strategies, including with integers."
   ],
   "ido": [
    {
     "title": "What is an integer?",
     "hint": "Tap",
     "say": "An **integer** is a whole number. It can be positive, negative or zero. We read −3 as *negative 3*. Tap the number line to find integers on both sides of zero.",
     "tool": {
      "kind": "nline",
      "lo": -10,
      "hi": 10,
      "tap": true
     },
     "answer": "1.5 and 12.8 are not integers. −6, 0 and 12 are integers. Numbers to the left of zero are negative."
    },
    {
     "title": "Subtracting past zero",
     "hint": "Watch",
     "say": "3 − 5. Start at 3 and jump back 5. We can break the jump at zero.",
     "tool": {
      "kind": "steps",
      "fig": {
       "svg": "<svg viewBox=\"0 0 720 120\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><line x1=\"12\" y1=\"80\" x2=\"708\" y2=\"80\" style=\"stroke:var(--ink);stroke-width:2.5\"/><path d=\"M8 80 l10 -6 v12 z M712 80 l-10 -6 v12 z\" style=\"fill:var(--ink)\"/><line x1=\"30.0\" y1=\"73\" x2=\"30.0\" y2=\"87\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"30.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">−6</text><line x1=\"85.0\" y1=\"73\" x2=\"85.0\" y2=\"87\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"85.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">−5</text><line x1=\"140.0\" y1=\"73\" x2=\"140.0\" y2=\"87\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"140.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">−4</text><line x1=\"195.0\" y1=\"73\" x2=\"195.0\" y2=\"87\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"195.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">−3</text><line x1=\"250.0\" y1=\"73\" x2=\"250.0\" y2=\"87\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"250.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">−2</text><line x1=\"305.0\" y1=\"73\" x2=\"305.0\" y2=\"87\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"305.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">−1</text><line x1=\"360.0\" y1=\"70\" x2=\"360.0\" y2=\"90\" style=\"stroke:var(--ink);stroke-width:2.5\"/><text x=\"360.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">0</text><line x1=\"415.0\" y1=\"73\" x2=\"415.0\" y2=\"87\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"415.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">1</text><line x1=\"470.0\" y1=\"73\" x2=\"470.0\" y2=\"87\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"470.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">2</text><line x1=\"525.0\" y1=\"73\" x2=\"525.0\" y2=\"87\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"525.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">3</text><line x1=\"580.0\" y1=\"73\" x2=\"580.0\" y2=\"87\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"580.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">4</text><line x1=\"635.0\" y1=\"73\" x2=\"635.0\" y2=\"87\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"635.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">5</text><line x1=\"690.0\" y1=\"73\" x2=\"690.0\" y2=\"87\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"690.0\" y=\"110\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">6</text><path d=\"M525.0 76 Q442.5 -34.0 360.0 76\" style=\"fill:none;stroke:var(--accent);stroke-width:2.5\"/><path d=\"M360.0 76 l11 -7 l-1 12 z\" style=\"fill:var(--accent)\"/><text x=\"442.5\" y=\"13.0\" text-anchor=\"middle\" style=\"font-size:14px;font-weight:700;fill:var(--accent)\">−3</text><path d=\"M360.0 76 Q305.0 -15.0 250.0 76\" style=\"fill:none;stroke:var(--accent);stroke-width:2.5\"/><path d=\"M250.0 76 l11 -7 l-1 12 z\" style=\"fill:var(--accent)\"/><text x=\"305.0\" y=\"22.5\" text-anchor=\"middle\" style=\"font-size:14px;font-weight:700;fill:var(--accent)\">−2</text><circle cx=\"525.0\" cy=\"80\" r=\"7\" style=\"fill:var(--pin);stroke:var(--ink);stroke-width:1.5\"/><circle cx=\"250.0\" cy=\"80\" r=\"7\" style=\"fill:var(--pin);stroke:var(--ink);stroke-width:1.5\"/></svg>"
      },
      "items": [
       "Start at **3**.",
       "Jump back **3** to reach zero.",
       "We still need to jump back **2** more (3 + 2 = 5).",
       "We land on **−2**. So 3 − 5 = −2.",
       "When we take away more than we have, the answer is a negative number."
      ]
     },
     "answer": "3 − 5 = −2. Model with a thermometer as well: 3°C dropping 5 degrees is −2°C."
    },
    {
     "title": "Estimate first",
     "hint": "Watch",
     "say": "The camp bought 4582 muesli bars and 2691 packets of pretzels. Estimate the total by rounding to the nearest hundred.",
     "tool": {
      "kind": "steps",
      "items": [
       "4582 is closer to **4600** than 4500.",
       "2691 is closer to **2700** than 2600.",
       "Estimate: 4600 + 2700 = **7300**.",
       "Exact: 4582 + 2691 = **7273**.",
       "7273 is close to 7300, so the answer is **reasonable**."
      ]
     },
     "answer": "Focus on the nearest hundred on a number line, not a digit rule."
    },
    {
     "title": "Efficient strategies",
     "hint": "Watch",
     "say": "Peco and Nada used different strategies. Which takes the fewest steps?",
     "tool": {
      "kind": "steps",
      "items": [
       "**Levelling:** 4988 + 955 = (4988 + 12) + (955 − 12) = 5000 + 943 = **5943**.",
       "**Constant difference:** 5009 − 3997. Add 3 to both numbers: 5012 − 4000 = **1012**.",
       "The difference stays the same when we add the same amount to both numbers.",
       "**Check:** 5000 − 4000 = 1000, so 1012 is reasonable."
      ]
     },
     "answer": "Display Resource 6 – What strategy? Efficient means fewer steps, not faster."
    }
   ],
   "wedo": [
    {
     "route": "dome",
     "title": "Jump past zero",
     "hint": "Tap",
     "say": "4 − 9 = ? Jump back on the number line.",
     "tool": [
      {
       "kind": "nline",
       "lo": -10,
       "hi": 10,
       "tap": true,
       "start": 4,
       "target": -5
      },
      {
       "kind": "inputs",
       "fields": [
        {
         "label": "4 − 9 =",
         "ans": [
          -5,
          "−5"
         ]
        }
       ]
      }
     ],
     "answer": "4 − 9 = −5. Jump back 4 to zero, then 5 more."
    },
    {
     "route": "surface",
     "title": "Estimate, then calculate",
     "hint": "Type",
     "say": "Estimate 3812 + 2495 by rounding to the nearest hundred. Then find the exact answer.",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "Estimate:",
        "ans": [
         6300
        ]
       },
       {
        "label": "Exact:",
        "ans": [
         6307
        ]
       }
      ]
     },
     "answer": "3800 + 2500 = 6300. Exact: 6307. The answer is reasonable."
    },
    {
     "route": "orbit",
     "title": "Constant difference",
     "hint": "Type",
     "say": "Use constant difference: 6004 − 2996 = ?",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "Add to both:",
        "ans": [
         4
        ]
       },
       {
        "label": "6004 − 2996 =",
        "ans": [
         3008
        ]
       }
      ]
     },
     "answer": "Add 4 to both: 6008 − 3000 = 3008."
    },
    {
     "route": "all",
     "title": "Overnight at the base",
     "hint": "Type",
     "say": "It is 6°C at Waratah Base. The temperature drops 10 degrees overnight. What is the temperature now?",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "Temperature:",
        "ans": [
         -4,
         "−4"
        ],
        "unit": "°C"
       }
      ]
     },
     "answer": "6 − 10 = −4°C."
    }
   ]
  },
  {
   "title": "Supply store sale: percentages and discounts",
   "sc": [
    "I can find 50% and 10% of amounts.",
    "I can find sale prices after 10%, 25%, 50% off.",
    "I can solve multi-step percentage discount problems."
   ],
   "ido": [
    {
     "title": "Percent means out of 100",
     "hint": "Tap",
     "say": "Tap squares to shade them. 25 squares out of 100 is 25 percent.",
     "tool": {
      "kind": "grid100",
      "tap": true,
      "start": 0
     },
     "answer": "25 shaded = [25/100] = 0.25 = 25% = [1/4]. 100% is the whole grid."
    },
    {
     "title": "Benchmark percentages",
     "hint": "Watch",
     "say": "Some percentages are easy fractions.",
     "tool": {
      "kind": "steps",
      "items": [
       "**50%** = [1/2] = 0.5, so divide by **2**.",
       "**25%** = [1/4] = 0.25, so divide by **4** (halve, then halve again).",
       "**75%** = [3/4] = 0.75.",
       "**10%** = [1/10] = 0.1, so divide by **10**."
      ]
     },
     "answer": "Link to the 100 grid: 50 squares, 25 squares, 75 squares, 10 squares."
    },
    {
     "title": "A bar model",
     "hint": "Watch",
     "say": "What is 25% of $160?",
     "tool": {
      "kind": "steps",
      "fig": {
       "svg": "<svg viewBox=\"0 0 640 110\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><path d=\"M20 26 v-8 H620 v8\" style=\"fill:none;stroke:var(--ink);stroke-width:1.5\"/><text x=\"320.0\" y=\"14\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">$160</text><rect x=\"20.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><text x=\"95.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">$40</text><rect x=\"170.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><text x=\"245.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">$40</text><rect x=\"320.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><text x=\"395.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">$40</text><rect x=\"470.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><text x=\"545.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">$40</text><text x=\"320.0\" y=\"100\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--accent)\">25% of $160 = $40</text></svg>"
      },
      "items": [
       "The whole bar is **$160**, which is 100%.",
       "Halve it: **$80** is 50%.",
       "Halve again: **$40** is 25%.",
       "25% of $160 = **$40**."
      ]
     },
     "answer": "Fold a paper strip to show halving twice if needed."
    },
    {
     "title": "Working out a sale price",
     "hint": "Watch",
     "say": "Juno's 2-way radios cost $80. The online store has 25% off.",
     "tool": {
      "kind": "steps",
      "items": [
       "Find the discount: 25% of $80 = 80 ÷ 4 = **$20**.",
       "Take the discount away: $80 − $20 = **$60**.",
       "The sale price is **$60**.",
       "At the local shop, 10% off: 80 ÷ 10 = $8, so $80 − $8 = **$72**."
      ]
     },
     "answer": "Display Resource 14 – 2-way radios. The garage sale (50% off) is $40."
    }
   ],
   "wedo": [
    {
     "route": "dome",
     "title": "Half of it",
     "hint": "Type",
     "say": "What is 50% of $200?",
     "tool": [
      {
       "kind": "figure",
       "svg": "<svg viewBox=\"0 0 640 90\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><path d=\"M20 26 v-8 H620 v8\" style=\"fill:none;stroke:var(--ink);stroke-width:1.5\"/><text x=\"320.0\" y=\"14\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">$200</text><rect x=\"20.0\" y=\"34\" width=\"300.0\" height=\"40\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><text x=\"170.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">?</text><rect x=\"320.0\" y=\"34\" width=\"300.0\" height=\"40\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><text x=\"470.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">?</text></svg>"
      },
      {
       "kind": "inputs",
       "fields": [
        {
         "label": "50% of $200 = $",
         "ans": [
          100
         ]
        }
       ]
      }
     ],
     "answer": "50% means half. Half of $200 is $100."
    },
    {
     "route": "surface",
     "title": "Tent sale",
     "hint": "Type",
     "say": "A tent costs $280. It is 25% off. What is the sale price?",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "Discount: $",
        "ans": [
         70
        ]
       },
       {
        "label": "Sale price: $",
        "ans": [
         210
        ]
       }
      ]
     },
     "answer": "25% of $280 = 280 ÷ 4 = $70. $280 − $70 = $210."
    },
    {
     "route": "orbit",
     "title": "Kayak sale",
     "hint": "Type",
     "say": "A kayak costs $360. It is 10% off. What is the sale price?",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "Discount: $",
        "ans": [
         36
        ]
       },
       {
        "label": "Sale price: $",
        "ans": [
         324
        ]
       }
      ]
     },
     "answer": "10% of $360 = $36. $360 − $36 = $324."
    },
    {
     "route": "all",
     "title": "Name the shaded part",
     "hint": "Type",
     "say": "Name the shaded part as a fraction, a decimal and a percentage.",
     "tool": [
      {
       "kind": "grid100",
       "start": 75
      },
      {
       "kind": "inputs",
       "fields": [
        {
         "label": "Fraction: [?/100]",
         "ans": [
          "75/100",
          "3/4"
         ],
         "text": true
        },
        {
         "label": "Decimal:",
         "ans": [
          0.75
         ]
        },
        {
         "label": "Percent:",
         "ans": [
          75,
          "75%"
         ],
         "text": true
        }
       ]
      }
     ],
     "answer": "[75/100] (or [3/4]), 0.75, 75%."
    }
   ]
  },
  {
   "title": "Cargo loads: multiplying with factors",
   "sc": [
    "I can use arrays and tens to multiply.",
    "I can split a factor to multiply mentally.",
    "I can choose factor strategies for 2-digit multiplication."
   ],
   "ido": [
    {
     "title": "Group them any way",
     "hint": "Watch",
     "say": "5 × 2 × 4 = ? We can multiply in any order.",
     "tool": {
      "kind": "steps",
      "items": [
       "5 × 2 = **10** first.",
       "10 × 4 = **40**.",
       "Or 2 × 4 = 8, then 5 × 8 = 40. Same answer.",
       "Look for pairs that make **10**: it makes the rest easy."
      ]
     },
     "answer": "This is the associative property."
    },
    {
     "title": "Factors hide inside numbers",
     "hint": "Watch",
     "say": "40 = 5 × 8. And 8 = 2 × 4.",
     "tool": {
      "kind": "steps",
      "items": [
       "40 = 5 × 8",
       "= 5 × 2 × 4",
       "= 10 × 4",
       "So 1, 2, 4, 5, 8, 10, 20 and 40 are all **factors** of 40."
      ]
     },
     "answer": "Display Resource 16 – multiplicative properties."
    },
    {
     "title": "Camper breakfast",
     "hint": "Watch",
     "say": "15 campers each eat 2 cups of cereal. Each cup holds 40 g. How many grams?",
     "tool": {
      "kind": "steps",
      "items": [
       "2 cups × 40 g = **80 g** each.",
       "15 × 80 = 15 × 10 × 8",
       "= 150 × 8",
       "= **1200 g**."
      ]
     },
     "answer": "Display Resources 17 and 18. The 3 kinds of cereal is not needed."
    },
    {
     "title": "Two ways for 24 × 16",
     "hint": "Watch",
     "say": "We can split a number into factors or into place value parts.",
     "tool": {
      "kind": "steps",
      "fig": {
       "svg": "<svg viewBox=\"0 0 520 150\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><rect x=\"50.0\" y=\"36\" width=\"281.2\" height=\"90\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><text x=\"190.6\" y=\"26\" text-anchor=\"middle\" style=\"font-size:16px;font-weight:800;fill:var(--ink)\">10</text><text x=\"190.6\" y=\"88\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">24 × 10 = 240</text><rect x=\"331.2\" y=\"36\" width=\"168.8\" height=\"90\" style=\"fill:var(--pas-mint);stroke:var(--ink);stroke-width:2\"/><text x=\"415.6\" y=\"26\" text-anchor=\"middle\" style=\"font-size:16px;font-weight:800;fill:var(--ink)\">6</text><text x=\"415.6\" y=\"88\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">24 × 6 = 144</text><text x=\"38\" y=\"86\" text-anchor=\"end\" style=\"font-size:16px;font-weight:800;fill:var(--ink)\">24</text></svg>"
      },
      "items": [
       "**Factors:** 24 × 16 = 24 × 2 × 8 = 48 × 8 = **384**.",
       "**Area model:** 24 × 10 = 240 and 24 × 6 = 144.",
       "240 + 144 = **384**.",
       "Both give 384. Choose the one with fewer steps for you."
      ]
     },
     "answer": "The area model is the distributive property."
    }
   ],
   "wedo": [
    {
     "route": "dome",
     "title": "Make a ten",
     "hint": "Type",
     "say": "6 × 5 × 2 = ? Multiply the 5 and 2 first.",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "5 × 2 =",
        "ans": [
         10
        ]
       },
       {
        "label": "6 × 5 × 2 =",
        "ans": [
         60
        ]
       }
      ]
     },
     "answer": "5 × 2 = 10, then 6 × 10 = 60."
    },
    {
     "route": "surface",
     "title": "Split a factor",
     "hint": "Type",
     "say": "14 × 20 = ? Split 20 into 2 × 10.",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "14 × 2 =",
        "ans": [
         28
        ]
       },
       {
        "label": "14 × 20 =",
        "ans": [
         280
        ]
       }
      ]
     },
     "answer": "14 × 2 = 28, then 28 × 10 = 280."
    },
    {
     "route": "orbit",
     "title": "Find the hundred",
     "hint": "Type",
     "say": "25 × 16 = ? Split 16 into 4 × 4.",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "25 × 4 =",
        "ans": [
         100
        ]
       },
       {
        "label": "25 × 16 =",
        "ans": [
         400
        ]
       }
      ]
     },
     "answer": "25 × 4 = 100, then 100 × 4 = 400."
    },
    {
     "route": "all",
     "title": "Camp nights",
     "hint": "Type",
     "say": "Camping costs $65 a night. How much for 12 nights?",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "$",
        "ans": [
         780
        ]
       }
      ]
     },
     "answer": "65 × 10 = 650 and 65 × 2 = 130. 650 + 130 = $780."
    }
   ]
  },
  {
   "title": "Sharing rations: division as a fraction",
   "sc": [
    "I can share equally and name each share.",
    "I can write a division as a fraction.",
    "I can explain why division and fractions are linked."
   ],
   "ido": [
    {
     "title": "One whole, equal parts",
     "hint": "Watch",
     "say": "A fraction is part of **one whole**. The bottom number says how many equal parts the whole is cut into.",
     "tool": {
      "kind": "steps",
      "fig": {
       "svg": "<svg viewBox=\"0 0 600 80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><line x1=\"20\" y1=\"42\" x2=\"580\" y2=\"42\" style=\"stroke:var(--ink);stroke-width:2.5\"/><line x1=\"30.0\" y1=\"31\" x2=\"30.0\" y2=\"53\" style=\"stroke:var(--ink);stroke-width:2.5\"/><text x=\"30.0\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">0</text><line x1=\"165.0\" y1=\"35\" x2=\"165.0\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"165.0\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">¼</text><line x1=\"300.0\" y1=\"35\" x2=\"300.0\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"300.0\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">2/4</text><line x1=\"435.0\" y1=\"35\" x2=\"435.0\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"435.0\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">¾</text><line x1=\"570.0\" y1=\"31\" x2=\"570.0\" y2=\"53\" style=\"stroke:var(--ink);stroke-width:2.5\"/><text x=\"570.0\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">1</text></svg>"
      },
      "items": [
       "0 to 1 is **one whole**.",
       "Cut it into **4** equal parts: quarters.",
       "1 ÷ 4 = [1/4]: one whole shared by 4.",
       "Count the jumps: [1/4], [2/4], [3/4], then [4/4] = 1 whole."
      ]
     },
     "answer": "Display Resource 20 – fraction wall. More parts means smaller parts."
    },
    {
     "title": "Walter's claim",
     "hint": "Watch",
     "say": "Walter says: '3 divided by 4 is the fraction three-quarters.' Let's test it with 3 wafers shared by 4 people.",
     "tool": {
      "kind": "steps",
      "fig": {
       "svg": "<svg viewBox=\"0 0 640 152\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><rect x=\"20.0\" y=\"8\" width=\"150.0\" height=\"36\" rx=\"3\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:1.8\"/><text x=\"95.0\" y=\"31\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">P1</text><rect x=\"170.0\" y=\"8\" width=\"150.0\" height=\"36\" rx=\"3\" style=\"fill:var(--pas-mint);stroke:var(--ink);stroke-width:1.8\"/><text x=\"245.0\" y=\"31\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">P2</text><rect x=\"320.0\" y=\"8\" width=\"150.0\" height=\"36\" rx=\"3\" style=\"fill:var(--pas-butter);stroke:var(--ink);stroke-width:1.8\"/><text x=\"395.0\" y=\"31\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">P3</text><rect x=\"470.0\" y=\"8\" width=\"150.0\" height=\"36\" rx=\"3\" style=\"fill:var(--pas-lav);stroke:var(--ink);stroke-width:1.8\"/><text x=\"545.0\" y=\"31\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">P4</text><rect x=\"20.0\" y=\"54\" width=\"150.0\" height=\"36\" rx=\"3\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:1.8\"/><text x=\"95.0\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">P1</text><rect x=\"170.0\" y=\"54\" width=\"150.0\" height=\"36\" rx=\"3\" style=\"fill:var(--pas-mint);stroke:var(--ink);stroke-width:1.8\"/><text x=\"245.0\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">P2</text><rect x=\"320.0\" y=\"54\" width=\"150.0\" height=\"36\" rx=\"3\" style=\"fill:var(--pas-butter);stroke:var(--ink);stroke-width:1.8\"/><text x=\"395.0\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">P3</text><rect x=\"470.0\" y=\"54\" width=\"150.0\" height=\"36\" rx=\"3\" style=\"fill:var(--pas-lav);stroke:var(--ink);stroke-width:1.8\"/><text x=\"545.0\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">P4</text><rect x=\"20.0\" y=\"100\" width=\"150.0\" height=\"36\" rx=\"3\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:1.8\"/><text x=\"95.0\" y=\"123\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">P1</text><rect x=\"170.0\" y=\"100\" width=\"150.0\" height=\"36\" rx=\"3\" style=\"fill:var(--pas-mint);stroke:var(--ink);stroke-width:1.8\"/><text x=\"245.0\" y=\"123\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">P2</text><rect x=\"320.0\" y=\"100\" width=\"150.0\" height=\"36\" rx=\"3\" style=\"fill:var(--pas-butter);stroke:var(--ink);stroke-width:1.8\"/><text x=\"395.0\" y=\"123\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">P3</text><rect x=\"470.0\" y=\"100\" width=\"150.0\" height=\"36\" rx=\"3\" style=\"fill:var(--pas-lav);stroke:var(--ink);stroke-width:1.8\"/><text x=\"545.0\" y=\"123\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">P4</text></svg>"
      },
      "items": [
       "Cut each wafer into **4** equal parts.",
       "Each person (P1 to P4) gets 1 part from each wafer.",
       "That is **3 quarters** each.",
       "So 3 ÷ 4 = [3/4]. Walter is right."
      ]
     },
     "answer": "Display Resource 21 – Wanda's ponder and Resource 25 – dividing wafers."
    },
    {
     "title": "The fraction bar means divide",
     "hint": "Watch",
     "say": "20 jellybeans shared among 5 people.",
     "tool": {
      "kind": "steps",
      "items": [
       "20 ÷ 5 = **4**.",
       "We can also write it as [20/5].",
       "[20/5] = 20 fifths = **4 wholes**.",
       "The fraction bar and ÷ both mean divide."
      ]
     },
     "answer": "Display Resource 22 – dividing jellybeans."
    },
    {
     "title": "Less than one whole",
     "hint": "Discuss",
     "say": "Is 5 ÷ 6 more or less than 1 whole? How do you know?",
     "tool": {
      "kind": "steps",
      "items": [
       "5 ÷ 6 = [5/6].",
       "6 people sharing 5 bars cannot each get a whole bar.",
       "[5/6] is **less than 1**.",
       "When the top number is smaller, each share is less than 1 whole."
      ]
     },
     "answer": "Tomorrow: what happens when the top number is bigger."
    }
   ],
   "wedo": [
    {
     "route": "dome",
     "title": "Share a sandwich",
     "hint": "Tap",
     "say": "1 sandwich is shared between 4 people. How much does each person get?",
     "tool": [
      {
       "kind": "figure",
       "svg": "<svg viewBox=\"0 0 640 90\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><path d=\"M20 26 v-8 H620 v8\" style=\"fill:none;stroke:var(--ink);stroke-width:1.5\"/><text x=\"320.0\" y=\"14\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">1 sandwich</text><rect x=\"20.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><rect x=\"170.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><rect x=\"320.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><rect x=\"470.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/></svg>"
      },
      {
       "kind": "choose",
       "opts": [
        "[1/2]",
        "[1/4]",
        "4",
        "[4/1]"
       ],
       "ans": [
        1
       ]
      }
     ],
     "answer": "1 ÷ 4 = [1/4]. Each person gets one quarter."
    },
    {
     "route": "surface",
     "title": "Fraction, then solve",
     "hint": "Type",
     "say": "Write 12 ÷ 4 as a fraction. Then solve it.",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "Fraction:",
        "ans": [
         "12/4"
        ],
        "text": true
       },
       {
        "label": "Answer:",
        "ans": [
         3
        ]
       }
      ]
     },
     "answer": "12 ÷ 4 = [12/4] = 3."
    },
    {
     "route": "orbit",
     "title": "Place it on the line",
     "hint": "Type",
     "say": "Write 3 ÷ 5 as a fraction. How many equal parts do you split 0 to 1 into, and how many parts do you count from 0?",
     "tool": [
      {
       "kind": "figure",
       "svg": "<svg viewBox=\"0 0 600 80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><line x1=\"20\" y1=\"42\" x2=\"580\" y2=\"42\" style=\"stroke:var(--ink);stroke-width:2.5\"/><line x1=\"30.0\" y1=\"31\" x2=\"30.0\" y2=\"53\" style=\"stroke:var(--ink);stroke-width:2.5\"/><text x=\"30.0\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">0</text><line x1=\"138.0\" y1=\"35\" x2=\"138.0\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><line x1=\"246.0\" y1=\"35\" x2=\"246.0\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><line x1=\"354.0\" y1=\"35\" x2=\"354.0\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><line x1=\"462.0\" y1=\"35\" x2=\"462.0\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><line x1=\"570.0\" y1=\"31\" x2=\"570.0\" y2=\"53\" style=\"stroke:var(--ink);stroke-width:2.5\"/><text x=\"570.0\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">1</text></svg>"
      },
      {
       "kind": "inputs",
       "fields": [
        {
         "label": "Fraction:",
         "ans": [
          "3/5"
         ],
         "text": true
        },
        {
         "label": "Equal parts:",
         "ans": [
          5
         ]
        },
        {
         "label": "Count:",
         "ans": [
          3
         ]
        }
       ]
      }
     ],
     "answer": "3 ÷ 5 = [3/5]. Split 0 to 1 into 5 equal parts and count 3."
    },
    {
     "route": "all",
     "title": "More or less than 1?",
     "hint": "Tap",
     "say": "Is 5 ÷ 6 more or less than 1 whole?",
     "tool": {
      "kind": "choose",
      "opts": [
       "More than 1",
       "Less than 1",
       "Exactly 1"
      ],
      "ans": [
       1
      ]
     },
     "answer": "Less than 1: 5 ÷ 6 = [5/6]."
    }
   ]
  },
  {
   "title": "More than one whole: mixed numbers and fractions of a quantity",
   "sc": [
    "I can find half and a quarter of a group.",
    "I can write sharing answers as mixed numbers.",
    "I can find fractions of quantities and solve problems."
   ],
   "ido": [
    {
     "title": "More than one whole",
     "hint": "Watch",
     "say": "5 pizzas shared among 4 people.",
     "tool": {
      "kind": "steps",
      "fig": {
       "svg": "<svg viewBox=\"0 0 540 102\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto\"><path d=\"M53.0 51.0 L53.0 6.0 A45.0 45.0 0 0 1 98.0 51.0 Z\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><path d=\"M53.0 51.0 L98.0 51.0 A45.0 45.0 0 0 1 53.0 96.0 Z\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><path d=\"M53.0 51.0 L53.0 96.0 A45.0 45.0 0 0 1 8.0 51.0 Z\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><path d=\"M53.0 51.0 L8.0 51.0 A45.0 45.0 0 0 1 53.0 6.0 Z\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><path d=\"M159.0 51.0 L159.0 6.0 A45.0 45.0 0 0 1 204.0 51.0 Z\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><path d=\"M159.0 51.0 L204.0 51.0 A45.0 45.0 0 0 1 159.0 96.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M159.0 51.0 L159.0 96.0 A45.0 45.0 0 0 1 114.0 51.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M159.0 51.0 L114.0 51.0 A45.0 45.0 0 0 1 159.0 6.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M265.0 51.0 L265.0 6.0 A45.0 45.0 0 0 1 310.0 51.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M265.0 51.0 L310.0 51.0 A45.0 45.0 0 0 1 265.0 96.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M265.0 51.0 L265.0 96.0 A45.0 45.0 0 0 1 220.0 51.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M265.0 51.0 L220.0 51.0 A45.0 45.0 0 0 1 265.0 6.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M371.0 51.0 L371.0 6.0 A45.0 45.0 0 0 1 416.0 51.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M371.0 51.0 L416.0 51.0 A45.0 45.0 0 0 1 371.0 96.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M371.0 51.0 L371.0 96.0 A45.0 45.0 0 0 1 326.0 51.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M371.0 51.0 L326.0 51.0 A45.0 45.0 0 0 1 371.0 6.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M477.0 51.0 L477.0 6.0 A45.0 45.0 0 0 1 522.0 51.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M477.0 51.0 L522.0 51.0 A45.0 45.0 0 0 1 477.0 96.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M477.0 51.0 L477.0 96.0 A45.0 45.0 0 0 1 432.0 51.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><path d=\"M477.0 51.0 L432.0 51.0 A45.0 45.0 0 0 1 477.0 6.0 Z\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/></svg>"
      },
      "items": [
       "5 ÷ 4 = [5/4].",
       "4 quarters make 1 whole, with 1 quarter left.",
       "[5/4] = 1 [1/4] pizzas each.",
       "When the top number is bigger, each share is **more than 1 whole**."
      ]
     },
     "answer": "Display Resource 24 – Which is equivalent?"
    },
    {
     "title": "Counting past 1",
     "hint": "Watch",
     "say": "Count in quarters from 0 to 2.",
     "tool": {
      "kind": "steps",
      "fig": {
       "svg": "<svg viewBox=\"0 0 600 80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><line x1=\"20\" y1=\"42\" x2=\"580\" y2=\"42\" style=\"stroke:var(--ink);stroke-width:2.5\"/><line x1=\"30.0\" y1=\"31\" x2=\"30.0\" y2=\"53\" style=\"stroke:var(--ink);stroke-width:2.5\"/><text x=\"30.0\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">0</text><line x1=\"97.5\" y1=\"35\" x2=\"97.5\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"97.5\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">¼</text><line x1=\"165.0\" y1=\"35\" x2=\"165.0\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"165.0\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">2/4</text><line x1=\"232.5\" y1=\"35\" x2=\"232.5\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"232.5\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">¾</text><line x1=\"300.0\" y1=\"31\" x2=\"300.0\" y2=\"53\" style=\"stroke:var(--ink);stroke-width:2.5\"/><text x=\"300.0\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">1</text><line x1=\"367.5\" y1=\"35\" x2=\"367.5\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"367.5\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">1¼</text><line x1=\"435.0\" y1=\"35\" x2=\"435.0\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"435.0\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">1 2/4</text><line x1=\"502.5\" y1=\"35\" x2=\"502.5\" y2=\"49\" style=\"stroke:var(--ink);stroke-width:1.6\"/><text x=\"502.5\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:600;fill:var(--ink)\">1¾</text><line x1=\"570.0\" y1=\"31\" x2=\"570.0\" y2=\"53\" style=\"stroke:var(--ink);stroke-width:2.5\"/><text x=\"570.0\" y=\"72\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">2</text></svg>"
      },
      "items": [
       "[1/4], [2/4], [3/4], [4/4] = 1 whole.",
       "Keep going: [5/4] = 1 [1/4].",
       "[6/4] = 1 [2/4] = 1 [1/2].",
       "[8/4] = 2 wholes."
      ]
     },
     "answer": "Mixed numbers are wholes and parts together."
    },
    {
     "title": "A fraction of a group",
     "hint": "Watch",
     "say": "What is [3/4] of 12?",
     "tool": {
      "kind": "steps",
      "fig": {
       "svg": "<svg viewBox=\"0 0 640 90\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><path d=\"M20 26 v-8 H620 v8\" style=\"fill:none;stroke:var(--ink);stroke-width:1.5\"/><text x=\"320.0\" y=\"14\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">12</text><rect x=\"20.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><text x=\"95.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">3</text><rect x=\"170.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><text x=\"245.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">3</text><rect x=\"320.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><text x=\"395.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">3</text><rect x=\"470.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><text x=\"545.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">3</text></svg>"
      },
      "items": [
       "Split 12 into **4** equal groups: 12 ÷ 4 = **3**.",
       "Each quarter is 3.",
       "Three-quarters is 3 groups: 3 × 3 = **9**.",
       "[3/4] of 12 = 9."
      ]
     },
     "answer": "Divide by the bottom number, multiply by the top number."
    },
    {
     "title": "Dividing chocolate",
     "hint": "Discuss",
     "say": "A chocolate bar has 12 pieces. 4 pieces are eaten. What fraction is eaten?",
     "tool": {
      "kind": "steps",
      "items": [
       "4 pieces out of 12: [4/12].",
       "4 ÷ 12 = [4/12].",
       "[4/12] is the same as [1/3].",
       "One-third of the bar is eaten."
      ]
     },
     "answer": "Display Resource 26 – dividing chocolate."
    }
   ],
   "wedo": [
    {
     "route": "dome",
     "title": "A quarter of a group",
     "hint": "Type",
     "say": "What is ¼ of 12?",
     "tool": [
      {
       "kind": "figure",
       "svg": "<svg viewBox=\"0 0 640 90\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><path d=\"M20 26 v-8 H620 v8\" style=\"fill:none;stroke:var(--ink);stroke-width:1.5\"/><text x=\"320.0\" y=\"14\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:800;fill:var(--ink)\">12</text><rect x=\"20.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--pas-peach);stroke:var(--ink);stroke-width:2\"/><text x=\"95.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\">?</text><rect x=\"170.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><text x=\"245.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\"></text><rect x=\"320.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><text x=\"395.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\"></text><rect x=\"470.0\" y=\"34\" width=\"150.0\" height=\"40\" style=\"fill:var(--card);stroke:var(--ink);stroke-width:2\"/><text x=\"545.0\" y=\"60\" text-anchor=\"middle\" style=\"font-size:15px;font-weight:700;fill:var(--ink)\"></text></svg>"
      },
      {
       "kind": "inputs",
       "fields": [
        {
         "label": "¼ of 12 =",
         "ans": [
          3
         ]
        }
       ]
      }
     ],
     "answer": "Share 12 into 4 equal groups: 3 in each. ¼ of 12 = 3."
    },
    {
     "route": "surface",
     "title": "Mixed number",
     "hint": "Type",
     "say": "Write 9 ÷ 4 as a fraction and as a mixed number.",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "Fraction:",
        "ans": [
         "9/4"
        ],
        "text": true
       },
       {
        "label": "Mixed number:",
        "ans": [
         "2 1/4",
         "2 and 1/4"
        ],
        "text": true
       }
      ]
     },
     "answer": "9 ÷ 4 = [9/4] = 2 [1/4]."
    },
    {
     "route": "orbit",
     "title": "Three-quarters",
     "hint": "Type",
     "say": "What is ¾ of 28?",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "28 ÷ 4 =",
        "ans": [
         7
        ]
       },
       {
        "label": "¾ of 28 =",
        "ans": [
         21
        ]
       }
      ]
     },
     "answer": "28 ÷ 4 = 7, then 7 × 3 = 21."
    },
    {
     "route": "all",
     "title": "Halves",
     "hint": "Type",
     "say": "7 ÷ 2 = ? Write it as a mixed number.",
     "tool": {
      "kind": "inputs",
      "fields": [
       {
        "label": "7 ÷ 2 =",
        "ans": [
         "3 1/2",
         "3.5",
         "3 and 1/2"
        ],
        "text": true
       }
      ]
     },
     "answer": "7 ÷ 2 = [7/2] = 3 [1/2]."
    }
   ]
  },
  {
   "title": "Mapping the crater: Cartesian coordinates",
   "sc": [
    "I can read and plot points as (x, y).",
    "I can plot and name points in all four quadrants.",
    "I can use coordinates and integers to solve map problems."
   ],
   "ido": [
    {
     "title": "Spaces or points?",
     "hint": "Watch",
     "say": "A grid map names a **space**, like C3. A number plane names an exact **point**, where two lines cross.",
     "tool": {
      "kind": "steps",
      "fig": {
       "svg": "<svg viewBox=\"0 0 340 340\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><line x1=\"34.0\" y1=\"306.0\" x2=\"34.0\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"79.3\" y1=\"306.0\" x2=\"79.3\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"124.7\" y1=\"306.0\" x2=\"124.7\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"170.0\" y1=\"306.0\" x2=\"170.0\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"215.3\" y1=\"306.0\" x2=\"215.3\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"260.7\" y1=\"306.0\" x2=\"260.7\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"306.0\" y1=\"306.0\" x2=\"306.0\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"306.0\" x2=\"306.0\" y2=\"306.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"260.7\" x2=\"306.0\" y2=\"260.7\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"215.3\" x2=\"306.0\" y2=\"215.3\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"170.0\" x2=\"306.0\" y2=\"170.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"124.7\" x2=\"306.0\" y2=\"124.7\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"79.3\" x2=\"306.0\" y2=\"79.3\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"34.0\" x2=\"306.0\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"26.0\" y1=\"306.0\" x2=\"316.0\" y2=\"306.0\" style=\"stroke:var(--ink);stroke-width:2.2\"/><line x1=\"34.0\" y1=\"314.0\" x2=\"34.0\" y2=\"24.0\" style=\"stroke:var(--ink);stroke-width:2.2\"/><text x=\"322.0\" y=\"311.0\" style=\"font-size:15px;font-weight:800;font-style:italic;fill:var(--ink)\">x</text><text x=\"30.0\" y=\"20.0\" style=\"font-size:15px;font-weight:800;font-style:italic;fill:var(--ink)\">y</text><text x=\"34.0\" y=\"323.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">0</text><text x=\"79.3\" y=\"323.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">1</text><text x=\"124.7\" y=\"323.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">2</text><text x=\"170.0\" y=\"323.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">3</text><text x=\"215.3\" y=\"323.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">4</text><text x=\"260.7\" y=\"323.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">5</text><text x=\"306.0\" y=\"323.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">6</text><text x=\"27.0\" y=\"265.2\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">1</text><text x=\"27.0\" y=\"219.8\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">2</text><text x=\"27.0\" y=\"174.5\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">3</text><text x=\"27.0\" y=\"129.2\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">4</text><text x=\"27.0\" y=\"83.8\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">5</text><text x=\"27.0\" y=\"38.5\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">6</text><text x=\"27.0\" y=\"323.0\" text-anchor=\"end\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">0</text><circle cx=\"170.0\" cy=\"215.3\" r=\"6.5\" style=\"fill:var(--pin);stroke:var(--ink);stroke-width:1.5\"/><text x=\"178.0\" y=\"207.3\" style=\"font-size:15px;font-weight:800;fill:var(--ink);paint-order:stroke;stroke:var(--card);stroke-width:4px\">(3, 2)</text></svg>"
      },
      "items": [
       "On a number plane the **lines** are numbered, not the spaces.",
       "The horizontal axis is the **x-axis**.",
       "The vertical axis is the **y-axis**.",
       "They meet at the **origin** (0, 0)."
      ]
     },
     "answer": "Display Resource 29 – camp adventure map. Ask why the activities are hard to name exactly."
    },
    {
     "title": "Across, then up",
     "hint": "Tap",
     "say": "To plot (3, 2): start at the origin, go **across 3**, then **up 2**. Tap the point.",
     "tool": {
      "kind": "plane",
      "lo": 0,
      "hi": 6,
      "tap": true,
      "target": [
       3,
       2
      ]
     },
     "answer": "The x-coordinate always comes first: (x, y)."
    },
    {
     "title": "Below zero again",
     "hint": "Watch",
     "say": "The axes keep going past zero, just like our integer number line.",
     "tool": {
      "kind": "steps",
      "fig": {
       "svg": "<svg viewBox=\"0 0 380 380\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;font-family:inherit\"><line x1=\"34.0\" y1=\"346.0\" x2=\"34.0\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"65.2\" y1=\"346.0\" x2=\"65.2\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"96.4\" y1=\"346.0\" x2=\"96.4\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"127.6\" y1=\"346.0\" x2=\"127.6\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"158.8\" y1=\"346.0\" x2=\"158.8\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"190.0\" y1=\"346.0\" x2=\"190.0\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"221.2\" y1=\"346.0\" x2=\"221.2\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"252.4\" y1=\"346.0\" x2=\"252.4\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"283.6\" y1=\"346.0\" x2=\"283.6\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"314.8\" y1=\"346.0\" x2=\"314.8\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"346.0\" y1=\"346.0\" x2=\"346.0\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"346.0\" x2=\"346.0\" y2=\"346.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"314.8\" x2=\"346.0\" y2=\"314.8\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"283.6\" x2=\"346.0\" y2=\"283.6\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"252.4\" x2=\"346.0\" y2=\"252.4\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"221.2\" x2=\"346.0\" y2=\"221.2\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"190.0\" x2=\"346.0\" y2=\"190.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"158.8\" x2=\"346.0\" y2=\"158.8\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"127.6\" x2=\"346.0\" y2=\"127.6\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"96.4\" x2=\"346.0\" y2=\"96.4\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"65.2\" x2=\"346.0\" y2=\"65.2\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"34.0\" y1=\"34.0\" x2=\"346.0\" y2=\"34.0\" style=\"stroke:var(--line);stroke-width:1\"/><line x1=\"26.0\" y1=\"190.0\" x2=\"356.0\" y2=\"190.0\" style=\"stroke:var(--ink);stroke-width:2.2\"/><line x1=\"190.0\" y1=\"354.0\" x2=\"190.0\" y2=\"24.0\" style=\"stroke:var(--ink);stroke-width:2.2\"/><text x=\"362.0\" y=\"195.0\" style=\"font-size:15px;font-weight:800;font-style:italic;fill:var(--ink)\">x</text><text x=\"186.0\" y=\"20.0\" style=\"font-size:15px;font-weight:800;font-style:italic;fill:var(--ink)\">y</text><text x=\"34.0\" y=\"207.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">−5</text><text x=\"65.2\" y=\"207.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">−4</text><text x=\"96.4\" y=\"207.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">−3</text><text x=\"127.6\" y=\"207.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">−2</text><text x=\"158.8\" y=\"207.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">−1</text><text x=\"221.2\" y=\"207.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">1</text><text x=\"252.4\" y=\"207.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">2</text><text x=\"283.6\" y=\"207.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">3</text><text x=\"314.8\" y=\"207.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">4</text><text x=\"346.0\" y=\"207.0\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">5</text><text x=\"183.0\" y=\"350.5\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">−5</text><text x=\"183.0\" y=\"319.3\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">−4</text><text x=\"183.0\" y=\"288.1\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">−3</text><text x=\"183.0\" y=\"256.9\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">−2</text><text x=\"183.0\" y=\"225.7\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">−1</text><text x=\"183.0\" y=\"163.3\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">1</text><text x=\"183.0\" y=\"132.1\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">2</text><text x=\"183.0\" y=\"100.9\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">3</text><text x=\"183.0\" y=\"69.7\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">4</text><text x=\"183.0\" y=\"38.5\" text-anchor=\"end\" style=\"font-size:13px;font-weight:600;fill:var(--ink)\">5</text><text x=\"183.0\" y=\"207.0\" text-anchor=\"end\" style=\"font-size:13px;font-weight:700;fill:var(--ink)\">0</text><circle cx=\"127.6\" cy=\"127.6\" r=\"6.5\" style=\"fill:var(--pin);stroke:var(--ink);stroke-width:1.5\"/><text x=\"135.6\" y=\"119.6\" style=\"font-size:15px;font-weight:800;fill:var(--ink);paint-order:stroke;stroke:var(--card);stroke-width:4px\">Hiking</text><circle cx=\"252.4\" cy=\"252.4\" r=\"6.5\" style=\"fill:var(--pin);stroke:var(--ink);stroke-width:1.5\"/></svg>"
      },
      "items": [
       "Hiking is at **(−2, 2)**: left 2, then up 2.",
       "Negative x means left of zero. Negative y means down.",
       "The axes split the plane into **4 quadrants**.",
       "The empty dot is (2, −2): right 2, down 2. That is a different point."
      ]
     },
     "answer": "Display Resource 30 – camp adventure map 2."
    },
    {
     "title": "Order matters",
     "hint": "Discuss",
     "say": "Is (2, 4) the same point as (4, 2)?",
     "tool": {
      "kind": "plane",
      "lo": 0,
      "hi": 6,
      "points": [
       [
        2,
        4,
        "A"
       ],
       [
        4,
        2,
        "B"
       ]
      ]
     },
     "answer": "No. A is (2, 4) and B is (4, 2). Swapping the numbers moves the point."
    }
   ],
   "wedo": [
    {
     "route": "dome",
     "title": "Read a point",
     "hint": "Type",
     "say": "What are the coordinates of point A?",
     "tool": [
      {
       "kind": "plane",
       "lo": 0,
       "hi": 6,
       "points": [
        [
         4,
         3,
         "A"
        ]
       ]
      },
      {
       "kind": "inputs",
       "fields": [
        {
         "label": "x:",
         "ans": [
          4
         ]
        },
        {
         "label": "y:",
         "ans": [
          3
         ]
        }
       ]
      }
     ],
     "answer": "A is at (4, 3): across 4, up 3."
    },
    {
     "route": "surface",
     "title": "Plot a point",
     "hint": "Tap",
     "say": "Plot the point (−3, 2).",
     "tool": {
      "kind": "plane",
      "lo": -5,
      "hi": 5,
      "tap": true,
      "target": [
       -3,
       2
      ]
     },
     "answer": "Left 3, then up 2."
    },
    {
     "route": "orbit",
     "title": "Max's mistake",
     "hint": "Tap",
     "say": "Max said the hiking track is at (2, −2). It is really at (−2, 2). What mistake did Max make?",
     "tool": {
      "kind": "choose",
      "opts": [
       "He read the y-coordinate first",
       "He counted the spaces, not the lines",
       "He started from 1 instead of 0"
      ],
      "ans": [
       0
      ]
     },
     "answer": "He swapped the order. Hiking is left 2 (x = −2) and up 2 (y = 2)."
    },
    {
     "route": "all",
     "title": "Exact point",
     "hint": "Tap",
     "say": "Which one names an exact point?",
     "tool": {
      "kind": "choose",
      "opts": [
       "A grid map reference like C3",
       "A coordinate like (3, 2)"
      ],
      "ans": [
       1
      ]
     },
     "answer": "Coordinates name the point where two lines cross. A grid reference names a whole space."
    },
    {
     "route": "all",
     "title": "Mystery shape (whole class)",
     "hint": "Plot",
     "say": "Plot each point on your whiteboard as it appears. Join the points in order, then join the last point back to A. What is the shape?",
     "tool": {
      "kind": "mystery",
      "lo": -6,
      "hi": 6,
      "points": [
       [
        0,
        6
       ],
       [
        2,
        3
       ],
       [
        2,
        -3
       ],
       [
        4,
        -5
       ],
       [
        -4,
        -5
       ],
       [
        -2,
        -3
       ],
       [
        -2,
        3
       ]
      ]
     },
     "answer": "A rocket: A (0, 6), B (2, 3), C (2, −3), D (4, −5), E (−4, −5), F (−2, −3), G (−2, 3)."
    },
    {
     "route": "all",
     "title": "Crater Hunt (whole class)",
     "hint": "Game",
     "say": "Six supply drops are hidden where grid lines cross. Teams take turns to call a coordinate. Say the x-coordinate first, then the y-coordinate. A wrong order means the call goes to the wrong place!",
     "tool": {
      "kind": "hunt",
      "lo": -5,
      "hi": 5,
      "drops": 6,
      "teams": [
       "Team A",
       "Team B"
      ]
     },
     "answer": "Rules: the caller must name the quadrant too. A team that calls a point already searched loses its turn. Press New round to hide new drops."
    }
   ]
  }
 ]
});
})();
