// Content data for Running Totals
// Precision-extracted from Gurujada workshop screenshots and full-day recordings

import { DayData } from './types';

export const day3Data: DayData = {
  "id": "day-3",
  "dayNumber": 3,
  "title": "Running Totals",
  "slug": "day-3-running-totals",
  "description": "Build running totals (prefix sums), find the longest run and balanced runs, and compare methods for range queries.",
  "pages": [
    {
      "id": "overview",
      "title": "Overview",
      "type": "overview",
      "slug": "overview"
    },
    {
      "id": "recap-of-day-2",
      "title": "Recap of Day 2",
      "type": "practice-sheet",
      "slug": "recap-of-day-2",
      "questionCount": 4,
      "durationMinutes": 10,
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "4 questions - 10 min : Your answers are saved as you go, so you can leave and come back.",
            "Start the sheet",
            "Previous: Overview",
            "Next Rememberthetotals >",
            "numbers",
            "numhers",
            "Send",
            "1 of 1 marks",
            "V Right",
            "1of1marks",
            "Right",
            "× Not this time",
            "0 of 1 marks",
            "0of 1marks",
            "lengths written",
            "I after",
            "best",
            "5, 4",
            "5. 4",
            "VRight",
            "Ask about this question",
            "Try again",
            "Your attempts",
            "Attempt1",
            "Submitted Sun22Nov, 05:45IST",
            "3of4",
            "See the answers",
            "Next Remember the totals →"
          ]
        }
      ]
    },
    {
      "id": "remember-the-totals",
      "title": "Remember the Totals",
      "type": "lesson",
      "slug": "remember-the-totals",
      "videos": [
        {
          "file": "Day-3 Remember the totals vid 1.mp4",
          "label": "vid 1"
        },
        {
          "file": "Day-3 Remember the totals vid 2.mp4",
          "label": "vid 2"
        }
      ],
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "Remember the totals",
            "Read to the end of the page",
            "Watch the video in part 3",
            "Watch the video in part 4"
          ]
        },
        {
          "heading": "1 - The problem",
          "lines": [
            "An auto-rickshaw driver notes the money left each day after fuel and repairs, in hundreds of rupees. A minus",
            "means a repair bill was bigger than the eanings.",
            "Day",
            "Money left",
            "A run is some days in a row. How many runs add up to exactly 3?",
            "when you drop it."
          ]
        },
        {
          "heading": "2 - Try it first",
          "lines": [
            "The 'total so far\" after day 3 is the sum of days 1, 2 and 3 (3, -1 and 2). What is it?",
            "means a repair bill was bigger than the earnings.",
            "The grow-and-drop window from Day 2's lessons cannot help here. A minus day can make a total bigger",
            "The \"total so far\" after day 3 is the sum of days 1, 2 and 3 (3, -1 and 2). What is it?",
            "The total so far is 2 after day 2, and 5 after day 5. What is the total of days 3, 4 and 5 together?"
          ]
        },
        {
          "heading": "1 . The problem",
          "lines": [
            "right answer"
          ]
        },
        {
          "heading": "4. The total so far adds every day from day 1 up to today.",
          "lines": [
            "+ - right answer",
            "3 - 1 + 2 = 4. The total so far adds every day from day 1 up to today.",
            "3  right answer",
            "-3",
            "5 - 2 = 3. The first 5 days minus the first 2 days leave days 3, 4 and 5."
          ]
        },
        {
          "heading": "3 . The idea (video, 2 minutes)",
          "lines": [
            "3 The idea (video, 2 minutes)",
            "Stretchesthatclimbexactly2",
            "Exactly2",
            "+3",
            "+2",
            "-2",
            "Remember the totals · The idea",
            "Watched 0 seconds"
          ]
        },
        {
          "heading": "3 - The idea (video, 2 minutes)",
          "lines": [
            "Stretches that climb exactly 2",
            "Rememberthe totals·The idea",
            "A lift goes up and down.",
            "Its moves, in floors: up 2, down 2, up 2, down 2, up 3.",
            "How many stretches of moves take the lift up by exactly 2 floors?",
            "A stretch is some moves in a row.",
            "One way is to try every stretdh.",
            "With 5 moves, that is 15 stretches.",
            "Easy.",
            "The total of a run equals one total so far minus an earlier total so far. For the row 3, -1, 2, -2, 3, 1 the totals",
            "so far are 3, 2, 4, 2, 5, 6. A run adds up to 3 when two totals so far are 3 apart.",
            "Each total so far is called a prefix sum. We keep them in a hash map, a table that finds a value fast (in",
            "Python, a dict). We call it the notebook. It holds every prefix sum and how many times it appeared. Start it",
            "with 0 seen once: that is the total before day 1. Each day, look up \"today's total - 3\" in the notebook. Add",
            "that count to the answer. Then write today's total in the notebook.",
            "One way is to try every streth.",
            "0.28",
            "A run's total is today's total so far minus an earlier total so far.",
            "Each day, add how many times (today's total - K) is in the notebook. Here K is 3.",
            "Start the notebook with O seen once."
          ]
        },
        {
          "heading": "4 - Watch it worked out (video, 90 seconds)",
          "lines": [
            "Remember the totals · Worked out",
            "ancoconc"
          ]
        },
        {
          "heading": "4 . Watch it worked out (video, 90 seconds)",
          "lines": [
            "Remember the totals Worked out",
            "An auto-rickshaw driver notes the money left each day, in hundreds of rupees:",
            "3, minus 1, 2, minus 2, 3 and 1.",
            "How many runs of days add up to exactly 3?",
            "First, the total so far.",
            "Add each day to the one before: 3, 2, 4, 2, 5 and 6.",
            "The notebook starts with o, seen once.",
            "Day 1.",
            "The same steps, to read at your own speed:",
            "Total so far",
            "Look for (total - 3)",
            "Seen before",
            "Answer so far",
            "1 time",
            "2 times",
            "The four runs are: day 1, days 2 to 6, days 3 to 5, and day 5. Day 5 adds two runs, because the total 2",
            "appeared twice before it."
          ]
        },
        {
          "heading": "5 - The method in code",
          "lines": [
            "changes = [3, -1, 2, -2, 3, 1]",
            "seen = [0: 1]",
            "# the hash map (a dict); the total before day 1 is 0,",
            "seen once",
            "total = 0",
            "# total so far",
            "answer = 0",
            "for x in changes:",
            "total +=",
            "answer +",
            "seen-get(total -",
            "K, B)",
            "# runs that end today"
          ]
        },
        {
          "heading": "5 . The method in code",
          "lines": [
            "K = 3",
            "# the hash map (a dict); the total before day 1 is 0, seen once",
            "answer = @",
            "total += x",
            "answer += seen.get(total - K, e)",
            "# write today's total",
            "print(answer)",
            "# 4"
          ]
        },
        {
          "heading": "6 - The trap",
          "lines": [
            "Many students start with an empty notebook, seen = (j. Then every run that starts on day 1 is lost.",
            "Here the code would print 3, not 4: the run day 1 alone\" is missed.",
            "Question·Chooseoneanswer",
            "A student counts the runs for changes = [4, 1, -1] with K = 4 and writes this:",
            "Many students start with an empty notebook, seen - (3. Then every run that starts on day 1 is lost.",
            "Here the code would print 3, not 4: the run 'day 1 alone\" is missed.",
            "Question · Choose one answer",
            "seen = (",
            "answer += seen.get(total - K, a)",
            "seen[total] = seen.get(total, a) + 1",
            "It prints 0. But two runs add up to 4: day 1 alone, and all three days. Which change fixes the code?",
            "Startwith seen = [e: 1].",
            "Write today's total in the notebook before the lookup.",
            "seen = ()",
            "total = 6",
            "answer -",
            "Use a sliding window instead of the notebook.",
            "Sort the changes first.",
            "Check my answer",
            "Question·Choose one answer",
            "answer = α",
            "V Right",
            "Solution.",
            "The total before day 1 is 0, so the notebook must start with 0 seen once: seen = [o: 1].",
            "The totals so far are 4, 5 and 4. On day 1 the code looks for 4 - 4 = 0. With [o: 1] it finds it once:",
            "that is day 1 alone. On day 3 it looks for 0 again and finds it once: that is all three days. The answer is",
            "2.",
            "7 . Vidya asks you",
            "Vidya asks questions about this lesson",
            "Not counted for \"done\"",
            "A few short questions. Write each answer the way you would explain it to a friend. Your teachers can see it.",
            "?Startthe questions",
            "Comments · 19",
            "1 comment - praveen: video helped me more",
            "Open",
            "New",
            "O, Class can see",
            "1 comment - Veluchuri Rohit: good",
            "Open ?",
            ") Class can see",
            "1 comment - Giduthuri Maha lakshmi shanmuka sai: Excellent",
            "O) Class can see"
          ]
        }
      ],
      "tables": [
        {
          "title": "The same steps, to read at your own speed:",
          "headers": [
            "Day",
            "Money left",
            "Total so far",
            "Look for (total - 3)",
            "Seen before",
            "Answer so far"
          ],
          "rows": [
            [
              "1",
              "3",
              "3",
              "0",
              "1 time",
              "1"
            ],
            [
              "2",
              "-1",
              "2",
              "-1",
              "0",
              "1"
            ],
            [
              "3",
              "2",
              "4",
              "1",
              "0",
              "1"
            ],
            [
              "4",
              "-2",
              "2",
              "-1",
              "0",
              "1"
            ],
            [
              "5",
              "3",
              "5",
              "2",
              "2 times",
              "3"
            ],
            [
              "6",
              "1",
              "6",
              "3",
              "1 time",
              "4"
            ]
          ]
        }
      ]
    },
    {
      "id": "longest-run-and-balanced-runs",
      "title": "Longest Run, and Balanced Runs",
      "type": "lesson",
      "slug": "longest-run-and-balanced-runs",
      "videos": [
        {
          "file": "Day-3 Longest run , and balanced runs vid 1.mp4",
          "label": "vid 1"
        },
        {
          "file": "Day-3 Longest run , and balanced runs vid 2.mp4",
          "label": "vid 2"
        }
      ],
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "Longest run, and balanced runs",
            "Read to the end of the page",
            "Watch the video in part 3",
            "Watch the video in part 4"
          ]
        },
        {
          "heading": "1 - The problem",
          "lines": [
            "A yoga class meets every morning. For 9 days, 1 means you came and 0 means you missed.",
            "Day",
            "Came?",
            "A run is balanced when it has as many days you came as days you missed. What is the longest balanced",
            "run?"
          ]
        },
        {
          "heading": "2 - Try it first",
          "lines": [
            "A run has 5 days you came and 5 days you missed. Change every 0 into -1. What is the total of the run?",
            "A run has 5 days you came and 5 days you missed. Change every  into -1. What is the total of the run?",
            "10",
            "The total so far is 2 after day 4, and 2 again after day 10. What is true about days 5 to 10?",
            "They are balanced",
            "You came on more days"
          ]
        },
        {
          "heading": "1 . The problem",
          "lines": [
            "0  right answer",
            "The five 1s add 5 and the five -1s subtract 5. Balanced always means a total of 0.",
            "They are balanced - right answer",
            "You missed on more days",
            "We cannot say",
            "2 - 2 = 0. The run from day 5 to day 10 has a total of 0, so it is balanced."
          ]
        },
        {
          "heading": "3 - The idea (video, 2 minutes)",
          "lines": [
            "Longest run, balanced run - The idea",
            "Watched 0 seconds",
            "A string of 8 festival lights.",
            "1 means on and 0 means off: 1, 1, 0, 1, 0, 1, 0, 1.",
            "We want the longest stretch with as many lights on as off.",
            "Step one.",
            "Change every 0 into minus 1.",
            "Now an on light and an off light cancel each other.",
            "A balanced stretch has a total of 0.",
            "First change each 0 into -1. Now a balanced run has a total of o. You can use the notebook (the hash map of",
            "This time we want the longest run. The longest run starts as early as possible. So the notebook keeps the first",
            "day each total appeared, not a count. An earlier first day gives a longer run, so we never replace it. Start it",
            "with 0 on day 0, the day before day 1",
            "Now an on light and an oflight cancel each other.",
            "prefix sums) from the last lesson. Two totals so far that are equal give a run with total 0.",
            "with 0 on day 0, the day before day 1.",
            "Balanced run: change each 0 into -1, then look for total 0.",
            "Notebook: each total, with the first day it appeared. Start with 0 on day 0.",
            "Run length = today - first day of today's total. Write a total only once."
          ]
        },
        {
          "heading": "4 . Watch it worked out (video, 90 seconds)",
          "lines": [
            "A yoga class for nine days.",
            "One means you came, zero means you missed: 1, o, 0, 1, 1, 0, 1, 0, 0.",
            "What is the longest run with as many ones as zeros?",
            "Change every zero into minus 1.",
            "The totals so far are 1, 0, minus 1, 0, 1, 0, 1, 0 and minus 1.",
            "The notebook keeps the first day of each total.",
            "It starts with o on day 0.",
            "The same steps, to read at your own speed:",
            "Total so far",
            "First day of this total",
            "Run length",
            "Best so far",
            "not yet: write day 1",
            "day 0",
            "not yet: write day 3",
            "day 1",
            "The longest balanced run is days 1 to 8: four days you came and four you missed.",
            "5 : The method in code",
            "days = [1, 0, 0, 1, 1, 0, 1, 9, ]",
            "first = (0: 0]",
            "# total o was already there on day",
            "total = 0",
            "best = 0",
            "for day, came in enumerate(days, start=1):",
            "total += 1 if came == 1 else -1",
            "# change each @ into -1",
            "if total in first:",
            "best = max(best, day - first[total])",
            "# run after the first day",
            "else:",
            "first[total] = day",
            "# write it once, never again",
            "print(best)",
            "# 8"
          ]
        },
        {
          "heading": "6 . The trap",
          "lines": [
            "Many students write first[total] = day on every day. That replaces the first day with a later day.",
            "Then each run looks shorter. Here the code would print 6, not 8.",
            "Question · Choose one answer",
            "A student looks for the longest balanced run in days = [1, 0, , 1, 1,",
            "0.",
            "1, 0, 9]:",
            "A student looks for the longest balanced run in days = [1, 0, 0, 1, 1, 8, 1, a, 0]:",
            "first = [α: 0]",
            "total = 6",
            "first[total] - day",
            "It prints 6. The true answer is 8. Which change fixes the code?",
            "Write first[total] = day only when total is not in first yet.",
            "Startwith first = [e: 1].",
            "Do not change the 0 days into -1.",
            "Use min in place of nax.",
            "Check my answer",
            "V Correct answer",
            "Startwith first = [e: 1]",
            "Use min in place of max.",
            "V Right",
            "Solution.",
            "The longest run starts as early as possible, so the notebook must keep the first day of each total.",
            "Writing it again on every day replaces it with a later day, and the runs get shorter.",
            "With the first days kept, day 8 has total 0, and 0 was first seen on day 0. The run is 8 - 0 = 8 days.",
            "7 - Vidya asks you",
            "Vidyaasks questions aboutthis lesson",
            "Not counted for \"done\"",
            "A few short questions. Write each answer the way you would explain it to a friend. Your teachers can see it.",
            "Start the questions",
            "7 . Vidya asks you",
            "Vidya asksquestions about this lesson",
            "@ start the questions",
            "Comments · 15",
            "1comment -CHALLAPRASAD:Good",
            "Open",
            "O, Class can see",
            "New"
          ]
        }
      ],
      "tables": [
        {
          "title": "A yoga class meets every morning. For 9 days, 1 means you came and 0 means you missed.",
          "headers": [
            "Day",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9"
          ],
          "rows": [
            [
              "Came?",
              "1",
              "0",
              "0",
              "1",
              "1",
              "0",
              "1",
              "0",
              "0"
            ]
          ]
        },
        {
          "title": "The same steps, to read at your own speed:",
          "headers": [
            "Day",
            "Came?",
            "Total so far",
            "First day of this total",
            "Run length",
            "Best so far"
          ],
          "rows": [
            [
              "1",
              "1",
              "1",
              "not yet: write day 1",
              "",
              "0"
            ],
            [
              "2",
              "0",
              "0",
              "day 0",
              "2",
              "2"
            ],
            [
              "3",
              "0",
              "-1",
              "not yet: write day 3",
              "",
              "2"
            ],
            [
              "4",
              "1",
              "0",
              "day 0",
              "4",
              "4"
            ],
            [
              "5",
              "1",
              "1",
              "day 1",
              "4",
              "4"
            ]
          ]
        }
      ]
    },
    {
      "id": "which-method",
      "title": "Which Method?",
      "type": "lesson",
      "slug": "which-method",
      "videos": [
        {
          "file": "Day-3 Which method vid 1.mp4",
          "label": "vid 1"
        },
        {
          "file": "Day-3 Which method vid 2.mp4",
          "label": "vid 2"
        }
      ],
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "Best8",
            "That'sthe end ofthis clip",
            "Watchagain",
            "6 ×",
            "notebook",
            "day 2",
            "day 1",
            "day3",
            "2x",
            "Longest run, balanced run - Worked out",
            "Watched117seconds",
            "The total is minus 1.",
            "Which method?",
            "still to do",
            "Read to the end of the page",
            "Watch the video in part 3",
            "Watch the video in part 4"
          ]
        },
        {
          "heading": "1 . The problem",
          "lines": [
            "A flower seller writes the profit of each day, in hundreds of rupees.",
            "Day",
            "Profit",
            "Three questions use the same row of numbers:",
            "A. How many pairs of days have a total profit of exactly 9?",
            "B. What is the longest run of days with a total of at most 10?",
            "C. How many runs of days have a total of exactly 9?",
            "Each one needs a different method. Your work today is to choose."
          ]
        },
        {
          "heading": "2 - Try it first",
          "lines": [
            "Which worde in a aueetion tall ou it ie ahout a rin?",
            "Which words in a question tell you it is about a run?",
            "\"two days\"",
            "\"in a row\"",
            "\"the largest\"",
            "\"sorted\"",
            "A list has a minus number. Which method can give a wrong answer?",
            "\"in a row\"right answer",
            "\"in a row\"  right answer",
            ".pauos.",
            "\"In a row\" or \"next to each other\" means a run. A pair can be two days that are far apart.",
            "Two pointers on a sorted list",
            "The grow-and-drop sliding window  right answer",
            "Prefix sums with a hash map",
            "Brute force",
            "The grow-and-drop window needs numbers that are never minus. With a minus number, dropping a day can",
            "make the total bigger. The fixed-size window does not drop for a limit, so it is fine.",
            "3  The idea (video, 2 minutes)",
            "\"in a row\" - right answer"
          ]
        },
        {
          "heading": "3 . The idea (video, 2 minutes)",
          "lines": [
            "A wrong method looks right",
            "Which method? - The idea",
            "Watched o seconds",
            "0:00/2:401x",
            "Watched 0 seconds",
            "At a weekly vegetable market, three people bring three questions.",
            "Each question looks different.",
            "Which method is the right one?",
            "The wrong way is to use the method you like best.",
            "A wrong method can give an answer that looks right.",
            "So we ask three things, in this order.",
            "First: is it a pair, or a run of days in a row?",
            "Do not start with a method you like. Ask three things, in this order. Is it a pair or a run? For a pair, can the list",
            "be sorted? For a run, is any number minus? The answers choose the method, and a wrong choice can give an",
            "answer that looks right. Today's rules cover Day 1 to Day 3. A number you can test with yes or no comes",
            "tomorrow.",
            "Pair: sorted list, two pointers; unsorted, sort it first (or use the hash map). Changing the list in place:",
            "reader and writer.",
            "Run, no minus numbers, longest or shortest: sliding window. Run with minus numbers, or an exact total",
            "to count: prefix sumswitha hash map.",
            "A number you can test with yes or no: Day 4's method."
          ]
        },
        {
          "heading": "4 - Watch it worked out (video, 90 seconds)",
          "lines": [
            "A: pairs = 9",
            "to count:prefix sumswithahash map.",
            "Which method? - Worked out",
            "A flower seller's profit for eight days, in hundreds: 4, 2, 9, 5, 1, 3, 7, 8.",
            "Three questions.",
            "A: how many pairs of days total exactly 9?",
            "B: the longest run with a total of at most 10?",
            "C: how many runs total exactly 9?",
            "For each question we ask three things: pair or run?",
            "Sorted?",
            "The same steps, to read at your own speed:",
            "Pair or",
            "Sorted? Minus",
            "Question",
            "Method",
            "Answer",
            "run?",
            "numbers?",
            "C: how mary runs total exactly 9?",
            "Sort the list: 1, 2, 3, 4, 5, 7.",
            "3 pairs: 4+5, 2+7.",
            "A. Pairs with total 9",
            "Pair",
            "Two fingers",
            "68",
            "1+8",
            "Sliding",
            "B. Longest run, at most",
            "No minus numbers",
            "3 days",
            "Run",
            "10",
            "window",
            "Running",
            "C. Runs with total",
            "2 runs: day 3, days 4",
            "An exact total, to count",
            "exactly 9",
            "totals",
            "to 6",
            "Now the profit of day 8 becomes -2, a loss. Question C has 3 runs. The window method says 2. Running totals",
            "still say 3."
          ]
        },
        {
          "heading": "5 . The method in code",
          "lines": [
            "def runs_with_total(a, k):",
            "# running totals",
            "seen, total, answer = [o: 1], , α",
            "for x in a:",
            "total += x",
            "answer += seen.get(total - k, o)",
            "seen[total]",
            "I = seen.get(total,",
            "seen, total, answer = (0: 1], 0, α",
            "seen[total] - seen.get(total, 0) + 1",
            "return answer",
            "def slow(a, k):",
            "# every run, one by one",
            "return sum(sun(a[i:jj) == k for i in range(len(a)) for j in range(i + 1, len(a) + 1))",
            "profit = [4, 2, 9, 5, 1, 3, 7, 8]",
            "1o55_day = [4, 2, 9, 5, 1, 3, 7, -2]",
            "#22",
            "print(runs_with_total(profit, 9), slow(profit, 9))",
            "print(runs_with_total(loss_day, 9), slow(loss_day, 9))",
            "#33"
          ]
        },
        {
          "heading": "6 - The trap",
          "lines": [
            "Many students see the word 'run\" and use a sliding window without looking for minus numbers.",
            "A window that works on the first list gives 2 on the list with day 8 = -2. The true answer is 3.",
            "@ ouestion . Chonse one answer",
            "seen, total, answer = [0: 1], 0,",
            "Back",
            "Alt+Left Arrow",
            "Forward",
            "Alt+Right Arrow",
            "Reload",
            "Ctl+R",
            "T + ( 'e)-as = [teoas",
            "Ask Gemini",
            "# every run,",
            "one by or",
            "Save as...",
            "return sum(sun(a[i:j]) == k for i in range(len(a)) for j in",
            "Ctl+$",
            "Print...",
            "Ctrl+P",
            "Cast...",
            "Search this tab with Google Lens",
            "print(runs_with_total(loss_day, 9), slow(loss_day, 9)",
            "# 3 3",
            "Open in reading mode",
            "Alt+Shift+R",
            "Send to your device",
            "Create QR Code for this page",
            "Translate to English",
            "Many students see the word \"run\" and use a sliding window without loo",
            "A window that works on the first list gives 2 on the list with day 8 = -2.",
            "View page source",
            "Ctrl+U",
            "Inspect",
            "@ Ouestion . Chonse one answer",
            "seen, total, answer = [0: 1], 0, 0",
            "Test a method against the slow way on a small list before you trust it."
          ]
        },
        {
          "heading": "6 . The trap",
          "lines": [
            "Many students see the word \"run\" and use a sliding window without looking for minus numbers.",
            "Question · Choose one answer",
            "The flower seller's profit row is now [4, 2, 9, 5, 1, 3, 7, -2]. Day 8 was a loss. The question is:",
            "how many runs of days have a total of exactly 9? There are 3 such runs.",
            "Which method is safe?",
            "Running totals with a notebook that starts with [o: 1].",
            "A sliding window: count the runs with total at most 9, minus those at most 8.",
            "Sort the profits, then two fingers from both ends.",
            "Binary search on the answer.",
            "Check my answer",
            "? Question-Choose one answer",
            "The flower seller's profit row is now [4, 2, 9, 5, 1, 3, 7, -2]. Day 8 was a loss. The question is",
            "V Correct answer",
            "V Right",
            "Solution.",
            "This is a run, there is a minus number, and the answer is a count of exact totals. All three cues point to",
            "running totals.",
            "The totals so far are 4, 6, 15, 20, 21, 24, 31, 29. With the notebook the code adds 1 run on day 3 (day",
            "3 alone), 1 run on day 6 (days 4 to 6) and 1 run on day 8 (days 5 to 8). That is 3 runs. Brute force also",
            "gives 3.",
            "Here is today's method set against the earlier methods, on the flower seller's row.",
            "The flower seller's",
            "It fails when",
            "question",
            "The list is long: 1,00,000",
            "any of A, B or C, one",
            "3, 3 and 2, the",
            "any",
            "numbers need about 500",
            "day",
            "pair or run at a time",
            "same answers",
            "crore runs",
            "Two pointers",
            "A: pairs with total 9",
            "3 pairs",
            "You need a run, not a pair",
            "Sliding window",
            "B: longest run, at",
            "A number is minus (the fixed-",
            "(grow and drop)",
            "most 10",
            "size window still works)",
            "Prefix sums with a",
            "C: runs with total",
            "2 runs, and 3 runs",
            "The question is not about the",
            "hash map",
            "total of a run",
            "when day 8 is -2",
            "In an interview, call it: prefix sums with a hash map, for the exact-total, count and balanced questions.",
            "7 . Vidya asks you",
            "3. 3 and 2, the",
            "sameanswers",
            "Vidya asks questions about this lesson",
            "Not counted for \"done\"”",
            "15",
            "21",
            "24",
            "31",
            "39",
            "00",
            "Which method? . Worked out",
            "Watched 77 seconds",
            "The total is 24.",
            "Look for 15."
          ]
        }
      ],
      "tables": [
        {
          "title": "The same steps, to read at your own speed:",
          "headers": [
            "Question",
            "Pair or run?",
            "Sorted? Minus numbers?",
            "Method",
            "Answer"
          ],
          "rows": [
            [
              "A. Pairs with total 9",
              "Pair",
              "Sort the list: 1, 2, 3, 4, 5, 7, 8, 9",
              "Two fingers",
              "3 pairs: 4+5, 2+7, 1+8"
            ],
            [
              "B. Longest run, at most 10",
              "Run",
              "No minus numbers",
              "Sliding window",
              "3 days"
            ],
            [
              "C. Runs with total exactly 9",
              "Run",
              "An exact total, to count",
              "Running totals",
              "2 runs: day 3, days 4 to 6"
            ]
          ]
        },
        {
          "title": "Here is today's method set against the earlier methods, on the flower seller's row.",
          "headers": [
            "Method",
            "Day",
            "The flower seller's question",
            "Answer",
            "It fails when"
          ],
          "rows": [
            [
              "Brute force",
              "any day",
              "any of A, B or C, one pair or run at a time",
              "3, 3 and 2, the same answers",
              "The list is long: 1,00,000 numbers need about 500 crore runs"
            ],
            [
              "Two pointers",
              "Day 1",
              "A: pairs with total 9",
              "3 pairs",
              "You need a run, not a pair"
            ],
            [
              "Sliding window (grow and drop)",
              "Day 2",
              "B: longest run, at most 10",
              "3 days",
              "A number is minus (the fixed-size window still works)"
            ],
            [
              "Prefix sums with a hash map",
              "Day 3",
              "C: runs with total exactly 9",
              "2 runs, and 3 runs when day 8 is -2",
              "The question is not about the total of a run"
            ]
          ]
        }
      ]
    },
    {
      "id": "exercises-running-totals",
      "title": "Exercises – Running Totals",
      "type": "practice-sheet",
      "slug": "exercises-running-totals",
      "questionCount": 20
    },
    {
      "id": "3-more-problems",
      "title": "3 More Problems",
      "type": "lesson",
      "slug": "3-more-problems",
      "optional": true,
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "3 more problems"
          ]
        },
        {
          "heading": "2. LeetCode 525. Contiguous Array  Change each 0 into -1, then find the longest run with total 0 using the",
          "lines": [
            "first day of each running total."
          ]
        },
        {
          "heading": "3. LeetCode 930. Binary Subarrays With Sum - Count how many times each running total appeared, and",
          "lines": [
            "add the count of (total - goal) each day.",
            "Comments · 3",
            "1 comment - Palikala.bhavana sri satya: good",
            "Open",
            "O,Class can see",
            "New",
            "1comment-PAKKURTHIBHANODAY:bhanu_rockzz_0o0o",
            "O, Class can see",
            "1 comment ·sj kundhan"
          ]
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "day3-exercises-q1",
      "context": "exercises",
      "questionNumber": 1,
      "totalQuestions": 20,
      "type": "numeric",
      "prompt": "A barber shop counts its customers each day for 8 days: a = [4, 7, 3, 6, 2, 8, 5, 1] (days 1 to 8).\nMake a list P of running totals (also called prefix sums) on your scratchpad. Its first number is 0, and each next number adds one more day.\nFind the number of customers from day 3 to day 7, both included. Use one subtraction of two numbers from P.",
      "correctAnswer": null,
      "sourceScreenshot": "Screenshot 2026-11-22 061101.png",
      "verification": "VERIFIED"
    },
    {
      "id": "day3-exercises-q2",
      "context": "exercises",
      "questionNumber": 2,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "An ice-cream parlour counts the cones sold on each of n ≤ 100,000 days. Each count is a whole number from 0 to 10^9. The owner wants the busiest stretch of k days in a row: the largest total over any k consecutive days. The number k is given. Example: [8, 1, 1, 8, 5, 5, 4] and k = 3. The answer is 18 (the days 8, 5, 5). Ask the three questions: pair or run? Is the length given? Then choose the method.",
      "options": [
        "Sort the counts and add the k largest.",
        "Add the first k days. Then slide the window: add the day coming in and drop the day going out. Keep the largest total.",
        "Keep running totals with a notebook, and look up the total minus k each day.",
        "Grow the window on the right and drop days from the left while it is too big."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 061232.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q3",
      "context": "exercises",
      "questionNumber": 3,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A laundry shop writes a ticket number for each of n ≤ 100,000 bundles, in the order they came, each a whole number up to 10^9. Tickets with an odd number belong to another shop. Remove them in place: no second list, the even numbers keep their order, and you say how many remain. Example: 1, 6, 3, 4, 2 becomes 6, 4, 2, with 3 remaining. The question is not about a pair or a total. Which method fits the time and the memory?",
      "options": [
        "The reader looks at each ticket. When it is even, copy it to the place the writer marks and move the writer on by 1.",
        "Walk along the list, delete each odd ticket when you find it, and go on to the next index.",
        "Build a second list of the even tickets and copy it back.",
        "Sort the whole list, then cut off the odd numbers."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 061327.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q4",
      "context": "exercises",
      "questionNumber": 4,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A kirana shop has n ≤ 100,000 bills in the order they were written, in no special order, each a whole number of rupees up to 10^9. The owner wants the positions (counting from 1) of two different bills that add up to exactly T. Example: bills [7, 2, 9, 5] and T = 11. The answer is positions 2 and 3 (2 + 9). A computer does about 10^9 simple steps in a second. The list is not sorted and the positions matter. Which method is right?",
      "options": [
        "Sort the bills and use two fingers from the ends.",
        "Keep a notebook from each bill to its position. For each bill, look for T minus it, then write it down.",
        "Try every pair of bills.",
        "Put two fingers at the two ends of the list as it is, and move them by the sum."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 061420.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q5",
      "context": "exercises",
      "questionNumber": 5,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A tuition centre has the marks of n ≤ 100,000 students in the order of their roll numbers, each a whole number up to 10^9. How many pairs of different students have a total of less than T marks? Only the count is asked, not which students. Example: marks [6, 2, 9, 3, 5] and T = 9 gives 4 pairs. A computer does about 10^9 simple steps in a second. Pair or run? Can the list be sorted? Then choose.",
      "options": [
        "Keep a notebook of the marks seen so far, and for each mark look up T minus it.",
        "Try every pair of students.",
        "Slide a window over the marks and count windows with a total below T.",
        "Sort the marks. Put one finger at each end. When the sum is below T, add r - I and move the left finger right. Otherwise move the right finger left."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 061449.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q6",
      "context": "exercises",
      "questionNumber": 6,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A sugarcane juice stall counts the glasses sold in each hour, in order. There are n ≤ 100,000 hours and each count is a whole number from 0 to 10^9 (some hours sell none). What is the longest run of hours whose total is at most K glasses? Example: [3, 1, 4, 1, 5, 2, 6] and K = 7. The longest run has 3 hours (for example 1, 4, 1 with total 6]. No count is negative. Pair or run? Any minus numbers? Longest, or exact? Then choose.",
      "options": [
        "Keep running totals with a notebook of the first day of each total, and look up the total minus K.",
        "Sort the counts, then put one finger at each end.",
        "Grow a window on the right. While its total is over K, drop hours from the left. Keep the longest window seen.",
        "Try every run with two loops and a running total."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 061516.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q7",
      "context": "exercises",
      "questionNumber": 7,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A pani puri cart counts the plates sold in each hour, in order. There are n ≤ 100,000 hours and each count is a whole number from 1 to 10^9. What is the fewest hours in a row that together sold at least S plates? Example: [6, 3, 1, 5, 1, 1, 4] and S = 13. The answer is 4 hours (6, 3, 1, 5 sell 15). Pair or run? Any minus numbers? Shortest, or exact? Then choose.",
      "options": [
        "from the left.",
        "Sort the hours from the biggest and add them until the total reaches S.",
        "Keep running totals with a notebook of the latest day of each total, and look up the total minus S.",
        "Use a window of exactly S hours."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 061539.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q8",
      "context": "exercises",
      "questionNumber": 8,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A newspaper vendor delivers to n ≤ 100,000 houses in a line. Each house takes one language of paper, written as a code up to 10^9. How many runs of houses in a row take exactly K different languages? Example: codes [2, 1, 2, 3, 1] and K = 2 gives 5 runs. A computer does about 10\" simple steps in a second. Which method is right?",
      "options": [
        "One window: drop houses while it has more than K languages, and add r - I + 1 whenever it has exactly K.",
        "Keep running totals of the codes with a notebook, and look up the total minus K.",
        "Count the runs with at most K languages and the runs with at most K -- 1 languages, each with a window, and subtract.",
        "For every run, put its codes in a set and read the size."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 061620.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q9",
      "context": "exercises",
      "questionNumber": 9,
      "totalQuestions": 20,
      "type": "match",
      "prompt": "An auto-rickshaw stand lists the fares of n ≤ 500 trips, sorted from the lowest to the highest, each a whole number up to 10^9. The union wants four different trips whose fares add up to exactly T. Example: fares [1, 2, 3, 5, 9, 20] and T = 15. The answer is yes (1 + 2 + 3 + 9).",
      "sourceScreenshot": "Screenshot 2026-11-22 061651.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q10",
      "context": "exercises",
      "questionNumber": 10,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A cold storage room holds n ≤ 100,000 boxes in a fixed order. Box i weighs w_i kg (up to 10^9). A lorry carries a block of boxes that sit next to each other, with total weight at most C. The boxes cannot be moved, split or reordered. The owner has D lorry trips. What is the smallest C that carries all the boxes in D trips? Example: [4, 9, 3, 6, 8, 2] and D = 3 give C = 13 (blocks 4 + 9, 3 + 6, 8 + 2). Pair or run? A given total, or a number to choose? Then choose the method.",
      "options": [
        "Slide a window over the boxes, adding boxes while the total is at most C.",
        "Keep running totals with a notebook, and look up the total minus C.",
        "Binary search on C from the heaviest box to the total. For each C, fill trips in order and count them. Keep the first C that needs at most D trips.",
        "Sort the boxes from the heaviest to the lightest, then fll the trips."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 080239.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q11",
      "context": "exercises",
      "questionNumber": 11,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "Next stage. In the ATM question you counted the runs of days with a net total of exactly K. A self-help group's passbook now lists the money paid in and out each day (negative when money goes out). The treasurer wants the longest run of days with a net total of exactly K. n ≤ 100,000. Example: [3, -3, 3, -3, 1, 1] and K = 2. The longest run is all 6 days, so the answer is 6. What does the notebook keep now?",
      "options": [
        "Write each total with its first day, only once. Start with 0 on day -1. Each day, look up the total minus K and measure.",
        "Write each total with its latest day, replacing the old one each time.",
        "Grow a window and drop days from the left while the total is over K."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 061838.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q12",
      "context": "exercises",
      "questionNumber": 12,
      "totalQuestions": 20,
      "type": "unknown",
      "prompt": "(truck), in order of arrival. n  100,000. The officer wants the longest run of vehicles with exactly twice as many cars as trucks. That is not a total yet. Example: C C C C c T T C C. The longest such run is C c C C T T, 6 vehicles (4 cars, 2 trucks). Choose every change that makes it a total of O, so that a run has twice as many cars as trucks exactly when its total is 0. Give each car +1 and each truck -1, then look for the longest run with total 0. Give each car +1 and each truck -2, then find the longest run with total 0 with a notebook of first days. Count all cars and trucks, and answer 3 x the smaller of (cars - 2) and trucks. Give each car -1 and each truck +2, then find the longest run with total 0 with a notebook of first",
      "sourceScreenshot": "Screenshot 2026-11-22 061910.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q13",
      "context": "exercises",
      "questionNumber": 13,
      "totalQuestions": 20,
      "type": "put-in-order",
      "prompt": "A godown register lists the stock change each day: a = [3, -1, 2, 1, -2, 2]. A negative number means goods went out. Put the lines in order so that the code prints the number of runs of days whose total is exactly K, here K = 3. K may also be 0 in other tests.",
      "sourceScreenshot": "Screenshot 2026-11-22 061943.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q14",
      "context": "exercises",
      "questionNumber": 14,
      "totalQuestions": 20,
      "type": "fill-blanks",
      "prompt": "A paddy mandi records the change in its stock each day, in quintals, negative when stock goes out: a = [1, -1, 1, 2, 1, 1, -3]. How many runs of days have a total of exactly K = 2? Use the notebook of running totals. It starts with O seen once. Each day add how many times (total - K) is in",
      "sourceScreenshot": "Screenshot 2026-11-22 062033.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q15",
      "context": "exercises",
      "questionNumber": 15,
      "totalQuestions": 20,
      "type": "unknown",
      "prompt": "A tiffin service records the number of customers who joined minus the number who left each day, so a day can be negative. How many runs of days in a row have a net total of exactly K? A classmate's solution is shown below. It prints the right answer for both samples: [2, 3, 5] with K = 5 (answer 2) and [1, -1, 4] with K = 4 (answer 2). On [4, -4, 3] with K = 0 it prints 4, but the true count is 1. Select the line that is in the wrong place. Select the words that answer the question. Select a selected word again to undo it. seen = (0: 1] count, p = 0, 0 for x in a: p=p+x seen[p] = seen.get(p, 0) + 1 count = count + seen.get(p - K, 0) print(count)",
      "sourceScreenshot": "Screenshot 2026-11-22 062116.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q16",
      "context": "exercises",
      "questionNumber": 16,
      "totalQuestions": 20,
      "type": "numeric",
      "prompt": "A gym records the members who joined minus the members who left each day: a = [2, 2, -3, -2, 3, -2, 3, -1] (days 0 to 7). Find the length of the longest run of days that has a total of exactly K = 3. Use the notebook of first days. It starts with O on day -1. Each day, look up (total - K), measure, and write the total only if it is new. Write one row for each day.",
      "sourceScreenshot": "Screenshot 2026-11-22 062154.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q17",
      "context": "exercises",
      "questionNumber": 17,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A photocopy shop records its paper stock change each day: positive when paper arrives, negative when it is used. n ≤ 100,000 days. Find the longest run of days with a total of exactly K. A solution found online: first = {) best, p = 0, 0 for i in 0 .. n-l: print(best) It prints the right answer for both samples: [6, 1, 2, -1] with K = 3 (answer 2) and [2, 5, -3, 2] with K = 4 (answer 3),. Which one input shows that the code is wrong? Work each input by hand and write what the code prints and what the true length is.",
      "options": [
        "p = p + a[i] if p - K in first: best = max(best, i - first[p - K]) if p not in first: first[p] = i",
        "a = [1, -1, 3, 2],K = 5"
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 062223.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q18",
      "context": "exercises",
      "questionNumber": 18,
      "totalQuestions": 20,
      "type": "match",
      "prompt": "Next stage. In the ATM question you looked up the total minus K. A bangle shop packs its bangles in boxes of 5, and records the stock change each day (negative when stock goes out): a = [4, -4, -5, -5, -2, -2]. How many runs of days have a total that is divisible by 5? to 4 for minus numbers too. Four rules are on the left. Match each rule with what it counts on the example. The right side has five outcomes, so one of them fits no rule. Choose from (1) Counts 12 runs: it counts every pair of equal remainders in both orders. (2) Counts O runs: no run has a total of exactly 5. (3) Counts 1 run: it looks up K minus today's remainder, the pair-sum habit. (4) Counts 3 days: the days when the running total is divisible by 5. (5) Counts 6 runs, which is right: the four totals with remainder 0 give 4 × 3 / 2 = 6. (A) No match Look up K minus today's remainder in the notebook of remainders. (B) No match",
      "sourceScreenshot": "Screenshot 2026-11-22 062300.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q19",
      "context": "exercises",
      "questionNumber": 19,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A lottery stall prints a small whole number code on each ticket. The auditor wants the number of runs of tickets in a row whose codes have XOR exactly K. (XOR of a run is the codes combined with ^, and the XOR of no codes is 0.) A classmate's solution: seen = {0: 1] count, P = 0, 0 for x in codes: print(count) It prints the right answer for both samples: [3, 5, 6] with K = 0 (answer 1) and [2, 2] with K = 0 (answer 1). Which one input shows that the code is wrong? Work each input by hand and write what the code prints and what the true count is.",
      "options": [
        "P=p^x count = count + seen.get(p - K, o) seen[p] = seen.get(p, 0) + 1"
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 062400.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-exercises-q20",
      "context": "exercises",
      "questionNumber": 20,
      "totalQuestions": 20,
      "type": "unknown",
      "prompt": "A scooter showroom has the sales of n = 5 days: a = [3, 5, 2, 6, 4] (days 1 to 5). A classmate builds running totals and answers \"total sales from day i to day j\" (days counted from 1):",
      "sourceScreenshot": "Screenshot 2026-11-22 062429.png",
      "verification": "VERIFIED",
      "correctAnswer": null,
      "code": "n = 5\nP = [0] * (n + 1)      # P[0] = 0\nfor k in 1 .. n - 1:\n    P[k] = P[k - 1] + a[k]   # a[k] is the sales of day k\ndef total(i, j):\n    return P[j] - P[i - 1]",
      "promptAfterCode": "It gave the right answer for both samples: total(1, 3) and total(2, 4). Work each of the four queries below by hand. For each one, tick every statement that is true. At least one statement is true for every query."
    },
    {
      "id": "day3-recap-q1",
      "context": "recap",
      "questionNumber": 1,
      "totalQuestions": 4,
      "type": "single-choice",
      "prompt": "Yesterday the window held 3 days. Today a polling station counts voters in groups of k = 4 hours. a = [5, 9, 4, 7, 3, 8, 6]. The first total is 25. Which line moves the window at r = 4?",
      "options": [
        "total = total + a[r] - a[r - k + 1]",
        "total = total + a[r] - a[r - k - 1]",
        "Add the 4 hours again for every start.",
        "total = total + a[r] - a[r - k]"
      ],
      "correctAnswer": "total = total + a[r] - a[r - k]",
      "feedback": "When hour r = 4 comes in, hours 1 to 4 are the window, so hour 0 goes out: a[r - k] = a[0]. The new total is 25 + 3 - 5 = 23. The line is total = total + a[r] - a[r - k].",
      "sourceScreenshot": "Day-3.mp4 @ 00:11 & 00:32",
      "verification": "VERIFIED"
    },
    {
      "id": "day3-recap-q2",
      "context": "recap",
      "questionNumber": 2,
      "totalQuestions": 4,
      "type": "single-choice",
      "prompt": "Yesterday the window dropped days while the total was too big. Today a radio station wants the longest run When should the window drop songs from the left?",
      "options": [
        "While the total of the codes is above a limit.",
        "While the song just added is already inside the window.",
        "Never drop one song: when a song repeats, start a new empty window.",
        "While the window holds more than 2 songs."
      ],
      "sourceScreenshot": "Day-3.mp4 @ 00:17",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-recap-q3",
      "context": "recap",
      "questionNumber": 3,
      "totalQuestions": 4,
      "type": "numeric",
      "prompt": "Yesterday the window wrote down its length while the total was big enough, and then dropped a day from the left. Today an ice factory has daily orders [3, 1, 4, 2, 5, 2, 1, 6]. What is the fewest days in a row",
      "sourceScreenshot": "Day-3.mp4 @ 00:22",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day3-recap-q4",
      "context": "recap",
      "questionNumber": 4,
      "totalQuestions": 4,
      "type": "single-choice",
      "prompt": "Yesterday we counted the runs with a total of at most K by adding r - 1 + 1 at each day. An orchid nursery has [2, 1, 2, 1, 2] and now asks for the runs with a total of exactly K = 3. (No negative numbers.) What do we do?",
      "options": [
        "Add r - 1 + 1 only on the days when the total equals K.",
        "Count the runs with at most 4 and subtract the runs with at most 3.",
        "Count the runs with at most 3 and subtract the runs with at most 2.",
        "Try every run with two loops."
      ],
      "correctAnswer": "C Count the runs with at most 3 and subtract the runs with at most 2.",
      "sourceScreenshot": "Day-3.mp4 @ 00:28",
      "verification": "TRANSCRIBED",
      "feedback": "C Count the runs with at most 3 and subtract the runs with at most 2. Worked solution Every run with total exactly 3 is a run with at most 3 that is not a run with at most 2. So count both with the window and subtract. On [2, 1, 2, 1, 2]: at most 3 gives 9, at most 2 gives 5, and 9 - 5 = 4."
    }
  ]
};
