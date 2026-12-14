# Export Data

Extract and download CRM data on demand, or schedule recurring exports that are emailed to you automatically.

## Introduction

Export Data sits under **Data Management** in Settings and lets users pull data out of the CRM modules and download it. Exports can be taken immediately, or automated so that they run on a recurring schedule.

- Available export formats: **Excel**, **CSV** and **PDF**.
- The feature works with the Base, Mail, Leads, Opportunities and Forecast areas of the system.

## Key Features and Functionalities

### 1. Export Data Overview

**Purpose:** give users a single interface for choosing which modules to export, in which format, and whether the export should be scheduled.

![Export Data page in Horilla CRM settings, with module and format selection](../assets/shots/export-module.png)

*The Export Data page.*

1. Go to **Settings → Data Management → Export Data**.
2. Select the module you want to export. One module or several may be selected at the same time.
3. Choose the export format.
4. **Select Module** and **Export Format** are required and are marked with a star. Each module's column list shows about six rows and then scrolls inside its box. The **Unselect All** button appears only when two or more modules are selected.
5. When a single module is selected, the file downloads directly in the chosen format.
6. When several modules are selected (for example Company and Department), the generated files are bundled together into a ZIP archive.

### 2. Scheduled Exports

**Purpose:** run exports automatically at a set interval and email the resulting file. The mail goes only to the user who created the schedule, at that user's email address. There is no separate recipient field. A schedule is skipped when that user no longer has permission to view exports. Custom fields defined for the module are included with the export. Scheduled exports are part of the **Mail** app, and the file is sent through the outgoing mail server you choose on the schedule.

![Schedule Export modal with frequency and date options](../assets/shots/export-schedule.png)

*The Schedule Export modal.*

1. On the Export Data page, select the modules and the format as usual.
2. Click **Schedule** to open the Schedule Export modal. The modules and format chosen on the main page are carried over automatically.
3. Complete the scheduling fields described below.
4. Click **Schedule** in the modal to submit the form.

#### Schedule Export fields

| Field | When it applies | Description |
| --- | --- | --- |
| Mail Server | Always – required | Dropdown of the active outgoing mail servers of your company, plus servers that belong to no company. The saved server is preselected, otherwise the company's primary server, otherwise the oldest one. A server of another company is refused. If no outgoing server exists, a popup tells you to add one in Mail Configuration first. |
| Frequency | Always – required | Radio buttons for  **Daily** ,  **Weekly** ,  **Monthly**  and  **Yearly** . Daily runs every day from the start date; Weekly runs once a week on a chosen day; Monthly runs once a month on a chosen date; Yearly runs once a year on a chosen date and month. Selecting a frequency shows or hides the related fields below. |
| Day of Week | Weekly – required | Dropdown listing Monday through Sunday. A help icon says the export runs every week on this day. |
| Day of Month | Monthly – required | Dropdown listing  `1`  to  `31` . A help icon says the export runs on this day every month and is skipped in months without it, for example the 31st in April. |
| Day of Month | Yearly – required | Dropdown listing  `1`  to  `31`  for the day within the chosen month. A help icon says the export is skipped in years without that date, for example 29 February. |
| Month | Yearly – required | Dropdown listing January through December. |
| Start Date | Always – required | Date picker. The date must be today or later; dates in the past are rejected. |
| End Date | Optional | Date picker. Left blank, the schedule runs indefinitely. If a date is given, it must fall after the Start Date. |
| Schedule button | Always | Submits the form. On success the modal closes and the new schedule is added to the Scheduled Exports list. On failure, inline errors appear beside the affected fields and the modal stays open. |

#### Viewing scheduled exports

Existing schedules are listed in a table that shows the details of each schedule together with its execution status.

- The list and detail show the **Mail Server** and the outcome of the last run, **Success** or **Failed**. A failed run shows its error text, such as an unreachable server, and the date of the last attempt. Before this release a failure was written only to the log.
- Schedules created before this release keep working. They were given the company's primary outgoing server (otherwise its oldest active one, otherwise a server with no company). If none existed, open the schedule and choose a server.

#### What a file contains

- Table columns that are calculated, such as **Status**, **Related To** and **Meeting Link**, are exported instead of dropped.
- A related record is exported by its name instead of its username.
- If a bulk export fails, a clear message is shown instead of an error page. Selecting a single record also works.
- The Schedule button works however many columns are selected.

![Scheduled exports list showing schedule details and execution status](../assets/shots/export-schedule-list.png)

*The Scheduled Exports list.*
