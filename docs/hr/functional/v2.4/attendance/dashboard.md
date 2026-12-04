# **Attendance Dashboard**

The **Attendance Dashboard** gives an at-a-glance view of who is in, who is late and what needs attention.

![Attendance Dashboard](media/attendance-dashboard.png)

*The Attendance Dashboard.*

**Attendance → Dashboard** gives an at-a-glance view of who is in, who is late and what needs attention. Everyone with the view permission sees all active employees. A reporting manager without it sees only their own team.

- A row of period buttons (**Today**, **This Week**, **Last Week**, **This Month**, **Last Month**, **This Year**) and a From / To date picker scope the page. The default is the current month.
- The refresh indicator next to the title shows when the page last refreshed. Its toggle turns auto-refresh on or off.
- **Customize** opens a side panel where you choose which cards and charts are shown, grouped as **Overview**, **Attendance**, **Alerts** and **Hours & Overtime**. The choice is saved in your browser only, and **Reset to default** restores everything.

## **KPI cards (always today)**

The five cards **ignore the date picker**. They always show today, and each is a link to the matching filtered list.

- **Checked In Today**: employees with an attendance today, validated or not, excluding anyone on a full-day approved leave.
- **On Time**: Checked In Today minus today's late arrivals.
- **Late Arrival**: today's late arrivals.
- **Not Checked In Today**: employees expected today who have not clocked in and are not on approved leave.
- **Pending OT Requests**: today's validated attendances with overtime that has not been approved yet.

## **Charts**

These follow the date picker, except **Attendance Daily Overview**.

- **Attendance Daily Overview**: today's on-time, late-arrival and early-departure counts by department. It **ignores the date picker** and always shows today, even though the subtitle says only "Today". It shows "No attendance records available" until someone has clocked in that day.

- **Daily Attendance Rate**: validated attendees as a share of active employees, per day. One bar per day for a range of up to 31 days, then one bar per week.
- **Attendance Percentage** and **Absence Percentage**: switchable between **Shift-wise**, **Department-wise** and **Work Type-wise**. Clicking a bar opens the Attendances list filtered to that group.
- **Late Arrival & Early Departure**: the number of incidents per department.
- **Avg Working Hours**: average worked hours per day by department (top 10).
- **Overtime by Department**: approved versus pending overtime (top 10).
- **Hours Distribution**: pending hours by department, from the monthly hours balance for the months the range touches.

## **Side lists (top 10 each)**

- **Frequent Absentees**: employees with the most absent days in the range.
- **Frequent Late Arrivals** and **Frequent Early Departures**: employees with the most days flagged, with the days and the rate. Each name opens the Late Arrival & Early Departure list.

Things worth knowing:

- **Expected days** (used for absence figures) are Monday to Friday only, minus company holidays, days before the joining date, and approved leave days. The weekend is fixed as Saturday and Sunday on this page, whatever the company's week-off setup.
- An employee **with no shift** is expected only on the days they actually attended, so they are never counted absent and never flagged late.
- **Checked In Today** counts every attendance, but **Daily Attendance Rate** counts only validated ones, so the two can differ for the same day.
