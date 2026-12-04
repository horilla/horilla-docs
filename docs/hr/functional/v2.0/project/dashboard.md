# **Project Dashboard**

The **Project Dashboard** shows what needs attention now, plus charts for task status, active projects, timesheet hours and contributors.

**Project → Dashboard** is visible to anyone holding `project.view_project`, a reporting manager, a project manager, or a task manager. The title shows today's date, with a refresh indicator under it ("Just now", then "1m ago" and so on). At the top right are period buttons (**Today**, **This Week**, **Last Week**, **This Month**, **Last Month**, **This Year**), a From / To date picker, and a **Customize** button. **Customize** opens a panel where you choose which chart cards are shown and in what order, and the choice is saved in your browser only. The page opens on the current month.

![Project Dashboard with four cards, charts and panels](media/project-dashboard.png)

*The Project Dashboard.*

## **KPI cards**

These four cards are always measured from today. The period picker does not change them, so they always answer "what needs attention right now". Each card opens the matching Tasks or Projects list when clicked.

- **Today's Tasks**: open tasks (To Do or In Progress) whose end date is today.
- **Nearing Deadline**: open tasks ending within the next 14 days.
- **Overdue Tasks**: open tasks whose end date has passed.
- **Projects Ending Soon**: In Progress projects ending within the next 14 days.

Tasks already marked **Expired** are left out of all three task cards, so the number on a card always matches the list it opens.

## **Charts and panels**

Each card's subtitle repeats the period, for example "This Month · November 2026", and an empty chart says what is missing ("No in-progress projects in this period").

- **Task Status**: a donut of active tasks by status (To Do, In Progress, Completed, Expired), with the total in the middle. Completed and Expired start switched off in the legend, so the chart opens on what still needs work. Clicking a slice opens the Tasks list for that status.
- **Top Active Projects**: In Progress projects ranked by how many tasks they hold (the top eight), with each project's end date. Clicking one opens that project's task list.
- **Project Timesheet**: hours logged per project, as stacked bars. A range of up to about two months shows one bar per day, and a longer range shows one per month. Only the six projects with the most hours get their own colour, and the rest are folded into **Other**.
- **Top Contributors**: employees ranked by how many tasks they are a member of that are Completed and have an end date inside the selected period. It shows the top ten, with a count badge for the total.
- **Task Deadlines**: tasks due in the next 14 days, and tasks already overdue, that are not Completed. It has a count badge, and each row shows the task, its project and end date, and an **Overdue** tag where it applies. Unlike the **Overdue Tasks** card, it also lists tasks already marked Expired, so its count can be higher than that card's.

Things worth knowing:

- **Task Status** and **Top Active Projects** include a task or project when its start-to-end dates overlap the selected period. A missing end date counts as still open, and a missing start date as already started.
- **Project Timesheet** and **Top Contributors** use the dates of the logged entry and the task end date, respectively. Neither depends on the overlap rule.
- Archived tasks and projects are left out.
- **The dashboard is not narrowed to your own work.** Everyone who can see its data sees the company-wide numbers, not just the projects they belong to.
- Being a reporting manager is enough to open the page, but its data panels need `project.view_project` or a project, task manager, or task member role. A reporting manager with none of those sees the page without data.
