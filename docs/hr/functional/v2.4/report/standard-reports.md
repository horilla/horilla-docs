# **Standard Reports**

**Standard Reports** is the catalog of 34 ready-made reports. This page explains the catalog itself: how to find a report, group reports into saved views and work on several at once.

Open **Reports → Standard Reports**. The page is the catalog of reports.

## **The page at a glance**

![The Standard Reports catalog with its tabs, search, sort and saved views](media/report-catalog-overview.png)

1. The tabs
2. The search box
3. The list and grid buttons
4. Sort
5. Recent
6. The category list
7. Saved views
8. The list of reports

*The number on each tab is a count: 34 reports, the size of the audit log, and the number of your own schedules.*

From top to bottom:

- **The tabs.** **Browse** is the catalog (34 reports). **Audit** is the log of report activity and only appears for people who may see it. **Schedule** lists your own scheduled reports. Horilla remembers the last tab you used in your browser.
- **The tools row.** Search, the list and grid buttons, **Sort** and **Recent**.
- **Categories.** The five groups with the number of reports in each: Workforce (9), Time & Leave (6), Payroll (7), Talent (8) and Compliance (4). Click a name to jump to that group.
- **Saved views.** **My favorites** and your own saved views, plus **+ Save view**.
- **The list.** One row per report with a tick box, the name, a one-line description, the time you last opened it, a star and a bell.

**What the row shows.** The small text on the right is **when you last opened that report**. It is yours only, not the company's. A dash means you have not opened it. The **star** marks the report as a favorite. The **bell** opens the schedule form for that report (see [Schedule a report from its row](/hr/functional/v2.4/report/standard-reports#schedule-a-report-from-its-row)). A click anywhere else on the row opens the [print window](/hr/functional/v2.4/report/print-and-download).

::: warning Careful
The catalog never opens the full report page. Clicking a row, a name in the Recent menu or a report in a saved view always opens the print window. The full page exists, and it has the filters, charts and drill-down, but you reach it by its address. See [Open a report on its own page](/hr/functional/v2.4/report/open-a-report).
:::

## **Find a report**

Type in the search box and the list narrows as you type. Horilla looks in both the name and the description, so searching for *leave* finds the two leave reports and every report whose description mentions leave. Clear the box to see everything again. If nothing matches, the page says *No reports match your search.*

![The catalog filtered by the word leave](media/report-catalog-search.png)

1. The search box
2. The reports that match

*The word typed was leave.*

**Sort** orders the list. It has four choices: **Domain order** (the default, grouped by category), **Name (A-Z)**, **Name (Z-A)** and **Most recently run**.

![The Sort menu open with its four choices](media/report-catalog-sort.png)

1. The Sort button
2. Its menu

**Recent** lists the reports you opened last, newest first, up to eight. Hover over the button to open it. Clicking a name opens the print window for that report. If you have not opened any report yet it says *No recent reports yet.*

![The Recent menu open with five reports](media/report-catalog-recent.png)

1. The Recent button
2. Its menu

*The five names are the reports we had opened a few minutes before.*

## **List or grid**

The two buttons next to the search box switch between a **list** and a **grid** of cards. Horilla remembers your choice in your browser. In the grid the tick box and the star and bell buttons are on the card, and the tick box only shows when you move the mouse over the card or tick it.

![The catalog in grid view with one card marked](media/report-catalog-grid.png)

1. The Grid button
2. One report card
3. The star and bell buttons
4. The time you last opened the report

## **Saved views**

A **saved view** is your own named group of reports, for example "Board pack Q4". It does not store filters or periods, only which reports belong together. Click a view in the left column and the list shows only those reports. Click it again to show all reports. The demo workspace had three views: *Board pack Q4*, *Compliance review* and *Time and leave watch*.

![The catalog showing only the reports in the Board pack Q4 view](media/report-catalog-saved-view.png)

1. The saved view Board pack Q4
2. The reports in it

**My favorites** is a ready-made view of every report you have starred. You can star up to 10 reports. When you try for an eleventh, Horilla says *Pin limit reached (10). Unpin a report first.* (read from the product code; we did not run it).

To make a view, tick the reports you want, click **+ Save view**, type a name and click **Save**. To add reports to a view you already have, tick them and use **Add to view…** in the bar that appears (see below). To remove a view, click the **×** beside its name and confirm. Removing a view does not remove any report. The three views on the demo workspace belong to the shared demo, so we did not create or delete one. We only opened the dialog and cancelled it, so the steps in this paragraph were read from the product code.

![The Save view dialog with the name box](media/report-save-view-dialog.png)

1. The view name box
2. Save
3. Cancel

## **Work on several reports at once**

Tick two or more reports and a pink bar appears above the list. It says how many reports are selected and offers three buttons.

![The bar that appears when two reports are ticked](media/report-catalog-bulk-bar.png)

1. The tick box of the first report
2. The tick box of the third report
3. The bar with Export selected, Schedule selected and Add to view

- **Export selected** queues an Excel file of each ticked report with the standard settings (This month, active employees) and emails it to the address on your own account. Horilla shows *report(s) queued, check your email shortly* at once. It does not wait for an answer, so if nothing arrives, check that your account has an email address and that the company's outgoing mail is set up. Up to four exports run at the same time (read from the product code; we did not run it).
- **Schedule selected** opens a form where you choose recipients, how often and the day, and creates one schedule for each ticked report. Reports you may not schedule are skipped, and the message says how many (read from the product code; we did not run it).
- **Add to view…** puts the ticked reports into a saved view, either one you already have or a new one (read from the product code; we did not run it).

We only ticked boxes and unticked them. We did not use any of the three buttons.

## **Schedule a report from its row**

The bell on a report's row opens the **schedule form** for that report. This is the quickest way to get a report emailed to people on a regular basis. The same form opens from the **Create** button on the Schedule tab (see [The Schedule tab](/hr/functional/v2.4/report/audit-and-schedule)).

![The schedule form opened from the bell on the Headcount Bridge row](media/report-schedule-form.png)

1. The report
2. The name
3. The frequency
4. The weekday
5. The attachment
6. The recipients
7. Save

*The form was opened and closed without saving.*

| Field | What to enter |
|---|---|
| **Report** | Fixed to the report you came from. It cannot be changed after the schedule exists. |
| **Name** | A title for the schedule. It also becomes the subject of the email, in the form *[Horilla] your name*. |
| **Frequency** | **Daily**, **Weekly** or **Monthly**. |
| **Weekday** or **Date** | Shown for Weekly (Monday to Sunday) or Monthly (1 to 31). The first email goes out on the next such day. |
| **Attachment** | **Excel** or **PDF**. |
| **Recipients** | One or more employees. At least one is required. The email goes to each person's address on the employee record. |

**Save** creates the schedule. **Save And Add Another** creates it and keeps the form open. Nothing is sent when you save: sending is done by the background job described in [The Schedule tab](/hr/functional/v2.4/report/audit-and-schedule).

## **What Horilla remembers for you**

| What | Where it is kept | Who sees it |
|---|---|---|
| Favorites (stars), up to 10 | Your account | Only you |
| Saved views | Your account | Only you |
| Saved filters on a report page | Your account, per report | Only you |
| Explorer templates you save | Your account, per explorer | Only you (see [The Explorer](/hr/functional/v2.4/report/explorer)) |
| List or grid choice, last tab | Your browser | Only that browser |
| The time next to each report | Your report history | Only you |
