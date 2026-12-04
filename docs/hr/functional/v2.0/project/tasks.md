# **Tasks**

**Tasks** lists the tasks of every project you can see, as a board by status or as a list.

**Project → Tasks** is the list of tasks across every project. It opens as a **card** board with one column per **Status** (To Do, In Progress, Completed, Expired), each with a count badge and a collapse arrow, with a **list** view alongside.

![Tasks board with one column per status](media/tasks-board.png)

*The Tasks page opens as a board with one column per Status.*

You see every task if you hold `project.view_task`. Otherwise you see the tasks you manage or belong to, the tasks of projects you manage, and the tasks your direct reports manage or belong to, along with the tasks of projects your reports manage.

## **Two fields, not one**

A task carries **two separate progress fields that do not sync**:

- **Stage** is the column the task sits in on its own project's board.
- **Status** (To Do, In Progress, Completed, Expired) is what this page's columns are grouped and dragged by.

Moving a task on this page changes its **Status** only, and moving it on its project's board changes its **Stage** only. A task can easily be "Completed" in stage while still sitting in "To Do" status, or the other way round. If a report or filter looks wrong, check which of the two it reads.

The two boards also guard moves differently. The project board refuses to move a task whose end date has passed. **Dragging a card to a new status on this page has no such guard** and no permission check beyond being able to see the card, so anyone who can see a task can move it.

## **The task page**

The toolbar has a search box, **Filter**, a card / list switch, **Actions**, and **Create**.

- **Filter** opens a **Filter Tasks** panel from the right, with a "Find a filter" box. Under *Task* it has **Project**, **Project Stage**, **Task Managers**, and **Task Members**. Under *Advanced* it has **Status**, **Active** (the archived toggle), **End Date From**, and **End Date Till**, and there is a *Group By* section, with **Clear all** and **Apply** at the bottom. An **Open** option (To Do and In Progress only) and a period range also exist but are only set by links, such as the Dashboard cards. A **Quick filter** dropdown above the board filters by end date.
- **Group by** offers Project, Stage, and Status.
- **Create** is shown to anyone who manages a project, and to users with `project.add_task`.
- **Actions**, for users with `project.view_task`, holds **Archive**, **Un-Archive**, and **Delete** for the selected rows. These bulk actions check nothing of their own beyond that menu being available.
- Each card shows the task's title, project, stage, its members as small photos ("Unassigned" when there are none), its managers, a menu, and a **due chip** with the end date and how far away it is: "Overdue by 111 days" in red, "Due today", "Due tomorrow" and anything within the next 2 days in amber, and grey for later dates such as "Due in 31 days". Completed tasks show the date only. Expired tasks still show how overdue they are.
- The list opens grouped by **Status**, with an **Add level** link to nest more groups, **Save** to keep the grouping, **Expand All** and **Collapse All**, and a **Select** button showing how many tasks can be picked. Four status buttons (**To Do**, **In progress**, **Completed**, **Expired**) filter by status, and the **Quick filter** dropdown filters by end date.
- The list columns are Title, Project, Project Stage, Task Managers, Task Members, End Date, Status, Description, and Actions. A row's buttons are **Archive**, **Edit**, and **Delete**, and clicking the row opens the task's detail pop-up.

## **A task**

The **Create Task** form asks for a **Title**, **Project**, and **Project Stage** (all required), **Task Managers**, **Task Members**, a **Status** (To Do by default), a **Start Date** and **End Date** (both start filled with today's date), **Allocated Hours** (`00:00` by default), a **Task File**, and a required **Description**. It has **Save** and **Save And Add Another** buttons. Titles must be unique within a project. When a project is chosen in the form, the stage list and the manager and member pickers update to that project's stages and company. **Edit** opens an **Update Task** form with the same fields, filled in, and only a **Save** button.

![Create Task form over the Tasks list](media/task-create.png)

*Creating a task from the Tasks page, with the list view behind it.*

- A task's end date must fall inside its project's start and end dates, but only when the project itself has an end date. A project with no end date puts no limit on its tasks' dates.
- Like projects, **a task whose end date has passed becomes Expired when it is saved**, not automatically as time passes.
- The detail pop-up shows the project, stage, managers, members, status, end date, allocated hours, a **Timesheet Progress** bar (hours logged against the task compared with its allocated hours, turning red at 100%), the file, and the description. The bar only appears when the task has allocated hours. The pop-up's buttons are **Time sheet** (for users with `project.view_timesheet`), **Archive**, **Edit**, and **Delete**, with previous and next arrows to move between tasks.

![Task Details pop-up](media/task-details.png)

*A task's details, with previous and next arrows to move between tasks.*

## **Who can do what to a task**

- **Task Managers** can edit the task and delete it. On the Tasks page form, a task manager who is not also a project manager cannot change its project, stage, or the manager list.
- **Task Members** can update the task's stage and status on the project board, but cannot delete it.
- A **Project Manager** can do all of this to every task under their project, whether or not they are listed on the task.
- Users with `project.add_task` can create tasks in any project, and users with `project.change_task` can edit any task.
- Deleting a single task needs a task manager, a project manager, or a superuser.
