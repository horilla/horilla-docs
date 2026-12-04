# **Time Policies**

Time Policies holds the grace time and the rules for automatic validation and overtime approval.

**Attendance → Time Policies** has two tabs: **Grace Time** and **Validation Condition**.

## **Grace Time**

![Time Policies, Grace Time tab](media/grace-time.png)

*Grace Time: the buffer before a punch counts as late or early.*

The buffer allowed before a check-in counts as late, or a check-out as early. Each grace time has an **Allowed Time** (HH:MM:SS), **Applicable on clock-in** and **Applicable on clock-out** toggles, **Assigned Shifts**, **Default** and an **Active** toggle. The default grace time is listed separately from the others.

- **Create** (needs `attendance.add_gracetime`) asks for Allowed Time, Allowed Clock-In (on by default), Allowed Clock-Out (off by default), Is default, **Company (required)** and Shifts. Only **one** default is allowed, and two grace times cannot have the same allowed time.
- The row actions are **Assign shift** (clock icon), **Edit** and **Remove**.
- A grace time assigned to a shift always wins over the default. See [Clocking In and Out](/hr/functional/v2.4/attendance/clock-in-out) for the exact rule.
- Only the **default, active** grace time is used by the Monthly Summary, to relax the minimum hour for Present and half day.

## **Validation Condition**

![Time Policies, Validation Condition tab](media/validation-condition.png)

*Validation Condition: the limits for automatic validation and overtime approval.*

Sets when attendance is validated and overtime approved automatically. There can be **several** conditions: each applies to the shifts it names, and one with **no shifts** ("All Shifts") covers every shift without its own. A shift can be in only one condition.

The fields are **Minimum Worked Hours to Auto Approve** (a day shorter than this is not auto-validated; default 00:00), **Maximum Worked Hours to Auto Approve** (a day longer than this is not auto-validated), **Minimum Hour to Approve Overtime**, **Maximum Allowed Overtime Per Day**, **Auto Approve OT**, **Shifts** and **Company**. The minimum cannot be above the maximum. See [Attendances](/hr/functional/v2.4/attendance/attendances) for how they are applied. The list columns are **Shifts**, **Auto Validate From**, **Auto Validate Till**, **Min Hour To Approve OT**, **OT Cut-Off/Day** and **Auto Approve OT**. Creating needs `attendance.add_attendancevalidationcondition`. The old **Break Point** page now opens this tab.
