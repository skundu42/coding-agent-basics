---
name: sla-check
description: Run a read-only acceptance check for Meridian ticket OPS-217 when a learner requests an SLA check. Skip during planning, editing and normal unit tests.
---

From the repository root, read TICKET.md and inspect the bundled script before running it.

1. Run `node .agents/skills/sla-check/scripts/check.js`. This checks the shared rule independently of the learner's tests.
2. Run `git status --short` and `git diff HEAD -- sla.js sla.test.js`. Check that changes stay within scope, existing assertions survive and the new test covers the service desk report.
3. Report the actual result as a short review note. Include the number of cases passed, any mismatches and files outside scope. Say "Hold" if a check failed, the regression test is missing or the change is out of scope. If a command could not run, say what remains unverified.
4. Ask the learner which other incident should become at risk at 08:01. Leave the browser check to them. Never claim you saw the screen based on a function test.

Do not edit files, install packages, commit or contact external services.
