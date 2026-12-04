# **Project**

The Project module tracks projects, the tasks under them, and the hours people log against that work. It's found in the sidebar under **Project**, with four submenus: **Dashboard**, **Projects**, **Tasks**, and **Timesheet**.

Access is wider than a single permission check. The **Project** menu appears for anyone who holds a `project.*` permission, **or** manages any project, **or** manages any task, **or** is a member of any task. Each submenu then adds its own condition (see Permissions, in short), so someone who is only a task member sees Projects, Tasks and Timesheet but not the Dashboard.

::: info About these pages
Written for Horilla 2.4.0. The screenshots come from a demo company, "Lakeside Works Inc.", signed in as an HR administrator. Everything was checked against the 2.4.0 product code, and every Project screen has also been seen in the running demo, including the Import Project pop-up, the bulk-archive confirmation and the filter panels for Projects, Tasks and Timesheets. What an action does when you click it, such as creating, deleting, importing or archiving, is described from the product code.
:::

## **What is new in 2.4.0**

If you used an older version, these are the changes you will notice first.

- **A new dashboard.** The older Total / Active / Completed / Overdue project cards, the Project Pipeline and the Project Activity Trend are gone. There are now four task-and-deadline cards (**Today's Tasks**, **Nearing Deadline**, **Overdue Tasks**, **Projects Ending Soon**) and a **Project Timesheet** chart. **Top Contributors** and **Task Deadlines** remain. See [Project Dashboard](/hr/functional/v2.4/project/dashboard).
- **Archive and un-archive** for projects and tasks, with an archived filter.
- **Project import and export**, with an import template and an error file.
- **A Projects tab** on the employee profile, a **Company** field on projects, and a **card view** with a task-count badge.
- **A richer task board.** A project header with a Status dropdown, per-card Status dropdowns, a list view, quick-add tasks and a **Create Project Stage** form with an **End Stage** switch. See [Projects](/hr/functional/v2.4/project/projects).
- **A richer Tasks page.** Allocated hours, a **Timesheet Progress** bar, due chips, a Quick filter, grouping, and reporting managers now see their reports' tasks. See [Tasks](/hr/functional/v2.4/project/tasks).
- **Timesheet** has **My Timesheets** and **All Timesheets** tabs, a card view, a **Filter Timesheets** panel, bulk delete and a personal chart pop-up with Week / Month. Project is now marked required in the form. See [Timesheets](/hr/functional/v2.4/project/timesheets).

## **How the module is laid out**

1. A **project** has managers, dates, a status and a project file.
2. Each project has **stages** (a new project gets one, titled *Todo*) that form its task board.
3. **Tasks** sit in a stage, belong to a project, and have managers, members, dates and allocated hours. A task also has a **Status** that is separate from its stage.
4. **Timesheets** record the hours an employee spent on a task or project.
5. Logged hours are a self-contained project record. They do not feed Payroll or Attendance.

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Project Dashboard](/hr/functional/v2.4/project/dashboard) | **Project → Dashboard** | Today's tasks, deadlines, project hours and top contributors |
| [Projects](/hr/functional/v2.4/project/projects) | **Project → Projects** | The project list, and each project's task board |
| [Tasks](/hr/functional/v2.4/project/tasks) | **Project → Tasks** | Every task across projects |
| [Timesheets](/hr/functional/v2.4/project/timesheets) | **Project → Timesheet** | Hours logged against projects and tasks |

## **Who can do what**

- **Seeing the Project menu**: any `project.*` permission, or managing any project, managing any task, or belonging to any task.
- **Dashboard**: `project.view_project`, being a reporting manager, a project manager, or a task manager. A plain task member does not see it.
- **Projects**: `project.view_project`, or managing a project, managing a task, or belonging to a task.
- **Tasks**: `project.view_task`, or any of the same three roles.
- **Timesheet**: `project.view_timesheet`, or any of the same three roles.
- **Creating a project**: `project.add_project`. **Creating a task**: managing a project, or `project.add_task`.
- **Editing a project**: its managers, anyone who manages or belongs to one of its tasks, or `project.change_project`.
- **Deleting or archiving a project, or creating or deleting a stage**: that project's managers or a superuser. Holding `project.delete_project` alone is not enough.
- **Editing a task**: its task managers, its project's managers, `project.change_task`, or `project.change_project`. Task members can also move it between stages and statuses on the project board.
- **Deleting a task**: its task managers, its project's managers, or a superuser.
- **Seeing everything in Tasks**: `project.view_task`. Everyone else sees the tasks described above.
- **Logging time**: managing or belonging to the project or task, or holding `project.add_timesheet`, as described above.
- **Editing or deleting someone else's timesheet entry**: `project.change_timesheet` or `project.delete_timesheet`, the employee's reporting manager (edit), or the task or project manager (delete).
- **Being a reporting manager** of someone on a project grants no extra access of its own, except to the **Dashboard**.

Permissions are assigned in the Roles / Permissions settings, where this app is listed as **Project**.

## **Notes on the screenshots**

- The screenshots are 1440 pixels wide, except the Dashboard (1700) and the Tasks board (1840), which are wider so every panel and column shows.
- After the dashboard loads on a period with no timesheet entries, choosing **This Year** draws the chart but leaves the "No timesheet entries in this period" message above it. Reloading shows the chart alone. The screenshot was taken after a reload.
- On the Timesheet page only the open tab shows its count, and the other tab reads 0 until you switch to it. The card-view screenshot shows My Timesheets at 0 for that reason.
- The personal timesheet chart opens on the current week. The screenshot steps back to a week that has a bar.
