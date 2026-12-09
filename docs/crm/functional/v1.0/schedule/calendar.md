# Calendar

A unified, time-based view for managing every CRM activity.

## Introduction

The Calendar module provides a unified, time-based view for managing CRM activities.

## Key Features and Functionalities

### 1.1 Calendar Views

**Purpose:** offer flexible time-based perspectives on the schedule.

**Month View**: A monthly grid of activities.

**Week View**: Detailed weekly scheduling.

**Day View**: Focus on a single day.

**Year View**: A yearly overview of how activities are distributed.

![Calendar month view](../assets/shots/calendar-1.png)

*Month view.*

The sidebar can filter by **team members** and by **status**. In Team view, unavailability is shown for the members who remain after the filter. **Color by Type / Status** switches how events are coloured. An event popup can **Open Related Record**. All-day activities span whole days. An unavailability block can end earlier today; a date before today is still refused.

![Calendar week view](../assets/shots/calendar-n-week.png)

*Week view.*

![Calendar day view](../assets/shots/calendar-n-day.png)

*Day view.*

![Calendar year view](../assets/shots/calendar-n-year.png)

*Year view.*

Move around the calendar with the **Today**, **Previous** and **Next** controls.

![Calendar navigation controls](../assets/shots/calendar-n-page.png)

*Calendar navigation.*

### 1.2 Activities and Activity Preference

**Purpose:** present activities on an interactive, colour-coded calendar.

- The supported activity types are **Task**, **Event**, **Meeting** and **Unavailability**.
- Activities are placed on the calendar at their start and end times.
- Colours are configurable per user and per activity type.
- The visible activity types can be filtered, so each user chooses which types to display.

![Colour-coded activities and the activity type menu](../assets/shots/calendar-preferences.png)

*Activities and activity preferences.*

### 1.3 Creating a New Activity

**Purpose:** schedule CRM activities.

- Activities can be added directly from the calendar.
- Once saved, an activity appears immediately in the selected view.

![Creating a new activity from the calendar](../assets/shots/calendar-create-menu.png)

*Creating a new activity.*

![Activity creation form](../assets/shots/calendar-create-form.png)

*Activity creation form.*

### 1.4 Activity Detail View

**Purpose:** give both quick and full access to an activity's information.

#### Short detail popup

- Opens when an activity is clicked on the calendar.
- Shows **Subject**, **Description**, **Assigned User**, **Dates** and **Status**.
- Quick actions: **Edit**, **Delete**, **Mark Complete** and **Info**.

#### Full detail view

- Opened from the **Info** action.
- Shows all fields, which can be edited inline.
- A **History** tab records status changes and reassignments.
- Progress is tracked, for example from Pending to Completed.

![Activity detail popup on the calendar](../assets/shots/calendar-activity-detail.png)

*Activity detail view.*

### 1.5 Unavailability Management

**Purpose:** block out time so scheduling conflicts are avoided.

- Mark unavailability for whole dates or for specific time slots.
- Unavailability is shown as its own activity type.
- Notes can record the reason for the unavailability.
- Any user can mark themselves unavailable, and change or delete their own block, without a calendar permission. Nobody can change another user's block, and unavailability cannot be added to a day that is over. In the Team view, managers also see the blocks of their subordinates, view only.
- The calendar titles, the time axis and the event times follow your own date and time format.

![Mark Unavailability form on the calendar](../assets/shots/calendar-unavailability.png)

*Unavailability management.*

### 1.6 Custom Calendars

**Purpose:** overlay the calendar with records from any CRM module.

- Custom calendars are created with the **+** button beside **My Calendars** in the right sidebar.
- Records from the modules you are permitted to see appear as colour-coded events.
- Each custom calendar has its own visibility checkbox.

![Custom calendars listed in the right sidebar](../assets/shots/calendar-n-page.png)

*Custom calendars.*

#### Creating a Custom Calendar

- Click the **+** button to open the Create Custom Calendar modal.
- Complete the fields:
  - **Calendar Name**
  - **Color**
  - **Module**
  - **Start Date Field**
  - **End Date Field** (optional)
  - **Display Name Field**
  - **Conditions** (optional)
- Click **Save**. The calendar appears in the sidebar and renders its events immediately.

![Create Custom Calendar modal](../assets/shots/calendar-custom.png)

*Creating a custom calendar.*

#### Custom Calendar Event Detail View

- Clicking an event opens a popup showing its title, **Start Date** and **End Date**.
- The **Info** button opens the full view of the linked record, where one is available.

![Custom calendar event detail popup](../assets/shots/calendar-n-page.png)

*Custom calendar event detail.*

#### Managing Custom Calendars

The sidebar dropdown for each custom calendar offers these actions:

**Display This Only**: Show only this calendar.

**Color**: Change the display colour; the change applies immediately.

**Update**: Edit the calendar, with its existing settings pre-filled.

**Delete**: Remove the calendar permanently, after a confirmation.

**Visibility checkbox**: Show or hide the calendar's events; the preference is saved automatically for each user.

![Custom calendar management dropdown](../assets/shots/calendar-n-page.png)

*Managing custom calendars.*

## Benefits

- Centralised scheduling of CRM activities.
- Visual clarity through the different views and colour coding.
- Productivity gains from acting on activities directly in the calendar.
- Conflict prevention through unavailability tracking.
- Stronger 360-degree engagement tracking, because activities are linked to records.
- Custom calendars give date-driven views of any module.
