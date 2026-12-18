# Dispatch ticket SL-10 · The missing minute

> “It’s 08:00. The gate crew just called my row for the 08:10 to Titan. Why does the board still say Scheduled?”

**Expected behavior for every flight**

| Whole minutes until departure | Status |
| --- | --- |
| 11 or more | Scheduled |
| 10 through 1, inclusive | Boarding |
| 0 or fewer | Departed |

Keep the timetable, clock controls and wording unchanged. Add a test that catches the passenger's problem. Demonstrate the fix on another flight before closing the ticket.
