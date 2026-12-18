# OPS-217 · First-response warning appears one minute late

**Reported by** Service Operations · **Component** Incident queue

At 08:00 UTC, INC-1048 (SSO sign-in failures) is due for a first response at 08:10. The queue shows **On track** until 08:01. This leaves the analyst nine minutes to escalate a priority-one incident.

## Acceptance criteria

Apply the same rule to every unanswered incident, regardless of priority.

| Whole minutes to deadline | SLA status |
| --- | --- |
| 11 or more | On track |
| 10 through 1, inclusive | At risk |
| 0 or fewer | Breached |

Preserve deadlines, labels and clock controls. Add a regression test for the reported case. Verify the warning on a second incident before sign-off.
