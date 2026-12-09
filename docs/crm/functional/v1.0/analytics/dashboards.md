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

A component needs a module, at least one condition, a grouping field for a chart (a second one for stacked, radar, heatmap and sankey charts) and the columns for a table. KPIs need neither a grouping nor columns. Required fields carry a red star, and the errors are listed in a summary with links to each field.

Components follow the permissions of the dashboard they sit on: adding, editing, moving or deleting a component needs the matching dashboard permission, or the own-record permission on your own dashboard. Folder lists show only the folders, dashboards and reports you may view.

### 1.6 Component Preview & Management

**Purpose:** preview and manage dashboard components.

- Components are previewed in real time.

![Real-time preview of a dashboard component](../assets/shots/dashboards-preview.png)

*Real-time component preview.*

- Components can be reordered.
- KPIs are reordered separately.
- The chosen order persists, saved per user and per dashboard.
- The layout can be reset, which reverts to the system default order.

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

![Default dashboard used as the home page](../assets/shots/dashboards-home.png)

*Default dashboard home page.*

- The home page tiles count only the records you may view. The system default home page shows Open Deals, Won Deals, Overdue Tasks, Meetings Today and New Leads, then the stage funnel, won revenue by month, deals closing soon, open tasks and tasks due this week.

![System default home page](../assets/shots/dashboards-home-default.png)

*System default home page.*

- The default home layout ordering is saved per user.
- The default home layout can be reset.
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
