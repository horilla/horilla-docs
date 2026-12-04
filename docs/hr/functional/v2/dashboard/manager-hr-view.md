# **Manager and HR Views**

A reporting manager and an HR user get the same analytics page as an administrator, with fewer cards and charts.

These two views look the same as the administrator's, with fewer cards and charts. We logged in as each.

**A reporting manager** without extra permissions:

![Manager view with team KPI cards and company-wide Department Headcount](media/dashboard-manager-view.png)

1. The KPI cards
2. Department Headcount
3. The My Dashboard button
4. The Announcements panel

*The cards show the team; Department Headcount still shows the whole company.*

The cards counted 18 employees, the manager's team. But **Department Headcount** and **Gender Distribution** showed 35, the whole company. These two charts are not limited to your team, even for a manager. Treat them as company charts.

The manager had no leave permission, so the two leave charts were missing; the page had only Department Headcount, Attendance Daily Overview and Gender Distribution. The Attendance Daily Overview appears for every manager. On the earlier test copy it listed only the manager's own department. On the demo workspace it is empty because nobody had checked in. The Pending Approvals panel counts only the team's requests (20 for this manager, against 39 for the administrator):

![Manager view with a team-only Attendance chart and the Pending Approvals panel](media/dashboard-manager-approvals.png)

1. Attendance Daily Overview
2. Pending Approvals

*The chart is empty today because nobody has checked in. Pending Approvals counts only the team's requests.*

**An HR user** (with *view employee* and *view leave request*) sees company numbers in the cards:

![HR view with company-wide KPI cards, Leave Trends and a Customize button](media/dashboard-hr-view.png)

1. The KPI cards
2. Leave Trends
3. Customize

*The cards show everyone.*

The HR user had no recruitment permission, so the Recruitment Pipeline chart was not shown. Hire vs Turnover was, and so were the leave charts, Department Headcount, Gender Distribution and Attendance Daily Overview:

![HR view with Hire vs Turnover](media/dashboard-hr-charts.png)

1. Hire vs Turnover

*It appears because the user can view employees.*

On the demo workspace this HR user also saw the Pending Approvals panel (31 waiting: 17 leave, 10 attendance and 4 reimbursement requests), because the account holds approval permissions for them. On the earlier test copy an HR user with no approval permission who was nobody's manager did not see the panel at all.
