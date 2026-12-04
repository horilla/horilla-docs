# **Report Walkthroughs**

Five reports walked through from start to finish: Turnover (All Exits), Workforce Composition, Attendance Summary, Labor Cost Summary and Recruitment Funnel.

Five reports, one or two from each corner of the catalog, walked through on the demo workspace. All numbers are as they were on 3 December 2026.

## **Turnover (All Exits)**

**What it answers:** how many people joined and left lately, and who they were.

**Open it.** Type `/report/standard/turnover-attrition/` after your Horilla address.

**Read the heading.** It says **Rolling 6 months** with the dates, here 1 July to 3 December 2026, and a yellow note: *Fixed rolling 6-month window. This report ignores the selected start date so the turnover rate stays comparable between runs.* So changing the period does not change this report's window.

**Read the five cards.**

![The Turnover report with its title, Filter, Actions, notes and five cards](media/report-page-turnover.png)

1. The report title
2. Filter
3. Actions
4. The company heading and description
5. The note about the fixed window
6. The five cards

| Card | What it showed | What it means |
|---|---|---|
| Turnover rate (6m) | 8.6% | Exits divided by the average month-end headcount |
| Exits (6m) | 3 | People who left in the window. Click to see who. |
| Hires (6m) | 1 | People who joined in the window. Click to see who. |
| Net change | -2 | Hires minus exits |
| First-year exits | 0 | Exits with a length of service of one year or less |

**Scroll down.** **Hires vs exits** has one column pair for each month (green for hires, red for exits). **Exits by department** ranks departments. **Month by month** is the same data as a table.

![The Hires vs exits chart, Exits by department and the Month by month table](media/report-turnover-charts.png)

1. The Hires vs exits chart
2. The Exits by department list
3. The Month by month table

On the demo workspace there were two exits in October 2026, and one hire and one exit in November. The three exits were in People, Sales and Engineering, one each.

**Click a number.** Click the **Exits (6m)** card, or a red column, or a department. A panel opens at the bottom of the page.

![The panel listing the three people who left, with their department, exit date, tenure and source](media/report-turnover-drill.png)

1. The list of people
2. The close button
3. The Open link of the first person

The panel lists each person with their department, **exit date**, **tenure (years)** and **source**. The source tells you where Horilla found the exit: an approved resignation, an offboarding record (*Offboarding (archived)*), or an inactive employee whose contract ended (*inactive_contract_end*), which is the *inactive fallback* in the description. **Open** takes you to the person's profile. Close the panel with the cross.

**Good to know.** The description says *no voluntary split*: the report cannot tell a resignation from a dismissal. **Filter** still lets you narrow by department, job position and so on.

## **Workforce Composition**

**What it answers:** how many people work here and how they split by department, employee type and job.

**Open it and set the period.** Type `/report/standard/workforce-composition/`. Click **Filter**, set **Period** to **Last 90 days** and **Compare** to **Prior period**, and click **Apply**.

**Read the period line.** It names *2026-09-05 to 2026-12-03* as the period and *2026-06-07 to 2026-09-04* as the prior period.

