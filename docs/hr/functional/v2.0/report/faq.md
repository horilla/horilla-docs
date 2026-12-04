# **Frequently Asked Questions**

Short answers to questions that come up often about Reports.

## **I clicked a report and got a Print window, not the report. Where is the report?**
That is how 2.4.0 works. The catalog opens the Print window so you can preview and download. The full page, with filters, comparison and drill-down, has an address you type: `/report/standard/<address ending>/`, for example `/report/standard/turnover-attrition/`. See [Open a report on its own page](/hr/functional/v2.0/report/open-a-report).

## **Why can't I see the Reports menu?**
The menu needs at least one of the *view* permissions listed in [Where Reports is and who sees it](/hr/functional/v2.0/report#where-reports-is-and-who-sees-it). Ask your administrator.

## **Why does the catalog show fewer than 34 reports?**
Each report has its own permission, and a report you may not view is left out. A group with nothing in it is hidden. For example someone with only *view attendance* sees four reports.

## **Why can't I see the Audit tab?**
It needs *view employee* (or superuser).

## **The Download buttons are grey. Why?**
Three reasons: the preview has not finished loading (wait a moment or click **Generate / Refresh Preview**), you chose **Custom range** and a date is missing or the end is before the start, or you may view the report but do not have export access. In the last case the window says so.

## **How many rows does a download have?**
Excel and CSV stop at 5,000 rows. PDF stops at 500. Use Excel for a bigger extract.

## **What is the difference between the print window and the report page?**
The print window has only a period and gives you a file. It counts all employees, active and inactive. The report page has filters, comparison, charts and drill-down and starts with active employees only.

## **What does the time next to a report mean?**
When **you** last opened it. It is not shared. A dash means you have not opened it.

## **Why did the Turnover report ignore the period I chose?**
It always uses a fixed rolling six months, so that the rate can be compared from one run to the next. Its heading says so.

## **Why is a report empty?**
The default period is **This month**, and on a quiet month there may be no data. Choose **Last 90 days**, **Last year** or **All time**. Recruitment data is often older than a month.

## **Why do the numbers on Absenteeism Rate and Unscheduled Absence not match my roster?**
In 2.4.0 these two reports use one company calendar (Monday to Friday, holidays and company leave taken out). The source of 2 December 2026 changes them to follow each person's roster. See the note under [What is new in 2.4.0](/hr/functional/v2.0/report#what-is-new-in-2-4-0).

## **I tried "Export selected" and nothing came by email. Why?**
Horilla shows *queued* straight away without checking the answer. The file only arrives if your account has an email address, the company's outgoing email is set up and fewer than four exports are running. Check your account's email address first.

## **My schedule never arrived. Why?**
Check these, in order: the schedule is **Active** on the Schedule tab; at least one recipient has an email address; the company's outgoing email is configured; the hourly background job (`manage.py run_scheduler`) is running; and the schedule's owner still has view and export access. **Send now** from the schedule's detail window is a quick test.

## **How do I remove a saved view?**
Click the **×** beside its name in the left column and confirm. The reports in it are not affected.

## **Is there a limit on favorites?**
Yes, 10 reports.

## **Can I save a report with its filters?**
A saved view only groups reports. To save filters, open the report page, set the filters and use **Filter → Saved filters → Save as…**. It is kept for you, for that report.

## **In the Explorer, why do the Rows and Columns labels look backwards?**
They are swapped in 2.4.0: fields in the **Rows** box at the top become the columns across the table, and fields in the **Columns** list at the left become the rows. Ignore the labels and watch the table.

## **The Explorer shows a warning about 5,000 rows. What now?**
It only loaded the first 5,000 rows. Use **Filter** to narrow the data or use the standard report for that subject.

## **Where did the "Table Barchart" choice go?**
The 2.4.0 View As list has twelve choices and no Table Barchart. Older guides that list it were written for an earlier version.

## **Why do payroll amounts have no currency sign?**
In 2.4.0 the report pages show the amounts as plain numbers. The files you download are the better choice for presenting them.
