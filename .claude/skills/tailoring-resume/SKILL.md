---
name: tailoring-resume
description: Use when adapting Florent's resume to a job offer, writing a cover letter or answering application questions (why this company, AI, side projects), or whenever he shares details about his professional experience.
---

# Tailoring the resume

## Overview

The facts live in `experience.md` (same folder), not in the resume. The resume is a one-page selection of those facts, chosen for one offer. Read `experience.md` before writing anything.

## Workflow for a new offer

1. Fetch the offer. Note the role, stack, must-haves and nice-to-haves.
2. Read `experience.md`. Map each requirement to a fact, or mark it as a gap.
3. Ask only about requirements that the knowledge base doesn't cover. Never fill a gap with invented facts.
4. Create a branch named after the company (`git checkout -b <company>`).
5. Edit `index.template.html` only (EN and FR live together through `t(en, fr)`). Build with `yarn build`.
6. Check that both languages fit on one A4 page: `.claude/skills/tailoring-resume/check-pages.sh`. It must print `pages: 1` for both. If not, cut the least relevant items first (vue-use-calendar, a duplicated KPI bullet).
7. Report what changed, what was cut, and what was left out on purpose.

## Writing rules (from Florent's feedback)

| Rule | Example |
|------|---------|
| Write in his own words, not the offer's wording | Not "I know where agents fail" because the offer says so; "I steer agents inside guardrails I design" instead |
| No internal project names | "the new back-office", never `admin-console` |
| Cut details that need oral context | Weather-on-map pushback: oral only |
| Cut metrics that don't help this offer | "3 airlines live", "1,000 visits/day" |
| Title order: Tech Lead first | "Tech Lead · Full-Stack Engineer · AI-native delivery" |
| Flag every assumption in the reply, never silently | "(to confirm)" items in `experience.md` |
| Check claims about the company's product before writing them | Read their site or help center, don't guess how the product works |
| Don't say he "enjoys" dull work; say what he knows or finds interesting | Not "I enjoy cleaning data"; "I know what breaks downstream when data quality is a shortcut" |
| Lead an application answer with his most concrete story, then tie it to the company | Veepee data-standardization entry point → Volteras' one normalised API |

Application answers (cover letter, "why us"): English, informal, B2/C1, short, no fluff, no repetition across answers. Lead with something concrete about the product, then link it to his experience.

## Keeping the knowledge base up to date

Whenever Florent gives, corrects or confirms a fact about his career during a conversation, update `experience.md` in the same turn:
- add the fact under the right job, in his words;
- fix corrected facts in place (don't keep the wrong version);
- remove "(to confirm)" once confirmed;
- add new "don't claim" items to **Known gaps**;
- log each application in **Applications log**.
