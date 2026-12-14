# Dashboard & Home

Visualise CRM metrics on customisable dashboards, organise them in folders, and shape a personalised home page with date filtering and export options.

## Introduction

The Dashboard & Home module is a dashboard and home page system for visualising CRM metrics. It provides customisable dashboards, a hierarchical way of organising them, personalised home pages, date filtering and export options.

## Key Features and Functionalities

### 1.1 Dashboard Management

**Purpose:** create, organise and manage multiple dashboards.

![Dashboard management screen listing dashboards](../assets/shots/dashboards-list.png)

*Dashboard management.*

- Create multiple dashboards.
- Give each dashboard a name and a description.
- Turn on **Is Default** to show a dashboard on your Home page. Only one dashboard can be the default, and turning it on for one turns it off for the current default. Turn it off to go back to the standard home page.
- Assign a dashboard owner, with view-only or edit permissions.
- Navigate from the list into a dashboard's detail view.

### 1.2 Folder Organization System

**Purpose:** give dashboards a hierarchical structure.

![Dashboard folder organisation](../assets/shots/dashboards-folders.png)

*Folder organisation.*

- Create multiple folders.
- Give each folder a name and a description.
- Nest folders inside one another, for example **Main Folder > Sales > Q1 Reports**.
- Open a folder detail view.
- Assign dashboards to folders.

### 1.3 Favorites Management

**Purpose:** reach frequently used dashboards and folders quickly.

![Favourite dashboards and folders](../assets/shots/dashboards-favourites.png)

*Favourites management.*

- Mark any dashboard or folder as a favourite.
- Favourites are available for quick access in the sidebar.
- Star icons act as visual favourite indicators.
- Clicking the star, or the **Is Default** switch, updates only that row, so the list does not reload.

### 1.4 Dashboard Detail View & Interaction

**Purpose:** work interactively with a dashboard and its components.

![Dashboard detail view with components](../assets/shots/dashboards-detail.png)

*Dashboard detail view.*

- The dashboard is displayed interactively.

1. **Add Components** button.
2. Reorder components by drag and drop.
3. Component-specific actions:
   - Export chart components as PNG or PDF.
   - Export table components as CSV, Excel or PDF.
   - Update components.
   - Delete components.
   - Copy a component to another dashboard.

### 1.5 Dashboard Components & Widgets

**Purpose:** offer a range of component types for visualising data.

![Dashboard component and widget configuration](../assets/shots/dashboards-components.png)

*Dashboard components and widgets.*

#### Available component types

- Charts — bar, line, pie and others.
- Table Data.
- KPI Widgets.

#### Component configuration fields

- **Component Name**
- **Description** (optional): shown in small grey text under the component title on the dashboard and on the Home page. KPIs do not offer it.
- **Module Selection**
- **Component Type**
- **Metric Field Selection:** Count, Sum, Average, Min, Max
- **Grouping Field (X-Axis)**
- **Secondary Grouping**
- **Y-Axis Metric**
- **Table Columns**
- **KPI Icon**
- **Condition-Based Filtering**
- **Row Limit** and **Sort By** for tables and charts
- **Divide By** for column, bar, line and area charts
- **Target Field** for the target chart types

A component needs a module, a grouping field for a chart (a second one for stacked, radar, heatmap and sankey charts) and the columns for a table. KPIs need neither a grouping nor columns. Required fields carry a red star, and the errors are listed in a summary with links to each field.

Components follow the permissions of the dashboard they sit on: adding, editing, moving or deleting a component needs the matching dashboard permission, or the own-record permission on your own dashboard. Folder lists show only the folders, dashboards and reports you may view.

#### Conditions

- Conditions are optional. Without any, a component counts every record you can see.
- Each condition after the first has **AND** or **OR**, which says how it joins the conditions before it, from left to right, like the filter rows of a list.
- Date conditions can use relative dates (Today, Yesterday, This Week, Month and Year, and the fiscal period, quarter and year), **Between**, or a date window that needs no value: Next 7 Days, Next 30 Days, Last 7 Days, Last 30 Days, Last 6 Months, In the Past and Up to Next 7 Days.
- A user field can be set to **Current User** (for example, Owner is Current User), so whoever opens the dashboard sees their own records.
- The **Not Equals** operator is available on most field types.

#### Grouping, limits and funnels

- A date can be grouped by week, month, quarter or year, oldest first, with every period in between listed. A number can be grouped into five equal ranges. A chart can also group by a field of a related record.
- Each bar or slice opens the list for its period or range.
- **Row Limit** shows only the first rows of a table in its order. On a chart it keeps the Top N groups with the highest value, biggest first. A table's grouping field is now **Sort By**, and each plain column can be sorted both ways.
- A funnel on a stage field counts every record that reached each stage, like the Deals by Stage chart on the home page.
- **Divide By** divides each group's value by the same group in another chart on the dashboard, to show a ratio.
- Tables can show number fields (amount, revenue) as columns.
- Review jobs, bookings and forecast targets can be the module of a component. Records that wait for an approval or review are left out, as in the lists.

#### Target charts

Four chart types draw a value against a target: **Gauge**, **Clustered Column** (target and value per owner), **Multi Line** (a running total against a target that rises evenly) and **Stacked Target**.

