# **Offboarding Dashboard**

The **Offboarding Dashboard** shows four cards, the offboarding pipeline, six charts and two side panels.

![Offboarding Dashboard with cards, pipeline tiles, charts and side panels](media/offboarding-dashboard.png)

*The Offboarding Dashboard.*

**Offboarding → Dashboard** (needs `offboarding.view_offboarding`). The page is
titled **Offboarding Dashboard**, with today's date and the refresh indicator
under the title. At the top right are period buttons (**Today**, **This Week**, **Last Week**, **This Month**,
**Last Month**, **This Year**), a From / To date picker, a **Customize**
button, and a refresh indicator ("Just now", then "3m ago" and so on) with a
toggle. The page opens on the current month, and your chosen range is kept for
the browser session. It refreshes itself every 5 minutes and pauses while the
tab is hidden.

**Customize** opens a panel where you drag the six charts into a new order and
switch each on or off. The choice is saved in your browser only, and it applies
to the charts, not to the cards or the two side panels.

**The dashboard is not narrowed to your own work.** Everyone who can open it
sees company-wide figures for the selected company.

## **KPI cards**

- **Active Offboarding**: employees who are in an offboarding and not yet in
  an **Archived** stage, with an "Exit Rate" badge. It is current-state. Click
  to open the Exit Process list without the archived stage.
- **Resignations**: letters still in **Requested** status, all time, with a
  badge of how many were approved in the selected period ("N Approved") or
  "Pending Review". Click to open the Resignation Letters list.
- **Task Completion**: completed offboarding tasks divided by all assigned
  tasks, as a percentage, with "X/Y Tasks Done". It is current-state and is not
  clickable.
- **Notice Ending Soon**: employees whose notice period ends within the next 7
  days (and who are not archived). Click to open the list for that range.

## **Charts and panels**

- **Offboarding Pipeline**: six tiles in a row, joined by arrows, one per stage
  type (Notice Period, Exit Interview, Work Handover, FNF, Farewell, Archived), each with the number of
  employees currently in a stage of that type across all offboardings. It
  ignores the period. Click a tile to open the Exit Process list for that type.

Each chart below has a subtitle that repeats the period, for example "Letter
submissions — This Month · December 2026", "Offboarding by department", or "Why
employees leave", and an empty chart says what is missing ("No resignations",
"No tasks").

- **Resignation Status**: a donut of letters created in the period, by status.
  It is hidden when the resignation setting is off.
- **Task Completion**: a donut of tasks created in the period, by Todo, In
  progress, Stuck, and Completed. **Completed** starts switched off in the
  legend.
- **Department Attrition**: offboarding records created in the period, by the
  employee's department. Employees without a department are left out.
- **Exit Reasons**: exit reasons logged in the period, by title.
- **Monthly Exits**: one bar per month in the range, counting letters whose
  "planned to leave on" date falls in that month and whose status is
  Requested, Approved, or Cancellation Requested.
- **Notice Period Tracker**: up to 15 employees whose notice ends in the next
  30 days, soonest first, each with their stage, end date, and a badge for the
  days left, such as "26d" (green, or amber at 7 days or fewer). It ignores the
  period.
- **Unreturned Assets**: only when the Asset module is installed. Assets still
  held by employees whose notice ends in the selected period, with a "Not
  Returned" badge. Click to open that employee's allocations.

Worth knowing:

- **Exit Rate** is all-time archived offboardings divided by *current* active
  employees. People who have already left are no longer active, so the
  denominator shrinks and the rate can pass 100%.
- The **Resignations** card still shows when the resignation setting is off,
  but its link will be refused.
- **Department Attrition** and **Exit Reasons** open the Resignation Letters
  list, but that list only finds letters linked to an offboarding record, and
  approving a letter does not create that link. The drill-down can therefore
  come back empty for letters approved through the screen.
- **Monthly Exits** uses each letter's "planned to leave on" date, which is the
  day the letter was submitted, not the real last working day (see the next
  section).
