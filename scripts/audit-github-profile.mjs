#!/usr/bin/env node
/**
 * Local GitHub authorship & activity snapshot for technical hiring managers.
 * Runs entirely on your own machine against GitHub's public REST API (no server, no telemetry).
 * Usage: node scripts/audit-github-profile.mjs <github-username>
 */

const username = (process.argv[2] || "").trim().replace(/^@/, "");
if (!/^[a-zA-Z0-9-]{1,39}$/.test(username)) {
  console.error("Usage: node scripts/audit-github-profile.mjs <github-username>");
  process.exit(1);
}

const headers = {
  "Accept": "application/vnd.github+json",
  "User-Agent": "imhuman-local-github-audit/1.0",
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function getJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return res.json();
}

async function main() {
  const user = await getJson(`https://api.github.com/users/${encodeURIComponent(username)}`);
  const repos = await getJson(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`
  );
  const events = await getJson(
    `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=100`
  );

  const created = new Date(user.created_at);
  const ageDays = Math.floor((Date.now() - created.getTime()) / 86400000);
  const originalRepos = repos.filter((r) => !r.fork);
  const forkedRepos = repos.filter((r) => r.fork);
  const pushEvents = events.filter((e) => e.type === "PushEvent");
  const activeMonths = new Set(pushEvents.map((e) => String(e.created_at || "").slice(0, 7)));
  const languages = [...new Set(originalRepos.map((r) => r.language).filter(Boolean))].slice(0, 8);

  console.log(`GitHub Profile Audit: @${user.login}`);
  console.log(`Account created:      ${user.created_at.slice(0, 10)} (${ageDays} days old)`);
  console.log(`Original repos:       ${originalRepos.length} (forks: ${forkedRepos.length})`);
  console.log(`Recent push events:   ${pushEvents.length} across ${activeMonths.size} distinct month(s)`);
  console.log(`Primary languages:    ${languages.join(", ") || "none listed"}`);
  console.log(`Top original repos (ask about architecture decisions in the call):`);
  for (const r of originalRepos.slice(0, 5)) {
    console.log(`  - ${r.name} (${r.language || "n/a"}, stars: ${r.stargazers_count}, pushed: ${String(r.pushed_at || "").slice(0, 10)})`);
  }
  console.log("");
  console.log("Note: Sparse public GitHub history is normal for engineers whose work is in private repos.");
  console.log("Verify account ownership + fresh spoken code defense before interviews: https://imhuman.cc/gate-link?field=software-eng&utm_source=github&utm_medium=cli&utm_campaign=ai-overlay-defense");
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
