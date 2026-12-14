# Reports

Generate, organise and analyse CRM data with pivot tables, charts, configurable columns, filters, grouping and aggregate functions.

## Introduction

The Reports module is used to generate, organise and analyse data from across the CRM. Reports combine pivot tables and charts with configurable columns, filters, grouping and aggregate functions.

## Key Features and Functionalities

### 1. Report List View

**Purpose:** view, manage and organise every report across the CRM modules.

- All reports appear together in a consolidated list.
- Mark reports as **Favorites** for quick access. Favourites are personal: a star only changes your own list, and the Favorites list shows only what you starred.
- Delete reports that are no longer needed.

![Report list view in Horilla CRM](../assets/shots/reports-list.png)

*Report list view.*

### 2. Folder Organization

**Purpose:** give reports a structured arrangement so they are easy to find.

- Create several folders to group related reports, for example Leads Reports or Opportunity Reports.
- Rename folders, or delete them when they are no longer needed.
- Move folders into other parent folders to build a deeper structure.
- Mark folders as **Favorites** for quick access from the sidebar.

![Report folders in Horilla CRM](../assets/shots/reports-folders.png)

*Reports organised into folders.*

### 3. Favorites Management

**Purpose:** reach frequently used reports and folders quickly.

- Mark any report or folder as a favourite with the **star icon**. Anyone who can view a report or folder can star it, and the star is highlighted only on the rows you starred. Everyone starts with an empty Favorites list after this release.
- Favourited items are collected in the **Favorites** section of the sidebar.

![Favorites section listing starred reports and folders](../assets/shots/reports-favourites.png)

*Favourite reports and folders in the sidebar.*

### 4. Default Reports

**Purpose:** load the pre-built reports supplied by the installed CRM modules.

1. Click **Load Default Reports** to open a modal listing the default reports available across the installed modules.
2. Select the reports you want and click **Create** to generate them.

Default reports arrive pre-configured with the relevant columns, groupings and filters.

- The dialog groups the reports by folder. A folder list with counts is on the left, and the folder's reports are on the right as cards that show their chart type.
- A search box finds a report, and **Select All** and a selected counter help with long lists.
- Reports you have already added are not offered again.
- The set is curated: 33 default reports, including the trend reports Pipeline Trend, Pipeline by Stage Over Time and Forecast vs Target Trend, and default reports for activities.

![Load Default Reports modal](../assets/shots/reports-defaults.png)

*Loading default reports.*

### 5. Creating a Report

**Purpose:** build new custom reports from any CRM module.

1. Click the **New Report** button.
2. Fill in **Name**, **Module**, **Folder** and **Columns**.
3. Save the report.

![New report creation form](../assets/shots/reports-create.png)

*Creating a new report.*

### 6. Report Detail View

**Purpose:** provide detailed insight and interactive exploration of the data.

#### Detail Table

- Shows record-level data using the selected columns.
- Each column supports aggregate functions: **Sum**, **Count**, **Average**, **Min** and **Max**.

![Report detail table with record-level data](../assets/shots/reports-table.png)

*Detail table.*

#### Pivot Table

- Summarises the data by grouping rows and columns and showing aggregated values.
- Clicking a pivot value filters the detail table down to the related records.

![Report pivot table with grouped rows and columns](../assets/shots/reports-pivot.png)

*Pivot table.*

#### Report Chart

- Visualises the data as a Pie, Bar, Line or other chart type.
- The chart type and the axis field are configurable from the detail view.
- **Funnel** charts group by a stage field and count how many records reached each stage.
- A second measure can be charted next to the first, as a clustered column or a multi line chart.
- **Show Largest Groups** (Top N) keeps only the largest groups of the first row grouping in the chart, the pivot and the detail table, with a note when groups are left out. Change it from the report panel.
- The chart updates dynamically as filters and groupings change.
- An interactive legend breaks the data down by category.
- The total record count is displayed.
- The chart can be exported as PNG or PDF.

![Report chart with legend and record count](../assets/shots/reports-chart.png)

*Report chart.*

### 7. Report Edit View

**Purpose:** change a report's configuration after it has been created.

![Report edit view with configuration tabs](../assets/shots/reports-edit.png)

*Report edit view.*

The edit view is split into three tabs:

**Columns**: Add, remove or reorder the detail table columns, and switch the aggregate function on or off for each column.

**Grouping**: Add or remove the pivot row and column grouping fields, up to a maximum of three.

**Filter**: Define conditions from a field, an operator and a value, combined with AND/OR logic.

- **Is Me** matches records where a user field is the logged-in user.
- Date operators cover this and last week, month, quarter and year, and the next 30 days.
- **Not Equals** is available for number, date, choice, foreign key and other fields.

The filter row pages need the view report or view own report permission. A user without it sees the permission denied page inside the filter panel.

Changes can then be saved or discarded. The discard button has its own icon, and the reload button is labelled **Refresh**.

### 8. Report Types and Historical Trends

**Purpose:** report on more than the current state of the data.

- New report types: Forecast, Opportunity Contact Roles, Campaign Members and Contact Account Relationships, with their related fields.
- **Historical** report types, such as *Opportunity (Historical)* and *Forecast (Historical)*, read values stored by a daily job, one row per record per month. A foreign key shows the name it had at the time, and rows older than 24 months are thinned to one a month. Use them for trends, such as how the pipeline grew over a year.
- A historical report has no data on the day it is installed. The history builds up each day, and demo data generates twelve months of opportunity history.

### 9. Report Actions & Export

**Purpose:** share and manage reports outside the CRM.

![Report actions menu](../assets/shots/reports-actions.png)

*Report actions.*

**Delete**: Remove outdated or unnecessary reports.

**Favorite**: Mark important reports so they are reachable quickly from the sidebar. The star changes in place, without reloading the page, and is yours alone.

**Move Report**: Transfer a report to a different folder.

**Move Folder**: Transfer a folder to a different parent folder.

**Edit Report Name**: Rename a report.

::: tip Note
Although this section is titled "Report Actions & Export", the source page lists no export action here. The only export described is the chart export to PNG or PDF, under Report Chart.
:::
