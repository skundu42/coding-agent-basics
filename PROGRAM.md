# From first prompt to first reviewed change

**Four weeks · One 60-minute lab per week · Pairs switch drivers halfway through.**

By week four, each developer should be able to give Codex a bounded task, challenge a bad suggestion and defend the result to a reviewer.

**Before week one** — The team lead checks Git, Node.js, Codex sign-in and workspace policy on a managed laptop. Identify approved repositories and plugins, excluded data and a contact for access issues. Use fictional data throughout the labs. Keep the [local ticket](TICKET.md) available if GitHub is restricted.

| Week | What the team does | How we know it worked |
| --- | --- | --- |
| **1 · Find the missing minute** | Run the [incident queue lab](README.md). Read a ticket, plan a test, fix one rule and check the queue. Each driver explains the change to their partner. | At least 90% open the queue in 10 minutes. At least 80% independently show the failing test, the passing run and INC-1049 at risk at 08:01 by minute 60. |
| **2 · Challenge a plausible patch** | In a fresh clone, change `minutesLeft <= 0` to `minutesLeft < 0` in `sla.js`. Ask Codex what changed. Use `/diff` and `/review`. Write a counterexample before asking for a correction. | Each pair rejects the patch, demonstrates the zero-minute failure and restores a passing suite without weakening a test. |
| **3 · Turn a check into a team skill** | In a new ticket, change the fictional policy to a 12-minute window. Update the ticket, tests and `$sla-check` examples. Compare the local ticket with the original via the approved GitHub plugin or Git. Swap branches with a partner. | A second pair runs the skill without coaching. It catches a stale 10-minute implementation and passes the corrected one. They explain what the plugin could access. |
| **4 · Own a small change** | Pick a low-risk task in an approved sandbox. Each developer writes acceptance criteria, directs Codex and hands a diff, test evidence and rollback plan to a peer. Use the training queue if access is pending. | At least 80% pass the peer check on the first attempt. Everyone addresses missed checks before sign-off. No unattended merges. |

**Peer check** — Can the reviewer reproduce the change, see an edge case tested, confirm scope and data boundaries, and explain how to undo it? All four must pass.

**Friday debrief** — The facilitator records aggregate counts against all attendees, tracks access blockers separately and asks which suggestion people rejected and why. Keep prompts and source code out of the report. If a target is missed, repeat that exercise with coaching before expanding the pilot.
