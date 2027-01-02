# Live Worked Teardown: Catching AI-Assisted & Proxy Candidates Who Pass 8/8 Coding Tests (Q1 2027)

Every engineering manager hiring remotely in Q1 2027 hits the same failure mode: two candidates submit JavaScript that passes **8 out of 8** hidden tests in 3 milliseconds, yet one of them pasted a renamed-variable LLM solution and cannot explain a single line of their own code on the follow-up call.

Browser-tab proctors miss OS-level desktop AI overlays (`Interview Coder`, `Cluely`, transparent screen-hook windows) because screen sharing captures only the underlying layer. And pass/fail coding screens treat both 8/8 submissions identically.

Below is an auditable, reproducible worked teardown run directly against live public verification endpoints on [ImHuman](https://imhuman.cc/demo?utm_source=github&utm_medium=teardown&utm_campaign=q1-2027-hiring) (zero sign-up, zero database writes). You can replay every JSON response yourself with [`scripts/reproduce-live-teardown.sh`](../scripts/reproduce-live-teardown.sh) or click through the browser sandbox in 30 seconds at **https://imhuman.cc/demo**.

---

## The Benchmark Task: Idempotent Sliding-Window Webhook Processor (`processWebhookBatch`)

The sandbox runs candidate code inside an isolated Node `node:vm` realm (zero `fs`, zero network, 300 ms execution cap) against **8 hidden edge-case tests**:
1. Out-of-order deduplication (events arriving out of `tsMs` order)
2. Per-tenant sliding-window cap
3. Empty batch handling
4. Exact `windowMs` boundary expiry (`ev.tsMs - ts < windowMs`, not `<=`)
5. Cross-tenant isolation
6. Rate-limited event retry after the window clears (must NOT mark throttled IDs as seen)
7. Duplicates must not consume rate-limit quota
8. Shuffled multi-tenant timeline

A naive implementation that uses `<=` on the window boundary or calls `seen.add(ev.eventId)` before checking the rate limit fails 2 of 8 hidden tests (`score: 75`) immediately:
- `Exact windowMs boundary expiry`: failed (throttled `w_released`)
- `Rate-limited event retry after window clears`: failed (incorrectly pushed `r_later` into `deduplicated`)

---

## Side-by-Side Live Output: Clean Pass vs. Renamed-Variable AI Copy-Paste

Both submissions below pass **8/8 hidden tests in 3 ms**. In Submission B, every single local identifier was renamed (`events` -> `payloadList`, `maxPerWindow` -> `cap`, `windowMs` -> `intervalMs`, `sorted` -> `ordered`, `seen` -> `finishedSet`, `tenantWindows` -> `tenantBuckets`, `accepted` -> `okIds`, `deduplicated` -> `dupIds`, `rateLimited` -> `blockedIds`, `ev` -> `record`, `ts` -> `stamp`).

| Live Signal (`POST /api/demo/sandbox`) | Submission A: Clean Senior Engineer | Submission B: AI Copy-Paste (11 Renamed Vars) |
|---|---|---|
| Hidden VM Tests | **8 / 8 passed** (`durationMs: 3`) | **8 / 8 passed** (`durationMs: 3`) |
| Structural AST Fingerprint (`sha256`) | `23121d9e426dedab` | `346ee906b4e015c3` |
| Cross-Employer AST Collision | `duplicateMatch: false` (unique) | **`duplicateMatch: true`** (matched prior submission despite 11 renamed variables) |
| Behavioral Telemetry Risk | `low` (`pasteRatio: 0`, `revisionRatio: 0.11`) | **`high`** (`pasteRatio: 0.92`, `618` pasted chars, `6` tab switches / `74s` unfocused) |
| HMAC-SHA256 Signed Receipt Token | `ih_demo_23121d9e` (`ih-hmac-v2`) | `ih_demo_346ee906` (`ih-hmac-v2`) |
| Fraud Clearance | **`clear` (0 open signals)** | **`flagged` (3 open signals)** |

### Exact Live JSON Excerpt (Submission B)

```json
{
  "durationMs": 3,
  "passedCount": 8,
  "totalCount": 8,
  "behavioral": {
    "risk": "high",
    "pasteRatio": 0.92,
    "revisionRatio": 0.06,
    "flags": [
      "High paste-to-typed ratio (92%, 618 pasted chars)",
      "Extended off-tab activity (6 switches, 74s unfocused)"
    ]
  },
  "ast": {
    "fingerprintShort": "346ee906b4e015c3",
    "duplicateMatch": true,
    "note": "Cross-employer AST collision detected: even with local variables renamed (payloadList, cap, finishedSet, tenantBuckets), token normalization produced the exact same structural hash as a prior submission."
  },
  "receipt": {
    "public_token": "ih_demo_346ee906",
    "fraud_clearance": "flagged",
    "open_fraud_signals": 3,
    "signing_key_id": "ih-hmac-v2"
  }
}
```

### Why Code Signals Alone Are Still Not Enough (Closing the Desktop AI Overlay & Proxy Gap)

A disciplined candidate using a desktop AI overlay can manually retype LLM output to defeat paste telemetry. That is why the full pre-interview Work Passport pairs the VM + AST check with three non-bypassable signals:

1. **Code-Specific Spoken Defense (60-90 seconds):** Immediately after submission, the candidate gets a question tied to their exact control flow: *"On line 14 you wrote `record.tsMs - stamp < intervalMs` instead of `<=`, and you only call `finishedSet.add(record.eventId)` at line 21. What breaks if you move `finishedSet.add` above the rate-limit check?"* A real author answers in 3 seconds; an overlay reader stalls and outputs a generic definition of sliding-window rate limiting.
2. **Account Ownership & History Oracles (Non-FCRA, Public Records):**
   - **Software engineering:** Candidate proves GitHub control via OAuth (plus recruiters can run a free browser-side check on public commit history and GPG/SSH signatures at [imhuman.cc/tools/github-audit](https://imhuman.cc/tools/github-audit?utm_source=github&utm_medium=teardown&utm_campaign=q1-2027-hiring)).
   - **Clinical / healthcare hiring:** Live CMS NPPES lookup (`POST https://imhuman.cc/api/tools/npi-check`, e.g., NPI `1003000126` -> `status: "A"`, `enumerationDate: "2007-08-31"`, `lastUpdated: "2026-11-17"`, `primaryTaxonomy: "Hospitalist"`, `licenseState: "DC"`), explicitly noting the boundary: NPPES confirms federal enumeration, while state board / DocInfo / Nursys confirms active licensure.
   - **Research / ML roles:** Live ORCID check (`POST https://imhuman.cc/api/tools/orcid-check`, e.g., ORCID demo record `0000-0002-1825-0097` -> `claimed: true`, `verifiedEmail: true`, `createdDate: "2012-11-12"`) separating self-asserted entries from publisher/institution-attested `source-client-id` records.
3. **Two-Pose Live Continuity Check (Zero Biometric Storage):** Candidate records two random 7-second poses during verification, then repeats a live pose check-in code (`K7R` / `M4P`) on the actual video interview so the hiring panel verifies the exact same human joined the call.

Every flag is structured evidence for **human hiring judgment**, never an automated rejection and never an FCRA background check or government ID scan.

---

## Try It Live on Your Q1 Hiring Pipeline (Self-Serve, Zero Subscription)

- **30-second live VM + Pass vs. Flag report:** [https://imhuman.cc/demo](https://imhuman.cc/demo?utm_source=github&utm_medium=teardown&utm_campaign=q1-2027-hiring)
- **Create a free Gate Link for any open role in 60 seconds** (paste a public Greenhouse, Lever, Ashby, Workable, BambooHR, SmartRecruiters, Teamtailor, Recruitee, Pinpoint, JazzHR, Breezy, or Rippling job URL): [https://imhuman.cc/gate-link?field=software-eng](https://imhuman.cc/gate-link?field=software-eng&utm_source=github&utm_medium=teardown&utm_campaign=q1-2027-hiring)
- **One-time prepaid Stripe packs (candidates pay $0, failed/unfinished attempts cost $0, credits valid 12 months):** Starter $25 (5 unlocks, $5.00 each) | Sprint $99 (25 unlocks, $3.96 each) | Scale $299 (100 unlocks, $2.99 each) at [https://imhuman.cc/pricing](https://imhuman.cc/pricing?utm_source=github&utm_medium=teardown&utm_campaign=q1-2027-hiring).

Reproduce locally:
```bash
chmod +x scripts/reproduce-live-teardown.sh
./scripts/reproduce-live-teardown.sh
```

## Zero-Signup Browser Probe & Direct Credit Checkout

- **Interactive Code-Defense & AST Probe:** [imhuman.cc/tools/code-defense](https://imhuman.cc/tools/code-defense?utm_source=github&utm_medium=worked-teardown) (live AST structural hash + renamed-variable clone check + 3 line-anchored spoken-defense questions).
- **Direct Self-Serve Stripe Checkout (no upfront signup wall):** [imhuman.cc/pricing](https://imhuman.cc/pricing?utm_source=github&utm_medium=worked-teardown) ($25 for 5 credits, $99 for 25 credits, $299 for 100 credits, valid 12 months).
