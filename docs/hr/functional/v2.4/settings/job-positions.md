# **Job Positions**

This page belongs to the **Organization** group of Settings, which describes the company: which companies exist, how it is divided into departments, which job positions and roles belong to them, and which days are weekly days off. The pages need the *view* permission for their own item. Ravi, Sofia and Tom could not open any of them.

Most Organization pages share the same layout: the page title, a **Search** box and a **Create** button at the top, then the list with **Edit** and **Delete** icons on each row. Create and Edit open as a window on top of the page. Deleting always opens a confirmation window that lists everything that depends on the record.

::: warning Careful
Departments, job positions, job roles and companies are used by employee records, contracts, leave and payroll. Renaming one changes it everywhere it is used. Deleting one that is in use is blocked unless you tick the confirmation boxes in the delete window; we never pressed Delete.
:::

**Where:** Settings → Organization → Job Positions (`/settings/job-position-view/`).

**Who:** People with the *view job position* permission.

![Job Positions grouped by department](media/settings-job-positions.png)

1. The search box
2. Create
3. The column heading
4. A department group
5. Its positions
6. Their Edit and Remove icons

The list is grouped by department. Click a department to open or close its group; the number in the red circle is how many positions it holds. The sample has ten positions: People (HR Administrator, HR Manager, People Coordinator), Finance (2), Sales (2), Design (1) and Engineering (2). Each position has an **Edit** icon and a red **Remove** icon.

Click **Create** to add a position.

![Create Job Position window](media/settings-job-positions-form.png)

1. Job Position
2. Headcount
3. Department
4. The Save buttons

- **Job Position** is required, up to 50 characters.
- **Headcount** is required and starts at 0. The ⓘ explains it: how many people the position is planned to have. Recruitment can only open as many vacancies as are still free, and **0 means no limit** (read from the product code). The count of people already in the position and the vacancies already open are taken off the headcount.
- **Department** is required and accepts several departments. Read from the product code: one position is created in **each** department you pick, and a department that already has a position of that name is skipped with a message. The edit window has a single Department box instead.

**Remove.** Opening the delete window for HR Administrator (People) lists **4 protected records**: 2 contracts, 1 job role and 1 employee work record. A position that is in use cannot be removed until those are moved.
