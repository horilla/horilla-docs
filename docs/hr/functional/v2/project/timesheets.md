# **Timesheets**

**Timesheets** records who spent how much time on which date, against a project and usually one of its tasks.

**Project → Timesheet** records **who** spent **how much time** (`HH:MM`) on **which date**, against a project and, usually, one of its tasks. It has up to two tabs, each with a count badge:

- **My Timesheets**: your own entries. Visible to everyone who can open the Timesheet menu.
- **All Timesheets**: shown to users with `project.view_timesheet`, and to anyone who manages a project or a task, or belongs to a task. With `project.view_timesheet` you see every entry. Without it you see your own entries, entries on tasks you manage, and entries on projects you manage.

Each tab has a search box (employee, project, and task on All Timesheets, project and task on My Timesheets), **Filter**, **Actions**, and **Create**. Entries show as a **list**, as **cards** (each with the employee, date, project, task, and time spent, a coloured stripe for its status, and a menu with **Edit** and **Delete**), or as a **graph** (see below), and the list has the two status buttons (**In progress** and **Completed**) and a **Quick filter** dropdown for dates. **Filter** opens a **Filter Timesheets** panel from the right, with a "Find a filter" box, the fields **Project**, **Task**, **Employee**, **Status**, and **Date** under *Timesheet*, **Start Date From** and **End Date Till** under *Advanced*, and a *Group By* section, with **Clear all** and **Apply** at the bottom. **Group by** offers employee, project, date, status, reporting manager, department, job position, employee type, and company. The list columns are Employee, Project, Task, Date, Hours Spent, Status, and Description. **Actions** holds a bulk **Delete**.

![Timesheet in card view](media/timesheets-cards.png)

*The Timesheet as cards, with My Timesheets and All Timesheets tabs above.*

![Filter Timesheets panel](media/timesheets-filter.png)

*The Filter Timesheets panel.*

## **Logging time**

The **Create Timesheet** form asks for a **Project**, a **Task**, an **Employee**, a **Date** (today by default), **Hours Spent** (`00:00` by default, in `HH:MM`), a **Status** (In Progress by default), and a **Description**, with **Save** and **Save And Add Another** buttons. Everything except Description is marked required, and Description is required too when saving (see below).

![Create Timesheet form](media/timesheet-create.png)

*Logging time.*

- **Status is just In Progress or Completed.** There is no approval step, and nobody signs off on an entry. The status is whatever the person logging the time set it to.
- The pickers narrow as you go. The **Project** list holds the projects you manage or belong to through a task, or every project if you hold `project.add_timesheet`. Picking a project loads its tasks that you can log against. Picking a task loads who the entry can be for: a project manager can log for themselves, the task's managers, and its members, a task manager for themselves and the task's members, and everyone else only for themselves.
- **Eligibility is checked again on save.** Logging against a task needs the employee to be that task's manager or member, or a manager of its project. Logging against a project without a task needs the employee to manage the project, or manage or belong to one of its tasks.
- **Description is required**, even though the form does not mark it with a star. An entry with an empty description is rejected.
- **A date in the future is rejected.**
- Managers of a project can also create a new task from this form.

## **Editing and deleting**

- You can edit an entry if you hold `project.change_timesheet`, it is your own, or its employee reports to you. **Edit** opens an **Update Timesheet** form with the same fields, filled in, and only a **Save** button.
- You can delete an entry if you hold `project.delete_timesheet`, it is your own, or you manage its task or its project.
- A row's edit and delete buttons are enabled for the employee's own entries, for the task's and project's managers, and for holders of `project.change_timesheet` or `project.delete_timesheet`, and are greyed out otherwise. A reporting manager who is none of these is allowed to edit, but the row button shows greyed out.
- Clicking an entry opens a **Details** pop-up. Its header shows the employee (with a link to their profile) and the project, then the task, date, hours, status, and description. It has previous and next arrows, and **Edit**, **Delete**, and, for users with `project.view_timesheet`, **View Timesheet Chart** buttons.

![Timesheet entry details pop-up](media/timesheet-details.png)

*An entry's details.*

## **The graph**

The **graph** icon in the toolbar opens a pop-up titled "Personal Timesheet of" and your name: a bar chart of your logged hours per project per day, with a **Week** / **Month** dropdown and **Previous** and **Next** buttons. A legend names each project by colour. The **View Timesheet Chart** button on an entry opens the same chart for that entry's employee.

![Personal timesheet chart](media/timesheet-graph.png)

*The personal timesheet chart.*

**This is a self-contained project-tracking record.** Hours logged here do not feed Payroll or Attendance in any way. If you expect logged project hours to become billable or payable hours elsewhere, that connection does not exist in this build.
