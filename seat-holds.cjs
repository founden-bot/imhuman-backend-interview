// ImHuman | The disappearing seats
// Run with node seat-holds.cjs
//
// A ticket site sometimes shows a full venue after seats should have become
// available. Fix the function that reports how many seats are free after each
// event.
// Allow 25 minutes. Pick one language, run the file and repair the function.
// Keep the existing tests, add a case of your own and explain the first
// incorrect result. If you run out of time, describe what you would try next.
//
// Each event is [minute, action, id]. Actions are hold and release.
// 1. Start with all seats free. Process events in the order given, even if they
// have the same timestamp. Times are whole minutes and never go backwards.
// 2. A hold reserves one free seat for five minutes. A hold at minute 2 expires
// before the first event at minute 7 or later.
// 3. A repeat hold for an active ID changes nothing, including its expiry.
// Ignore a new hold when full. An ID can be used again once its seat is free.
// 4. A release frees only the seat held by that ID. Ignore unknown or repeated
// releases. Return one free-seat count per event, including ignored events.

function freeSeats(capacity, events) {
  const active = new Map();
  const counts = [];
  for (const [minute, action, key] of events) {
    for (const [holder, until] of active) {
      if (until < minute) active.delete(holder);
    }
    if (action === "release") {
      active.delete(key);
    } else if (active.has(key) || active.size < capacity) {
      active.set(key, minute + 5);
    }
    counts.push(capacity - active.size);
  }
  return counts;
}

const cases = [
    ["No events", 3, [], []],
    ["Hold and release", 2, [[0, "hold", "A"], [1, "release", "A"]], [1, 2]],
    ["Same minute", 1, [[0, "hold", "A"], [0, "release", "A"], [0, "hold", "B"]], [0, 1, 0]],
    ["Full venue", 1, [[0, "hold", "A"], [1, "hold", "B"], [2, "release", "A"], [3, "hold", "B"]], [0, 0, 1, 0]],
    ["Release twice", 1, [[0, "hold", "A"], [1, "release", "A"], [2, "release", "A"]], [0, 1, 1]],
    ["Expired ID reused", 1, [[0, "hold", "A"], [6, "hold", "A"], [9, "release", "B"]], [0, 0, 0]],
    ["Exact expiry", 1, [[2, "hold", "A"], [7, "release", "B"]], [0, 1]],
    ["Retry before expiry", 2, [[0, "hold", "A"], [2, "hold", "B"], [4, "hold", "A"], [6, "release", "B"]], [1, 0, 0, 2]],
    // Add your test here.
];

if (require.main === module) {
  const { isDeepStrictEqual } = require("node:util");
  let failures = 0;
  for (const [name, seats, events, expected] of cases) {
    const actual = freeSeats(seats, events);
    if (isDeepStrictEqual(actual, expected)) {
      console.log("PASS", name);
    } else {
      failures++;
      console.log("FAIL", name, "expected", expected, "got", actual);
    }
  }
  console.log((cases.length - failures) + "/" + cases.length + " passed");
  process.exitCode = failures ? 1 : 0;
}

module.exports = { freeSeats };
