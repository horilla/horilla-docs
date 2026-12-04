# **Clocking In and Out**

Employees clock in and out with a button in the top bar of every page. This page explains what each click does and which checks run first.

![Check-In button in the top bar](media/navbar-check-in.png)

*The Check-In / Check-Out button sits in the top bar of every page.*

The button is in the top bar on every page, so nobody needs to open the Attendance module to clock in. It appears only when **Enable Check In/Check Out** is switched on in Attendance Rules for the company. With that switch off, clicking it just explains that the feature has not been enabled.

- **Check-In** starts a new punch and creates the day's attendance if there is none. The shift, work type and minimum hours are copied from the employee's shift for that day. If the employee checks in again later the same day (after a break), the earlier check-out is cleared and any **Early Departure** flag it had caused is removed. It is treated as one working day carrying on.
- **Check-Out** closes the open punch, adds up every punch of the day to get the worked hours, calculates overtime (worked hours minus the day's minimum hour), and checks whether the day can be validated automatically (see [Attendances](/hr/functional/v2.0/attendance/attendances)).
- With **At-Work Tracker** on, the button shows a live hh:mm:ss counter of the time worked today. Hovering over it shows the word Check-In or Check-Out instead.
- **Late Arrival** is checked **only on the first check-in of the day**. A later check-in the same day never creates one. The check compares the check-in time (seconds ignored) with the shift start, after allowing the **grace time**. **Early Departure** is checked at every check-out. Both are only recorded while **Track Late Arrival & Early Departure** is on.
- **Grace time**: a shift's own grace time wins over the company default. A shift that has its own grace time that is inactive, or not allowed for that event (check-in or check-out), gets **no** grace at all. The default is not used in its place.
- **Night shifts** (a shift that ends before it starts) work as a noon-to-noon window. A check-in before 12:00 belongs to **yesterday's** shift. A check-in at or after noon starts a new shift day.
- A day-shift employee who forgets to check out and does so the next morning gets no Early Departure flag, because the attendance date is no longer today.

## **Checks before a punch is accepted**

Each click goes through these checks in order, and the first failure stops it:

1. **Enabled.** Check-in must be switched on for the company.
2. **IP restriction**, if on. The network must be in the allowed list (see [Attendance Rules](/hr/functional/v2.0/attendance/attendance-rules)).
3. **Geofencing**, if on. The browser must share its location, and it must be inside the allowed area. If the browser gives no location the punch is refused ("Could not verify your location").
4. **Profile.** The employee must have a work-information record (check-in only).

Punches arriving from a biometric device skip the first two checks.

## **Other ways attendance is recorded**

Biometric devices, face detection and geofencing (when those optional apps are installed) create the same attendance records, so validation, overtime, late tracking and the summaries apply the same way whatever the source. Two scheduled jobs help:

- **Auto Punch-Out** runs every 5 minutes. For a shift schedule with auto punch-out switched on (set on the shift, in Settings), anyone still clocked in after its cut-off time is checked out at that time. The normal check-out rules run, so overtime and validation are still applied.
- **Daily work records** are created every 30 minutes and at 00:30 for every employee with a shift. They feed the Monthly Summary's regularisation (see [Monthly Summary](/hr/functional/v2.0/attendance/monthly-summary)).
