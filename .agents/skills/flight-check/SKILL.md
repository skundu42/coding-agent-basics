---
name: flight-check
description: Run a read-only acceptance check for Selene ticket SL-10 when a learner requests a flight check. Skip during planning, editing and normal unit tests.
---

From the repository root, read DISPATCH.md and inspect the bundled script before running it.

1. Run `node .agents/skills/flight-check/scripts/check.js`. This checks the shared rule independently of the learner's tests.
2. Run `git status --short` and `git diff HEAD -- boarding.js boarding.test.js`. Check that changes stay within scope, existing assertions survive and the new test covers the passenger's report.
3. Report the actual result as a short dispatch note. Include the number of cases passed, any mismatches and files outside scope. Say "Hold" if a check failed, the regression test is missing or the change is out of scope. If a command could not run, say what remains unverified.
4. Ask the learner which other flight should start boarding at 08:01. Leave the browser check to them. Never claim you saw the screen based on a function test.

Do not edit files, install packages, commit or contact external services.
