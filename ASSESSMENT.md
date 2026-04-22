# Senior Frontend Engineer (Angular) — Technical Assessment

## Overview
Build a small Angular application that simulates an Emergency Room (ER) queue dashboard.

## Timebox
Please spend a maximum of **2–3 hours**.
Prioritize core functionality. If unfinished, document what you would do next.

## Goal
We want to evaluate:
- Angular fundamentals
- Architecture and code organization
- Problem solving and trade-off decisions
- Communication quality in your README

## Required Features
1. Patient intake form (name, age, chief complaint).
2. Triage level assignment and updates:
   - Initial triage level is set during intake.
   - Triage level must be editable after the patient is in the queue (for example via a control on each queue row).
   - Updating triage must immediately re-sort the queue based on priority and arrival time.
   - Level 1 (Immediate)
   - Level 2 (Very Urgent)
   - Level 3 (Urgent)
   - Level 4/5 (Standard/Non-Urgent)
3. Live queue sorted by:
   - Triage level (Level 1 first)
   - Arrival time (earliest first)
4. Waiting time per patient updated in real time and displayed in a human-readable format (for example: "45 seconds", "1 minute", "2 minutes 10 seconds").
5. Separate Admit and Discharge actions (two different controls). Either action removes the patient from the active queue.
6. Responsive layout (desktop + tablet).

## Optional (only if time allows)
- Accessibility improvements (nice-to-have, not a core evaluation criterion)
- Mock API behavior (loading/error states)
- A few unit tests for core logic

## Deliverables
Submit your work in this repository with:
- Application source code
- A [README.md](README.md) including:
  - Setup/run instructions
  - Architecture decisions
  - Trade-offs and assumptions
  - Known limitations
  - Next steps with more time

## AI Usage
AI tools are allowed.
Please include a short note in your [README.md](README.md) describing:
- Where AI was used
- What was generated vs manually implemented
- What you validated yourself
