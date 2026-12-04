# **Monthly Summary**

The Monthly Summary answers "how did everyone attend this period?" It also replaces the old Daily Work Status page.

**Attendance → Monthly Summary** answers "how did everyone attend this period?" It is available with `attendance.view_attendance` (everyone) or to a reporting manager (their team). It has three views, chosen with the buttons at the top right (the choice is remembered): **List**, **Day-Wise** and **Summary**.

## **Date range and filters**

- A From / To picker sets the period. A **Default Date Range** setting (saved for you) chooses what opens: **This month**, **Previous month**, **Company pay period** (from Payroll settings), or a **Custom cycle** with a **Start Day** (for example start day 15 runs 15 Oct to 14 Nov). Choose **Save And Apply**.
- The filter bar has search, **Name or Badge ID**, **Employee**, **Department**, **Job Position**, **Shift** and **Work Type**, and under Advanced **Company**, **Reporting Manager**, **Employee Tag** and **Active**. Group By can nest several levels, with **Collapse All / Expand All**.
- **Export XLSX** exports the current filters, or only the ticked rows.

## **List view**

![Monthly Summary, List view](media/monthly-summary-list.png)

*The List view: one row per employee.*

One row per employee: **Employee**, **Badge ID**, **Department**, **Present**, **Absent** (which also counts missing check-outs and short days), **Paid Leave**, **Unpaid Leave**, **Working Days**, **Week Off**, **Holiday**, **Conflicts**, **Worked**, **Regular** and **Overtime** (hover for the split into regular, week-off and holiday overtime). A column chooser shows or hides columns.

How a day is counted: the worked hours are compared with the day's minimum hour (reduced by the company's default, active grace time). At or above it is **Present** (1 day), at or above half of it is a **half day** (0.5), and below that counts under **Absent / Short Hours**. Working days exclude holidays and company leaves. A **Conflict** is a day that has both attendance and an approved leave, or a missing punch or overlap. Work done on a holiday or week off counts as overtime, not as a conflict.

## **Summary view**

![Monthly Summary, Summary view](media/monthly-summary-summary.png)

*The Summary view.*

A dashboard of the period: an **Attendance Mix** donut with the total **Worked** in the centre, KPI cards (**Employees**, **Working Days**, **Present**, **Absent / Short Hours**, **Paid Leave**, **Unpaid Leave**, **Week Off**, **Holidays**, **Conflicts**), and findings such as "n employees below 60% attendance", "n conflicts need review" and the department with the highest absence ratio.

## **Day-Wise view**

![Monthly Summary, Day-Wise view](media/monthly-summary-daywise.png)

*The Day-Wise grid: one row per employee, one column per day.*

A grid with one row per employee and one column per date, for at most **62 days** at a time. The legend is **Present (P)**, **Split Day** (for example P/SH), **Absent / Short Hours (A / SH)**, **Paid Leave (PL)**, **Unpaid Leave (UL)**, **Week Off**, **Holiday (H)**, **Worked On A Week Off Or Holiday (OT)**, **Upcoming** and a dot for **Conflict**. This replaces the old **Daily Work Status** calendar, whose address now opens this view.

## **Regularising a day**

![An employee's month calendar](media/regularise-calendar.png)

*An employee's month calendar. Each day shows its times and worked hours.*

Clicking an **employee name** opens that employee's month calendar, with the period's totals and **Worked**, **Regular** and **Overtime** hours at the top, and the check-in, check-out and hours on each day. Clicking a **day** opens a panel for just that day. Ctrl/Shift-click picks several days to change together. This needs `attendance.change_attendance` for an employee you manage.

A regularisation does **not** change the attendance or leave records. It stores a separate decision for that employee and date, which overrides the computed result in every summary from then on. The choices are **Full Present**, **Half Day**, **Half Absent**, **Partial Hours** (it asks for the hours), **Absent**, **Paid Leave**, **Unpaid Leave**, **Holiday**, **Week Off**, **Split Day** (two different halves), **Approve OT** (approves holiday or week-off overtime where it meets the minimum), and **Clear** (removes the override, and un-approves overtime it had approved). A day's hours can also be edited directly. That too is stored separately, and the original punches are kept.

- **Bulk override** (List view): tick employees, pick a status and a From / To range. Days that already have that value are skipped. An **Undo** link then removes only the overrides **you** created or last changed, never a colleague's.
- **Import Day-Wise Sheet**: **Download The Day-Wise Template**, fill in one row per employee and one column per date with the codes **P, HD, HA, A, PL, UL, WO, H** (SH and PH are shown but read-only), and **Upload A File**. Only changed cells are applied. The older totals-per-employee import is deprecated.
