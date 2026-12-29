# German Exam Trainer A1 and A2

**What should I practise today to pass my German exam?**

A learning app for the German A1 and A2 exams. It gives you a plan for each day and practises listening, reading, writing and speaking. It runs in the browser on your own computer, with plain JavaScript and a small Python server. Nothing has to be installed besides Python.

![Practice page with the four exam skills](docs/practice.png)

## What it does

- 24 lessons with dialogues, grammar and words, plus an A2 part
- Word cards that come back until you know them
- Exercises in the format of the A1 and A2 exams, and practice tests with a clock
- German speech output and speech recognition through the browser
- Progress saved in a local file, with one backup per day

## Run it

```bash
python server.py
```

Then open `http://localhost:8790` in Chrome or Edge. On Windows you can double-click `start-course.bat`. Speech needs a German voice in the browser.

## How it is built

- `a11.js`, `a12.js`, `a13.js`: lesson texts
- `examdata.js`, `tasks.js`, `mock.js`: exam exercises
- `app.js`, `flow.js`, `exam.js`: cards, daily plan and exam practice
- `server.py`: serves the files and saves progress. It accepts requests from your own computer only

## Good to know

The exercises are not official exam material. Tests from telc, ÖSD and Goethe belong to their publishers, so the app only links to their websites.
