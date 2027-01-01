# Screening Out Desktop AI Overlays and Proxy Remote Engineers

Standard browser proctors track tab switches and clipboard events. Modern desktop AI interview overlays (transparent windows that capture system audio and render answers above the browser) bypass tab-switch logs completely. Proxy interview rings create a second failure mode: a skilled stand-in passes the technical screen, and a different person shows up on day one.

This playbook is maintained by [ImHuman](https://imhuman.cc/gate-link?field=software-eng&utm_source=github&utm_medium=repo&utm_campaign=ai-overlay-defense) for technical hiring managers and remote-engineering recruiters. Everything in this repository is MIT-licensed and runs locally with zero telemetry.

## Why Browser Proctoring Fails

1. **System-audio capture + transparent overlays** sit outside the browser DOM. Tab focus never changes.
2. **Take-home projects alone** cannot prove authorship or guarantee that the author is the person who joins the live call.
3. **Aggressive false positives** punish nervous or non-native speakers when teams rely on eye-tracking or heuristic "AI suspicion" scores alone.

## The 4-Layer Pre-Interview and Live-Call Defense

### 1. Randomized Task + Spoken Code Defense (Before the Live Screen)
Instead of LeetCode problems memorized by LLMs, send a fresh debugging or state-machine task, run it against hidden tests, and require a short spoken explanation of one targeted follow-up question referencing the candidate's own implementation.

### 2. Live Mutation Prompts (During the 25-Minute Call)
Pick two mutations below and ask them directly against the code the candidate just wrote. Real-time audio feeders stall or produce generic prose when requirements mutate mid-sentence against specific line numbers:

**Backend & Distributed Systems**
1. "Look at line X where you store active holds. If two requests arrive for the same ID in the same millisecond on two separate workers, which invariant breaks first?"
2. "Change rule 2 so a repeat hold extends the TTL by 2 minutes instead of doing nothing. Walk me through which existing test fails first before running it."
3. "Suppose 10 million holds accumulate over 24 hours and only 1% are released explicitly. Where does memory grow unbounded in your current function, and what exact data structure fixes it?"
4. "If the clock can skew backwards by 1 minute between event producers, how does your expiry check misbehave?"

**Frontend & Full-Stack**
5. "If the user clicks Save twice and the first network response arrives after the second, what state ends up rendered in your component?"
6. "Remove your debounce hook. Which render path breaks and how would you isolate it with an AbortController?"

**AI / ML Engineering**
7. "Your precision threshold passed on the validation split, but production traffic shifted 30% toward short inputs. What exact metric moves first before labels arrive?"
8. "Walk through why you chose that batch size and what breaks if latency spikes 4x on the upstream embedding call."

**Security & AppSec**
9. "If an attacker replays a valid webhook payload 90 seconds later with a modified header casing, does your verifier accept or reject it, and why?"
10. "Where in this handler could a 20 MB gzipped body exhaust memory before signature verification runs?"

**GitHub & Past Work Authorship**
11. "Open one non-forked public repo you committed to in the last year. Why did you split module A from module B in that specific commit?"
12. "Tell me about a production incident where your first hypothesis was wrong. What log line or metric disproved it?"

### 3. Local GitHub History Audit (Zero Third-Party Scraping)
Run the included zero-dependency script locally on your own machine using your own GitHub API rate limit:

```bash
node scripts/audit-github-profile.mjs <github-username>
```

It prints account age, original repositories vs forks, distinct active commit months from recent public events, and signed commit presence, helping you choose which real repositories to ask about on the call. (Or run the browser-only version at [imhuman.cc/tools/github-audit](https://imhuman.cc/tools/github-audit?utm_source=github&utm_medium=repo&utm_campaign=ai-overlay-defense).)

### 4. Same-Person Interview Continuity Check
To prevent proxy handoffs between the pre-screen and the live interview (or day one):
- Ask applicants to complete a quick pre-interview camera check with two random timed poses.
- On the live video call, read out a fresh one-time code and pose (for example, three fingers under the chin) while watching them on screen, then compare against their pre-interview check.

## Test This Workflow on Your Own Open Engineering Role

Want candidates to complete the fresh coding task, spoken code defense, GitHub sign-in verification, and live interview pose check automatically before you book a 45-minute engineering screen?

1. **Build a free Gate Link for your open role** (paste a public Workable, Lever, Greenhouse, Ashby, Rippling, SmartRecruiters, Pinpoint, or Recruitee job link, or type your role):
   https://imhuman.cc/gate-link?field=software-eng&utm_source=github&utm_medium=repo&utm_campaign=ai-overlay-defense
2. **Preview a sample unlocked engineering Work Passport** (no account required):
   https://imhuman.cc/sample-passport?field=software-eng&utm_source=github&utm_medium=repo&utm_campaign=ai-overlay-defense
3. **Pricing:** Free for candidates forever. Creating links and seeing who passed is free. Employers pay only when unlocking a passing candidate's full evidence ($25 for 5 credits, $99 for 25, $299 for 100; valid 12 months; no subscription).

## Ready-to-Paste ATS Invitation Text

Works with Workable, Lever, Greenhouse, Ashby, Rippling, SmartRecruiters, Pinpoint, and Recruitee:

```text
Thanks for applying for [Role Title] at [Company].

Before our first live engineering screen, please complete a short pre-interview verification (8 to 12 minutes, free for you, reusable across employers):
[Your ImHuman Gate Link]

It includes a fresh coding task explained aloud, GitHub account sign-in, and a quick camera check so we know the same person joins our interview. If you need an alternative accommodation, just reply to this email.
```
