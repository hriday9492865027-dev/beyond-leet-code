// Content data for Binary Search on the Answer
// Precision-extracted from Gurujada workshop screenshots and full-day recordings

import { DayData } from './types';

export const day4Data: DayData = {
  "id": "day-4",
  "dayNumber": 4,
  "title": "Binary Search on the Answer",
  "slug": "day-4-binary-search-on-the-answer",
  "description": "Apply binary search to optimization: guess in halves, find the smallest and largest number that works, and solve real-world feasibility problems.",
  "pages": [
    {
      "id": "overview",
      "title": "Overview",
      "type": "overview",
      "slug": "overview"
    },
    {
      "id": "recap-of-day-3",
      "title": "Recap of Day 3",
      "type": "practice-sheet",
      "slug": "recap-of-day-3",
      "questionCount": 4,
      "durationMinutes": 10,
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "4 questions - 10 min Your answers are saved as you go, so you can leave and come back.",
            "start the sheet",
            "Previous: Overview",
            "Next Guess in halves →",
            "numhers",
            "Notanswered",
            "numbers",
            "Send",
            "V Right",
            "1 of 1 marks",
            "VRight",
            "Right",
            "Ask about thisquestion",
            "4 questions - 10 min : Your answers are saved as you go, so you can leave and come back.",
            "Try again",
            "Your attempts",
            "Attempt 1",
            "Submitted Sun 22 Nov, 07:20 IST",
            "4of4",
            "See the answers"
          ]
        }
      ]
    },
    {
      "id": "guess-in-halves",
      "title": "Guess in Halves",
      "type": "lesson",
      "slug": "guess-in-halves",
      "videos": [
        {
          "file": "Day-4 Guess in halves vid 1.mp4",
          "label": "vid 1"
        },
        {
          "file": "Day-4 Guess in halves vid 2.mp4",
          "label": "vid 2"
        }
      ],
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "Guess in halves",
            "Read to the end of the page",
            "Watch the video in part 3",
            "Watch the video in part 4"
          ]
        },
        {
          "heading": "1 . The problem",
          "lines": [
            "down. They are in degrees Celsius.",
            "Hour",
            "10",
            "Reading",
            "18",
            "19",
            "21",
            "22",
            "24",
            "25",
            "27",
            "28",
            "30",
            "31",
            "The plants need at least 30 degrees. At which hour is the reading first at least 30?"
          ]
        },
        {
          "heading": "2 - Try it first",
          "lines": [
            "The reading at hour 5 is 24, and the list never goes down. Can the answer be before hour 5?",
            "Yes, maybe hour 3",
            "A greenhouse records its temperature every hour from morning. The sun is rising, so the readings never go",
            "No, hours 0 to 5 are all at most 24",
            "Only if we scan the list",
            "We cannot say",
            "There are 12 readings. You look at hour 6 and see 25. How many hours can you rule out?",
            "-rightanswer",
            "No,hours0to5areallatmost24rightanswer",
            "Hours 0 to 5 are all at most 24, which is below 30. One look at hour 5 rules out all of them.",
            "Hours 0 to 5are all at most 24, which is below 30.One look at hour5 rules out all of them.",
            "- right answer",
            "12",
            "Hours 0 to 6 are all at most 25, so 7 hours are out.One look removed about half the list."
          ]
        },
        {
          "heading": "3 - The idea (video, 2 minutes)",
          "lines": [
            "First number at least 25",
            "At least 25",
            "Hours 0to 6are all at most25, so 7hours are out.Onelook removed about half the list.",
            "Firstnumberatleast25",
            "23",
            "36",
            "42",
            "Guess in halves - The idea",
            "Watched 0 seconds",
            "A street has 8 houses.",
            "Their numbers go up from the first to the last: 5, 12, 18, 23, 27, 31, 36, 42.",
            "You want the first house with a number of at least 25.",
            "You could walk from the first door.",
            "With a street of ten lakh houses, that is up to ten lakh looks.",
            "Too slow.",
            "But the numbers are in order.",
            "The list is sorted, so one look at the middle rules out half of it. If you scanned the list, 10,00,000 readings",
            "could need 10,00,000 looks. Guessing in halves needs at most 20, because 22 is 10,48,576. This is binary",
            "search.",
            "Keep two numbers, low and high. The answer is always between them. Look at the middle reading. If it is",
            "below 30, the middle and everything before it are out. Otherwise the middle may be the first one, so keep it. If",
            "could need 10,00,000 looks. Guessing in halves needs at most 20, because 220 is 10,48,576. This is binary",
            "no reading is at least 30, low ends at 12, the end of the list.",
            "The list is sorted, so one look at the middle rules out half.",
            "Middle too small: low = mid + 1.",
            "Middle big enough: high = mid, because it may be the first."
          ]
        },
        {
          "heading": "4 - Watch it worked out (video, 90 seconds)",
          "lines": [
            "Guess in halves - Worked out",
            "A greenhouse records the temperature every hour.",
            "The readings for hours 0 to 11 are 18, 19,",
            "19, 21, 22, 24, 25, 27, 28, 30, 30 and 31.",
            "They never go down.",
            "At which hour is the reading first at least 30?",
            "The list is sorted, so one look rules out half.",
            "Low is 0.",
            "The same steps, to read at your own speed:",
            "Low",
            "High",
            "Middle hour",
            "At least 30?",
            "So",
            "No",
            "answer is after hour 6: low = 7",
            "answer is hour 9 or earlier: high = 9",
            "Yes",
            "answer is after hour 8: low = 9",
            "hour 9",
            "Three looks in place of ten. Hour 10 also reads 30, but hour 9 is the first.",
            "5  The method in code",
            "readings = [18, 19, 19, 21, 22, 24, 25, 27, 28, 30, 30, 31]",
            "target = 30",
            "low, high = 0, len(readings)",
            "# the answer is between low and high",
            "while low < high:",
            "mid = (low + high) // 2"
          ]
        },
        {
          "heading": "5 . The method in code",
          "lines": [
            "lon, high = 0, len(readings)",
            "if readings[mid] < target:",
            "low = mid + 1",
            "# mid is too small: throw it away",
            "else:",
            "high = mid",
            "# mid may be the first: keep it",
            "print(low)",
            "# 9"
          ]
        },
        {
          "heading": "6 - The trap",
          "lines": [
            "Many students write low = mid when the middle is too small. The middle is already ruled out, so it must",
            "go.",
            "With low = mid the search stops moving at low = 8 and high = 9. The middle is 8 again, and the loop",
            "never stops.",
            "6 #"
          ]
        },
        {
          "heading": "6 . The trap",
          "lines": [
            "Many students write low - mid when the middle is too small. The middle is already ruled out, so it must",
            "90.",
            "Question · Choose one answer",
            "A student searches the greenhouse readings for the first reading of at least 30, but writes low = nid",
            "when the middle is too small:",
            "reading5 = [18, 19, 19, 21, 22, 24, 25, 27, 28, 30, 30, 31]",
            "low = mid",
            "high = nid",
            "With low = mid the search stops moving at low - 8 and high = 9. The middle is 8 again, and the loop",
            "readings=[18,19,19,21,22,24,25,27,28,30,30,31]",
            "What happens?",
            "A student searches the greenhouse readings for the first reading of at least 30, but writes low = mid",
            "low, high - o, len(readings)",
            "It prints 9, the same as the right code.",
            "It never stops. Low stays 8 and high stays 9.",
            "It prints 8.",
            "It prints 12, the end of the list.",
            "It never stops.Low stays 8 and high stays 9.",
            "Check my answer",
            "7 Vidya asks you",
            "Vidya asks questions about this lesson",
            "Not counted for \"done\"",
            "A few short questions. Write each answer the way you would explain it to a friend. Your teachers can see it.",
            "?Start the questions",
            "VCorrect answer",
            "V Right",
            "Solution.",
            "The steps are: low 0, high 12, middle 6 (reading 25), low becomes 6. Then middle 9 (30), high",
            "becomes 9. Then middle 7 (27), low becomes 7. Then middle 8 (28), low becomes 8. Now low is 8 and",
            "high is 9. The middle is 8 again and low stays 8 and the loop never ends.",
            "The middle was too small, so it must be thrown away: low = mid + 1.",
            "7 . Vidya asks you",
            "@ start the questions",
            "Comments · 5",
            "1 comment - Benugu Simhadri: good",
            "Open",
            "O, Class can see",
            "New",
            "1 comment - TARUN: good",
            "Looks 3",
            "At least30",
            "11",
            "O Watch again",
            "low",
            "high",
            "2x",
            "Guess in halves -Worked out",
            "Watched 101 seconds",
            "The reading is 28",
            "Too small.",
            "Low becomes 9.",
            "1 comment - songali sai: useful",
            ", Class can see",
            "1 comment- Beeja Devadasu: good",
            "A, Class can see",
            "Addacomment",
            "Ask a question, orsay whathelped you...",
            "Add a picture",
            "Class",
            "Teachers only",
            "puas公",
            "Class: everyone here can read it. Teachers only: just you and the teachers.",
            "Previous: Recap of Day 3",
            "Next The smallest number that works →"
          ]
        }
      ],
      "tables": [
        {
          "title": "The same steps, to read at your own speed:",
          "headers": [
            "Low",
            "High",
            "Middle hour",
            "Reading",
            "At least 30?",
            "So"
          ],
          "rows": [
            [
              "0",
              "12",
              "6",
              "25",
              "No",
              "answer is after hour 6: low = 7"
            ],
            [
              "7",
              "12",
              "9",
              "30",
              "Yes",
              "answer is hour 9 or earlier: high = 9"
            ],
            [
              "7",
              "9",
              "8",
              "28",
              "No",
              "answer is after hour 8: low = 9"
            ],
            [
              "9",
              "9",
              "",
              "",
              "",
              "hour 9"
            ]
          ]
        }
      ]
    },
    {
      "id": "the-smallest-number-that-works",
      "title": "The Smallest Number That Works",
      "type": "lesson",
      "slug": "the-smallest-number-that-works",
      "videos": [
        {
          "file": "Day-4 The samellest number that works vid 1.mp4",
          "label": "vid 1"
        },
        {
          "file": "Day-4 The samellest number that works vid 2.mp4",
          "label": "vid 2"
        }
      ],
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "The smallest number that works",
            "Read to the end of the page",
            "Watch the video in part 3",
            "Watch the video in part 4"
          ]
        },
        {
          "heading": "1 . The problem",
          "lines": [
            "You have 8 lab experiments to write in your record, in the order they were done. The pages each one needs:",
            "Experiment",
            "Pages",
            "12",
            "15",
            "You have 3 evenings. Each evening you write some experiments, in order, without skipping. You want the",
            "heaviest evening to be as light as possible.",
            "What is the smallest number of pages for the heaviest evening?"
          ]
        },
        {
          "heading": "2 - Try it first",
          "lines": [
            "Before any method: which of these is certainly too small to be the answer?",
            "14 pages",
            "26 pages",
            "30 pages",
            "46 pages",
            "And which of these certainly works?",
            "stil to do"
          ]
        },
        {
          "heading": "1 - The problem",
          "lines": [
            "14pagesrightanswer",
            "14 pages  right answer",
            "Experiment 3 alone needs 15 pages. No evening can hold it with a cap of 14. So the answer is at least 15, the",
            "biggest single experiment.",
            "14 pages - right answer",
            "15 pages",
            "77 pages  right answer",
            "None of them, we must try each",
            "77 pages -- right answer",
            "All 8 experiments together are 77 pages. With a cap of 77, one evening is enough. So the answer is",
            "somewhere from 15 to 77."
          ]
        },
        {
          "heading": "3 - The idea (video, 2 minutes)",
          "lines": [
            "Smallest load, 2 trips"
          ]
        },
        {
          "heading": "3 . The idea (video, 2 minutes)",
          "lines": [
            "The smallest number that works : The idea",
            "The smallest number that works - The idea",
            "Watched 0 seconds",
            "A farmer has 5 sacks in a line: 5, 3, 8, 2 and 4 kilograms.",
            "The cart takes them in that order, in 2 trips.",
            "What is the smallest load the cart must carry in one trip?",
            "We cannot guess the answer.",
            "But we can test any cap on the load.",
            "Say the cap is 15 kilograms.",
            "Fll the cart with sacks in order until the next one does not fit.",
            "The answer is a number between 15 and 77. We do not know it, but we can test any number. For example:",
            "\"With a cap of 40 pages, can I finish in 3 evenings?\" The reply is yes or no. Testing a number with yes or no,",
            "and searching the numbers by halves, is called binary search on the answer.",
            "If a cap works, every bigger cap also works, because the same split into evenings still fits under a bigger",
            "Fill the cart with sacks in order until the next one does not fit.",
            "cap. If a cap fails, every smaller cap also fails.",
            "So the caps are a row of no, no, no, yes, yes, yes. We want the first yes. Binary search finds it."
          ]
        },
        {
          "heading": "4 - Watch it worked out (video, 90 seconds)",
          "lines": [
            "11",
            "13",
            "The smallest number that works - Worked out",
            "Transcriot",
            "The smallest number that works · Worked out",
            "A lab record has 8 experiments, in order: 12, 7, 15, 4, 9, 11, 6 and 13 pages.",
            "You have 3 evenings.",
            "The answer is at least 15, the biggest experiment.",
            "It is at most 77, everything together.",
            "We test the middle: 46.",
            "Cap 46.",
            "The same steps, to read at your own speed:",
            "Low",
            "High",
            "We test",
            "3 evenings enough?",
            "So",
            "77",
            "46",
            "Yes: 12+7+15+4 -9+11+6+13",
            "answer is 46 or less",
            "Yes: 12+7+15+4 - 9+11+6+13",
            "30",
            "Yes: 12+7 . 15+4+9 . 11+6+13",
            "answer is 30 or less",
            "22",
            "No: it needs 4 evenings",
            "answer is more than 22",
            "23",
            "26",
            "No",
            "answer is more than 26",
            "27",
            "28",
            "answer is more than 28",
            "29",
            "answeris more than 29",
            "Six tests in place of sixty-three.",
            "5  The method in code",
            "record = [12, 7, 15, 4, 9, 11, 6, 13]",
            "def works(cap) :",
            "# can we finish in 3 evenings?",
            "evenings, pages ="
          ]
        },
        {
          "heading": "5 . The method in code",
          "lines": [
            "evenings, pages = 1, 0",
            "for p in record:",
            "if pages + p > cap:",
            "# this evening is full",
            "evenings += 1",
            "pages = 6",
            "pages += p",
            "return evenings <= 3",
            "low, high = max(record), sun(record)",
            "# 15 and 77",
            "while low < high:",
            "mid = (low + high) // 2",
            "if works(mid):",
            "high - nid",
            "# mid may be the answer: keep it",
            "else:",
            "low = mid + 1",
            "# mid failed: drop it",
            "print(low)",
            "DE #"
          ]
        },
        {
          "heading": "6 . The trap",
          "lines": [
            "Many students write high = mid - 1 when nid works. That throws away a number that could be the",
            "answer.",
            "Here the search tests 30, sees 'yes\", and then drops 30. It can never return 30 again.",
            "Question · Choose one answer",
            "A student searches the smallest evening cap for the 8 experiments (12, 7, 15, 4, 9, 11. 6, 13 pages) in 3",
            "evenings. The program prints 29. But 29 pages needs 4 evenings, and the true answer is 30.",
            "The student's code is the lesson's code with one line changed. Which line?",
            "high = mid - 1 when works(mid) is true.",
            "low = mid when works(nid) is false.",
            "nid = (low + high + 1) // 2 (rounded up).",
            "low = 1 in place of low = max(record)",
            "Check my answer",
            "Many students write high = mid - 1 when mid works. That throws away a number that could be the",
            "Here the search tests 30, sees yes\", and then drops 30. It can never return 30 again.",
            "A student searches the smallest evening cap for the 8 experiments (12, 7. 15, 4, 9, 11. 6, 13 pages) in 3",
            "high = mid - 1 when works(mid) is true",
            "nid = (low + high + 1) I / 2 (rounded up).",
            "low = 1inplace of low = max(record).",
            "7 . Vidya asks you",
            "V Correct answer",
            "nid = (low + high + 1) // 2(roundedup)",
            "V Right",
            "Solution.",
            "The search tests 46 (yes), then 30 (yes). With high = mid - 1 the 30 is thrown away: high becomes",
            "29. Then 22, 26 and 28 all fail, and low reaches 29. The program prints 29, a cap that needs 4",
            "evenings.",
            "When works(mid) is true, mid may be the answer, so the line must be high = mid.",
            "7 - Vidya asks you",
            "Vidya asks questions about this lesson",
            "Not counted for \"done\"",
            "A few short questions. Write each answer the way you would explain it to a friend. Your teachers can see it.",
            "(29 ×",
            "Tests 6",
            "low30",
            "high 30",
            "1:42/1:422x",
            "Watched 102 seconds"
          ]
        }
      ],
      "tables": [
        {
          "title": "The same steps, to read at your own speed:",
          "headers": [
            "Low",
            "High",
            "We test",
            "3 evenings enough?",
            "So"
          ],
          "rows": [
            [
              "15",
              "77",
              "46",
              "Yes: 12+7+15+4, 9+11+6+13",
              "answer is 46 or less"
            ],
            [
              "15",
              "46",
              "30",
              "Yes: 12+7, 15+4+9, 11+6+13",
              "answer is 30 or less"
            ],
            [
              "15",
              "30",
              "22",
              "No: it needs 4 evenings",
              "answer is more than 22"
            ],
            [
              "23",
              "30",
              "26",
              "No",
              "answer is more than 26"
            ],
            [
              "27",
              "30",
              "28",
              "No",
              "answer is more than 28"
            ],
            [
              "29",
              "30",
              "29",
              "No",
              "answer is more than 29"
            ],
            [
              "30",
              "30",
              "",
              "",
              "30 pages"
            ]
          ]
        }
      ]
    },
    {
      "id": "the-largest-number-that-works",
      "title": "The Largest Number That Works",
      "type": "lesson",
      "slug": "the-largest-number-that-works",
      "videos": [
        {
          "file": "Day-4 The largest number that works vid 1.mp4",
          "label": "vid 1"
        },
        {
          "file": "Day-4 The largest number that works vid 2.mp4",
          "label": "vid 2"
        }
      ],
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "The largest number that works",
            "still to do",
            "Read to the end of the page",
            "Watch the video in part 3",
            "Watch the video in part 4"
          ]
        },
        {
          "heading": "1 . The problem",
          "lines": [
            "At a temple festival, 6 ropes hang in a row. Their lengths in centimetres:",
            "Rope",
            "Length",
            "48",
            "30",
            "54",
            "33",
            "You cut every rope into pieces of one same length. Left-over bits are thrown away. A rope of 54 cm cut into",
            "pieces of 20 cm gives 2 pieces, and 14 cm is left over. You need at least 9 pieces for garlands.",
            "What is the largest whole length of a piece?"
          ]
        },
        {
          "heading": "2 - Try it first",
          "lines": [
            "Each piece is 20 cm long. How many pieces do the six ropes give in all?"
          ]
        },
        {
          "heading": "1 - The problem",
          "lines": [
            "21",
            "8  right answer",
            "10",
            "48, 30, 54, 21, 33 and 27 give 2, 1, 2, 1, 1 and 1 pieces of 20 cm. That is 8 in all.",
            "A lenath of 20 cm aives 8 pieces, and vou need 9. Which lenath should vou test next?",
            "8 - right answer",
            "A length of 20 cm gives 8 pieces, and you need 9. Which length should you test next?",
            "A longer one",
            "A shorter oneright answer",
            "Any length gives 9",
            "None: the answer is 20",
            "Shorter pieces give more pieces. A longer length can only give fewer or the same number."
          ]
        },
        {
          "heading": "3 . The idea (video, 2 minutes)",
          "lines": [
            "3  The idea (video, 2 minutes)",
            "15",
            "Thelargestnumberthatworks·The idea",
            "Watched 0 seconds",
            "Tranccrint",
            "Saarch the tranccrint",
            "The largest number that works - The idea",
            "Watched o seconds",
            "Three bamboo sticks for kites: 6, 10 and 15 centimetres.",
            "Cut every stick into pieces of one same length.",
            "Left-over bits are thrown away.",
            "You need at least 8 pieces.",
            "What is the largest piece length?",
            "We can test any length.",
            "A piece of 4 centimetres: the 6 stick gives 1 piece,",
            "The reply is yes or no.",
            "Short lengths work and long lengths fail. So the replies are a row of yes, yes, yes, no, no, no. This time we",
            "want the last yes.",
            "We cannot guess the best length. But we can test any length: \"With pieces of 20 cm, do we get 9 pieces?\"",
            "If a length works, every shorter length also works. We want the last yes.",
            "Round the middle up. Works: low = nid. Fails: high = mid - 1."
          ]
        },
        {
          "heading": "4 - Watch it worked out (video, 90 seconds)",
          "lines": [
            "27",
            "The largestnumberthatworks -Worked out",
            "Thelargestnumberthatworks·Worked out",
            "At a temple festival, six ropes hang in a row.",
            "48, 30, 54, 21, 33 and 27 centimetre5.",
            "Cut every rope into pieces of one same length.",
            "We need at least 9 pieces.",
            "The answer is between 1 and 54.",
            "Test the middle, rounded up: 28.",
            "The same steps, to read at your own speed:",
            "Low",
            "High",
            "We test",
            "Pieces in all",
            "9 pieces?",
            "So",
            "28",
            "No",
            "answer is below 28: high = 27",
            "14",
            "12",
            "Yes",
            "answer is 14 or more:low = 14",
            "answer is 14 or more: low = 14",
            "high = 20",
            "20",
            "17",
            "low = 17",
            "19",
            "high = 18",
            "18",
            "low = 18",
            "18 cm",
            "Six tests in place of fifty-four.",
            "5  The method in code",
            "rope5 = [48, 30, 54, 21, 33, 27]",
            "6 = paau",
            "def works(x):",
            "# do pieces of length x give enough?",
            "ropes = [48, 30, 54, 21, 33, 27]",
            "return sum(r // x for r in ropes) >= need",
            "low, high = 1, max(ropes)",
            "# 1 cn works; nothing above 54 can",
            "while low < high:",
            "mid = (low + high + 1) // 2",
            "# round UP",
            "if works(mid):",
            "low = mid",
            "# mid works: keep it",
            "else:",
            "high = mid - 1",
            "# mid fails: drop it",
            "print(low)",
            "# 18",
            "6 The trap",
            "Many students keep the rounding down, (low + high) / / 2, from the smallest-number search. But",
            "here low = nid.",
            "When low = 17 and high = 18,the middle is 17 again, 17 works, and the loop never stops."
          ]
        },
        {
          "heading": "6 . The trap",
          "lines": [
            "Many students keep the rounding down, (low + high) // 2, from the smallest-number search.But",
            "When low = 17 and high = 18, the middle is 17 again, 17 works, and the loop never stops.",
            "Question · Choose one answer",
            "A student searches the largest piece length for the six ropes (need 9 pieces), but keeps the rounding",
            ":UMop",
            "mid = (low + high) // 2",
            "high = nid - 1",
            "The loop never stops. Where does it get stuck?",
            "At low = 17 and high = 18: the middle is 17, it works, and low stays 17.",
            "down:",
            "if works(mid) :",
            "At the first step, low = 1 and high = 54.",
            "At low = 18 and high = 18.",
            "It does not get stuck: it prints 17.",
            "Check my answer",
            "V Correct answer",
            "V Right",
            "Solution.",
            "The middles are 27 (fails), 13 (works), 19 (fails), 15 (works), 16 (works), 17 (works). Now low is 17 and",
            "high is 18. The rounded-down middle is 17 again, and 1ow = nid changes nothing.",
            "For a largest-number search, round the middle up: (low + high + 1) // 2.",
            "Which method?",
            "Same six ropes, five questions. Today adds a new kind: the answer is a number you can test with yes or no.",
            "Question",
            "What the answer is",
            "Method",
            "Answer",
            "How many pairs of ropes add up to",
            "a pair",
            "Two pointers (Day 1)",
            "exactly 81 cm?",
            "The longest run of ropes in a row,",
            "a run, no minus",
            "Sliding window (Day 2)",
            "total at most 120 cm?",
            "numbers",
            "How many runs of ropes in a row add",
            "Prefix sums with a hash",
            "an exact total to count",
            "up to exactly 108 cm?",
            "map (Day 3)",
            "The largest piece length that gives at",
            "a number you can test",
            "Binary search on the",
            "least 9 pieces?",
            "with yes or no",
            "answer (today)",
            "Remove the ropes shorter than 25",
            "Two pointers: reader and",
            "5 ropes",
            "the list itself changes",
            "cm, in the same list",
            "writer (Day 1)",
            "stay",
            "Before you search, prove that a yes means every smaller number is also a yes.",
            "In an interview, call it: binary search on the answer.",
            "7 . Vidya asks you",
            "Vidya asks questions about this lesson",
            "Not counted for \"done\"",
            "Pieces",
            "18cm",
            "Tests 6",
            "That'sthe end of this clip",
            "O Watch again",
            "low 18",
            "high 18",
            "2x",
            "Thelargestnumberthat works -Worked out",
            "Watched 101 seconds",
            "That gives 9 pieces.",
            "Yes."
          ]
        }
      ],
      "tables": [
        {
          "title": "The same steps, to read at your own speed:",
          "headers": [
            "Low",
            "High",
            "We test",
            "Pieces in all",
            "9 pieces?",
            "So"
          ],
          "rows": [
            [
              "1",
              "54",
              "28",
              "4",
              "No",
              "answer is below 28: high = 27"
            ],
            [
              "1",
              "27",
              "14",
              "12",
              "Yes",
              "answer is 14 or more: low = 14"
            ],
            [
              "14",
              "27",
              "21",
              "8",
              "No",
              "high = 20"
            ],
            [
              "14",
              "20",
              "17",
              "9",
              "Yes",
              "low = 17"
            ],
            [
              "17",
              "20",
              "19",
              "8",
              "No",
              "high = 18"
            ],
            [
              "17",
              "18",
              "18",
              "9",
              "Yes",
              "low = 18"
            ],
            [
              "18",
              "18",
              "",
              "",
              "",
              "18 cm"
            ]
          ]
        }
      ]
    },
    {
      "id": "exercises-binary-search",
      "title": "Exercises – Binary Search",
      "type": "practice-sheet",
      "slug": "exercises-binary-search",
      "questionCount": 20,
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "Exercises - Binary search",
            "20 questions - Your answers are saved as you go, so you can leave and come back.",
            "2 Start the sheet",
            "< Previous: The largest number that works",
            "Next Test 2 →"
          ]
        }
      ]
    },
    {
      "id": "test-2",
      "title": "Test 2",
      "type": "timed-test",
      "slug": "test-2",
      "questionCount": 12,
      "durationMinutes": 25,
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "12 questions 25 min : 1 attempt allowed Your answers are saved as you go, so you can leave and come back.",
            "It opened Fri 20 Nov, 15:00 IST",
            "You can start until 23:30",
            "Once you start, you keep the full 25 min.",
            "It clo5es Tue 24 Nov, 23:59 IST",
            "What to expect",
            "25 min on a timer that starts when you press Start. It keeps running if you close the page.",
            "1 attempt. You can move between questions and mark one to come back to.",
            "When the time ends, your saved answers are handed in for you.",
            "start the test",
            "< Previous: Exercises - Binary search",
            "Next Team task →"
          ]
        }
      ]
    },
    {
      "id": "team-task",
      "title": "Team Task",
      "type": "lesson",
      "slug": "team-task",
      "optional": true,
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "Team task"
          ]
        },
        {
          "heading": "1 - What you do",
          "lines": [
            "You have seen four methods this week: two pointers, the sliding window, prefix sums with a hash map",
            "(running totals), and binary search on the answer. On Day 4 you join a team of five students from your own",
            "branch. We form the teams, and you see your team on Gurujada under Me, then Groups.",
            "Your team does two things."
          ]
        },
        {
          "heading": "1. Draw one chart. It asks a few yes/no questions about a problem. Every way through it ends at one of the",
          "lines": [
            "four methods. It answers one question: Which method does this question need?"
          ]
        },
        {
          "heading": "2. Use the chart on eight mixed questions (below). For each question, write the method and the words in",
          "lines": [
            "the question that pointed to it.",
            "You do not write code for these eight. You name the method and the words in the question that point to",
            "One answer for the whole team: one chart and the eight answers, by Saturday 10 AM."
          ]
        },
        {
          "heading": "2 - How",
          "lines": [
            "Start on paper. Look at the four methods one by one. For each, say in your own words what a question",
            "must look like for that method to fit.",
            "njestions that tell the methods apart. Ask: what is the answer, a pair, a run, an exact total, or",
            "t.",
            "Then find the questions that tell the methods apart. Ask: what is the answer, a pair, a run, an exact total, or",
            "a number we choose? what do the limits allow?",
            "Draw the chart on your team board (see section 6). Test it on questions from the course before you use it",
            "on the eight.",
            "Use it on the eight. When a question does not fit your chart, change the chart, not the answer.",
            "Work together in one sitting, or at different times and then meet. Both are fine."
          ]
        },
        {
          "heading": "3 - One question, done for you",
          "lines": [
            "Here is the rhythm. Follow it for each of the eight.",
            "The question. A milk booth writes down the litres it sold on each of n ≤ 1,00,000 days. No day is negative.",
            "What is the largest total sold in any 7 days in a row?",
            "Step 1 - Read the limits. n can be 1.00,000. Adding up every stretch of days from the start again is too slow",
            "when the stretch is long. We need something that moves along the list once.",
            "Step 2 - Walk your chart. A chart might begin like this:",
            "Is the answer about items in a row (a run)? Yes: \"7 days in a row\".",
            "Do we need an exact totat, with negative numbers possible? No: we need the largest total, and no day is",
            "negative.",
            "Step 1 - Read the limits. n can be 1,00,000. Adding up every stretch of days from the start again is too slow",
            "Do we need an exact total, with negative numbers possible? No: we need the largest total, and no day is",
            "Does the run change by a simple rule as we move right? Yes: one day comes in and one day goes out.",
            "The path ends at sliding window.",
            "Step 3 - Write the answer in one line.",
            "Method: sliding window. Words:\"7 days in a row\", \"largest total\",\"no day is negative\".",
            "Step 4 - Ask the team. Can every member say why it is not one of the other three methods? If one member",
            "cannot, talk it through before you move on.",
            "These three chart questions are only a start. Your chart needs more of them to reach all four methods.",
            "4 : A good chart",
            "Method: sliding window. Words: \"7 days in a row\", \"largest total', \"no day is negative\"."
          ]
        },
        {
          "heading": "4 - A good chart",
          "lines": [
            "Each question can be answered yes or no from the wording of a problem, without solving it.",
            "Two members who follow it on the same question reach the same method.",
            "Every one of the four methods is at the end of at least one path, and no path ends in two methods.",
            "It fits on one page and someone outside the team can use it.",
            "It does not need the data, only the wording and the limits.",
            "If your chart sends two of the eight questions to a wrong method, look for the missing yes/no question."
          ]
        },
        {
          "heading": "5 - The eight questions",
          "lines": [
            "Read the limits: they are part of the question. Every question has its own story. You have met the ideas behind",
            "all eight in this week's lessons and exercise sheets.",
            "made minus bookings cancelled. A day can be negative. Each change is a whole number from -10^9 to 10^9.",
            "How many runs of days in a row have a total change of exactly K?"
          ]
        },
        {
          "heading": "1. A hot-air balloon company records, for each of n ≤ 1,00,000 days, the change in its bookings: bookings",
          "lines": [
            "whole number of metres up to 10^9. It must choose exactly k pads. What is the largest possible value of the",
            "smallest gap between two chosen pads?"
          ]
        },
        {
          "heading": "3. A lighthouse records the number of ships it sees in each of n ≤ 1,00,o0o hours. A count is never negative",
          "lines": [
            "and is at most 10^9. How many runs of hours in a row have at most K ships in total?"
          ]
        },
        {
          "heading": "4. A rice millists the weights of n ≤ 1,00,000 sacks, sorted from the lightest to the heaviest, each up to 109",
          "lines": [
            "kg. Can two different sacks weigh exactly W kg together? Use only a few extra variables."
          ]
        },
        {
          "heading": "5. A spinning mill has n ≤ 1,00,000 lots of cotton in a fixed order. Loti weighs w_i kg (up to 10^9). A machine",
          "lines": [
            "spins x kg in one hour, and lot i takes w_i - x hours, rounded up to a whole number of hours. The mill has",
            "H hours (H at least n, at most 10^9). What is the smallest x that finishes every lot within H hours?"
          ]
        },
        {
          "heading": "6. A weekly santhe writes down the vegetable of each of n ≤ 1,00,000 sales, in order, as a code up to 10^9.",
          "lines": [
            "How many runs of sales in a row have at most 2 different vegetables?",
            "7. A camel safari records each of n ≤ 1,00,000 days as 1 (rain) or 0 (dry). What is the longest run of days in a",
            "row with as many rainy days as dry days?",
            "8. A recycling yard lists n ≤ 1,00,000 bottles in a list, each a whole number of grams up to 10^9. A cracked",
            "bottle is marked o. Remove every 0 from the list, in place, without a second list, keeping the order of the"
          ]
        },
        {
          "heading": "5. A spinning mill has n ≤ 1,00,000 lots of cotton in a fixed order. Lot i weighs w_i kg (up to 10^9). A machine",
          "lines": [
            "spins x kg in one hour, and lot i takes w_i + x hours, rounded up to a whole number of hours. The mill has"
          ]
        },
        {
          "heading": "6. A weekly santhe writes down the vegetable of each of n ≤ 1,00,000 sales, in order, as a code up to 109.",
          "lines": [
            "other bottles. How many bottles remain?"
          ]
        },
        {
          "heading": "6 - Hand in",
          "lines": [
            "Your team hands in one chart and one answer on Gurujada by Saturday 10 AM. There is no hand-in button:",
            "we read what is on your team's page at that time.",
            "The chart: on your team board."
          ]
        },
        {
          "heading": "4. Plan the chart on paper first. Place the boxes and arrows, then add the text. A laptop is easier than a",
          "lines": [
            "phone.",
            "If the board does not work for you, one member posts a clear photo of the paper chart in the team's",
            "conversation.",
            "The eight answers: in your team's conversation."
          ]
        },
        {
          "heading": "1. One member posts one message with, for each of the eight questions, the method and the words in the",
          "lines": [
            "question that pointed to it."
          ]
        },
        {
          "heading": "3. The others read it. If something is wrong, reply there, and the same member posts the corrected answer.",
          "lines": [
            "We read the last full answer.",
            "Selected teams present their chart on Saturday. in person. Come ready to explain it.",
            "Comments · 8",
            "1 comment · Benugu Simhadri: good",
            "Open ?",
            "O, Class can see",
            "New",
            "1 comment ·Beeja Devadasu:good",
            "Open",
            "1 comment - Dasari Ruchitha: good",
            "1 comment - Vamshi krishna Koka",
            "1 comment - Konari Giri",
            "1 comment - Yasaswi: Great",
            "Open v",
            "1 comment -Kalabattula Prathibha: nice",
            "1 comment - kantumaji udaya sri: good",
            "Add a comment",
            "Ask a question, or say what helped you...",
            "Adda picture",
            "class",
            "Teachers only",
            "Send"
          ]
        }
      ]
    },
    {
      "id": "before-we-meet-tomorrow",
      "title": "Before We Meet Tomorrow",
      "type": "lesson",
      "slug": "before-we-meet-tomorrow",
      "optional": true,
      "sections": [
        {
          "heading": "Lesson Overview",
          "lines": [
            "Before we meet tomorrow",
            "A short talk about our week: Varshini's whiteboard, the DSA study group, today's team task, and what",
            "Day 4 - Before we meet tomorrow",
            "Q Comments",
            "No comments on this page yet Ask the class or the teachers a question.",
            "Adda comment",
            "Ask a question, or say what helped you...",
            "Adda picture",
            "、 dlass",
            "Teachers only",
            "Send",
            "Comments",
            "Addacomment",
            "Add a picture",
            "ssep",
            "Class: everyone here can read it. Teachers only: just you and the teachers.",
            "Previous: Team task",
            "Next 3 more problems →"
          ]
        }
      ]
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
          "heading": "1. LeetCode 34. Find First and Last Position of Element in Sorted Array - Run the search for the first yes",
          "lines": [
            "twice: once for the first position of the value, once for the first position above it."
          ]
        },
        {
          "heading": "2. LeetCode 1482. Minimum Number of Days to Make m Bouquets - The answer is a number of days. Write",
          "lines": [
            "works(day): do the flowers that have bloomed make m bouquets of k flowers next to each other?"
          ]
        },
        {
          "heading": "3. LeetCode 2226. Maximum Candies Allocated to K Children - The answer is the largest pile size. Write",
          "lines": [
            "works(size) as a count of piles, and search for the last yes.",
            "Comments",
            "No comments on this page yet Ask the class or the teachers a question.",
            "Add a comment",
            "Ask a question, or say what helped you...",
            "Add a picture",
            "2 dlass",
            "Teachers only",
            "Send"
          ]
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "day4-exercises-q1",
      "context": "exercises",
      "questionNumber": 1,
      "totalQuestions": 20,
      "type": "match",
      "prompt": "A land records office keeps n ≤ 200,000 survey numbers in a sorted list, smallest first. Each is a whole number up to 10^9, and the list never changes. Clerks send q ≤ 100,000 questions. Each question gives a number X and asks for the position (counting from 0) of the first survey number that is at least X, or n if there is none.\nExample: [12, 18, 25, 31, 44, 50, 67] and X = 30 gives position 3 (the number 31).\nA computer does about 10^8 simple steps in a second. Write the steps for each plan on your scratchpad first. Four plans are on the left. Match each plan with what happens when you use it. The right side has five outcomes, so one of them fits no plan.\n\nChoose from:\n(1) Wrong answer 2: it stops at the last number below X, which is 25.\n(2) Right: about 18 looks for each question, so about 1,800,000 steps in all.\n(3) Too slow: 100,000 questions × 200,000 numbers is 20,000,000,000 steps, about 200 seconds.\n(4) Says nothing: on the example the fingers start on 12 and 67 (sum 79), and X is one number, not a sum.\n(5) Wrong answer 1: the running totals are 12, 30, 55, ... and the first total at least 30 is at position 1.",
      "correctAnswer": null,
      "sourceScreenshot": "Screenshot 2026-11-22 075445.png",
      "verification": "VERIFIED"
    },
    {
      "id": "day4-exercises-q2",
      "context": "exercises",
      "questionNumber": 2,
      "totalQuestions": 20,
      "type": "numeric",
      "prompt": "A shoe shop keeps its stock in sizes on a sorted rack, smallest first: sizes = [4, 5, 5, 6, 6, 6, 7, 9, 9, 10]. How many sizes are at most 6? Find it with binary search for the first yes to \"is the size more than 6?\". The position of that first yes is the answer. Use low = e, high = 1e and the middle (low + high) // 2. Write one row for each look on your",
      "sourceScreenshot": "Screenshot 2026-11-22 075540.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q3",
      "context": "exercises",
      "questionNumber": 3,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A district office keeps the yearly incomes of n = 100,000 families in a sorted list, smallest first, each a whole number up to 10^9. The list never changes. The office will be asked q = 100,000 questions of one kind: how many families earn less than X? Example: [8, 12, 12, 20, 35, 5] and X = 20 gives 3.",
      "sourceScreenshot": "Screenshot 2026-11-22 075613.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q4",
      "context": "exercises",
      "questionNumber": 4,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A juice bottling plant has n ≤ 100,000 machines. Machine i flls one bottle every t i seconds (t i up to 10^9). and all the machines run together without stopping. The plant must fill N bottles (N up to 10^9). What is the smallest number of seconds that fills at least N bottles? Example: two machines with t = 2 and t = 3, and N = 6. After 8 seconds they fill 4 + 2 = 6 bottles, and after 7 seconds only 3 + 2 = 5. The answer is 8. A computer does about 10^9° simple steps in a second. Which plan is right?",
      "options": [
        "Try every number of seconds from 1 upward, and count the bottles each time.",
        "Multiply N by the smallest t: the fastest machine does all the work.",
        "Binary search on the seconds T. For each T, add T // t i over all machines and ask if the total is at least N. Keep the first yes.",
        "Sort the machines and move two fingers inward."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 075646.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q5",
      "context": "exercises",
      "questionNumber": 5,
      "totalQuestions": 20,
      "type": "put-in-order",
      "prompt": "A brick kiln wants the smallest load x (bricks on one trolley) for which works(x) is yes. Here works (x) is no for every x below 13 and yes for every x from 13 up. The answer is known to be between low = 8 and high 20.",
      "sourceScreenshot": "Screenshot 2026-11-22 075740.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q6",
      "context": "exercises",
      "questionNumber": 6,
      "totalQuestions": 20,
      "type": "unknown",
      "prompt": "A flour mill has 5 sacks to grind, in a fixed order. Their weights in kg are [6, 11, 3, 9, 4]. The machine grinds x kg in one hour. A sack takes ceil(w + x) whole hours, because the machine does not start the next sack in the middle of an hour. The mill has 9 hours. What is the smallest x that finishes all the sacks in 9 hours? Search for the first yes with low = 1 and high - 11 (the heaviest sack), and the middle (low + high) // 2. Write the hours needed on each line. Fill in the four blanks from your table. (b) The hours needed at x = 3. (a) The hours needed at x = 6. (C) The hours needed at x = 5. (d)  The smallest x that finishes all the sacks in 9 hours.",
      "sourceScreenshot": "Screenshot 2026-11-22 075924.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q7",
      "context": "exercises",
      "questionNumber": 7,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A water tanker must visit k stands, chosen from n ≤ 100,000 possible stand positions on a straight road. The positions are sorted, each a whole number of metres up to 10^9. The driver wants the smallest gap between two chosen stands to be as large as possible. Example: positions [2, 5, 6, 9, 14, 15, 20] and k = 3 give 7 (the stands 2, 9 and 20). A computer does about 10^9 simple steps in a second. Which plan is right?",
      "options": [
        "Slide a window of k stands along the list and take the window with the widest span.",
        "Binary search on the gap g. To test g, walk along the positions and take a stand whenever it is at least g from the last one. g works if at least k stands are taken.",
        "Try every gap from 1 to 10^9 and test each.",
        "Take the k - 1 largest gaps between neighbouring stands"
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 080014.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q8",
      "context": "exercises",
      "questionNumber": 8,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A telecom office has the signal strengths of n ≤ 100,000 towers in a list, each a whole number up to 10^9. Four requests arrive about the same list, [30, 70, 20, 90, 50, 60, 40, 80] in the example. Which request is a \"can we do it with x?\" question, so that binary search on the answer fits?",
      "options": [
        "The largest x such that at least 3 towers have strength at least x.",
        "How many pairs of towers have strengths that add up to exactly 110?",
        "The longest run of towers in a row with total strength at most 200.",
        "How many runs of towers in a row have a total of exactly 150?"
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 080050.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q9",
      "context": "exercises",
      "questionNumber": 9,
      "totalQuestions": 20,
      "type": "numeric",
      "prompt": "A school ground has flag posts at the sorted positions [1, 3, 4, 8, 10, 12] metres. The sports teacher Search for the last yes with low = 1, high = 11 and the middle rounded up, (low + high + 1) // 2. To test a gap g, walk left to right and take a post whenever it is at least g from the last one taken. What is the answer? Write the posts taken on each line.",
      "sourceScreenshot": "Screenshot 2026-11-22 080157.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q10",
      "context": "exercises",
      "questionNumber": 10,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A cold storage room holds n ≤ 100,000 boxes in a fixed order. Box i weighs w_i kg (up to 10^9). A lorry carries a block of boxes that sit next to each other, with total weight at most C. The boxes cannot be moved, split or reordered. The owner has D lorry trips. What is the smallest C that carries all the boxes in D trips?\nExample: [4, 9, 3, 6, 8, 2] and D = 3 give C = 13 (blocks 4 + 9, 3 + 6, 8 + 2).\nPair or run? A given total, or a number to choose? Then choose the method.",
      "options": [
        "Slide a window over the boxes, adding boxes while the total is at most C.",
        "Keep running totals with a notebook, and look up the total minus C.",
        "Binary search on C from the heaviest box to the total. For each C, fill trips in order and count them. Keep the first C that needs at most D trips.",
        "Sort the boxes from the heaviest to the lightest, then fill the trips."
      ],
      "correctAnswer": null,
      "sourceScreenshot": "Screenshot 2026-11-22 080239.png",
      "verification": "VERIFIED"
    },
    {
      "id": "day4-exercises-q11",
      "context": "exercises",
      "questionNumber": 11,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "Next stage. In the tanker question the positions were sorted. A sports academy records the sprint times in milliseconds of n ≤ 100,000 students, in the order they ran, so the list is not sorted. The coach picks k students for a relay so that the smallest difference between two chosen times is as large as possible. Example: times [8, 12, 13, 5, 7, 23] and k = 3 give 8 (the times 5, 13 and 23). What changes?",
      "options": [
        "Run the same binary search on the list as it is: the greedy test does not need order.",
        "Sort the times first, then run the same binary search on the sorted list.",
        "Take the k largest times.",
        "Slide a window of k students along the list as it is, and keep the best window."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 080321.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q12",
      "context": "exercises",
      "questionNumber": 12,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A scholarship committee has the marks of n ≤ 100,000 students in a sorted list, smallest first. It wants the position (counting from 0) of the first student whose marks are at least X, or n if there is none. A classmate's solution: low, high = 0, n while low < high: print(low) It prints the right answer for both samples: [4, 8, 12] with X = 9 (position 2) and [2, 6, 9] with X = 10 (position 3). Which one input shows that the code is wrong? Work each input by hand and write what the code prints and what the true position is.",
      "options": [
        "mid = (low + high) // 2 if marks[mid] <= X: low = mid + 1 else: high = mid",
        "marks = [5, 5, 5].X = 7"
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 080338.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q13",
      "context": "exercises",
      "questionNumber": 13,
      "totalQuestions": 20,
      "type": "unknown",
      "prompt": "A garden nursery wants the smallest whole side x (in metres) of a square plot whose area x × x is at least N square metres. A solution found online is shown below. It prints the right answer for both samples: N = 12 (answer 4) and N = 8 (answer 3). On N = 16 it prints 3, but the true side is 4, because 3 × 3 = 9 is below 16. Select the line that throws away a possible answer.",
      "sourceScreenshot": "Screenshot 2026-11-22 080406.png",
      "verification": "VERIFIED",
      "correctAnswer": null,
      "code": "low, high = 1, N\nwhile low < high:\n    mid = (low + high) // 2\n    if mid * mid >= N:\n        high = mid - 1\n    else:\n        low = mid + 1\nprint(low)"
    },
    {
      "id": "day4-exercises-q14",
      "context": "exercises",
      "questionNumber": 14,
      "totalQuestions": 20,
      "type": "unknown",
      "prompt": "Next stage. So far works(x) was a row of no, no, .. yes, yes, or the reverse. A wind farm records the change largest x such that every run of x days in a row has a total of at most S = 3. A student plans a binary search on x from 1 to 3. Work out works(1), works(2) and works(3) on your",
      "sourceScreenshot": "Screenshot 2026-11-22 080430.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q15",
      "context": "exercises",
      "questionNumber": 15,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A chit fund records its net money change each day, in hundreds of rupees. A day can be negative. n ≤ 100,000 days, each between -10^9 and 10^9. The manager wants the longest run of days in a row with a total of exactly K.\nExample: [4, 1, 4, -2, 3, -3, -2] and K = 1 give 6 (the days 1 to 6 total 1).\nIt is tempting to binary search on the length L. Pair or run? Any minus numbers? Which method is right?",
      "options": [
        "Binary search on the length L, and test whether some run of L days totals K.",
        "Grow a window on the right and drop days from the left while the total is above K.",
        "Sort the daily changes and use two fingers from both ends.",
        "Keep running totals with a notebook of the first day each total appeared. Each day look up the total minus K."
      ],
      "correctAnswer": null,
      "sourceScreenshot": "Screenshot 2026-11-22 080449.png",
      "verification": "VERIFIED"
    },
    {
      "id": "day4-exercises-q16",
      "context": "exercises",
      "questionNumber": 16,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "A paving contractor wants the largest whole side x (in decimetres) of a square paver whose area x × x is at most N. A classmate's solution:",
      "options": [
        "N = 9",
        "N = 4",
        "N = 12",
        "N = 16"
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 080507.png",
      "verification": "VERIFIED",
      "correctAnswer": null,
      "code": "low, high = 1, N\nwhile low < high:\n    mid = (low + high) // 2\n    if mid * mid <= N:\n        low = mid\n    else:\n        high = mid - 1\nprint(low)",
      "promptAfterCode": "It prints the right answer for both samples: N = 3 (answer 1) and N = 14 (answer 3). Which one input makes the code run for ever? Work each input by hand and write what happens."
    },
    {
      "id": "day4-exercises-q17",
      "context": "exercises",
      "questionNumber": 17,
      "totalQuestions": 20,
      "type": "numeric",
      "prompt": "A telephone exchange needs the smallest number of lines x for which works(x) is yes. Here works(x) is no for every x below 37 and yes for every x from 37 up. The answer lies between low = 1 and high = 10. The search for the first yes is: mid = (low + high) // 2: a yes sets high = mid; a no sets low = mid + 1. How many times is works called before low meets high? Write one row for each call on your",
      "sourceScreenshot": "Screenshot 2026-11-22 080526.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q18",
      "context": "exercises",
      "questionNumber": 18,
      "totalQuestions": 20,
      "type": "single-choice",
      "prompt": "Next stage. In the cold storage question the capacity C was the unknown. A granary now fixes the capacity at C = 11 kg. The boxes are [4, 9, 3, 6, 8, 2], in a fixed order, and a lorry carries a block of boxes that sit next to each other. How many lorry trips are needed?",
      "options": [
        "Binary search on the capacity from 9 to 32.",
        "Fill a trip until the next box does not fit, then start a new trip. Count the trips.",
        "Divide the total weight by the capacity and round up.",
        "Find the longest run of boxes with total at most 11 with a window, and divide the number of boxes by its length."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 080544.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q19",
      "context": "exercises",
      "questionNumber": 19,
      "totalQuestions": 20,
      "type": "unknown",
      "prompt": "A tile factory sends n ≤ 100,000 boxes of tiles to a site in a fixed order. A lorry carries a block of boxes next to each other, with total weight at most C. The factory has D trips. Find the smallest C. A solution found online: def works(C) : trips, load = 0, 0 for w in boxes: if load + w > C: trips, load = trips + 1, 0 load = load + w return trips <= D low, high = max(boxes), sum(boxes) while low < high: mid = (low + high) // 2 if works(mid): high = mid else: low = mid + 1 print(low) It prints the right answer for both samples: [6, 6, 6] with D = 3 (answer 6) and [8] with D = 1 (answer 8).",
      "sourceScreenshot": "Screenshot 2026-11-22 080614.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-exercises-q20",
      "context": "exercises",
      "questionNumber": 20,
      "totalQuestions": 20,
      "type": "match",
      "prompt": "A glass factory has n ≤ 100,000 batches of molten glass, in a fixed order. Batch i needs w_i kg of fuel, up to 10^9. A furnace burns x kg of fuel in one hour, and a batch takes ceil(w : x) whole hours. The factory has H Example: [7, 4, 10, 3, 8] and H = 8 give x = 5 (2 + 1 + 2 + 1 + 2 = 8 hours). The time limit is 1 second, and a computer does about 10^9 simple steps in a second. Write the steps for each",
      "sourceScreenshot": "Screenshot 2026-11-22 080657.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-recap-q1",
      "context": "recap",
      "questionNumber": 1,
      "totalQuestions": 4,
      "type": "single-choice",
      "prompt": "Yesterday the days were numbered from 1 and the total of days i to j was P[j] - P[i - 1]. Today a coffee plantation numbers its days from 0: a = [4, 5, 2, 7], and P = [0, 4, 9, 11, 18] (P[0] = 0). Which gives the total of days l to r, both included?",
      "options": [
        "P[r + 1] - P[l]",
        "P[r] - P[l]",
        "P[r + 1] - P[l + 1]",
        "P[r] - P[l - 1]"
      ],
      "correctAnswer": "P[r + 1] - P[l]",
      "feedback": "P[k] is the total of the first k days. Days l to r (from 0) are the first r + 1 days without the first l days: P[r + 1] - P[l]. For l = 1, r = 3: P[4] - P[1] = 18 - 4 = 14 (5 + 2 + 7).",
      "sourceScreenshot": "Day-4.mp4 @ 00:03 & 00:29",
      "verification": "VERIFIED"
    },
    {
      "id": "day4-recap-q2",
      "context": "recap",
      "questionNumber": 2,
      "totalQuestions": 4,
      "type": "single-choice",
      "prompt": "Yesterday the notebook counted how often each total so far appeared, and we looked up total - K. Today a honey cooperative wants the runs of days with a total divisible by 3. a = [1, 2, 3, -1]. What goes in the notebook?",
      "options": [
        "The totals so far, looking up the total minus 3.",
        "The day numbers, looking up the day minus 3.",
        "The remainder of each total so far when divided by 3, looking up the same remainder.",
        "The remainder of each total, looking up 3 minus today's remainder."
      ],
      "correctAnswer": null,
      "sourceScreenshot": "Day-4.mp4 @ 00:08",
      "verification": "VERIFIED"
    },
    {
      "id": "day4-recap-q3",
      "context": "recap",
      "questionNumber": 3,
      "totalQuestions": 4,
      "type": "single-choice",
      "prompt": "Yesterday the notebook kept the first day of each total so that the run was the longest. A pickle factory now wants the shortest run with a total of exactly K = 1. a = [-2, -2, 3, -1, 1, 1]. What changes in the notebook?",
      "options": [
        "Keep the first day of each total, and take the smaller length.",
        "Count how often each total appeared, and take the smallest count.",
        "Grow a window and drop days from the left while the total is above K.",
        "Replace the day of each total every time, and take the smaller length."
      ],
      "correctAnswer": null,
      "sourceScreenshot": "Day-4.mp4 @ 00:12",
      "verification": "VERIFIED"
    },
    {
      "id": "day4-recap-q4",
      "context": "recap",
      "questionNumber": 4,
      "totalQuestions": 4,
      "type": "numeric",
      "prompt": "Yesterday the notebook looked for a total. Today a handbag stall writes 1 for a sale and 0 for no sale: [0, 1, 1, 0, 1, 1, 1, 0, 0] (like LeetCode 525, Contiguous Array). What is the longest run with as many 1s as 0s? Change each 0 into -1 and keep the first day of each total. Yourwholenumber 2 Maths keyboard",
      "correctAnswer": "Your answer",
      "sourceScreenshot": "Day-4.mp4 @ 00:25",
      "verification": "TRANSCRIBED",
      "feedback": "Worked solution With each 0 written as -1 the values are -1, 1, 1, -1, 1, 1, 1, 1, -1. The totals so far are -1, 0, 1, 0, 1, 2, 3, 2, 1, with 0 before day 1. The total 1 first appears at index 2 and again at index 8. The run between them, indices 3 to 8, has as many 1s as 0s and is 6 days long. No other pair of equal totals is further apart."
    },
    {
      "id": "day4-test-2-q1",
      "context": "test-2",
      "questionNumber": 1,
      "totalQuestions": 12,
      "type": "single-choice",
      "prompt": "An emporium lists the prices of 7 items, sorted from the cheapest: p = [40, 55, 70, 90, 110, 140, 150] rupees. A tourist wants two items that cost exactly 195 together. You use two fingers, one at each end of the list. After the first step, the left finger is on R55 and the right finger is on 150. What do you do next?",
      "options": [
        "Move the left finger right, because 55 is too small.",
        "Move both fingers, one step each.",
        "Move the right finger left, because 150 is too big for every price that is left.",
        "Stop. 55 + 150 = 205 is not 195, so there is no pair."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 143304.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-test-2-q2",
      "context": "test-2",
      "questionNumber": 2,
      "totalQuestions": 12,
      "type": "numeric",
      "prompt": "A tea estate has 7 sacks, sorted by weight in kg: a = [6, 9, 13, 17, 21, 26, 30]. A buyer wants three sacks that weigh exactly 60 kg together. This code stops at the first answer:",
      "sourceScreenshot": "Screenshot 2026-11-22 143418.png",
      "verification": "VERIFIED",
      "correctAnswer": null,
      "code": "T = 60\nfor i in 0 .. n-3:\n    left = i + 1\n    right = n - 1\n    while left < right:\n        total = a[i] + a[left] + a[right]\n        if total == T:\n            print(a[i], a[left], a[right])\n            stop\n        elif total < T:\n            left = left + 1\n        else:\n            right = right - 1",
      "promptAfterCode": "How many times does the line total = a[i] + a[left] + a[right] run before the code stops?"
    },
    {
      "id": "day4-test-2-q3",
      "context": "test-2",
      "questionNumber": 3,
      "totalQuestions": 12,
      "type": "single-choice",
      "prompt": "A jute mill has n = 1,ooo bales, sorted by weight. It wants four bales with a total of exactly T kg. In class you found three numbers by fixing one and then using two fingers on the numbers after it. A computer does about 10 crore steps in a second. Which plan fits?",
      "options": [
        "Fix two bales, then use two fingers on the bales after them.",
        "Try every set of four bales.",
        "Fix one bale, then use two fingers on the bales after it.",
        "Put one finger at each end and move them inward."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 143451.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-test-2-q4",
      "context": "test-2",
      "questionNumber": 4,
      "totalQuestions": 12,
      "type": "single-choice",
      "prompt": "An agarbatti factory gets these orders (in hundreds of boxes) on 8 days: a = [3, 1, 4, 2, 5, 1, 3, 2]. A shop wants the shortest run of days in a row with at least 9 orders. The window code has four places, (1) to (4). The line best = min(best, r - l + 1) goes in only one of them:",
      "options": [
        "At (1)",
        "At (2)",
        "At (3)",
        "At (4)"
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 143525.png",
      "verification": "VERIFIED",
      "correctAnswer": null,
      "code": "l = 0; s = 0; best = n + 1\nfor r in 0 .. n-1:\n    s = s + a[r]\n    # (1)\n    while s >= 9:\n        # (2)\n        s = s - a[l]; l = l + 1\n        # (3)\n    # (4)\nprint(best)",
      "promptAfterCode": "Where must the line go?"
    },
    {
      "id": "day4-test-2-q5",
      "context": "test-2",
      "questionNumber": 5,
      "totalQuestions": 12,
      "type": "numeric",
      "prompt": "A chikki stall writes the packets sold on each of n = 11 days. A helper wants the total of every 5 days in a row. First the helper adds the 5 numbers of days 1 to 5, one by one. Then the window slides one day at a time to the end of the list. Each slide adds the number that comes in and subtracts the number that goes",
      "sourceScreenshot": "Screenshot 2026-11-22 143554.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-test-2-q6",
      "context": "test-2",
      "questionNumber": 6,
      "totalQuestions": 12,
      "type": "single-choice",
      "prompt": "A coconut farm records the nuts picked on 7 days, in hundreds: a = [3, 4, 1, 3, 4, 6, 2]. No number is negative. This window code finds the longest run of days with a total of at most 9:",
      "code": "l = 0; s = 0; best = 0\nfor r in 0 .. n-1:\n    s = s + a[r]\n    while s > 9:\n        s = s - a[l]; l = l + 1\n    best = max(best, r - l + 1)",
      "promptAfterCode": "After day 5 the window is days 3 to 5, with a total of 8. Now day 6 comes in. What happens?",
      "options": [
        "Day 3 leaves. The window is days 4 to 6, with a total of 13.",
        "Days 3, 4 and 5 leave. The window is day 6 alone, with a total of 6.",
        "Day 6 is not added. The window stays days 3 to 5, with a total of 8.",
        "Days 3 and 4 leave. The window is days 5 and 6, with a total of 10."
      ],
      "correctAnswer": null,
      "sourceScreenshot": "Screenshot 2026-11-22 143613.png",
      "verification": "VERIFIED"
    },
    {
      "id": "day4-test-2-q7",
      "context": "test-2",
      "questionNumber": 7,
      "totalQuestions": 12,
      "type": "numeric",
      "prompt": "A silk showroom writes the cash change of each day in thousands of rupees, minus when more went out: a = [2, -2, 3, -1, -2, 4, -4, 1]. This code counts the runs of days with total exactly K = 3, using the notebook seen:",
      "sourceScreenshot": "Screenshot 2026-11-22 143631.png",
      "verification": "VERIFIED",
      "correctAnswer": null,
      "code": "seen = {0: 1}\ntotal = 0\nanswer = 0\nfor day in 1 .. n:\n    total = total + a[day - 1]\n    answer = answer + seen.get(total - 3, 0)\n    seen[total] = seen.get(total, 0) + 1",
      "promptAfterCode": "Day 6 has just been processed. What number is stored in seen[0]?"
    },
    {
      "id": "day4-test-2-q8",
      "context": "test-2",
      "questionNumber": 8,
      "totalQuestions": 12,
      "type": "single-choice",
      "prompt": "An akhada notes for 9 days whether a wrestler came (1) or missed (0): a = [1, 1, 0, 1, 0, 0, 1, 1, 1]. A run is balanced when it has as many 1s as 0s. The longest balanced run is 6 days. This code finds it, but one line is missing:",
      "options": [
        "x = a[day - 1]",
        "if total in first: best = max(best, day - first[total]) else: first[total] = day"
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 143703.png",
      "verification": "VERIFIED",
      "correctAnswer": null,
      "code": "first = {0: 0}\ntotal = 0\nbest = 0\nfor day in 1 .. n:\n    x = a[day - 1]\n    ______________________\n    if total in first:\n        best = max(best, day - first[total])\n    else:\n        first[total] = day\nprint(best)",
      "promptAfterCode": "Which line makes it print 6?"
    },
    {
      "id": "day4-test-2-q9",
      "context": "test-2",
      "questionNumber": 9,
      "totalQuestions": 12,
      "type": "single-choice",
      "prompt": "A puppet theatre notes the change in its ticket count on each day: a = [7, -7, 9]. This code should count the runs of days with total exactly K:",
      "options": [
        "Start with seen = {}.",
        "Look up total + K instead of total - K.",
        "Subtract 1 from answer on each day.",
        "Look up first, then write today's total: swap the last two lines of the loop."
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 143731.png",
      "verification": "VERIFIED",
      "correctAnswer": null,
      "code": "seen = {0: 1}\ntotal = 0\nanswer = 0\nfor x in a:\n    total = total + x\n    seen[total] = seen.get(total, 0) + 1\n    answer = answer + seen.get(total - K, 0)\nprint(answer)",
      "promptAfterCode": "With K = 0 it prints 4, but only one run (days 1 and 2) has a total of 0. Which one change fixes the code for every input?"
    },
    {
      "id": "day4-test-2-q10",
      "context": "test-2",
      "questionNumber": 10,
      "totalQuestions": 12,
      "type": "single-choice",
      "prompt": "A street magician thinks of a whole number from 1 to 1,00,000. You may guess a number, and he says only \"higher\" or \"lower\" (or \"yes\"). Guessing 1, then 2, then 3 and so on could need 1,00,000 guesses. With the best plan, at most how many guesses do you need?",
      "options": [
        "About 17",
        "About 50,000",
        "About 1.00,000",
        "About 1.000"
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 143752.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    },
    {
      "id": "day4-test-2-q11",
      "context": "test-2",
      "questionNumber": 11,
      "totalQuestions": 12,
      "type": "numeric",
      "prompt": "A mango orchard has 4 trees with trees = [43, 50, 35, 44] mangoes. Each tree's mangoes are packed in full boxes of the same size, and left-over mangoes are thrown away. The orchard needs at least 10 boxes, and wants the largest box size. This code finds it:",
      "sourceScreenshot": "Screenshot 2026-11-22 143810.png",
      "verification": "VERIFIED",
      "correctAnswer": null,
      "code": "low, high = 1, 50\nwhile low < high:\n    mid = (low + high + 1) // 2\n    boxes = 0\n    for t in trees:\n        boxes = boxes + t // mid\n    if boxes >= 10:\n        low = mid\n    else:\n        high = mid - 1\nprint(low)",
      "promptAfterCode": "What is mid in the third round of the loop?"
    },
    {
      "id": "day4-test-2-q12",
      "context": "test-2",
      "questionNumber": 12,
      "totalQuestions": 12,
      "type": "single-choice",
      "prompt": "A kulfi stall must send 600 kulfis in x vans, with x from 1 to 60. It wants the smallest x for which a test says yes, and it will find x by halving: test the middle x, then throw away one half. Which of these tests can be used with halving?",
      "options": [
        "Does x share the 600 kulfis exactly, with none left over?",
        "Is 600 - x, rounded down, exactly 40?",
        "Is 600 - x, rounded up, at most 40?",
        "Are at most 4 kulfis left over when 600 are shared among x vans?"
      ],
      "sourceScreenshot": "Screenshot 2026-11-22 143837.png",
      "verification": "TRANSCRIBED",
      "correctAnswer": null
    }
  ]
};
