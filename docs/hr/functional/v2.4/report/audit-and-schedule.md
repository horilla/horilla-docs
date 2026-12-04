# **Audit and Schedule**

The two other tabs of the catalog: **Audit**, a log of who opened or downloaded which report, and **Schedule**, your own reports sent by email.

## **The Audit tab**

The **Audit** tab is a read-only log of report activity: who opened or downloaded which report, and when. It shows up on the catalog only for superusers and people with *view employee*.

![The Audit tab with its search box, Filter button and list](media/report-audit-tab.png)

1. The Audit tab
2. The search box
3. The Filter button
4. The list

The list has these columns:

| Column | What it shows |
|---|---|
| **Report** | The name of the report |
| **Action** | **View**, **Export** or **Subscription** |
| **Employee** | Who did it, with the badge id |
| **Format** | PDF, Excel or CSV for exports and scheduled sends. Empty for views. |
| **When** | The date and time |
| **Company** | The company that was selected |

Newest entries come first, and a pager at the top moves between pages. The number on the tab is the total count of entries for everyone, not only yours. It grows all the time: it read 42 when we first opened the page and over 80 by the end, almost all of it our own views.

- **View** is logged each time a report page loads its numbers or the print window loads a preview. That means one person looking at one report can leave several entries, one for every time the period or the filters changed.
- **Export** is logged for each real download. The preview inside the print window is not an export.
- **Subscription** is logged when a scheduled report is sent (read from the product code; we did not run it).

The first page on the demo workspace is full of our own views from the day. Entries from other people, for example PDF exports by Sofia Rossi, sit further down the list.

### **Search and filter**

The search box looks for a word in the list as you type. **Filter** opens three boxes.

![The Audit filter with Action, Report slug, User and Apply](media/report-audit-filter.png)

1. Action
2. Report slug
3. User
4. Apply

- **Action** chooses View, Export or Subscription.
- **Report slug** is the address ending of the report, such as `turnover-attrition`.
- **User** is a username or an email address.

After **Apply**, the Filter button shows how many filters are on and a chip names them. We chose **Action: Export** and the list changed to the downloads only.

![The Audit tab filtered to Export entries](media/report-audit-exports.png)

1. The Filter button with one filter on
2. The list of exports

*Each row names the person, the format and the time.*

The list is read-only. You cannot delete or edit an entry from here.

## **The Schedule tab**

The **Schedule** tab lists the reports **you** have scheduled. It is self-service and personal: you only see schedules you created, and no one else's. Each schedule is emailed to its recipients as an Excel or a PDF file at the frequency you chose.

![The Schedule tab with the list of six schedules](media/report-schedule-tab.png)

1. The Schedule tab
2. The search box
3. The Create button
4. The Active and Paused buttons
5. The list of schedules

The list has these columns: **Schedule** (the name), **Report**, **Frequency**, **Recipients**, **Status** (Active or Paused), **Last sent** and **Actions**. The demo workspace had six schedules, for example *Weekly headcount for leadership* (Workforce Composition, weekly) and *Payroll register after payroll* (Payslip Register, monthly), two of them Paused.

The four small buttons in **Actions** are **Edit**, **Send now** (green), **Pause or Activate** and **Delete** (red). The **Active** and **Paused** buttons above the table filter the list by status.

### **Look at one schedule**

Click a row to see its details.

![The detail window of a schedule with Edit, Send now, Pause/Activate and Delete](media/report-schedule-detail.png)

1. The schedule name
2. The details
3. The four buttons

The window shows the **Report**, **Frequency**, **Attachment**, **Recipients**, **Status**, **Last sent** and **Created**. The two arrows beside the name move to the previous and next schedule. The four buttons at the bottom do the following (read from the product code; we did not click any of them on the shared workspace):

- **Edit** opens the form. The report cannot be changed, but everything else can.
- **Send now** builds the report and emails it to the recipients straight away. It counts as a Subscription in the audit log.
- **Pause/Activate** switches the schedule off or on. A paused schedule is kept and sends nothing.
- **Delete** removes the schedule.

### **Create a schedule**

Click **Create** (or the bell on a row in the catalog). The form is the one described in [Schedule a report from its row](/hr/functional/v2.4/report/standard-reports#schedule-a-report-from-its-row), but here **Report** is a drop-down list of the reports you may schedule.

![The schedule form opened from the Create button, with a report drop-down](media/report-schedule-create.png)

1. The report drop-down
2. The name
3. The frequency
4. The weekday
5. The attachment
6. The recipients
7. Save

*The form was opened and closed without saving.*

### **How and when schedules are sent**

Saving a schedule does not send anything. Sending is done by a background job that runs once an hour (it is started with `manage.py run_scheduler`; ask your administrator to confirm that it is running). We read these rules from the product code and did not run them:

- **Daily:** a report goes out at the first hourly check after you save it, and then roughly every 23 hours or more.
- **Weekly:** it goes out on the weekday you chose, at about the time of day you created it. If you create it on the chosen weekday, the first one goes out on the same day.
- **Monthly:** it goes out on the date you chose (a 31 becomes the last day of a shorter month).
- The form has no period choice. Each time, the report is run with the standard settings, so for most reports it covers **This month** up to the day it is sent. Turnover (All Exits) always covers its rolling six months.
- The schedule's owner must **still** have permission to view and download that report when it runs. If not, nothing is sent.
- The company's outgoing email must be configured, and at least one recipient must have an email address on the employee record.
- The email subject is *[Horilla]* followed by the schedule name, and the file is attached.

If a schedule never arrives, see the [FAQ](/hr/functional/v2.4/report/faq).
