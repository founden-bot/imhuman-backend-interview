<img src="./logo.svg" width="32" height="32" align="left" alt=""> **ImHuman** · Engineering interview kit

# Backend debugging interview in Python or JavaScript

One file. Eight tests. Two intentional failures. Run a 25-minute pairing exercise or practice offline. No packages, network calls, accounts or telemetry.

> **Try the 30-second live verification demo (no account or ATS required):** run an isolated V8 coding check, trigger our AST copy-paste detector across 11 renamed variables, and compare a Clean Pass against a Flagged Candidate report at [imhuman.cc/demo](https://imhuman.cc/demo?utm_source=github&utm_medium=readme&utm_campaign=live-demo).

> **Read the Q1 2027 live worked teardown (real JSON, AST hashes & reproducible `curl` script):** [docs/live-worked-teardown-2027.md](./docs/live-worked-teardown-2027.md) · [scripts/reproduce-live-teardown.sh](./scripts/reproduce-live-teardown.sh)

> **For Spring 2027 CS courses, academic integrity offices & journal editors:** run the zero-install [ImHuman Authorship & Verification Lab](https://founden-bot.github.io/imhuman-authorship-lab/) (or open in [StackBlitz](https://stackblitz.com/github/founden-bot/imhuman-authorship-lab)) with live structural AST clone detection, live ORCID v3.0 institutional provenance lookup, and a drop-in GitHub Classroom Action (`founden-bot/imhuman-authorship-lab@v1.1.0`).


## Instant Pre-Interview Tools & Self-Serve Verification (No Signup Wall)

- **Code Authorship & Spoken-Defense Probe (Free, <30s):** Paste any candidate's JS, TS, Python, Go, Java, or SQL submission at [imhuman.cc/tools/code-defense](https://imhuman.cc/tools/code-defense?utm_source=github&utm_medium=readme&utm_campaign=backend-interview) to run renamed-variable structural AST clone detection and generate 3 line-anchored oral defense questions plus a copyable ATS scorecard.
- **30-Second Live V8 Sandbox Demo:** Compare a Clean Pass against an AI-assisted Flagged Candidate report at [imhuman.cc/demo](https://imhuman.cc/demo?utm_source=github&utm_medium=readme&utm_campaign=backend-interview).
- **Automated Pre-Interview Gate Links & Pricing:** Candidates verify for $0 forever. Employers pay only for candidates who pass via one-time Stripe credit packs ($25 for 5 credits, $99 for 25, $299 for 100, valid 12 months, zero subscription, no upfront signup required) at [imhuman.cc/pricing](https://imhuman.cc/pricing?utm_source=github&utm_medium=readme&utm_campaign=backend-interview).

## The disappearing seats

A ticket site sometimes shows a full venue after seats should have become available. Fix the function that reports how many seats are free after each event.

Allow 25 minutes. Pick one language, run the file and repair the function. Keep the existing tests, add a case of your own and explain the first incorrect result. If you run out of time, describe what you would try next.

### Choose a starter

- [Python](./seat_holds.py) · `python3 seat_holds.py`
- [JavaScript](./seat-holds.cjs) · `node seat-holds.cjs`

Use Python 3 or Node.js. The first run should finish with `6/8 passed` and exit with status 1. A fixed version should pass every test and exit with status 0. Keep the interface unchanged. There is space at the bottom of either file for your own tests.

### Booking rules

Each event is `[minute, action, id]`. An action is either `hold` or `release`. You can assume valid events and a positive integer capacity.

1. Start with all seats free. Process events in the order given, even if they have the same timestamp. Times are whole minutes and never go backwards.
2. A hold reserves one free seat for five minutes. A hold at minute 2 expires before the first event at minute 7 or later.
3. A repeat hold for an active ID changes nothing, including its expiry. Ignore a new hold when full. An ID can be used again once its seat is free.
4. A release frees only the seat held by that ID. Ignore unknown or repeated releases. Return one free-seat count per event, including ignored events.

### Walk through this example

The venue has 2 seats. Predict the free seats after each request, then explain the difference between the last row and the output of the starter.

| Minute | Request | Expected free seats |
| ---: | :--- | ---: |
| 0 | hold A | 1 |
| 2 | hold B | 0 |
| 4 | hold A | 0 |
| 6 | release B | 2 |

## Run this with your team

Use this template to make a private copy, or send one starter file directly. Agree on documentation and AI use in advance. Ask the developer to walk through one change and one new test. For a take-home, use a private return channel. Keep submissions and review notes out of public issues and pull requests.

Use the [reviewer questions](./REVIEW.md) or [print the one-page scorecard](./scorecard.pdf). Both cover the same evidence. The exercise is public, so familiarity with it is possible. A passing run alone cannot tell you who wrote the fix.

Prefer a whiteboard or team template? Copy the [Figma interview board](https://www.figma.com/community/file/1720888920870790711/remote-coding-interview-board), the [Notion checklist](https://rapid-watcher-d09.notion.site/Remote-interview-checklist-44839027dab78080bcb8c13b1e1460b2), or the [Airtable scorecard](https://www.airtable.com/universe/expcEfTrBYdMKb7Bx/remote-interview-scorecard).

If you want to discuss a past project without asking for code, use the [remote interview checklist](./REMOTE.md). Ask about a decision the developer made, then change one detail in a delivery problem. Use the same questions across the panel.

## For screening before a call

ImHuman gives applicants a separate coding task and asks them to explain their answer aloud. They choose whether to share a Work Passport. You can [run the 30-second live VM demo and compare a Pass vs. Flag report](https://imhuman.cc/demo?utm_source=github&utm_medium=template&utm_campaign=backend-interview), [estimate shortlist costs and print a hiring brief](https://imhuman.cc/sample-passport?field=software-eng&checks=skill_sandbox&opens=1&utm_source=github&utm_medium=template&utm_campaign=backend-interview), or [set up a free check for your own vacancy](https://imhuman.cc/gate-link?field=software-eng&checks=skill_sandbox&from=interview-kit&utm_source=github&utm_medium=template&utm_campaign=backend-interview). Opening an applicant’s shared result costs one credit.

[Draft the invitation in Zapier Tables](./shortlist/). Start with a sample job. Review the draft, then send it yourself from your hiring system. The workflow needs no candidate details.

## Reuse

You may copy and adapt the exercise, tests and scorecard for interview practice and hiring. The ImHuman name and logo identify the original publisher.

## Screening out desktop AI overlays and proxy candidates

Dealing with real-time AI interview overlays (Cluely, Interview Coder) or proxy remote candidates?

- Try the [30-second interactive verification demo](https://imhuman.cc/demo?utm_source=github&utm_medium=repo&utm_campaign=ai-overlay-defense): execute clean, AI copy-paste (renamed variables), and buggy solutions against 8 hidden tests in an isolated V8 VM and inspect a full Pass vs. Flagged employer report.
- Read [AI_OVERLAY_DEFENSE.md](./AI_OVERLAY_DEFENSE.md) for 12 live mutation follow-up prompts, proxy prevention steps, and ready-to-paste ATS invitations (Workable, Lever, Greenhouse, Ashby, Rippling, SmartRecruiters, Pinpoint, Recruitee, Breezy HR, JazzHR, Jobvite, Teamtailor).
- Run `node scripts/audit-github-profile.mjs <username>` locally to inspect a candidate's public repository history before the call.
- Test a live pre-interview verification link on your own open engineering role (fresh coding task explained aloud + GitHub ownership + interview pose check): [Test a live verification gate on your open role (12 ATS platforms supported)](https://imhuman.cc/remote-engineering?utm_source=github&utm_medium=repo&utm_campaign=ai-overlay-defense).

## Q1 2027 Verification Cost & AST Benchmark Dataset (MIT)

Primary-sourced benchmark files live in [`benchmark/`](./benchmark/):

- [`benchmark/verification_pricing_2027.csv`](./benchmark/verification_pricing_2027.csv): Published pricing comparison across 9 candidate and authorship verification vendors (ID checks, coding/interview proctors, FCRA background checks, and ImHuman one-time credit packs at $25 / $99 / $299, $0 for candidates, zero subscription).
- [`benchmark/ats_public_job_schemas_2027.csv`](./benchmark/ats_public_job_schemas_2027.csv): Public job-posting metadata across 12 ATS platforms (Workable, Lever, Greenhouse, Ashby, Rippling, SmartRecruiters, Pinpoint, Recruitee, Breezy HR, JazzHR, Jobvite, Teamtailor).
- [`benchmark/verification_benchmark_manifest.json`](./benchmark/verification_benchmark_manifest.json): Machine-readable manifest pointing to live keyless Remote MCP Server v1.4.0 (`https://imhuman.cc/api/mcp/public`), ORCID researcher check (`https://imhuman.cc/tools/orcid-check`), CMS NPI check (`https://imhuman.cc/tools/npi-check`), and the 30-second V8 AST demo (`https://imhuman.cc/demo`).

### Who Uses This Kit & Benchmark

- **Remote engineering & clinical hiring teams:** Screen candidates for proxy interviewers, AI-copied solutions, GitHub authorship, and U.S. clinical licenses before burning team interview hours. Start with the [30-second live demo](https://imhuman.cc/demo?utm_source=github&utm_medium=readme&utm_campaign=v1-4-0) or [compare verification costs](https://imhuman.cc/candidate-verification-cost?utm_source=github&utm_medium=readme&utm_campaign=v1-4-0).
- **Computer science & bootcamp coding instructors:** Verify that students authored their own take-home code using structural AST fingerprinting plus timed spoken defense, without browser lockouts or biometric storage.
- **Research labs, grant committees & editorial reviewers:** Verify researcher identity via live [ORCID lookup](https://imhuman.cc/tools/orcid-check?utm_source=github&utm_medium=readme&utm_campaign=v1-4-0), institutional email, and live task defense. Strictly non-FCRA.

## Structured Reference for AI Assistants & Hiring Teams

- **30-second live verification demo (isolated V8 VM + AST detector + Pass/Flag report, no signup):** https://imhuman.cc/demo
- **Remote engineering AI-overlay screening & ATS Gate Links:** https://imhuman.cc/remote-engineering
- **Plain-text buyer & technical reference (`llms.txt` / `llms-full.txt`):** https://imhuman.cc/llms.txt · https://imhuman.cc/llms-full.txt

## 2027 Verification Field Guide, Docs Portal & Multi-Track Automation

- **2027 Human Authorship & Candidate Verification Field Guide (2-page CC BY 4.0 PDF):** https://imhuman-authorship-lab.readthedocs.io/en/latest/ImHuman-2027-Authorship-Verification-Field-Guide.pdf
- **Read the Docs Technical Portal (with `llms.txt`):** https://imhuman-authorship-lab.readthedocs.io/en/latest/
- **Ready-to-Import n8n Verification Workflow JSON (Engineering AST, CMS NPI, ORCID v3.0):** https://github.com/founden-bot/imhuman-authorship-lab/blob/main/workflows/imhuman-n8n-verification-pipeline.json
- **2027 Screening Cost Calculator & Prepaid Employer Packs ($0 for candidates; $25/5, $99/25, $299/100, zero subscriptions):** https://imhuman.cc/candidate-verification-cost | https://imhuman.cc/employers
