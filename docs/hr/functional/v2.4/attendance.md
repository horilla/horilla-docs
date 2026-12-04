# **Attendance**

The Attendance module records when people actually work. Employees clock in and out, the record is validated and corrected, overtime is calculated, late arrivals and early departures are flagged (with an optional manual penalty), and everything is rolled up into daily and monthly summaries. It is found in the sidebar under **Attendance**, with eight submenus (nine once Biometric Attendance is switched on, see [Biometric Devices](/hr/functional/v2.4/attendance/biometric-devices)): **Dashboard**, **My Attendances**, **Attendances**, **Attendance Requests**, **Check-in / Check-out Log**, **Late Arrival & Early Departure**, **Monthly Summary**, and **Time Policies**.

The **Attendance Rules** page (the check-in switch, IP restriction, biometric, face detection and geofencing) is under **Settings → Attendance**, not in this sidebar. It is a one-time company setup rather than something used day to day.

Some entries are not shown to everyone. **Dashboard**, **Attendances** and **Monthly Summary** need the `attendance.view_attendance` permission or being someone's reporting manager. **Late Arrival & Early Departure** also needs the tracking switch to be on. **Time Policies** needs `attendance.view_attendancevalidationcondition`. **My Attendances**, **Attendance Requests** and the **Check-in / Check-out Log** are open to every employee.

::: info About these pages
Written for Horilla 2.4.0. The screenshots come from a demo company, "Lakeside Works Inc.". The behaviour on these pages was read from the 2.4.0 code (the `attendance` app, and the `biometric` app for Biometric Devices) and checked on the pages where noted. **Not run on the demo:** clocking in and out, validating and approving, the Create Bulk request, rejecting a request that created an attendance, and the IP restriction. The Biometric Devices page was written from the code and the live device list, and nothing was saved, tested, fetched or changed there. A few things in the screenshots are worth knowing. The Dashboard cards read 0 on the day of capture because nobody had clocked in that day, so the Dashboard was taken on **Last Month**. The Monthly Summary was taken on 1 to 30 November, and the days after 18 November show Absent because the demo data stops there. In the Check-in / Check-out Log, the top rows are punches from 18 November that were never closed. There is no screenshot of the Allowed IPs list, because it only appears once IP Login Restriction is switched on, which would change the company's settings.
:::

## **What is new in 2.4.0**

If you used an older version, these are the changes you will notice first.

- **Daily Work Status is gone from the sidebar.** Its address now opens **Monthly Summary → Day-Wise**.
- **The Dashboard was rebuilt.** It has five KPI cards (Checked In Today, On Time, Late Arrival, Not Checked In Today, Pending OT Requests) that always show today, period buttons, a **Customize** panel and auto-refresh. **Attendance Percentage**, **Absence Percentage**, **Frequent Late Arrivals** and **Frequent Early Departures** are new, and **Top Absentees** is now **Frequent Absentees**. The charts follow the date picker, except Attendance Daily Overview.
- **Auto-validation runs only at check-out** and works between a minimum and a maximum (the default maximum is 9 hours). Attendance created by hand, imported, or approved from a request is not auto-validated.
- **Validation Condition is no longer one company-wide record.** There can be one per shift or group of shifts, plus one for all shifts, and a new **Minimum Worked Hours to Auto Approve** field. The old Break Point page opens this tab.
- **Create attendance is one date and several employees.** A range of dates belongs to the **Attendance Request** form (**Create Bulk**).
- **The OT Attendances tab** lists every validated attendance with overtime, including ones already approved.
- **My Attendances has no way to request a correction.** Corrections go through **Attendance Requests**.
- **Attendance Requests** create a real attendance at once when the day has none. The review pop-up compares current and requested values, and **Bulk Approve** and **Bulk Reject** exist.
- **Self-approval is blocked.** You cannot validate your own attendance, approve your own overtime or approve your own request, unless you are a superuser.
- **Monthly Summary** has List, Day-Wise and Summary views, saved default date ranges, grouping, a Day-Wise sheet import, **Half Absent** and **Split Day** statuses, and **Approve OT** and **Clear**.
- **Biometric Devices** is a new section, covering device types, Test, Fetch Logs, Schedule, live capture and the Employees pages.
- **Hours Balance** is no longer in any menu or profile tab. It opens from a notification.
- **Attendance Rules.** IP restriction takes single addresses or network prefixes, and geofencing is now enforced on web punches. Each section shows only with the matching permission and installed app.
- **New explanations:** the order of checks on a punch, the grace-time rule, the scheduled jobs and the employee's own **Penalty Account** tab.

## **How the module is laid out**

Open **Attendance** in the sidebar. The submenus are:

