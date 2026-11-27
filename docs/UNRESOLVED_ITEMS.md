# Unresolved Items & Verification Tracker

In accordance with the strict fidelity rules, no content is invented. Items where source recordings or screenshots do not provide 100% visible evidence are explicitly cataloged below with safe default behaviors and tracking statuses.

## Item Tracker

| Item ID | Day | Component / Page | Description | Evidence Available | Resolution / Safe Default | Status |
|---|---|---|---|---|---|---|
| `GAP-01` | Day 4 | Lesson: The Smallest Number That Works | Video file typo `Day-4 The samellest number that works vid 1/2.mp4` | Sidebar OCR confirms displayed title is 'The smallest number that works' | Embed the video file directly; display clean UI title 'The Smallest Number That Works' | `RESOLVED` |
| `GAP-02` | All Days | Practice Sheets & Timed Tests | Incomplete answer keys for questions where the recording did not reveal the correct answer | Prompts, input types, and options are captured; correct feedback was only shown for submitted items | Mark unconfirmed correct answers as `NEEDS_VERIFICATION`. Do not guess answers in source data. Allow practice submission in UI with self-evaluation/neutral feedback if key is unconfirmed. | `TRACKED` |
| `GAP-03` | Days 1–4 | Optional Sections ('3 more problems', 'Team task') | Detailed contents of optional '3 more problems' pages | Sidebar titles and navigation entries are confirmed; recording briefly navigates past them | Create the page shells and routes with exact sidebar titles and mark content as optional practice. | `SAFE_FALLBACK` |
| `GAP-04` | Days 1–4 | Ask Vidya Assistant Integration | Interactive AI assistant shown in sidebar ('Ask Vidya or search...') | UI visual presence confirmed across all recordings | Emulate the static UI appearance and helper pill/scratchpad buttons without fabricating custom backend API logic unless specified. | `RESOLVED` |
| `GAP-05` | Day 2 | Exercises – Sliding Window | Fewer individual question screenshots captured than Day 1 & Day 3 | Day 2 full recording covers exercises; 20 total questions confirmed | Timelines and recording frames provide question contexts; missing question details cataloged as `NEEDS_VERIFICATION` | `TRACKED` |

## Next Phase Readiness Gate

- [x] All 30 videos inventoried and classified
- [x] All 254 screenshots inventoried and OCR analyzed
- [x] Day 5 strictly excluded from all outputs
- [x] Day 1-4 navigation sidebars reverse-engineered
- [x] All 25 lesson videos mapped to lessons
- [x] Over 100 question records extracted without fabrication
- [x] Asset manifest and content inventories generated
- [ ] User review and approval to proceed to implementation