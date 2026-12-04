# **Print and Download**

Clicking a report in the catalog opens a **Print** window. This page explains how to use it and what a download contains.

Click any report in the catalog and the **Print** window opens. It is the quickest way to get a report as a file. It has a period, a live preview of the PDF and two download buttons.

![The print window for Workforce Composition with the preview of the PDF](media/report-print-window.png)

1. The period box
2. The preview
3. Generate / Refresh Preview
4. Download Excel
5. Download PDF

*The period was changed to Last 90 days.*

## **Use the print window**

1. Open **Reports → Standard Reports** and click a report. A window titled **Print** and the report's name opens. The preview is made as soon as the window opens, for **This month**.
2. Open **Select period** and choose another period if you need one. The preview refreshes by itself a moment after any change. The choices are the same as on the report page: **Custom range**, **This month**, **Last month**, **Last 30 days**, **Last 90 days**, **Last year** (the whole previous calendar year) and **All time**.
3. Read the preview. It shows the company letterhead, who made the file and when, the report id and the number of rows, a one-line highlight, the filters that were applied, the key metrics and the detail table.
4. Click **Download Excel** or **Download PDF**. The buttons are grey while a preview is loading and whenever the settings no longer match the preview. **Generate / Refresh Preview** loads it again by hand.

**This window has only one setting: the period.** The people it counts are *all* employees, active and inactive, which can differ from the report page, where **Employment status** starts on Active. If you need a filter such as one department, open the report on its own page (see [Open a report on its own page](/hr/functional/v2.0/report/open-a-report)).

## **Custom range**

Choose **Custom range** and two date boxes appear. Both must be filled in, and the end date cannot be before the start date. Until then Horilla shows a red message and keeps the download buttons grey.

![The print window with Custom range chosen and the message about missing dates](media/report-print-custom-dates.png)

1. The period box
2. The start date
3. The end date
4. The red message about missing dates

## **What you get**

- **Excel** gives up to 5,000 rows. **CSV** is also up to 5,000 rows and is available from the report page (see [The Actions menu](/hr/functional/v2.0/report/open-a-report#the-actions-menu)).
- **PDF** shows the first 500 rows. The window reminds you: *PDF shows the first 500 rows. Use Excel for a fuller extract.*
- Each file carries the company letterhead, the applied filters, the key metrics and the table.
- The preview does not count as a download. The real download does, and it appears in the [Audit tab](/hr/functional/v2.0/report/audit-and-schedule) with its format.
- If you may view a report but not download it, the window shows only *You can view this report but do not have export permission.*

We opened the window, changed the period and read the preview. We did **not** click **Download Excel** or **Download PDF** (the demo workspace is shared and a download is written to the audit log), so what the downloaded files contain beyond the preview comes from the product code.