| Submenu | What it is for | Who sees it |
|---|---|---|
| Dashboard | Who is in, who is late, what needs attention | `attendance.view_attendance`, or a reporting manager (own team) |
| Biometric Devices | Fingerprint, card and face devices | Only when the `biometric` app is installed, the setting is on and you hold `biometric.view_biometricdevices` |
| My Attendances | Your own records | Everyone |
| Attendances | Everyone's records: validate, approve overtime | `attendance.view_attendance`, or a reporting manager |
| Attendance Requests | Corrections | Everyone |
| Check-in / Check-out Log | Every individual punch | Everyone |
| Late Arrival & Early Departure | Flagged records and penalties | Also needs the tracking switch to be on |
| Monthly Summary | Totals and a day-by-day grid | `attendance.view_attendance`, or a reporting manager |
| Time Policies | Grace time and validation conditions | `attendance.view_attendancevalidationcondition` |

The **Check-In / Check-Out button** is in the top bar of every page, and **Attendance Rules** is under **Settings → Attendance**. **Hours Balance** is not in any menu.

A few words are used all through the module:

- **Attendance** is one employee's record for one day, built from one or more punches.
- **Validated** means the day has been confirmed, by a person or automatically at check-out.
- **Overtime** is the worked hours above the day's minimum hour, and it is approved separately.
- **Grace time** is the buffer before a check-in counts as late or a check-out as early.

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Clocking In and Out](/hr/functional/v2.4/attendance/clock-in-out) | **The top bar** | The Check-In / Check-Out button and what happens when you click it |
| [Attendance Dashboard](/hr/functional/v2.4/attendance/dashboard) | **Attendance → Dashboard** | Who is in, who is late and what needs attention |
| [Biometric Devices](/hr/functional/v2.4/attendance/biometric-devices) | **Attendance → Biometric Devices** | Fingerprint, card and face devices that record attendance |
| [My Attendances](/hr/functional/v2.4/attendance/my-attendances) | **Attendance → My Attendances** | Your own attendance records |
| [Attendances](/hr/functional/v2.4/attendance/attendances) | **Attendance → Attendances** | Everyone's records: validate, approve overtime, add, import |
| [Attendance Requests](/hr/functional/v2.4/attendance/attendance-requests) | **Attendance → Attendance Requests** | Corrections and missing records, approved or rejected |
| [Check-in / Check-out Log](/hr/functional/v2.4/attendance/check-in-check-out-log) | **Attendance → Check-in / Check-out Log** | Each individual clock-in and clock-out |
| [Late Arrival & Early Departure](/hr/functional/v2.4/attendance/late-early) | **Attendance → Late Arrival & Early Departure** | Flagged records, penalties and the employee's Penalty Account |
| [Monthly Summary](/hr/functional/v2.4/attendance/monthly-summary) | **Attendance → Monthly Summary** | List, Day-Wise and Summary views, and regularising a day |
| [Time Policies](/hr/functional/v2.4/attendance/time-policies) | **Attendance → Time Policies** | Grace time and auto-validation limits |
| [Attendance Rules](/hr/functional/v2.4/attendance/attendance-rules) | **Settings → Attendance → Attendance Rules** | Check-in switch, late tracking, IP, biometric, face and geofence |
| [Hours Balance](/hr/functional/v2.4/attendance/hours-balance) | **Notification link (not in the sidebar)** | One row per employee per month: worked, pending and overtime hours |

## **Permissions, in short**

- **Dashboard, Attendances, Monthly Summary**: `attendance.view_attendance`, or being someone's reporting manager (a manager sees only their own team).
- **My Attendances, Attendance Requests, the Check-in / Check-out Log and the navbar button**: every logged-in employee. The first two are scoped to the employee's own records, plus their team for a manager.
- **Creating, editing and importing attendance**: `attendance.add_attendance` / `attendance.change_attendance`, or being that employee's reporting manager. An employee can always submit a request about their own attendance.
- **Validating, approving overtime and approving requests**: `attendance.change_attendance` or being the reporting manager. **Never for your own record**, unless you are a superuser.
- **Deleting attendance**: `attendance.delete_attendance`.
- **Regularising days on the Monthly Summary**: `attendance.change_attendance` and the employee being in your scope. An Undo removes only the overrides you made.
- **Late Arrival & Early Departure**: `attendance.view_attendancelatecomeearlyout` or being a manager, and the tracking switch must be on for the sidebar entry to show.
- **Adding a penalty**: the button shows for `base.change_penaltyaccounts` or a manager, but saving needs `leave.change_availableleave`, because it changes a leave balance.
- **Time Policies**: `attendance.view_attendancevalidationcondition` to see it, and the `add_` / `change_` permissions of grace times and validation conditions to change it.
- **Biometric Devices**: see the permissions on the [Biometric Devices](/hr/functional/v2.4/attendance/biometric-devices) page (`biometric.view_/add_/change_/delete_biometricdevices`, and `biometric.view_/add_/delete_biometricemployees` for the Employees pages).
- **Attendance Rules**: each section has its own permission (see [Attendance Rules](/hr/functional/v2.4/attendance/attendance-rules)).
