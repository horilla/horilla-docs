# Activities

Track, schedule and manage the calls, meetings, tasks and events that make up your interactions with accounts and contacts.

## Introduction

The Activities module is used to track, schedule and manage interactions with accounts and contacts — calls, meetings, tasks and events — with each activity linked to the related CRM record.

## Key Features and Functionalities

### 2.1 Activities Overview

**Purpose:** provide a consolidated list view for tracking activities and keeping them up to date.

![Activities list view in Horilla CRM](../assets/shots/activities-list.png)

*Activities list view.*

- Open the module from **Activities** in the sidebar.
- Search and filter by subject, type or related record.
- The list view shows **Subject**, **Description**, **Activity Type**, **Source**, **Related To** and **Status**.
- Select rows in bulk to edit, delete or export them.

### 2.2 Kanban View

**Purpose:** show activities visually, grouped by status.

![Activities Kanban view grouped by status](../assets/shots/activities-kanban.png)

*Kanban view.*

- Columns represent statuses such as Pending and Completed.
- Drag and drop a card to update its status.
- Each card shows **Subject**, **Type**, **Source** and **Related Record**.
- The view makes it easier to monitor progress.
- The Kanban settings can be customised.

### 2.3 Chart View

**Purpose:** see activities as charts, one tab per type.

- Choose **Chart** next to List and Kanban in the layout switcher.
- The tabs are **Tasks**, **Meetings**, **Calls** and **Events**. Each chart counts only activities of its own type, grouped by the field you pick.
- The chart controls work independently in each tab.

On the Kanban and list tabs, each tab offers only the fields of its own type, and the Kanban card fields are chosen per tab through **Kanban Card Fields**. The meeting card shows the host. Saving an activity edited from a card closes the window and refreshes the tab. Exports include display columns such as Status, Related To and Meeting Link.

### 1.3 Creating a New Activity

**Purpose:** add new activities.

![New activity creation form](../assets/shots/activities-n-single.png)

*Creating a new activity.*

- Click the **New** button on the Activities page.
- Complete the core fields:
  - **Activity Type** — Task, Event, Call, Meeting and similar.
  - **Subject**, **Description**, **Title**
  - **Source**
  - **Related Record** — Account, Contact, Opportunity and similar.
  - **Status** — Pending or Completed.
  - **Start Date**, **End Date**, **Location**, **Assigned To**
- Save to register the activity; it then appears in both the List and Kanban views.

- A task requires a **Title**.
- On a meeting, **Location** is optional. **Meeting Provider** is shown only when **Online Meeting** is on, so it never appears together with Location. Switching **All Day** on or off keeps the values you already entered, and with All Day on you select only the date or dates. In the lists, an all-day meeting shows its real start and end dates in your date format.
- Changing the status shows "Status changed from &lt;old> to &lt;new>." and refreshes only that status cell, without reloading the list.

::: tip Note
The source page numbers this section "1.3", out of sequence with the surrounding 2.x sections.
:::

### 2.4 Activity Detailed Information

**Purpose:** give a full view of an activity, with tracking and editing.

![Activity detail view with tabs](../assets/shots/activities-n-detail.png)

*Activity detail view.*

**Details Tab**: Shows all the activity's fields, each of which can be edited inline.

**History Tab**: Logs the changes made, including subject changes, status transitions such as Pending to Completed, and reassignments.

**Status Tracking**: A progress bar shows where the activity stands, and the status can be updated from the detail view.
