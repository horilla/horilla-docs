# **Main Dashboard**

The top of the analytics dashboard: the header, the setup checklist, the period buttons and the four KPI cards.

## **The page at a glance**

![The main dashboard for an administrator with the header and KPI cards](media/dashboard-overview.png)

1. The company name
2. The refresh indicator and auto-refresh switch
3. The period buttons and date range
4. My Dashboard
5. Customize
6. The four KPI cards

*The setup checklist would sit between the buttons and the cards; it is not shown here because this workspace has finished its setup.*

From top to bottom:

- **Company** shows which company the numbers cover. It reads **All companies** when you have not picked one. Change it with the company switcher in the top bar.
- **Just now** under the company name tells you how fresh the numbers are (it changes to "5m ago" and so on). The small arrow beside it is an on/off switch for **auto-refresh**. While it is on (the default), the cards and charts reload by themselves every five minutes, without reloading the page. Click it to pause auto-refresh; the icon turns into a pause sign. The choice is remembered in your browser. Auto-refresh waits while the tab is hidden (read from the product code).
- The **period buttons** and the two date boxes control the date range of the charts.
- **My Dashboard** and **Customize** are buttons on the right.
- Under them come the setup checklist (only when it applies), the four KPI cards, the charts and, on the right, the side panels.
- The charts keep the order that each person has saved in Customize, so two people can see the same charts in a different order. On the demo workspace the administrator's page puts Gender Distribution beside Department Headcount, while the HR user's page puts Leave Trends there. The screenshots of those charts come from whichever page shows them side by side.

Every card and chart loads on its own, so you may see a short loading moment when the page opens.

## **The setup checklist**

On a new installation, a red banner called **Get started with Horilla HR** appears above the cards.

![The setup checklist banner with eight steps and a Next step card](media/dashboard-setup-checklist.png)

1. The title
2. The dismiss button
3. The eight step circles
4. The Next step card
5. Set up now

*This picture was taken on a fresh test installation. The demo workspace does not show the banner (see below).*

The eight steps are First Employee, Company, Departments, Job Positions, Shift, Shift Schedule, Work Type and Mail Server. A ticked circle means that step is done. The card underneath names the next step and has a **Set up now** button that opens the right page.

Things to know:

- **The demo workspace does not show it.** We logged in as both administrators and as the other users there and the banner was not on the page for any of them. Either every setup step is done or the banner was already hidden, so we could not take a new screenshot and kept the one from the fresh test installation.
- Only administrators see it. That means superusers, staff users and anyone who is allowed to add departments or companies.
- It disappears by itself when all eight steps are done.
- The cross at the top right hides it for you only, for the company you are in. It does not hide it for other administrators (read from the product code).

## **The period buttons**

At the top right you can choose **Today**, **This Week**, **Last Week**, **This Month**, **Last Month** or **This Year**. You can also type your own dates in the two date boxes. The page opens on **This Month**.

![Last Week selected with the date boxes showing 11/23/2026 to 11/29/2026](media/dashboard-period-last-week.png)

1. The Last Week button
2. The From date
3. The To date

The period does not change everything. This is the part that surprises people:

| Changes with the period | Does not change |
|---|---|
| Leave Trends | The four KPI cards (always today) |
| Leave Type Breakdown | Department Headcount and Gender Distribution (always now) |
| Hire vs Turnover (the six months end at the period's last day) | Attendance Daily Overview (always today) |
| Open Tickets by Priority and Overdue Tickets | Recruitment Pipeline Trend (always the current candidates) |
| | Pending Approvals (always every date) |

![Leave Trends showing 23 to 29 November while Department Headcount stays the same](media/dashboard-period-last-week-charts.png)

1. Leave Trends
2. Department Headcount

*Leave Trends now covers 23 to 29 November. Department Headcount is unchanged because it always shows today.*

The release notes also mention a setting for the first day of the week, which changes what the week buttons cover. We did not test it.

## **KPI cards**

The four cards at the top are live figures for today. Each card is a link: click it to open the matching list, already filtered.

![The four KPI cards](media/dashboard-kpi-cards.png)

1. Total Employees
2. Checked In Today
3. Not Checked In Today
4. On Leave

*None of the badges described below shows on the demo workspace today.*

- **Total Employees** counts active employees. A green **+N This Month** badge appears when people joined this month. It opens the employee list.
- **Checked In Today** counts people who have an attendance record for today. Someone on a full-day approved leave counts as on leave, not as checked in. It opens the employees who checked in today.
- **Not Checked In Today** counts the people expected in who have not checked in and are not on leave. The red **No Shift Assigned** badge shows how many employees have no shift; people with no shift are not expected in unless they check in anyway. On a weekly off or holiday, this card shows 0 and the Checked In card shows an **on week off** badge instead (read from the product code).

  > **After 2.4.0: per person, not per company** (read from the source of 2 December 2026; not run). In 2.4.0 the "week off" rule was all or nothing: if today was a holiday or weekly off day for the company, nobody was expected. Now each person is checked against the roster. Anyone the roster has off today (a week off, a holiday that applies to them, a weekly off day, or a day off a planner set by hand) is not expected in, unless they checked in anyway. They are left out of **Not Checked In Today**, and the **on week off** badge on the Checked In card counts them. So on a normal Saturday, the staff who work Saturdays still show as expected while the others show as on week off. See the [Employee chapter](/hr/functional/v2.0/employee), section *After 2.4.0: the roster decides who works when*.
- **On Leave** counts different employees with approved leave today. A half-day leave adds an amber **Half Day** badge. It opens the approved leave requests for today.

The badges depend on the data. On the demo workspace none of them appeared, which fits the data (no new joiner shown this month, no one without a shift, no half-day leave, and today is a normal working day), so the cards show numbers only. The badge descriptions come from the earlier test copy and the product code.

The cards follow your permissions. The first three need the *view employee* permission and the last needs *view leave request*. Without the permission the card still shows its number but is not a link.

**Team or company?** If you do not have the *view employee* permission, the cards count only the people who report to you. On the demo workspace a manager saw 18 employees where the administrator saw 35. See [What a manager and an HR user see](/hr/functional/v2.0/dashboard/manager-hr-view) for the charts, which behave differently.
