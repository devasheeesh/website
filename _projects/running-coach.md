---
title: Running coach for my mother
finished: 2026-12-15
description: A Hindi and English training app for her 10 km race. It shows the day's run, and AI reads her Strava screenshot to score it against the plan.
shots:
  - { file: running-coach-today.webp, alt: "Today screen: a 20 minute run-walk, in English and Hindi" }
  - { file: running-coach-log.webp, alt: "Screen for adding a Strava screenshot and a note after the run" }
  - { file: running-coach-calendar.webp, alt: "Calendar screen with run days, rest days, fasts and festivals" }
---

My mother is training for a 10 km race. I built her a coach that opens on one question: what do I do today?

{% include shots.html %}

## The plan

The plan runs for 16 weeks, with three runs a week. It starts at one minute of running and two minutes of walking, and builds up to 10 km without stopping.

## What it does

- **Today:** the day's run in three steps at most, in large type, in English and Hindi. She can also listen to the steps.
- **Proof of the run:** she adds a Strava screenshot. AI reads the distance, time and pace, then scores how hard the run was on her body and how closely it matched the plan.
- **Safety:** if her note mentions a warning sign such as chest pain or dizziness, the app tells her to stop and see a doctor.
- **Panchang:** fasts and festivals sit next to the plan, with advice on running that day.
- **Family notes:** each completed run opens a message from someone in the family, and she guesses who wrote it.

There are also medals and streaks. The app is private, as it holds her training log.