- Opportunity components use the forecast target of the current period, so you can leave the Target Field empty.
- Any module can use them by choosing a **Target Field**: a metric of the same records, such as the sum of Budget Cost for Actual Cost. A module with no targets of its own must set one, otherwise saving shows “Pick a target field: this module has no targets of its own”. The Target Field is shown only for these four chart types.

### 1.6 Component Preview & Management

**Purpose:** preview and manage dashboard components.

- Components are previewed in real time.

![Real-time preview of a dashboard component](../assets/shots/dashboards-preview.png)

*Real-time component preview.*

- Components can be reordered.
- KPIs are reordered separately.
- The chosen order persists, saved per user and per dashboard.
- The layout can be reset, which reverts to the default order of that dashboard.

![Reordering dashboard components](../assets/shots/dashboards-reorder.png)

*Component reordering and layout reset.*

### 1.7 Navigation & Folder Hierarchy

**Purpose:** make moving through the dashboard structure intuitive.

![Dashboard navigation and folder hierarchy](../assets/shots/dashboards-nav.png)

*Navigation and folder hierarchy.*

- Breadcrumb navigation.
- Sidebar navigation for **All Dashboards**, **All Folders** and **Favorites** (both folders and dashboards).
- A hierarchical folder view.
- Quick navigation actions.

### 1.8 Report & Chart View Integration

#### Add Report as Component

- Saved reports that include a chart can be added as a dashboard component from the Reports detail view.
- The chart type, grouping and secondary grouping are mapped across automatically.

#### Add Chart View as Component

- Every CRM module includes a Chart View that can be pinned to a dashboard.
- The module and grouping configuration are saved at the moment of pinning, and the chart then renders live data.

### 1.9 Home Page Configuration

**Purpose:** provide personalised home page experiences.

- A default dashboard can act as the home page.

#### Admin, Manager and My dashboards

The system default home page is three dashboards, one for each kind of user, with a switch next to the date range filter.

- **Admin** is for a user who can view all records of a model the home page reports on, or a superuser. It shows the whole company.
- **Manager** is for a user who can only view their own records but has subordinates. It shows their team.
- **My** is for everyone and shows only the records you own. An admin can switch between Admin and My, a manager between Manager and My, and anyone else only has My.
- The dashboard you opened last is remembered, and dropped if you lose access to it.
- Opening a dashboard you may not see shows an error message and falls back to your own.
- Records waiting for approval or review are not counted on any dashboard.
- The Get Started setup card shows only on the Admin dashboard.

![Default dashboard used as the home page](../assets/shots/dashboards-home.png)

*Default dashboard home page.*

- The home page tiles count only the records you may view. The Admin and Manager dashboards show Open Deals, Won Deals, Overdue Tasks, Meetings Today and New Leads, then the stage funnel, won revenue by month, deals closing soon, open tasks and tasks due this week, with an Owner column on the task and deal tables.
- **My Dashboard** lists, in order: Open Deals, Won Deals, Overdue Tasks, Tasks Today and New Leads; then the Pending Approvals, Pending Reviews and Upcoming Bookings tables; Target Progress; Today's Meetings, Tasks Due and Deals Closing; Open Tasks by Priority; and a **My Win / Loss** donut that shows the deals you closed, won against lost, with your won rate. Each bar and slice opens the matching records.
- **Pending Approvals** lists approvals waiting for your decision, and **Pending Reviews** the review jobs assigned to you, with the same Respond and Review actions as My Jobs. **Upcoming Bookings** lists your pending and confirmed bookings from now on, soonest first. These tables are left out when empty.
- The forecast charts follow the Forecast Type of the period's targets: **Target Progress** (a gauge of closed revenue against the target, the company's on Admin and Manager and your own on My), **Target vs Achieved** (each owner's target and what they closed, up to 10 owners), **Cumulative Achievement vs Target** and **Forecast Coverage** (Closed Won, Commit and Best Case against the target). They are left out when the period has no target.
- Tasks Today counts every task due today. Commit Deals and Best Case Deals no longer filter by stage. A card link opens the records the card counted, and one broken component no longer takes the page down.

![System default home page](../assets/shots/dashboards-home-default.png)

*System default home page.*

- The layout is saved per user and per dashboard, by component, so adding or removing a component does not move your cards. Cards move inside their group (the KPI cards, or the charts and tables), not out of it.
- Reset removes only the layout of the dashboard being shown. Layouts saved before this release were saved by position and start again from the default.
- The home page loads dynamically.
- Configuration is user-specific.
- Date range filtering:
  - Presets: **Created Today**, **Created Yesterday**, **Created This Week** and **Created This Month**.
  - A custom date range selected with a date picker.
  - **All Time**.
  - The chosen range applies across the whole dashboard.

## Benefits

- Centralised business intelligence.
- Flexible organisation.
- A personalised experience.
- Real-time data visualisation.
- 14 chart types.
- Scalable dashboard management.
- Enhanced productivity.
- Advanced analytics: aggregation, secondary grouping and multi-condition filtering.
- Report integration.
- A user-friendly interface.
- Data export to PNG, PDF, CSV and Excel.
- Collaborative dashboard sharing.
