# **Charts**

Below the cards, the analytics dashboard shows up to ten charts. This page explains each one.

Below the cards, the charts sit in two columns. Every chart has a title and a short line under it that says what it counts and for which dates. Most charts are clickable: click a slice or a bar and Horilla opens the matching list, filtered. The clicks need the permission for that list.

| Chart | What it shows | Needs |
|---|---|---|
| Department Headcount | Active employees per department | Nobody in particular |
| Leave Trends | Approved leave in the period, by department | *View leave request* |
| Gender Distribution | Active employees by gender, overall or by department | Nobody in particular |
| Leave Type Breakdown | Approved and pending leave per leave type | *View leave request* |
| Attendance Daily Overview | Today's on-time, late and early-out counts by department | *View attendance*, or being a manager |
| Recruitment Pipeline Trend | Candidates at each stage, for each open recruitment | *View recruitment* |
| Shortlisting Timeline | Shortlisted candidates over the year (off by default) | *View recruitment* |
| Hire vs Turnover | New hires and exits over six months | *View employee* |
| Open Tickets by Priority | Open helpdesk tickets by priority and status | *View ticket* |
| Overdue Tickets | Tickets past their deadline, most overdue first | *View ticket* |

A chart you are not allowed to see is simply not on the page.

## **Department Headcount and Leave Trends**

![Department Headcount donut and Leave Trends line chart](media/dashboard-headcount-leave-trends.png)

1. The Department Headcount title
2. The donut
3. The Leave Trends title
4. The Open Leave dashboard icon
5. The department legend with its +1 Departments chip

**Department Headcount** is a donut. The number in the middle is the total. Under it, a row of chips names the departments (here Engineering, Sales, Design, People and Finance). When there are more than fit, the last chip, such as **+1 Departments** under Leave Trends in the screenshot, opens a small list with a tick box for every department. Untick a department to take it out of the chart. Click a slice to open the employee list for that department.

**Leave Trends** is a line chart of the unique approved leave requests in the period, one line per department. The small arrow icon at the top right opens the Leave dashboard. Click a point on the chart to open the leave requests for that stretch of dates, grouped by department and employee.

Hover over any slice or point to see the exact numbers.

![A tooltip over a bar showing the total, approved and pending counts](media/dashboard-chart-tooltip.png)

1. The tooltip
2. The Leave Type Breakdown title

*The tooltip is over the Annual Leave bar.*

## **Gender Distribution and Leave Type Breakdown**

![Gender Distribution donut and Leave Type Breakdown bars](media/dashboard-gender-leave-breakdown.png)

1. The Overall drop-down
2. The gender legend
3. The Leave Type Breakdown title
4. The bars
5. The +6 Leave Types chip

**Gender Distribution** shows Female, Male, Other and, where it applies, Not Specified (the demo workspace has only Female and Male). The drop-down at the top right switches between **Overall** and **Department-wise**.

![Gender Distribution as stacked bars by department](media/dashboard-gender-by-department.png)

1. The Department-wise choice
2. One stacked bar per department

**Leave Type Breakdown** has one bar for every leave type. Each bar is split into **Approved** (green) and **Pending** (amber). A request counts for the period if any of its days fall inside it, so a leave that began on the 28th still shows in the new month. Click a bar to open the leave requests for that type and status.

## **Attendance Daily Overview**

![Attendance Daily Overview bars for each department](media/dashboard-attendance-overview.png)

1. The card title
2. The empty-state message

*Nobody had checked in on the day of the screenshot, so there are no bars and no department legend.*

This chart always shows **today**, whatever period you picked. There is one bar per department, split into **On Time**, **Late Arrival** and **Early Departure**. Use the legend chips to include or leave out departments. When nobody has checked in yet the card shows "No attendance records available", as in the screenshot. On a day with check-ins you see the bars, and on the earlier test copy every employee who had checked in was on time, so the bars were all green.

## **Recruitment Pipeline Trend**

![Recruitment Pipeline Trend with a bar for each stage and one colour per recruitment](media/dashboard-recruitment-pipeline.png)

1. The card title
2. The stage bars
3. The three recruitments in the legend

The line under the title says what it counts: all open recruitments (three on the demo workspace), with the number of active candidates at each stage. The date picker does not affect it. Each recruitment has its own colour, and hovering over a bar lists the positions and counts at that stage. Click a bar to open the candidates at that stage.

The **Shortlisting Timeline** chart is hidden by default. Turn it on in **Customize** if you want it.

## **Hire vs Turnover**

![Hire vs Turnover bars for six months with an Overall and By Department switch](media/dashboard-hire-vs-turnover.png)

1. The card title
2. The Overall and By Department switch
3. The monthly bars

The chart covers the six months that end on the last day of your period. Green bars are **New Hires**, counted by joining date. Red bars are **Exits**. The line under the title shows the **6-month turnover rate**: exits in the last six months, divided by active employees, times 100. On the demo workspace it was 11.4%. Exits are counted with the same helper the Turnover report uses.

![Hire vs Turnover by department](media/dashboard-turnover-by-department.png)

1. The By Department switch
2. The stacked bars

*one colour per department.*

In **By Department** you can switch between New Hires and Exits above the chart.

## **Open Tickets by Priority and Overdue Tickets**

![Open Tickets by Priority bars and the Overdue Tickets list](media/dashboard-tickets.png)

1. The Open Tickets by Priority title
2. The bars
3. The Overdue Tickets title
4. The first overdue ticket

*The period is set to This Year here.*

Both cards look at helpdesk tickets that were **created in the period** and are still open (New, In Progress or On Hold). The bar chart shows High, Medium and Low, split by status. **Overdue Tickets** lists the ten tickets whose deadline has passed, most overdue first, with the owner, the assignee, the priority and how many days late. The count beside the title is the full number, not just the ten shown (13 in the screenshot). No ticket on the demo workspace was created in December, so on **This Month** both cards are empty ("No open tickets in this period"); we switched the period to **This Year** to show them with data. Click a bar or a ticket to open it in the Tickets list.
