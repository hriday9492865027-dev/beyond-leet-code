// Content data for Sliding Window
// Precision-extracted from Gurujada workshop screenshots and full-day recordings

import { DayData } from './types';

export const day2Data: DayData = {
  "id": "day-2",
  "dayNumber": 2,
  "title": "Sliding Window",
  "slug": "day-2-sliding-window",
  "description": "Master the sliding window technique: building windows, finding longest and shortest windows, and recognizing when the window method breaks.",
  "pages": [
    {
      "id": "overview",
      "title": "Overview",
      "type": "overview",
      "slug": "overview"
    },
    {
      "id": "recap-of-day-1",
      "title": "Recap of Day 1",
      "type": "practice-sheet",
      "slug": "recap-of-day-1",
      "questionCount": 4,
      "durationMinutes": 10,
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "Day 2 Sliding window - Practice sheet 1 of 7",
            "Start the sheet",
            "NextWiclcometo Day2→",
            "Next Welcome to Day 2→",
            "Stop: the first total that fits is the answer.",
            "Write the total down if it is the best so far, then move the left finger right.",
            "Write the total down, then move the right finger left.",
            "Count the pairs that fit instead of keeping the best total.",
            "@ Start scratchpad",
            "With your seratchpad",
            "numbers",
            "Or type your own question...",
            "Send",
            "puas",
            "Stop at the first triple whose total equals T, and say none if there is no such triple.",
            "Run the two fingers once on the whole list.",
            "Fix one number, run the two fingers on the rest, and keep the total with the smallest distance from",
            "Try every triple with three loops.",
            "Start saratchpad",
            "Fill the places from the writer to the end with o.",
            "Nothing: the list is already right.",
            "Fill the places from 0 up to the writer with 0.",
            "Sort the list.",
            "V Right",
            "1 of 1 marks",
            "sum",
            "action",
            "count",
            "4 + 20 = 24",
            "no",
            "4 + 15 = 19",
            "fits: add 4",
            "6 + 15 = 21",
            "6 + 11 = 17",
            "fits: add 2",
            "9 + 11 = 20",
            "VRigho",
            "VRight",
            "Your questions to Vidya",
            "Ask about this question",
            "4 questions - 10 min Your answers are saved as you go, so you can leave and come back.",
            "2 Try again",
            "Your attempts",
            "Attempt1 Submitted Fri 20 Nov, 19:24 IST 4 of 4",
            "See the answers",
            "Previous: Overview",
            "Next Welcome to Day 2 →"
          ]
        }
      ]
    },
    {
      "id": "welcome-to-day-2",
      "title": "Welcome to Day 2",
      "type": "lesson",
      "slug": "welcome-to-day-2",
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "Day 2 . Sliding window - Lesson 2 of 7",
            "Welcome to Day 2",
            "remiun",
            "vignan-day2-video-web.mp4",
            "1 comment -sainivas: its very helpfull",
            "Open",
            "2 Class can see",
            "New",
            "1 comment . Jillella Roshan: annd",
            "1 comment - sainivas: its very help full",
            "P Class can see",
            "1 comment - Jillella Roshan: good",
            "g Class can see",
            "1comment -viswak_55",
            "2) Class can see",
            "03",
            "2 comments 60+",
            "1 comment Varshini Seerapu",
            "Open y",
            "lass can see",
            "1 comment - MAVURI LOHIT KUMAR: it is a very good platform",
            ", Cass can see",
            "1 comment - Dhana Naram: good",
            "Cass can see",
            "1 comment - Vaddi Prasanth: good",
            "Open *",
            "Class can see",
            "1 comment - tanooja: done",
            "1 comment -atchutrao: nice",
            "2Class can see",
            "1 comment - Rahul Boyina: nice",
            "dass can see",
            "1 comment -harsha: nicee",
            ", dass can see",
            "1 comment - kamalakar: nice",
            "SClass can see",
            ", Qass can see",
            "1comment-ArifaHussain Bhanu:Good",
            "1 comment - Gudla Janani: good",
            "Open v",
            "2 comments - Kitte Pravalika: Excellent",
            "1comment-Lavanya Ch:good",
            "A, lass can see",
            "2comments-Katta BhanuPrakash Setti:Nice",
            ", lass can see",
            "01comment-Hemadurga",
            "1 comment - Pavan Puneeth: good",
            "P Cass can see",
            "1 comment - Koushita Poorna duddu: very helpful",
            "&dlass can see",
            "1 comment - Menda Sai Jahnavi",
            ", Class can see",
            "1 comment - bhavana sri",
            "Adda comment",
            "Aska question, orsay what helped you...",
            "Add a picture",
            "Class",
            "Teachers only",
            "Send",
            "Class: everyone here can read it. Teachers only: just you and the teachers.",
            "The 60 newest conversations are shown.",
            "Show older conversations",
            "Previous: Recap of Day 1",
            "Next The window→",
            "Temiun"
          ]
        }
      ]
    },
    {
      "id": "the-window",
      "title": "The Window",
      "type": "lesson",
      "slug": "the-window",
      "videos": [
        {
          "file": "Day-2 the window vid 1.mp4",
          "label": "vid 1"
        },
        {
          "file": "Day-2 the window vid 2.mp4",
          "label": "vid 2"
        }
      ],
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "Day 2 . Sliding window Lesson 3 of 7",
            "The window",
            "Read to the end of the page",
            "Watch the video in part 3",
            "Watch the video in part 4"
          ]
        },
        {
          "heading": "1 - The problem",
          "lines": [
            "A village has a rain gauge. It recorded the rain in millimetres for 8 days, in order.",
            "Day",
            "Rain (mm)",
            "A farmer wants the wettest 3 days in a row. A run is days that sit next to each other.",
            "Which 3 days, and how much rain fell in them?",
            "A window is a run of fixed length that we move along the list. Here the window has 3 days. Look at days 1 to",
            "3 first, then days 2 to 4, and so on to the end of the list. This idea is called a sliding window."
          ]
        },
        {
          "heading": "2 - Try it first",
          "lines": [
            "Days 1 to 3 had 6 + 0 + 4 = 10 mm. Now we look at days 2 to 4. What changed?",
            "All three days are new",
            "One day came in (day 4) and one day went out (day 1)",
            "Only day 4 was added, nothing went out",
            "Days 1 to 3 had 10 mm. Day 4 had 9 mm and day 1 had 6 mm. How much rain fell in days 2 to 4?",
            "19 mm",
            "13mm",
            "15 mm",
            "9 mm"
          ]
        },
        {
          "heading": "3 - The idea (video, 2 minutes)",
          "lines": [
            "13 mm",
            "thousand steps",
            "One day came in (day 4) and one day went out (day 1) - right answer",
            "Days 2 and 3 are in both groups. Day 4 joined, and day 1 left. So we do not need to add everything again.",
            "15mm",
            "One day came in (day 4) and one day went out (day 1)  right answer",
            "Days 2 and 3 are in both groups, Day 4 joined, and day 1 left. So we do not need to add everything again.",
            "13 mm—right answer",
            "Add the day that came in and subtract the day that went out: 10 + g - 6 = 13 mm. Adding them again gives",
            "the same: 0 + 4 +9 = 13.",
            "the same: 0 + 4 + 9 = 13.",
            "The window . The idea",
            "Watched 0 seconds",
            "The window - The idea",
            "Watched o seconds",
            "A fitness band counts the steps you walk each day, in thousands.",
            "Six days: 5, 2, 8, 3, 7 and 1.",
            "Which 3 days in a row had the most steps?",
            "Picture a window that covers exactly 3 days.",
            "The first window holds 5, 2 and 8.",
            "The total is 15.",
            "Slide the window one day to the right.",
            "Think of a window that always covers exactly 3 days. Add the first 3 days once. Then slide the window one day",
            "to the right. One day comes in and one day goes out, so you only add the new day and subtract the old day.",
            "Adding all the days again for every start is slow when the window is big. With n = 1,oo,o00 and a window of",
            "50,000 days, it is about 250 crore steps. The window size never changes, so this works even when some",
            "numbers are negative.",
            "Adding all the days again for every start is slow when the window is big. With n = 1,00,000 and a window of",
            "The window always holds k days (here k = 3). Add the frst k days once.",
            "Slide one day: add the day that comes in, subtract the day that goes out.",
            "Every day comes in once and goes out once, so n days need about n steps."
          ]
        },
        {
          "heading": "4 - Watch it worked out (video, 90 seconds)",
          "lines": [
            "The window . Worked out",
            "Rain in millimetres for 8 days: 6, 0, 4, 9, 2, 7, 3 and 5.",
            "Which 3 days in a row had the most rain?",
            "A window holds 3 days.",
            "The first window is 6 plus 0 plus 4.",
            "The total is 10.",
            "We add three numbers only this one time.",
            "After that, we only add one day and subtract one day.",
            "4-Watchit worked out (video,90 seconds)",
            "The window. Worked out",
            "The same steps, to read at your own speed:",
            "Window",
            "Comes in",
            "Goes out",
            "Total",
            "Days 1 to 3",
            "6+0+4=10",
            "Days 2 to 4",
            "10 + 9 - 6 = 13",
            "Days 3 to 5",
            "13 + 2 - 0 = 15",
            "Days 4 to 6",
            "15 + 7 - 4 = 18",
            "Days 5 to 7",
            "18 + 3 - 9 = 12",
            "Days 6 to 8",
            "12 +5 -2=15",
            "The biggest total is 18 mm, on days 4 to 6 (9, 2 and 7)."
          ]
        },
        {
          "heading": "5 - The method in code",
          "lines": [
            "6 + 0 + 4 = 10",
            "18 + 3 - 9 =12",
            "12 + 5 - 2 = 15",
            "rain = [6, 0, 4, 9, 2, 7, 3, 5]",
            "k = 3",
            "total = sum(rain[:k])",
            "# the first window: 10",
            "best = total",
            "for right in range(k, len(rain)):",
            "total += rain[right]",
            "# the day that comes in",
            "total -= rain[right - k]",
            "# the day that goes out",
            "best = max(best, total)",
            "print(best)",
            "# 18"
          ]
        },
        {
          "heading": "6 - The trap",
          "lines": [
            "Many students subtract the wrong day: rain[right - k + 1]. The day that goes out is rain[right",
            "k].",
            "When the window moves to days 2 to 4 (right = 3), day 1 goes out. That is rain[o], which is rain[3",
            "@ Question - Choose one answer",
            "A student finds the biggest total of k = 2 days in a row. The code is:",
            "total = sun(rain[:k])",
            "total += rainrioht1",
            "When the window moves to days 2 to 4 (right = 3), day 1 goes out, That is rain[0], which is rain[3",
            "3]",
            "Question - Choose one answer",
            "total -= rain[right - k + 1]",
            "# mistake here",
            "What does it print for rain = [3, 1, 4, 2, 6]? Work through it step by step.",
            "Check my answer",
            "7 . Vidya asks you",
            "# nistake here",
            "7 - Vidya asks you",
            "Vidya asks questions about this lesson",
            "Not counted for 'done'",
            "V Right",
            "Solution.",
            "Budget: five numbers. The point is which day goes out.",
            "Idea: when the window of k days moves right to end at right, the day that leaves is rain[right",
            "k]. Using rain[right - k + 1] takes out a day that is stll inside the window.",
            "Test: first window 3 + 1 = 4. Right = 2: 4 + 4 - rain[1] (1) = 7. Right = 3: 7 + 2 - rain[2] (4) = 5.",
            "Right = 4: 5 + 6 - rain[3] (2) = 9. The best is 9. The true answer is 8 (the days 2 and 6).",
            "Not counted for'done\"",
            "A few short questions. Write each answer the way you would explain it to a fiend. Your teachers can see it.",
            "@ Start the questions",
            "2 Comments.11",
            "1comment -Beeja Devadasu:good",
            "Open y",
            "Class can see",
            "New",
            "1 comment - Giduthuri Maha lakshmi shanmuka sai: Excellent",
            "Open v",
            "@dass cansee",
            "2Comments·11",
            "1 comment - Beeja Devadasu: good",
            "2dass can see",
            "1comment-Giduthuri Maha lakshmishanmuka sai: Excellent",
            "Open *",
            "dass can see",
            "1 comment - pekala sharath vamshi: good",
            "A, Qass can see",
            "1 comment - Kandi Hema Latha: Inspired",
            "Qdass cansee",
            "1 comment - songali sai: great",
            "A dass can see",
            "1 comment - Reshma: good",
            "1 comment - tanooja: done",
            "2 Class.can sep",
            "1 comment -tanooja: done",
            "1 comment - Gudla Janani: good",
            "g,Class can see",
            "1comment.GonuguntlaAmrutha",
            "1 comment - Sharmila Sahukari: good",
            "1comment-roopabangari:Iunderstandthisclass",
            "Add a comment",
            "Ask a question, or say what helped you...",
            "Add a picture",
            "lass",
            "Teachers only",
            "Send"
          ]
        }
      ],
      "tables": [
        {
          "title": "The same steps, to read at your own speed:",
          "headers": [
            "Window",
            "Comes in",
            "Goes out",
            "Total"
          ],
          "rows": [
            [
              "Days 1 to 3",
              "",
              "",
              "6 + 0 + 4 = 10"
            ],
            [
              "Days 2 to 4",
              "9",
              "6",
              "10 + 9 - 6 = 13"
            ],
            [
              "Days 3 to 5",
              "2",
              "0",
              "13 + 2 - 0 = 15"
            ],
            [
              "Days 4 to 6",
              "7",
              "4",
              "15 + 7 - 4 = 18"
            ],
            [
              "Days 5 to 7",
              "3",
              "9",
              "18 + 3 - 9 = 12"
            ],
            [
              "Days 6 to 8",
              "5",
              "2",
              "12 + 5 - 2 = 15"
            ]
          ]
        }
      ]
    },
    {
      "id": "longest-and-shortest-window",
      "title": "Longest and Shortest Window",
      "type": "lesson",
      "slug": "longest-and-shortest-window",
      "videos": [
        {
          "file": "Day-2 Longest and Shortest window vid 1.mp4",
          "label": "vid 1"
        },
        {
          "file": "Day-2 Longest and Shortest window vid 2.mp4",
          "label": "vid 2"
        }
      ],
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "Day 2 . Sliding window - Lesson 4 of 7",
            "Longest and shortest window",
            "Read to the end of the page",
            "Watch the video in part 3",
            "Watch the video in part 4"
          ]
        },
        {
          "heading": "1 - The problem",
          "lines": [
            "A dairy collection centre counts the milk it receives each day, in 10-litre cans, for 7 days:",
            "Day",
            "Cans",
            "Two questions. Days must sit next to each other."
          ]
        },
        {
          "heading": "2 - Try it first",
          "lines": [
            "Longest run with at most 8 cans. The window holds days 1 and 2 (4 + 3 = 7). Day 3 brings 6 cans, so the",
            "window total is 13. What do we do?",
            "Drop days from the left until the total is at most 8",
            "thn",
            "Stop, the answer is 2 days",
            "Drop day 3 and keep the rest",
            "Shortest run with at least 9 cans. The window holds days 2 and 3 (3 + 6 = 9). That is enough. What do we",
            "2MOUOP",
            "Write down 2 days, then drop day 2 and look again",
            "Grow the window to the right",
            "Stop, a shorter run is not possible",
            "The window is too big, so we make it smaller from the left, the old end. We drop day 1 (total 9), then day 2",
            "(total 6). Now it is allowed again.",
            "2Mou op"
          ]
        },
        {
          "heading": "3 - The idea (video, 2 minutes)",
          "lines": [
            "Longest: atmost 6pages",
            "Write down 2 days, then drop day 2 and look again  right answer",
            "The window is big enough, so we write down its length. Then we drop from the left to see whether a shorter",
            "window is also big enough.",
            "Longest: at most6pages",
            "Longest:atmost6pages",
            "The longest and the shortest window - The idea",
            "Watched O seconds",
            "Watched 0 seconds",
            "A reader notes the pages she reads each day: 3, 1, 4, 2 and 2.",
            "Two questions.",
            "The longest run of days with at most 6 pages.",
            "And the shortest run of days with at least 8 pages.",
            "Both use a window that grows on the right and drops days on the left.",
            "Longest first.",
            "Add 3, then 1, then 4.",
            "Both questions use the same window. It grows on the right and drops days on the left. It never goes back.",
            "Both need every number to be zero or more, Only one thing changes: when you update the best length (the",
            "tables below call it \"write'). For the longest run you update after the window is allowed again. For the shortest",
            "nin vou undate while the window is hid enauch.",
            "A reader notes the pages she reads each day: 3, 1, 4, 2 and 2",
            "run you update while the window is big enough.",
            "Longest: grow on the right, drop on the left while the window is too big, then update the best length.",
            "the left.",
            "The window only moves forward, so n days need about 2n steps."
          ]
        },
        {
          "heading": "4 - Watch it worked out (video, 90 seconds)",
          "lines": [
            "Longest: at most 8",
            "Shortest:atleast9",
            "The longest and the shortest window - Worked out",
            "Milk cans for 7 days: 4, 3, 6, 2 5, 1 and 3.",
            "Milk cans for 7 days: 4, 3, 6, 2, 5, 1 and 3.",
            "First, the longest run with at most 8 cans.",
            "Then, the shortest run with at least g.",
            "Add 4.",
            "The total is 4.",
            "Add 3.",
            "The same steps, to read at your own speed. First, the longest run with at most 8 cans:",
            "Total after adding",
            "Window after dropping",
            "Day added",
            "Daysdropped",
            "Length",
            "1 (4 cans)",
            "none",
            "days 1 to 1",
            "2 (3 cans)",
            "days 1 to 2",
            "3 (6 cans)",
            "13",
            "day 1, day 2",
            "days 3 to 3",
            "4 (2 cans)",
            "days 3 to 4",
            "5 (5 cans)",
            "day 3",
            "days 4 to 5",
            "6 (1 can)",
            "days 4 to 6",
            "7 (3 cans)",
            "11",
            "day 4, day 5",
            "days 6 to 7",
            "Days dropped",
            "The longest is 3 days (days 4 to 6: 2 + 5 + 1 = 8). Now the shortest run with at least 9 cans:",
            "Write the length, then drop",
            "not enough yet",
            "write 3, drop day 1; write 2, drop day 2",
            "write 3, drop day 3",
            "day5 4 to 6",
            "write 4, drop day 4; write 3, drop day 5",
            "The smallest number written is 2 days (days 2 and 3: 3 + 6 = 9)."
          ]
        },
        {
          "heading": "5 - The method in code",
          "lines": [
            "cans = [4, 3, 6, 2, 5, 1, 3]",
            "left, total, longest = , 0, α",
            "for right in range(1en(cans)) :",
            "total += cans[right]",
            "while total > 8:",
            "# too big: drop fron the left",
            "total -= cans[left]",
            "left += 1",
            "longest = max(longest, right",
            "- left + 1)",
            "# write after the window is allowed",
            "chortact",
            "left, total, longest = a, o, a",
            "for right in range(len(cans)) :",
            "longest = max(longest, right - left + 1)",
            "left, total, shortest = , 0, len(cans) + 1",
            "while total >= 9:",
            "# big enough: write, then drop fron the left",
            "shortest = rin(shortest, right - left + 1)",
            "print(longest, shortest)",
            "#32"
          ]
        },
        {
          "heading": "6 - The trap",
          "lines": [
            "On the days 1, 1, 5 with at most 3, this wrong order records 3. The right answer is 2.",
            "Question-Chooseoneanswer",
            "A student finds the longest run of days with a total at most linit. All numbers are zero or more. The",
            "code is:",
            "Question ·Chooseoneanswer",
            "left, total, best = o, a, α",
            "for right in range(len(a)):",
            "total += a[right]",
            "best = max(best, right - left + 1)",
            "# mistake here",
            "while total > lirit:",
            "total -= a[left]",
            "print(best)",
            "Which input proves the code wrong? For each option, work out what the code prints and the true",
            "longest run.",
            "a = [2, 2, 2].limit = 6",
            "a = [2, 5, 1].1imit = 4",
            "a = [1, 2, 3].1limit = 10",
            "a = [4, 1, 1,",
            "1l.limit = 3",
            "Check my answer",
            "Many students update the best length before dropping days. Then they use a window that is too big.",
            "@ Question - Choose one answer",
            "A student finds the longest run of days with a total at most 1init, All numbers are zero or more. The",
            "left, total, best = 0, o, 9",
            "a = [2, 2, 2]. 1imit = 6",
            "a = [2, 5, 1].limit = 4",
            "a = [1, 2, 3]. 1imit = 10",
            "il, limit :",
            "a = [2, 5, 1], limit = 4",
            "V Correct answer",
            "a = [1, 2, 3].1imit = 10",
            "a = [4, 1, 1, 1].limit = 3",
            "V Right",
            "Solution.",
            "Budget: tiny lists; the point is when to write the length.",
            "Idea: the window is allowed only after the while loop has dropped days. Writing the length before",
            "the loop can write the length of a window that is too big.",
            "Test: [2, 5, 1] with limit 4. True runs: 2 alone and 1 alone ft. 5 alone is already more than 4, and 2",
            "a = [2, 5, 1]. limit = 4",
            "a = [1, 2, 3],1imit = 10",
            "Test: [2, 5, 1] with limit 4. True runs: 2 alone and 1 alone fit. 5 alone is already more than 4, and 2",
            "+ 5 = 7 and 5 + 1 = 6 are too big. The true longest is 1. The code: right = 1, total 7, it writes length 2,",
            "then drops days. It prints 2. So B breaks it.",
            "7 - Vidya asks you",
            "Vidya asks questions about this lesson",
            "Not counted for 'done'",
            "A few short questions. Write each answer the way you would explain it to a friend. Your teachers can see it.",
            "@ Start the questions",
            "2Comments·14",
            "At least9",
            "O Watch again",
            "written",
            "2x",
            "Watched 88 seconds",
            "The total is 9.",
            "Write 3.",
            "1249",
            "Drop 5.",
            "151",
            "155",
            "The numbers written are 3, 2, 3, 4 and 3.",
            "The smallest is 2.",
            "The shortest run is days 2 and 3."
          ]
        }
      ],
      "tables": [
        {
          "title": "The same steps, to read at your own speed. First, the longest run with at most 8 cans:",
          "headers": [
            "Day added",
            "Total after adding",
            "Days dropped",
            "Window after dropping",
            "Length"
          ],
          "rows": [
            [
              "1 (4 cans)",
              "4",
              "none",
              "days 1 to 1",
              "1"
            ],
            [
              "2 (3 cans)",
              "7",
              "none",
              "days 1 to 2",
              "2"
            ],
            [
              "3 (6 cans)",
              "13",
              "day 1, day 2",
              "days 3 to 3",
              "1"
            ],
            [
              "4 (2 cans)",
              "8",
              "none",
              "days 3 to 4",
              "2"
            ],
            [
              "5 (5 cans)",
              "13",
              "day 3",
              "days 4 to 5",
              "2"
            ],
            [
              "6 (1 can)",
              "8",
              "none",
              "days 4 to 6",
              "3"
            ],
            [
              "7 (3 cans)",
              "11",
              "day 4, day 5",
              "days 6 to 7",
              "2"
            ]
          ]
        },
        {
          "title": "Now the shortest run with at least 9 cans:",
          "headers": [
            "Day added",
            "Total after adding",
            "Write the length, then drop",
            "Window after dropping"
          ],
          "rows": [
            [
              "1",
              "4",
              "not enough yet",
              "days 1 to 1"
            ],
            [
              "2",
              "7",
              "not enough yet",
              "days 1 to 2"
            ],
            [
              "3",
              "13",
              "write 3, drop day 1; write 2, drop day 2",
              "days 3 to 3"
            ],
            [
              "4",
              "8",
              "not enough yet",
              "days 3 to 4"
            ],
            [
              "5",
              "13",
              "write 3, drop day 3",
              "days 4 to 5"
            ],
            [
              "6",
              "8",
              "not enough yet",
              "days 4 to 6"
            ]
          ]
        }
      ]
    },
    {
      "id": "when-the-window-breaks",
      "title": "When the Window Breaks",
      "type": "lesson",
      "slug": "when-the-window-breaks",
      "videos": [
        {
          "file": "Day-2 When the window breaks vid 1.mp4",
          "label": "vid 1"
        },
        {
          "file": "Day-2 When the window breaks vid 2.mp4",
          "label": "vid 2"
        }
      ],
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "Day 2 . 5liding window - Lesson 5 of 7",
            "When the window breaks",
            "Read to the end of the page",
            "Watch the video in part 3",
            "Watch the video in part 4"
          ]
        },
        {
          "heading": "1 - The problem",
          "lines": [
            "A village tank is flled by rain and emptied by use. The level changes by some centimetres each day. A minus",
            "sign means the level fell. Here are two lists of 5 days. In list B, day 2 is a fall:",
            "Day",
            "List A",
            "List B",
            "How many runs of days change the level by exactly 3 cm? A run is days that sit next to each other. Find",
            "the answer for A and for B."
          ]
        },
        {
          "heading": "2 - Try it first",
          "lines": [
            "We drop the first day from the window 3, -1, 2 (total 4). The first day is 3. Does the total get smaller?",
            "Yes, here",
            "No",
            "In which list is it always true that dropping a day from the left never raises the total?",
            "Both lists"
          ]
        },
        {
          "heading": "3 - The idea (video, 2 minutes)",
          "lines": [
            "Yes, here  right answer",
            "Dropping 3 takes 3 away: 4 - 3 = 1, so the total fell here. But drop the -1 from the window -1, 2, 2 (total 3)",
            "and the total becomes 4. It went up.",
            "hundreds of rupees",
            "Nand the total becomes 4. It went up.",
            "List A right answer",
            "In list A every number is zero or more. In list B the -1 can be dropped, and then the total goes up by 1.",
            "hundredsofrupees",
            "-3",
            "0:00 / 2:141x",
            "When the window breaks · The idea",
            "Watched 0 seconds",
            "A phone wallet shows how your money changed each day, in hundreds of rupees.",
            "Three days: minus 3, 4 and 2.",
            "Minus 3 means money went out.",
            "How many runs of days have a total of at most 2?",
            "A run is days that sit next to each other.",
            "By hand.",
            "Minus 3 alone: yes.",
            "The window counts \"exactly 3\" in two steps. Count the runs with total at most 3. Count the runs with total at",
            "most 2. Subtract. For each day, the window counts the runs that end on that day and fit the limit. That count is",
            "the window width. This works only when dropping a day never raises the total. With a negative number, a run",
            "that was too big can become small enough later. But the window has already dropped its first days and will",
            "not look at it again.",
            "Exactly K runs = runs with total at most K, minus runs with total at most K - 1.",
            "The grow-and-drop window needs every number to be zero or more. The fixed-size window does not.",
            "A negative number breaks it, Use running totals (Day 3's lesson)."
          ]
        },
        {
          "heading": "4 - Watch it worked out (video, 90 seconds)",
          "lines": [
            "The window counts \"exactly 3 in two steps. Count the rurns with total at most 3. Count the runs with total at",
            "ListA",
            "When the window breaks - Worked out",
            "A tank's level channes each dav in centimetres",
            "How many runs total exacty 3?",
            "The window counts runs with at most 3, and runs with at most 2, then subtracts.",
            "List A, at most 3: widths 1, 1, 2, 1, 2.",
            "That is 7.",
            "The same steps, to read at your own speed. Each cell is the window width on that day.",
            "A: at most 3",
            "A: at most 2",
            "B: at most 3",
            "B: at most 2",
            "Total",
            "10",
            "List A: 7 - 4 = 3 runs. By hand: 3, then 1 + 2, then 2 + 1. Correct.",
            "List B: 10 - 5 = 5 runs. By hand: 3, then -1 + 2 + 2, then 2 + 1. Only 3 runs, The window is wrong.",
            "Why? On day 4 the window is -1, 2, 2, total 3, width 3. The window counts the run 2, 2 too. But 2 + 2 = 4,",
            "which is more than 3. Dropping the -1 raised the total."
          ]
        },
        {
          "heading": "5 - The method in code",
          "lines": [
            "List B: 10 - 5 = 5 runs. By hand: 3, then -1 + 2 + 2, then 2 + 1. Only 3 runs. The window is wrong.",
            "def at_rost(days, 1init):",
            "left, total, runs = 0, 0, 8",
            "for right in range(len(days)):",
            "total += days[right]",
            "while left <= right and total > linit:",
            "# drop days from the left",
            "total -- days[left]",
            "def at_most(days, 1imit):",
            "left, total, runs = 0, 0, 0",
            "left += 1",
            "runs += right - left + 1",
            "# runs ending on this day",
            "return runs",
            "1ist_a = [3, 1, 2, 2, 1]",
            "print(at_most(list_a, 3) - at_most(list_a, 2))",
            "# 3, correct for A",
            "1ist_b = [3, -1, 2, 2, 1]",
            "print(at_most(list_b, 3) - at_most(list_b, 2))",
            "# 5, wrong for B: the answer is 3"
          ]
        },
        {
          "heading": "6 - The trap",
          "lines": [
            "Many students trust the window because it worked on a list with no negative numbers. A list like B gives",
            "an answer that looks sensible and is wrong.",
            "Always test one input with a negative number.",
            "Question - Choose one answer",
            "On the list [3, -1, 2, 2, 1] the window method counts the runs with total exactly 3 as at most 3 (10",
            "runs) minus at most 2 (5 runs) = 5. The true answer is 3. On [3, 1, 2, 2, 1] the same method gives",
            "def at_rost(days, linit) :",
            "left, total, runs = 8, 0, 8",
            "for right in range(len(days)) :",
            "while left <= right and total > limit:",
            "total -= days[left]",
            "? Question-Chooseoneanswer",
            "7 - 4 = 3, which is right.",
            "Which sentence says why the window breaks on the first list?",
            "Dropping a day from the left can make the total bigger when that day is negative, so the",
            "window loses runs and counts runs that do not fit.",
            "idow cannot count runs with an exact total at all.",
            "A window works only when the list is sorted.",
            "The window is too slow for five days.",
            "Check my answer",
            "Which method?",
            "runs] minus at most 2 (5 runs) = 5. The true answer is 3. On [3, 1, 2, 2, 1] the same method gives",
            "Dropping a day from the left can make the total bigger when that day is",
            "V Correct answer",
            "negative, so the window loses runs and counts runs that do not fit.",
            "A window cannot count runs with an exact total at all.",
            "V Right",
            "Solution.",
            "Budget: five days. Speed is not the question; the count is wrong.",
            "Idea: the window counts every start between left and right as valid because a shorter run should",
            "have a smaller total. That is true only when no number is negative.",
            "Test: on [3, -1, 2, 2, 1] with limit 3, the window at day 4 is -1, 2, 2 (total 3, width 3). The",
            "window counts the run 2, 2 too. But 2 + 2 = 4 is more than 3. Dropping the -1 made the total go",
            "up. So A is the reason.",
            "Same list A: 3, 1, 2, 2, 1. Three questions look alike. The method depends on the words.",
            "Question",
            "Brute force",
            "Method",
            "every run, about",
            "Sliding window (Day 2's lessons). Answer:",
            "The longest run with total at most 5",
            "n’ /2",
            "3 days.",
            "Any two days with total exactly 4",
            "every pair",
            "Sort, then two pointers (Day 1's lessons).",
            "Not a run.",
            "Runs with total exactly 3, if a day can be",
            "every run",
            "Not the window. Day 3's lesson.",
            "negative",
            "Ask two things. Is it a pair or a run? Can a number be negative?",
            "In an interview, callit: sliding window, for the longest, the shortest and the at-most-K questions.",
            "7 - Vidya asks you",
            "Vidya asks questions about this lesson",
            "Not counted for 'done\"",
            "A few short questions. Write each answer the way you would explain it to a friend. Your teachers can see it.",
            "@ Start the questions",
            "n/2",
            "In an interview, call it: sliding window, for the longest, the shortest and the at-most-K questions.",
            "Not counted for 'done?",
            "Comments·20",
            "1 comment - Beeja Devadasu: good",
            "Open y",
            "dass can see",
            "New",
            "1 comment - Dhana Naram: Good",
            "Grow-",
            "and",
            "-arop",
            "O Watch again",
            "no negatives",
            "When thewindowbreaks -Worked out",
            "Watched 117 seconds",
            "The total is 3."
          ]
        }
      ],
      "tables": [
        {
          "title": "The same steps, to read at your own speed. Each cell is the window width on that day.",
          "headers": [
            "Day",
            "A: at most 3",
            "A: at most 2",
            "B: at most 3",
            "B: at most 2"
          ],
          "rows": [
            [
              "1",
              "1",
              "0",
              "1",
              "0"
            ],
            [
              "2",
              "1",
              "1",
              "2",
              "1"
            ],
            [
              "3",
              "2",
              "1",
              "2",
              "2"
            ],
            [
              "4",
              "1",
              "1",
              "3",
              "1"
            ],
            [
              "5",
              "2",
              "1",
              "2",
              "1"
            ],
            [
              "Total",
              "7",
              "4",
              "10",
              "5"
            ]
          ]
        },
        {
          "title": "Which method?",
          "headers": [
            "Question",
            "Brute force",
            "Method"
          ],
          "rows": [
            [
              "The longest run with total at most 5",
              "every run, about n^2 / 2",
              "Sliding window (Day 2's lessons). Answer: 3 days."
            ],
            [
              "Any two days with total exactly 4",
              "every pair",
              "Sort, then two pointers (Day 1's lessons). Not a run."
            ],
            [
              "Runs with total exactly 3, if a day can be negative",
              "every run",
              "Not the window. Day 3's lesson."
            ]
          ]
        }
      ]
    },
    {
      "id": "exercises-sliding-window",
      "title": "Exercises – Sliding Window",
      "type": "practice-sheet",
      "slug": "exercises-sliding-window",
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
            "Day 2 . Sliding window - Lesson 7 of 7 . Optional",
            "3 more problems"
          ]
        },
        {
          "heading": "1. LeetCode 1456. Maximum Number of Vowels in a Substring of Given Length-—Medium. Cue: keep the",
          "lines": [
            "vowel count in a fixed-length window.",
            "2, LeetCode 3. Longest Substring Without Repeating Characters - Medium. Cue: grow on the right, and",
            "drop characters from the left while one repeats.",
            "distinct values in the array.",
            "Comments - 8",
            "1 comment - Thanu sri Konari: good",
            "Open y",
            ", lass can see",
            "New",
            "1 comment - Rechal shalini Tirukoti: good",
            "dass can see",
            "1 comment - p.bhavana sri satya: good",
            "Open *",
            "A Class can see",
            "1COmment - GIDUTHURI SAI TANUSHA: EXCELLENT",
            "Cass can see"
          ]
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "day2-exercises-q1",
      "context": "exercises",
      "questionNumber": 1,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A campus cycle stand counts the cycles parked in each hour. There are n ≤ 100,000 hours, and each count is a whole number from 0 to 10^9. The caretaker wants the lowest total over any k consecutive hours, to plan repairs in the quietest stretch. The number k is given; any value from 1 up to n is possible. Example: counts [1, 9, 9, 1, 5, 5] and k = 2. The 2-hour totals are 10, 18, 10, 6, 10, so the answer is 6.",
      "sourceScreenshot": "Screenshot (720).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q2",
      "context": "exercises",
      "questionNumber": 2,
      "totalQuestions": 20,
      "type": "numeric",
      "prompt": "A tea stall counts the cups sold in each hour: a = [6, 2, 7, 3, 8, 1, 5, 9, 4]. A shift of 4 consecutive hours is called busy if it sells at least 19 cups. How many of the 4-hour shifts are busy?",
      "sourceScreenshot": "Screenshot (721).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q3",
      "context": "exercises",
      "questionNumber": 3,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A ration shop counts the customers served in each hour, in order. There are n  100,000 hours, and each count is a whole number from o to 10^9. Find the longest stretch of consecutive hours whose total is at most K customers. Example: counts [5, 3, 1, 4, 2, 2, 6] and K = 8. The run 3, 1, 4 has total 8, and no longer run fits, so the answer is 3. A computer does about 10^9 simple steps in a second. First write the step budget for n = 100,000, and underline the words that tell you which method to use. Then pick one.",
      "options": [
        "Sort the counts and keep adding the smallest ones while the total stays at most K.",
        "Try every run with two loops and a running total.",
        "Add hours on the right one at a time. While the total is over K, drop hours from the left. Keep the longest window seen.",
        "Use a window of exactly K hours and slide it along."
      ],
      "sourceScreenshot": "Screenshot 2026-11-20 194808.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q4",
      "context": "exercises",
      "questionNumber": 4,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A wedding kitchen counts the trays served in each hour, in order. There are n ≤ 100,000 hours, and each count is a whole number from 1 to 10^9. What is the fewest consecutive hours that together served at least S trays? Example: counts [1, 6, 1, 3, 3, 2] and S = 9. The hours 6, 1, 3 serve 10 trays, and no run of 2 hours reaches 9, so the answer is 3. A computer does about 10^9 simple steps in a second. Which plan is right?",
      "options": [
        "Add hours on the right. While the total is at least S, record the length and drop hours from the left.",
        "Sort the counts from largest to smallest and add them until the total reaches S.",
        "Find the longest run with total at most S.",
        "Try every run with two loops and stop at the shortest one that reaches s."
      ],
      "sourceScreenshot": "Screenshot (722).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q5",
      "context": "exercises",
      "questionNumber": 5,
      "totalQuestions": 20,
      "type": "put-in-order",
      "prompt": "A bakery counts the loaves sold in each hour, in order: a = [3, 1, 2, 4, 1, 2]. No count is negative, Put the lines in order so that the code counts the runs of consecutive hours whose total is at most K, here K = 5. The window is valid after the while loop, and every run that ends at hour r and starts inside the window is",
      "sourceScreenshot": "Screenshot (723).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q6",
      "context": "exercises",
      "questionNumber": 6,
      "totalQuestions": 20,
      "type": "numeric",
      "prompt": "A bank counter records the customers served in each hour: a = [4, 2, 5, 1, 3, 3, 2, 6]. Run the code for the longest run below by hand for K = 9. What does it print?",
      "sourceScreenshot": "Screenshot (725).png",
      "verification": "VERIFIED",
      "correctAnswer": null,
      "code": "best, total, l = 0, 0, 0\nfor r in 0 .. n-1:\n    total = total + a[r]\n    while total > K:\n        total = total - a[l]\n        l = l + 1\n    best = max(best, r - l + 1)\nprint(best)",
      "promptAfterCode": "Write one row for each r, with l, total and best."
    },
    {
      "id": "day2-exercises-q7",
      "context": "exercises",
      "questionNumber": 7,
      "totalQuestions": 20,
      "type": "unknown",
      "prompt": "A post office records the parcels handled in each hour, in order: n ≤ 100,000 hours, each count a whole number from 1 to 10^9. Find the fewest consecutive hours with at least S parcels in total. A classmate's solution: best, total, 1 = n + 1, 0, α for r in o .. n-1: total = total + a[r] while total > S: best = min(best, r - １ + 1) total = total - a[1] 1=1+1 .uny yons ou, sueaw T + u # print(best) It prints the right answer for both samples: [9, 1] with S = 5 (answer 1) and [3, 7, 2] with S = 5 (answer 1). Work each of the four inputs below by hand. For each one, tick every statement that is true. At least one statement is true for every input. (p)",
      "sourceScreenshot": "Screenshot (726).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q8",
      "context": "exercises",
      "questionNumber": 8,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "Next stage. In the kitchen question you found the shortest run with total at least S, measuring inside the while total >= s loop. A petrol pump now counts the litres sold in each hour, every count at least 1, and asks how many runs of consecutive hours sell at least S litres. n ≤ 100,000. Example: [3, 1, 4, 2, 2] and S = 6 gives 7 runs. After the while total >= s loop has dropped hours from the left, which line counts them?",
      "options": [
        "After the loop, count = count + 1.",
        "After the loop, count = count + (r - 1 + 1).",
        "After the loop, add 1 if any hours were dropped in this step.",
        "Count the runs with total at most s, then subtract from n(n + 1) / 2."
      ],
      "sourceScreenshot": "Screenshot (728).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q9",
      "context": "exercises",
      "questionNumber": 9,
      "totalQuestions": 20,
      "type": "numeric",
      "prompt": "A vegetable market records the kilograms of tomatoes sold in each hour: a = [2, 5, 1, 3, 4, 2, 6]. Run the code for the shortest run by hand for S = 11. What does it print?",
      "sourceScreenshot": "Screenshot (729).png",
      "verification": "VERIFIED",
      "correctAnswer": null,
      "code": "best, total, l = n + 1, 0, 0\nfor r in 0 .. n-1:\n    total = total + a[r]\n    while total >= S:\n        best = min(best, r - l + 1)\n        total = total - a[l]\n        l = l + 1\nprint(best)",
      "promptAfterCode": "Write the lengths measured at each r on your scratchpad."
    },
    {
      "id": "day2-exercises-q10",
      "context": "exercises",
      "questionNumber": 10,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A streetlight log has one value for each hour: 1 if a fault was reported in that hour, o if not. n ≤ 100,000. How many runs of consecutive hours contain exactly S faults? (S ≥ 1.) Example: [0, 1, 1] and S = 2. The runs [1, 1] and [0, 1, 1] both have 2 faults, so the answer is 2. A computer does about 10^9 simple steps in a second. Which plan counts correctly?",
      "options": [
        "One window: drop days from the left while the total is over S, and add 1 whenever the total equals",
        "Count the runs with at most s faults, then subtract the runs with at most s -- 1 faults.",
        "Count the runs with at most s faults, then subtract the runs with at most s + 1 faults.",
        "Try every run with two loops and a running total."
      ],
      "sourceScreenshot": "Screenshot (730).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q11",
      "context": "exercises",
      "questionNumber": 11,
      "totalQuestions": 20,
      "type": "match",
      "prompt": "Next stage. In the cycle-stand question you slid a window of k hours along a list. A hospital's night roster is a ring: after the last hour of the day comes the first hour of the next day. The nurse-calls in each of n ≤ 100,000 hours are in a list, and the ring makes a stretch of k hours possible across the end. Find the largest total of k hours in a row on the ring. (k ≤ n.) Example: [8, 7, 1, 2, 9] and k = 3. The stretch 9, 8, 7 wraps round the end and totals 24. Four plans are on the left. Match each plan with what happens when you use it. The right side has five outcomes, so one of them fits no plan. Choose from (1) Right the biggest window is 9 + 8 + 7 = 24, which wraps round the end. (2) Wrong answer 19: one copied item too few, so the last wrapped window is missing. (4) Too slow: with n = 100,000 and k = 50,000 that is 5,000,000,000 additions, about 50 seconds. (5) Wrong answer 25: it adds the biggest k items of the ring, which need not be in a row. (A) No match Slide a window of k hours along the list as it is, and keep the highest total.",
      "sourceScreenshot": "Screenshot (731).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q12",
      "context": "exercises",
      "questionNumber": 12,
      "totalQuestions": 20,
      "type": "fill-blanks",
      "prompt": "A mobile repair counter logs one value per hour: 1 if a phone was repaired in that hour, o if not. The log is a [0, 1, 0, 1, 1, 0, 1]. Count the runs of consecutive hours with exactly 2 repairs. Subtract two counts: the runs with at most 2 repairs, minus the runs with at most 1. In each pass, after the",
      "sourceScreenshot": "Screenshot (732).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q13",
      "context": "exercises",
      "questionNumber": 13,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "Next stage. In the ration-shop question the limit was on a total. A sari shop now logs the colour code of each of its n ≤ 100,000 sales (codes up to 10^9; the same colour repeats). Find the longest run of consecutive sales that has at most 2 different colours. Example: [3, 1, 3, 2, 2, 1, 1] gives 4 (the run 2, 2, 1, 1). The window must know how many different colours it holds. Which way of keeping that number is right?",
      "options": [
        "Add 1 to kinds for every sale added, and subtract 1 for every sale dropped.",
        "Keep a count for each colour. Add 1 to kinds when a count rises from 0, and subtract 1 when a count falls to o.",
        "Keep a set of the colours in the window. Add a colour on entry, and remove it when its sale is dropped.",
        "After every move, count the different colours in the window from scratch."
      ],
      "sourceScreenshot": "Screenshot (733).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q14",
      "context": "exercises",
      "questionNumber": 14,
      "totalQuestions": 20,
      "type": "unknown",
      "prompt": "A rain-gauge station records the change in a pond's water level in mm for each day, in order. The change is negative on a day when the level falls. There are n days and a given k ≤ n. Find the highest total change over any k consecutive days, A classmate's solution is shown below. It prints the right answer for both samples: [2, -1, 4, 3] with k = 2 (answer 7) and [5, -2, 6] with k = 3 (answer 9). On [-3, -5, -2] with k = 2 it prints 0, but the true answer is -7, because every window total is below 0. Select the line that makes the code wrong. Select the words that answer the question. Select a selected word again to undo it. best, total = 0, 0 for r in o .. n-1: total = total + a[r] ifr >= k: total = total - a[r - k] if r >= k - 1:",
      "sourceScreenshot": "Screenshot (734).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q15",
      "context": "exercises",
      "questionNumber": 15,
      "totalQuestions": 20,
      "type": "match",
      "prompt": "Next stage. In the market question you printed the length of the shortest run with total at least S. An internet cafe now logs the minutes used in each of its n ≤ 100,000 hours (each at least 1) and wants where that shortest run starts: print the position of its first hour, counting from o. If two runs are equally short, print the earlier one. Example: [5, 4, 5, 6, 2, 1, 6, 4] and S = 13. The shortest run has length 3, and the first such run is 5, 4, 5 at position 0. Four rules for setting start are on the left. Match each rule with what it prints on the example. The right side has five outcomes, so one of them fits no rule. Choose from (1) Prints 1: by then 1 has moved one past the first hour of the run. (2) Prints 4: it keeps the latest valid window, not the shortest one. (3) Prints 0, the first of the shortest runs (5, 4, 5),. This is right. (4) Prints 2: with <= a later run of the same length replaces the earlier one. (5) Prints 3: it prints the length of the shortest run, not where it starts. (A) Inside the while, before dropping a[1j: if r - 1 + 1 < best, set best = r - 1 + No match",
      "sourceScreenshot": "Screenshot (735).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q16",
      "context": "exercises",
      "questionNumber": 16,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A photo studio records the minutes spent on each booking, in order: n ≤ 100,000 bookings, each a whole number from 1 to 10^9. Find the longest run of consecutive bookings with a total of at most K minutes. A solution found online: best, total, 1 = 0, 0, 0 for r in o .. n-l: print(best) It prints the right answer for both samples: [1, 2, 3] with K = 3 (answer 2) and [4, 4, 4] with K = 5 (answer 1). Which one input shows that the code is wrong? Work each input by hand and write what the code prints and what the true answer is.",
      "options": [
        "total = total + a[r] if total > K: total = 0 1=r+1 best = max(best, r - 1 + 1)",
        "a = [2, 2, 2],K = 6"
      ],
      "sourceScreenshot": "Screenshot (736).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q17",
      "context": "exercises",
      "questionNumber": 17,
      "totalQuestions": 20,
      "type": "unknown",
      "prompt": "A student asks an AI model: \"How many runs of consecutive minutes at a metro turnstile have a total of exactly K entries? Every minute has at least 1 entry.\" The AI answers with this code and says: \"The window never holds more than K, so every run it counts totals exactly K. I tested it on both samples and they pass.\"",
      "sourceScreenshot": "Screenshot (737).png",
      "verification": "VERIFIED",
      "correctAnswer": null,
      "code": "count, total, l = 0, 0, 0\nfor r in 0 .. n-1:\n    total = total + a[r]\n    while total > K:\n        total = total - a[l]\n        l = l + 1\n    count = count + (r - l + 1)\nprint(count)",
      "promptAfterCode": "The samples are [5, 5, 5] with K = 5 (answer 3) and [3, 4] with K = 3 (answer 1). Audit the answer. Choose every statement about it that is true.",
      "options": [
        "It counts the runs with total at most K, not exactly K. On [3, 1, 1, 1] with K = 5 it prints 9; the answer is 1.",
        "The length should be r - l, not r - l + 1.",
        "The while should use total >= K.",
        "Nothing is wrong: both samples pass.",
        "Both samples pass because every run it counts there is one value, so \"at most K\" and \"exactly K\" give the same count."
      ]
    },
    {
      "id": "day2-exercises-q18",
      "context": "exercises",
      "questionNumber": 18,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A fish market logs the type of fish in each of its n ≤ 100,000 sales, as a code up to 10^9. How many runs of consecutive sales contain exactly K different types? A dlassmate's solution: freq = empty map count, 1 = 0, 0 for r in o .. n-l: print(count) It prints the right answer for both samples: [6, 6, 6, 9] with K = 1 (answer 7] and [3, 3] with K = 1 (answer 3). Which one input shows that the code is wrong? Work each input by hand and write what the code prints and what the true count is.",
      "options": [
        "# type -> count in the window",
        "freq[b[r]] = freq[b[r]] + 1 # a missing key counts as 0 while size(freq) > K: freq[b[]]] = freq[b[]]] - 1 if freq[b[1]] == o: remove b[1] from freq 1=1+1 if size(freq) == K: count = count + (r - 1 + 1)"
      ],
      "sourceScreenshot": "Screenshot (739).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q19",
      "context": "exercises",
      "questionNumber": 19,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "Next stage. In the petrol-pump question you counted runs by a total. A spice market now logs the spice code of each of its n ≤ 100,000 sales (codes up to 10^9). A window keeps a map of code -+ count and drops days from the left while the number of different codes is more than K. How many runs of consecutive sales have at most K different spices? Example: [1, 2, 1, 3, 3] with K = 2 gives 11 runs. After the drops, which line adds the right number?",
      "options": [
        "count = count + 1",
        "count - count + size(freq)",
        "if size(freq) == K: count  count + (r - l + 1)",
        "count = count + (r - 1 + 1)"
      ],
      "sourceScreenshot": "Screenshot (740).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-exercises-q20",
      "context": "exercises",
      "questionNumber": 20,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "An electricity board records the units used in each hour, in order: n ≤ 100,000 hours, each a whole number from 0 to 10^9. It asks q ≤ 20 questions. Each question gives a limit K and asks for the longest run of consecutive hours with total at most K.",
      "sourceScreenshot": "Screenshot (741).png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day2-recap-q1",
      "context": "recap",
      "questionNumber": 1,
      "totalQuestions": 4,
      "type": "single-choice",
      "prompt": "Yesterday we looked for two tickets that cost exactly T. Today a circus wants the two tickets with the largest total that is still at most L Prices are sorted, [5, 12, 15, 30, 32, 38], L = 46. One finger is at each end. When the total is at most L, what does the code do?",
      "options": [
        "Stop: the first total that fits is the answer.",
        "Write the total down if it is the best so far, then move the left finger right.",
        "Write the total down, then move the right finger left.",
        "Count the pairs that fit instead of keeping the best total."
      ],
      "correctAnswer": "B Write the total down if it is the best so far, then move the left finger right.",
      "sourceScreenshot": "Day-2.mp4 @ 00:29",
      "verification": "TRANSCRIBED",
      "feedback": "B Write the total down if it is the best so far, then move the left finger right. Worked solution Yesterday a total that fitted ended the search. Today it only means \"possible', so we write it down if it is the best so far. 5 + 38 = 43 fits: best so far 43, move the left finger right."
    },
    {
      "id": "day2-recap-q2",
      "context": "recap",
      "questionNumber": 2,
      "totalQuestions": 4,
      "type": "numeric",
      "prompt": "Yesterday we counted the pairs with a total of at most T by adding r - 1 at each fit. Today a kite shop counts the pairs with a total strictly below T = 20. The prices are sorted: [4, 6, 9, 11, 15, 20]. How many pairs? Use the same rule with the left finger 1 and the right finger r.",
      "correctAnswer": "Your answer",
      "sourceScreenshot": "Day-2.mp4 @ 00:42",
      "verification": "TRANSCRIBED",
      "feedback": "Worked solution sum action count 4 + 20 = 24"
    },
    {
      "id": "day2-recap-q3",
      "context": "recap",
      "questionNumber": 3,
      "totalQuestions": 4,
      "type": "single-choice",
      "prompt": "Yesterday three numbers had to total exactly T. A known problem (LeetCode 16, 3Sum Closest) asks for the three numbers whose total is closest to T. A langar kitchen has sorted sack weights [5, 11, 14, 17, 24] and T = 50. What changes?",
      "options": [
        "Stop at the first triple whose total equals T, and say none if there is no such triple.",
        "Run the two fingers once on the whole list.",
        "Fix one number, run the two fingers on the rest, and keep the total with the smallest distance from",
        "Try every triple with three loops."
      ],
      "correctAnswer": "C Fix one number, run the two fingers on the rest, and keep the total with the smallest distance from T.",
      "sourceScreenshot": "Day-2.mp4 @ 00:48",
      "verification": "TRANSCRIBED",
      "feedback": "C Fix one number, run the two fingers on the rest, and keep the total with the smallest distance from T. Worked solution Still fix one number and use two fingers on the rest. Only the test changes: for each total, remember how far it is from T (the distance), and keep the closest one. On [5, 11, 14, 17, 24] with T = 50 the closest total is 49 (11 + 14 + 24), at distance 1. No triple"
    },
    {
      "id": "day2-recap-q4",
      "context": "recap",
      "questionNumber": 4,
      "totalQuestions": 4,
      "type": "single-choice",
      "prompt": "Yesterday the reader and writer removed the zeros from a = [3, 0, 5, o, 7] and returned w. Today a cycle rental needs the same list with the zeros moved to the end, in place, other numbers in order. After the reader has finished, what must the writer do?",
      "options": [
        "Fill the places from the writer to the end with o.",
        "Nothing: the list is already right.",
        "Fill the places from 0 up to the writer with 0.",
        "Sort the list."
      ],
      "correctAnswer": "A Fill the places from the writer to the end with 0.",
      "sourceScreenshot": "Day-2.mp4 @ 00:54",
      "verification": "TRANSCRIBED",
      "feedback": "A Fill the places from the writer to the end with 0. Worked solution After the loop the list is [3, 5, 7, o, 7] and w = 3. The kept numbers are at the front, but the places from w to the end still hold old numbers. Fill the places w to the end with o: the list becomes [3, 5, 7, e, ]."
    }
  ]
};
