# **Reports**

The **Reports** menu has two tools. **Standard Reports** is a catalog of 34 ready-made reports, each with key figures, charts and a table. **Explorer** is a pivot tool where you drag fields around to build your own table or chart. Use a standard report when one already answers your question, and the Explorer when you need to slice a module's data your own way.

::: info About these pages
Written for Horilla 2.4.0. The screenshots come from a demo company, "Lakeside Works Inc.", with 35 employees. We signed in as the administrator and walked through the pages. We did not download any file, send any email or save anything, because the demo is shared. Where something was read from the product code and not run, the text says so. Where something only exists in the source of 2 December 2026, it is labelled **After 2.4.0** and has no screenshot. The demo holds ordinary sample data, so we widened the period (Last 90 days or All time) where the default period was empty.
:::

## **What is new in 2.4.0**

If you used an older version, these are the changes you will notice first.

- **A click on a report opens a print window.** In the catalog, clicking a report no longer opens the report page. It opens a window where you choose the period, preview the report and download it as Excel or PDF. See [Print and download](/hr/functional/v2.4/report/print-and-download).
- **Dates are checked.** A custom range needs both dates, and the end date cannot be before the start date. The download buttons stay grey until the preview has loaded.
- **A new catalog.** Reports are listed in groups, with tick boxes, a star and a bell on every row, a Sort menu, a Recent menu, saved views and a bar for working on several reports at once. You can switch to a grid. See [The report catalog](/hr/functional/v2.4/report/standard-reports).
- **Turnover (All Exits) has its own layout.** It shows five cards, a Hires vs exits chart, an Exits by department list and a Month by month table. Click a card, a column or a department and the people behind the number open below. See the [Turnover walkthrough](/hr/functional/v2.4/report/walkthroughs#turnover-all-exits).
- **A Schedule tab for your own schedules.** Each schedule can be edited, sent now, paused or deleted, and it can be sent as Excel or as PDF. See [The Schedule tab](/hr/functional/v2.4/report/audit-and-schedule).
- **Reports you may not see are left out.** A group with no report you may see is not shown at all. See [Where Reports is and who sees it](/hr/functional/v2.4/report#where-reports-is-and-who-sees-it).
- **The Audit tab filter works.** The tab lists views, exports and scheduled sends and can be filtered by action, report and user. See [The Audit tab](/hr/functional/v2.4/report/audit-and-schedule).
- **A new table style** on the report tables.
- **Explorer dates follow your first day of the week.** The relative date choices (this week, last week) start the week on the day set in the server settings (read from the product code; we did not run it).

::: info After 2.4.0: expected days follow the roster
In 2.4.0, **Absenteeism Rate** and **Unscheduled Absence** work out the days people were expected at work from one company calendar: Monday to Friday, with holidays and company leave taken out. The source of 2 December 2026 changes this. Each person's own roster is used instead: employees with a shift count the days their roster says are working days, and employees without a shift still use Monday to Friday. A person whose roster gives them Saturday and Sunday off is no longer counted as absent on those days. This was read from the source of 2 December 2026; it is not run and has no screenshot. The demo workspace still uses the 2.4.0 rule.
:::

## **Where Reports is and who sees it**

**Reports** sits at the bottom of the sidebar, below Tickets. Open it and you get two pages:

- **Standard Reports** (the catalog with its Browse, Audit and Schedule tabs)
- **Explorer** (the pivot tool)

The **Reports** menu is shown to superusers and to anyone who holds at least one of these permissions: *view employee*, *view attendance*, *view leave request*, *view payslip*, *view recruitment*, *view objective* or *view asset*. A plain employee with none of them has no Reports menu at all (read from the product code; we did not run it).

Seeing the menu is not the same as seeing every report. Each report has its own permission. The catalog lists only the reports the signed-in person may view, and a group (such as Payroll) with no visible report is left out.

| Reports | Permission needed |
|---|---|
| The nine Workforce reports | *View employee* |
| Attendance Summary, Absenteeism Rate, Overtime Analysis, Unscheduled Absence | *View attendance* |
| Leave Planning, Open Leave Balance | *View leave request* |
| Labor Cost Summary, Cost Composition, Payroll Headcount Cost, Payslip Register | *View payslip* |
| Payroll Readiness | *View payslip* or *view contract* |
| Loan & Advance Ledger | *View payslip* or *view loan account* |
| Reimbursement Register | *View payslip* or *view reimbursement* |
| The seven recruitment reports (Recruitment Funnel, Time to Hire / Fill, Offer & Acceptance, Onboarding Progress, Pipeline Aging, Source Quality, Quality of Hire) | *View recruitment* |
| Objective & KR Health | *View objective* |
| Audit Activity | *View employee* or *view audit tag* |
| Document Expiry Aging | *View employee* or *view document* |
| Contracts & Document Expiry | *View employee*, *view document* or *view contract* |
| Asset Register | *View asset* or *view employee* |

A superuser sees all 34. This table was read from the product code. On the demo workspace we only signed in as the administrator, so we saw all 34 reports and did not test the smaller lists that other roles would get.

Three more things decide what you get:

- **The company.** Report numbers follow the company chosen in the top bar. The letterhead on a report and on a download shows that company's name and address.
- **Export access.** Downloading needs more than viewing. The company's **Default Export Access** setting must be on, or the person needs the export permission for the data behind the report (for example *export employee* for the Workforce reports). Superusers can always download (read from the product code; we did not run it).
- **The access matrix (optional).** An administrator can add rules in the Django admin site under **Report Access**. A rule names a report or a whole category (or all reports), optionally a group or a permission, and switches **Can view**, **Can export** and **Can subscribe** on or off. When a rule applies to a person, the rule decides. When no rule applies, the permissions in the table above decide. Superusers are never blocked (read from the product code; we did not run it).

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Standard Reports](/hr/functional/v2.4/report/standard-reports) | **Reports → Standard Reports** | The catalog: tabs, search, sort, recent, saved views, the bar for several reports and the schedule bell |
| [The 34 Reports](/hr/functional/v2.4/report/report-list) | **Reports → Standard Reports** | Every report with its address ending, what it shows and its key figures |
| [Print and Download](/hr/functional/v2.4/report/print-and-download) | **Reports → Standard Reports → click a report** | The print window: period, live preview, Excel and PDF |
| [Open and Filter a Report](/hr/functional/v2.4/report/open-a-report) | **/report/standard/ and the report's address ending** | The full report page: filters, comparison, charts, click-through and the Actions menu |
| [Report Walkthroughs](/hr/functional/v2.4/report/walkthroughs) | **The report's address ending** | Five reports from start to finish, with real numbers |
| [Audit and Schedule](/hr/functional/v2.4/report/audit-and-schedule) | **Reports → Standard Reports → Audit or Schedule** | The log of report activity and your scheduled reports |
| [Explorer](/hr/functional/v2.4/report/explorer) | **Reports → Explorer** | Pivot tables and charts built from a module's data, templates and limits |
| [Frequently Asked Questions](/hr/functional/v2.4/report/faq) | | Short answers to common questions about Reports |

## **Who can do what**

| Action | Needs |
|---|---|
| See the **Reports** menu | Superuser, or one of *view employee*, *view attendance*, *view leave request*, *view payslip*, *view recruitment*, *view objective*, *view asset* |
| Open a standard report | The report's own permission (see [Where Reports is and who sees it](/hr/functional/v2.4/report#where-reports-is-and-who-sees-it)); the access matrix can change this |
| Use the print window and preview | The same as opening the report; downloading from it also needs export access |
| Download a report (Excel, PDF, CSV) | View access, plus **Default Export Access** on for the company or the module's export permission; the access matrix **Can export** can switch it off |
| Star a report, save a view, save a filter | Anyone who can view the report. These are private to each person. |
| Schedule a report | View access, and the access matrix **Can subscribe** if a rule applies. When the schedule runs, its owner needs view and export access. |
| Edit, send now, pause or delete a schedule | Only the person who created it |
| See the **Audit** tab | Superuser or *view employee*; it lists everyone's activity |
| Open the Explorer | One of the module permissions above. Each module card needs its own. |
| Export an Explorer table | Export access for that module's data |
| Save an Explorer template | Anyone who can open the explorer. It is private to that person. |
| Remove or overwrite a ready-made template | Nobody |
| Change the access matrix | An administrator, in the Django admin site under **Report Access** |

There is no permission for "Reports" as such. What a person sees is the sum of the permissions for each module.