**Read the cards.** The four cards (see the screenshot in [The report page at a glance](/hr/functional/v2.4/report/open-a-report#the-report-page-at-a-glance)) read **Headcount 35**, **FTE (proxy) 31**, **Departments 5** and **Job positions 10**. Under each is *Prior* and the change. All four were unchanged on the demo workspace, so every change read 0 (0.0%). **FTE (proxy)** counts part-time staff and interns as part of a person, so it is lower than the headcount.

**Read the charts.** **Headcount by Department** shows Engineering, Sales, Design, People and Finance, each with a grey bar for the prior period. **By Employee Type** is a ring chart of Full-time, Intern, Part-time and Contractor.

**Open the detail table.** Scroll to **Detail data**. It is a table of **Dimension**, **Value** and **Count**, 23 rows long. It starts with the departments (Engineering 14, Sales 8, Design 5, People 5, Finance 3) and goes on with the job positions (Developer 13, Sales Executive 7, Designer 5 and so on) and the other splits.

![The detail table with its heading and one clickable row](media/report-workforce-detail.png)

1. The Detail data heading
2. The table
3. A row you can click

**Click a row.** Click the **Department: Finance** row. A window opens.

![The window Employees in Finance with three people](media/report-workforce-drilldown.png)

1. The window title
2. The row count
3. The list of employees
4. Close

It reads **Employees in Finance** and lists three rows: Ben Walsh (LW-0030, Accountant), Nicole Howard (LW-0029, Accountant) and Tom Becker (LW-0008, Finance Manager), each with badge id, department and job position. The count matches the Finance row. Close the window with **Close**.

## **Attendance Summary**

**What it answers:** how many days people were present, how often they were late and how much overtime was worked.

**Open it and set the period.** Type `/report/standard/attendance-summary/`. Set **Period** to **Last 90 days** and click **Apply**. The default, This month, was almost empty on 3 December.

**Read the cards, the chart and the table.**

![The Attendance Summary cards, department chart and table](media/report-attendance-summary.png)

1. Key metrics
2. The Attendance Records by Department chart
3. The department table

| Card | What it showed |
|---|---|
| Active headcount | 35 |
| Present employee-days | 1755 (each employee counted once for each day) |
| Late comes | 5 |
| OT hours | 1137 (the sum of overtime) |

The table repeats the figures by department: for example Engineering has 14 employees, 686 attendance records and 436.3 overtime hours, and Finance has 3 employees, 145 records and 96.5 hours. The records in the five rows add up to the 1755 on the card, and the overtime hours to about 1137. This report has no click-through to people.

## **Labor Cost Summary (Payroll)**

**What it answers:** what the company paid out in a period, and where.

**Open it and set the period.** Type `/report/standard/labor-cost-summary/`. You need *view payslip*. Set **Period** to **Last 90 days** and click **Apply**.

**Read the cards and the charts.**

![The Labor Cost Summary cards and its two charts](media/report-labor-cost.png)

1. Key metrics
2. The Labor Cost Trend chart
3. The Gross by Department chart

| Card | What it showed |
|---|---|
| Gross pay | 1050764.13 |
| Net pay | 737277.22 |
| Deductions | 313486.95 |
| Gross (employer cost proxy) | 1050764.13 (the gross stands in for employer cost until employer contributions are modelled) |

**Labor Cost Trend** plots gross and net by month. **Gross by Department** shows Engineering far ahead of Sales, Design, People and Finance. The detail table lists, for each department, **Gross**, **Deductions**, **Net** and the number of **Payslips** (Engineering: 476637 gross, 144761.14 deductions, 331875.89 net, 40 payslips).

**Good to know.** The amounts have no currency sign and no thousands separators, and the two charts use different number formats on their axes. That is how 2.4.0 shows them. The **Payslip Register**, the other payroll report with named rows, is confidential: treat its rows as for the payroll team only. We did not download this report.

## **Recruitment Funnel (Talent)**

**What it answers:** how many candidates are at each stage and where they came from.

**Open it and set the period.** Type `/report/standard/recruitment-funnel/`. You need *view recruitment*. Set **Period** to **All time** and click **Apply**. The recruitment data on the demo workspace is older than the default period, so This month would show almost nothing. The letterhead then reads *All time, Period: 2010-01-01 to 2026-12-03*.

**Read the cards, the charts and the table.**

![The Recruitment Funnel cards, stage chart, source ring and detail table](media/report-recruitment-funnel.png)

1. Key metrics
2. The Candidates by Stage chart
3. The Source Mix ring
4. The detail table

| Card | What it showed |
|---|---|
| Candidates | 47 |
| Hired | 5 |
| Hired / candidates | 10.6% (a snapshot, not a path through the stages) |
| Open requisitions | 3 |

**Candidates by Stage (snapshot)** counts the candidates now sitting at each stage: Rejected Candidates 17, Applied 7, Onsite 5, Technical interview 5, Screen 5, Hired 5 and Offer 3. They add up to the 47. **Source Mix** splits the candidates into Referral, Application Form and Inside Software, with nobody counted twice. The detail table lists each stage, its type and the count, 10 rows in all. The product code lets you click a row to see the candidates behind it; we did not try it.

**Good to know.** The description warns that the report is *not sequential conversion*. A candidate counts at the stage they are in today, so the 10.6% is Hired divided by Candidates, not a rate of moving from one stage to the next.
