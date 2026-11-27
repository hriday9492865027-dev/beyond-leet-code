# Source Audit Report — Beyond LeetCode Workshop Reconstruction

**Audit Completion Date:** 2026-11-25  
**Audited By:** Antigravity Source Analysis Engine  
**Scope:** Days 1–4 reconstructed from screen recordings and screenshots. Day 5 strictly excluded.

## Executive Summary

A complete source analysis of all provided materials was conducted in accordance with `prompts/00_MASTER_START_HERE.md` and `prompts/01_SOURCE_AUDIT.md`. Across 30 video files and 254 screenshots, the structure, content, navigation, and questions of the four-day 'Beyond LeetCode - Vignan - Nov 2026' workshop hosted on the Gurujada platform have been reverse-engineered and inventoried with zero invention of missing data.

## Key Findings

### 1. Source Materials Overview

- **Total Videos:** 30 MP4 files (25 embeddable lesson videos, 4 full-day screen recordings, 1 excluded Day 5 file).
- **Total Screenshots:** 254 PNG files (182 root, 72 in `some ss`). All 254 OCR-processed successfully.
- **Original Platform:** Gurujada (`gurujada.com/gurujada/w/beyond-leetcode-vignan/...`).
- **Course Layout:** Dark-themed web application with left collapsible navigation sidebar, progress trackers ('9 pages - X of Y done'), top header navigation, and central learning area.

### 2. Confirmed 4-Day Course Structure

| Day | Title | Navigation Pages / Sections | Embedded Lesson Videos |
|---|---|---|---|
| **Day 1** | Two Pointers | 1. Overview<br>2. Start here (Lesson)<br>3. Read the limits then use two fingers (Lesson)<br>4. Test 1 (Timed test, 12 questions)<br>5. Counting pairs (Lesson)<br>6. Three numbers and cleaning a list (Lesson)<br>7. Exercises – Two pointers (Practice sheet, 20 questions)<br>8. 3 more problems (Lesson, Optional) | `Day-1 Start here vid 1.mp4`<br>`Day-1 Read the limits... vid 1 & 2.mp4`<br>`Day-1 Counting pairs vid 1 & 2.mp4`<br>`Day-1 Three numbers... vid 1 & 2.mp4` |
| **Day 2** | Sliding Window | 1. Overview<br>2. Recap of Day 1 (Practice sheet)<br>3. Welcome to Day 2 (Lesson)<br>4. The window (Lesson)<br>5. Longest and shortest window (Lesson)<br>6. When the window breaks (Lesson)<br>7. Exercises – sliding window (Practice sheet, 20 questions)<br>8. 3 more problems (Lesson, Optional) | `Day-2 the window vid 1 & 2.mp4`<br>`Day-2 Longest and Shortest window vid 1 & 2.mp4`<br>`Day-2 When the window breaks vid 1 & 2.mp4` |
| **Day 3** | Running Totals | 1. Overview<br>2. Recap of Day 2 (Practice sheet)<br>3. Remember the totals (Lesson)<br>4. Longest run and balanced runs (Lesson)<br>5. Which method? (Lesson)<br>6. Exercises – Running totals (Practice sheet, 20 questions)<br>7. 3 more problems (Lesson, Optional) | `Day-3 Remember the totals vid 1 & 2.mp4`<br>`Day-3 Longest run... vid 1 & 2.mp4`<br>`Day-3 Which method vid 1 & 2.mp4` |
| **Day 4** | Binary Search on the Answer | 1. Overview<br>2. Recap of Day 3 (Practice sheet, 4 questions)<br>3. Guess in halves (Lesson)<br>4. The smallest number that works (Lesson)<br>5. The largest number that works (Lesson)<br>6. Exercises – Binary search (Practice sheet, 20 questions)<br>7. Test 2 (Timed test, 12 questions)<br>8. Team task (Lesson, Optional)<br>9. Before we meet tomorrow (Lesson, Optional)<br>10. 3 more problems (Lesson, Optional) | `Day-4 Guess in halves vid 1 & 2.mp4`<br>`Day-4 The samellest number that works vid 1 & 2.mp4`<br>`Day-4 The largest number that works vid 1 & 2.mp4` |

### 3. Video Embed & Privacy Boundaries

- **25 Lesson Videos (`vid 1` / `vid 2`):** Public course assets to be embedded directly into corresponding lessons.
- **4 Full-Day Screen Recordings:** Strictly reference-only recordings used to reconstruct the UI and questions. Never embedded or exposed.
- **Day 5 Excluded:** `Day-5.mp4` is 33 seconds long and 100% excluded. No pages, routes, assets, or references to Day 5 exist.

### 4. Practice Sheets and Test Interaction Models

- **Question Delivery:** Practice sheets and timed tests feature numeric input fields (`Type a whole number`), multiple-choice radios (`Choose one answer`), match items, and fill-in-the-blanks.
- **Interactive Support Tools:** Gurujada UI features a built-in 'Scratchpad' for rough working, Vidya AI assistant interaction ('Ask Vidya about your working'), and a Maths keyboard.
- **Timing Controls:** Question timer (e.g. `Question: 34 s`) and cumulative practice timer (`Total practice: 630 s`). Tests display countdown timers (e.g. `9:52 left`).

## Deliverables Generated in Audit Phase

1. `ASSET_MANIFEST.md` — Full catalog of 30 videos and 254 screenshots with OCR status.
2. `content-inventory/day-1.md` — Complete Day 1 structure, lesson videos, and questions.
3. `content-inventory/day-2.md` — Complete Day 2 structure, lesson videos, and questions.
4. `content-inventory/day-3.md` — Complete Day 3 structure, lesson videos, and questions.
5. `content-inventory/day-4.md` — Complete Day 4 structure, lesson videos, and questions.
6. `UNRESOLVED_ITEMS.md` — Comprehensive tracking of unresolved items, answer keys, and verification status.
