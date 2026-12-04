# **Open and Filter a Report**

The full report page has the filters, the comparison, the charts and the click-through to people. It has no link in the catalog, so this page starts with how to reach it.

The report page has the filters, the comparison, the charts, the detail table and the drill-down. It is a different page from the print window, and the catalog does not link to it. You open it by its address: type this after your Horilla web address and press Enter.

```
/report/standard/<address ending>/
```

For example `/report/standard/turnover-attrition/` opens Turnover (All Exits) and `/report/standard/workforce-composition/` opens Workforce Composition. The address endings are in [The 34 reports](/hr/functional/v2.4/report/report-list). The Hire vs Turnover chart on the main dashboard also links to the Turnover report. If your administrator wants a menu link, a bookmark works well. The page's breadcrumb shows the address ending, for example *turnover-attrition*.

::: warning Careful
We found no button in the catalog that leads to this page. If you cannot find it, that is how 2.4.0 is built. Use the address.
:::

## **The report page at a glance**

Every report page has the same parts. This is Workforce Composition with the period **Last 90 days** and **Compare: Prior period** switched on.

![A report page with the title, Filter, Actions, period line, key metrics and charts](media/report-workforce-composition.png)

1. The Filter button
2. The period line
3. The Key metrics cards
4. The Headcount by Department chart
5. The By Employee Type chart

*Grey bars and the Prior lines show the earlier period.*

From top to bottom:

- **The title** and, on the right, **Filter** and **Actions**.
- **The letterhead.** The company's name and address, the report's description, its category and a line that spells out the dates in use. With a comparison, the line also names the prior period.
- **Key metrics.** A row of cards. With a comparison, each card shows *Prior: 35* and the change.
- **Charts.** One to three charts. Hover over a bar for the exact value.
- **Detail data.** The table behind the figures, with the number of rows at its right. On the reports that support it, a row can be clicked.

If a report looks empty, the period is probably too short. Choose **Last 90 days**, **Last year** or **All time**.

## **Filter**

Click **Filter**. The panel opens under the button.

![The Filter panel with saved filters, period, compare, employment status, More filters and Apply](media/report-filter-panel.png)

1. Saved filters
2. Period
3. Compare
4. Employment status
5. More filters
6. Reset and Apply
7. The chips that show what is applied

| Control | What it does |
|---|---|
| **Saved filters** | Your own saved sets of filters for this report. **Load** applies the chosen set, **Delete** removes it and **Save as…** saves the current choices under a name. |
| **Period** | **Custom range**, **This month**, **Last month**, **Last 30 days**, **Last 90 days**, **Last year** or **All time**. *This month* runs from the 1st to today. *Last 30 days* and *Last 90 days* include today. *Last year* is the whole previous calendar year. Custom range adds **From** and **To** boxes. |
| **Compare** | **No comparison**, **Prior period** (the same length of time just before) or **Prior year** (the same dates a year earlier). |
| **Employment status** | **Active**, **Inactive** or **All**. It starts on Active. |
| **More filters** | Extra choices, described below. |
| **Reset** and **Apply** | **Apply** reloads the report with your choices. **Reset** puts the filters back to their start. |

Below the buttons, **chips** list what is applied, for example *Period preset: This month*. The report only changes when you click **Apply**.

We used the period, compare and employment status boxes and **Apply** on the demo workspace. We opened **Saved filters** but did not use **Load**, **Delete** or **Save as…**, so how they behave comes from the product code. A saved filter is private to you and belongs to one report.

## **More filters**

**More filters** opens a second block. The choices depend on the report, because each report only offers filters that make sense for its data.

![The Filter panel with More filters open](media/report-filter-more.png)

1. The extra filters
2. Hide filters
3. Reset and Apply

*This is the Turnover report; the choices are Department, Job position, Job role, Employee type, Work type, Shift, Company, Location, Gender and Reporting manager.*

| Reports | Extra filters |
|---|---|
| Workforce reports and Span of Control | Department, Job position, Job role, Employee type, Work type, Shift, Company, Location, Gender, Reporting manager |
| Attendance reports | Department, Job position, Work type, Shift, Company, Gender |
| Leave reports | Department, Job position, Company, Gender and Leave type (Leave Planning also has Leave status) |
| Payroll reports | Department, Job position, Employee type, Company, Gender, Payslip status |
| Recruitment reports | Department, Job position, Company, Gender, Recruitment, Source, Offer letter status |
| Onboarding Progress | Company, Recruitment |
| Objective & KR Health | Department, Company, Gender, Reporting manager |
| Compliance reports | Department, Company (Audit Activity: Company only) |

This table was read from the product code. We opened **More filters** on the Turnover report only.

## **Compare with an earlier period**

Choose **Prior period** or **Prior year** in **Compare** and click **Apply**. Every card then shows the earlier value and the change, and the charts add a grey series for the earlier period. The letterhead line names the dates of the earlier period, for example *Prior period: 2026-06-07 to 2026-09-04* when the period is the 90 days to 3 December. You can see this on the Workforce Composition screenshot above and in its [walkthrough](/hr/functional/v2.4/report/walkthroughs#workforce-composition).

## **Click to see the people**

On nine reports, a number is not the end of the road: you can click it and see who is behind it. These are Workforce Composition, Turnover (All Exits), Joiners & Leavers, Exit Analysis, New-Hire 90-Day Attrition, Overtime Analysis, Open Leave Balance (Days), Payslip Register and Recruitment Funnel.

- On most of them, click a row of the **Detail data** table (or a bar in a chart). A window opens with the people or records behind it, such as *Employees in Finance*, with a **Close** button.
- On Turnover (All Exits), the panel opens at the bottom of the page instead. See the [Turnover walkthrough](/hr/functional/v2.4/report/walkthroughs#turnover-all-exits).

We tried the window on Workforce Composition and the panel on Turnover. The other seven were not clicked; they are listed from the product code.

## **The Actions menu**

**Actions** is the second button at the top right of the page.

![The Actions menu with Favorited, Schedule, Open in Explorer and three export choices](media/report-actions-menu.png)

1. The Actions button
2. Its menu

| Choice | What it does |
|---|---|
| **Favorite** / **Favorited** | Stars or unstars the report. The star shows in the catalog and in **My favorites**. |
| **Schedule** | Opens the schedule form for this report (needs permission to schedule). |
| **Open in Explorer** | Opens the matching explorer, for example Employee for the workforce reports. Not every report has one. |
| **Export CSV**, **Export PDF**, **Export Excel** | Download the report with the filters on the page. Only shown to people who may download. |

We opened the menu and closed it. We did not use any of the choices.
