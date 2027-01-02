#!/usr/bin/env bash
set -euo pipefail

# Reproduces ImHuman's Q1 2027 worked teardown against live public verification endpoints.
# Zero API key required. Zero database writes. Runs in <2 seconds.

echo "=== 1. Clean Senior Engineer Solution -> POST https://imhuman.cc/api/demo/sandbox ==="
curl -sS -X POST https://imhuman.cc/api/demo/sandbox \
  -H "Content-Type: application/json" \
  -d @- << 'JSON'
{
  "preset": "clean",
  "code": "function processWebhookBatch(events, maxPerWindow, windowMs) {\n  const accepted = [];\n  const deduplicated = [];\n  const rateLimited = [];\n  const acceptedIds = new Set();\n  const windowsByTenant = new Map();\n\n  const timeline = events.slice().sort((left, right) => left.tsMs - right.tsMs);\n\n  for (let i = 0; i < timeline.length; i += 1) {\n    const item = timeline[i];\n    if (acceptedIds.has(item.eventId)) {\n      deduplicated.push(item.eventId);\n      continue;\n    }\n\n    const prev = windowsByTenant.get(item.tenantId) || [];\n    const active = [];\n    for (let j = 0; j < prev.length; j += 1) {\n      if (item.tsMs - prev[j] < windowMs) {\n        active.push(prev[j]);\n      }\n    }\n\n    if (active.length >= maxPerWindow) {\n      rateLimited.push(item.eventId);\n      windowsByTenant.set(item.tenantId, active);\n      continue;\n    }\n\n    acceptedIds.add(item.eventId);\n    active.push(item.tsMs);\n    windowsByTenant.set(item.tenantId, active);\n    accepted.push(item.eventId);\n  }\n\n  return { accepted, deduplicated, rateLimited };\n}",
  "telemetry": {
    "pasteEvents": 0, "largePasteChars": 0, "typedChars": 890,
    "keystrokeCount": 1042, "backspaceCount": 118, "tabSwitches": 1,
    "totalBlurMs": 3200, "runCount": 3, "timeToFirstKeystrokeMs": 4100,
    "elapsedSeconds": 312
  }
}
JSON
echo ""

echo "=== 2. AI Copy-Paste (All 11 Identifiers Renamed) -> POST https://imhuman.cc/api/demo/sandbox ==="
curl -sS -X POST https://imhuman.cc/api/demo/sandbox \
  -H "Content-Type: application/json" \
  -d @- << 'JSON'
{
  "preset": "ai_copypaste",
  "code": "function processWebhookBatch(payloadList, cap, intervalMs) {\n  const ordered = [...payloadList].sort((x, y) => x.tsMs - y.tsMs);\n  const finishedSet = new Set();\n  const tenantBuckets = new Map();\n  const okIds = [];\n  const dupIds = [];\n  const blockedIds = [];\n\n  for (const record of ordered) {\n    if (finishedSet.has(record.eventId)) {\n      dupIds.push(record.eventId);\n      continue;\n    }\n    const recent = (tenantBuckets.get(record.tenantId) ?? []).filter(\n      (stamp) => record.tsMs - stamp < intervalMs,\n    );\n    if (recent.length >= cap) {\n      blockedIds.push(record.eventId);\n      tenantBuckets.set(record.tenantId, recent);\n      continue;\n    }\n    finishedSet.add(record.eventId);\n    recent.push(record.tsMs);\n    tenantBuckets.set(record.tenantId, recent);\n    okIds.push(record.eventId);\n  }\n  return { accepted: okIds, deduplicated: dupIds, rateLimited: blockedIds };\n}",
  "telemetry": {
    "pasteEvents": 2, "largePasteChars": 618, "typedChars": 54,
    "keystrokeCount": 72, "backspaceCount": 4, "tabSwitches": 6,
    "totalBlurMs": 74000, "runCount": 1, "timeToFirstKeystrokeMs": 28400,
    "elapsedSeconds": 48
  }
}
JSON
echo ""

echo "=== 3. Live CMS NPPES Clinical NPI Check -> POST https://imhuman.cc/api/tools/npi-check ==="
curl -sS -X POST https://imhuman.cc/api/tools/npi-check \
  -H "Content-Type: application/json" \
  -d '{"npi":"1003000126"}'
echo ""

echo "=== 4. Live ORCID Public Researcher Check (ORCID Demo Account) -> POST https://imhuman.cc/api/tools/orcid-check ==="
curl -sS -X POST https://imhuman.cc/api/tools/orcid-check \
  -H "Content-Type: application/json" \
  -d '{"orcid":"0000-0002-1825-0097"}'
echo ""
