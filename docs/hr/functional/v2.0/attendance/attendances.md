# **Attendances**

Attendances is the HR-facing list of everyone's attendance, where days are validated and overtime is approved.

**Attendance → Attendances** is the HR-facing list of everyone's attendance. Users with `attendance.view_attendance` see everyone, and a reporting manager sees their team. It has three tabs, each with its own search, filter and actions bar and a count badge:

- **Attendance To Validate**: attendances that are not validated yet.
- **OT Attendances**: validated attendances that have overtime. **Rows whose overtime is already approved stay in this tab**, with a greyed **Approved** button.
- **Validated Attendances**: everything validated.

![Attendances list with its three tabs](media/attendances-list.png)

*The Attendances list, with a tab for each stage.*

The default columns are **Employee**, **Date**, **Check-In**, **Check-Out**, **Shift** and **At Work**. The OT tab adds **Overtime** and flags overtime below the minimum. Other columns can be added from the chooser.

- **Search / Filter**: the filter panel has **Work Info** (employee, department, job position, reporting manager, company, shift, work type, work location), **Attendance** (date, min hour and **Validated?**, **On Time?**, **OT Approved?** switches) and **Advanced** (date range, at-work greater or lesser than, and an add-filter builder).
- **Group By**: Employee, Attendance Date, Shift, Work Type, Min Hour, Country, Reporting Manager, Department, Job Position, Employment Type and Company.
- **Row click** opens a **Details** pop-up with the date, check-in and check-out with their dates, shift, work type, min hour, at-work, overtime and the list of that day's punches, with previous/next arrows.

## **Validating and approving overtime**

![OT Attendances tab](media/overtime-tab.png)

*The OT Attendances tab, with an Approve Overtime button per row.*

- **Validate** (green tick on a row, or bulk from **Actions** on the To Validate tab) confirms the day. The employee is notified. A row that has a pending correction request cannot be validated from here until that request is dealt with.
- **Approve Overtime** (double tick on a row, or bulk from **Actions** on the OT tab) approves the day's overtime. The button is green when the overtime meets the minimum, amber ("Approve Overtime (OT < min.OT)") when it falls short of it, and grey once approved.
- **You cannot validate your own attendance, approve your own overtime, or approve your own request.** Only a superuser is exempt. The bulk actions skip such rows and report how many succeeded and failed.
- Validated rows only offer Edit and Delete. There is no un-validate button.

## **What happens automatically**

- **Auto-validation happens at check-out, and only then.** The day is validated when the worked hours are **not above** *Maximum Worked Hours to Auto Approve* and, if a minimum is set, **not below** *Minimum Worked Hours to Auto Approve*. With no condition configured, the maximum is **9 hours** and there is no minimum. So an ordinary day clears itself, while an unusually long (or short) one waits here for a person. Attendance created by hand, imported, or approved from a request is **not** auto-validated.
- **Overtime** is the worked hours minus the day's minimum hour. If a **Maximum Allowed Overtime Per Day** is set, overtime above it is cut down to it first. Then, if **Auto Approve OT** is on and the overtime reaches the **Minimum Hour to Approve Overtime**, it is approved at once. Otherwise it waits in the OT tab. With no condition configured there is no cut-off and no auto-approval.
- A shift's **minimum hour** is reset to 00:00 for a holiday or company leave day. Hours worked on such a day count entirely as overtime.
- The conditions are set in [Time Policies](/hr/functional/v2.0/attendance/time-policies).

## **Creating attendance by hand**

![Add Attendances form](media/attendance-create.png)

*Adding attendance for several employees on one date.*

**Create** opens **Add Attendances** and adds an attendance for **one date and one or more employees** (the Employees field starts with yourself selected). It takes one set of shift, check-in and check-out times and worked hours, and saves one record per selected employee. Future dates are not allowed. If any selected employee already has an attendance that day, nothing is saved and the message names them ("Already attendance exists for …"). An optional **Batch Attendance** label (an existing one or a new name) groups the records. The **Attendance Validate** checkbox validates them straight away.

To backfill a **range of dates**, use **Create Bulk** in an Attendance Request (see [Making a request](/hr/functional/v2.0/attendance/attendance-requests#making-a-request)).

**Edit** has the same fields. The **Overtime Approve** checkbox appears only when overtime is already approved, or when there is overtime that reaches the minimum on a validated day.

## **Import and export**

**Actions → Import** opens **Import Attendances** with a **Download Template** link. The file (xlsx or csv) needs the columns **Badge ID, Shift, Work type, Attendance date, Check-in date, Check-in, Check-out date, Check-out, Worked hour, Minimum hour**. Dates are YYYY-MM-DD and times HH:MM:SS. A row is rejected, with its reason, when the badge or shift or work type is unknown, a date or time is malformed, the check-out is before the check-in, **the date is today or in the future**, or the employee already has an attendance that day (it is skipped, never overwritten). Good rows are saved, and the result shows how many were created and how many failed, with an error file to download. Imported rows are not validated.

**Actions → Export** lets you pick the fields to export (the current filter applies) and downloads an **Attendance Report**.
