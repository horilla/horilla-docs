# **Restricted Leave Periods**

A restricted period blocks leave requests for a date range, such as a year-end close.

A restricted period blocks leave requests for a date range, for example a year-end close. It stops leave requests only. Allocation requests are not affected.

Go to **Leave → Restricted Leave Periods**.

![Restricted Leave Periods list with search, filter, actions, create, department and job position columns and row actions](media/restricted-list.png)

1. Search
2. Filter and Actions
3. Create
4. Select
5. The Department and Job Position columns
6. The row actions

The columns are Title, Start Date, End date, Department, Job Position and Description. A period that covers several departments lists them all. **Actions** holds the bulk options. Tick the rows you want (or use **Select** to pick them all), then choose **Delete** to remove every ticked period at once.

## **Create a restricted period**

![Create Restricted Day form](media/restricted-create-form.png)


*The Create Restricted Day form.*

- **Title** — a short name for the period, such as "Year-end Close".
- **Start date** and **End date** — the dates leave cannot be requested. The end date cannot be earlier than the start date.
- **Department** — one or more departments the restriction applies to.
- **Job Position** — optional. Pick it to restrict particular job positions. Its list offers positions that are **not** in the departments you chose, and it refreshes when you add or remove a department.
- **Exclude Leave Types** — leave types that can still be requested during the period, as exceptions.
- **Description** — the reason for the restriction.

- With **departments only**, everyone in those departments is restricted.
- With **job positions chosen**, only people who hold one of those positions are restricted. Being in the department is then not enough on its own. This is how the code behaves. It may not be what you expect, because the picker hides the chosen departments' own positions.

By default a restricted period blocks **every** leave type for the people it covers. **Exclude Leave Types** is the only way to open an exception.

![Details of a restricted period with its dates, departments and description](media/restricted-detail.png)

1. The title
2. The fields
3. Edit and Delete

An employee who tries to submit a request over a restricted period sees *You cannot request leave for this date range. The requested dates are restricted. Please contact admin.* The check runs when a request is created or edited, for the person submitting it, so a manager adding a request for someone else is held to it too. Superusers are exempt. Leave approved before the period was created is not touched. Deleting a period lifts the block at once.
