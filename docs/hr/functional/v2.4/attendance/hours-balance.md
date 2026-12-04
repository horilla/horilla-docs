# **Hours Balance**

Hours Balance keeps one row per employee per month, with worked, pending and overtime hours.

![Hours Balance page](media/hours-balance.png)

*Hours Balance, grouped by month, with a row of buttons on each employee.*

The **Hours Balance** page keeps one row per employee per month. It is **not in the sidebar or on the employee profile** in this version. It opens from the notification an employee gets when their overtime is approved, or at `/attendance/attendance-overtime-view/`.

The columns are **Employee**, **Worked Hours**, **Hours to Validate**, **Pending Hours**, **Overtime Hours** and **Not Approved OT Hours**. **Month** and **Year** can be added. The page opens filtered to the current year and **grouped by month**, with one collapsible group per month (November, October and so on) and a count on each. Group By also offers Employee, Year and more. Each row has four buttons: **Validate Hours**, **Validate OT Hours**, **Edit** and **Delete**.

- **Worked Hours**: the validated attendances' hours, counted **up to each day's minimum hour** (overtime is not included, and days on approved leave are left out).
- **Pending Hours**: the minimum hours still unworked.
- **Overtime Hours**: approved overtime only.
- **Hours to Validate**: the hours of attendances not yet validated.
- **Not Approved OT Hours**: overtime of validated days that is not approved yet.

Nothing recalculates monthly. Each attendance change adds just the difference to the row of the month the attendance belongs to, so editing an old attendance updates that old month. **Create**, **Export** and **Delete** are available to permission holders and managers.
