# Forecast

Open Forecast from Sales to read each forecast type as a tab, with the period table inside the selected tab. Manage the types and the targets from Settings.

## Introduction

Forecast tracks target, closed revenue, commit, best case, and open pipeline for the fiscal year. Active forecast types appear as tabs on the Forecast page. The table for the selected type loads inside that tab. Forecast Types and Forecast Targets are configured under Settings.

## 1. Forecast

**Location:** **Sales → Forecast**.

The page header shows **Forecast**, an **All Users** selector, and a period range. **All Users** includes **My Forecast** and the other users you can view. The period range defaults to the fiscal year, for example Period 1 (Jan 2026) through Period 12 (Dec 2026). Choose a beginning period and an ending period to narrow the table. The filter and the table open on the **current fiscal quarter**. When no period is in progress, they show the whole year.

![Forecast page with forecast type tabs and the period table inside the selected tab](../assets/shots/forecast-1.png)

*Forecast, with one tab per forecast type and the period table inside the selected tab.*

### 1.1 Forecast type tabs

Each active forecast type is a tab. The tab title is the forecast type name, such as **Revenue Amount Forecast**, **Expected Revenue Forecast**, or **Quantity Forecast**. Selecting a tab loads that type's table. Under the tabs, the page states the measurement for the open tab, for example **Forecast Type: Deal Revenue Amount**.

**Chart Analysis** opens a chart of the figures in the current tab, using the same user and period range. It shows clustered columns for target against actual, lines for the trend over several periods, and, for a single period, a stacked bar against the target and a donut of the category share.

### 1.2 Table inside the tab

The table belongs to the selected tab. Its columns are:

**Period**: The fiscal period, with its start and end dates.

**Target**: The target set for that period. Revenue types show an amount. Quantity types show a deal count.

**Achievement**: Closed value against the target on one line, with a bar and the percentage achieved. The colour is red under 50%, amber from 50% to 99%, and green from 100%. A figure above target shows 100% and the Gap shows the amount over target. A row with no target shows a dash.

**Gap**: The difference between target and achievement, and that difference as a percentage.

**Closed**: Opportunities that are closed.

**Commit Forecast**: Opportunities in the commit forecast.

**Best Case**: Opportunities in the best case.

**Open Pipeline**: Opportunities still open in the pipeline.

The first row is **Total** for every period in the range. Each period below it can be expanded to show the period total, a row for each role, and a row for each team member. A role row can be opened to show the roles under it and the people in that role. Clicking a **Closed**, **Commit Forecast**, **Best Case**, or **Open Pipeline** value opens the opportunities that make up that figure. The same action is available on the total row, a period row, and a user row.

#### Group By layout

The table is laid out like a Group By view.

- Each period is a card whose header row holds the period totals. Under it, each role is a nested strip with its team totals and an “N in team” label. The help icon beside it shows the own and below-team target, and a warning shows when the role's target needs attention.
- A pill on a role strip shows or hides just that role's users. **Expand All** and **Collapse All** open or close every level. Roles of an open period start open.
- Amounts use the default currency from **Currency Management**: its code or symbol, position and rounding, and your number format. The table shows whole numbers, and the exact amount shows on hover. Trend tooltips, the deals popup totals and the Chart Analysis amounts use the same format.
- Trend arrows also show on role rows. The first period shown is compared with the period before it, even when that period is outside the filter.
- Clicking a figure on a role row opens the deals of everyone in that role and the roles below it. The **Best Case** tab of the deals popup lists only best case deals, and commit deals are listed under **Committed**.

## 2. Forecast Types

**Location:** **Settings → Forecast → Forecast Types**.

This page defines the categories that become the tabs on the Forecast page. The description on the page is *Define the categories used to group your sales forecasts.*

![Forecast Types settings list with name, type, active status, and actions](../assets/shots/forecast-2.png)

*Forecast Types.*

The list columns are **Forecast Type Name**, **Forecast Type**, **Is Active**, and **Actions**. Forecast Type is one of:

- **Deal Revenue Amount**
- **Deal Revenue Expected Amount**
- **Deal Quantity**

Use the search box to find a type. Each row has edit and delete actions.

### 2.1 Creating a forecast type

1. Click **New**.
2. Enter **Forecast Type Name**, choose **Forecast Type**, and add a **Description** if you need one.
3. Under **Filter Opportunities**, add the conditions that decide which opportunities count. Each condition has **Field**, **Operator**, **Value**, and **Logical Operator**. Click **+ Add More** for another condition.
4. Click **Save**.

Only an active forecast type appears as a tab on the Forecast page. If none are set, that page asks you to create one and offers **Go To Forecast Type**.

## 3. Forecast Targets

**Location:** **Settings → Forecast → Forecast Targets**.

This page sets the target amounts that the Forecast table reads. The description on the page is *Set sales targets for your team's forecasts.*

![Forecast Targets settings with forecast type and period filters](../assets/shots/forecast-3.png)

*Forecast Targets, filtered by forecast type and period.*

Two filters sit above the list:

- **Forecast Type** – one of the types defined on Forecast Types.
- **Forecast Period** – the fiscal period the targets belong to. The page opens on the current period when one is in progress.

The list shows the targets for that type and period. When none exist yet, the page says *Nothing to show yet. Please add your Forecast Targets.* Saved rows show the assigned user, role, and target, with edit and delete actions.

### 3.1 Setting a target

1. Click **Set Target**. **Forecast Period** and **Forecast Type** are already filled with the ones picked on the page behind it. Required fields are marked with a red star, and errors show under the field after you click **Save**.
2. **Set Target For** is one choice:
   - **User** sets a target for one or more users.
   - **Role** takes one total and divides it among the users in that role.
   - **Role Hierarchy** divides that total across the selected role and the roles under it. The total is split equally among the users of the lowest roles. A role above them shows the roles below it plus its own share, which starts at 0. Changing a role's figure gives that role its own share, and the button then reads **Reset Split**.
3. For a user target, fill the user, period, forecast type, and amount. Click **+ Add More** for another user.
4. For a role target, choose the role, the period, the forecast type, and the one total.
5. Click **Save**.

Which users you can set targets for follows the forecast target permissions. With only the view own permission you can set targets for users in the roles below yours, not for yourself.

::: warning Warning
A user, period, and forecast type can be saved together only once. A duplicate combination is rejected.
:::
