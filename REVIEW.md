<img src="./logo.svg" width="32" height="32" align="left" alt=""> **ImHuman** · The disappearing seats

# Reviewer questions

Ask the same questions in the same order. Take notes independently before debriefing. Use the [printable scorecard](./scorecard.pdf) or keep a private copy of this file. Leave a section blank if you did not observe it.

## 1. Trace the failure

When does the stored state first go wrong, and when can a customer see it?

- [ ] **Needs work** · Only repeats the error
- [ ] **Partial** · Finds the wrong count
- [ ] **Demonstrated** · Explains the earlier state change and its later effect

Evidence and follow-up

_______________________________________________

## 2. Repair the behavior

What happens if a new hold arrives exactly when another one expires?

- [ ] **Needs work** · Changes the expected result
- [ ] **Partial** · Repairs one failure
- [ ] **Demonstrated** · Handles retries and expiry without breaking the other rules

Evidence and follow-up

_______________________________________________

## 3. Test a new case

Which new sequence would have caught a plausible mistake in your fix?

- [ ] **Needs work** · Adds no test
- [ ] **Partial** · Repeats a covered case
- [ ] **Demonstrated** · Adds a distinct case and justifies its expected counts

Evidence and follow-up

_______________________________________________

## 4. Explain the limits

Two requests arrive together for the last seat. What does this function assume?

- [ ] **Needs work** · Cannot state the assumption
- [ ] **Partial** · Identifies event order
- [ ] **Demonstrated** · Explains why separate workers could both reserve the last seat and how to prevent it

Evidence and follow-up

_______________________________________________

## Debrief

Compare concrete observations. If two reviewers disagree, return to the event sequence, the edited lines or the new test. Identify what would resolve the disagreement before making a decision.

A useful extension for a more experienced developer is to ask how they would avoid scanning every active hold on each request. What would their design do with an expired entry for an ID that now holds a different seat?
